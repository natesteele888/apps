var Park3D=(()=>{var Hl=Object.defineProperty;var kf=Object.getOwnPropertyDescriptor;var Gf=Object.getOwnPropertyNames;var Vf=Object.prototype.hasOwnProperty;var Hf=(i,e)=>{for(var t in e)Hl(i,t,{get:e[t],enumerable:!0})},Wf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Gf(e))!Vf.call(i,s)&&s!==t&&Hl(i,s,{get:()=>e[s],enumerable:!(n=kf(e,s))||n.enumerable});return i};var Xf=i=>Wf(Hl({},"__esModule",{value:!0}),i);var sx={};Hf(sx,{stadium:()=>ix});var au=0,Cc=1,lu=2;var xo=1,cu=2,Sr=3,ms=0,Sn=1,Dt=2,Ds=0,gs=1,wi=2,Ic=3,Pc=4,hu=5;var Ns=100,uu=101,fu=102,du=103,pu=104,mu=200,gu=201,_u=202,xu=203,Lc=204,Dc=205,yu=206,vu=207,Mu=208,Su=209,bu=210,Tu=211,wu=212,Au=213,Eu=214,fa=0,da=1,pa=2,or=3,ma=4,ga=5,_a=6,xa=7,Nc=0,Ru=1,Cu=2,Bi=0,Uc=1,Fc=2,Oc=3,yo=4,Bc=5,zc=6,kc=7;var Gc=300,es=301,_s=302,vo=303,Mo=304,In=1e3,Li=1001,ya=1002,wn=1003,qa=1004;var Vc=1005;var Kn=1006,Iu=1007;var Us=1008;var ii=1009,Hc=1010,Wc=1011,br=1012,Ya=1013,Ai=1014,ei=1015,Ei=1016,Za=1017,Ja=1018,Fs=1020,Xc=35902,qc=35899,Yc=1021,Zc=1022,Ri=1023,Ui=1026,zi=1027,$a=1028,Ka=1029,xs=1030,Qa=1031;var ja=1033,So=33776,bo=33777,To=33778,wo=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37488,ll=37489,Ao=37490,cl=37491,hl=37808,ul=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,_l=37815,xl=37816,yl=37817,vl=37818,Ml=37819,Sl=37820,bl=37821,Tl=36492,wl=36494,Al=36495,El=36283,Rl=36284,Eo=36285,Cl=36286;var zr=2300,va=2301,ha=2302,xc=2303,yc=2400,vc=2401,Mc=2402;var Pu=3200;var Il=0,Lu=1,Ci="",Vn="srgb",kr="srgb-linear",Gr="linear",fn="srgb";var ua=7680;var Du=519,Nu=512,Uu=513,Fu=514,Jc=515,Ou=516,Bu=517,$c=518,Kc=519,Qc=35044;var jc="300 es",pi=2e3,ar=2001;function qf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Yf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yf.Float16Array=Float16Array);function Zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){let i=Vr("canvas");return i.style.display="block",i}var Sh={},lr=null;function Hr(...i){let e="THREE."+i.shift();lr?lr("log",e,...i):console.log(e,...i)}function ku(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=ku(i);let e="THREE."+i.shift();if(lr)lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Gt(...i){i=ku(i);let e="THREE."+i.shift();if(lr)lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Di(...i){let e=i.join(" ");e in Sh||(Sh[e]=!0,Ht(...i))}function Gu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vu={[fa]:fa,[pa]:_a,[ma]:ma,[or]:ga,[da]:da,[_a]:pa,[xa]:xa,[ga]:or},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wl=Math.PI/180,Ma=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function Jf(i,e){return(i%e+e)%e}function Xl(i,e,t){return(1-t)*i+t*e}function Pl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ut=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],d=r[o+2],M=r[o+3];if(f!==M||l!==u||c!==p||h!==d){let m=l*u+c*p+h*d+f*M;m<0&&(u=-u,p=-p,d=-d,M=-M,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);g=Math.sin(g*v)/w,a=Math.sin(a*v)/w,l=l*g+u*a,c=c*g+p*a,h=h*g+d*a,f=f*g+M*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+d*a,f=f*g+M*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],d=r[o+3];return e[t]=a*d+h*f+l*p-c*u,e[t+1]=l*d+h*u+c*f-a*p,e[t+2]=c*d+h*p+a*u-l*f,e[t+3]=h*d-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new Q,bh=new Hn,Zt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],d=n[8],M=s[0],m=s[3],g=s[6],v=s[1],w=s[4],b=s[7],D=s[2],A=s[5],_=s[8];return r[0]=o*M+a*v+l*D,r[3]=o*m+a*w+l*A,r[6]=o*g+a*b+l*_,r[1]=c*M+h*v+f*D,r[4]=c*m+h*w+f*A,r[7]=c*g+h*b+f*_,r[2]=u*M+p*v+d*D,r[5]=u*m+p*w+d*A,r[8]=u*g+p*b+d*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,d=t*f+n*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/d;return e[0]=f*M,e[1]=(s*c-h*n)*M,e[2]=(a*n-s*o)*M,e[3]=u*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=p*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yl.makeScale(e,t)),this}rotate(e){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yl.makeRotation(-e)),this}translate(e,t){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new Zt,Th=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fn&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fn&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:Th,fromXYZ:wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:e,whitePoint:n,transfer:fn,toXYZ:Th,fromXYZ:wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),i}var on=$f();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,Sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=Vr("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kf=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zl(s[o].image)):r.push(Zl(s[o]))}else r=Zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Qf=0,Jl=new Q,Qn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=Kn,o=Us,a=Ri,l=ii,c=i.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=ys(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ht(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=Gc;Qn.DEFAULT_ANISOTROPY=1;var gn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],d=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(p+1)/2,D=(g+1)/2,A=(h+u)/4,_=(f+M)/4,E=(d+m)/4;return w>b&&w>D?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=_/n):b>D?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=E/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=_/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-d)*(m-d)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(f-M)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this.w=nn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this.w=nn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gn(0,0,e,t),this.scissorTest=!1,this.viewport=new gn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wr=class extends Qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends Qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Yt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,f,u,p,d,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,p,d,M,m)}set(e,t,n,s,r,o,a,l,c,h,f,u,p,d,M,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=d,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*f,d=a*h,M=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+d*c,t[5]=u-M*c,t[9]=-a*l,t[2]=M-u*c,t[6]=d+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,d=c*h,M=c*f;t[0]=u+M*a,t[4]=d*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-d,t[6]=M+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,d=c*h,M=c*f;t[0]=u-M*a,t[4]=-o*f,t[8]=d+p*a,t[1]=p+d*a,t[5]=o*h,t[9]=M-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*f,d=a*h,M=a*f;t[0]=l*h,t[4]=d*c-p,t[8]=u*c+M,t[1]=l*f,t[5]=M*c+u,t[9]=p*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,d=a*l,M=a*c;t[0]=l*h,t[4]=M-u*f,t[8]=d*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+d,t[10]=u-M*f}else if(e.order==="XZY"){let u=o*l,p=o*c,d=a*l,M=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+M,t[5]=o*h,t[9]=p*f-d,t[2]=d*f-p,t[6]=a*h,t[10]=M*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jf,e,ed)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),ns.crossVectors(n,oi),ns.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),ns.crossVectors(n,oi)),ns.normalize(),Po.crossVectors(oi,ns),s[0]=ns.x,s[4]=Po.x,s[8]=oi.x,s[1]=ns.y,s[5]=Po.y,s[9]=oi.y,s[2]=ns.z,s[6]=Po.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],d=n[2],M=n[6],m=n[10],g=n[14],v=n[3],w=n[7],b=n[11],D=n[15],A=s[0],_=s[4],E=s[8],W=s[12],P=s[1],re=s[5],ie=s[9],oe=s[13],ve=s[2],Ne=s[6],Oe=s[10],Pe=s[14],ke=s[3],N=s[7],q=s[11],ge=s[15];return r[0]=o*A+a*P+l*ve+c*ke,r[4]=o*_+a*re+l*Ne+c*N,r[8]=o*E+a*ie+l*Oe+c*q,r[12]=o*W+a*oe+l*Pe+c*ge,r[1]=h*A+f*P+u*ve+p*ke,r[5]=h*_+f*re+u*Ne+p*N,r[9]=h*E+f*ie+u*Oe+p*q,r[13]=h*W+f*oe+u*Pe+p*ge,r[2]=d*A+M*P+m*ve+g*ke,r[6]=d*_+M*re+m*Ne+g*N,r[10]=d*E+M*ie+m*Oe+g*q,r[14]=d*W+M*oe+m*Pe+g*ge,r[3]=v*A+w*P+b*ve+D*ke,r[7]=v*_+w*re+b*Ne+D*N,r[11]=v*E+w*ie+b*Oe+D*q,r[15]=v*W+w*oe+b*Pe+D*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],d=e[3],M=e[7],m=e[11],g=e[15],v=l*p-c*u,w=a*p-c*f,b=a*u-l*f,D=o*p-c*h,A=o*u-l*h,_=o*f-a*h;return t*(M*v-m*w+g*b)-n*(d*v-m*D+g*A)+s*(d*w-M*D+g*_)-r*(d*b-M*A+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],d=e[12],M=e[13],m=e[14],g=e[15],v=t*a-n*o,w=t*l-s*o,b=t*c-r*o,D=n*l-s*a,A=n*c-r*a,_=s*c-r*l,E=h*M-f*d,W=h*m-u*d,P=h*g-p*d,re=f*m-u*M,ie=f*g-p*M,oe=u*g-p*m,ve=v*oe-w*ie+b*re+D*P-A*W+_*E;if(ve===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Ne=1/ve;return e[0]=(a*oe-l*ie+c*re)*Ne,e[1]=(s*ie-n*oe-r*re)*Ne,e[2]=(M*_-m*A+g*D)*Ne,e[3]=(u*A-f*_-p*D)*Ne,e[4]=(l*P-o*oe-c*W)*Ne,e[5]=(t*oe-s*P+r*W)*Ne,e[6]=(m*b-d*_-g*w)*Ne,e[7]=(h*_-u*b+p*w)*Ne,e[8]=(o*ie-a*P+c*E)*Ne,e[9]=(n*P-t*ie-r*E)*Ne,e[10]=(d*A-M*b+g*v)*Ne,e[11]=(f*b-h*A-p*v)*Ne,e[12]=(a*W-o*re-l*E)*Ne,e[13]=(t*re-n*W+s*E)*Ne,e[14]=(M*w-d*D-m*v)*Ne,e[15]=(h*D-f*w+u*v)*Ne,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,d=r*f,M=o*h,m=o*f,g=a*f,v=l*c,w=l*h,b=l*f,D=n.x,A=n.y,_=n.z;return s[0]=(1-(M+g))*D,s[1]=(p+b)*D,s[2]=(d-w)*D,s[3]=0,s[4]=(p-b)*A,s[5]=(1-(u+g))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(d+w)*_,s[9]=(m-v)*_,s[10]=(1-(u+M))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let c=1/o,h=1/a,f=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,t.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=pi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),d,M;if(l)d=r/(o-r),M=o*r/(o-r);else if(a===pi)d=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===ar)d=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=pi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),d,M;if(l)d=1/(o-r),M=o/(o-r);else if(a===pi)d=-2/(o-r),M=-(o+r)/(o-r);else if(a===ar)d=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new Q,yi=new Yt,jf=new Q(0,0,0),ed=new Q(1,1,1),ns=new Q,Po=new Q,oi=new Q,Ah=new Yt,Eh=new Hn,bi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},td=0,Rh=new Q,Hs=new Hn,Wi=new Yt,Lo=new Q,Er=new Q,nd=new Q,id=new Hn,Ch=new Q(1,0,0),Ih=new Q(0,1,0),Ph=new Q(0,0,1),Lh={type:"added"},sd={type:"removed"},Ws={type:"childadded",child:null},$l={type:"childremoved",child:null},Kl=!0,Ql=!0,On=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Q,t=new bi,n=new Hn,s=new Q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Zt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Kl,this.matrixWorldAutoUpdate=Ql,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lo.copy(e):Lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Er,Lo,this.up):Wi.lookAt(Lo,Er,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Wi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sd),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql=e}};On.DEFAULT_UP=new Q(0,1,0);var Cn=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},rd={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Bt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,on.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=on.workingColorSpace){return this.r=e,this.g=t,this.b=n,on.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=on.workingColorSpace){if(e=Jf(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jl(o,r,e+1/3),this.g=jl(o,r,e),this.b=jl(o,r,e-1/3)}return on.colorSpaceToWorking(this,s),this}setStyle(e,t=Vn){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ht("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let n=Xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return on.workingToColorSpace(qn.copy(this),e),Math.round(nn(qn.r*255,0,255))*65536+Math.round(nn(qn.g*255,0,255))*256+Math.round(nn(qn.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=on.workingColorSpace){on.workingToColorSpace(qn.copy(this),t);let n=qn.r,s=qn.g,r=qn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=on.workingColorSpace){return on.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Vn){on.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,s=qn.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Ss),vi.s===0&&(vi.h=Ss.h),Ss.s===0&&(Ss.h=vi.h);let n=Xl(vi.h,Ss.h,t),s=Xl(vi.s,Ss.s,t),r=Xl(vi.l,Ss.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Bt;Bt.NAMES=Xu;var ur=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qr=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new Q,Xi=new Q,ec=new Q,qi=new Q,Xs=new Q,qs=new Q,Dh=new Q,tc=new Q,nc=new Q,ic=new Q,sc=new gn,rc=new gn,oc=new gn,fr=class i{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),Xi.subVectors(n,t),ec.subVectors(e,t);let o=Mi.dot(Mi),a=Mi.dot(Xi),l=Mi.dot(ec),c=Xi.dot(Xi),h=Xi.dot(ec),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return sc.setScalar(0),rc.setScalar(0),oc.setScalar(0),sc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,n),oc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sc,r.x),o.addScaledVector(rc,r.y),o.addScaledVector(oc,r.z),o}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),Xi.subVectors(e,t),Mi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Mi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),qs.subVectors(r,n),tc.subVectors(e,n);let l=Xs.dot(tc),c=qs.dot(tc);if(l<=0&&c<=0)return t.copy(n);nc.subVectors(e,s);let h=Xs.dot(nc),f=qs.dot(nc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Xs,o);ic.subVectors(e,r);let p=Xs.dot(ic),d=qs.dot(ic);if(d>=0&&p<=d)return t.copy(r);let M=p*c-l*d;if(M<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(qs,a);let m=h*d-p*f;if(m<=0&&f-h>=0&&p-d>=0)return Dh.subVectors(r,s),a=(f-h)/(f-h+(p-d)),t.copy(s).addScaledVector(Dh,a);let g=1/(m+M+u);return o=M*g,a=u*g,t.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Rr),No.subVectors(this.max,Rr),Ys.subVectors(e.a,Rr),Zs.subVectors(e.b,Rr),Js.subVectors(e.c,Rr),!ac(od,Ys,Zs,Js,No)))return!1;is.subVectors(Zs,Ys),ss.subVectors(Js,Zs),bs.subVectors(Ys,Js);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-bs.z,bs.y,is.z,0,-is.x,ss.z,0,-ss.x,bs.z,0,-bs.x,-is.y,is.x,0,-ss.y,ss.x,0,-bs.y,bs.x,0];return ac(t,Ys,Zs,Js,No)?(Uo.crossVectors(is,ss),t=[Uo.x,Uo.y,Uo.z],ac(t,Ys,Zs,Js,No)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Si=new Q,Do=new mi,Ys=new Q,Zs=new Q,Js=new Q,is=new Q,ss=new Q,bs=new Q,Rr=new Q,No=new Q,Uo=new Q,Ts=new Q,od=[1,0,0,0,1,0,0,0,1];function ac(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ts.fromArray(i,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Nn=new Q,Fo=new ut,ad=0,Gn=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ad++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?Ll(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.array)}};var dr=class extends Gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pr=class extends Gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vt=class extends Gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},ld=new mi,Cr=new Q,lc=new Q,$i=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ld.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(lc)),this.expandByPoint(Cr.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cd=0,di=new Yt,cc=new On,$s=new Q,ai=new mi,Ir=new mi,Ii=new Q,Oo=new Q,Bo=new Q,dn=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qf(e)?pr:dr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return cc.lookAt(e),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Oo.addVectors(this.boundingBox.min,ai.min),Bo.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Oo),this.boundingBox.expandByPoint(Bo)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Oo.addVectors(ai.min,Ir.min),Bo.addVectors(ai.max,Ir.max),ai.expandByPoint(Oo),ai.expandByPoint(Bo)):(ai.expandByPoint(Ir.min),ai.expandByPoint(Ir.max))}ai.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ii));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ii.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),Ii.add($s)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let W=0;W<n.count;W++)a[W]=new Q,l[W]=new Q;let h=new Q,f=new Q,u=new Q,p=new ut,d=new ut,M=new ut,m=new Q,g=new Q;function v(W,P,re){c[W]=c[P]=c[re]=1,h.fromBufferAttribute(n,W),f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,re),p.fromBufferAttribute(r,W),d.fromBufferAttribute(r,P),M.fromBufferAttribute(r,re),f.sub(h),u.sub(h),d.sub(p),M.sub(p);let ie=1/(d.x*M.y-M.x*d.y);isFinite(ie)&&(m.copy(f).multiplyScalar(M.y).addScaledVector(u,-d.y).multiplyScalar(ie),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-M.x).multiplyScalar(ie),a[W].add(m),a[P].add(m),a[re].add(m),l[W].add(g),l[P].add(g),l[re].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let W=0,P=w.length;W<P;++W){let re=w[W],ie=re.start,oe=re.count;for(let ve=ie,Ne=Math.min(e.count,ie+oe);ve<Ne;ve+=3)v(e.getX(ve+0),e.getX(ve+1),e.getX(ve+2))}let b=new Q,D=new Q,A=new Q,_=new Q;function E(W){A.fromBufferAttribute(s,W),_.copy(A);let P=a[W];b.copy(P),b.sub(A.multiplyScalar(A.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),D.crossVectors(_,P);let ie=D.dot(l[W])<0?-1:1;o.setXYZW(W,b.x,b.y,b.z,ie)}for(let W=0,P=n.count;W<P;++W)c[W]&&E(W);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,l=new Q,c=new Q,h=new Q,f=new Q;if(e)for(let u=0,p=e.count;u<p;u+=3){let d=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ii.fromBufferAttribute(e,t),Ii.normalize(),e.setXYZ(t,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*h;for(let g=0;g<h;g++)u[d++]=c[p++]}return new Gn(u,h,f)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qc,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Jn=new Q,mr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ll(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.data.array)}},hc=new Q,hd=new Q,ud=new Zt,li=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hc.subVectors(n,t).cross(hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ud.getNormalMatrix(e),s=this.coplanarPoint(hc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fd=0,Oi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=gs,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ht(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},os=class extends Oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ks,Pr=new Q,Qs=new Q,js=new Q,er=new ut,Lr=new ut,qu=new Yt,zo=new Q,Dr=new Q,ko=new Q,Uh=new ut,uc=new ut,Fh=new ut,Es=class extends On{constructor(e=new os){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new dn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new mr(n,3,0,!1)),Ks.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),qu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Go(zo.set(-.5,-.5,0),js,o,Qs,s,r),Go(Dr.set(.5,-.5,0),js,o,Qs,s,r),Go(ko.set(.5,.5,0),js,o,Qs,s,r),Uh.set(0,0),uc.set(1,0),Fh.set(1,1);let a=e.ray.intersectTriangle(zo,Dr,ko,!1,Pr);if(a===null&&(Go(Dr.set(-.5,.5,0),js,o,Qs,s,r),uc.set(0,1),a=e.ray.intersectTriangle(zo,ko,Dr,!1,Pr),a===null))return;let l=e.ray.origin.distanceTo(Pr);l<e.near||l>e.far||t.push({distance:l,point:Pr.clone(),uv:fr.getInterpolation(Pr,zo,Dr,ko,Uh,uc,Fh,new ut),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Go(i,e,t,n,s,r){er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Lr.x=r*er.x-s*er.y,Lr.y=s*er.x+r*er.y):Lr.copy(er),i.copy(e),i.x+=Lr.x,i.y+=Lr.y,i.applyMatrix4(qu)}var Zi=new Q,fc=new Q,Vo=new Q,Ho=new Q,Zr=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fc.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),Ho.copy(this.origin).sub(fc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vo),a=Ho.dot(this.direction),l=-Ho.dot(Vo),c=Ho.lengthSq(),h=Math.abs(1-o*o),f,u,p,d;if(h>0)if(f=o*l-a,u=o*a-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let M=1/h;f*=M,u*=M,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fc).addScaledVector(Vo,u),p}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,p=e.z-o.z,d=t.x-o.x,M=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,w=n.z-o.z,b=Math.abs(l),D=Math.abs(c),A=Math.abs(h),_,E,W,P,re,ie,oe,ve,Ne,Oe,Pe,ke;if(b>=D&&b>=A?(W=l,ie=f,Ne=d,ke=g,l>=0?(_=c,E=h,P=u,re=p,oe=M,ve=m,Oe=v,Pe=w):(_=h,E=c,P=p,re=u,oe=m,ve=M,Oe=w,Pe=v)):D>=A?(W=c,ie=u,Ne=M,ke=v,c>=0?(_=h,E=l,P=p,re=f,oe=m,ve=d,Oe=w,Pe=g):(_=l,E=h,P=f,re=p,oe=d,ve=m,Oe=g,Pe=w)):(W=h,ie=p,Ne=m,ke=w,h>=0?(_=l,E=c,P=f,re=u,oe=d,ve=M,Oe=g,Pe=v):(_=c,E=l,P=u,re=f,oe=M,ve=d,Oe=v,Pe=g)),W===0)return null;let N=_/W,q=E/W,ge=1/W,se=P-N*ie,Fe=re-q*ie,k=oe-N*Ne,L=ve-q*Ne,T=Oe-N*ke,F=Pe-q*ke,z=T*L-F*k,ee=se*F-Fe*T,me=k*Fe-L*se;if(s){if(z<0||ee<0||me<0)return null}else if((z<0||ee<0||me<0)&&(z>0||ee>0||me>0))return null;let Le=z+ee+me;if(Le===0)return null;let ce=ge*(z*ie+ee*Ne+me*ke);return(Le>0?ce<0:ce>0)?null:this.at(ce/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oh=new Yt,ws=new Zr,Wo=new $i,Bh=new Q,Xo=new Q,qo=new Q,Yo=new Q,zh=new Q,kh=new Q,Gh=new Q,Zo=new ut,Jo=new ut,$o=new ut,dc=new gn,Ko=new gn,Vh=new Q,Qo=new Q,Nt=class extends On{constructor(e=new dn,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ko.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(dc.fromBufferAttribute(o[c],t),a?Ko.addScaledVector(dc,f):Ko.addScaledVector(dc.sub(n),f))}n.add(Ko)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(Wo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Wo,Bh)===null||ws.origin.distanceToSquared(Bh)>(e.far-e.near)**2))&&(Oh.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,M=u.length;d<M;d++){let m=u[d],g=o[m.materialIndex],v=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,D=w;b<D;b+=3){let A=a.getX(b),_=a.getX(b+1),E=a.getX(b+2);s=jo(this,g,e,n,c,h,f,A,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let m=d,g=M;m<g;m+=3){let v=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=jo(this,o,e,n,c,h,f,v,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,M=u.length;d<M;d++){let m=u[d],g=o[m.materialIndex],v=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=v,D=w;b<D;b+=3){let A=b,_=b+1,E=b+2;s=jo(this,g,e,n,c,h,f,A,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=d,g=M;m<g;m+=3){let v=m,w=m+1,b=m+2;s=jo(this,o,e,n,c,h,f,v,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function dd(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ms,a),l===null)return null;Qo.copy(a),Qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qo);return c<t.near||c>t.far?null:{distance:c,point:Qo.clone(),object:i}}function jo(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Xo),i.getVertexAttribute("position",l,qo),i.getVertexAttribute("position",c,Yo);let h=dd(i,e,t,n,Xo,qo,Yo,Vh);if(h){let f=new Q;fr.getBarycoord(Vh,Xo,qo,Yo,f),s&&(i.getVertexAttribute("uv",a,Zo),i.getVertexAttribute("uv",l,Jo),i.getVertexAttribute("uv",c,$o),h.uv=new ut().addScaledVector(Zo,f.x).addScaledVector(Jo,f.y).addScaledVector($o,f.z)),r&&(i.getVertexAttribute("uv1",a,Zo),i.getVertexAttribute("uv1",l,Jo),i.getVertexAttribute("uv1",c,$o),h.uv1=new ut().addScaledVector(Zo,f.x).addScaledVector(Jo,f.y).addScaledVector($o,f.z)),o&&(i.getVertexAttribute("normal",a,zh),i.getVertexAttribute("normal",l,kh),i.getVertexAttribute("normal",c,Gh),h.normal=new Q().addScaledVector(zh,f.x).addScaledVector(kh,f.y).addScaledVector(Gh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Q,materialIndex:0};fr.getNormal(Xo,qo,Yo,u.normal),h.face=u,h.barycoord=f}return h}var Jr=class extends Qn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=wn,h=wn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends Gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new Yt,Hh=new Yt,ea=[],Wh=new mi,pd=new Yt,Nr=new Nt,Ur=new $i,jn=class extends Nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Wh.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Ur.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Hh.multiplyMatrices(n,tr),Nr.matrixWorld=Hh,Nr.raycast(e,ea);for(let o=0,a=ea.length;o<a;o++){let l=ea[o];l.instanceId=r,l.object=this,t.push(l)}ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,$a,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new $i,md=new ut(.5,.5),ta=new Q,as=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],d=r[8],M=r[9],m=r[10],g=r[11],v=r[12],w=r[13],b=r[14],D=r[15];if(s[0].setComponents(c-o,p-h,g-d,D-v).normalize(),s[1].setComponents(c+o,p+h,g+d,D+v).normalize(),s[2].setComponents(c+a,p+f,g+M,D+w).normalize(),s[3].setComponents(c-a,p-f,g-M,D-w).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,p-u,g-m,D-b).normalize();else if(s[4].setComponents(c-l,p-u,g-m,D-b).normalize(),t===pi)s[5].setComponents(c+l,p+u,g+m,D+b).normalize();else if(t===ar)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=md.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ta.x=s.normal.x>0?e.max.x:e.min.x,ta.y=s.normal.y>0?e.max.y:e.min.y,ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new Yt,wa=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new as),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ls=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qh=new Yt,Sc=new Zr,na=new $i,ia=new Q,Rs=class extends On{constructor(e=new dn,t=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;qh.copy(s).invert(),Sc.copy(e.ray).applyMatrix4(qh);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=u,M=p;d<M;d++){let m=c.getX(d);ia.fromBufferAttribute(f,m),Yh(ia,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let d=u,M=p;d<M;d++)ia.fromBufferAttribute(f,d),Yh(ia,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yh(i,e,t,n,s,r,o){let a=Sc.distanceSqToPoint(i);if(a<t){let l=new Q;Sc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var $r=class extends Qn{constructor(e=[],t=es,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_r=class extends Qn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends Qn{constructor(e,t,n=Ai,s,r,o,a=wn,l=wn,c,h=Ui,f=1){if(h!==Ui&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Kr=class extends Ki{constructor(e,t=Ai,n=es,s,r,o=wn,a=wn,l,c=Ui){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qr=class extends Qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ln=class i extends dn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,s,o,2),d("x","z","y",1,-1,e,n,-t,s,o,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2));function d(M,m,g,v,w,b,D,A,_,E,W){let P=b/_,re=D/E,ie=b/2,oe=D/2,ve=A/2,Ne=_+1,Oe=E+1,Pe=0,ke=0,N=new Q;for(let q=0;q<Oe;q++){let ge=q*re-oe;for(let se=0;se<Ne;se++){let Fe=se*P-ie;N[M]=Fe*v,N[m]=ge*w,N[g]=ve,c.push(N.x,N.y,N.z),N[M]=0,N[m]=0,N[g]=A>0?1:-1,h.push(N.x,N.y,N.z),f.push(se/_),f.push(1-q/E),Pe+=1}}for(let q=0;q<E;q++)for(let ge=0;ge<_;ge++){let se=u+ge+Ne*q,Fe=u+ge+Ne*(q+1),k=u+(ge+1)+Ne*(q+1),L=u+(ge+1)+Ne*q;l.push(se,Fe,L),l.push(Fe,k,L),ke+=6}a.addGroup(p,ke,W),p+=ke,u+=Pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},cs=class i extends dn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,p=2*f+u,d=n*2+r,M=s+1,m=new Q,g=new Q;for(let v=0;v<=d;v++){let w=0,b=0,D=0,A=0;if(v<=n){let W=v/n,P=W*Math.PI/2;b=-h-e*Math.cos(P),D=e*Math.sin(P),A=-e*Math.cos(P),w=W*f}else if(v<=n+r){let W=(v-n)/r;b=-h+W*t,D=e,A=0,w=f+W*u}else{let W=(v-n-r)/n,P=W*Math.PI/2;b=h+e*Math.sin(P),D=e*Math.cos(P),A=e*Math.sin(P),w=f+u+W*f}let _=Math.max(0,Math.min(1,w/p)),E=0;v===0?E=-.5/s:v===d&&(E=.5/s);for(let W=0;W<=s;W++){let P=W/s,re=P*Math.PI*2,ie=Math.sin(re),oe=Math.cos(re);g.x=-D*oe,g.y=b,g.z=D*ie,a.push(g.x,g.y,g.z),m.set(-D*oe,A,D*ie),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+E,_)}if(v>0){let W=(v-1)*M;for(let P=0;P<s;P++){let re=W+P,ie=W+P+1,oe=v*M+P,ve=v*M+P+1;o.push(re,ie,oe),o.push(ie,ve,oe)}}}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Qi=class i extends dn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new Q,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wt=class i extends dn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,M=[],m=n/2,g=0;v(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(p,2));function v(){let b=new Q,D=new Q,A=0,_=(t-e)/n;for(let E=0;E<=r;E++){let W=[],P=E/r,re=P*(t-e)+e;for(let ie=0;ie<=s;ie++){let oe=ie/s,ve=oe*l+a,Ne=Math.sin(ve),Oe=Math.cos(ve);D.x=re*Ne,D.y=-P*n+m,D.z=re*Oe,f.push(D.x,D.y,D.z),b.set(Ne,_,Oe).normalize(),u.push(b.x,b.y,b.z),p.push(oe,1-P),W.push(d++)}M.push(W)}for(let E=0;E<s;E++)for(let W=0;W<r;W++){let P=M[W][E],re=M[W+1][E],ie=M[W+1][E+1],oe=M[W][E+1];(e>0||W!==0)&&(h.push(P,re,oe),A+=3),(t>0||W!==r-1)&&(h.push(re,ie,oe),A+=3)}c.addGroup(g,A,0),g+=A}function w(b){let D=d,A=new ut,_=new Q,E=0,W=b===!0?e:t,P=b===!0?1:-1;for(let ie=1;ie<=s;ie++)f.push(0,m*P,0),u.push(0,P,0),p.push(.5,.5),d++;let re=d;for(let ie=0;ie<=s;ie++){let ve=ie/s*l+a,Ne=Math.cos(ve),Oe=Math.sin(ve);_.x=W*Oe,_.y=m*P,_.z=W*Ne,f.push(_.x,_.y,_.z),u.push(0,P,0),A.x=Ne*.5+.5,A.y=Oe*.5*P+.5,p.push(A.x,A.y),d++}for(let ie=0;ie<s;ie++){let oe=D+ie,ve=re+ie;b===!0?h.push(ve,ve+1,oe):h.push(ve+1,ve,oe),E+=3}c.addGroup(g,E,b===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class i extends Wt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jr=class i extends dn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new Q,b=new Q,D=new Q;for(let A=0;A<t.length;A+=3)p(t[A+0],w),p(t[A+1],b),p(t[A+2],D),l(w,b,D,v)}function l(v,w,b,D){let A=D+1,_=[];for(let E=0;E<=A;E++){_[E]=[];let W=v.clone().lerp(b,E/A),P=w.clone().lerp(b,E/A),re=A-E;for(let ie=0;ie<=re;ie++)ie===0&&E===A?_[E][ie]=W:_[E][ie]=W.clone().lerp(P,ie/re)}for(let E=0;E<A;E++)for(let W=0;W<2*(A-E)-1;W++){let P=Math.floor(W/2);W%2===0?(u(_[E][P+1]),u(_[E+1][P]),u(_[E][P])):(u(_[E][P+1]),u(_[E+1][P+1]),u(_[E+1][P]))}}function c(v){let w=new Q;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(v),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let v=new Q;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let b=m(v)/2/Math.PI+.5,D=g(v)/Math.PI+.5;o.push(b,1-D)}d(),f()}function f(){for(let v=0;v<o.length;v+=6){let w=o[v+0],b=o[v+2],D=o[v+4],A=Math.max(w,b,D),_=Math.min(w,b,D);A>.9&&_<.1&&(w<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),D<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,w){let b=v*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function d(){let v=new Q,w=new Q,b=new Q,D=new Q,A=new ut,_=new ut,E=new ut;for(let W=0,P=0;W<r.length;W+=9,P+=6){v.set(r[W+0],r[W+1],r[W+2]),w.set(r[W+3],r[W+4],r[W+5]),b.set(r[W+6],r[W+7],r[W+8]),A.set(o[P+0],o[P+1]),_.set(o[P+2],o[P+3]),E.set(o[P+4],o[P+5]),D.copy(v).add(w).add(b).divideScalar(3);let re=m(D);M(A,P+0,v,re),M(_,P+2,w,re),M(E,P+4,b,re)}}function M(v,w,b,D){D<0&&v.x===1&&(o[w]=v.x-1),b.x===0&&b.z===0&&(o[w]=D/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ti=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ut:new Q);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Q,s=[],r=[],o=[],a=new Q,l=new Yt;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new Q)}r[0]=new Q,o[0]=new Q;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(nn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(nn(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends hi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ut){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Aa=class extends xr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Zh=new Q,Jh=new Q,pc=new eh,mc=new eh,gc=new eh,ji=class extends hi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Q){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Jh.subVectors(s[0],s[1]).add(s[0]),c=Jh);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);M<1e-4&&(M=1),d<1e-4&&(d=M),m<1e-4&&(m=M),pc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,M,m),mc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,M,m),gc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,M,m)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),mc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),gc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(pc.calc(l),mc.calc(l),gc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $h(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function gd(i,e){let t=1-i;return t*t*e}function _d(i,e){return 2*(1-i)*i*e}function xd(i,e){return i*i*e}function Or(i,e,t,n){return gd(i,e)+_d(i,t)+xd(i,n)}function yd(i,e){let t=1-i;return t*t*t*e}function vd(i,e){let t=1-i;return 3*t*t*i*e}function Md(i,e){return 3*(1-i)*i*i*e}function Sd(i,e){return i*i*i*e}function Br(i,e,t,n,s){return yd(i,e)+vd(i,t)+Md(i,n)+Sd(i,s)}var eo=class extends hi{constructor(e=new ut,t=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ut){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(e,s.x,r.x,o.x,a.x),Br(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends hi{constructor(e=new Q,t=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Q){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(e,s.x,r.x,o.x,a.x),Br(e,s.y,r.y,o.y,a.y),Br(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},to=class extends hi{constructor(e=new ut,t=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ut){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ut){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends hi{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends hi{constructor(e=new ut,t=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ut){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,s.x,r.x,o.x),Or(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends hi{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,s.x,r.x,o.x),Or(e,s.y,r.y,o.y),Or(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ut){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set($h(a,l.x,c.x,h.x,f.x),$h(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ut().fromArray(s))}return this}},Ca=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:ji,CubicBezierCurve:eo,CubicBezierCurve3:Ea,EllipseCurve:xr,LineCurve:to,LineCurve3:Ra,QuadraticBezierCurve:no,QuadraticBezierCurve3:io,SplineCurve:so}),Ia=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ca[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ca[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ro=class extends Ia{constructor(e){super(),this.type="Path",this.currentPoint=new ut,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new to(this.currentPoint.clone(),new ut(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new no(this.currentPoint.clone(),new ut(e,t),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new eo(this.currentPoint.clone(),new ut(e,t),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new so(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new xr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hs=class extends ro{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ro().fromJSON(s))}return this}};function bd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Yu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Rd(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let u=t;u<s;u+=t){let p=i[u],d=i[u+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return oo(r,o,t,a,l,c,0),o}function Yu(i,e,t,n,s){let r;if(s===zd(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Kh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Kh(o/n|0,i[o],i[o+1],r);return r&&yr(r,r.next)&&(lo(r),r=r.next),r}function Is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yr(t,t.next)||Tn(t.prev,t,t.next)===0)){if(lo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Dd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?wd(i,n,s,r):Td(i)){e.push(l.i,i.i,c.i),lo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ad(Is(i),e),oo(i,e,t,n,s,r,2)):o===2&&Ed(i,e,t,n,s,r):oo(Is(i),e,t,n,s,r,1);break}}}function Td(i){let e=i.prev,t=i,n=i.next;if(Tn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=p&&Fr(s,a,r,l,o,c,d.x,d.y)&&Tn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function wd(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),d=Math.min(h,f,u),M=Math.max(a,l,c),m=Math.max(h,f,u),g=bc(p,d,e,t,n),v=bc(M,m,e,t,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=g&&b&&b.z<=v;){if(w.x>=p&&w.x<=M&&w.y>=d&&w.y<=m&&w!==s&&w!==o&&Fr(a,h,l,f,c,u,w.x,w.y)&&Tn(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=p&&b.x<=M&&b.y>=d&&b.y<=m&&b!==s&&b!==o&&Fr(a,h,l,f,c,u,b.x,b.y)&&Tn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=g;){if(w.x>=p&&w.x<=M&&w.y>=d&&w.y<=m&&w!==s&&w!==o&&Fr(a,h,l,f,c,u,w.x,w.y)&&Tn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=M&&b.y>=d&&b.y<=m&&b!==s&&b!==o&&Fr(a,h,l,f,c,u,b.x,b.y)&&Tn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ad(i,e){let t=i;do{let n=t.prev,s=t.next.next;!yr(n,s)&&Ju(n,t,t.next,s)&&ao(n,s)&&ao(s,n)&&(e.push(n.i,t.i,s.i),lo(t),lo(t.next),t=i=s),t=t.next}while(t!==i);return Is(t)}function Ed(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fd(o,a)){let l=$u(o,a);o=Is(o,o.next),l=Is(l,l.next),oo(o,e,t,n,s,r,0),oo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rd(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Yu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ud(c))}s.sort(Cd);for(let r=0;r<s.length;r++)t=Id(s[r],t);return t}function Cd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Id(i,e){let t=Pd(i,e);if(!t)return e;let n=$u(t,i);return Is(n,n.next),Is(t,t.next)}function Pd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(yr(i,t))return t;do{if(yr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ao(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&Ld(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function Ld(i,e){return Tn(i.prev,i,e.prev)<0&&Tn(e.next,i,i.next)<0}function Dd(i,e,t,n){let s=i;do s.z===0&&(s.z=bc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nd(s)}function Nd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function bc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ud(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Fr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Zu(i,e,t,n,s,r,o,a)}function Fd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Od(i,e)&&(ao(i,e)&&ao(e,i)&&Bd(i,e)&&(Tn(i.prev,i,e.prev)||Tn(i,e.prev,e))||yr(i,e)&&Tn(i.prev,i,i.next)>0&&Tn(e.prev,e,e.next)>0)}function Tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yr(i,e){return i.x===e.x&&i.y===e.y}function Ju(i,e,t,n){let s=ra(Tn(i,e,t)),r=ra(Tn(i,e,n)),o=ra(Tn(t,n,i)),a=ra(Tn(t,n,e));return!!(s!==r&&o!==a||s===0&&sa(i,t,e)||r===0&&sa(i,n,e)||o===0&&sa(t,i,n)||a===0&&sa(t,e,n))}function sa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ra(i){return i>0?1:i<0?-1:0}function Od(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ju(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ao(i,e){return Tn(i.prev,i,i.next)<0?Tn(i,e,i.next)>=0&&Tn(i,i.prev,e)>=0:Tn(i,e,i.prev)<0||Tn(i,i.next,e)<0}function Bd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $u(i,e){let t=Tc(i.i,i.x,i.y),n=Tc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kh(i,e,t,n){let s=Tc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zd(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var wc=class{static triangulate(e,t,n=2){return bd(e,t,n)}},Ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Qh(e),jh(n,e);let o=e.length;t.forEach(Qh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,jh(n,t[l]);let a=wc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var co=class i extends dn{constructor(e=new hs([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:kd,w,b=!1,D,A,_,E;if(g){w=g.getSpacedPoints(h),b=!0,u=!1;let ne=g.isCatmullRomCurve3?g.closed:!1;D=g.computeFrenetFrames(h,ne),A=new Q,_=new Q,E=new Q}u||(m=0,p=0,d=0,M=0);let W=a.extractPoints(c),P=W.shape,re=W.holes;!Ni.isClockWise(P)&&(P=P.reverse());for(let ne=0,fe=re.length;ne<fe;ne++){let j=re[ne];Ni.isClockWise(j)&&(re[ne]=j.reverse())}function oe(ne){let j=10000000000000001e-36,Te=ne[0];for(let I=1;I<=ne.length;I++){let H=I%ne.length,Y=ne[H],le=Y.x-Te.x,de=Y.y-Te.y,Se=le*le+de*de,C=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(Te.x),Math.abs(Te.y)),pe=j*C*C;if(Se<=pe){ne.splice(H,1),I--;continue}Te=Y}}oe(P),re.forEach(oe);let ve=re.length,Ne=P;for(let ne=0;ne<ve;ne++){let fe=re[ne];P=P.concat(fe)}function Oe(ne,fe,j){return fe||Gt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(fe,j)}let Pe=P.length;function ke(ne,fe,j){let Te,I,H,Y=ne.x-fe.x,le=ne.y-fe.y,de=j.x-ne.x,Se=j.y-ne.y,C=Y*Y+le*le,pe=Y*Se-le*de;if(Math.abs(pe)>Number.EPSILON){let Xe=Math.sqrt(C),et=Math.sqrt(de*de+Se*Se),Ue=fe.x-le/Xe,vt=fe.y+Y/Xe,ht=j.x-Se/et,it=j.y+de/et,R=((ht-Ue)*Se-(it-vt)*de)/(Y*Se-le*de);Te=Ue+Y*R-ne.x,I=vt+le*R-ne.y;let S=Te*Te+I*I;if(S<=2)return new ut(Te,I);H=Math.sqrt(S/2)}else{let Xe=!1;Y>Number.EPSILON?de>Number.EPSILON&&(Xe=!0):Y<-Number.EPSILON?de<-Number.EPSILON&&(Xe=!0):Math.sign(le)===Math.sign(Se)&&(Xe=!0),Xe?(Te=-le,I=Y,H=Math.sqrt(C)):(Te=Y,I=le,H=Math.sqrt(C/2))}return new ut(Te/H,I/H)}let N=[];for(let ne=0,fe=Ne.length,j=fe-1,Te=ne+1;ne<fe;ne++,j++,Te++)j===fe&&(j=0),Te===fe&&(Te=0),N[ne]=ke(Ne[ne],Ne[j],Ne[Te]);let q=[],ge,se=N.concat();for(let ne=0,fe=ve;ne<fe;ne++){let j=re[ne];ge=[];for(let Te=0,I=j.length,H=I-1,Y=Te+1;Te<I;Te++,H++,Y++)H===I&&(H=0),Y===I&&(Y=0),ge[Te]=ke(j[Te],j[H],j[Y]);q.push(ge),se=se.concat(ge)}let Fe;if(m===0)Fe=Ni.triangulateShape(Ne,re);else{let ne=[],fe=[];for(let j=0;j<m;j++){let Te=j/m,I=p*Math.cos(Te*Math.PI/2),H=d*Math.sin(Te*Math.PI/2)+M;for(let Y=0,le=Ne.length;Y<le;Y++){let de=Oe(Ne[Y],N[Y],H);ee(de.x,de.y,-I),Te===0&&ne.push(de)}for(let Y=0,le=ve;Y<le;Y++){let de=re[Y];ge=q[Y];let Se=[];for(let C=0,pe=de.length;C<pe;C++){let Xe=Oe(de[C],ge[C],H);ee(Xe.x,Xe.y,-I),Te===0&&Se.push(Xe)}Te===0&&fe.push(Se)}}Fe=Ni.triangulateShape(ne,fe)}let k=Fe.length,L=d+M;for(let ne=0;ne<Pe;ne++){let fe=u?Oe(P[ne],se[ne],L):P[ne];b?(_.copy(D.normals[0]).multiplyScalar(fe.x),A.copy(D.binormals[0]).multiplyScalar(fe.y),E.copy(w[0]).add(_).add(A),ee(E.x,E.y,E.z)):ee(fe.x,fe.y,0)}for(let ne=1;ne<=h;ne++)for(let fe=0;fe<Pe;fe++){let j=u?Oe(P[fe],se[fe],L):P[fe];b?(_.copy(D.normals[ne]).multiplyScalar(j.x),A.copy(D.binormals[ne]).multiplyScalar(j.y),E.copy(w[ne]).add(_).add(A),ee(E.x,E.y,E.z)):ee(j.x,j.y,f/h*ne)}for(let ne=m-1;ne>=0;ne--){let fe=ne/m,j=p*Math.cos(fe*Math.PI/2),Te=d*Math.sin(fe*Math.PI/2)+M;for(let I=0,H=Ne.length;I<H;I++){let Y=Oe(Ne[I],N[I],Te);ee(Y.x,Y.y,f+j)}for(let I=0,H=re.length;I<H;I++){let Y=re[I];ge=q[I];for(let le=0,de=Y.length;le<de;le++){let Se=Oe(Y[le],ge[le],Te);b?ee(Se.x,Se.y+w[h-1].y,w[h-1].x+j):ee(Se.x,Se.y,f+j)}}}T(),F();function T(){let ne=s.length/3;if(u){let fe=0,j=Pe*fe;for(let Te=0;Te<k;Te++){let I=Fe[Te];me(I[2]+j,I[1]+j,I[0]+j)}fe=h+m*2,j=Pe*fe;for(let Te=0;Te<k;Te++){let I=Fe[Te];me(I[0]+j,I[1]+j,I[2]+j)}}else{for(let fe=0;fe<k;fe++){let j=Fe[fe];me(j[2],j[1],j[0])}for(let fe=0;fe<k;fe++){let j=Fe[fe];me(j[0]+Pe*h,j[1]+Pe*h,j[2]+Pe*h)}}n.addGroup(ne,s.length/3-ne,0)}function F(){let ne=s.length/3,fe=0;z(Ne,fe),fe+=Ne.length;for(let j=0,Te=re.length;j<Te;j++){let I=re[j];z(I,fe),fe+=I.length}n.addGroup(ne,s.length/3-ne,1)}function z(ne,fe){let j=ne.length;for(;--j>=0;){let Te=j,I=j-1;I<0&&(I=ne.length-1);for(let H=0,Y=h+m*2;H<Y;H++){let le=Pe*H,de=Pe*(H+1),Se=fe+Te+le,C=fe+I+le,pe=fe+I+de,Xe=fe+Te+de;Le(Se,C,pe,Xe)}}}function ee(ne,fe,j){l.push(ne),l.push(fe),l.push(j)}function me(ne,fe,j){ce(ne),ce(fe),ce(j);let Te=s.length/3,I=v.generateTopUV(n,s,Te-3,Te-2,Te-1);De(I[0]),De(I[1]),De(I[2])}function Le(ne,fe,j,Te){ce(ne),ce(fe),ce(Te),ce(fe),ce(j),ce(Te);let I=s.length/3,H=v.generateSideWallUV(n,s,I-6,I-3,I-2,I-1);De(H[0]),De(H[1]),De(H[3]),De(H[1]),De(H[2]),De(H[3])}function ce(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function De(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ca[s.type]().fromJSON(s)),new i(n,e.options)}},kd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],p=e[s*3+1],d=e[s*3+2],M=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-f),new ut(u,1-d),new ut(M,1-g)]:[new ut(a,1-l),new ut(h,1-f),new ut(p,1-d),new ut(m,1-g)]}};function Gd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var us=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ho=class i extends dn{constructor(e=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new Q,u=new ut,p=new Q,d=new Q,M=new Q,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=g*1,p.y=-m,p.z=g*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(d)}for(let v=0;v<=t;v++){let w=n+v*h*s,b=Math.sin(w),D=Math.cos(w);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*b,f.y=e[A].y,f.z=e[A].x*D,o.push(f.x,f.y,f.z),u.x=v/t,u.y=A/(e.length-1),a.push(u.x,u.y);let _=l[3*A+0]*b,E=l[3*A+1],W=l[3*A+0]*D;c.push(_,E,W)}}for(let v=0;v<t;v++)for(let w=0;w<e.length-1;w++){let b=w+v*e.length,D=b,A=b+e.length,_=b+e.length+1,E=b+1;r.push(D,A,E),r.push(_,E,A)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var An=class i extends dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,p=[],d=[],M=[],m=[];for(let g=0;g<h;g++){let v=g*u-o;for(let w=0;w<c;w++){let b=w*f-r;d.push(b,-v,0),M.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let w=v+c*g,b=v+c*(g+1),D=v+1+c*(g+1),A=v+1+c*g;p.push(w,b,A),p.push(b,D,A)}this.setIndex(p),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(M,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},uo=class i extends dn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,p=new Q,d=new ut;for(let M=0;M<=s;M++){for(let m=0;m<=n;m++){let g=r+m/n*o;p.x=f*Math.cos(g),p.y=f*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}f+=u}for(let M=0;M<s;M++){let m=M*(n+1);for(let g=0;g<n;g++){let v=g+m,w=v,b=v+n+1,D=v+n+2,A=v+1;a.push(w,b,A),a.push(b,D,A)}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},fo=class i extends dn{constructor(e=new hs([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function c(h){let f=s.length/3,u=h.extractPoints(t),p=u.shape,d=u.holes;Ni.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let v=d[m];Ni.isClockWise(v)===!0&&(d[m]=v.reverse())}let M=Ni.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let v=d[m];p=p.concat(v)}for(let m=0,g=p.length;m<g;m++){let v=p[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=M.length;m<g;m++){let v=M[m],w=v[0]+f,b=v[1]+f,D=v[2]+f;n.push(w,b,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Vd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Vd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var _n=class i extends dn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new Q,u=new Q,p=[],d=[],M=[],m=[];for(let g=0;g<=n;g++){let v=[],w=g/n,b=o+w*a,D=e*Math.cos(b),A=Math.sqrt(e*e-D*D),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let W=E/t,P=s+W*r;f.x=-A*Math.cos(P),f.y=D,f.z=A*Math.sin(P),d.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),m.push(W+_,1-w),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let w=h[g][v+1],b=h[g][v],D=h[g+1][v],A=h[g+1][v+1];(g!==0||o>0)&&p.push(w,b,A),(g!==n-1||l<Math.PI)&&p.push(b,D,A)}this.setIndex(p),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(M,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ps=class i extends dn{constructor(e=new io(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Q,l=new Q,c=new ut,h=new Q,f=[],u=[],p=[],d=[];M(),this.setIndex(d),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(p,2));function M(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),v(),g()}function m(w){h=e.getPointAt(w/t,h);let b=o.normals[w],D=o.binormals[w];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,E=Math.sin(_),W=-Math.cos(_);l.x=W*b.x+E*D.x,l.y=W*b.y+E*D.y,l.z=W*b.z+E*D.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=t;w++)for(let b=1;b<=s;b++){let D=(s+1)*(w-1)+(b-1),A=(s+1)*w+(b-1),_=(s+1)*w+b,E=(s+1)*(w-1)+b;d.push(D,A,E),d.push(A,_,E)}}function v(){for(let w=0;w<=t;w++)for(let b=0;b<=s;b++)c.x=w/t,c.y=b/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ca[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(eu(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(eu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:on.workingColorSpace}var Ku={clone:Os,merge:Yn},Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=Hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pa=class extends gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qt=class extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var La=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Da=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vc:r=e,a=2*t-n;break;case Mc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:o=e,l=2*n-t;break;case Mc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-t)/(s-t),M=d*d,m=M*d,g=-u*m+2*u*M-u*d,v=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*d+1,w=(-1-p)*m+(1.5+p)*M+.5*d,b=p*m-p*M;for(let D=0;D!==a;++D)r[D]=g*o[h+D]+v*o[c+D]+w*o[l+D]+b*o[f+D];return r}},Ua=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Fa=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oa=class extends fs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-t)/(s-t),M=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*M+o[l+m]*d;return r}let u=a*2,p=e-1;for(let d=0;d!==a;++d){let M=o[c+d],m=o[l+d],g=p*u+d*2,v=f[g],w=f[g+1],b=e*u+d*2,D=h[b],A=h[b+1],_=Yd(n,t,v,D,s);r[d]=Qu(_,M,w,A,m)}return r}};function Qu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Yd(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Qu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=qd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ui=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nr(t,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nr(e.times,Array),values:nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oa(e.settings)&&(n.settings={inTangents:nr(e.settings.inTangents,Array),outTangents:nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case va:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break;case xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oa(this.settings)&&(tu(this.settings.inTangents,e),tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oa(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Gt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Zf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let d=0;d!==n;++d){let M=t[f+d];if(M!==t[u+d]||M!==t[p+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=va;var ds=class extends ui{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=zr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="color";var za=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="number";var ka=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},po=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends ui{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=zr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="vector";var Va=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ju=new Va,Ha=class{constructor(e){this.manager=e!==void 0?e:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=class extends On{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vr=class extends mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_c=new Yt,iu=new Q,su=new Q,Wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(iu),su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){_c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_c,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(_c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},aa=new Q,la=new Hn,Pi=new Q,go=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(aa,la,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,la,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(aa,la,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,la,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new Q,ru=new ut,ou=new ut,$n=class extends go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,ru,ou),t.subVectors(ou,ru)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _o=class extends go{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ac=class extends Wa{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new Ac}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ir=-90,sr=1,Mr=class extends On{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $n(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new $n(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new $n(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new $n(ir,sr,e,t);a.layers=this.layers,this.add(a);let l=new $n(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new $n(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Xa=class extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",Zd=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",Jd="[^"+nh.replace("\\.","")+"]",$d=/((?:WC+[\/:])*)/.source.replace("WC",ih),Kd=/(WCOD+)?/.source.replace("WCOD",Jd),Qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),ep=new RegExp("^"+$d+Kd+Qd+jd+"$"),tp=["material","materials","bones","map"],ca=["__proto__","constructor","prototype"],Ec=class{constructor(e,t,n){let s=n||yn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zd,"")}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(ca.includes(n)||ca.includes(t.objectIndex)||ca.includes(s)||ca.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yn.Composite=Ec;yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yn.prototype.GetterByBindingType=[yn.prototype._getValue_direct,yn.prototype._getValue_array,yn.prototype._getValue_arrayElement,yn.prototype._getValue_toArray];yn.prototype.SetterByBindingTypeAndVersioning=[[yn.prototype._setValue_direct,yn.prototype._setValue_direct_setNeedsUpdate,yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_array,yn.prototype._setValue_array_setNeedsUpdate,yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_arrayElement,yn.prototype._setValue_arrayElement_setNeedsUpdate,yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_fromArray,yn.prototype._setValue_fromArray_setNeedsUpdate,yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ox=new Float32Array(1);var Rc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function sh(i,e,t,n){let s=np(n);switch(t){case Yc:return i*e;case $a:return i*e/s.components*s.byteLength;case Ka:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case Qa:return i*e*2/s.components*s.byteLength;case Zc:return i*e*3/s.components*s.byteLength;case Ri:return i*e*4/s.components*s.byteLength;case ja:return i*e*4/s.components*s.byteLength;case So:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(i,16)*Math.max(e,8)/4;case el:case nl:return Math.max(i,8)*Math.max(e,8)/2;case sl:case rl:case al:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:case Ao:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tl:case wl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case El:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Eo:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function np(i){switch(i){case ii:case Hc:return{byteLength:1,components:1};case br:case Wc:case Ei:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case Ai:case Ya:case ei:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lp(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let M=u[p],m=u[d];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++p,u[p]=m)}u.length=p+1;for(let d=0,M=u.length;d<M;d++){let m=u[d];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var cp=`#ifdef USE_ALPHAHASH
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
}`,en={alphahash_fragment:cp,alphahash_pars_fragment:hp,alphamap_fragment:up,alphamap_pars_fragment:fp,alphatest_fragment:dp,alphatest_pars_fragment:pp,aomap_fragment:mp,aomap_pars_fragment:gp,batching_pars_vertex:_p,batching_vertex:xp,begin_vertex:yp,beginnormal_vertex:vp,bsdfs:Mp,iridescence_fragment:Sp,bumpmap_pars_fragment:bp,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Ep,color_fragment:Rp,color_pars_fragment:Cp,color_pars_vertex:Ip,color_vertex:Pp,common:Lp,defaultnormal_vertex:Dp,displacementmap_pars_vertex:Np,displacementmap_vertex:Up,emissivemap_fragment:Fp,emissivemap_pars_fragment:Op,colorspace_fragment:Bp,colorspace_pars_fragment:zp,envmap_fragment:kp,envmap_common_pars_fragment:Gp,envmap_pars_fragment:Vp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:em,envmap_vertex:Wp,fog_vertex:Xp,fog_pars_vertex:qp,fog_fragment:Yp,fog_pars_fragment:Zp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:$p,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:Qp,lights_pars_begin:jp,lights_toon_fragment:tm,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:om,lights_fragment_begin:am,lights_fragment_maps:lm,lights_fragment_end:cm,lightprobes_pars_fragment:hm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:pm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:_m,map_particle_pars_fragment:xm,metalnessmap_fragment:ym,metalnessmap_pars_fragment:vm,morphinstance_vertex:Mm,morphcolor_vertex:Sm,morphnormal_vertex:bm,morphtarget_pars_vertex:Tm,morphtarget_vertex:wm,normal_fragment_begin:Am,normal_fragment_maps:Em,normal_pars_fragment:Rm,normal_pars_vertex:Cm,normal_vertex:Im,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Um,opaque_fragment:Fm,packing:Om,premultiplied_alpha_fragment:Bm,project_vertex:zm,dithering_fragment:km,dithering_pars_fragment:Gm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:Xm,shadowmap_vertex:qm,shadowmask_pars_fragment:Ym,skinbase_vertex:Zm,skinning_pars_vertex:Jm,skinning_vertex:$m,skinnormal_vertex:Km,specularmap_fragment:Qm,specularmap_pars_fragment:jm,tonemapping_fragment:e0,tonemapping_pars_fragment:t0,transmission_fragment:n0,transmission_pars_fragment:i0,uv_pars_fragment:s0,uv_pars_vertex:r0,uv_vertex:o0,worldpos_vertex:a0,background_vert:l0,background_frag:c0,backgroundCube_vert:h0,backgroundCube_frag:u0,cube_vert:f0,cube_frag:d0,depth_vert:p0,depth_frag:m0,distance_vert:g0,distance_frag:_0,equirect_vert:x0,equirect_frag:y0,linedashed_vert:v0,linedashed_frag:M0,meshbasic_vert:S0,meshbasic_frag:b0,meshlambert_vert:T0,meshlambert_frag:w0,meshmatcap_vert:A0,meshmatcap_frag:E0,meshnormal_vert:R0,meshnormal_frag:C0,meshphong_vert:I0,meshphong_frag:P0,meshphysical_vert:L0,meshphysical_frag:D0,meshtoon_vert:N0,meshtoon_frag:U0,points_vert:F0,points_frag:O0,shadow_vert:B0,shadow_frag:z0,sprite_vert:k0,sprite_frag:G0},Io=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Ds});r.uniforms.tEquirect.value=t;let o=new Nt(s,r),a=t.minFilter;return t.minFilter===Us&&(t.minFilter=Kn),new Mr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ul=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new Nt(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===es||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ef(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fl(i,e,t){return new Io(i,{minFilter:Us,generateMipmaps:e,type:Ei,colorSpace:kr,depthBuffer:t})}function wr(i,e,t){return new gi({name:i,uniforms:e,vertexShader:en.cube_vert,fragmentShader:t,side:Sn,blending:Ds,depthTest:!1,depthWrite:!1})}function ef(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var V0=256,nf=256,H0=512,ah=class{constructor(e){this._cubeMapGenerator=new Ul(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Pl(6/r),16),V0),a=Math.min(2*o,nf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Fl(o,!1,!1),n.texture.minFilter=Kn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=W0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===es||e.mapping===_s?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Pl(s),nf),H0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function W0(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Gi={basic:{uniforms:Yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:en.meshbasic_vert,fragmentShader:en.meshbasic_frag},lambert:{uniforms:Yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:en.meshlambert_vert,fragmentShader:en.meshlambert_frag},phong:{uniforms:Yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:en.meshphong_vert,fragmentShader:en.meshphong_frag},standard:{uniforms:Yn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag},toon:{uniforms:Yn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:en.meshtoon_vert,fragmentShader:en.meshtoon_frag},matcap:{uniforms:Yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:en.meshmatcap_vert,fragmentShader:en.meshmatcap_frag},points:{uniforms:Yn([wt.points,wt.fog]),vertexShader:en.points_vert,fragmentShader:en.points_frag},dashed:{uniforms:Yn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:en.linedashed_vert,fragmentShader:en.linedashed_frag},depth:{uniforms:Yn([wt.common,wt.displacementmap]),vertexShader:en.depth_vert,fragmentShader:en.depth_frag},normal:{uniforms:Yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:en.meshnormal_vert,fragmentShader:en.meshnormal_frag},sprite:{uniforms:Yn([wt.sprite,wt.fog]),vertexShader:en.sprite_vert,fragmentShader:en.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:en.background_vert,fragmentShader:en.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:en.backgroundCube_vert,fragmentShader:en.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:en.cube_vert,fragmentShader:en.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:en.equirect_vert,fragmentShader:en.equirect_frag},distance:{uniforms:Yn([wt.common,wt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:en.distance_vert,fragmentShader:en.distance_frag},shadow:{uniforms:Yn([wt.lights,wt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:en.shadow_vert,fragmentShader:en.shadow_frag}};Gi.physical={uniforms:Yn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag};var Dl={r:0,b:0,g:0},X0=new Yt,bf=new Zt;bf.set(-1,0,0,0,1,0,0,0,1);function q0(i,e,t,n,s,r){let o=new Bt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,d=null;function M(D){let A=D.isScene===!0?D.background:null;if(A&&A.isTexture){let _=A.mapping;(_===es||_===_s||_===vo||_===Mo)&&D.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=m(D):A=e.get(A)}return A}function m(D){let A=D.background,_=p.get(D);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(D,_));let E=D.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==E){let W=A.image;if(!(W&&(A.isCubeTexture===!0?W.length===6&&W.includes(void 0)===!1:W.height>0)))return null;d===null&&(d=new ah(i)),_.renderTarget=d.fromTexture(A,E,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function g(D){let A=!1,_=M(D);_===null?w(o,a):_&&_.isColor&&(w(_,1),A=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(D,A){let _=M(A);_&&_.isCubeTexture?(c===void 0&&(c=new Nt(new ln(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Os(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,W,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bf),c.material.toneMapped=on.getTransfer(_.colorSpace)!==fn,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Nt(new An(2,2),new gi({name:"BackgroundMaterial",uniforms:Os(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=on.getTransfer(_.colorSpace)!==fn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function w(D,A){D.getRGB(Dl,th(i)),t.buffers.color.setClear(Dl.r,Dl.g,Dl.b,A,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(D,A=1){o.set(D),a=A,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,w(o,a)},render:g,addToRenderList:v,dispose:b}}function Y0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(re,ie,oe,ve,Ne){let Oe=!1,Pe=f(re,ve,oe,ie);r!==Pe&&(r=Pe,c(r.object)),Oe=p(re,ve,oe,Ne),Oe&&d(re,ve,oe,Ne),Ne!==null&&e.update(Ne,i.ELEMENT_ARRAY_BUFFER),(Oe||o)&&(o=!1,b(re,ie,oe,ve),Ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Ne).buffer))}function l(){return i.createVertexArray()}function c(re){return i.bindVertexArray(re)}function h(re){return i.deleteVertexArray(re)}function f(re,ie,oe,ve){let Ne=ve.wireframe===!0,Oe=n[ie.id];Oe===void 0&&(Oe={},n[ie.id]=Oe);let Pe=re.isInstancedMesh===!0?re.id:0,ke=Oe[Pe];ke===void 0&&(ke={},Oe[Pe]=ke);let N=ke[oe.id];N===void 0&&(N={},ke[oe.id]=N);let q=N[Ne];return q===void 0&&(q=u(l()),N[Ne]=q),q}function u(re){let ie=[],oe=[],ve=[];for(let Ne=0;Ne<t;Ne++)ie[Ne]=0,oe[Ne]=0,ve[Ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ie,enabledAttributes:oe,attributeDivisors:ve,object:re,attributes:{},index:null}}function p(re,ie,oe,ve){let Ne=r.attributes,Oe=ie.attributes,Pe=0,ke=oe.getAttributes();for(let N in ke)if(ke[N].location>=0){let ge=Ne[N],se=Oe[N];if(se===void 0&&(N==="instanceMatrix"&&re.instanceMatrix&&(se=re.instanceMatrix),N==="instanceColor"&&re.instanceColor&&(se=re.instanceColor)),ge===void 0||ge.attribute!==se||se&&ge.data!==se.data)return!0;Pe++}return r.attributesNum!==Pe||r.index!==ve}function d(re,ie,oe,ve){let Ne={},Oe=ie.attributes,Pe=0,ke=oe.getAttributes();for(let N in ke)if(ke[N].location>=0){let ge=Oe[N];ge===void 0&&(N==="instanceMatrix"&&re.instanceMatrix&&(ge=re.instanceMatrix),N==="instanceColor"&&re.instanceColor&&(ge=re.instanceColor));let se={};se.attribute=ge,ge&&ge.data&&(se.data=ge.data),Ne[N]=se,Pe++}r.attributes=Ne,r.attributesNum=Pe,r.index=ve}function M(){let re=r.newAttributes;for(let ie=0,oe=re.length;ie<oe;ie++)re[ie]=0}function m(re){g(re,0)}function g(re,ie){let oe=r.newAttributes,ve=r.enabledAttributes,Ne=r.attributeDivisors;oe[re]=1,ve[re]===0&&(i.enableVertexAttribArray(re),ve[re]=1),Ne[re]!==ie&&(i.vertexAttribDivisor(re,ie),Ne[re]=ie)}function v(){let re=r.newAttributes,ie=r.enabledAttributes;for(let oe=0,ve=ie.length;oe<ve;oe++)ie[oe]!==re[oe]&&(i.disableVertexAttribArray(oe),ie[oe]=0)}function w(re,ie,oe,ve,Ne,Oe,Pe){Pe===!0?i.vertexAttribIPointer(re,ie,oe,Ne,Oe):i.vertexAttribPointer(re,ie,oe,ve,Ne,Oe)}function b(re,ie,oe,ve){M();let Ne=ve.attributes,Oe=oe.getAttributes(),Pe=ie.defaultAttributeValues;for(let ke in Oe){let N=Oe[ke];if(N.location>=0){let q=Ne[ke];if(q===void 0&&(ke==="instanceMatrix"&&re.instanceMatrix&&(q=re.instanceMatrix),ke==="instanceColor"&&re.instanceColor&&(q=re.instanceColor)),q!==void 0){let ge=q.normalized,se=q.itemSize,Fe=e.get(q);if(Fe===void 0)continue;let k=Fe.buffer,L=Fe.type,T=Fe.bytesPerElement,F=L===i.INT||L===i.UNSIGNED_INT||q.gpuType===Ya;if(q.isInterleavedBufferAttribute){let z=q.data,ee=z.isInterleavedBuffer===!0?z.stride:z.itemSize,me=q.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let Le=0;Le<N.locationSize;Le++)g(N.location+Le,z.meshPerAttribute);re.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Le=0;Le<N.locationSize;Le++)m(N.location+Le);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Le=0;Le<N.locationSize;Le++)w(N.location+Le,se/N.locationSize,L,ge,ee*T,(me+se/N.locationSize*Le)*T,F)}else{if(q.isInstancedBufferAttribute){for(let z=0;z<N.locationSize;z++)g(N.location+z,q.meshPerAttribute);re.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let z=0;z<N.locationSize;z++)m(N.location+z);i.bindBuffer(i.ARRAY_BUFFER,k);for(let z=0;z<N.locationSize;z++)w(N.location+z,se/N.locationSize,L,ge,se*T,se/N.locationSize*z*T,F)}}else if(Pe!==void 0){let ge=Pe[ke];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(N.location,ge);break;case 3:i.vertexAttrib3fv(N.location,ge);break;case 4:i.vertexAttrib4fv(N.location,ge);break;default:i.vertexAttrib1fv(N.location,ge)}}}}v()}function D(){W();for(let re in n){let ie=n[re];for(let oe in ie){let ve=ie[oe];for(let Ne in ve){let Oe=ve[Ne];for(let Pe in Oe)h(Oe[Pe].object),delete Oe[Pe];delete ve[Ne]}}delete n[re]}}function A(re){if(n[re.id]===void 0)return;let ie=n[re.id];for(let oe in ie){let ve=ie[oe];for(let Ne in ve){let Oe=ve[Ne];for(let Pe in Oe)h(Oe[Pe].object),delete Oe[Pe];delete ve[Ne]}}delete n[re.id]}function _(re){for(let ie in n){let oe=n[ie];for(let ve in oe){let Ne=oe[ve];if(Ne[re.id]===void 0)continue;let Oe=Ne[re.id];for(let Pe in Oe)h(Oe[Pe].object),delete Oe[Pe];delete Ne[re.id]}}}function E(re){for(let ie in n){let oe=n[ie],ve=re.isInstancedMesh===!0?re.id:0,Ne=oe[ve];if(Ne!==void 0){for(let Oe in Ne){let Pe=Ne[Oe];for(let ke in Pe)h(Pe[ke].object),delete Pe[ke];delete Ne[Oe]}delete oe[ve],Object.keys(oe).length===0&&delete n[ie]}}}function W(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:W,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:m,disableUnusedAttributes:v}}function Z0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function J0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ri&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ii&&_!==ei&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:b,maxSamples:D,samples:A}}function $0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new li,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,w=v*4,b=g.clippingState||null;l.value=b,b=h(d,u,w,p);for(let D=0;D!==w;++D)b[D]=t[D];g.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,d){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=l.value,d!==!0||m===null){let g=p+M*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,b=p;w!==M;++w,b+=4)o.copy(f[w]).applyMatrix4(v,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}var sf=256,K0=3,Q0=20,Tf=256,wf=16,j0=3,eg=new Q,tg=new Bt,Ol=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ul(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=eg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(tg));let m=new Mr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sf,Pl(e))}_fromTexture(e,t){e.mapping===es||e.mapping===_s?this._setSize(e.image.length===0?sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fl(e,!1,!1),n=Math.log2(e)-K0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ng(),this._integrationMaterial=ig());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-j0)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Tf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ng(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function rg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===vo||p===Mo)if(e.has(u)){let d=e.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let M=new Io(d.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===vo||p===Mo,M=p===es||p===_s;if(d||M){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ol(i)),m=d?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return d&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new Ol(i)),m=d?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===vo?u.mapping=es:p===Mo&&(u.mapping=_s),u}function l(u){let p=0,d=6;for(let M=0;M<d;M++)u[M]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function og(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function ag(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let M=r.get(d);M&&(e.remove(M),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function h(d){let M=d.attributes;for(let m in M)e.update(M[m],i.ARRAY_BUFFER)}function f(d){let M=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let v=M!==null?M.count:m.count-1,w=m.count>=65535?pr:dr,b=new w(Math.ceil(v/3)*6,1),D=b.array;if(M!==null){let _=M.array;g=M.version;for(let E=0,W=0;E<v;E+=3){let P=_[E+0],re=_[E+1],ie=_[E+2];D[W++]=P,D[W++]=re,D[W++]=re,D[W++]=ie,D[W++]=ie,D[W++]=P}}else{g=m.version;for(let _=0,E=0;_<v;_+=3){let W=_+0,P=_+1,re=_+2;D[E++]=W,D[E++]=P,D[E++]=P,D[E++]=re,D[E++]=re,D[E++]=W}}b.version=g;let A=r.get(d);A&&e.remove(A),r.set(d,b)}function u(d){let M=r.get(d);if(M){let m=d.index;m!==null&&M.version<m.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in s){let M=s[d].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function lg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let M=0;for(let m=0;m<p;m++)M+=u[m];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hg(i,e,t){let n=new WeakMap,s=new gn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let W=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",W)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;p===!0&&(w=1),d===!0&&(w=2),M===!0&&(w=3);let b=a.attributes.position.count*w,D=1;b>e.maxTextureSize&&(D=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*D*4*f),_=new Wr(A,b,D,f);_.type=ei,_.needsUpdate=!0;let E=w*4;for(let P=0;P<f;P++){let re=m[P],ie=g[P],oe=v[P],ve=b*D*4*P;for(let Ne=0;Ne<re.count;Ne++){let Oe=Ne*E;p===!0&&(s.fromBufferAttribute(re,Ne),A[ve+Oe+0]=s.x,A[ve+Oe+1]=s.y,A[ve+Oe+2]=s.z,A[ve+Oe+3]=0),d===!0&&(s.fromBufferAttribute(ie,Ne),A[ve+Oe+4]=s.x,A[ve+Oe+5]=s.y,A[ve+Oe+6]=s.z,A[ve+Oe+7]=0),M===!0&&(s.fromBufferAttribute(oe,Ne),A[ve+Oe+8]=s.x,A[ve+Oe+9]=s.y,A[ve+Oe+10]=s.z,A[ve+Oe+11]=oe.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new ut(b,D)},n.set(a,u),a.addEventListener("dispose",W)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ug(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var fg={[Uc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[yo]:"ACES_FILMIC_TONE_MAPPING",[zc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Bc]:"CUSTOM_TONE_MAPPING"};function dg(i,e,t,n,s,r){let o=new ci(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new dn;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let f=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Nt(h,f),p=new _o(-1,1,1,-1,0,1),d=null,M=null,m=!1,g,v=null,w=[],b=!1,D=performance.now();this.setSize=function(A,_){o.setSize(A,_),a!==null&&a.setSize(A,_),l!==null&&l.setSize(A,_);for(let E=0;E<w.length;E++){let W=w[E];W.setSize&&W.setSize(A,_)}},this.setEffects=function(A){w=A,b=w.length>0&&w[0].isRenderPass===!0;let _=o.width,E=o.height;w.length>0&&a===null&&(a=new ci(_,E,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new ci(_,E,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let W=s===!0&&w.some(P=>P.needsDepthTexture===!0);W!==(o.depthTexture!==null)&&(W===!0&&c===null&&(c=new Ki(_,E),r===!0&&(c.format=zi,c.type=Fs)),o.dispose(),o.depthTexture=W?c:null,o.resolveDepthBuffer=W,o.storeMultisampledDepthBuffer=W);for(let P=0;P<w.length;P++){let re=w[P];re.setSize&&re.setSize(_,E),W&&re.needsDepthTexture===!0&&re.setDepthTexture&&re.setDepthTexture(c)}},this.begin=function(A,_){if(m||A.toneMapping===Bi&&w.length===0)return!1;if(v=_,_!==null){let E=_.width,W=_.height;(o.width!==E||o.height!==W)&&this.setSize(E,W)}return b===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=Bi,!0},this.hasRenderPass=function(){return b},this.end=function(A){A.toneMapping=g,m=!0;let _=performance.now(),E=(_-D)/1e3;D=_;let W=o,P=a;for(let re=0;re<w.length;re++){let ie=w[re];ie.enabled!==!1&&(ie.render(A,P,W,E),ie.needsSwap!==!1&&(W=P,P=P===a?l:a))}if(d!==A.outputColorSpace||M!==A.toneMapping){d=A.outputColorSpace,M=A.toneMapping,f.defines={},on.getTransfer(d)===fn&&(f.defines.SRGB_TRANSFER="");let re=fg[M];re&&(f.defines[re]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=W.texture,A.setRenderTarget(v),A.render(u,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Af=new Qn,Ef=new Ki(1,1),Rf=new Kr(1),Cf=new Wr,If=new Ta,Pf=new $r,rf=[],of=[],af=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function Ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rf[s];if(r===void 0&&(r=new Float32Array(s),rf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zl(i,e){let t=of[e];t===void 0&&(t=new Int32Array(e),of[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;i.uniform2fv(this.addr,e),zn(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bn(t,e))return;i.uniform3fv(this.addr,e),zn(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;i.uniform4fv(this.addr,e),zn(t,e)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zn(t,e)}else{if(Bn(t,n))return;cf.set(n),i.uniformMatrix2fv(this.addr,!1,cf),zn(t,n)}}function yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zn(t,e)}else{if(Bn(t,n))return;lf.set(n),i.uniformMatrix3fv(this.addr,!1,lf),zn(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zn(t,e)}else{if(Bn(t,n))return;af.set(n),i.uniformMatrix4fv(this.addr,!1,af),zn(t,n)}}function Mg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;i.uniform2iv(this.addr,e),zn(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bn(t,e))return;i.uniform3iv(this.addr,e),zn(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;i.uniform4iv(this.addr,e),zn(t,e)}}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;i.uniform2uiv(this.addr,e),zn(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bn(t,e))return;i.uniform3uiv(this.addr,e),zn(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;i.uniform4uiv(this.addr,e),zn(t,e)}}function kl(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kl(Ef):r=Af,t.setTexture2D(e||r,s)}function Ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||If,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kl(Rf):r=Pf,t.setTextureCube(e||r,s)}function Lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cf,s)}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return xg;case 35675:return yg;case 35676:return vg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return Tg;case 5125:return wg;case 36294:return Ag;case 36295:return Eg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ng(i,e){i.uniform1fv(this.addr,e)}function Ug(i,e){let t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function Fg(i,e){let t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function Og(i,e){let t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function Bg(i,e){let t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zg(i,e){let t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kg(i,e){let t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gg(i,e){i.uniform1iv(this.addr,e)}function Vg(i,e){i.uniform2iv(this.addr,e)}function Hg(i,e){i.uniform3iv(this.addr,e)}function Wg(i,e){i.uniform4iv(this.addr,e)}function Xg(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function Yg(i,e){i.uniform3uiv(this.addr,e)}function Zg(i,e){i.uniform4uiv(this.addr,e)}function Jg(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=kl(Ef):o=Af;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function $g(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||If,r[o])}function Kg(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=kl(Rf):o=Pf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Qg(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cf,r[o])}function jg(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return kg;case 5124:case 35670:return Gg;case 35667:case 35671:return Vg;case 35668:case 35672:return Hg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Qg}}var lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dg(t.type)}},ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}},hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},rh=/(\w+)(\])?(\[|\.)?/g;function hf(i,e){i.seq.push(e),i.map[e.id]=e}function e_(i,e,t){let n=i.name,s=n.length;for(rh.lastIndex=0;;){let r=rh.exec(n),o=rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hf(t,c===void 0?new lh(a,i,e):new ch(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new hh(a),hf(t,f)),t=f}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);e_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function uf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var t_=37297,n_=0;function i_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ff=new Zt;function s_(i){on._getMatrix(ff,on.workingColorSpace,i);let e=`mat3( ${ff.elements.map(t=>t.toFixed(4))} )`;switch(on.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case fn:return[e,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function df(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+i_(i.getShaderSource(e),a)}else return r}function r_(i,e){let t=s_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o_={[Uc]:"Linear",[Fc]:"Reinhard",[Oc]:"Cineon",[yo]:"ACESFilmic",[zc]:"AgX",[kc]:"Neutral",[Bc]:"Custom"};function a_(i,e){let t=o_[e];return t===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nl=new Q;function l_(){on.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function h_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function u_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Co(i){return i!==""}function pf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(i){return i.replace(f_,d_)}function d_(i,e){let t=en[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uh(t)}var p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(i){return i.replace(p_,m_)}function m_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var g_={[xo]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function __(i){return g_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x_={[_s]:"ENVMAP_MODE_REFRACTION"};function y_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v_={[Nc]:"ENVMAP_BLENDING_MULTIPLY",[Ru]:"ENVMAP_BLENDING_MIX",[Cu]:"ENVMAP_BLENDING_ADD"};function M_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v_[i.combine]||"ENVMAP_BLENDING_NONE"}function S_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=__(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=y_(t),f=M_(t),u=c_(t),p=h_(r),d=s.createProgram(),M,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Co).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(M=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?en.tonemapping_pars_fragment:"",t.toneMapping!==Bi?a_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",en.colorspace_pars_fragment,r_("linearToOutputTexel",t.outputColorSpace),l_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),o=uh(o),o=pf(o,t),o=mf(o,t),a=uh(a),a=pf(a,t),a=mf(a,t),o=gf(o),a=gf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+M+o,w=g+m+a,b=uf(s,s.VERTEX_SHADER,v),D=uf(s,s.FRAGMENT_SHADER,w);s.attachShader(d,b),s.attachShader(d,D),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function A(P){if(i.debug.checkShaderErrors){let re=s.getProgramInfoLog(d)||"",ie=s.getShaderInfoLog(b)||"",oe=s.getShaderInfoLog(D)||"",ve=re.trim(),Ne=ie.trim(),Oe=oe.trim(),Pe=!0,ke=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(Pe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,b,D);else{let N=df(s,b,"vertex"),q=df(s,D,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+ve+`
`+N+`
`+q)}else ve!==""?Ht("WebGLProgram: Program Info Log:",ve):(Ne===""||Oe==="")&&(ke=!1);ke&&(P.diagnostics={runnable:Pe,programLog:ve,vertexShader:{log:Ne,prefix:M},fragmentShader:{log:Oe,prefix:m}})}s.deleteShader(b),s.deleteShader(D),_=new Tr(s,d),E=u_(s,d)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(d,t_)),W},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n_++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=D,this}var b_=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dh(e),t.set(e,n)),n}},dh=class{constructor(e){this.id=b_++,this.code=e,this.usedTimes=0}};function T_(i){return i===xs||i===Ao||i===Eo}function w_(i,e,t,n,s,r){let o=new Xr,a=new fh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,E,W,P,re,ie){let oe=P.fog,ve=re.geometry,Ne=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,Oe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Pe=e.get(_.envMap||Ne,Oe),ke=u[_.type],N=n.precision;_.precision!==null&&(N=n.getMaxPrecision(_.precision),N!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));let q=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,ge=q!==void 0?q.length:0,se=0;ve.morphAttributes.position!==void 0&&(se=1),ve.morphAttributes.normal!==void 0&&(se=2),ve.morphAttributes.color!==void 0&&(se=3);let Fe,k,L,T;if(ke){let Mt=Gi[ke];Fe=Mt.vertexShader,k=Mt.fragmentShader}else{Fe=_.vertexShader,k=_.fragmentShader;let Mt=a.getVertexShaderStage(_),Xt=a.getFragmentShaderStage(_);a.update(_,Mt,Xt),L=Mt.id,T=Xt.id}let F=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),ee=re.isInstancedMesh===!0,me=re.isBatchedMesh===!0,Le=!!_.map,ce=!!_.matcap,De=!!Pe,ne=De&&Pe.isPMREMTexture===!0,fe=!!_.aoMap,j=!!_.lightMap,Te=!!_.bumpMap&&_.wireframe===!1,I=!!_.normalMap,H=!!_.displacementMap,Y=!!_.emissiveMap,le=!!_.metalnessMap,de=!!_.roughnessMap,Se=_.anisotropy>0,C=_.clearcoat>0,pe=_.diffuseRoughness>0,Xe=_.dispersion>0,et=_.retroreflectivity>0,Ue=_.iridescence>0,vt=_.sheen>0,ht=_.transmission>0,it=Se&&!!_.anisotropyMap,R=C&&!!_.clearcoatMap,S=C&&!!_.clearcoatNormalMap,ue=C&&!!_.clearcoatRoughnessMap,we=pe&&!!_.diffuseRoughnessMap,Re=Ue&&!!_.iridescenceMap,Je=Ue&&!!_.iridescenceThicknessMap,Ye=vt&&!!_.sheenColorMap,Ce=vt&&!!_.sheenRoughnessMap,Be=!!_.specularMap,Me=!!_.specularColorMap,Qe=!!_.specularIntensityMap,O=ht&&!!_.transmissionMap,Ae=ht&&!!_.thicknessMap,ze=!!_.gradientMap,st=!!_.alphaMap,mt=_.alphaTest>0,xt=!!_.alphaHash,Ut=!!_.extensions,lt=Bi;_.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(lt=i.toneMapping);let kt=ne?Pe.isCompressedCubeTexture?Pe.image[0].mipmaps:Pe.mipmaps:null,Pt={shaderID:ke,shaderType:_.type,shaderName:_.name,vertexShader:Fe,fragmentShader:k,defines:_.defines,customVertexShaderID:L,customFragmentShaderID:T,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:me,batchingColor:me&&re._colorsTexture!==null,instancing:ee,instancingColor:ee&&re.instanceColor!==null,instancingMorph:ee&&re.morphTexture!==null,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:on.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Le,matcap:ce,envMap:De,envMapMode:De&&Pe.mapping,envMapPMREM:ne,envMapMaxLod:ne?kt.length-1:null,envMapSize:ne?kt[0].width:null,aoMap:fe,lightMap:j,bumpMap:Te,normalMap:I,displacementMap:H,emissiveMap:Y,normalMapObjectSpace:I&&_.normalMapType===Lu,normalMapTangentSpace:I&&_.normalMapType===Il,packedNormalMap:I&&_.normalMapType===Il&&T_(_.normalMap.format),metalnessMap:le,roughnessMap:de,anisotropy:Se,anisotropyMap:it,clearcoat:C,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:ue,diffuseRoughness:pe,diffuseRoughnessMap:we,dispersion:Xe,retroreflection:et,iridescence:Ue,iridescenceMap:Re,iridescenceThicknessMap:Je,sheen:vt,sheenColorMap:Ye,sheenRoughnessMap:Ce,specularMap:Be,specularColorMap:Me,specularIntensityMap:Qe,transmission:ht,transmissionMap:O,thicknessMap:Ae,gradientMap:ze,opaque:_.transparent===!1&&_.blending===gs&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:xt,combine:_.combine,mapUv:Le&&p(_.map.channel),aoMapUv:fe&&p(_.aoMap.channel),lightMapUv:j&&p(_.lightMap.channel),bumpMapUv:Te&&p(_.bumpMap.channel),normalMapUv:I&&p(_.normalMap.channel),displacementMapUv:H&&p(_.displacementMap.channel),emissiveMapUv:Y&&p(_.emissiveMap.channel),metalnessMapUv:le&&p(_.metalnessMap.channel),roughnessMapUv:de&&p(_.roughnessMap.channel),anisotropyMapUv:it&&p(_.anisotropyMap.channel),clearcoatMapUv:R&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:Re&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(_.sheenRoughnessMap.channel),specularMapUv:Be&&p(_.specularMap.channel),specularColorMapUv:Me&&p(_.specularColorMap.channel),specularIntensityMapUv:Qe&&p(_.specularIntensityMap.channel),transmissionMapUv:O&&p(_.transmissionMap.channel),thicknessMapUv:Ae&&p(_.thicknessMap.channel),alphaMapUv:st&&p(_.alphaMap.channel),vertexTangents:!!ve.attributes.tangent&&(I||Se),vertexNormals:!!ve.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!ve.attributes.uv&&(Le||st),fog:!!oe,useFog:_.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||ve.attributes.normal===void 0&&I===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:z,skinning:re.isSkinnedMesh===!0,hasPositionAttribute:ve.attributes.position!==void 0,morphTargets:ve.morphAttributes.position!==void 0,morphNormals:ve.morphAttributes.normal!==void 0,morphColors:ve.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:se,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:ie.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Le&&_.map.isVideoTexture===!0&&on.getTransfer(_.map.colorSpace)===fn,decodeVideoTextureEmissive:Y&&_.emissiveMap.isVideoTexture===!0&&on.getTransfer(_.emissiveMap.colorSpace)===fn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dt,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ut&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&_.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function M(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let W in _.defines)E.push(W),E.push(_.defines[W]);return _.isRawShaderMaterial===!1&&(m(E,_),g(E,_)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let E=u[_.type],W;if(E){let P=Gi[E];W=Ku.clone(P.uniforms)}else W=_.uniforms;return W}function w(_,E){let W=h.get(E);return W!==void 0?++W.usedTimes:(W=new S_(i,E,_,s),c.push(W),h.set(E,W)),W}function b(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function D(_){a.remove(_)}function A(){a.dispose()}return{getParameters:d,getProgramCacheKey:M,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:D,programs:c,dispose:A}}function A_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function E_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,d,M,m,g){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:p,material:d,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:g},i[e]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=d,v.materialVariant=o(u),v.groupOrder=M,v.renderOrder=u.renderOrder,v.z=m,v.group=g),e++,v}function l(u,p,d,M,m,g,v){v.reversedDepth===!0&&(m=-m);let w=a(u,p,d,M,m,g);d.transmission>0?n.push(w):d.transparent===!0?s.push(w):t.push(w)}function c(u,p,d,M,m,g){let v=a(u,p,d,M,m,g);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,p){t.length>1&&t.sort(u||E_),n.length>1&&n.sort(p||xf),s.length>1&&s.sort(p||xf)}function f(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function R_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yf,i.set(n,[o])):s>=r.length?(o=new yf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function C_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new Bt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":t={color:new Bt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[e.id]=t,t}}}function I_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var P_=0;function L_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D_(i){let e=new C_,t=I_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Q,r=new Yt,o=new Yt;function a(c){let h=0,f=0,u=0,p=0,d=0,M=0,m=0,g=0,v=0,w=0,b=0,D=0,A=0,_=0,E=0,W=0;c.sort(L_);for(let re=0,ie=c.length;re<ie;re++){let oe=c[re],ve=oe.color,Ne=oe.intensity,Oe=oe.distance,Pe=null;if(oe.shadow&&oe.shadow.map&&(oe.shadow.map.texture.format===xs?Pe=oe.shadow.map.texture:Pe=oe.shadow.map.depthTexture||oe.shadow.map.texture),oe.isAmbientLight)h+=ve.r*Ne,f+=ve.g*Ne,u+=ve.b*Ne;else if(oe.isSunLight){let ke=e.get(oe);if(ke.color.copy(oe.color).multiplyScalar(oe.intensity),oe.castShadow){let N=oe.shadow,q=t.get(oe);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[d]=q,n.sunShadowMap[d]=Pe;let ge=N.getViewportCount();for(let se=0;se<ge;se++)n.sunShadowMatrix[M+se]=N.getMatrix(se),n.sunShadowCascade[M+se]=N._cascadeData[se];M+=ge,d++}n.sun[p]=ke,p++}else if(oe.isDirectionalLight){let ke=e.get(oe);if(ke.color.copy(oe.color).multiplyScalar(oe.intensity),oe.castShadow){let N=oe.shadow,q=t.get(oe);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize=N.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=Pe,n.directionalShadowMatrix[m]=oe.shadow.matrix,D++}n.directional[m]=ke,m++}else if(oe.isSpotLight){let ke=e.get(oe);ke.position.setFromMatrixPosition(oe.matrixWorld),ke.color.copy(ve).multiplyScalar(Ne),ke.distance=Oe,ke.coneCos=Math.cos(oe.angle),ke.penumbraCos=Math.cos(oe.angle*(1-oe.penumbra)),ke.decay=oe.decay,n.spot[v]=ke;let N=oe.shadow;if(oe.map&&(n.spotLightMap[E]=oe.map,E++,N.updateMatrices(oe),oe.castShadow&&W++),n.spotLightMatrix[v]=N.matrix,oe.castShadow){let q=t.get(oe);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize=N.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=Pe,_++}v++}else if(oe.isRectAreaLight){let ke=e.get(oe);ke.color.copy(ve).multiplyScalar(Ne),ke.halfWidth.set(oe.width*.5,0,0),ke.halfHeight.set(0,oe.height*.5,0),n.rectArea[w]=ke,w++}else if(oe.isPointLight){let ke=e.get(oe);if(ke.color.copy(oe.color).multiplyScalar(oe.intensity),ke.distance=oe.distance,ke.decay=oe.decay,oe.castShadow){let N=oe.shadow,q=t.get(oe);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize=N.mapSize,q.shadowCameraNear=N.camera.near,q.shadowCameraFar=N.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Pe,n.pointShadowMatrix[g]=oe.shadow.matrix,A++}n.point[g]=ke,g++}else if(oe.isHemisphereLight){let ke=e.get(oe);ke.skyColor.copy(oe.color).multiplyScalar(Ne),ke.groundColor.copy(oe.groundColor).multiplyScalar(Ne),n.hemi[b]=ke,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==w||P.hemiLength!==b||P.numSunShadows!==d||P.numDirectionalShadows!==D||P.numPointShadows!==A||P.numSpotShadows!==_||P.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=g,n.hemi.length=b,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-W,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=W,P.sunLength=p,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=w,P.hemiLength=b,P.numSunShadows=d,P.numDirectionalShadows=D,P.numPointShadows=A,P.numSpotShadows=_,P.numSpotMaps=E,n.version=P_++)}function l(c,h){let f=0,u=0,p=0,d=0,M=0,m=0,g=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let b=c[v];if(b.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let D=n.directional[u];D.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),u++}else if(b.isSpotLight){let D=n.spot[d];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(g),D.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let D=n.rectArea[M];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),D.halfWidth.set(b.width*.5,0,0),D.halfHeight.set(0,b.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),M++}else if(b.isPointLight){let D=n.point[p];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function vf(i){let e=new D_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function N_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vf(i),e.set(s,[a])):r>=o.length?(a=new vf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`,O_=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],B_=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Mf=new Yt,Ro=new Q,oh=new Q;function z_(i,e,t){let n=new as,s=new ut,r=new ut,o=new gn,a=new La,l=new Da,c={},h=t.maxTextureSize,f={[ms]:Sn,[Sn]:ms,[Dt]:Dt},u=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:U_,fragmentShader:F_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new dn;d.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Nt(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let g=this.type;this.render=function(A,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===cu&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xo);let W=i.getRenderTarget(),P=i.getActiveCubeFace(),re=i.getActiveMipmapLevel(),ie=i.state;ie.setBlending(Ds),ie.buffers.depth.getReversed()===!0?ie.buffers.color.setClear(0,0,0,0):ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);let oe=g!==this.type;oe&&_.traverse(function(ve){ve.material&&(Array.isArray(ve.material)?ve.material.forEach(Ne=>Ne.needsUpdate=!0):ve.material.needsUpdate=!0)});for(let ve=0,Ne=A.length;ve<Ne;ve++){let Oe=A[ve],Pe=Oe.shadow;if(Pe===void 0){Ht("WebGLShadowMap:",Oe,"has no shadow.");continue}if(Pe.autoUpdate===!1&&Pe.needsUpdate===!1)continue;s.copy(Pe.mapSize);let ke=Pe.getFrameExtents();s.multiply(ke),r.copy(Pe.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ke.x),s.x=r.x*ke.x,Pe.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ke.y),s.y=r.y*ke.y,Pe.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(Pe.camera._reversedDepth=N,Pe.map===null||oe===!0){if(Pe.map!==null&&(Pe.map.depthTexture!==null&&(Pe.map.depthTexture.dispose(),Pe.map.depthTexture=null),Pe.map.dispose()),this.type===Sr){if(Oe.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Pe.map=new ci(s.x,s.y,{format:xs,type:Ei,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),Pe.map.texture.name=Oe.name+".shadowMap",Pe.map.depthTexture=new Ki(s.x,s.y,ei),Pe.map.depthTexture.name=Oe.name+".shadowMapDepth",Pe.map.depthTexture.format=Ui,Pe.map.depthTexture.compareFunction=null,Pe.map.depthTexture.minFilter=wn,Pe.map.depthTexture.magFilter=wn}else Oe.isPointLight?(Pe.map=new Io(s.x),Pe.map.depthTexture=new Kr(s.x,Ai)):(Pe.map=new ci(s.x,s.y),Pe.map.depthTexture=new Ki(s.x,s.y,Ai)),Pe.map.depthTexture.name=Oe.name+".shadowMap",Pe.map.depthTexture.format=Ui,this.type===xo?(Pe.map.depthTexture.compareFunction=N?$c:Jc,Pe.map.depthTexture.minFilter=Kn,Pe.map.depthTexture.magFilter=Kn):(Pe.map.depthTexture.compareFunction=null,Pe.map.depthTexture.minFilter=wn,Pe.map.depthTexture.magFilter=wn);Pe.camera.updateProjectionMatrix()}Pe.map.isWebGLCubeRenderTarget!==!0&&(Pe.map.width!==s.x||Pe.map.height!==s.y)&&Pe.map.setSize(s.x,s.y);let q=Pe.map.isWebGLCubeRenderTarget?6:Pe.getViewportCount();Oe.isPointLight!==!0&&Pe.updateMatrices(Oe,E);let ge=(Pe.camera.layers.mask&4294967294)!==0?Pe.camera.layers:E.layers;for(let se=0;se<q;se++){let Fe=Pe.getCamera(se);if(Oe.isPointLight){let k=Pe.camera,L=Pe.matrix,T=Oe.distance||k.far;T!==k.far&&(k.far=T,k.updateProjectionMatrix()),Ro.setFromMatrixPosition(Oe.matrixWorld),k.position.copy(Ro),oh.copy(k.position),oh.add(O_[se]),k.up.copy(B_[se]),k.lookAt(oh),k.updateMatrixWorld(),L.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Mf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Pe._frustum.setFromProjectionMatrix(Mf,k.coordinateSystem,k.reversedDepth)}if(Pe.map.isWebGLCubeRenderTarget)i.setRenderTarget(Pe.map,se),i.clear();else{se===0&&(i.setRenderTarget(Pe.map),i.clear());let k=Pe.getViewport(se);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),ie.viewport(o)}n=Pe.getFrustum(se),b(_,E,Fe,Oe,ge,this.type)}Pe.isPointLightShadow!==!0&&this.type===Sr&&v(Pe,E),Pe.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(W,P,re)};function v(A,_){let E=e.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new ci(s.x,s.y,{format:xs,type:Ei}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,E,u,M,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,E,p,M,null)}function w(A,_,E,W){let P=null,re=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(re!==void 0)P=re;else if(P=E.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let ie=P.uuid,oe=_.uuid,ve=c[ie];ve===void 0&&(ve={},c[ie]=ve);let Ne=ve[oe];Ne===void 0&&(Ne=P.clone(),ve[oe]=Ne,_.addEventListener("dispose",D)),P=Ne}if(P.visible=_.visible,P.wireframe=_.wireframe,W===Sr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:f[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let ie=i.properties.get(P);ie.light=E}return P}function b(A,_,E,W,P,re){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&re===Sr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let ve=e.update(A),Ne=A.material;if(Array.isArray(Ne)){let Oe=ve.groups;for(let Pe=0,ke=Oe.length;Pe<ke;Pe++){let N=Oe[Pe],q=Ne[N.materialIndex];if(q&&q.visible){let ge=w(A,q,W,re);A.onBeforeShadow(i,A,_,E,ve,ge,N),i.renderBufferDirect(E,null,ve,ge,A,N),A.onAfterShadow(i,A,_,E,ve,ge,N)}}}else if(Ne.visible){let Oe=w(A,Ne,W,re);A.onBeforeShadow(i,A,_,E,ve,Oe,null),i.renderBufferDirect(E,null,ve,Oe,A,null),A.onAfterShadow(i,A,_,E,ve,Oe,null)}}let oe=A.children;for(let ve=0,Ne=oe.length;ve<Ne;ve++)b(oe[ve],_,E,W,P,re)}function D(A){A.target.removeEventListener("dispose",D);for(let E in c){let W=c[E],P=A.target.uuid;P in W&&(W[P].dispose(),delete W[P])}}}function k_(i,e){function t(){let O=!1,Ae=new gn,ze=null,st=new gn(0,0,0,0);return{setMask:function(mt){ze!==mt&&!O&&(i.colorMask(mt,mt,mt,mt),ze=mt)},setLocked:function(mt){O=mt},setClear:function(mt,xt,Ut,lt,kt){kt===!0&&(mt*=lt,xt*=lt,Ut*=lt),Ae.set(mt,xt,Ut,lt),st.equals(Ae)===!1&&(i.clearColor(mt,xt,Ut,lt),st.copy(Ae))},reset:function(){O=!1,ze=null,st.set(-1,0,0,0)}}}function n(){let O=!1,Ae=!1,ze=null,st=null,mt=null;return{setReversed:function(xt){if(Ae!==xt){let Ut=e.get("EXT_clip_control");xt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Ae=xt;let lt=mt;mt=null,this.setClear(lt)}},getReversed:function(){return Ae},setTest:function(xt){xt?z(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(xt){ze!==xt&&!O&&(i.depthMask(xt),ze=xt)},setFunc:function(xt){if(Ae&&(xt=Vu[xt]),st!==xt){switch(xt){case fa:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=xt}},setLocked:function(xt){O=xt},setClear:function(xt){mt!==xt&&(mt=xt,Ae&&(xt=1-xt),i.clearDepth(xt))},reset:function(){O=!1,ze=null,st=null,mt=null,Ae=!1}}}function s(){let O=!1,Ae=null,ze=null,st=null,mt=null,xt=null,Ut=null,lt=null,kt=null;return{setTest:function(Pt){O||(Pt?z(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(Pt){Ae!==Pt&&!O&&(i.stencilMask(Pt),Ae=Pt)},setFunc:function(Pt,Mt,Xt){(ze!==Pt||st!==Mt||mt!==Xt)&&(i.stencilFunc(Pt,Mt,Xt),ze=Pt,st=Mt,mt=Xt)},setOp:function(Pt,Mt,Xt){(xt!==Pt||Ut!==Mt||lt!==Xt)&&(i.stencilOp(Pt,Mt,Xt),xt=Pt,Ut=Mt,lt=Xt)},setLocked:function(Pt){O=Pt},setClear:function(Pt){kt!==Pt&&(i.clearStencil(Pt),kt=Pt)},reset:function(){O=!1,Ae=null,ze=null,st=null,mt=null,xt=null,Ut=null,lt=null,kt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],M=null,m=!1,g=null,v=null,w=null,b=null,D=null,A=null,_=null,E=new Bt(0,0,0),W=0,P=!1,re=null,ie=null,oe=null,ve=null,Ne=null,Oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Pe=!1,ke=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(ke=parseFloat(/^WebGL (\d)/.exec(N)[1]),Pe=ke>=1):N.indexOf("OpenGL ES")!==-1&&(ke=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),Pe=ke>=2);let q=null,ge={},se=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),k=new gn().fromArray(se),L=new gn().fromArray(Fe);function T(O,Ae,ze,st){let mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(O,xt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<ze;Ut++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Ae+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}let F={};F[i.TEXTURE_2D]=T(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=T(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=T(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=T(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(or),I(!1),H(Cc),z(i.CULL_FACE),j(Ds);function z(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ee(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function me(O,Ae){return O===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Ae&&u[i.READ_FRAMEBUFFER]===Ae?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ae),u[i.DRAW_FRAMEBUFFER]=Ae,u[i.READ_FRAMEBUFFER]=Ae,!0):u[O]===Ae?!1:(i.bindFramebuffer(O,Ae),u[O]=Ae,!0)}function Le(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),u[O]||null}function ce(O,Ae){let ze=d,st=!1;if(O){ze=p.get(Ae),ze===void 0&&(ze=[],p.set(Ae,ze));let mt=O.textures;if(ze.length!==mt.length||ze[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Ut=mt.length;xt<Ut;xt++)ze[xt]=i.COLOR_ATTACHMENT0+xt;ze.length=mt.length,st=!0}}else ze[0]!==i.BACK&&(ze[0]=i.BACK,st=!0);st&&i.drawBuffers(ze)}function De(O){return M!==O?(i.useProgram(O),M=O,!0):!1}let ne={[Ns]:i.FUNC_ADD,[uu]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};ne[du]=i.MIN,ne[pu]=i.MAX;let fe={[mu]:i.ZERO,[gu]:i.ONE,[_u]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[yu]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[Tu]:i.CONSTANT_COLOR,[wu]:i.ONE_MINUS_CONSTANT_COLOR,[Au]:i.CONSTANT_ALPHA,[Eu]:i.ONE_MINUS_CONSTANT_ALPHA};function j(O,Ae,ze,st,mt,xt,Ut,lt,kt,Pt){if(O===Ds){m===!0&&(ee(i.BLEND),m=!1);return}if(m===!1&&(z(i.BLEND),m=!0),O!==hu){if(O!==g||Pt!==P){if((v!==Ns||D!==Ns)&&(i.blendEquation(i.FUNC_ADD),v=Ns,D=Ns),Pt)switch(O){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",O);break}else switch(O){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ic:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",O);break}w=null,b=null,A=null,_=null,E.set(0,0,0),W=0,g=O,P=Pt}return}mt=mt||Ae,xt=xt||ze,Ut=Ut||st,(Ae!==v||mt!==D)&&(i.blendEquationSeparate(ne[Ae],ne[mt]),v=Ae,D=mt),(ze!==w||st!==b||xt!==A||Ut!==_)&&(i.blendFuncSeparate(fe[ze],fe[st],fe[xt],fe[Ut]),w=ze,b=st,A=xt,_=Ut),(lt.equals(E)===!1||kt!==W)&&(i.blendColor(lt.r,lt.g,lt.b,kt),E.copy(lt),W=kt),g=O,P=!1}function Te(O,Ae){O.side===Dt?ee(i.CULL_FACE):z(i.CULL_FACE);let ze=O.side===Sn;Ae&&(ze=!ze),I(ze),O.blending===gs&&O.transparent===!1?j(Ds):j(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let st=O.stencilWrite;a.setTest(st),st&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),le(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function I(O){re!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),re=O)}function H(O){O!==au?(z(i.CULL_FACE),O!==ie&&(O===Cc?i.cullFace(i.BACK):O===lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),ie=O}function Y(O){O!==oe&&(Pe&&i.lineWidth(O),oe=O)}function le(O,Ae,ze){O?(z(i.POLYGON_OFFSET_FILL),(ve!==Ae||Ne!==ze)&&(ve=Ae,Ne=ze,o.getReversed()&&(Ae=-Ae,ze=-ze),i.polygonOffset(Ae,ze))):ee(i.POLYGON_OFFSET_FILL)}function de(O){O?z(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function Se(O){O===void 0&&(O=i.TEXTURE0+Oe-1),q!==O&&(i.activeTexture(O),q=O)}function C(O,Ae,ze){ze===void 0&&(q===null?ze=i.TEXTURE0+Oe-1:ze=q);let st=ge[ze];st===void 0&&(st={type:void 0,texture:void 0},ge[ze]=st),(st.type!==O||st.texture!==Ae)&&(q!==ze&&(i.activeTexture(ze),q=ze),i.bindTexture(O,Ae||F[O]),st.type=O,st.texture=Ae)}function pe(){let O=ge[q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Xe(){try{i.compressedTexImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function Ue(){try{i.texSubImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function vt(){try{i.texSubImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function ht(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function R(){try{i.texStorage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function S(){try{i.texStorage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function ue(){try{i.texImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function we(){try{i.texImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function Re(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function Je(O,Ae){f[O]!==Ae&&(i.pixelStorei(O,Ae),f[O]=Ae)}function Ye(O){k.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),k.copy(O))}function Ce(O){L.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),L.copy(O))}function Be(O,Ae){let ze=c.get(Ae);ze===void 0&&(ze=new WeakMap,c.set(Ae,ze));let st=ze.get(O);st===void 0&&(st=i.getUniformBlockIndex(Ae,O.name),i.uniformBlockBinding(Ae,st,st),ze.set(O,st))}function Me(O,Ae,ze){let mt=c.get(Ae).get(O);l[mt]!==ze&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,ze),l[mt]=ze)}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,ge={},u={},l={},p=new WeakMap,d=[],M=null,m=!1,g=null,v=null,w=null,b=null,D=null,A=null,_=null,E=new Bt(0,0,0),W=0,P=!1,re=null,ie=null,oe=null,ve=null,Ne=null,k.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:ee,bindFramebuffer:me,getBoundFramebuffer:Le,drawBuffers:ce,useProgram:De,setBlending:j,setMaterial:Te,setFlipSided:I,setCullFace:H,setLineWidth:Y,setPolygonOffset:le,setScissorTest:de,activeTexture:Se,bindTexture:C,unbindTexture:pe,compressedTexImage2D:Xe,compressedTexImage3D:et,texImage2D:ue,texImage3D:we,pixelStorei:Je,getParameter:Re,updateUBOMapping:Be,uniformBlockBinding:Me,texStorage2D:R,texStorage3D:S,texSubImage2D:Ue,texSubImage3D:vt,compressedTexSubImage2D:ht,compressedTexSubImage3D:it,scissor:Ye,viewport:Ce,reset:Qe}}function G_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,M=new FinalizationRegistry(R=>d.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return m?new OffscreenCanvas(R,S):Vr("canvas")}function v(R,S,ue){let we=1,Re=it(R);if((Re.width>ue||Re.height>ue)&&(we=ue/Math.max(Re.width,Re.height)),we<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Je=Math.floor(we*Re.width),Ye=Math.floor(we*Re.height);u===void 0&&(u=g(Je,Ye));let Ce=S?g(Je,Ye):u;return Ce.width=Je,Ce.height=Ye,Ce.getContext("2d").drawImage(R,0,0,Je,Ye),Ht("WebGLRenderer: Texture has been resized from ("+Re.width+"x"+Re.height+") to ("+Je+"x"+Ye+")."),Ce}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+Re.width+"x"+Re.height+")."),R;return R}function w(R){return R.type===ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){i.generateMipmap(R)}function D(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,S,ue,we,Re,Je=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ye;we&&(Ye=e.get("EXT_texture_norm16"),Ye||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ce=S;if(S===i.RED&&(ue===i.FLOAT&&(Ce=i.R32F),ue===i.HALF_FLOAT&&(Ce=i.R16F),ue===i.UNSIGNED_BYTE&&(Ce=i.R8),ue===i.UNSIGNED_SHORT&&Ye&&(Ce=Ye.R16_EXT),ue===i.SHORT&&Ye&&(Ce=Ye.R16_SNORM_EXT)),S===i.RED_INTEGER&&(ue===i.UNSIGNED_BYTE&&(Ce=i.R8UI),ue===i.UNSIGNED_SHORT&&(Ce=i.R16UI),ue===i.UNSIGNED_INT&&(Ce=i.R32UI),ue===i.BYTE&&(Ce=i.R8I),ue===i.SHORT&&(Ce=i.R16I),ue===i.INT&&(Ce=i.R32I)),S===i.RG&&(ue===i.FLOAT&&(Ce=i.RG32F),ue===i.HALF_FLOAT&&(Ce=i.RG16F),ue===i.UNSIGNED_BYTE&&(Ce=i.RG8),ue===i.UNSIGNED_SHORT&&Ye&&(Ce=Ye.RG16_EXT),ue===i.SHORT&&Ye&&(Ce=Ye.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(ue===i.UNSIGNED_BYTE&&(Ce=i.RG8UI),ue===i.UNSIGNED_SHORT&&(Ce=i.RG16UI),ue===i.UNSIGNED_INT&&(Ce=i.RG32UI),ue===i.BYTE&&(Ce=i.RG8I),ue===i.SHORT&&(Ce=i.RG16I),ue===i.INT&&(Ce=i.RG32I)),S===i.RGB_INTEGER&&(ue===i.UNSIGNED_BYTE&&(Ce=i.RGB8UI),ue===i.UNSIGNED_SHORT&&(Ce=i.RGB16UI),ue===i.UNSIGNED_INT&&(Ce=i.RGB32UI),ue===i.BYTE&&(Ce=i.RGB8I),ue===i.SHORT&&(Ce=i.RGB16I),ue===i.INT&&(Ce=i.RGB32I)),S===i.RGBA_INTEGER&&(ue===i.UNSIGNED_BYTE&&(Ce=i.RGBA8UI),ue===i.UNSIGNED_SHORT&&(Ce=i.RGBA16UI),ue===i.UNSIGNED_INT&&(Ce=i.RGBA32UI),ue===i.BYTE&&(Ce=i.RGBA8I),ue===i.SHORT&&(Ce=i.RGBA16I),ue===i.INT&&(Ce=i.RGBA32I)),S===i.RGB&&(ue===i.UNSIGNED_SHORT&&Ye&&(Ce=Ye.RGB16_EXT),ue===i.SHORT&&Ye&&(Ce=Ye.RGB16_SNORM_EXT),ue===i.UNSIGNED_INT_5_9_9_9_REV&&(Ce=i.RGB9_E5),ue===i.UNSIGNED_INT_10F_11F_11F_REV&&(Ce=i.R11F_G11F_B10F)),S===i.RGBA){let Be=Je?Gr:on.getTransfer(Re);ue===i.FLOAT&&(Ce=i.RGBA32F),ue===i.HALF_FLOAT&&(Ce=i.RGBA16F),ue===i.UNSIGNED_BYTE&&(Ce=Be===fn?i.SRGB8_ALPHA8:i.RGBA8),ue===i.UNSIGNED_SHORT&&Ye&&(Ce=Ye.RGBA16_EXT),ue===i.SHORT&&Ye&&(Ce=Ye.RGBA16_SNORM_EXT),ue===i.UNSIGNED_SHORT_4_4_4_4&&(Ce=i.RGBA4),ue===i.UNSIGNED_SHORT_5_5_5_1&&(Ce=i.RGB5_A1)}return(Ce===i.R16F||Ce===i.R32F||Ce===i.RG16F||Ce===i.RG32F||Ce===i.RGBA16F||Ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Ce}function _(R,S){let ue;return R?S===null||S===Ai||S===Fs?ue=i.DEPTH24_STENCIL8:S===ei?ue=i.DEPTH32F_STENCIL8:S===br&&(ue=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ai||S===Fs?ue=i.DEPTH_COMPONENT24:S===ei?ue=i.DEPTH_COMPONENT32F:S===br&&(ue=i.DEPTH_COMPONENT16),ue}function E(R,S){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==wn&&R.minFilter!==Kn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function W(R){let S=new WeakRef(R);n.get(R).__ref=S,d.add(S),M.register(R,S,S)}function P(R){let S=n.get(R).__ref;S!==void 0&&(d.delete(S),M.unregister(S))}function re(R){oe(R.target)}function ie(R){ve(R.target)}function oe(R){R.removeEventListener("dispose",re),P(R),Oe(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function ve(R){R.removeEventListener("dispose",ie),P(R),ke(R)}function Ne(){for(let R of d){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?ve(S):oe(S))}d.clear(),f.clear()}function Oe(R){let S=n.get(R);if(S.__webglInit===void 0)return;let ue=R.source,we=p.get(ue);if(we){let Re=we[S.__cacheKey];Re.usedTimes--,Re.usedTimes===0&&Pe(R),Object.keys(we).length===0&&p.delete(ue)}n.remove(R)}function Pe(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let ue=R.source,we=p.get(ue);delete we[S.__cacheKey],o.memory.textures--}function ke(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let ue=R.depthTexture;if(ue&&ue.renderTarget===R&&oe(ue),R.isWebGLCubeRenderTarget)for(let Re=0;Re<6;Re++){if(Array.isArray(S.__webglFramebuffer[Re]))for(let Je=0;Je<S.__webglFramebuffer[Re].length;Je++)i.deleteFramebuffer(S.__webglFramebuffer[Re][Je]);else i.deleteFramebuffer(S.__webglFramebuffer[Re]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Re])}else{if(Array.isArray(S.__webglFramebuffer))for(let Re=0;Re<S.__webglFramebuffer.length;Re++)i.deleteFramebuffer(S.__webglFramebuffer[Re]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Re=0;Re<S.__webglColorRenderbuffer.length;Re++)S.__webglColorRenderbuffer[Re]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Re]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let we=R.textures;for(let Re=0,Je=we.length;Re<Je;Re++){let Ye=n.get(we[Re]);Ye.__webglTexture&&(i.deleteTexture(Ye.__webglTexture),o.memory.textures--),n.remove(we[Re])}n.remove(R)}let N=0;function q(){N=0}function ge(){return N}function se(R){N=R}function Fe(){let R=N;return R>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function k(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function L(R,S){let ue=n.get(R);if(R.isVideoTexture&&vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&ue.__version!==R.version){let we=R.image;if(we===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{j(ue,R,S);return}}else R.isExternalTexture&&(ue.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture,i.TEXTURE0+S)}function T(R,S){let ue=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ue.__version!==R.version){j(ue,R,S);return}else R.isExternalTexture&&(ue.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ue.__webglTexture,i.TEXTURE0+S)}function F(R,S){let ue=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ue.__version!==R.version){j(ue,R,S);return}t.bindTexture(i.TEXTURE_3D,ue.__webglTexture,i.TEXTURE0+S)}function z(R,S){let ue=n.get(R);if(R.version>0&&ue.__version!==R.version){Te(ue,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture,i.TEXTURE0+S)}let ee={[In]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},me={[wn]:i.NEAREST,[qa]:i.NEAREST_MIPMAP_NEAREST,[Vc]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[Iu]:i.LINEAR_MIPMAP_NEAREST,[Us]:i.LINEAR_MIPMAP_LINEAR},Le={[Nu]:i.NEVER,[Kc]:i.ALWAYS,[Uu]:i.LESS,[Jc]:i.LEQUAL,[Fu]:i.EQUAL,[$c]:i.GEQUAL,[Ou]:i.GREATER,[Bu]:i.NOTEQUAL};function ce(R,S){let ue=S.magFilter,we=S.minFilter;if(S.type===ei&&S.format!==Ui&&S.format!==zi&&e.has("OES_texture_float_linear")===!1&&((ue!==wn||we!==wn&&we!==qa)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ue=wn,we=we!==wn&&we!==Kn&&S.mipmaps.length>0?qa:wn),i.texParameteri(R,i.TEXTURE_WRAP_S,ee[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ee[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ee[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,me[ue]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,me[we]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Le[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===wn||S.minFilter!==Vc&&S.minFilter!==Us||S.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function De(R,S){let ue=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",re),W(S));let we=S.source,Re=p.get(we);Re===void 0&&(Re={},p.set(we,Re));let Je=k(S);if(Je!==R.__cacheKey){Re[Je]===void 0&&(Re[Je]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ue=!0),Re[Je].usedTimes++;let Ye=Re[R.__cacheKey];Ye!==void 0&&(Re[R.__cacheKey].usedTimes--,Ye.usedTimes===0&&Pe(S)),R.__cacheKey=Je,R.__webglTexture=Re[Je].texture}return ue}function ne(R,S,ue){return Math.floor(Math.floor(R/ue)/S)}function fe(R,S,ue,we){let Je=R.updateRanges;if(Je.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,ue,we,S.data);else{Je.sort((Qe,O)=>Qe.start-O.start);let Ye=0;for(let Qe=1;Qe<Je.length;Qe++){let O=Je[Ye],Ae=Je[Qe],ze=O.start+O.count,st=ne(Ae.start,S.width,4),mt=ne(O.start,S.width,4);Ae.start<=ze+1&&st===mt&&ne(Ae.start+Ae.count-1,S.width,4)===st?O.count=Math.max(O.count,Ae.start+Ae.count-O.start):(++Ye,Je[Ye]=Ae)}Je.length=Ye+1;let Ce=t.getParameter(i.UNPACK_ROW_LENGTH),Be=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Qe=0,O=Je.length;Qe<O;Qe++){let Ae=Je[Qe],ze=Math.floor(Ae.start/4),st=Math.ceil(Ae.count/4),mt=ze%S.width,xt=Math.floor(ze/S.width),Ut=st,lt=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),t.pixelStorei(i.UNPACK_SKIP_ROWS,xt),t.texSubImage2D(i.TEXTURE_2D,0,mt,xt,Ut,lt,ue,we,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function j(R,S,ue){let we=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(we=i.TEXTURE_3D);let Re=De(R,S),Je=S.source;t.bindTexture(we,R.__webglTexture,i.TEXTURE0+ue);let Ye=n.get(Je);if(Je.version!==Ye.__version||Re===!0){if(t.activeTexture(i.TEXTURE0+ue),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let lt=on.getPrimaries(on.workingColorSpace),kt=S.colorSpace===Ci?null:on.getPrimaries(S.colorSpace),Pt=S.colorSpace===Ci||lt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Be=v(S.image,!1,s.maxTextureSize);Be=ht(S,Be);let Me=r.convert(S.format,S.colorSpace),Qe=r.convert(S.type),O=A(S.internalFormat,Me,Qe,S.normalized,S.colorSpace,S.isVideoTexture);ce(we,S);let Ae,ze=S.mipmaps,st=S.isVideoTexture!==!0,mt=Ye.__version===void 0||Re===!0,xt=Je.dataReady,Ut=E(S,Be);if(S.isDepthTexture)O=_(S.format===zi,S.type),mt&&(st?t.texStorage2D(i.TEXTURE_2D,1,O,Be.width,Be.height):t.texImage2D(i.TEXTURE_2D,0,O,Be.width,Be.height,0,Me,Qe,null));else if(S.isDataTexture)if(ze.length>0){st&&mt&&t.texStorage2D(i.TEXTURE_2D,Ut,O,ze[0].width,ze[0].height);for(let lt=0,kt=ze.length;lt<kt;lt++)Ae=ze[lt],st?xt&&t.texSubImage2D(i.TEXTURE_2D,lt,0,0,Ae.width,Ae.height,Me,Qe,Ae.data):t.texImage2D(i.TEXTURE_2D,lt,O,Ae.width,Ae.height,0,Me,Qe,Ae.data);S.generateMipmaps=!1}else st?(mt&&t.texStorage2D(i.TEXTURE_2D,Ut,O,Be.width,Be.height),xt&&fe(S,Be,Me,Qe)):t.texImage2D(i.TEXTURE_2D,0,O,Be.width,Be.height,0,Me,Qe,Be.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,O,ze[0].width,ze[0].height,Be.depth);for(let lt=0,kt=ze.length;lt<kt;lt++)if(Ae=ze[lt],S.format!==Ri)if(Me!==null)if(st){if(xt)if(S.layerUpdates.size>0){let Pt=sh(Ae.width,Ae.height,S.format,S.type);for(let Mt of S.layerUpdates){let Xt=Ae.data.subarray(Mt*Pt/Ae.data.BYTES_PER_ELEMENT,(Mt+1)*Pt/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Mt,Ae.width,Ae.height,1,Me,Xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Ae.width,Ae.height,Be.depth,Me,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,O,Ae.width,Ae.height,Be.depth,0,Ae.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?xt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Ae.width,Ae.height,Be.depth,Me,Qe,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,lt,O,Ae.width,Ae.height,Be.depth,0,Me,Qe,Ae.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&mt&&t.texStorage2D(i.TEXTURE_2D,Ut,O,ze[0].width,ze[0].height);for(let lt=0,kt=ze.length;lt<kt;lt++)Ae=ze[lt],S.format!==Ri?Me!==null?st?xt&&t.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,Ae.width,Ae.height,Me,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,lt,O,Ae.width,Ae.height,0,Ae.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?xt&&t.texSubImage2D(i.TEXTURE_2D,lt,0,0,Ae.width,Ae.height,Me,Qe,Ae.data):t.texImage2D(i.TEXTURE_2D,lt,O,Ae.width,Ae.height,0,Me,Qe,Ae.data)}else if(S.isDataArrayTexture)if(st){if(mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,O,Be.width,Be.height,Be.depth),xt)if(S.layerUpdates.size>0){let lt=sh(Be.width,Be.height,S.format,S.type);for(let kt of S.layerUpdates){let Pt=Be.data.subarray(kt*lt/Be.data.BYTES_PER_ELEMENT,(kt+1)*lt/Be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,kt,Be.width,Be.height,1,Me,Qe,Pt)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Be.width,Be.height,Be.depth,Me,Qe,Be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,Be.width,Be.height,Be.depth,0,Me,Qe,Be.data);else if(S.isData3DTexture)st?(mt&&t.texStorage3D(i.TEXTURE_3D,Ut,O,Be.width,Be.height,Be.depth),xt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Be.width,Be.height,Be.depth,Me,Qe,Be.data)):t.texImage3D(i.TEXTURE_3D,0,O,Be.width,Be.height,Be.depth,0,Me,Qe,Be.data);else if(S.isFramebufferTexture){if(mt)if(st)t.texStorage2D(i.TEXTURE_2D,Ut,O,Be.width,Be.height);else{let lt=Be.width,kt=Be.height;for(let Pt=0;Pt<Ut;Pt++)t.texImage2D(i.TEXTURE_2D,Pt,O,lt,kt,0,Me,Qe,null),lt>>=1,kt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),Be.hasAttribute("drawable")||Be.setAttribute("drawable",""),Be.parentNode!==lt){lt.appendChild(Be),f.add(S),lt.onpaint=Xt=>{let Mn=Xt.changedElements;for(let Wn of f)Mn.includes(Wn.image)&&(Wn.needsUpdate=!0)},lt.requestPaint();return}let kt;try{kt=lt.getElementImageDefaultSize(Be)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;lt.requestPaint();return}let Pt=Math.ceil(kt.width),Mt=Math.ceil(kt.height);if(Pt===0||Mt===0)return;(mt||R.__width!==Pt||R.__height!==Mt)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Pt,R.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Be,{width:Pt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ze.length>0){if(st&&mt){let lt=it(ze[0]);t.texStorage2D(i.TEXTURE_2D,Ut,O,lt.width,lt.height)}for(let lt=0,kt=ze.length;lt<kt;lt++)Ae=ze[lt],st?xt&&t.texSubImage2D(i.TEXTURE_2D,lt,0,0,Me,Qe,Ae):t.texImage2D(i.TEXTURE_2D,lt,O,Me,Qe,Ae);S.generateMipmaps=!1}else if(st){if(mt){let lt=it(Be);t.texStorage2D(i.TEXTURE_2D,Ut,O,lt.width,lt.height)}xt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Qe,Be)}else t.texImage2D(i.TEXTURE_2D,0,O,Me,Qe,Be);w(S)&&S.mipmapsAutoUpdate===!0&&b(we),Ye.__version=Je.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Te(R,S,ue){if(S.image.length!==6)return;let we=De(R,S),Re=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+ue);let Je=n.get(Re);if(Re.version!==Je.__version||we===!0){t.activeTexture(i.TEXTURE0+ue);let Ye=on.getPrimaries(on.workingColorSpace),Ce=S.colorSpace===Ci?null:on.getPrimaries(S.colorSpace),Be=S.colorSpace===Ci||Ye===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Me=S.isCompressedTexture||S.image[0].isCompressedTexture,Qe=S.image[0]&&S.image[0].isDataTexture,O=[];for(let Mt=0;Mt<6;Mt++)!Me&&!Qe?O[Mt]=v(S.image[Mt],!0,s.maxCubemapSize):O[Mt]=Qe?S.image[Mt].image:S.image[Mt],O[Mt]=ht(S,O[Mt]);let Ae=O[0],ze=r.convert(S.format,S.colorSpace),st=r.convert(S.type),mt=A(S.internalFormat,ze,st,S.normalized,S.colorSpace),xt=S.isVideoTexture!==!0,Ut=Je.__version===void 0||we===!0,lt=Re.dataReady,kt=E(S,Ae);ce(i.TEXTURE_CUBE_MAP,S);let Pt;if(S.isDepthTexture){if(mt=_(S.format===zi,S.type),Ut)if(xt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,Ae.width,Ae.height);else for(let Mt=0;Mt<6;Mt++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,mt,Ae.width,Ae.height,0,ze,st,null)}else if(Me){xt&&Ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,kt,mt,Ae.width,Ae.height);for(let Mt=0;Mt<6;Mt++){Pt=O[Mt].mipmaps;for(let Xt=0;Xt<Pt.length;Xt++){let Mn=Pt[Xt];S.format!==Ri?ze!==null?xt?lt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,0,0,Mn.width,Mn.height,ze,Mn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,mt,Mn.width,Mn.height,0,Mn.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,0,0,Mn.width,Mn.height,ze,st,Mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,mt,Mn.width,Mn.height,0,ze,st,Mn.data)}}}else{if(Pt=S.mipmaps,xt&&Ut){Pt.length>0&&kt++;let Mt=it(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,kt,mt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Qe){xt?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,O[Mt].width,O[Mt].height,ze,st,O[Mt].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,mt,O[Mt].width,O[Mt].height,0,ze,st,O[Mt].data);for(let Xt=0;Xt<Pt.length;Xt++){let Wn=Pt[Xt].image[Mt].image;xt?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,0,0,Wn.width,Wn.height,ze,st,Wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,mt,Wn.width,Wn.height,0,ze,st,Wn.data)}}else{xt?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ze,st,O[Mt]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,mt,ze,st,O[Mt]);for(let Xt=0;Xt<Pt.length;Xt++){let Mn=Pt[Xt];xt?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,0,0,ze,st,Mn.image[Mt]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,mt,ze,st,Mn.image[Mt])}}}w(S)&&S.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Je.__version=Re.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function I(R,S,ue,we,Re,Je){let Ye=r.convert(ue.format,ue.colorSpace),Ce=r.convert(ue.type),Be=A(ue.internalFormat,Ye,Ce,ue.normalized,ue.colorSpace),Me=n.get(S),Qe=n.get(ue);if(Qe.__renderTarget=S,!Me.__hasExternalTextures){let O=Math.max(1,S.width>>Je),Ae=Math.max(1,S.height>>Je);Re===i.TEXTURE_3D||Re===i.TEXTURE_2D_ARRAY?t.texImage3D(Re,Je,Be,O,Ae,S.depth,0,Ye,Ce,null):t.texImage2D(Re,Je,Be,O,Ae,0,Ye,Ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ue(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,Re,Qe.__webglTexture,0,et(S)):(Re===i.TEXTURE_2D||Re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,Re,Qe.__webglTexture,Je),t.bindFramebuffer(i.FRAMEBUFFER,null)}function H(R,S,ue){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let we=S.depthTexture,Re=we&&we.isDepthTexture?we.type:null,Je=_(S.stencilBuffer,Re),Ye=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ue(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(S),Je,S.width,S.height):ue?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(S),Je,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Je,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ye,i.RENDERBUFFER,R)}else{let we=S.textures;for(let Re=0;Re<we.length;Re++){let Je=we[Re],Ye=r.convert(Je.format,Je.colorSpace),Ce=r.convert(Je.type),Be=A(Je.internalFormat,Ye,Ce,Je.normalized,Je.colorSpace);Ue(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(S),Be,S.width,S.height):ue?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(S),Be,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Be,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(R,S,ue){let we=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Re=n.get(S.depthTexture);Re.__renderTarget=S;let Je=we?S.depthTexture.image[0]:S.depthTexture.image;(!Re.__webglTexture||Je.width!==S.width||Je.height!==S.height)&&(Je.width=S.width,Je.height=S.height,S.depthTexture.needsUpdate=!0),we?z(S.depthTexture,0):L(S.depthTexture,0);let Ye=Re.__webglTexture,Ce=et(S),Be=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+ue:i.TEXTURE_2D,Me=S.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ui)Ue(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,Be,Ye,0,Ce):i.framebufferTexture2D(i.FRAMEBUFFER,Me,Be,Ye,0);else if(S.depthTexture.format===zi)Ue(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,Be,Ye,0,Ce):i.framebufferTexture2D(i.FRAMEBUFFER,Me,Be,Ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(R){let S=n.get(R),ue=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let we=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),we){let Re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,we.removeEventListener("dispose",Re)};we.addEventListener("dispose",Re),S.__depthDisposeCallback=Re}S.__boundDepthTexture=we}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(ue)for(let we=0;we<6;we++)Y(S.__webglFramebuffer[we],R,we);else R.texture.mipmaps.length>0?Y(S.__webglFramebuffer[0],R,0):Y(S.__webglFramebuffer,R,0);else if(ue){S.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[we]),S.__webglDepthbuffer[we]===void 0)S.__webglDepthbuffer[we]=i.createRenderbuffer(),H(S.__webglDepthbuffer[we],R,!1);else{let Re=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Je=S.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Je),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,Je)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),H(S.__webglDepthbuffer,R,!1);else{let Re=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Je=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Je),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,Je)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(R,S,ue){let we=n.get(R);S!==void 0&&I(we.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ue!==void 0&&le(R)}function Se(R){let S=R.texture,ue=n.get(R),we=n.get(S);R.addEventListener("dispose",ie),W(R);let Re=R.textures,Je=R.isWebGLCubeRenderTarget===!0,Ye=Re.length>1;if(Ye||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=S.version,o.memory.textures++),Je){ue.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(S.mipmaps.length>0){ue.__webglFramebuffer[Ce]=[];for(let Be=0;Be<S.mipmaps.length;Be++)ue.__webglFramebuffer[Ce][Be]=i.createFramebuffer()}else ue.__webglFramebuffer[Ce]=i.createFramebuffer()}else{if(S.mipmaps.length>0){ue.__webglFramebuffer=[];for(let Ce=0;Ce<S.mipmaps.length;Ce++)ue.__webglFramebuffer[Ce]=i.createFramebuffer()}else ue.__webglFramebuffer=i.createFramebuffer();if(Ye)for(let Ce=0,Be=Re.length;Ce<Be;Ce++){let Me=n.get(Re[Ce]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Ue(R)===!1){ue.__webglMultisampledFramebuffer=i.createFramebuffer(),ue.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer);for(let Ce=0;Ce<Re.length;Ce++){let Be=Re[Ce];ue.__webglColorRenderbuffer[Ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ue.__webglColorRenderbuffer[Ce]);let Me=r.convert(Be.format,Be.colorSpace),Qe=r.convert(Be.type),O=A(Be.internalFormat,Me,Qe,Be.normalized,Be.colorSpace,R.isXRRenderTarget===!0),Ae=et(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,O,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,ue.__webglColorRenderbuffer[Ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(ue.__webglDepthRenderbuffer=i.createRenderbuffer(),H(ue.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Je){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),ce(i.TEXTURE_CUBE_MAP,S);for(let Ce=0;Ce<6;Ce++)if(S.mipmaps.length>0)for(let Be=0;Be<S.mipmaps.length;Be++)I(ue.__webglFramebuffer[Ce][Be],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Be);else I(ue.__webglFramebuffer[Ce],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);w(S)?b(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Ye){for(let Ce=0,Be=Re.length;Ce<Be;Ce++){let Me=Re[Ce],Qe=n.get(Me),O=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Qe.__webglTexture),ce(O,Me),I(ue.__webglFramebuffer,R,Me,i.COLOR_ATTACHMENT0+Ce,O,0),w(Me)&&b(O)}t.unbindTexture()}else{let Ce=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,we.__webglTexture),ce(Ce,S),S.mipmaps.length>0)for(let Be=0;Be<S.mipmaps.length;Be++)I(ue.__webglFramebuffer[Be],R,S,i.COLOR_ATTACHMENT0,Ce,Be);else I(ue.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,Ce,0);w(S)?b(Ce):S.mipmaps.length>0&&i.texParameteri(Ce,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&le(R)}function C(R){let S=R.textures;for(let ue=0,we=S.length;ue<we;ue++){let Re=S[ue];if(w(Re)&&Re.mipmapsAutoUpdate===!0){let Je=D(R),Ye=n.get(Re).__webglTexture;t.bindTexture(Je,Ye),b(Je),t.unbindTexture()}}}let pe=[];function Xe(R){if(R.samples>0){if(Ue(R)===!1){let S=R.textures,ue=R.width,we=R.height,Re=i.COLOR_BUFFER_BIT,Je=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ye=n.get(R),Ce=S.length>1;if(Ce)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Re|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Re|=i.STENCIL_BUFFER_BIT)),Ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[Me]);let Qe=n.get(S[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,ue,we,0,0,ue,we,Re,i.NEAREST),l===!0&&(pe.length=0,pe.push(i.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&pe.push(Je),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ce)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[Me]);let Qe=n.get(S[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function et(R){return Math.min(s.maxSamples,R.samples)}function Ue(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function ht(R,S){let ue=R.colorSpace,we=R.format,Re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||ue!==kr&&ue!==Ci&&(on.getTransfer(ue)===fn?(we!==Ri||Re!==ii)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",ue)),S}function it(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=q,this.getTextureUnits=ge,this.setTextureUnits=se,this.setTexture2D=L,this.setTexture2DArray=T,this.setTexture3D=F,this.setTextureCube=z,this.rebindTextures=de,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=I,this.useMultisampledRTT=Ue,this.dispose=Ne}function V_(i,e){function t(n,s=Ci){let r,o=on.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===Zc)return i.RGB;if(n===Ri)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===$a)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===So||n===bo||n===To||n===wo)if(o===fn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===ol||n===al||n===ll||n===Ao||n===cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return o===fn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===al)return r.COMPRESSED_R11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return r.COMPRESSED_RG11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===wl||n===Al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===fn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Rl||n===Eo||n===Cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var H_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gi({vertexShader:H_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,d=null,M=typeof XRWebGLBinding<"u",m=new ph,g={},v=t.getContextAttributes(),w=null,b=null,D=[],A=[],_=new ut,E=null,W=null,P=new $n;P.viewport=new gn;let re=new $n;re.viewport=new gn;let ie=[P,re],oe=new Xa,ve=null,Ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let L=D[k];return L===void 0&&(L=new hr,D[k]=L),L.getTargetRaySpace()},this.getControllerGrip=function(k){let L=D[k];return L===void 0&&(L=new hr,D[k]=L),L.getGripSpace()},this.getHand=function(k){let L=D[k];return L===void 0&&(L=new hr,D[k]=L),L.getHandSpace()};function Oe(k){let L=A.indexOf(k.inputSource);if(L===-1)return;let T=D[L];T!==void 0&&(T.update(k.inputSource,k.frame,c||o),T.dispatchEvent({type:k.type,data:k.inputSource}))}function Pe(){s.removeEventListener("select",Oe),s.removeEventListener("selectstart",Oe),s.removeEventListener("selectend",Oe),s.removeEventListener("squeeze",Oe),s.removeEventListener("squeezestart",Oe),s.removeEventListener("squeezeend",Oe),s.removeEventListener("end",Pe),s.removeEventListener("inputsourceschange",ke);for(let k=0;k<D.length;k++){let L=A[k];L!==null&&(A[k]=null,D[k].disconnect(L))}ve=null,Ne=null,m.reset();for(let k in g)delete g[k];if(e.setRenderTarget(w),p=null,u=null,f=null,s=null,b=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),W!==null){let k=W.camera;k.fov=W.fov,k.zoom=W.zoom,k.updateProjectionMatrix(),W=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Oe),s.addEventListener("selectstart",Oe),s.addEventListener("selectend",Oe),s.addEventListener("squeeze",Oe),s.addEventListener("squeezestart",Oe),s.addEventListener("squeezeend",Oe),s.addEventListener("end",Pe),s.addEventListener("inputsourceschange",ke),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let T=null,F=null,z=null;v.depth&&(z=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,T=v.stencil?zi:Ui,F=v.stencil?Fs:Ai);let ee={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ee),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new ci(u.textureWidth,u.textureHeight,{format:Ri,type:ii,depthTexture:new Ki(u.textureWidth,u.textureHeight,F,void 0,void 0,void 0,void 0,void 0,void 0,T),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let T={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,T),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ci(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ke(k){for(let L=0;L<k.removed.length;L++){let T=k.removed[L],F=A.indexOf(T);F>=0&&(A[F]=null,D[F].disconnect(T))}for(let L=0;L<k.added.length;L++){let T=k.added[L],F=A.indexOf(T);if(F===-1){for(let ee=0;ee<D.length;ee++)if(ee>=A.length){A.push(T),F=ee;break}else if(A[ee]===null){A[ee]=T,F=ee;break}if(F===-1)break}let z=D[F];z&&z.connect(T)}}function N(k,L){L===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(L.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let L=k.near,T=k.far;m.texture!==null&&(m.depthNear>0&&(L=m.depthNear),m.depthFar>0&&(T=m.depthFar)),oe.near=re.near=P.near=L,oe.far=re.far=P.far=T,(ve!==oe.near||Ne!==oe.far)&&(s.updateRenderState({depthNear:oe.near,depthFar:oe.far}),ve=oe.near,Ne=oe.far),oe.layers.mask=k.layers.mask|6,P.layers.mask=oe.layers.mask&-5,re.layers.mask=oe.layers.mask&-3;let F=k.parent,z=oe.cameras;N(oe,F);for(let ee=0;ee<z.length;ee++)N(z[ee],F);oe.projectionMatrix.copy(P.projectionMatrix),oe.projectionMatrixInverse.copy(P.projectionMatrixInverse),W===null&&k.isPerspectiveCamera&&(W={camera:k,fov:k.fov,zoom:k.zoom}),q(k,oe,F)};function q(k,L,T){T===null?k.matrix.copy(L.matrixWorld):(k.matrix.copy(T.matrixWorld),k.matrix.invert(),k.matrix.multiply(L.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(L.projectionMatrix),k.projectionMatrixInverse.copy(L.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ma*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return oe},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(oe)},this.getCameraTexture=function(k){return g[k]};let ge=null;function se(k,L){if(h=L.getViewerPose(c||o),d=L,h!==null){let T=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let F=!1;T.length!==oe.cameras.length&&(oe.cameras.length=0,F=!0);for(let Le=0;Le<T.length;Le++){let ce=T[Le],De=null;if(p!==null)De=p.getViewport(ce);else{let fe=f.getViewSubImage(u,ce);De=fe.viewport,Le===0&&(e.setRenderTargetTextures(b,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(b))}let ne=ie[Le];ne===void 0&&(ne=new $n,ne.layers.enable(Le),ne.viewport=new gn,ie[Le]=ne),ne.matrix.fromArray(ce.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ce.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(De.x,De.y,De.width,De.height),Le===0&&(oe.matrix.copy(ne.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale)),F===!0&&oe.cameras.push(ne)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Le=f.getDepthInformation(T[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(z&&z.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Le=0;Le<T.length;Le++){let ce=T[Le].camera;if(ce){let De=g[ce];De||(De=new Qr,g[ce]=De);let ne=f.getCameraImage(ce);De.sourceTexture=ne}}}}for(let T=0;T<D.length;T++){let F=A[T],z=D[T];F!==null&&z!==void 0&&z.update(F,L,c||o)}ge&&ge(k,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),d=null}let Fe=new Sf;Fe.setAnimationLoop(se),this.setAnimationLoop=function(k){ge=k},this.dispose=function(){}}},X_=new Yt,Lf=new Zt;Lf.set(-1,0,0,0,1,0,0,0,1);function q_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,th(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),w=v.envMap,b=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y_(i,e,t,n){let s={},r={};function o(v,w){let b=w.program;n.uniformBlockBinding(v,b,s[v.id])}function a(v,w){let b=s[v.id];b===void 0&&(d(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",m));let D=w.program;n.updateUBOMapping(v,D);let A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let w=i.createBuffer(),b=v.__size,D=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,D),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],b=v.uniforms,D=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,_=b.length;A<_;A++){let E=b[A];if(Array.isArray(E))for(let W=0,P=E.length;W<P;W++)h(E[W],A,W,D);else h(E,A,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,b,D){if(u(v,w,b,D)===!0){let A=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let W=0;W<_.length;W++){let P=_[W],re=M(P,!0);f(P,v.__data,E),E+=re.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function f(v,w,b){typeof v=="number"||typeof v=="boolean"?w[b]=v:v.isMatrix3?(w[b]=v.elements[0],w[b+1]=v.elements[1],w[b+2]=v.elements[2],w[b+3]=0,w[b+4]=v.elements[3],w[b+5]=v.elements[4],w[b+6]=v.elements[5],w[b+7]=0,w[b+8]=v.elements[6],w[b+9]=v.elements[7],w[b+10]=v.elements[8],w[b+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-b),b):v.toArray(w,b)}function u(v,w,b,D){let A=v.value,_=w+"_"+b;if(Array.isArray(A)){D[_]===void 0&&(D[_]=[]);let E=D[_],W=!1;for(let P=0;P<A.length;P++)p(A[P],E,P)===!0&&(W=!0);return W}return p(A,D,_)}function p(v,w,b){if(w[b]===void 0)return typeof v=="number"||typeof v=="boolean"?w[b]=v:ArrayBuffer.isView(v)?w[b]=v.slice():w[b]=v.clone(),!0;{let D=w[b];if(typeof v=="number"||typeof v=="boolean"){if(D!==v)return w[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(D.equals(v)===!1)return D.copy(v),!0}}return!1}function d(v){let w=v.uniforms,b=0,D=16;for(let _=0,E=w.length;_<E;_++){let W=Array.isArray(w[_])?w[_]:[w[_]];for(let P=0,re=W.length;P<re;P++){let ie=W[P],oe=Array.isArray(ie.value)?ie.value:[ie.value],ve=Array.isArray(w[_])||Array.isArray(ie.value),Ne=b;for(let Pe=0,ke=oe.length;Pe<ke;Pe++){let N=oe[Pe],q=M(N,ve),ge=b%D,se=ge%q.boundary,Fe=ge+se;b+=se,Fe!==0&&D-Fe<q.storage&&(b+=D-Fe),Pe===0&&(Ne=b),b+=q.storage}let Oe=ie.type==="int"?Int32Array:ie.type==="uint"?Uint32Array:Float32Array;ie.__data=new Oe((b-Ne)/Float32Array.BYTES_PER_ELEMENT),ie.__offset=Ne}}let A=b%D;return A>0&&(b+=D-A),v.__size=b,v.__cache={},this}function M(v,w){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let w=v.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var Z_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function J_(){return ki===null&&(ki=new Jr(Z_,16,16,xs,Ei),ki.name="DFG_LUT",ki.minFilter=Kn,ki.magFilter=Kn,ki.wrapS=Li,ki.wrapT=Li,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Bl=class{constructor(e={}){let{canvas:t=zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ii}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let M=p,m=new Set([ja,Qa,Ka]),g=new Set([ii,Ai,br,Fs,Za,Ja]),v=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,A=null,_=[],E=[],W=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,re=!1,ie=null,oe=null,ve=null,Ne=null;this._outputColorSpace=Vn;let Oe=0,Pe=0,ke=null,N=-1,q=null,ge=new gn,se=new gn,Fe=null,k=new Bt(0),L=0,T=t.width,F=t.height,z=1,ee=null,me=null,Le=new gn(0,0,T,F),ce=new gn(0,0,T,F),De=!1,ne=new as,fe=new wa,j=!1,Te=!1,I=new Yt,H=new Q,Y=new gn,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Se(){return ke===null?z:1}let C=n;function pe(y,Z){return t.getContext(y,Z)}let Xe,et,Ue,vt,ht,it,R,S,ue,we,Re,Je,Ye,Ce,Be,Me,Qe,O,Ae,ze,st,mt,xt;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",kt,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",Mt,!1),C===null){let Z="webgl2";if(C=pe(Z,y),C===null)throw pe(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(y){throw t.removeEventListener("webglcontextlost",kt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",Mt,!1),Gt("WebGLRenderer: "+y.message),y}function Ut(){Xe=new og(C),Xe.init(),st=new V_(C,Xe),et=new J0(C,Xe,e,st),Ue=new k_(C,Xe),et.reversedDepthBuffer&&u&&Ue.buffers.depth.setReversed(!0),oe=C.createFramebuffer(),ve=C.createFramebuffer(),Ne=C.createFramebuffer(),vt=new cg(C),ht=new A_,it=new G_(C,Xe,Ue,ht,et,st,vt),R=new rg(P),S=new lp(C),mt=new Y0(C,S),ue=new ag(C,S,vt,mt),we=new ug(C,ue,S,mt,vt),O=new hg(C,et,it),Be=new $0(ht),Re=new w_(P,R,Xe,et,mt,Be),Je=new q_(P,ht),Ye=new R_,Ce=new N_(Xe),Qe=new q0(P,R,Ue,we,d,l),Me=new z_(P,we,et),xt=new Y_(C,vt,et,Ue),Ae=new Z0(C,Xe,vt),ze=new lg(C,Xe,vt),vt.programs=Re.programs,P.capabilities=et,P.extensions=Xe,P.properties=ht,P.renderLists=Ye,P.shadowMap=Me,P.state=Ue,P.info=vt}M!==ii&&(W=new dg(M,t.width,t.height,a,s,r));let lt=new mh(P,C);this.xr=lt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let y=Xe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Xe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(y){y===void 0||y===z||(z=y,this.setSize(T,F,!1))},this.getSize=function(y){return y.set(T,F)},this.setSize=function(y,Z,Ie=!0){if(lt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}T=y,F=Z,t.width=Math.floor(y*z),t.height=Math.floor(Z*z),Ie===!0&&(t.style.width=y+"px",t.style.height=Z+"px"),W!==null&&W.setSize(t.width,t.height),this.setViewport(0,0,y,Z)},this.getDrawingBufferSize=function(y){return y.set(T*z,F*z).floor()},this.setDrawingBufferSize=function(y,Z,Ie){T=y,F=Z,z=Ie,t.width=Math.floor(y*Ie),t.height=Math.floor(Z*Ie),W!==null&&W.setSize(t.width,t.height),this.setViewport(0,0,y,Z)},this.setEffects=function(y){if(M===ii){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let Z=0;Z<y.length;Z++)if(y[Z].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ge)},this.getViewport=function(y){return y.copy(Le)},this.setViewport=function(y,Z,Ie,_e){y.isVector4?Le.set(y.x,y.y,y.z,y.w):Le.set(y,Z,Ie,_e),Ue.viewport(ge.copy(Le).multiplyScalar(Se()).round())},this.getScissor=function(y){return y.copy(ce)},this.setScissor=function(y,Z,Ie,_e){y.isVector4?ce.set(y.x,y.y,y.z,y.w):ce.set(y,Z,Ie,_e),Ue.scissor(se.copy(ce).multiplyScalar(Se()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(y){Ue.setScissorTest(De=y)},this.setOpaqueSort=function(y){ee=y},this.setTransparentSort=function(y){me=y},this.getClearColor=function(y){return y.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(y=!0,Z=!0,Ie=!0){let _e=0;if(y){let be=!1;if(ke!==null){let dt=ke.texture.format;be=m.has(dt)}if(be){let dt=ke.texture.type,bt=g.has(dt),_t=Qe.getClearColor(),gt=Qe.getClearAlpha(),At=_t.r,Ft=_t.g,$t=_t.b;bt?(v[0]=At,v[1]=Ft,v[2]=$t,v[3]=gt,C.clearBufferuiv(C.COLOR,0,v)):(w[0]=At,w[1]=Ft,w[2]=$t,w[3]=gt,C.clearBufferiv(C.COLOR,0,w))}else _e|=C.COLOR_BUFFER_BIT}Z&&(_e|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ie&&(_e|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_e!==0&&C.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),ie=y},this.dispose=function(){t.removeEventListener("webglcontextlost",kt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",Mt,!1),W!==null&&W.dispose(),Qe.dispose(),Ye.dispose(),Ce.dispose(),it.dispose(),ht.dispose(),R.dispose(),we.dispose(),ue.dispose(),mt.dispose(),xt.dispose(),Re.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",J),lt.removeEventListener("sessionend",X),Ee.stop()};function kt(y){y.preventDefault(),Hr("WebGLRenderer: Context Lost."),re=!0}function Pt(){Hr("WebGLRenderer: Context Restored."),re=!1;let y=vt.autoReset,Z=Me.enabled,Ie=Me.autoUpdate,_e=Me.needsUpdate,be=Me.type;Ut(),vt.autoReset=y,Me.enabled=Z,Me.autoUpdate=Ie,Me.needsUpdate=_e,Me.type=be}function Mt(y){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Xt(y){let Z=y.target;Z.removeEventListener("dispose",Xt),Mn(Z)}function Mn(y){Wn(y),ht.remove(y)}function Wn(y){let Z=ht.get(y).programs;Z!==void 0&&(Z.forEach(function(Ie){Re.releaseProgram(Ie)}),(y.isShaderMaterial||y.isNodeMaterial)&&Re.releaseShaderCache(y))}this.renderBufferDirect=function(y,Z,Ie,_e,be,dt){Z===null&&(Z=le);let bt=be.isMesh&&be.matrixWorld.determinantAffine()<0,_t=rt(y,Z,Ie,_e,be);Ue.setMaterial(_e,bt);let gt=Ie.index,At=1;if(_e.wireframe===!0){if(gt=ue.getWireframeAttribute(Ie),gt===void 0)return;At=2}let Ft=Ie.drawRange,$t=Ie.attributes.position,Ct=Ft.start*At,qt=(Ft.start+Ft.count)*At;dt!==null&&(Ct=Math.max(Ct,dt.start*At),qt=Math.min(qt,(dt.start+dt.count)*At)),gt!==null?(Ct=Math.max(Ct,0),qt=Math.min(qt,gt.count)):$t!=null&&(Ct=Math.max(Ct,0),qt=Math.min(qt,$t.count));let xn=qt-Ct;if(xn<0||xn===1/0)return;mt.setup(be,_e,_t,Ie,gt);let un,cn=Ae;if(gt!==null&&(un=S.get(gt),cn=ze,cn.setIndex(un)),be.isMesh)_e.wireframe===!0?(Ue.setLineWidth(_e.wireframeLinewidth*Se()),cn.setMode(C.LINES)):cn.setMode(C.TRIANGLES);else if(be.isLine){let En=_e.linewidth;En===void 0&&(En=1),Ue.setLineWidth(En*Se()),be.isLineSegments?cn.setMode(C.LINES):be.isLineLoop?cn.setMode(C.LINE_LOOP):cn.setMode(C.LINE_STRIP)}else be.isPoints?cn.setMode(C.POINTS):be.isSprite&&cn.setMode(C.TRIANGLES);if(be.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))cn.renderMultiDraw(be._multiDrawStarts,be._multiDrawCounts,be._multiDrawCount);else{let En=be._multiDrawStarts,It=be._multiDrawCounts,Un=be._multiDrawCount,tn=gt?S.get(gt).bytesPerElement:1,si=ht.get(_e).currentProgram.getUniforms();for(let Fn=0;Fn<Un;Fn++)si.setValue(C,"_gl_DrawID",Fn),cn.render(En[Fn]/tn,It[Fn])}else if(be.isInstancedMesh)cn.renderInstances(Ct,xn,be.count);else if(Ie.isInstancedBufferGeometry){let En=Ie._maxInstanceCount!==void 0?Ie._maxInstanceCount:1/0,It=Math.min(Ie.instanceCount,En);cn.renderInstances(Ct,xn,It)}else cn.render(Ct,xn)};function B(y,Z,Ie,_e){ie!==null&&y.isNodeMaterial&&ie.setObject(_e,y),j===!0&&Be.setState(y,Ie,!1),y.transparent===!0&&y.side===Dt&&y.forceSinglePass===!1?(y.side=Sn,y.needsUpdate=!0,nt(y,Z,_e),y.side=ms,y.needsUpdate=!0,nt(y,Z,_e),y.side=Dt):nt(y,Z,_e)}this.compile=function(y,Z,Ie=null){Ie===null&&(Ie=y),ie!==null&&ie.renderStart(y,Z,Ie),A=Ce.get(Ie),A.init(Z),E.push(A),Ie.traverseVisible(function(be){be.isLight&&be.layers.test(Z.layers)&&(A.pushLight(be),be.castShadow&&A.pushShadow(be))}),y!==Ie&&y.traverseVisible(function(be){be.isLight&&be.layers.test(Z.layers)&&(A.pushLight(be),be.castShadow&&A.pushShadow(be))}),A.setupLights(),ie!==null&&ie.updateLights(A.state.lightsArray),Te=this.localClippingEnabled,j=Be.init(this.clippingPlanes,Te),j===!0&&Be.setGlobalState(this.clippingPlanes,Z),ie!==null&&Me.render(A.state.shadowsArray,Ie,Z);let _e=new Set;return y.traverse(function(be){if(!(be.isMesh||be.isPoints||be.isLine||be.isSprite))return;let dt=be.material;if(dt)if(Array.isArray(dt))for(let bt=0;bt<dt.length;bt++){let _t=dt[bt];B(_t,Ie,Z,be),_e.add(_t)}else B(dt,Ie,Z,be),_e.add(dt)}),A=E.pop(),ie!==null&&ie.renderEnd(),_e},this.compileAsync=function(y,Z,Ie=null){let _e=this.compile(y,Z,Ie);return new Promise(be=>{function dt(){if(_e.forEach(function(bt){let gt=ht.get(bt).currentProgram;(gt===void 0||gt.isReady())&&_e.delete(bt)}),_e.size===0){be(y);return}setTimeout(dt,10)}Xe.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let G=null;function K(y){G&&G(y)}function J(){Ee.stop()}function X(){Ee.start()}let Ee=new Sf;Ee.setAnimationLoop(K),typeof self<"u"&&Ee.setContext(self),this.setAnimationLoop=function(y){G=y,lt.setAnimationLoop(y),y===null?Ee.stop():Ee.start()},lt.addEventListener("sessionstart",J),lt.addEventListener("sessionend",X),this.render=function(y,Z){if(Z!==void 0&&Z.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(re===!0)return;ie!==null&&ie.renderStart(y,Z);let Ie=lt.enabled===!0&&lt.isPresenting===!0,_e=W!==null&&(ke===null||Ie)&&W.begin(P,ke);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(Z),Z=lt.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,Z,ke),A=Ce.get(y,E.length),A.init(Z),A.state.textureUnits=it.getTextureUnits(),E.push(A),I.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?fe.setFromArrayCamera(Z):ne.setFromProjectionMatrix(I,pi,Z.reversedDepth),Te=this.localClippingEnabled,j=Be.init(this.clippingPlanes,Te),D=Ye.get(y,_.length),D.init(),_.push(D),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let bt=P.xr.getDepthSensingMesh();bt!==null&&$e(bt,Z,-1/0,P.sortObjects)}$e(y,Z,0,P.sortObjects),D.finish(),ie!==null&&ie.updateLights(A.state.lightsArray),P.sortObjects===!0&&D.sort(ee,me),de=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,de&&Qe.addToRenderList(D,y),this.info.autoReset===!0&&this.info.reset(),j===!0&&Be.beginShadows();let be=A.state.shadowsArray;if(Me.render(be,y,Z),j===!0&&Be.endShadows(),(_e&&W.hasRenderPass())===!1){let bt=D.opaque,_t=D.transmissive;if(A.setupLights(),Z.isArrayCamera){let gt=Z.cameras;if(_t.length>0)for(let At=0,Ft=gt.length;At<Ft;At++){let $t=gt[At];Ke(bt,_t,y,$t)}de&&Qe.render(y);for(let At=0,Ft=gt.length;At<Ft;At++){let $t=gt[At];he(D,y,$t,$t.viewport)}}else _t.length>0&&Ke(bt,_t,y,Z),de&&Qe.render(y),he(D,y,Z)}ke!==null&&Pe===0&&(it.updateMultisampleRenderTarget(ke),it.updateRenderTargetMipmap(ke)),_e&&W.end(P),y.isScene===!0&&y.onAfterRender(P,y,Z),mt.resetDefaultState(),N=-1,q=null,E.pop(),E.length>0?(A=E[E.length-1],it.setTextureUnits(A.state.textureUnits),j===!0&&Be.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?D=_[_.length-1]:D=null,ie!==null&&ie.renderEnd()};function $e(y,Z,Ie,_e){if(y.visible===!1)return;if(y.layers.test(Z.layers)){if(y.isGroup)Ie=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(Z);else if(y.isLight)A.pushLight(y),y.castShadow&&A.pushShadow(y);else if(y.isSprite){let bt=Z.isArrayCamera?fe:ne;if(!y.frustumCulled||y.intersectsFrustum(bt)){_e&&Y.setFromMatrixPosition(y.matrixWorld).applyMatrix4(I);let _t=we.update(y),gt=y.material;gt.visible&&D.push(y,_t,gt,Ie,Y.z,null,Z)}}else if(y.isMesh||y.isLine||y.isPoints){let bt=Z.isArrayCamera?fe:ne;if(!y.frustumCulled||y.intersectsFrustum(bt)){let _t=we.update(y),gt=y.material;if(_e&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Y.copy(y.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Y.copy(_t.boundingSphere.center)),Y.applyMatrix4(y.matrixWorld).applyMatrix4(I)),Array.isArray(gt)){let At=_t.groups;for(let Ft=0,$t=At.length;Ft<$t;Ft++){let Ct=At[Ft],qt=gt[Ct.materialIndex];qt&&qt.visible&&D.push(y,_t,qt,Ie,Y.z,Ct,Z)}}else gt.visible&&D.push(y,_t,gt,Ie,Y.z,null,Z)}}}let dt=y.children;for(let bt=0,_t=dt.length;bt<_t;bt++)$e(dt[bt],Z,Ie,_e)}function he(y,Z,Ie,_e){let{opaque:be,transmissive:dt,transparent:bt}=y;A.setupLightsView(Ie),j===!0&&Be.setGlobalState(P.clippingPlanes,Ie),_e&&Ue.viewport(ge.copy(_e)),be.length>0&&Ge(be,Z,Ie),dt.length>0&&Ge(dt,Z,Ie),bt.length>0&&Ge(bt,Z,Ie),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Ke(y,Z,Ie,_e){if((Ie.isScene===!0?Ie.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[_e.id]===void 0){let Ct=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[_e.id]=new ci(1,1,{generateMipmaps:!0,type:Ct?Ei:ii,minFilter:Us,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:on.workingColorSpace})}let dt=A.state.transmissionRenderTarget[_e.id],bt=_e.viewport||ge;dt.setSize(bt.z*P.transmissionResolutionScale,bt.w*P.transmissionResolutionScale);let _t=P.getRenderTarget(),gt=P.getActiveCubeFace(),At=P.getActiveMipmapLevel();P.setRenderTarget(dt),P.getClearColor(k),L=P.getClearAlpha(),L<1&&P.setClearColor(16777215,.5),P.clear(),de&&Qe.render(Ie);let Ft=P.toneMapping;P.toneMapping=Bi;let $t=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),A.setupLightsView(_e),j===!0&&Be.setGlobalState(P.clippingPlanes,_e),Ge(y,Ie,_e),it.updateMultisampleRenderTarget(dt),it.updateRenderTargetMipmap(dt),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let qt=0,xn=Z.length;qt<xn;qt++){let un=Z[qt],{object:cn,geometry:En,material:It,group:Un}=un;if(It.side===Dt&&cn.layers.test(_e.layers)){let tn=It.side;It.side=Sn,It.needsUpdate=!0,qe(cn,Ie,_e,En,It,Un),It.side=tn,It.needsUpdate=!0,Ct=!0}}Ct===!0&&(it.updateMultisampleRenderTarget(dt),it.updateRenderTargetMipmap(dt))}P.setRenderTarget(_t,gt,At),P.setClearColor(k,L),$t!==void 0&&(_e.viewport=$t),P.toneMapping=Ft}function Ge(y,Z,Ie){let _e=Z.isScene===!0?Z.overrideMaterial:null;for(let be=0,dt=y.length;be<dt;be++){let bt=y[be],{object:_t,geometry:gt,group:At}=bt,Ft=bt.material;Ft.allowOverride===!0&&_e!==null&&(Ft=_e),_t.layers.test(Ie.layers)&&qe(_t,Z,Ie,gt,Ft,At)}}function qe(y,Z,Ie,_e,be,dt){ie!==null&&be.isNodeMaterial&&ie.setObject(y,be),y.onBeforeRender(P,Z,Ie,_e,be,dt),y.modelViewMatrix.multiplyMatrices(Ie.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),be.onBeforeRender(P,Z,Ie,_e,y,dt),be.transparent===!0&&be.side===Dt&&be.forceSinglePass===!1?(be.side=Sn,be.needsUpdate=!0,P.renderBufferDirect(Ie,Z,_e,be,y,dt),be.side=ms,be.needsUpdate=!0,P.renderBufferDirect(Ie,Z,_e,be,y,dt),be.side=Dt):P.renderBufferDirect(Ie,Z,_e,be,y,dt),y.onAfterRender(P,Z,Ie,_e,be,dt)}function pt(y){let Z=0;for(let Ie of y)Ie.texture!==null&&Z++;return Z}function nt(y,Z,Ie){Z.isScene!==!0&&(Z=le);let _e=ht.get(y),be=A.state.lights,dt=A.state.shadowsArray,bt=be.state.version,_t=Re.getParameters(y,be.state,dt,Z,Ie,A.state.lightProbeGridArray),gt=Re.getProgramCacheKey(_t),At=_e.programs;_e.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?Z.environment:null,_e.fog=Z.fog;let Ft=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;_e.envMap=R.get(y.envMap||_e.environment,Ft),_e.envMapRotation=_e.environment!==null&&y.envMap===null?Z.environmentRotation:y.envMapRotation,At===void 0&&(y.addEventListener("dispose",Xt),At=new Map,_e.programs=At,_e.programVariants=new Map);let $t=At.get(gt);if($t!==void 0){if(_e.currentProgram===$t&&_e.lightsStateVersion===bt)return yt(y,_t),$t}else _t.uniforms=Re.getUniforms(y),ie!==null&&y.isNodeMaterial&&ie.build(y,Ie,_t),y.onBeforeCompile(_t,P),$t=Re.acquireProgram(_t,gt),At.set(gt,$t),_e.uniforms=_t.uniforms;let Ct=_e.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ct.clippingPlanes=Be.uniform),yt(y,_t),_e.needsLights=jt(y),_e.lightsStateVersion=bt,_e.needsLights&&(Ct.ambientLightColor.value=be.state.ambient,Ct.sunLights.value=be.state.sun,Ct.sunLightShadows.value=be.state.sunShadow,Ct.directionalLights.value=be.state.directional,Ct.directionalLightShadows.value=be.state.directionalShadow,Ct.spotLights.value=be.state.spot,Ct.spotLightShadows.value=be.state.spotShadow,Ct.rectAreaLights.value=be.state.rectArea,Ct.ltc_1.value=be.state.rectAreaLTC1,Ct.ltc_2.value=be.state.rectAreaLTC2,Ct.pointLights.value=be.state.point,Ct.pointLightShadows.value=be.state.pointShadow,Ct.hemisphereLights.value=be.state.hemi,Ct.sunShadowMatrix.value=be.state.sunShadowMatrix,Ct.sunShadowCascade.value=be.state.sunShadowCascade,Ct.directionalShadowMatrix.value=be.state.directionalShadowMatrix,Ct.spotLightMatrix.value=be.state.spotLightMatrix,Ct.spotLightMap.value=be.state.spotLightMap,Ct.pointShadowMatrix.value=be.state.pointShadowMatrix),_e.numLightProbeGrids=pt(A.state.lightProbeGridArray),_e.currentProgram=$t,_e.uniformsList=null,$t}function je(y,Z,Ie,_e,be){let dt=ht.get(y),bt=dt.currentProgram.id+","+_e+","+be,_t=dt.programVariants.get(bt);return _t===void 0?(_t=nt(y,Z,Ie),dt.programVariants.set(bt,_t)):(dt.currentProgram=_t,dt.uniformsList=null,dt.outputColorSpace=_e,dt.toneMapping=be),_t}function tt(y){if(y.uniformsList===null){let Z=y.currentProgram.getUniforms();y.uniformsList=Tr.seqWithValue(Z.seq,y.uniforms)}return y.uniformsList}function yt(y,Z){let Ie=ht.get(y);Ie.outputColorSpace=Z.outputColorSpace,Ie.batching=Z.batching,Ie.batchingColor=Z.batchingColor,Ie.instancing=Z.instancing,Ie.instancingColor=Z.instancingColor,Ie.instancingMorph=Z.instancingMorph,Ie.skinning=Z.skinning,Ie.morphTargets=Z.morphTargets,Ie.morphNormals=Z.morphNormals,Ie.morphColors=Z.morphColors,Ie.morphTargetsCount=Z.morphTargetsCount,Ie.numClippingPlanes=Z.numClippingPlanes,Ie.numIntersection=Z.numClipIntersection,Ie.vertexAlphas=Z.vertexAlphas,Ie.vertexTangents=Z.vertexTangents,Ie.toneMapping=Z.toneMapping}function rt(y,Z,Ie,_e,be){Z.isScene!==!0&&(Z=le),it.resetTextureUnits();let dt=Z.fog,bt=_e.isMeshStandardMaterial||_e.isMeshLambertMaterial||_e.isMeshPhongMaterial?Z.environment:null,_t=ke===null?P.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:on.workingColorSpace,gt=_e.isMeshStandardMaterial||_e.isMeshLambertMaterial&&!_e.envMap||_e.isMeshPhongMaterial&&!_e.envMap,At=R.get(_e.envMap||bt,gt),Ft=_e.vertexColors===!0&&!!Ie.attributes.color&&Ie.attributes.color.itemSize===4,$t=!!Ie.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),Ct=!!Ie.morphAttributes.position,qt=!!Ie.morphAttributes.normal,xn=!!Ie.morphAttributes.color,un=Bi;_e.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(un=P.toneMapping);let cn=Ie.morphAttributes.position||Ie.morphAttributes.normal||Ie.morphAttributes.color,En=cn!==void 0?cn.length:0,It=ht.get(_e),Un=A.state.lights;if(j===!0&&(Te===!0||y!==q)){let mn=y===q&&_e.id===N;Be.setState(_e,y,mn)}let tn=!1,si=!1;_e.version===It.__version?It.needsLights&&It.lightsStateVersion!==Un.state.version||be.isBatchedMesh&&It.batching===!1||!be.isBatchedMesh&&It.batching===!0||be.isBatchedMesh&&It.batchingColor===!0&&be._colorsTexture===null||be.isBatchedMesh&&It.batchingColor===!1&&be._colorsTexture!==null||be.isInstancedMesh&&It.instancing===!1||!be.isInstancedMesh&&It.instancing===!0||be.isSkinnedMesh&&It.skinning===!1||!be.isSkinnedMesh&&It.skinning===!0||be.isInstancedMesh&&It.instancingColor===!0&&be.instanceColor===null||be.isInstancedMesh&&It.instancingColor===!1&&be.instanceColor!==null||be.isInstancedMesh&&It.instancingMorph===!0&&be.morphTexture===null||be.isInstancedMesh&&It.instancingMorph===!1&&be.morphTexture!==null||It.envMap!==At||_e.fog===!0&&It.fog!==dt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==Be.numPlanes||It.numIntersection!==Be.numIntersection)||It.vertexAlphas!==Ft||It.vertexTangents!==$t||It.morphTargets!==Ct||It.morphNormals!==qt||It.morphColors!==xn||It.morphTargetsCount!==En||It.numLightProbeGrids!==pt(A.state.lightProbeGridArray)?tn=!0:(It.outputColorSpace!==_t||It.toneMapping!==un)&&(si=!0):(tn=!0,It.__version=_e.version);let Fn=It.currentProgram;(tn===!0||si===!0)&&(Fn=si===!0?je(_e,Z,be,_t,un):nt(_e,Z,be),ie&&_e.isNodeMaterial&&ie.onUpdateProgram(_e,Fn,It));let Ms=!1,ni=!1,sn=!1,rn=Fn.getUniforms(),Pn=It.uniforms;if(Ue.useProgram(Fn.program)&&(Ms=!0,ni=!0,sn=!0),_e.id!==N&&(N=_e.id,ni=!0),Ms||q!==y){Ue.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),rn.setValue(C,"projectionMatrix",y.projectionMatrix),rn.setValue(C,"viewMatrix",y.matrixWorldInverse);let Rn=rn.map.cameraPosition;Rn!==void 0&&Rn.setValue(C,H.setFromMatrixPosition(y.matrixWorld)),et.logarithmicDepthBuffer&&rn.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&rn.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),q!==y&&(q=y,ni=!0,sn=!0)}if(It.needsLights&&(Un.state.sunShadowMap.length>0&&rn.setValue(C,"sunShadowMap",Un.state.sunShadowMap,it),Un.state.directionalShadowMap.length>0&&rn.setValue(C,"directionalShadowMap",Un.state.directionalShadowMap,it),Un.state.spotShadowMap.length>0&&rn.setValue(C,"spotShadowMap",Un.state.spotShadowMap,it),Un.state.pointShadowMap.length>0&&rn.setValue(C,"pointShadowMap",Un.state.pointShadowMap,it)),be.isSkinnedMesh){rn.setOptional(C,be,"bindMatrix"),rn.setOptional(C,be,"bindMatrixInverse");let mn=be.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),rn.setValue(C,"boneTexture",mn.boneTexture,it))}be.isBatchedMesh&&(rn.setOptional(C,be,"batchingTexture"),rn.setValue(C,"batchingTexture",be._matricesTexture,it),rn.setOptional(C,be,"batchingIdTexture"),rn.setValue(C,"batchingIdTexture",be._indirectTexture,it),rn.setOptional(C,be,"batchingColorTexture"),be._colorsTexture!==null&&rn.setValue(C,"batchingColorTexture",be._colorsTexture,it));let ri=Ie.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&O.update(be,Ie,Fn),(ni||It.receiveShadow!==be.receiveShadow)&&(It.receiveShadow=be.receiveShadow,rn.setValue(C,"receiveShadow",be.receiveShadow)),(_e.isMeshStandardMaterial||_e.isMeshLambertMaterial||_e.isMeshPhongMaterial)&&_e.envMap===null&&Z.environment!==null&&(Pn.envMapIntensity.value=Z.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=J_()),ni){if(rn.setValue(C,"toneMappingExposure",P.toneMappingExposure),It.needsLights&&Tt(Pn,sn),dt&&_e.fog===!0&&Je.refreshFogUniforms(Pn,dt),Je.refreshMaterialUniforms(Pn,_e,z,F,A.state.transmissionRenderTarget[y.id]),It.needsLights&&It.numLightProbeGrids>0){let mn=b,Rn=0;for(let fi of A.state.lightProbeGridArray)fi.texture!==null&&(mn.textures[Rn]=fi.texture,mn.min[Rn]=fi.boundingBox.min,mn.max[Rn]=fi.boundingBox.max,mn.resolution[Rn]=fi.resolution,mn.intensity[Rn]=fi.intensity,Rn++);for(let fi in mn)mn[fi].length=Rn;Pn.probesSH.value=mn.textures,Pn.probesMin.value=mn.min,Pn.probesMax.value=mn.max,Pn.probesResolution.value=mn.resolution,Pn.probesIntensity.value=mn.intensity}Tr.upload(C,tt(It),Pn,it)}if(_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(Tr.upload(C,tt(It),Pn,it),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&rn.setValue(C,"center",be.center),rn.setValue(C,"modelViewMatrix",be.modelViewMatrix),rn.setValue(C,"normalMatrix",be.normalMatrix),rn.setValue(C,"modelMatrix",be.matrixWorld),_e.uniformsGroups!==void 0){let mn=_e.uniformsGroups;for(let Rn=0,fi=mn.length;Rn<fi;Rn++){let ts=mn[Rn];xt.update(ts,Fn),xt.bind(ts,Fn)}}return Fn}function Tt(y,Z){y.ambientLightColor.needsUpdate=Z,y.sunLights.needsUpdate=Z,y.sunLightShadows.needsUpdate=Z,y.directionalLights.needsUpdate=Z,y.directionalLightShadows.needsUpdate=Z,y.pointLights.needsUpdate=Z,y.pointLightShadows.needsUpdate=Z,y.spotLights.needsUpdate=Z,y.spotLightShadows.needsUpdate=Z,y.rectAreaLights.needsUpdate=Z,y.hemisphereLights.needsUpdate=Z}function jt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Oe},this.getActiveMipmapLevel=function(){return Pe},this.getRenderTarget=function(){return ke},this.setRenderTargetTextures=function(y,Z,Ie){let _e=ht.get(y);_e.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,_e.__autoAllocateDepthBuffer===!1&&(_e.__useRenderToTexture=!1),ht.get(y.texture).__webglTexture=Z,ht.get(y.depthTexture).__webglTexture=_e.__autoAllocateDepthBuffer?void 0:Ie,_e.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,Z){let Ie=ht.get(y);Ie.__webglFramebuffer=Z,Ie.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(y,Z=0,Ie=0){ke=y,Oe=Z,Pe=Ie;let _e=null,be=!1,dt=!1;if(y){let _t=ht.get(y);if(_t.__useDefaultFramebuffer!==void 0){Ue.bindFramebuffer(C.FRAMEBUFFER,_t.__webglFramebuffer),ge.copy(y.viewport),se.copy(y.scissor),Fe=y.scissorTest,Ue.viewport(ge),Ue.scissor(se),Ue.setScissorTest(Fe),N=-1;return}else if(_t.__webglFramebuffer===void 0)it.setupRenderTarget(y);else if(_t.__hasExternalTextures)it.rebindTextures(y,ht.get(y.texture).__webglTexture,ht.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ft=y.depthTexture;if(_t.__boundDepthTexture!==Ft){if(Ft!==null&&ht.has(Ft)&&(y.width!==Ft.image.width||y.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(y)}}let gt=y.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(dt=!0);let At=ht.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(At[Z])?_e=At[Z][Ie]:_e=At[Z],be=!0):y.samples>0&&it.useMultisampledRTT(y)===!1?_e=ht.get(y).__webglMultisampledFramebuffer:Array.isArray(At)?_e=At[Ie]:_e=At,ge.copy(y.viewport),se.copy(y.scissor),Fe=y.scissorTest}else ge.copy(Le).multiplyScalar(z).round(),se.copy(ce).multiplyScalar(z).round(),Fe=De;if(Ie!==0&&(_e=oe),Ue.bindFramebuffer(C.FRAMEBUFFER,_e)&&Ue.drawBuffers(y,_e),Ue.viewport(ge),Ue.scissor(se),Ue.setScissorTest(Fe),be){let _t=ht.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t.__webglTexture,Ie)}else if(dt){let _t=Z;for(let gt=0;gt<y.textures.length;gt++){let At=ht.get(y.textures[gt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+gt,At.__webglTexture,Ie,_t)}}else if(y!==null&&Ie!==0){let _t=ht.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,_t.__webglTexture,Ie)}N=-1};function at(y){let Z=ht.get(y);return(Z.__readFormat!==y.format||Z.__readType!==y.type)&&(Z.__readFormat=y.format,Z.__readType=y.type,Z.__formatReadable=et.textureFormatReadable(y.format),Z.__typeReadable=et.textureTypeReadable(y.type)),Z}this.readRenderTargetPixels=function(y,Z,Ie,_e,be,dt,bt,_t=0){if(!(y&&y.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=ht.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&bt!==void 0&&(gt=gt[bt]),Array.isArray(gt)&&(gt=gt[0]),gt){let At=Ue.getBoundFramebuffer(C.READ_FRAMEBUFFER);Ue.bindFramebuffer(C.READ_FRAMEBUFFER,gt);try{let Ft=y.textures[_t],$t=Ft.format,Ct=Ft.type;y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+_t);let qt=at(Ft);if(qt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=y.width-_e&&Ie>=0&&Ie<=y.height-be&&C.readPixels(Z,Ie,_e,be,st.convert($t),st.convert(Ct),dt)}finally{Ue.bindFramebuffer(C.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(y,Z,Ie,_e,be,dt,bt,_t=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=ht.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&bt!==void 0&&(gt=gt[bt]),Array.isArray(gt)&&(gt=gt[0]),gt)if(Z>=0&&Z<=y.width-_e&&Ie>=0&&Ie<=y.height-be){let At=Ue.getBoundFramebuffer(C.READ_FRAMEBUFFER);Ue.bindFramebuffer(C.READ_FRAMEBUFFER,gt);let Ft=y.textures[_t],$t=Ft.format,Ct=Ft.type;y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+_t);let qt=at(Ft);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xn=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,xn),C.bufferData(C.PIXEL_PACK_BUFFER,dt.byteLength,C.STREAM_READ),C.readPixels(Z,Ie,_e,be,st.convert($t),st.convert(Ct),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),Ue.bindFramebuffer(C.READ_FRAMEBUFFER,At);let un=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Gu(C,un,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,xn),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,dt),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(xn),C.deleteSync(un),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,Z=null,Ie=0){let _e=Math.pow(2,-Ie),be=Math.floor(y.image.width*_e),dt=Math.floor(y.image.height*_e),bt=Z!==null?Z.x:0,_t=Z!==null?Z.y:0;it.setTexture2D(y,0),Ue.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,Ie,0,0,bt,_t,be,dt),Ue.unbindTexture()},this.copyTextureToTexture=function(y,Z,Ie=null,_e=null,be=0,dt=0){let bt,_t,gt,At,Ft,$t,Ct,qt,xn,un=y.isCompressedTexture?y.mipmaps[dt]:y.image;if(Ie!==null)bt=Ie.max.x-Ie.min.x,_t=Ie.max.y-Ie.min.y,gt=Ie.isBox3?Ie.max.z-Ie.min.z:1,At=Ie.min.x,Ft=Ie.min.y,$t=Ie.isBox3?Ie.min.z:0;else{let rn=Math.pow(2,-be);bt=Math.floor(y.width*rn),_t=Math.floor(y.height*rn),y.isDataArrayTexture?gt=un.depth:y.isData3DTexture?gt=Math.floor(un.depth*rn):gt=1,At=0,Ft=0,$t=0}_e!==null?(Ct=_e.x,qt=_e.y,xn=_e.z):(Ct=0,qt=0,xn=0);let cn=st.convert(Z.format),En=st.convert(Z.type),It;Z.isData3DTexture?(it.setTexture3D(Z,0),It=C.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(it.setTexture2DArray(Z,0),It=C.TEXTURE_2D_ARRAY):(it.setTexture2D(Z,0),It=C.TEXTURE_2D),Ue.activeTexture(C.TEXTURE0),Ue.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,Z.flipY),Ue.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Ue.pixelStorei(C.UNPACK_ALIGNMENT,Z.unpackAlignment);let Un=Ue.getParameter(C.UNPACK_ROW_LENGTH),tn=Ue.getParameter(C.UNPACK_IMAGE_HEIGHT),si=Ue.getParameter(C.UNPACK_SKIP_PIXELS),Fn=Ue.getParameter(C.UNPACK_SKIP_ROWS),Ms=Ue.getParameter(C.UNPACK_SKIP_IMAGES);Ue.pixelStorei(C.UNPACK_ROW_LENGTH,un.width),Ue.pixelStorei(C.UNPACK_IMAGE_HEIGHT,un.height),Ue.pixelStorei(C.UNPACK_SKIP_PIXELS,At),Ue.pixelStorei(C.UNPACK_SKIP_ROWS,Ft),Ue.pixelStorei(C.UNPACK_SKIP_IMAGES,$t);let ni=y.isDataArrayTexture||y.isData3DTexture,sn=Z.isDataArrayTexture||Z.isData3DTexture;if(y.isDepthTexture){let rn=ht.get(y),Pn=ht.get(Z),ri=ht.get(rn.__renderTarget),mn=ht.get(Pn.__renderTarget);Ue.bindFramebuffer(C.READ_FRAMEBUFFER,ri.__webglFramebuffer),Ue.bindFramebuffer(C.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let Rn=0;Rn<gt;Rn++)ni&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ht.get(y).__webglTexture,be,$t+Rn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ht.get(Z).__webglTexture,dt,xn+Rn)),C.blitFramebuffer(At,Ft,At+bt,Ft+_t,Ct,qt,Ct+bt,qt+_t,C.DEPTH_BUFFER_BIT,C.NEAREST);Ue.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(be!==0||y.isRenderTargetTexture||ht.has(y)){let rn=ht.get(y),Pn=ht.get(Z);Ue.bindFramebuffer(C.READ_FRAMEBUFFER,ve),Ue.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ne);for(let ri=0;ri<gt;ri++)ni?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,rn.__webglTexture,be,$t+ri):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,rn.__webglTexture,be),sn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pn.__webglTexture,dt,xn+ri):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pn.__webglTexture,dt),be!==0?C.blitFramebuffer(At,Ft,At+bt,Ft+_t,Ct,qt,Ct+bt,qt+_t,C.COLOR_BUFFER_BIT,C.NEAREST):sn?C.copyTexSubImage3D(It,dt,Ct,qt,xn+ri,At,Ft,bt,_t):C.copyTexSubImage2D(It,dt,Ct,qt,At,Ft,bt,_t);Ue.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else sn?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(It,dt,Ct,qt,xn,bt,_t,gt,cn,En,un.data):Z.isCompressedArrayTexture?C.compressedTexSubImage3D(It,dt,Ct,qt,xn,un.width,un.height,gt,cn,un.data):C.texSubImage3D(It,dt,Ct,qt,xn,bt,_t,gt,cn,En,un):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,dt,Ct,qt,bt,_t,cn,En,un.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,dt,Ct,qt,un.width,un.height,cn,un.data):C.texSubImage2D(C.TEXTURE_2D,dt,Ct,qt,bt,_t,cn,En,un);Ue.pixelStorei(C.UNPACK_ROW_LENGTH,Un),Ue.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tn),Ue.pixelStorei(C.UNPACK_SKIP_PIXELS,si),Ue.pixelStorei(C.UNPACK_SKIP_ROWS,Fn),Ue.pixelStorei(C.UNPACK_SKIP_IMAGES,Ms),dt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&C.generateMipmap(It),Ue.unbindTexture()},this.initRenderTarget=function(y){ht.get(y).__webglFramebuffer===void 0&&it.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?it.setTextureCube(y,0):y.isData3DTexture?it.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?it.setTexture2DArray(y,0):it.setTexture2D(y,0),Ue.unbindTexture()},this.resetState=function(){Oe=0,Pe=0,ke=null,Ue.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=on._getDrawingBufferColorSpace(e),t.unpackColorSpace=on._getUnpackColorSpace()}};function Gl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new dn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Nf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let M=0;M<o[h].length;++M)p.push(o[h][M][u]);let d=Nf(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Nf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?ei:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Gn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<t;d++){let M=h.getComponent(u,d);a.setComponent(u+f,d,M)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var $_=new Float64Array(1),sv=new Int32Array($_.buffer);var xi=Math.PI/180,_i=Math.SQRT1_2,Zn=200,Ln=(i,e,t=0)=>new Q(i,t,-e),Dn=(i,e,t)=>i+(e-i)*t,vs=(i,e,t)=>Math.max(e,Math.min(t,i)),gh=(i,e,t)=>{let n=vs((i-e)/(t-e),0,1);return n*n*(3-2*n)},Vl=(i,e,t)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>t!=c>t&&e<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n};function _h(i,e,t=0){let n=[["#121d10","#1f3119","#2f4724","#42602f","#587a3d"],["#111c12","#1c2f1c","#2a4327","#3b5a32","#4f713e"],["#161f10","#27381a","#3a5025","#516a31","#6a823f"]][t%3];return i(448,576,(s,r,o)=>{s.clearRect(0,0,r,o);let a=r/2,l=o*.03,c=o*(.62+e()*.1);s.lineCap="round";let h=(u,p,d,M,m)=>{s.strokeStyle="#4c463e",s.lineWidth=m,s.beginPath(),s.moveTo(u,p),s.quadraticCurveTo(Dn(u,d,.25),Dn(p,M,.6),d,M),s.stroke()};h(a,o,a+(e()-.5)*14,o*.4,15);for(let u=0;u<7;u++)h(a,o*(.72-u*.04),a+(u%2?1:-1)*r*(.14+e()*.22),o*(.5-e()*.22),6);let f=[];for(let u=0;u<34;u++){let p=e(),d=Dn(l+34,c,p),M=r*.5*Math.sin(Math.PI*vs(.24+p*.66,0,1))**.7-34,m=a+(e()*2-1)*Math.max(8,M),g=26+e()*28;f.push([m,d,g])}f.sort((u,p)=>p[1]-u[1]);for(let[u,p,d]of f)for(let M=0;M<230;M++){let m=e()*6.283,g=Math.sqrt(e())*d,v=Math.cos(m)*g,w=Math.sin(m)*g*.8,b=(-v*.5-w)/d*.5+.4+(1-p/o)*.2+(e()-.5)*.34;s.fillStyle=n[vs(Math.floor(b*5),0,4)],s.fillRect(u+v,p+w,1.6+e()*3,1.4+e()*2.6)}s.globalCompositeOperation="destination-out";for(let u=0;u<40;u++)s.beginPath(),s.ellipse(e()*r,Dn(l,c,e()),1.5+e()*4,1.5+e()*3,0,0,7),s.fill();s.globalCompositeOperation="source-over"})}function xh(i,e,t=1){return i(384,768,(n,s,r)=>{n.clearRect(0,0,s,r);let o=s/2,a=r*(t?.74:.56);n.lineCap="round";let l=n.createLinearGradient(o-8,0,o+8,0);l.addColorStop(0,"#6b6054"),l.addColorStop(1,"#38302a"),n.fillStyle=l,n.beginPath(),n.moveTo(o-9,r),n.lineTo(o-1.5,r*.03),n.lineTo(o+1.5,r*.03),n.lineTo(o+9,r),n.fill(),n.strokeStyle="#55493f";for(let h=0;h<9;h++){let f=Dn(a,r*.93,e()),u=e()<.5?-1:1;n.lineWidth=2,n.beginPath(),n.moveTo(o,f),n.lineTo(o+u*(10+e()*34),f-3+e()*10),n.stroke()}let c=[];for(let h=a;h>r*.035;h-=r*(.017+e()*.03)){let f=1-h/a,u=s*.47*Math.min(1,.26+1.25*(1-f))*(f<.16?.72:1);for(let p of[-1,1]){if(e()<.17)continue;let d=u*(.32+e()**.8*.68),M=d*(.04+e()*.34),m=e()*16-8,g=v=>[o+p*v*d,h+m*v+v*8-v*v*M];n.strokeStyle="#40372f",n.lineWidth=3.4*(1-f*.6),n.beginPath(),n.moveTo(o,h);for(let v=.25;v<=1;v+=.25)n.lineTo(...g(v));n.stroke();for(let v=.16;v<=1;v+=6.5/d){let[w,b]=g(v);c.push([w,b,6+7*Math.sin(Math.PI*Math.min(1,v*.9+.08))])}}c.push([o,h-3,8])}for(let[h,f,u]of c)for(let p=0;p<30;p++){let d=(e()*2-1)*u*1.35,M=(e()*1.1-.8)*u*.8,m=.42-M/u*.5+(e()-.5)*.4-d/u*.08,g=-Math.PI/2+(e()-.5)*1.9;n.strokeStyle=["#13211a","#1e3323","#2b472d","#3b5c39","#527650"][vs(Math.floor(m*5),0,4)],n.lineWidth=1.5,n.beginPath(),n.moveTo(h+d,f+M),n.lineTo(h+d+Math.cos(g)*6.5,f+M+Math.sin(g)*6.5),n.stroke()}})}function yh(i,e,t,n=.2){return i(192,192,(s,r)=>{s.clearRect(0,0,r,r);let o=Array.from({length:13},()=>1-e()*n),a=l=>{let c=(l/6.2832%1+1)%1*13,h=Math.floor(c);return Dn(o[h],o[(h+1)%13],c-h)};for(let l=0;l<5200;l++){let c=e()*6.2832,h=Math.sqrt(e()),f=h*r*.48*a(c),u=Math.sin(c*5+h*7)*.16+Math.cos(c*3-h*11)*.13,p=.56-h*.28+u+Math.cos(c+2.3)*h*.16+(e()-.5)*.3;s.fillStyle=t[vs(Math.floor(p*5),0,4)],s.fillRect(r/2+Math.cos(c)*f,r/2+Math.sin(c)*f,2+e()*3,2+e()*3)}})}function K_(i,e,t=62){let n=[[0,0]],s=(o,a)=>[Math.sin(a*xi)*o,Math.cos(a*xi)*o];for(let o of[e*.35,e*.65,e*.98])for(let a=-45;a<=45;a+=7.5)n.push(s(o,a));for(let o of[-1,1])n.push([o*t,26],[o*40,6]);let r=(o,a,l)=>{let c=o.x,h=-o.z,f=Math.atan2(a.x-c,-a.z-h),u=n.map(([d,M])=>[Math.atan2(d-c,M-h),Math.hypot(d-c,M-h)]),p=(d,M)=>Math.abs(((d-M)/xi+540)%360-180);return l.map(([d,M,m])=>{let g=d.x-c,v=-d.z-h,w=Math.hypot(g,v),b=Math.atan2(g,v);if(w<120&&p(b,f)<85||w<M*.9)return!0;let D=Math.atan(M*.5/w)/xi+1.5;return u.some(([A,_])=>w<_&&p(b,A)<D&&o.y*(1-w/_)<d.y+m*.97)})};return o=>{let a=null;return l=>l?r(l.E,l.A,o):a??=i.map(([c,h])=>r(c,h,o)).reduce((c,h)=>c.map((f,u)=>f||h[u]))}}function Uf({S:i,pol:e,add:t,std:n,sheet:s,paper:r,rnd:o,people:a,by:l,many:c,put:h,run:f,link:u,pipe:p,box:d,offOf:M,alongOf:m,later:g,woods:v,cross:w,flagpole:b}){let D=(I,H={})=>n(I,{side:Dt,...H}),A=(I,H)=>[(I-H)*_i,(I+H)*_i],_=(I,H)=>A((945-H)*.2404,(1012-I)*.2404),E=(I,H)=>A((1166-H)*.961,(572-I)*.961),W=(I,H)=>-10.5*gh(M(-1,I,H),41,70)*(1-gh(m(-1,I,H),215,290))*(1-.6*gh(-m(-1,I,H),40,130)),P=(I,H,Y=0)=>Ln(I,H,Y+W(I,H)),re=(I,H)=>[(-112-H-I)*_i,(-88-H+I)*_i],ie=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]].map(I=>re(...I)),oe=[[400,-306],[450,-309],[510,-319],[580,-338]].map(I=>re(...I)),ve=[[130,690],[195,705],[172,800],[160,900],[160,1045],[135,1045],[95,960],[75,850],[105,760]].map(I=>_(...I)),Ne=[[1075,235],[1105,235],[1130,420],[1150,520],[1140,620],[1118,560],[1092,400]].map(I=>_(...I)),Oe=(I,H,Y,le,de)=>{let Se=[];for(let[C,pe,Xe]of[[Y-de,H+de,-90],[Y-de,le-de,0],[I+de,le-de,90],[I+de,H+de,180]])for(let et=0;et<=8;et++){let Ue=(Xe+et*11.25)*xi;Se.push(E(C+Math.cos(Ue)*de,pe+Math.sin(Ue)*de))}return Se},Pe=Oe(630,852,1030,1256,74),ke=Oe(648,874,1012,1238,58),N=[[1058,770],[1070,860],[1088,960],[1112,1040],[1160,1120]].map(I=>E(...I)),q=[[70,112,21,10,.3],[118,128,25,10,-.2],[16,138,18,9,.5],[172,108,15,7,.1],[92,164,22,10,-.4],[140,176,16,8,.2]].map(([I,H,Y,le,de])=>{let[Se,C]=[-(I+H)*_i,(I-H)*_i];return{x:Se,y:C,r:Y,q:le,t:de}}),ge=(I,H=-45,Y=45,le=30)=>Array.from({length:le+1},(de,Se)=>e(I,Dn(H,Y,Se/le)));{let le=r(2048,2048,(pe,Xe)=>{let et=Xe/1100,Ue=(we,Re)=>[(we- -550)*et,Xe-(Re- -430)*et],vt=we=>{pe.beginPath(),we.forEach((Re,Je)=>pe[Je?"lineTo":"moveTo"](...Ue(...Re))),pe.closePath()},ht=(we,Re,Je=0)=>{if(vt(we),pe.fillStyle=Re,pe.fill(),Je){pe.strokeStyle=Re,pe.lineJoin="round";for(let[Ye,Ce]of[[1,.5],[2,.25]])pe.globalAlpha=Ce,pe.lineWidth=Je*Ye*et,pe.stroke();pe.globalAlpha=1}},it=(we,Re,Je,Ye,Ce,Be,Me,Qe,O)=>{for(let Ae=0;Ae<we;Ae++){let ze=Dn(Ye,Be,o()),st=Dn(Ce,Me,o());if(O&&!O(ze,st))continue;let[mt,xt]=Ue(ze,st);pe.globalAlpha=Je*(.4+o()*.6),pe.fillStyle=Re[Math.floor(o()*Re.length)],pe.fillRect(mt,xt,(.5+o()*Qe)*et,(.5+o()*Qe*.7)*et)}pe.globalAlpha=1},R=(we,Re,Je)=>{pe.strokeStyle=Re,pe.lineWidth=Je*et,pe.lineCap=pe.lineJoin="round",pe.beginPath(),we.forEach((Ye,Ce)=>pe[Ce?"lineTo":"moveTo"](...Ue(...Ye))),pe.stroke()};pe.fillStyle="#465026",pe.fillRect(0,0,Xe,Xe),it(42e3,["#5c6c30","#39441f","#665b38","#4f6330","#75654180"],.6,-550,-430,550,670,3);for(let we of q){let[Re,Je]=Ue(we.x,we.y);pe.save(),pe.translate(Re,Je),pe.rotate(we.t);for(let[Ye,Ce]of[[1.5,"rgba(58,48,28,.7)"],[1.22,"rgba(40,40,24,.9)"],[1,"#39453f"],[.8,"#4c5d5c"]])pe.beginPath(),pe.ellipse(0,0,we.r*Ye*et,we.q*Ye*et,0,0,7),pe.fillStyle=Ce,pe.fill();pe.restore()}let S=(we,Re)=>Re.map(([Je,Ye])=>[we*(Je+we*we*Ye)*_i,(Je-Ye)*_i]);ht([...S(-1,[[24,40],[70,40],[Zn,26]]),...ge(Zn+13),...S(1,[[Zn,52],[100,42],[24,38]]),[0,0]],"#566d2e",3),it(5e3,["#6d8038","#475c26","#7b7a45"],.4,-190,-20,210,230,2,(we,Re)=>Math.hypot(we,Re)<230&&Re>8),ht([...S(-1,[[52,21],[52,37],[20,41],[-14,38]]),[-24,-55],[22,-55],...S(1,[[-14,38],[20,42],[50,38],[50,27]]),[0,-10]],"#8b8272",6),it(3600,["#a69c8a","#6f6757","#7c7a5a","#978b76"],.5,-80,-60,80,20,1.6,(we,Re)=>M(1,we,Re)>24&&M(1,we,Re)<44&&we>0||M(-1,we,Re)>21&&M(-1,we,Re)<42&&we<0||Re<-20&&Math.abs(we)<26),ht(Pe,"#4d4a48"),ht(ke,"#587530"),it(5e3,["#6f8a40","#4d6a2c","#7d8748"],.35,40,-300,420,330,4,(we,Re)=>Vl(ke,we,Re));{let[we,Re]=Ue(...E(930,1043));pe.beginPath(),pe.arc(we,Re,76*et,0,7),pe.fillStyle="rgba(150,138,98,.55)",pe.fill();let Je=90*.52,Ye=[[985,1043],[936,992],[886,1043],[936,1094]].map(Me=>E(...Me));ht(Ye,"#5d7a33"),R([...Ye,Ye[0]],"#a1907a",4);let[Ce,Be]=Ue(...E(934,1043));pe.beginPath(),pe.arc(Ce,Be,9*et,0,7),pe.fillStyle="#a1907a",pe.fill()}R(N,"#b3a78f",25),R(N,"#77756f",15),R([[430,268],[560,150],[650,98],[760,62],[900,46],[1120,66]].map(we=>_(...we)),"#8f8a5c",11);let ue="#a89b82";R(oe,"#8f8571",33),R(oe,"#a0978a",25),ht(ie,"#978d7b",4);{let we=ie.map(Ce=>Ce[0]),Re=ie.map(Ce=>Ce[1]),Je=[Math.min(...we),Math.min(...Re),Math.max(...we),Math.max(...Re)],Ye=(Ce,Be)=>Vl(ie,Ce,Be);pe.save(),vt(ie),pe.clip();for(let Ce=0;Ce<90;Ce++){let[Be,Me]=Ue(Dn(Je[0],Je[2],o()),Dn(Je[1],Je[3],o())),Qe=(7+o()*20)*et,O=pe.createRadialGradient(Be,Me,0,Be,Me,Qe),Ae=Ce%3?"124,108,84":"186,177,162";O.addColorStop(0,`rgba(${Ae},.34)`),O.addColorStop(1,`rgba(${Ae},0)`),pe.fillStyle=O,pe.fillRect(Be-Qe,Me-Qe,Qe*2,Qe*2)}for(let Ce of[-9,-3.6,2.2,7.6])R([[430,-304+Ce*.6],[300,-300+Ce],[215,-292+Ce],[212+Ce,-262],[208+Ce,-220],[214+Ce,-186]].map(Be=>re(...Be)),"rgba(196,188,174,.17)",3.4);pe.restore(),it(15e3,["#c9c1b2","#6c6354","#857a68","#b3a998","#554e42"],.5,...Je,1.3,Ye),it(700,["#5f6b34","#77803f"],.5,...Je,3,(Ce,Be)=>Ye(Ce,Be)&&!Ye(Ce+7,Be)|!Ye(Ce-7,Be)|!Ye(Ce,Be+7)|!Ye(Ce,Be-7))}ht(ve,ue,3),ht(Ne,"#b09f7f",2.5);for(let we of[ve,Ne]){let Re=we.map(Ye=>Ye[0]),Je=we.map(Ye=>Ye[1]);it(2600,["#d9cdb3","#8d8068","#a5977b","#75705f"],.5,Math.min(...Re),Math.min(...Je),Math.max(...Re),Math.max(...Je),1.6,(Ye,Ce)=>Vl(we,Ye,Ce))}});le.anisotropy=8;let de=150,Se=new An(1100,1100,de,de);Se.rotateX(-Math.PI/2);let C=Se.attributes.position;for(let pe=0;pe<C.count;pe++){let Xe=C.getX(pe)+-550+550,et=-C.getZ(pe)+-430+1100/2,Ue=P(Xe,et,-.25);C.setXYZ(pe,Ue.x,Ue.y,Ue.z)}Se.computeVertexNormals(),t(Se,new Qt({map:le,roughness:1}),!1)}{let I=q.map(Y=>[P(Y.x,Y.y,.02),Y.r*.97,1,Y.q*.97,Y.t]),H=new Qi(1,28);H.rotateX(-Math.PI/2),c(H,n("#56696b",{roughness:.12,metalness:.55}),I)}f(ge(Zn+.3).map(I=>Ln(...I)),4,p,.17);let se=(I,H)=>I>0?28-(H-1)*.015:25.4-(H-1)*.1;for(let[I,H,Y]of[[1,21,45],[-1,24,48]]){let le=de=>l(I,de,se(I,de));f([Ln(...e(Zn+.3,45*I)),le(Zn),le(Y)],4,p,.17),f([le(H),le(6)],5,p,.17)}c(new Wt(1,1,1,8),n("#f0eee4",{emissive:"#55534c",emissiveIntensity:.4}),[-1,1].map(I=>[Ln(...e(Zn+.6,45*I),9),.2,18,.2]));{let I=["#f1efe6","#d79a2b","#f1efe6","#2f55a5","#b33a30","#e9e2c8","#2c6a45","#f1efe6","#d9b23c"],H=I.map(()=>[]),Y=96;I.forEach((le,de)=>{Y+=9.6;let Se=se(-1,Y)-.35,C=l(-1,Y,Se,2.1);h(C,8,3.1,.18,Math.PI*.75,n(le,{roughness:.6}),!1);for(let pe=0;pe<2;pe++)H[de].push([l(-1,Y,Se-.13,2.6-pe*.95),pe?4.2:6,.34,.06,Math.PI*.75])}),c(d,n("#39424d"),H.filter((le,de)=>["#f1efe6","#e9e2c8","#d9b23c","#d79a2b"].includes(I[de])).flat()),c(d,n("#efece0"),H.filter((le,de)=>["#2f55a5","#b33a30","#2c6a45"].includes(I[de])).flat())}{let H=[[-26.4*_i,-24.4*_i],[-10.5,-22.8],[.5,-25.2],[11.5,-24],[29*_i,-27*_i]],Y=14,le=(Se,C,pe,Xe=0)=>Ln(Dn(H[Se][0],H[Se+1][0],C),Dn(H[Se][1],H[Se+1][1],C)+Xe,pe),de=[];f(H.map(Se=>Ln(...Se)),Y,p,.2),f(H.map(Se=>Ln(Se[0],Se[1])),7,p,.14);for(let Se=0;Se<4;Se++){de.push([le(Se,0,Y),le(Se,1,Y),le(Se,1,Y+3.2,3.6),le(Se,0,Y+3.2,3.6)]);let C=le(Se,0,.75,.15),pe=le(Se,1,.75,.15),Xe=C.clone().lerp(pe,.5);h(Xe,C.distanceTo(pe),1.5,.2,-Math.atan2(pe.z-C.z,pe.x-C.x),n("#7d8a78"))}t(s(de,()=>[0,0,4,1.6]),u,!1,!1)}let Fe=(()=>{let I=r(256,64,(H,Y,le)=>{H.fillStyle="#c3c7c4",H.fillRect(0,0,Y,le);for(let de=0;de<Y;de+=8)H.fillStyle="rgba(255,255,255,.35)",H.fillRect(de,0,2,le),H.fillStyle="rgba(40,48,50,.28)",H.fillRect(de+4,0,2,le);for(let de=0;de<26;de++)H.fillStyle=`rgba(120,84,52,${o()*.16})`,H.fillRect(o()*Y,o()*le,6+o()*22,2+o()*5)});return I.wrapS=In,new Qt({map:I,side:Dt,roughness:.55,metalness:.35})})();for(let[I,H,Y,le]of[[1,21,45,27.4],[-1,24,48,21.6]]){let de=le+8.6,Se=Math.PI/2-I*Math.PI/4,C=(it,R,S)=>l(I,it,R,S),pe=(it,R,S,ue,we,Re)=>[C(it,S,we),C(R,ue,we),C(R,ue,Re),C(it,S,Re)],Xe=Y-H,et=(H+Y)/2;t(s([pe(H,Y,de,de,0,6.9)],()=>[0,0,Xe/3,2.3]),u,!1,!1),t(s([pe(H,H,le,de,0,7.4),pe(Y,Y,le,de,0,7.4)],()=>[0,0,2.9,2.4]),u,!1,!1),t(s([pe(H,Y-5,le,le,0,6),pe(H,Y,le,le,6,7.7)],it=>it?[0,0,Xe/3,.55]:[0,0,Xe/3-1.2,2]),u,!1,!1);let Ue=[],vt=4;for(let it=0;it<=vt;it++)for(let[R,S]of[[le,7.8],[de,7]])Ue.push([C(it===3&&R===le?Y-5:Dn(H,Y,it/vt),R,S/2),.16,S,.16]);c(new Wt(1,1,1,7),p,Ue),c(d,p,[[C(et,le,6),Xe,.16,.16,Se],[C(et,le,7.7),Xe,.18,.18,Se],[C(et,de,6.95),Xe,.18,.18,Se],[C(et,de,3.4),Xe,.13,.13,Se],[C(H,(le+de)/2,3.4),.13,.13,8.6,Se],[C(Y,(le+de)/2,3.4),.13,.13,8.6,Se]]),t(s([[C(H-.9,le-1.4,8.15),C(Y+.9,le-1.4,8.15),C(Y+.9,de+.9,6.95),C(H-.9,de+.9,6.95)]],()=>[0,0,3,1]),Fe,!0),c(d,n("#9aa09e"),[[C(et,le-1.4,8.05),Xe+1.8,.3,.12,Se]]),h(C(et,de-1.5,1.65),Xe-2,.22,1.15,Se,n("#8c7458")),c(d,p,[-.4,-.13,.13,.4].map(it=>[C(et+it*(Xe-2),de-1.5,.8),.2,1.6,.9,Se])),h(C(et,(le+de)/2,.06),Xe,.12,8.6,Se,n("#aaa79d"),!1);let ht=t(new Wt(.75,.75,1.7,14),n("#e4631f",{roughness:.45}),!0);ht.position.copy(C(H+2,de-1.4,2.65)),t(new Wt(.8,.8,.25,14),n("#f2f2ee"),!1).position.copy(ht.position).setY(3.6);for(let it=0;it<6;it++){let R=t(new Wt(.09,.12,2.6,6),n(["#b9bec2","#2c3f86","#8f2a2a"][it%3],{metalness:.5,roughness:.35}),!1);R.position.copy(C(H+1+it*.5,le+.35,1.3)),R.rotation.z=.12*I}}{let de=Me=>(Me&&g.push(Me),Me),Se=(Me,Qe,O,Ae,ze,st,mt)=>de(h(Ln(Me,Qe,O),Ae,ze,st,0,mt)),C=(Me,Qe,O)=>Ln(-1+Me,-36+Qe,O),pe=D("#f1f1ec",{roughness:.6}),Xe=n("#4f6fae",{roughness:.8}),et=n("#8a7660"),Ue=(()=>{let Me=r(256,256,(Qe,O,Ae)=>{Qe.fillStyle="#2c3a72",Qe.fillRect(0,0,O,Ae);for(let ze=0;ze<Ae;ze+=16)Qe.fillStyle="rgba(0,0,12,.4)",Qe.fillRect(0,ze,O,2.6),Qe.fillStyle="rgba(255,255,255,.06)",Qe.fillRect(0,ze+3,O,3)});return new Qt({map:Me,roughness:.75,side:Dt})})();Se(-1,-36,.5,20,1,11,n("#8b8a86")),Se(-1,-36,4.4,19,7.4,6.4,Xe),Se(-1,-36,8.2,19.5,.4,10.7,n("#1c2446"));let vt=(Me,Qe,O,Ae,ze,st)=>{let mt=(xt,Ut,lt)=>{let kt=t(xt,n(Ut),!0);kt.position.copy(C(Me,Qe,lt)),de(kt)};mt(new Wt(.62,.78,1.9,12),Ae,O),mt(new _n(.52,14,10),ze,O+1.45),mt(new _n(.56,14,8,0,6.3,0,1.45),st,O+1.55)};for(let Me of[1,-1]){let Qe=(O,Ae,ze)=>C(Me*O,Me*Ae,ze);for(let O of[-1,1])Se(-1+O*7.2,-36+Me*5.2-Me*1,4.4,4.6,7.4,2,Xe);Se(-1,-36+Me*5.2-Me*1,1.95,10,2.5,2,Xe),Se(-1,-36+Me*5.2-Me*1,7.5,10,1.2,2,Xe),Se(-1,-36+Me*5.2-Me*1.85,5,9.8,3.8,.1,new Kt({color:"#c99a5a"}));{let O=["#d8412f","#f0c43a","#3a6fc0","#e8e4d6","#4d9a4f","#e07b2c"],Ae=O.map(()=>[]);for(let ze of[4.4,5.9]){Se(-1,-36+Me*5.2-Me*1.6,ze-.1,9.6,.12,.5,n("#7a5a38"));for(let st=-4.5;st<=4.5;st+=.62)Ae[Math.floor(o()*6)].push([Qe(st,5.2-1.55,ze+.42),.46,.7+o()*.25,.3])}Ae.forEach((ze,st)=>de(c(d,new Kt({color:new Bt(O[st]).multiplyScalar(.75)}),ze)))}Se(-1,-36+Me*5.2+Me*.5,3.25,11,.25,2,n("#d9d4c4")),de(t(s([[Qe(-5,5.2+.1,6.95),Qe(5,5.2+.1,6.95),Qe(5,5.2+3.6,7.7),Qe(-5,5.2+3.6,7.7)]]),D("#5b7cbc"),!0)),Se(-1,-36+Me*5.2+Me*.15,5,.001,.001,.001,pe);for(let O of[-1,1])Se(-1+O*5.1,-36+Me*5.2+Me*.05,5,.3,4,.2,pe);Se(-1,-36+Me*5.2+Me*.05,7,10.4,.3,.2,pe),vt(Me*2.2,Me*(5.2-.9),4.2,Me>0?"#3c6e47":"#e9e6dc","#c08a66",Me>0?"#3c6e47":"#b3262c")}{let Me=(O,Ae,ze)=>C(-O,-Ae,ze),Qe=r(256,256,(O,Ae,ze)=>{O.fillStyle="#f3f0e4",O.fillRect(0,0,Ae,ze),O.fillStyle="#2c3a72",O.fillRect(20,16,Ae-40,30),O.fillStyle="#55585c";for(let st=0;st<7;st++)O.fillRect(24,66+st*26,90+o()*46,9),O.fillRect(200,66+st*26,34,9)});de(t(s([[Me(-8.9,5.2+.1,2.8),Me(-5.9,5.2+.1,2.8),Me(-5.9,5.2+.1,6.4),Me(-8.9,5.2+.1,6.4)]]),new Qt({map:Qe}),!1))}let ht=8.3,it=19,R=17.4,S=[[C(-9.6,5.2,ht),C(9.6,5.2,ht),C(9.6,5.2,it),C(-9.6,5.2,it)],[C(9.6,-5.2,ht),C(-9.6,-5.2,ht),C(-9.6,-5.2,R),C(9.6,-5.2,R)],...[-1,1].map(Me=>[C(Me*9.6,-5.2,ht),C(Me*9.6,5.2,ht),C(Me*9.6,5.2,it),C(Me*9.6,-5.2,R)])];de(t(s(S,Me=>Me<2?[0,0,1.4,1]:[0,0,.8,1]),Ue,!0));let ue=(Me,Qe,O)=>C(Me,Qe,O+(Qe+5.2)/(2*5.2)*(it-R)+R),we=9.6+.9,Re=5.2+1.4,Je=-5.2-3.4;de(t(s([[ue(-we,Re,.95),ue(we,Re,.95),ue(we,Je,.95),ue(-we,Je,.95)]]),D("#4a4d50"),!0)),de(t(s([[ue(-we,Re,-.35),ue(we,Re,-.35),ue(we,Re,.95),ue(-we,Re,.95)],[ue(-we,Je,-.1),ue(we,Je,-.1),ue(we,Je,.95),ue(-we,Je,.95)],...[-1,1].map(Me=>[ue(Me*we,Je,-.1),ue(Me*we,Re,-.35),ue(Me*we,Re,.95),ue(Me*we,Je,.95)]),[ue(-we,Re,-.1),ue(we,Re,-.1),ue(we,Je,-.1),ue(-we,Je,-.1)]]),pe,!0));{let Me=r(1024,200,(Qe,O,Ae)=>{Qe.fillStyle="#f6f4ec",Qe.fillRect(0,0,O,Ae),Qe.strokeStyle="#b3262c",Qe.lineWidth=10,Qe.strokeRect(14,14,O-28,Ae-28),Qe.textAlign="center",Qe.textBaseline="middle",Qe.fillStyle="#1f2f78",Qe.font="bold 104px Arial,sans-serif",Qe.fillText("1995 DISTRICT 3 CHAMPS",O/2,Ae/2+5,O-92)});Me.anisotropy=16,Se(-1,-36+5.2+.3,10.75,14.6,2.95,.2,pe),de(t(s([[C(-7.2,5.2+.42,9.35),C(7.2,5.2+.42,9.35),C(7.2,5.2+.42,12.15),C(-7.2,5.2+.42,12.15)]],()=>[1,0,0,1]),new Kt({map:Me,side:Dt,color:"#e4e4e0"}),!1))}for(let Me of[-1,1])Se(-1+Me*3.75,-36+5.2+.1,15.4,6.6,4.2,.2,n("#141a26")),de(t(s([[C(Me*3.75-3.3,5.2+.2,17.5),C(Me*3.75+3.3,5.2+.2,17.5),C(Me*3.75+3.3,5.2+3,18.3),C(Me*3.75-3.3,5.2+3,18.3)]]),D("#24305f"),!0)),Se(-1+Me*7.15,-36+5.2+.2,15.4,.25,4.5,.3,pe),Se(-1+Me*9.45,-36+5.2+.1,13.6,.3,10.4,.3,pe),Se(-1+Me*3.75,-36+5.2+.22,13.2,6.8,.25,.5,pe);Se(-1,-36+5.2+.22,15.4,.55,4.8,.35,pe);for(let[Me,Qe,O]of[[-4.9,"#d9d3c2","#c98f6b"],[2.7,"#a83232","#8d5a3c"]])vt(Me,5.2+.3,14.3,Qe,O,"#24335f"),Se(-1+Me+.95,-36+5.2+.55,13.9,.1,1.1,.1,n("#1c1f24")),Se(-1+Me+.95,-36+5.2+.55,14.5,.3,.34,.3,n("#1c1f24"));let Ye=-9.6-2.7,Ce=[],Be=(Me,Qe,O,Ae,ze,st)=>Ce.push([C(Me,Qe,O),Ae,ze,st,0]);Be(Ye,2.2,8.4,5.2,.35,6.2);for(let Me of[Ye-2.4,Ye+2.4])for(let Qe of[5,-.7])Be(Me,Qe,4.2,.4,8.4,.4);for(let[Me,Qe,O,Ae]of[[Ye,5.1,5.2,.25],[Ye-2.5,2.2,.25,6]]){Be(Me,Qe,11.7,O,.3,Ae),Be(Me,Qe,9.2,O,.2,Ae);for(let ze=0;ze<=8;ze++)Be(Me+(O>1?(ze/8-.5)*O:0),Qe+(Ae>1?(ze/8-.5)*Ae:0),10.2,.16,3,.16)}for(let Me=0;Me<11;Me++){let Qe=-1-Me*.98,O=8.4-(Me+1)*.7636;Be(Ye,Qe,O+.1,4.2,.2,1.1),Be(Ye-2.2,Qe,O+1.75,.16,3.4,.16),Be(Ye+2.2,Qe,O+1.75,.16,3.4,.16)}de(c(d,et,Ce))}let k=(I,H,Y,le,de="#a08c70")=>{let Se=[],C=[];for(let pe=0;pe<6;pe++){Se.push([I(0,pe*2.3,1.2+pe*1.2),Y,.25,1.3,H],[I(0,pe*2.3-1.15,.55+pe*1.2),Y,.2,.9,H]);for(let Xe of[-Y/2+.4,0,Y/2-.4]){let et=1.2+pe*1.2;C.push([I(Xe,pe*2.3,et/2),.22,et,.22,H])}for(let Xe=1.2-Y/2;Xe<Y/2;Xe+=2.1)o()<le&&a.push(I(Xe,pe*2.3,1.3+pe*1.2))}c(d,n(de,de[1]==="b"?{metalness:.4,roughness:.4}:{}),Se),c(d,n("#6f7678",{metalness:.3}),C)};for(let[I,H,Y]of[[-19,26,.62]])k((le,de,Se)=>{let[C,pe]=e(Zn+9+de,I);return Ln(C+le*Math.cos(I*xi),pe-le*Math.sin(I*xi),Se)},-I*xi,H,Y,"#b9bec2");for(let I=84;I<150;I+=6+o()*9)a.push(l(1,I,se(1,I)+3+o()*3));for(let I=80;I<175;I+=7+o()*10)a.push(l(-1,I,se(-1,I)+3+o()*2));for(let I of[-9,-7.6,-3,1.2,2.4,-31,-32.5])a.push(Ln(...e(Zn+4+o()*3,I)));for(let[I,H]of[[-4.2,-45.2],[.6,-44.8],[2.4,-48.6],[6.5,-50.4],[-1.5,-49.5]])a.push(Ln(I,H));{let[I,H]=e(Zn+15,4),Y=[];for(let le=0;le<16;le++){let de=le/16*6.283;Y.push([Ln(I+Math.cos(de)*9,H+Math.sin(de)*7,.5),2.6,1.8,2,o()*3])}c(new Ti(.6,0),n("#8b8984",{flatShading:!0}),Y),c(new us(1,1),n("#3c5a2e",{flatShading:!0}),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([le,de,Se])=>[Ln(I+le,H+de,Se*.6),Se,Se,Se]))}b(...e(Zn+7,1),32);{let I=n("#20272e",{roughness:.25,metalness:.4}),H=n("#17181a"),Y=[],le=[],de=(C,pe,Xe,et,Ue)=>[...re(C,pe),Xe,et,Ue],Se=(C,pe,Xe,et)=>[...e(Zn+20,C),pe,Xe,Math.PI-C*xi+et];for(let[C,pe,Xe,et,Ue]of[Se(-4.4,"#8f2f2c",0,.06),Se(-7.3,"#d9dad6",1,-.05),Se(-11.4,"#2f4f7d",0,.1),Se(-27.2,"#9aa3a3",1,-.08),Se(-30.2,"#5f4a34",2,.07),de(243,-196,"#7c2430",0,.86),de(243,-208,"#c8bfa6",1,.74),de(242,-232,"#2d5a47",2,.8),de(243,-243,"#3b4a66",0,.7),de(243,-268,"#b8bcc0",0,.83),de(118,-310,"#6d2f3a",1,-.7),de(131,-309,"#41618c",0,-.86),de(168,-310,"#d6d2c4",2,-.76),de(204,-311,"#7a6a50",0,-.82),de(216,-310,"#2c2f35",1,-.72)]){let vt=(Re,Je,Ye,Ce,Be,Me,Qe)=>h(Ln(C+Re*Math.cos(Ue)-Je*Math.sin(-Ue)*-1,pe+Re*Math.sin(-Ue)*-1*-1+Je*Math.cos(Ue),Ye),Ce,Be,Me,Ue,Qe),ht=n(Xe,{roughness:.35,metalness:.25}),[it,R,S,ue,we]=[[15.4,1.7,7.4,-.7,1.9],[15.8,1.9,10.4,-2.4,1.9],[15.6,2.9,12.4,-1.2,2.3]][et];vt(0,0,1+we/2,5.6,we,it,ht),vt(0,ue,1+we+R/2,5,R,S,I),vt(0,ue,1+we+R,4.9,.22,S-(et?.7:2.2),ht);for(let Re of[-1,1])for(let Je of[-it*.31,it*.31]){let Ye=Ln(C+Re*2.6*Math.cos(Ue)+Je*Math.sin(-Ue),pe+Re*2.6*Math.sin(Ue)+Je*Math.cos(Ue),1.05);Y.push([Ye,.5,2.1,2.1,Ue])}}c(d,H,Y)}let L=r(256,512,(I,H,Y)=>{I.clearRect(0,0,H,Y);let le=(de,Se,C,pe,Xe,et)=>{let Ue=de+Math.sin(C)*pe,vt=Se-Math.cos(C)*pe;I.strokeStyle=et>2?"#a7a096":"#8d867c",I.lineWidth=Math.max(1.6,Xe),I.lineCap="round",I.beginPath(),I.moveTo(de,Se),I.lineTo(Ue,vt),I.stroke(),et&&(le(Ue,vt,C*.5+(o()-.5)*.4,pe*.74,Xe*.66,et-1),o()<.85&&le(Dn(de,Ue,.7),Dn(Se,vt,.7),C+(o()<.5?-1:1)*(.8+o()*.5),pe*.42,Xe*.4,et>2?1:0))};le(H/2,Y,0,Y*.3,13,4)}),T=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],F=["#12221a","#1a3023","#24402c","#315538","#42684a"],z=new An(1,1).rotateX(-Math.PI/2),ee=(I,H)=>new Kt({map:I,alphaTest:.4,side:Dt,color:H}),me=[yh(r,o,T),yh(r,o,F,.5)],Le=[_h(r,o,0),_h(r,o,1),_h(r,o,2),xh(r,o,1),xh(r,o,0),L,xh(r,o,1)].map((I,H)=>({l:[],up:H<3?.6:.5,top:H===5?null:ee(me[H<3?0:1],"#d6dccd"),m:ee(I,H===5?"#cfccc4":H>2?"#d3dcd2":"#dadfcf")})),ce=(I,H,Y,le)=>[[0,0],[le,0],[-le,0],[0,le],[0,-le]].some(([de,Se])=>Vl(I,H+de,Y+Se)),De=(I,H,Y=1)=>q.some(le=>Math.hypot(I-le.x,H-le.y)<le.r*Y),ne=(I,H,Y)=>N.slice(0,-1).some((le,de)=>{let Se=N[de+1],C=vs(((I-le[0])*(Se[0]-le[0])+(H-le[1])*(Se[1]-le[1]))/((Se[0]-le[0])**2+(Se[1]-le[1])**2),0,1);return Math.hypot(I-Dn(le[0],Se[0],C),H-Dn(le[1],Se[1],C))<Y}),fe=(I,H)=>{let Y=Math.hypot(I,H),le=Math.atan2(I,H)/xi,de=m(1,I,H),Se=M(1,I,H),C=m(-1,I,H),pe=M(-1,I,H);return Y<47||Math.abs(le)<=45&&Y<Zn+(le>6?27:le<-30?13:15)||Se>-3&&de>-40&&de<Zn+12&&Se<(de<60?35:de<84?46:58)||pe>-3&&C>-34&&C<Zn+8&&pe<(C>40&&C<86?40:27)||ce(ie,I,H,8)||oe.some((Xe,et)=>et&&Math.hypot(I-Dn(Xe[0],oe[et-1][0],.5),H-Dn(Xe[1],oe[et-1][1],.5))<36)||ce(ve,I,H,4)||ce(Pe,I,H,3)||ne(I,H,17)?!0:Math.abs(I)<22&&H<-26&&H>-52},j=(I,H,Y,le)=>{let de=Y*[.76,.72,.7,.48,.45,.5,.54][le];Le[le].l.push([P(I,H,-.6),de,Y,de,o()*6])};for(let I=-480;I<470;I+=12)for(let H=-400;H<500;H+=12){let Y=I+o()*10,le=H+o()*10;if(Math.hypot(Y,le-60)>440||fe(Y,le))continue;let de=M(-1,Y,le),Se=m(-1,Y,le),C=de>86&&de<235&&Se>-40&&Se<215,pe=[[26,0],[-26,0],[0,26],[0,-26]].some(([Ue,vt])=>fe(Y+Ue,le+vt));if(De(Y,le,1.12)||o()>(pe?.98:C?.5:.6))continue;if(C&&o()<.3){j(Y,le,26+o()*22,5);continue}let Xe=Math.sin(Y*.021+1.3)+Math.cos(le*.026-.4),et=o()<vs(.58+Xe*.24,.22,.9);j(Y,le,(et?84:58)*(.76+o()*.42)*(C?.74:1),et?[3,4,6][Math.floor(o()*3)]:Math.floor(o()*3))}let Te=K_([[Ln(0,-106,47),Ln(0,66)],[Ln(0,-62,31),Ln(0,105)]],Zn);for(let I of Le){I.l.sort((Y,le)=>Y[0].lengthSq()-le[0].lengthSq());let H=Te(I.l);for(let[Y,le,de]of[[w,I.m,I.l],...I.top?[[z,I.top,I.l.map(([Se,C,pe,Xe,et])=>[Se.clone().setY(Se.y+pe*I.up),C*.96,1,Xe*.96,et])]]:[]]){let Se=c(Y,le,de);Se&&(Se.renderOrder=1,Se.frustumCulled=!1,v.push({m:Se,hide:Y===z?C=>C&&C.E.y>95?H(C):de.map(()=>!0):H,at:de.map(C=>C[0]),was:de.map((C,pe)=>{let Xe=new Yt;return Se.getMatrixAt(pe,Xe),Xe})}))}}{let I=r(4096,256,(Y,le,de)=>{Y.clearRect(0,0,le,de);for(let[Se,C,pe]of[[120,.94,.42],[190,.74,.16]]){for(let Xe=0;Xe<Se;Xe++){let et=o()<.55?o()<.5?3:6:Math.floor(o()*3),Ue=et>2?.23:.37,vt=de*C*(et>2?.82:.62)*(.82+o()*.38),ht=o()*le;Y.drawImage(Le[et].m.map.image,ht-vt*Ue,de-vt,vt*Ue*2,vt)}Y.globalCompositeOperation="source-atop",Y.fillStyle=`rgba(150,164,160,${pe})`,Y.fillRect(0,0,le,de),Y.globalCompositeOperation="source-over"}});I.wrapS=In,I.repeat.x=2;let H=new Nt(new Wt(470,470,82,72,1,!0),new Kt({map:I,side:Sn,transparent:!0,alphaTest:.3}));H.position.copy(Ln(0,60,36)),i.add(H)}{let I=["#22331b","#314624","#425b2f","#55703b","#6a8649"],H=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],Y=(pe,Xe,et)=>r(256,128,(Ue,vt,ht)=>{Ue.clearRect(0,0,vt,ht);for(let it=0;it<Xe;it++){let R=o()*2-1,S=vt/2+R*vt*.48,ue=ht*(.06+.8*Math.abs(R)**2.6+.1*Math.sin(R*9+1)*(1-R*R)+o()*et),we=Dn(ue,ht,o()),Re=.86-(we-ue)/(ht-ue)*.8+(o()-.5)*.45;Ue.fillStyle=pe[vs(Math.floor(Re*5),0,4)],Ue.fillRect(S,we,1.6+o()*3.4,1.4+o()*2.6)}}),le=r(256,256,(pe,Xe,et)=>{pe.clearRect(0,0,Xe,et);for(let Ue=0;Ue<90;Ue++){let vt=Xe*(.12+o()*.76),ht=et*(.55+o()*.4),it=(o()-.5)*26;pe.strokeStyle=["#5f7440","#76834a","#4c6032","#8a875a"][Math.floor(o()*4)],pe.lineWidth=1.4+o()*1.6,pe.beginPath(),pe.moveTo(vt,et),pe.quadraticCurveTo(vt+it*.2,et-ht*.6,vt+it,et-ht),pe.stroke(),Ue%9===0&&(pe.strokeStyle="#5d4029",pe.lineWidth=6,pe.lineCap="round",pe.beginPath(),pe.moveTo(vt+it,et-ht+4),pe.lineTo(vt+it*.94,et-ht+28),pe.stroke())}}),de=[],Se=[],C=[];for(let pe=-330;pe<330;pe+=6)for(let Xe=-230;Xe<330;Xe+=6){let et=pe+o()*6,Ue=Xe+o()*6;if(fe(et,Ue)||De(et,Ue,.95)||Math.hypot(et,Ue)<58)continue;let vt=[[13,0],[-13,0],[0,13],[0,-13]].some(([it,R])=>fe(et+it,Ue+R)),ht=o();if(!(ht>(vt?.62:.3)))if(ht>(vt?.4:.1)){let it=1.5+o()*1.1,R=5+o()*5;Se.push([P(et,Ue,-.15),R,it,R,o()*6])}else{let it=2.6+o()*2.8,R=it*(1.7+o()*.8);de.push([P(et,Ue,-.2),R,it,R,o()*6])}}for(let pe of q)for(let Xe=0;Xe<13;Xe++){let et=o()*6.283,Ue=.9+o()*.3,vt=Math.cos(et)*pe.r*Ue,ht=Math.sin(et)*pe.q*Ue*1.15,it=3.4+o()*2;C.push([P(pe.x+vt*Math.cos(-pe.t)-ht*Math.sin(-pe.t),pe.y+vt*Math.sin(-pe.t)+ht*Math.cos(-pe.t),-.2),it,it,it,o()*6])}for(let[pe,Xe,et,Ue]of[[de,I,2600,.1],[Se,H,1900,.3]]){c(w,ee(Y(Xe,et,Ue),"#d2d6c6"),pe);let vt=ee(yh(r,o,Xe,.34),"#d2d6c6");c(z,vt,pe.flatMap(([ht,it,R,S,ue])=>[[ht.clone().setY(ht.y+R*.34),it*1.04,1,S*1.04,ue],[ht.clone().setY(ht.y+R*.84),it*.66,1,S*.66,ue+1]]))}c(w,ee(le,"#cfccba"),C)}}function Ff({poly:i,disc:e,F3:t,arcAt:n,g:s,P:r,k:o,pol:a,dirt:l}){let c="#4c6c2a",h=(u,p)=>{s.save(),i(u),s.clip(),p(),s.restore()},f=[[11.5,-23.7],[.5,-24.9],[-10.5,-22.5]];i([...n(-1),t(1,200,25),t(1,1,28),...f,t(-1,1,25.4),t(-1,200,5.5)],c),e(0,46,50,l);for(let u of[-1,1]){let p=u>0?27.6:21,d=u>0?47:50;i([t(u,0,-1),t(u,60,-1),t(u,68.5,2.2),t(u,66.6,4.2),t(u,d,p),t(u,0,u>0?28:25.2)],l)}h([t(1,40,0),t(1,40,28),t(1,1,28),...f,t(-1,1,25.4),t(-1,40,25),t(-1,40,0),[0,40]],()=>{e(0,0,13,l),e(0,-13,19.5,l)}),h([[0,0],a(60,45),[0,84.85],a(60,-45)],()=>{i([[0,3.1*Math.SQRT2],[(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2],[0,84.85-3.1*Math.SQRT2],[-(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2]],"#4f702c")});for(let u of[-1,1])i([t(u,17,6.2),t(u,17,12.2),t(u,50,12.2),t(u,50,6.2)],"#4d6e2b");for(let u of[a(60,45),[0,84.85],a(60,-45)])h(Array.from({length:72},(p,d)=>[Math.cos(d*5*xi)*50,46+Math.sin(d*5*xi)*50]),()=>h([t(1,-4,3.3),t(1,130,3.3),[0,180],t(-1,130,3.3),t(-1,-4,3.3)],()=>e(...u,11,l)));e(0,0,13,l),e(0,46,6.2,l)}var Jt=Math.PI/180,Lt=(i,e,t=0)=>new Q(i,t,-e),an=(i,e)=>[Math.sin(e*Jt)*i,Math.cos(e*Jt)*i],Of=i=>()=>(i=i*16807%2147483647)/2147483647,pn=(i,e,t)=>i+(e-i)*t,Bs=i=>i*i*(3-2*i),vn=(i,e,t)=>Math.max(e,Math.min(t,i));function ti(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new _r(n);return s.colorSpace=Vn,s.anisotropy=8,s}function Q_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:f,bricks:u,steel:p,glow:d,clock:M,mix:m}){let g=N=>{let q=0;for(;q<l.length-2&&N>l[q+1].d;)q++;return q},v=N=>!c.seats[g(N)],w=N=>h(N)+(v(N)?12:f(N,c.berm)?50:56),b=new Yt,D=new Hn,A=new Q(0,1,0),_=(N,q,ge)=>{let se=new jn(N,q,ge.length);return ge.forEach(([Fe,k,L,T,F=0],z)=>se.setMatrixAt(z,b.compose(Fe,D.setFromAxisAngle(A,F),new Q(k,L,T)))),se.castShadow=!1,i.add(se),se},E=(N,q,ge,se)=>{let Fe=Math.max(1,Math.round((q-N)*Jt*240/ge));for(let k=0;k<=Fe;k++)se(m(N,q,k/Fe),k)},W=(N,q,ge)=>n(new Ps(new ji(N),Math.max(12,N.length*3),q,6),ge,!1,!1),P=(N,q=.22)=>s(N,{emissive:N,emissiveIntensity:q}),re=(N,q,ge,se,Fe,k=30)=>{let L=Math.max(3,Math.round(ge/9)),T=Math.max(2,Math.round(se/11)),F=(fe,j,Te,I)=>{for(let H=0;H<L;H++)for(let Y=0;Y<T;Y++){let le=(H+.3)*j/L,de=(Y+.28)*Te/T,Se=j/L*.4,C=Te/T*.5;I(le,de,Se,C,(H*7+Y*13+Math.round(ge))%5<3)}},z=o(512,256,(fe,j,Te)=>{u(fe,j,Te,Fe,7),F(fe,j,Te,(I,H,Y,le,de)=>{fe.fillStyle="#d8cdb8",fe.fillRect(I-3,H-3,Y+6,le+6),fe.fillStyle=de?"#ffd99a":"#1c2430",fe.fillRect(I,H,Y,le)}),fe.fillStyle="rgba(0,0,0,.35)",fe.fillRect(0,0,j,6)}),ee=o(512,256,(fe,j,Te)=>{fe.fillStyle="#150c08",fe.fillRect(0,0,j,Te),F(fe,j,Te,(I,H,Y,le,de)=>{de&&(fe.fillStyle="#ffcf86",fe.fillRect(I,H,Y,le))})}),me=new Qt({map:z,roughness:.9,emissive:"#fff",emissiveMap:ee,emissiveIntensity:.75}),Le=s("#2b2320"),ce=new Nt(new ln(ge,se,k),[me,me,Le,Le,me,me]),[De,ne]=t(q+k/2,N);return ce.position.copy(e(De,ne,se/2-.5)),ce.rotation.y=-N*Jt,i.add(ce),ce},ie=(N,q,ge,se,Fe=-.2)=>{let k=[];for(let T=N;T<q;T+=3){let F=Math.min(q,T+3),z=(ee,me)=>e(...t(ee===null?h(Math.max(-45,Math.min(45,me)))+12:ee,me),Fe);k.push([z(ge,T),z(ge,F),z(se,F),z(se,T)])}let L=o(256,256,(T,F)=>{T.fillStyle="#16344f",T.fillRect(0,0,F,F);for(let z=0;z<420;z++)T.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][z%3],T.fillRect(a()*F,a()*F,8+a()*34,1.5)});L.wrapS=L.wrapT=In,n(r(k,T=>[T,0,T+1,6]),new Qt({map:L,emissive:"#fff",emissiveMap:L,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Dt}),!1,!1)},oe=(N,q,ge,se,Fe,k,L)=>{let T=new dn,F=[],z=[],ee=360,me=new Bt(ge),Le=new Bt("#c9d3ea"),ce=null;for(let ne=0;ne<=ee;ne++){let fe=m(se,Fe,ne/ee),j=ne/ee*15,Te=q*(.45+.3*Math.sin(j*1.7+1)*Math.sin(j*.9)+k*(.24*Math.abs(Math.sin(j*4.3))+.13*Math.abs(Math.sin(j*9.1+2))+.1*a())),I=[fe,Math.max(4,Te)];if(ce){let H=e(...t(N,ce[0]),-5),Y=e(...t(N,fe),-5),le=e(...t(N,ce[0]),ce[1]),de=e(...t(N,fe),I[1]),Se=q*.52,C=L?[Math.max(-4,Math.min(ce[1],Se+a()*q*.1)),Math.max(-4,Math.min(I[1],Se+a()*q*.1))]:[ce[1],I[1]],pe=e(...t(N,ce[0]),C[0]),Xe=e(...t(N,fe),C[1]);for(let[et,Ue]of[[[H,Y,Xe,H,Xe,pe],me],[[pe,Xe,de,pe,de,le],Le]])for(let vt of et)F.push(vt.x,vt.y,vt.z),z.push(Ue.r,Ue.g,Ue.b)}ce=I}T.setAttribute("position",new Vt(F,3)),T.setAttribute("color",new Vt(z,3));let De=new Nt(T,new Kt({vertexColors:!0,side:Dt,fog:!1}));De.renderOrder=-1,i.add(De)},ve=(N,q,ge)=>{let se=[],Fe=[];if(E(N,q,ge==="palm"?11:ge==="pine"?7:11,(L,T)=>{let F=w(L)+3+a()*9,z=L+(a()-.5)*1.2,[ee,me]=t(F,z),Le=(v(L),0),ce=!v(L),De=ge==="palm"?(ce?52:30)+a()*9:ge==="pine"?(ce?46:26)+a()*10:(ce?42:20)+a()*5;if(ge==="pine"){se.push([e(ee,me,De*.1),.8,De*.2,.8]);for(let[ne,fe,j]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])Fe.push([e(ee,me,De*ne),De*fe,De*j,De*fe,a()*6])}else if(ge==="palm"){se.push([e(ee,me,De/2),.7,De,.7]);for(let ne=0;ne<9;ne++)Fe.push([e(ee,me,De),1,1,1,ne*.7+a()*.3])}else{se.push([e(ee,me,De*.3),.9,De*.6,.9]);for(let ne=0;ne<9;ne++)Fe.push([e(ee+(a()-.5)*13,me+(a()-.5)*9,De*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),_(new Wt(.8,1,1,6),s(ge==="palm"?"#7a6248":"#4b3626"),se),ge==="pine")_(new Cs(1,1,8),P("#1f4a2a",.28),Fe);else if(ge==="palm"){let L=[];for(let T=0;T<5;T++){let F=T/5,z=(T+1)/5,ee=(me,Le)=>new Q(me*9.5,1.6*Math.sin(me*2.6)-me*me*5,Le*1.25*Math.sin(Math.PI*Math.min(.97,me+.08)));L.push([ee(F,-1),ee(z,-1),ee(z,1),ee(F,1)])}_(r(L),s("#3d7a35",{side:Dt,emissive:"#3d7a35",emissiveIntensity:.3}),Fe)}else _(new us(1,1),P("#e9a3bd",.3),Fe)},Ne=(N,q)=>{let ge=P(q,.35),se=420,Fe=(me,Le)=>{let[ce,De]=t(se,N),ne=N*Jt;return e(ce+me*Math.cos(ne),De-me*Math.sin(ne),Le)},k=150;for(let me of[-60,60])n(new ln(7,92,7),ge,!1,!1).position.copy(Fe(me,46));let L=me=>{let Le=Math.abs(me);return Le<=60?30+60*(Le/60)**2:90-62*((Le-60)/90)},T=[];for(let me=-k;me<=k;me+=10)T.push(Fe(me,L(me)));W(T,1.5,ge);let F=n(new ln(k*2,4,9),ge,!1,!1);F.position.copy(Fe(0,26)),F.rotation.y=-N*Jt;let z=[],ee=[];for(let me=-k+8;me<k;me+=8){let Le=L(me)-26;Le>2&&z.push([Fe(me,26+Le/2),.5,Le,.5]),ee.push([Fe(me,L(me)+1),1,1,1])}_(new ln(1,1,1),ge,z),_(new _n(1,6,5),new Kt({color:"#ffe2a8",fog:!1}),ee)},Oe=[],Pe={hills:N=>oe(1250,N*1.5,"#33304a",-178,178,.25),mountains:(N,q="#3a3f63",ge=1)=>{oe(1500,N*1.7,q,-178,178,1,ge),oe(1300,N*.62,"#2b2d49",-178,178,.5)},brick:(N,q,ge,se,Fe)=>re(N,Math.max(q,h(Math.max(-45,Math.min(45,N)))+(v(N)?14:58)),ge,se,Fe),flats:(N,q)=>{let ge=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],se=0;E(N,q,40,Fe=>{let k=48+a()*10,L=h(Fe)+62;re(Fe,L,36,k,ge[se++%5],26);let T=[];for(let F=0;F<4;F++){let z=(ee,me,Le)=>{let[ce,De]=t(L+6+me*4,Fe),ne=Fe*Jt;return e(ce+ee*Math.cos(ne),De-ee*Math.sin(ne),k-.5+Le)};T.push([z(-14,F,F*2.2),z(14,F,F*2.2),z(14,F+1,F*2.2),z(-14,F+1,F*2.2)],[z(-14,F+1,F*2.2),z(14,F+1,F*2.2),z(14,F+1,F*2.2+2.2),z(-14,F+1,F*2.2+2.2)])}n(r(T),s(c.colors.seat,{side:Dt}),!1,!1)})},palms:(N,q)=>ve(N,q,"palm"),pines:(N,q)=>ve(N,q,"pine"),blossoms:(N,q)=>ve(N,q,"blossom"),rocks:N=>{let q=[];for(let se=0;se<46;se++){let Fe=a(),k=N+(a()-.5)*13,L=w(k)-(v(k)?6:0)+a()*16,T=(v(k)?3:34)+(1-Math.abs(k-N)/6.5)*17*Fe,F=4+a()*5;q.push([e(...t(L,k),T),F,F*.8,F,a()*6])}_(new Ti(1,0),s("#7d6a58",{flatShading:!0}),q),n(new Cs(23,v(N)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(e(...t(w(N)+15,N),v(N)?9:24)),Pe.jet(N,3,v(N)?24:58,0,w(N)-(v(N)?4:2))},jet:(N,q,ge,se,Fe)=>{for(let k=0;k<q;k++){let L=N+(q>1?(k/(q-1)-.5)*(se||3.4):0);Oe.push([e(...t(Fe??w(L)+4,L),0),ge])}},fountain:(N,q)=>{let ge=[];for(let k=N;k<q;k+=2){let L=Math.min(q,k+2),T=3;ge.push([e(...t(h(k)+3,k),T),e(...t(h(L)+3,L),T),e(...t(h(L)+34,L),T+2),e(...t(h(k)+34,k),T+2)])}n(r(ge),new Qt({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Dt,roughness:.2}),!1,!1);let se=(q-N)*Jt*200,Fe=Math.max(3,Math.round(se/9));for(let k=0;k<Fe;k++){let L=m(N+1,q-1,k/(Fe-1));Oe.push([e(...t(h(L)+14,L),3),17+9*Math.sin(k*1.4)**2])}},water:(N,q)=>ie(N,q,null,900),pool:N=>{let q=h(N),ge=ke(N)+.3,se=(L,T,F=ge)=>e(...t(q+T,N+L),F),Fe=[[se(-4.4,1.5),se(4.4,1.5),se(4.4,30),se(-4.4,30)]];n(r(Fe),s("#c9b79a",{side:Dt}),!1),n(r([[se(-3,5,ge+.3),se(3,5,ge+.3),se(3,17,ge+.3),se(-3,17,ge+.3)]]),new Kt({color:"#39c3ee",side:Dt}),!1,!1),n(r([[se(-4.4,30,0),se(4.4,30,0),se(4.4,30,16),se(-4.4,30,16)]]),s("#8d6a4c",{side:Dt}),!1);let k=[];for(let L=0;L<7;L++)k.push([se(-4+L*1.3,22,ge+4),2.6,1.3,2.6]);_(new Cs(1,1,10),P("#e8ddc4",.3),k)},stacks:N=>{for(let Fe of[-3,3]){let k=w(N)+16,[L,T]=t(k,N+Fe);n(new Wt(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(e(L,T,31));for(let z of[50,62])n(new Wt(4,3.1,4,16),P("#c8423a",.3),!1).position.copy(e(L,T,z))}let[q,ge]=t(w(N)+16,N),se=n(new ln(44,13,12),P("#d9d3c4",.25),!0);se.position.copy(e(q,ge,7.5)),se.rotation.y=-N*Jt},truss:()=>{let N=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),q=(k,L,T)=>{let F=[];for(let z=0;z<=24;z++){let ee=z/24*2-1;F.push(e(ee*250,k-60*ee*ee,46+L*(1-ee*ee)))}return W(F,T,N),F},ge=[];for(let k=0;k<4;k++)ge.push([q(272+k*22,34+k*9,1.3),q(272+k*22,26+k*9,.8)]);let se=[];for(let[k,L]of ge)for(let T=1;T<24;T++){let F=k[T],z=L[T+(T%2?0:-1)],ee=F.distanceTo(z),me=new Nt(new Wt(.5,.5,ee,5),N);me.position.copy(F).add(z).multiplyScalar(.5),me.quaternion.setFromUnitVectors(A,F.clone().sub(z).normalize()),i.add(me)}let Fe=[];for(let k=0;k<3;k++)for(let L=0;L<24;L++)Fe.push([ge[k][0][L],ge[k][0][L+1],ge[k+1][0][L+1],ge[k+1][0][L]]);n(r(Fe),s("#3a4658",{side:Dt,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let k of[-1,1])n(new ln(16,58,60),s("#4b5566"),!1,!1).position.copy(e(k*252,240,28))},fan:()=>{let N=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),q=330,ge=170,se=[];for(let k=0;k<=30;k++){let L=Math.PI*k/30;se.push(e(Math.cos(L)*ge*1.25,q,34+Math.sin(L)*ge*.72))}W(se,3,N);let Fe=[];for(let k=0;k<30;k++)Fe.push([e(0,q+1,34),se[k],se[k+1],e(0,q+1,34)]);n(r(Fe),new Kt({color:"#2b3f5c",side:Dt,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let k=0;k<=30;k+=2.5){let L=se[Math.round(k)];W([e(0,q-1,34),e(0,q-1,34).lerp(L,.5),L],1.1,N)}for(let k of[.4,.7])W(se.map(L=>e(0,q-1,34).lerp(L,k)),.8,N)},dome:()=>{let N=new Nt(new _n(330,36,14,0,6.284,0,1.5),new Kt({color:"#8e97a6",side:Sn,fog:!1}));N.scale.y=.58,N.position.copy(e(0,100,0)),i.add(N);let q=new Nt(new _n(327,36,14,0,6.284,0,1.5),new Kt({color:"#5c6675",wireframe:!0,fog:!1}));q.scale.y=.58,q.position.copy(N.position),i.add(q);let ge=new Nt(new Wt(322,322,72,48,1,!0),new Kt({color:"#39424f",side:Sn,fog:!1}));ge.position.copy(e(0,100,20)),i.add(ge);for(let[se,Fe]of[[205,118],[150,138]]){let k=[];for(let L=0;L<=48;L++)k.push(e(Math.cos(L/24*Math.PI)*se,100+Math.sin(L/24*Math.PI)*se,Fe));W(k,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let N=o(256,128,(se,Fe,k)=>{se.clearRect(0,0,Fe,k),se.fillStyle="#f4f6fa",se.fillRect(0,0,Fe,26),se.beginPath(),se.moveTo(0,26),se.lineTo(0,120),se.quadraticCurveTo(Fe*.06,60,Fe*.25,52),se.quadraticCurveTo(Fe*.45,46,Fe*.5,70),se.quadraticCurveTo(Fe*.55,46,Fe*.75,52),se.quadraticCurveTo(Fe*.94,60,Fe,120),se.lineTo(Fe,26),se.fill(),se.globalCompositeOperation="destination-out";for(let L=0;L<8;L++)se.fillRect(10+L*31,31,17,13);se.globalCompositeOperation="source-over"});N.wrapS=In;let q=[],ge=[];for(let se=-45;se<45;se+=3){let Fe=(L,T)=>e(...t(h(L)+49,L),T),k=(c.hiTop||34)+21;q.push([Fe(se,k-12),Fe(se+3,k-12),Fe(se+3,k),Fe(se,k)]),ge.push([Fe(se,k/2),.6,k,.6])}n(r(q,se=>[se*.5,0,se*.5+.5,1]),new Qt({map:N,transparent:!0,alphaTest:.4,side:Dt,emissive:"#fff",emissiveMap:N,emissiveIntensity:.38}),!1,!1),_(new ln(1,1,1),s("#d9dfe8"),ge)},zigzag:(N,q)=>{let ge=[],se=Math.round((q-N)/2.6),Fe=[];for(let k=0;k<se;k++){let L=m(N,q,k/se),T=m(N,q,(k+1)/se),F=ee=>40+(ee%2?6:0),z=(ee,me,Le)=>e(...t(h(ee)+me,ee),F(Le)+(me-22)*.1);ge.push([z(L,22,k),z(T,22,k+1),z(T,52,k+1),z(L,52,k)]),k%2===0&&Fe.push([e(...t(h(L)+47,L),21),.7,42,.7])}n(r(ge),s("#e6e9ee",{side:Dt,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),_(new Wt(1,1,1,6),s("#c9d0da"),Fe)},span:Ne,arch:N=>{let[q,ge]=t(640,N),se=[];for(let Fe=0;Fe<=40;Fe++){let k=Fe/40*2-1,L=150*(1-(Math.cosh(k*2.1)-1)/(Math.cosh(2.1)-1));se.push(e(q+k*78,ge,L))}n(new Ps(new ji(se),90,4.2,3),new Qt({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:N=>{let[q,ge]=t(620,N),se=P("#b9c0ca",.35),Fe=(k,L,T,F,z=se)=>{n(new Wt(k,L,T,18),z,!1,!1).position.copy(e(q,ge,F))};Fe(2.6,7,116,58),Fe(11,7,7,117),Fe(11,11,4,122,new Kt({color:"#ff6a5a",fog:!1})),Fe(6,10,5,127),Fe(1.8,2.6,24,141),Fe(.4,1.2,28,166)},pins:N=>{let q=c.board[1],ge=(c.board[2]||47)+12,se=N*Jt,Fe=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let k=0;k<7;k++){let L=(k-3)*8.4,[T,F]=t(q,N),z=e(T+L*Math.cos(se),F-L*Math.sin(se),ge+8);n(new Wt(.3,.3,8,6),p,!1,!1).position.copy(z).setY(ge+4);let me=new hs;for(let ce=0;ce<16;ce++){let De=ce/16*6.283,ne=ce%2?1.5:3.7;me[ce?"lineTo":"moveTo"](Math.cos(De)*ne,Math.sin(De)*ne)}let Le=n(new fo(me),new Kt({color:Fe[k],side:Dt,fog:!1}),!1,!1);Le.position.copy(z),Le.rotation.y=-se}}};Object.assign(Pe,{flag:N=>{let[q,ge]=t(h(N)+74,N);n(new Wt(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(e(q,ge,34));let Fe=o(190,100,(F,z,ee)=>{for(let me=0;me<13;me++)F.fillStyle=me%2?"#f2f2f0":"#b0273a",F.fillRect(0,me*ee/13,z,ee/13+1);F.fillStyle="#1f2f63",F.fillRect(0,0,z*.4,ee*7/13),F.fillStyle="#fff";for(let me=0;me<9;me++)for(let Le=me%2;Le<11;Le+=2)F.fillRect(4+Le*6.4,3.5+me*5.4,2.6,2.6)}),k=new An(19,10,14,1),L=k.attributes.position;for(let F=0;F<L.count;F++)L.setZ(F,Math.sin((L.getX(F)+9.5)*.6)*.7);k.computeVertexNormals(),n(k,new Qt({map:Fe,side:Dt,emissive:"#fff",emissiveMap:Fe,emissiveIntensity:.28}),!1,!1).position.copy(e(q+9.8,ge,62))},pens:(N,q)=>{let ge=(c.seats[g((N+q)/2)]?.[0]||11)-.6,se=(z,ee,me)=>e(...t(h(z)+1.2+(ge-1.2)*ee,z),me),Fe=(z,ee,me)=>{let Le=[];for(let ce=N;ce<q-.01;ce+=1.5){let De=Math.min(q,ce+1.5);Le.push([se(ce,z,me),se(De,z,me),se(De,ee,me),se(ce,ee,me)])}return Le};n(r(Fe(0,1,.1)),s("#7d5236",{side:Dt}),!1),n(r(Fe(.3,.72,.18)),s("#356b26",{side:Dt}),!1);let k=(N+q)/2,L=n(r([[se(k,0,0),se(k,1,0),se(k,1,5),se(k,0,2.6)]]),s("#1f5a40",{side:Dt}),!1),T=[];for(let z of[-1,1])for(let ee=0;ee<6;ee++)T.push([se(k+z*(3+ee*.8),.86,.9),1.1,1.8,1]);_(new Wt(.42,.5,1,8),s("#e4e8ee"),T);let F=T.map(([z])=>[z.clone().setY(2.1),1,1,1]);_(new _n(.36,8,6),s("#c98f68"),F);for(let z of[-1,1]){let ee=n(new _n(3,16,6,0,7,0,1.2),s("#96633f"),!1);ee.scale.set(1,.12,.8),ee.position.copy(se(k+z*5.4,.5,0))}},ladder:()=>{let N=l[0],q=l[1],ge=.085,[se,Fe]=t(N.r,N.d),[k,L]=t(q.r,q.d),T=Math.hypot(k-se,L-Fe),F=(k-se)/T,z=(L-Fe)/T,ee=z,me=-F,Le=ee*-se+me*-Fe>0?1:-1,ce=(Te,I)=>e(se+F*(T*ge+Te)+ee*Le*.35,Fe+z*(T*ge+Te)+me*Le*.35,I),De=N.h1,ne=[];for(let Te of[-.7,.7])ne.push([ce(Te,De*.66),.16,De*.68,.16]);_(new ln(1,1,1),s("#dfe8e2"),ne);let fe=Math.atan2(z,F),j=[];for(let Te=De*.34;Te<De;Te+=.95)j.push([ce(0,Te),1.4,.11,.11,fe]);_(new ln(1,1,1),s("#dfe8e2"),j)},backwall:(N,q)=>{let ge=[],se=[],Fe=[],k=T=>{let F=c.seats[g(T)];return[h(T)+F[1]+.4,F[3]]};for(let T=N;T<q-.01;T+=1.5){let F=Math.min(q,T+1.5),[z,ee]=k(T),[me,Le]=k(F-.01),ce=(De,ne,fe)=>e(...t(ne,De),fe);ge.push([ce(T,z,0),ce(F,me,0),ce(F,me,Le+6),ce(T,z,ee+6)]),se.push([ce(T,z-.5,ee+6.05),ce(F,me-.5,Le+6.05),ce(F,me+.7,Le+6.05),ce(T,z+.7,ee+6.05)]),Fe.push([ce(T,z-.15,ee+3),.35,6,.35,T*Jt])}n(r(ge),s("#35705a",{side:Dt,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(se),s("#5d9a80",{side:Dt}),!1),_(new ln(1,1,1),s("#2b5a48"),Fe);let L=(T,F,z,ee,me,Le=512)=>{let[ce,De]=k(T),ne=o(Le,Math.round(Le*z/F),me),fe=new Cn,j=new Nt(new ln(F+.8,z+.8,1),s("#1b3a2e")),Te=new Nt(new An(F,z),new Kt({map:ne,fog:!1}));Te.position.z=.56,fe.add(j,Te),fe.position.copy(e(...t(ce+3,T),De+6+ee+z/2)),fe.lookAt(e(0,0,30)),i.add(fe);for(let I of[-F*.36,F*.36]){let[H,Y]=t(ce+3.6,T),le=T*Jt;n(new Wt(.4,.5,De+6+ee,8),p,!1,!1).position.copy(e(H+I*Math.cos(le),Y-I*Math.sin(le),(De+6+ee)/2))}};L(-4.6,22,11,3.5,(T,F,z)=>{T.fillStyle="#071224",T.fillRect(0,0,F,z),T.textBaseline="middle",T.fillStyle="#f5a623",T.font=`400 ${z*.2}px 'Bebas Neue',Impact,sans-serif`,T.textAlign="center",T.fillText("LINE SCORE",F/2,z*.15),T.fillStyle="#fff",["GUEST","HOME"].forEach((ee,me)=>{let Le=z*(.46+me*.3);T.font=`400 ${z*.22}px 'Bebas Neue',Impact,sans-serif`,T.textAlign="left",T.fillText(ee,F*.06,Le),T.textAlign="center",["3 7 0","4 8 1"][me].split(" ").forEach((ce,De)=>{T.fillStyle=De?"#fff":"#f5a623",T.fillText(ce,F*(.62+De*.14),Le),T.fillStyle="#fff"})})}),L(20.5,17,7,1.2,(T,F,z)=>{T.fillStyle="#0d1f3c",T.fillRect(0,0,F,z),T.strokeStyle="#f5a623",T.lineWidth=9,T.strokeRect(9,9,F-18,z-18),T.textAlign="center",T.textBaseline="middle",T.font=`400 ${z*.58}px 'Bebas Neue',Impact,sans-serif`,T.fillStyle="#fff",T.fillText("CAGE NIGHT",F/2,z*.54)}),L(29.5,17,7,1.2,(T,F,z)=>{T.fillStyle="#f2efe2",T.fillRect(0,0,F,z),T.fillStyle="#b0273a",T.textAlign="center",T.textBaseline="middle",T.font=`400 ${z*.58}px 'Bebas Neue',Impact,sans-serif`,T.fillText("HIT IT HERE",F/2,z*.54)})},redseat:N=>{let q=c.seats[g(N)];if(!q)return;let ge=.62,se=n(new ln(1.7,1.9,1.5),new Kt({color:"#e0202c"}),!1,!1);se.position.copy(e(...t(h(N)+m(q[0],q[1],ge),N),m(q[2],q[3],ge)+1.1)),se.rotation.y=-N*Jt}});let ke=N=>{let q=g(N);return Math.max(l[q].h1,l[q+1].h0)};for(let[N,...q]of c.props)Pe[N]?.(...q);if(Oe.length){let N=new Kt({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:wi});N.onBeforeCompile=se=>{se.uniforms.clock=M,se.vertexShader=`uniform float clock;
`+se.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let q=new Wt(.35,1,1,8,6,!0);q.translate(0,.5,0),_(q,N,Oe.map(([se,Fe])=>[se,1.1,Fe,1.1]));let ge=Oe.map(([se,Fe])=>{let k=new Es(new os({map:d,color:"#9fd4ff",transparent:!0,opacity:.32,blending:wi,depthWrite:!1}));return k.scale.set(11,Fe*.9,1),k.position.copy(se),k.position.y+=Fe*.55,k});i.add(...ge)}}function j_({S:i,V:e,pol:t,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(ce=>ce[0]==="dome"))return h;let f=Of((a.seed||11)+77),u=a.city??.7,p=(a.props||[]).filter(ce=>ce[0]==="water"),d=(a.props||[]).filter(ce=>ce[0]==="brick"||ce[0]==="flats"),M=(a.props||[]).filter(ce=>ce[0]==="span"),m=(a.props||[]).filter(ce=>ce[0]==="arch"||ce[0]==="needle"),g=.32,v=Math.cos(g),w=Math.sin(g),b=132,D=88,A=24,_={clippingPlanes:[c]},E=[[o[0],-45],[o.at(-1),45]].map(([ce,De])=>t(ce.r*1.12,De)),W=(ce,De,[ne,fe])=>{let j=vn((ce*ne+De*fe)/(ne*ne+fe*fe),0,1);return Math.hypot(ce-ne*j,De-fe*j)},P=(ce,De,ne=0)=>{let fe=Math.hypot(ce,De),j=Math.atan2(ce,De)/Jt,Te=Math.abs(j),I=a.boston&&j>-37&&j<-9;return fe>1130||!I&&E.some(H=>W(ce,De,H)<150+ne)||Te<=50&&fe<l(vn(j,-45,45))+(I?34:80)+ne||I&&[[-128,158],[-62,232]].some(([H,Y])=>Math.hypot(ce-H,De-Y)<19)||p.some(([,H,Y])=>j>H-1&&j<Y+1&&fe<915)||d.some(([H,Y,le])=>H==="flats"?j>Y-4&&j<le+4&&fe<l(vn(j,-45,45))+116:Te<=60&&Math.abs(j-Y)<22&&fe<370)||m.some(H=>{let[Y,le]=t(H[0]==="arch"?640:620,H[1]);return Math.hypot(ce-Y,De-le)<(H[0]==="arch"?96:34)})?!1:!M.some(H=>Math.abs(j-H[1])<24&&Math.abs(fe-420)<34)},re=new Yt,ie=new Hn,oe=new Q(0,1,0),ve=new Bt,Ne=(ce,De)=>[ce*v-De*w,ce*w+De*v],Oe=(ce,De,ne,fe)=>{if(!ne.length)return;let j=new jn(ce,De,ne.length);ne.forEach(([Te,I,H,Y,le,de,Se,C],pe)=>{j.setMatrixAt(pe,re.compose(e(Te,I,H),ie.setFromAxisAngle(oe,Se),new Q(Y,le,de))),fe&&j.setColorAt(pe,ve.set(C))}),i.add(j),ne.close&&h.push(j)},Pe=[],ke=[],N=[],q=[],ge=[],se=9,Fe=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],k=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let ce=-se;ce<=se;ce++)for(let De=-13;De<=13;De++){let ne=f()<.05+.1*(1-u),fe=4,j=2,Te=(b-A)/fe,I=(D-A)/j;for(let H=0;H<fe;H++)for(let Y=0;Y<j;Y++){let[le,de]=Ne(ce*b+(H+.5)*Te-(b-A)/2,De*D+(Y+.5)*I-(D-A)/2),Se=Math.hypot(le,de);if(!P(le,de)){f();continue}if(ne||f()<.1*(1.4-u)){for(let vt=0;vt<3;vt++){let ht=5+f()*4;q.push([le+(f()-.5)*Te,de+(f()-.5)*I,ht*.95+2,ht,ht*1.05,ht,f()*6,["#24482b","#2c5530","#1d3d28"][vt]])}continue}let C=vn((Se-420)/560,0,1),pe=f()<.1+C*(.25+.6*u),Xe=pe?30+f()**1.8*(26+74*C*(.35+u)):15+f()*13,et=Te-1.5-f()*3,Ue=I-3-f()*5;(pe?ke:Pe).push([le,de,Xe/2-.5,et,Xe,Ue,g,(pe?k:Fe)[Math.floor(f()*(pe?5:7))]]),!pe&&f()<.62&&N.push([le,de,Xe-.5,et+1.4,5+f()*4,Ue+1.4,g,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(f()*4)]])}for(let[H,Y]of[[-b/2,-D/2],[0,-D/2],[-b/2,0],[b/4,-D/2],[-b/4,-D/2]]){let[le,de]=Ne(ce*b+H,De*D+Y);if(P(le,de,6)&&(ge.push(e(le,de,11)),f()<.75)){let Se=4.2+f()*3,[C,pe]=Ne(ce*b+H+9,De*D+Y+9);q.push([C,pe,Se+2.5,Se,Se*1.1,Se,0,"#28502e"])}}}let L=(ce,De,ne)=>r(256,256,(fe,j)=>{fe.fillStyle="#000",fe.fillRect(0,0,j,j);for(let Te=0;Te<De;Te++)for(let I=0;I<ce;I++)f()<ne&&(fe.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(f()**1.5*4)],fe.globalAlpha=.35+f()*.65,fe.fillRect((I+.28)*j/ce,(Te+.26)*j/De,j/ce*.44,j/De*.5));fe.globalAlpha=1}),T=(ce,De,ne,fe)=>new Qt({roughness:.9,emissive:"#fff",emissiveMap:L(ce,De,ne),emissiveIntensity:fe,..._}),F=new Qt({color:"#8b8794",roughness:1,..._}),z=new ln(1,1,1),ee=ce=>[ce,ce,F,F,ce,ce],me=([ce,De])=>{let ne=Math.atan2(ce,De)/Jt;return!!a.boston&&ne>-40&&ne<-6&&Math.hypot(ce,De)<l(ne)+96},Le=(ce,De,ne)=>{Oe(ce,De,ne.filter(j=>!me(j)),!0);let fe=ne.filter(me);fe.close=!0,Oe(ce,De,fe,!0)};Le(z,ee(T(4,3,.5,.8)),Pe),Le(z,ee(T(7,11,.34,.6)),ke);{let ce=new dn,De=[-.5,0,.5],ne=[.5,0,.5],fe=[.5,0,-.5],j=[-.5,0,-.5],Te=[-.5,1,0],I=[.5,1,0];ce.setAttribute("position",new Vt([De,ne,I,De,I,Te,fe,j,Te,fe,Te,I,ne,fe,I,j,De,Te].flat(),3)),ce.computeVertexNormals(),Le(ce,new Qt({roughness:.95,..._}),N)}Le(new us(1,1),new Qt({roughness:1,emissive:"#16301c",emissiveIntensity:.5,..._}),q),ge.length&&i.add(new Rs(new dn().setFromPoints(ge),new ls({color:"#ffc67a",size:7,map:ex(r),transparent:!0,depthWrite:!1,blending:wi,..._})));{let ce=r(528,352,(j,Te,I)=>{let H=Te/b;j.fillStyle="#262a36",j.fillRect(0,0,Te,I),j.fillStyle="#39403c",j.fillRect(A/2*H,A/2*H,Te-A*H,I-A*H),j.strokeStyle="#5a5d68",j.lineWidth=6,j.strokeRect(A/2*H,A/2*H,Te-A*H,I-A*H),j.fillStyle="rgba(240,205,130,.5)";for(let Y=0;Y<12;Y++)j.fillRect(Y*Te/12,-1,Te/26,3),j.fillRect(-1,Y*I/12,3,I/26);for(let[Y,le]of[[0,0],[Te/2,0],[Te/4,0],[Te*.75,0],[0,I/2]])for(let[de,Se]of[[0,0],[Te,0],[0,I],[Te,I]]){let C=j.createRadialGradient(Y+de,le+Se,0,Y+de,le+Se,70);C.addColorStop(0,"rgba(255,196,120,.55)"),C.addColorStop(1,"rgba(255,196,120,0)"),j.fillStyle=C,j.fillRect(0,0,Te,I)}});ce.wrapS=ce.wrapT=In;let De=new An(2640,2640),ne=De.attributes.uv;for(let j=0;j<ne.count;j++)ne.setXY(j,ne.getX(j)*2640/b+.5,ne.getY(j)*2640/D+.5);De.rotateX(-Math.PI/2);let fe=n(De,new Qt({map:ce,emissive:"#fff",emissiveMap:ce,emissiveIntensity:.35,roughness:1}),!1,!1);fe.rotation.y=g,fe.position.y=-.4}{let ce=r(4096,256,(ne,fe,j)=>{ne.clearRect(0,0,fe,j);for(let[Te,I,H]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let Y=0;Y<fe;){let le=H*(.4+f()),de=j*I*(.22+f()**2.2*.7*(.35+.65*u)+.08);ne.fillStyle=Te,ne.fillRect(Y,j-de,le+1,de),ne.fillStyle="#ffd9a0";for(let Se=0;Se<le*de/260;Se++)ne.globalAlpha=.25+f()*.6,ne.fillRect(Y+2+f()*(le-4),j-de+4+f()*(de-6),2,2);ne.globalAlpha=1,Y+=le}}),De=new Nt(new Wt(1190,1190,150,96,1,!0),new Kt({map:ce,side:Sn,transparent:!0,alphaTest:.5,fog:!1}));ce.wrapS=In,ce.repeat.x=2,De.position.y=70,i.add(De)}return h}var ex=i=>i(64,64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)});function tx({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h}){let f=new Yt,u=new Hn,p=new Q(0,1,0),d=[],M=[],m=200,g=new ln(1,1,1),v=(B,G,K,J=0)=>{let[X,Ee]=t(G,45*B);return e(X+B*K*Math.SQRT1_2,Ee-K*Math.SQRT1_2,J)},w=(B,G,K)=>{if(!K.length)return;let J=new jn(B,G,K.length);return K.forEach(([X,Ee,$e,he,Ke=0],Ge)=>J.setMatrixAt(Ge,f.compose(X,u.setFromAxisAngle(p,Ke),new Q(Ee,$e,he)))),i.add(J),J},b=(B,G,K,J,X,Ee,$e=!0)=>{let he=n(g,Ee,$e);return he.scale.set(G,K,J),he.position.copy(B),he.rotation.y=X,he},D=(B,G,K)=>Bs(vn((B-G)/(K-G),0,1)),A=(B,G,K)=>(B*G-K)*Math.SQRT1_2,_=(B,G,K)=>(B*G+K)*Math.SQRT1_2,E=o(256,256,(B,G)=>{B.clearRect(0,0,G,G),B.strokeStyle="rgba(196,203,206,.85)",B.lineWidth=5;for(let K=-8;K<=8;K++)B.beginPath(),B.moveTo(K*32,0),B.lineTo(K*32+G,G),B.stroke(),B.beginPath(),B.moveTo(K*32+G,0),B.lineTo(K*32,G),B.stroke()});E.wrapS=E.wrapT=In;let W=new Qt({map:E,transparent:!0,side:Dt,depthWrite:!1,roughness:.6,metalness:.2}),P=s("#aeb6ba",{metalness:.5,roughness:.45}),re=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),ie=(B,G,K,J=.3)=>{let X=[],Ee=[],$e=[],he=[];B.slice(0,-1).forEach((Ge,qe)=>{let pt=B[qe+1],nt=Ge.distanceTo(pt),je=Math.max(1,Math.round(nt/9)),tt=-Math.atan2(pt.z-Ge.z,pt.x-Ge.x);X.push([Ge,pt,pt.clone().setY(pt.y+G),Ge.clone().setY(Ge.y+G)]),Ee.push(nt);for(let rt=0;rt<=je;rt++)$e.push([Ge.clone().lerp(pt,rt/je).add(new Q(0,G/2,0)),.17,G,.17]);let yt=Ge.clone().lerp(pt,.5);yt.y+=G,he.push(new Yt().compose(yt,new Hn().setFromEuler(new bi(0,tt,Math.atan2(pt.y-Ge.y,Math.hypot(pt.x-Ge.x,pt.z-Ge.z)),"YXZ")),new Q(nt+.1,J,J)))});let Ke=new jn(g,K,he.length);he.forEach((Ge,qe)=>Ke.setMatrixAt(qe,Ge)),i.add(Ke),n(r(X,Ge=>[0,0,Ee[Ge]/3,G/3]),W,!1,!1),w(new Wt(1,1,1,6),P,$e)},oe=new Yt().makeScale(0,0,0),ve=B=>{d.forEach(K=>{K.visible=!!B});let G=B&&B.A.clone().sub(B.E).setY(0).normalize();for(let K of M){let J=K.hide?.(B);K.at.forEach((X,Ee)=>K.m.setMatrixAt(Ee,(J?J[Ee]:G&&X.clone().sub(B.E).dot(G)<215)?oe:K.was[Ee])),K.m.instanceMatrix.needsUpdate=!0}};ve.all=B=>{d.forEach(K=>{K.visible=!0});let G=B.map(K=>K.A.clone().sub(K.E).setY(0).normalize());for(let K of M){let J=B.map(X=>K.hide?.(X));K.at.forEach((X,Ee)=>K.m.setMatrixAt(Ee,B.some(($e,he)=>J[he]?J[he][Ee]:X.clone().sub($e.E).dot(G[he])<150)?oe:K.was[Ee])),K.m.instanceMatrix.needsUpdate=!0}};let Ne=B=>o(256,512,(G,K,J)=>{if(G.clearRect(0,0,K,J),B==="pine"){G.fillStyle="#4b3a2c",G.fillRect(K/2-4,J*.1,8,J*.9);for(let he=J*.04,Ke=0;he<J*.86;he+=J*.033,Ke++){let Ge=(8+he/J*118)*(.72+a()*.42);for(let qe of[-1,1])for(let pt=0;pt<26;pt++){let nt=a(),je=K/2+qe*nt*Ge,tt=he+nt*12+(a()-.5)*17;G.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],G.globalAlpha=.9,G.beginPath(),G.ellipse(je,tt,5+a()*9,2+a()*3,qe*.35,0,7),G.fill()}}G.globalAlpha=1;return}let X=B==="birch",Ee=X?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],$e=(he,Ke,Ge,qe,pt,nt)=>{let je=he+Math.sin(Ge)*qe,tt=Ke-Math.cos(Ge)*qe;if(G.strokeStyle=Ee[nt>3?0:1],G.lineWidth=Math.max(1.1,pt),G.lineCap="round",G.beginPath(),G.moveTo(he,Ke),G.quadraticCurveTo((he+je)/2+(a()-.5)*qe*.16,(Ke+tt)/2,je,tt),G.stroke(),!nt){if(B==="oak")for(let rt=0;rt<2;rt++)a()<.5&&(G.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],G.fillRect(je+a()*6-3,tt+a()*6-3,4,3));return}let yt=nt>4?2:2+(a()<.55?1:0);for(let rt=0;rt<yt;rt++)$e(je,tt,Ge*.82+(rt-(yt-1)/2)*(.52+a()*.28)+(a()-.5)*.16,qe*(.68+a()*.16),pt*.64,nt-1);nt>2&&$e(pn(he,je,.6),pn(Ke,tt,.6),Ge+(a()<.5?-1:1)*(.6+a()*.35),qe*.6,pt*.45,nt-2)};$e(K/2,J,(a()-.5)*.1,J*(X?.3:.27),X?9:15,6)}),Oe=(()=>{let B=new An(1,1),G=B.clone().rotateY(Math.PI/2),K=Gl([B,G]);return K.translate(0,.5,0),K})(),Pe=(B,G,K,J=0)=>{n(new Wt(.16,.3,K,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(e(B,G,J+K/2)),n(new _n(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(e(B,G,J+K+.2));let $e=o(190,100,(Ge,qe,pt)=>{for(let nt=0;nt<13;nt++)Ge.fillStyle=nt%2?"#f2f2f0":"#b0273a",Ge.fillRect(0,nt*pt/13,qe,pt/13+1);Ge.fillStyle="#1f2f63",Ge.fillRect(0,0,qe*.4,pt*7/13),Ge.fillStyle="#fff";for(let nt=0;nt<9;nt++)for(let je=nt%2;je<11;je+=2)Ge.fillRect(4+je*6.4,3.5+nt*5.4,2.6,2.6)}),he=new An(9.5,5.4,12,1),Ke=he.attributes.position;for(let Ge=0;Ge<Ke.count;Ge++)Ke.setZ(Ge,Math.sin((Ke.getX(Ge)+4.7)*1.1)*.4);he.computeVertexNormals(),n(he,new Qt({map:$e,side:Dt,emissive:"#fff",emissiveMap:$e,emissiveIntensity:.2}),!1,!1).position.copy(e(B+4.95,G,J+K-3.4))};if(l.own===2)return nx({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:v,many:w,put:b,run:ie,link:W,pipe:P,yellow:re,box:g,offOf:A,alongOf:_,later:d,woods:M,paintTree:Ne,cross:Oe,flagpole:Pe}),ve;if(l.own===4)return Uf({S:i,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,people:h,by:v,many:w,put:b,run:ie,link:W,pipe:P,box:g,offOf:A,alongOf:_,later:d,woods:M,cross:Oe,flagpole:Pe}),ve;let ke=l.own===3,N=Math.SQRT1_2,q=(B,G={})=>s(B,{side:Dt,...G}),ge=11,se=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],Fe=B=>{let G=0;for(;G<se.length-2&&B>se[G+1][0];)G++;let[K,J,X]=se[G],[Ee,$e,he]=se[G+1],Ke=D(B,K,Ee);return[pn(J,$e,Ke),pn(X,he,Ke)]},k=(B,G)=>Math.max(ge*D(-G,...Fe(B)),8*D(-(B+G)*N,31,58)*(1-D((G-B)*N,45,120)))*(1-.72*D(-B,74,126)*D(-G,-40,20)),L=(B,G)=>11*D(Math.max(-B-17,Math.hypot(B,G)-m-7),0,50)*D(G,118,165)*(1-D(B,50,130)),T=(B,G,K=0)=>{let J=k(B,G)-L(B,G)+K-(ke?ge:0),X=-100-G,Ee=B+12;return ke?e((X-Ee)*N,(X+Ee)*N,J):e((B-G)*N,(B+G)*N,J)},F=(B,G)=>ke?[(G-B)*N-12,-100-(B+G)*N]:[(B+G)*N,(G-B)*N],z=(B,G)=>({P:B,turn:G,by:(K,J,X,Ee=0)=>{let[$e,he]=t(J,45*K);return B($e+K*X*N,he-X*N,Ee)}}),ee=z((B,G,K=0)=>T((B+G)*N,(G-B)*N,K),ke?Math.PI/2:0),me=z((B,G,K=0)=>T((G-B)*N-12,-100-(B+G)*N,K),ke?0:-Math.PI/2),Le=ke?Math.PI*.75:Math.PI/4,ce=(B,G,K)=>{let J=!1;for(let X=0,Ee=B.length-1;X<B.length;Ee=X++){let[$e,he]=B[X],[Ke,Ge]=B[Ee];he>K!=Ge>K&&G<(Ke-$e)*(K-he)/(Ge-he)+$e&&(J=!J)}return J},De=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],ne=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],fe=(B,G)=>{let K=new ji(B.map(([Ee,$e])=>new Q(Ee,0,$e))).getPoints(28),J=[],X=[];return K.forEach((Ee,$e)=>{let he=K[Math.max(0,$e-1)],Ke=K[Math.min(K.length-1,$e+1)],Ge=Math.hypot(Ke.x-he.x,Ke.z-he.z),qe=-(Ke.z-he.z)/Ge*G/2,pt=(Ke.x-he.x)/Ge*G/2;J.push([Ee.x+qe,Ee.z+pt]),X.unshift([Ee.x-qe,Ee.z-pt])}),[...J,...X]},j=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],Te=j.map((B,G)=>fe(B,G>1?26:21)),I=j.map((B,G)=>fe(B,G>1?33:28)),H=[271,-36],Y=(B,G)=>[H[0]+B*Math.cos(G*Jt),H[1]+B*Math.sin(G*Jt)],le=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(B,G)=>Y(86,48-G*8))],de=[[196,-27],[230,-27],[230,28],[196,28]],Se=[[256,-174],[256,-136],[314,-146],[316,-180]],C=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],pe=(B,G)=>{let[K,J]=t(B,G);return[(K+J)*N,(J-K)*N]},Xe=(B,G)=>{let[K,J]=t(B,G);return[(J-K)*N-12,-100-(K+J)*N]},et=(B,G,K=-45,J=45)=>Array.from({length:31},(X,Ee)=>B(G,pn(K,J,Ee/30))),Ue=(B,G,K)=>B>0?[G,-K]:[-K,G],vt=(B,G,K)=>B>0?[K-12,-100-G].map((J,X)=>X?J:-K-12):[G-12,-100+K];{let G=o(2048,2048,(he,Ke)=>{let Ge=Ke/1040,qe=(rt,Tt)=>{he.beginPath(),rt.forEach((jt,at)=>he[at?"lineTo":"moveTo"](...jt)),he.closePath(),he.fillStyle=Tt,he.fill()},pt=(rt,Tt,jt,at,y,Z,Ie,_e=1.6,be)=>{for(let dt=0;dt<rt;dt++){let bt=pn(at,Z,a()),_t=pn(y,Ie,a());be&&!be(bt,_t)||(he.globalAlpha=jt*(.4+a()*.6),he.fillStyle=Tt[Math.floor(a()*Tt.length)],he.fillRect(bt,_t,.5+a()*_e,.5+a()*_e*.7))}he.globalAlpha=1};he.setTransform(Ge,0,0,Ge,460*Ge,520*Ge),he.fillStyle="#6a5037",he.fillRect(-460,-520,1040,1040),pt(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),qe(C,"#526f30"),pt(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(rt,Tt)=>ce(C,rt,Tt));{let[rt,Tt]=[-398,-161],jt="#97846f",at=(Z,Ie)=>[rt+(Z+Ie)*N,Tt+(Z-Ie)*N],y=(Z,Ie,_e,be)=>{he.beginPath(),he.arc(Z,Ie,_e,0,6.2832),he.fillStyle=be,he.fill()};he.save(),qe([at(-6,-6),at(240,-6),at(240,240),at(-6,240)],"rgba(0,0,0,0)"),he.clip(),y(rt+60,Tt,95,jt),he.restore(),qe([at(7,7),at(84,7),at(84,84),at(7,84)],"#526f30"),y(rt,Tt,14,jt),y(rt+60,Tt,9,jt),he.strokeStyle="#efece2",he.lineWidth=.6;for(let Z of[at(300,0),at(0,300)])he.beginPath(),he.moveTo(rt,Tt),he.lineTo(...Z),he.stroke()}qe([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),qe([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let rt of[-16,-21.5])qe([[92,rt],[92,rt-1.6],[199,rt-5.6],[199,rt-3.6]],"rgba(118,104,76,.55)");qe([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[rt,Tt]of[[118,6.5],[165,6]])he.beginPath(),he.arc(rt,-36,Tt,0,6.2832),he.fillStyle="#96765f",he.fill();pt(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),pt(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),qe([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),pt(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),qe([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let rt of I)qe(rt,"#857d6c");for(let[rt,Tt]of[...Te.map(jt=>[jt,"#737477"]),[De,"#77787b"],[ne,"#7e7d7b"],[de,"#85837e"],[le,"#8f8e8a"],[Se,"#a08a68"]]){qe(rt,Tt);let jt=rt.map(y=>y[0]),at=rt.map(y=>y[1]);pt(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...jt),Math.min(...at),Math.max(...jt),Math.max(...at),1,(y,Z)=>ce(rt,y,Z))}{let rt=(Tt,jt,at)=>{he.beginPath(),he.arc(...Tt,jt,0,6.2832),he.fillStyle=at,he.fill()};he.save(),qe([Y(-4,0),Y(86,-45),Y(110,0),Y(86,45)],"rgba(0,0,0,0)"),he.clip(),rt(Y(30,0),40,"#9b8f7d"),he.restore(),rt(Y(0,0),7,"#9b8f7d"),rt(Y(32,0),3,"#b3a893"),he.strokeStyle="#f2efe6",he.lineWidth=.7;for(let Tt of[-45,45])he.beginPath(),he.moveTo(...Y(1,Tt)),he.lineTo(...Y(85,Tt)),he.stroke()}he.strokeStyle="rgba(240,240,236,.5)",he.lineWidth=.5;for(let rt=-280;rt<-186;rt+=10)he.beginPath(),he.moveTo(253,rt),he.lineTo(235,rt),he.stroke();for(let rt=92;rt<250;rt+=10)he.beginPath(),he.moveTo(rt,-317),he.lineTo(rt,-299),he.stroke();{let rt=he.createLinearGradient(-97,0,-46,0);rt.addColorStop(0,"rgba(106,80,55,1)"),rt.addColorStop(.25,"rgba(106,80,55,1)"),rt.addColorStop(1,"rgba(106,80,55,0)"),he.fillStyle=rt,he.fillRect(-97,-81,52,56),pt(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let nt=rt=>{he.save(),he.beginPath(),[rt(0,0),...et(rt,200)].forEach((Tt,jt)=>he[jt?"lineTo":"moveTo"](...Tt)),he.clip();for(let Tt=-45;Tt<60;Tt++)he.fillStyle=Tt&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",he.fillRect(-440,Tt*9.5,880,9.5),he.fillRect(Tt*9.5,-440,9.5,880);he.restore()},je="#4b6b2c",tt="#96765f",yt="#6d6e69";qe([...et(pe,201),Ue(1,200,7),Ue(1,80,14),Ue(1,40,24),Ue(1,0,24),[-24,-14],[-24,0],Ue(-1,40,24),Ue(-1,80,14),Ue(-1,200,7)],je),nt(pe),qe([[-20,-20],[58,-19],...et((rt,Tt)=>{let[jt,at]=t(rt,Tt);return[(jt+at+50)*N,(at+50-jt)*N]},59,-78,78).reverse(),[-19,58]],tt),qe([[6,6],[64,4],[66,66],[4,64]],je);{let[rt,Tt]=pe(50,0);he.beginPath(),he.arc(rt,Tt,5.6,0,6.2832),he.fillStyle=tt,he.fill()}qe([...et(Xe,201),vt(1,200,25),vt(1,0,28),vt(-1,0,25),vt(-1,200,5.5)],je),nt(Xe);{let[rt,Tt]=Xe(43,0);he.beginPath(),he.arc(rt,Tt,58,0,6.2832),he.fillStyle=yt,he.fill(),qe([vt(1,48,27.4),vt(1,-3,28.4),vt(-1,-3,25.8),vt(-1,51,20.4),[rt,Tt]],yt)}he.strokeStyle="#efece2",he.lineWidth=.5;for(let[rt,Tt]of[[pe,45],[pe,-45],[Xe,45],[Xe,-45]])he.beginPath(),he.moveTo(...rt(2,Tt)),he.lineTo(...rt(200,Tt)),he.stroke()});G.anisotropy=8;let K=188,J=1130,X=new An(J,J,K,K);X.rotateX(-Math.PI/2);let Ee=X.attributes.position,$e=X.attributes.uv;for(let he=0;he<Ee.count;he++){let Ke=Ee.getX(he)+45,Ge=-Ee.getZ(he)-12,qe=T(Ke,Ge,-.25);Ee.setXYZ(he,qe.x,qe.y,qe.z),$e.setXY(he,vn((Ke+460)/1040,.004,.996),vn(1-(Ge+520)/1040,.004,.996))}X.computeVertexNormals(),n(X,new Qt({map:G,roughness:1}),!1)}let ht=q("#1b5a3f",{roughness:.85}),it=q("#17181b",{roughness:1}),R=B=>{let G=[];for(let K=-45;K<=45;K+=3)G.push(B.P(...t(m+.3,K)));return G},S=(B,G,K)=>{let J=[],X=(Ee,$e)=>B.P(...t(m-.1,Ee),$e);for(let Ee=0;Ee<6;Ee++){let $e=pn(G,K,Ee/6),he=pn(G,K,(Ee+1)/6);J.push([X($e,.15),X(he,.15),X(he,3.7),X($e,3.7)])}n(r(J),ht,!0)};ie(R(ee),4,re,.4),ie(R(me),4,re,.4),S(ee,-9,4),S(me,-10,-.8),S(me,.4,9),ie([ee.by(1,68,19),ee.by(1,130,12),ee.by(1,m,7),ee.P(...t(m+.3,45))],4,re,.3),ie([ee.by(-1,75,19),ee.by(-1,140,12),ee.by(-1,m,7),ee.P(...t(m+.3,-45))],4,P,.22);for(let B of[-1,1])ie([ee.by(B,6,25),ee.by(B,42,20)],5,P,.2);let ue=(B,G)=>B>0?28-(G-1)*.015:25.4-(G-1)*.1;for(let[B,G,K,J]of[[1,21,45,60],[-1,24,48,76]]){let X=Ee=>me.by(B,Ee,ue(B,Ee));ie([me.P(...t(m+.3,45*B)),X(m),X(J)],4,re,.3),ie([X(J),X(K)],5,P,.2),ie([X(G),X(6)],5,P,.2)}for(let B of[ee,me])w(new Wt(1,1,1,8),s("#f2c81e"),[-1,1].map(G=>[B.P(...t(m+.6,45*G),6),.3,12,.3]));let we=()=>{let B=me,G=14,K=(he,Ke,Ge)=>[(he*Ke+he*Ge)*N,(Ke-Ge)*N],J=[K(-1,1,ue(-1,1)),[-10.5,-22.8],[.5,-25.2],[11.5,-24],K(1,1,ue(1,1))],X=(he,Ke,Ge,qe=0)=>{let[pt,nt]=J[he],[je,tt]=J[he+1];return B.P(pn(pt,je,Ke),pn(nt,tt,Ke)+qe,Ge)},Ee=[],$e=[];ie(J.map(he=>B.P(...he)),G,P,.2);for(let he=0;he<4;he++){Ee.push([X(he,0,G),X(he,1,G),X(he,1,G+3.2,3.6),X(he,0,G+3.2,3.6)]);let Ke=he?0:.3,Ge=he<3?1:.97;$e.push([X(he,Ke,.1,.3),X(he,Ge,.1,.3),X(he,Ge,4.7,.3),X(he,Ke,4.7,.3)])}n(r(Ee,()=>[0,0,4,1.6]),W,!1,!1),n(r($e),it,!0)};((B,G,K,J,X)=>{ie([B.by(-1,4,26),B.P(-G,K),B.P(G,K),B.by(1,4,26)],J,P,.2),n(r([[B.P(-G,K,J),B.P(G,K,J),B.P(G,K+4,J+3.5),B.P(-G,K+4,J+3.5)]],()=>[0,0,9,2]),W,!1,!1),n(r([[B.P(-X,K+.3,.1),B.P(X,K+.3,.1),B.P(X,K+.3,4.6),B.P(-X,K+.3,4.6)]]),it,!0)})(ee,14,-25,13,11),we();{let B=ee,G=(X,Ee,$e,he,Ke,Ge,qe)=>{let pt=B.P(X,Ee,0);return pt.y=B.P(X,-45,0).y+$e,b(pt,he,Ke,Ge,B.turn,qe)};G(2,-45,4.6,10,9.6,8,s("#23914c")),G(2,-45,9.7,11.4,.6,9.6,s("#17633a")),G(2,-40.9,6.4,5,3,.25,s("#1a743c")),G(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let K=[],J=[B.by(-1,46,28),B.by(-1,8,32),B.P(-15,-30),B.P(15,-30),B.by(1,8,32),B.by(1,40,28)];J.slice(0,-1).forEach((X,Ee)=>{let $e=J[Ee+1],he=X.distanceTo($e),Ke=Math.atan2(-($e.z-X.z),$e.x-X.x);for(let Ge=0;Ge<he;Ge+=1.75)for(let qe=0;qe<3;qe++)K.push([X.clone().lerp($e,(Ge+qe%2*.8)/he).setY(ke?-ge+.5+qe*.95:.5+qe*.95),1.9+a()*.8,1.1,1.5,Ke+a()*.25])}),w(new Ti(.62,0),s("#74757a",{flatShading:!0}),K)}let Je=(()=>{let B=o(256,256,(G,K,J)=>{G.fillStyle="#27315c",G.fillRect(0,0,K,J);for(let X=0;X<J;X+=16)G.fillStyle="rgba(0,0,12,.4)",G.fillRect(0,X,K,2.6),G.fillStyle="rgba(255,255,255,.05)",G.fillRect(0,X+3,K,3)});return new Qt({map:B,roughness:.75,side:Dt})})(),Ye=q("#f1f1ec",{roughness:.6}),Ce=s("#8b8a86");{let B=me,G=-2,K=-36,J=9.6,X=5.2,Ee=qe=>(qe&&d.push(qe),qe),$e=(qe,pt,nt,je,tt,yt,rt)=>Ee(b(B.P(qe,pt,nt),je,tt,yt,B.turn,rt)),he=s("#4f6fae",{roughness:.8}),Ke=s("#8a7660"),Ge=(qe,pt,nt)=>B.P(G+qe,K+pt,nt);$e(G,K,.5,20,1,11,Ce),$e(G,K,4.4,19,7.4,10.2,he);for(let qe of[-1,1])$e(G+qe*6.4,K+X+.1,4.6,5.4,6.4,.3,s("#456099"));$e(G,K+X+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),$e(G,K,8.2,19.5,.4,10.7,s("#1c2446"));{let je=[[Ge(-J,X,8.3),Ge(J,X,8.3),Ge(J,X,19),Ge(-J,X,19)],[Ge(J,-X,8.3),Ge(-J,-X,8.3),Ge(-J,-X,17.4),Ge(J,-X,17.4)],...[-1,1].map(yt=>[Ge(yt*J,-X,8.3),Ge(yt*J,X,8.3),Ge(yt*J,X,19),Ge(yt*J,-X,17.4)])];Ee(n(r(je,yt=>yt<2?[0,0,1.4,1]:[0,0,.8,1]),Je,!0));let tt=(yt,rt,Tt)=>Ge(yt,rt,Tt+(rt+X)/(2*X)*(19-17.4)+17.4);Ee(n(r([[tt(-J-.9,X+1.4,.95),tt(J+.9,X+1.4,.95),tt(J+.9,-X-3.4,.95),tt(-J-.9,-X-3.4,.95)]]),q("#4a4d50"),!0)),Ee(n(r([[tt(-J-.9,X+1.4,-.35),tt(J+.9,X+1.4,-.35),tt(J+.9,X+1.4,.95),tt(-J-.9,X+1.4,.95)],[tt(-J-.9,-X-3.4,-.1),tt(J+.9,-X-3.4,-.1),tt(J+.9,-X-3.4,.95),tt(-J-.9,-X-3.4,.95)],...[-1,1].map(yt=>[tt(yt*(J+.9),-X-3.4,-.1),tt(yt*(J+.9),X+1.4,-.35),tt(yt*(J+.9),X+1.4,.95),tt(yt*(J+.9),-X-3.4,.95)]),[tt(-J-.9,X+1.4,-.1),tt(J+.9,X+1.4,-.1),tt(J+.9,-X-3.4,-.1),tt(-J-.9,-X-3.4,-.1)]]),Ye,!0))}for(let qe of[-1,1])$e(G+qe*3.75,K+X+.15,15.6,6.6,4.4,.25,s("#1f2850")),$e(G+qe*7.15,K+X+.2,15.6,.25,4.5,.3,Ye),$e(G+qe*9.45,K+X+.1,13.6,.3,10.4,.3,Ye),$e(G+qe*3.75,K+X+.22,13.3,6.8,.2,.3,Ye);$e(G,K+X+.22,15.6,.55,4.8,.35,s("#e9e4c9")),$e(G,K+X+.2,11.2,9.4,2.4,.25,Ye);{let jt=function(at){Ee(w(g,Ke,at))},qe=-J-2.7,pt=[],nt=(at,y,Z,Ie,_e,be)=>pt.push([Ge(at,y,Z),Ie,_e,be,B.turn]);nt(qe,2.2,8.4,5.2,.35,6.2);for(let at of[qe-2.4,qe+2.4])for(let y of[5,-.7])nt(at,y,4.2,.4,8.4,.4);for(let[at,y,Z,Ie]of[[qe,5.1,5.2,.25],[qe-2.5,2.2,.25,6]]){nt(at,y,11.7,Z,.3,Ie),nt(at,y,9.2,Z,.2,Ie);let _e=8;for(let be=0;be<=_e;be++)nt(at+(Z>1?(be/_e-.5)*Z:0),y+(Ie>1?(be/_e-.5)*Ie:0),10.2,.16,3,.16)}let je=11,tt=-1,yt=.98,rt=8.4/je;for(let at=0;at<je;at++){let y=tt-at*yt,Z=8.4-(at+1)*rt;nt(qe,y,Z+.1,4.2,.2,1.1),nt(qe-2.2,y,Z+1.75,.16,3.4,.16),nt(qe+2.2,y,Z+1.75,.16,3.4,.16)}jt(pt);let Tt=[];for(let at of[qe-2.2,qe+2.2])for(let[y,Z]of[[3.45,.3],[.1,.7]])Tt.push([Ge(at,tt+.5,8.4+y-.4),Ge(at,tt-je*yt+.4,y),Ge(at,tt-je*yt+.4,y+Z),Ge(at,tt+.5,8.4+y+Z-.4)]);Ee(n(r(Tt),q("#8a7660"),!0)),$e(G-J-.1,K+1.6,11.9,.25,6.6,3,Ye)}}let Be=o(512,128,(B,G,K)=>{B.fillStyle="#d3ad77",B.fillRect(0,0,G,K);for(let J=0;J<170;J++){B.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,B.lineWidth=1+a()*2;let X=a()*K;B.beginPath(),B.moveTo(0,X),B.bezierCurveTo(G*.3,X+a()*14-7,G*.6,X+a()*14-7,G,X),B.stroke()}B.fillStyle="rgba(70,40,15,.45)";for(let J=0;J<8;J++)B.fillRect(J*64,0,1.8,K)}),Me=new Qt({map:Be,roughness:.85,side:Dt}),Qe=q("#4b372b"),O=q("#4a4d50"),Ae=s("#c59d64"),ze=(B,G,K,J,X,Ee,$e,he,Ke)=>{let Ge=X+Ee,qe=Math.PI/2-G*Math.PI/4+B.turn,pt=(at,y,Z)=>B.by(G,at,y,Z),nt=(at,y,Z,Ie,_e,be,dt=be)=>[pt(at,Z,_e),pt(y,Ie,_e),pt(y,Ie,dt),pt(at,Z,be)],je=Je,tt=$e?1:0,yt=(K+J)/2,rt=J-K;n(r([nt(K,J,Ge,Ge,tt,7.9),nt(K,K,X,Ge,tt,9,7.9),nt(J,J,X,Ge,tt,9,7.9)],at=>at?[0,0,.5,1]:[0,0,3,1]),je,!0),n(r([nt(K+.2,J-.2,Ge-.15,Ge-.15,tt,7.8),nt(K+.15,K+.15,X+.5,Ge,tt,8.8,7.8),nt(J-.15,J-.15,X+.5,Ge,tt,8.8,7.8)],at=>at?[0,0,.5,1]:[0,0,1,1]),$e?Qe:Me,!1),$e&&b(pt(yt,(X+Ge)/2,.5),rt,1,Ee,qe,Ce),n(r([[pt(K-1,X-1.8,9.9),pt(J+1,X-1.8,9.9),pt(J+1,Ge+1,8.1),pt(K-1,Ge+1,8.1)]]),O,!0),n(r([nt(K-1,J+1,X-1.85,X-1.85,8.8,9.95),nt(K-1.05,K-1.05,X-1.8,Ge+1,9.1,9.95,8.15).map((at,y)=>y===1?pt(K-1.05,Ge+1,7.3):at),nt(J+1.05,J+1.05,X-1.8,Ge+1,9.1,9.95,8.15).map((at,y)=>y===1?pt(J+1.05,Ge+1,7.3):at),nt(K-1,J+1,Ge+1.05,Ge+1.05,7.4,8.15)]),Ye,!1);let Tt=[],jt=s("#24272b");for(let at=0;at<5;at++)Tt.push([pt(pn(K+.3,J-.3,at/4),X,4.5),at%4?.35:.8,9,at%4?.35:.8,qe]);if(w(g,Ye,Tt.filter((at,y)=>!(y%4)||!$e)),$e&&w(g,jt,Tt.filter((at,y)=>y%4)),$e||w(g,Ye,[K,J].map(at=>[pt(at,Ge,4),.8,8,.8,qe])),b(pt(yt,Ge-1.6,tt+1.6),rt-2,.3,1.5,qe,$e?s("#4a608c"):Ae),b(pt(yt,Ge-.5,tt+2.9),rt-2,1.2,.3,qe,$e?s("#4a608c"):Ae),Ke&&(n(r([nt(J-5,J,X-.1,X-.1,0,9)],()=>[0,0,.5,1]),Je,!0),n(r([nt(J-4.9,J-.1,X+.1,X+.1,0,8.9)],()=>[0,0,.3,1]),Me,!1),w(g,Ye,[[pt(J-5,X-.1,4.5),.5,9,.5,qe]])),n(r([nt(K,J-(Ke?9:5),X,X,0,$e?6:Ke?8.6:3.8)],()=>[0,0,rt/3,1.6]),W,!1,!1),$e){let at=[],y=[];for(let dt of[-.3,0,.3])for(let bt of[Ge+.1,Ge-.3])at.push([pt(yt+dt*rt,bt,6.2),2.9,1.7,.25,qe]),y.push([pt(yt+dt*rt,bt+(bt>Ge?.1:-.1),6.2),2.3,1.1,.3,qe]);w(g,Ye,at),w(g,s("#2b3440"),y),n(new Wt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(pt(G<0?J-2.4:K+2.4,X+3,2.5));let Ie=o(512,64,(dt,bt,_t)=>{dt.fillStyle="#f4f5f2",dt.fillRect(0,0,bt,_t),dt.fillStyle="#27407c",dt.font="bold 50px Arial",dt.textAlign="center",dt.textBaseline="middle",[...he].forEach((gt,At)=>dt.fillText(gt,bt/2+(At-(he.length-1)/2)*50,_t/2+3))}),_e=X-2,be=(dt,bt)=>pt(yt-G*dt,_e,bt);n(r([[be(-4.4,8.75),be(4.4,8.75),be(4.4,9.95),be(-4.4,9.95)]],()=>[0,0,1,1]),new Qt({map:Ie,side:Dt}),!1,!1)}};ze(ee,1,42,68,18,10,!1,"",!0),ze(ee,-1,46,74,18,10,!1),ze(me,1,21,45,27.4,10,!0,"VISITORS"),ze(me,-1,24,48,21.6,10,!0,"HOME");let st=(B,G)=>w(g,G,B.flatMap(([K,J])=>{let X=(Ee,$e,he)=>K.clone().add(new Q(Ee*Math.cos(J)+he*Math.sin(J),$e,-Ee*Math.sin(J)+he*Math.cos(J)));return[[X(0,2.5,0),6.4,.25,2.6,J],[X(0,1.5,2.4),6.4,.2,.9,J],[X(0,1.5,-2.4),6.4,.2,.9,J],[X(-2,1.2,0),.3,2.4,3.6,J],[X(2,1.2,0),.3,2.4,3.6,J]]}));st([[me.by(-1,15,29.5),Le],[me.by(1,12,34),Le+Math.PI/2],[T(133,-25.5),Le],[T(144,-26),Le]],s("#2b56a8")),st([[me.by(-1,58,25),Le],[T(155,-26.5),Le],[T(214,-20),Le],[T(214,23),Le]],s("#6b5a49"));{let K=Math.cos(Le+Math.PI/2),J=Math.sin(Le+Math.PI/2),X=T(140,-76),Ee=(at,y,Z)=>new Q(X.x+at*K+Z*J,X.y+y,X.z-at*J+Z*K),$e=[],he=["#77736c","#8a857b","#625f5a","#7f7566"].map(at=>s(at,{flatShading:!0})),Ke=[[],[],[],[]],Ge=Le+Math.PI/2;b(Ee(0,1.35,0),6,2.9,3.5,Ge,s("#4a4742"));for(let at=0;at<5;at++){let y=.28+at*.6,Z=at%2*.55;for(let Ie of[-1,1]){for(let _e=-3.2+Z;_e<3.3;_e+=1.08)Ke[Math.floor(a()*4)].push([Ee(_e+a()*.2,y,Ie*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,Ge+a()*.2-.1]);for(let _e=-1.5+Z;_e<1.6;_e+=1.05)Ke[Math.floor(a()*4)].push([Ee(Ie*(3.12+a()*.22),y,_e),.7,.56+a()*.1,.95+a()*.25,Ge+a()*.2-.1])}}Ke.forEach((at,y)=>w(new Ti(.62,0),he[y],at.map(([Z,Ie,_e,be,dt])=>[Z,Ie,_e,be,dt])));let qe=13,pt=Array.from({length:qe},(at,y)=>{let Z=y/qe*6.2832,Ie=.9+a()*.2;return[Math.cos(Z)*5.3*Ie,Math.sin(Z)*3.2*Ie]}),nt=[],je=(at,y,Z)=>pt.map(([Ie,_e],be)=>Ee(Ie*at,y+Math.sin(be*2.3+Z)*.08,_e*at)),tt=je(.9,2.85,0),yt=je(1,3.3,1),rt=je(.97,3.85,2),Tt=je(.6,4.02,3),jt=Ee(0,4.05,0);for(let at=0;at<qe;at++){let y=(at+1)%qe;nt.push([tt[y],tt[at],yt[at],yt[y]],[yt[y],yt[at],rt[at],rt[y]],[rt[y],rt[at],Tt[at],Tt[y]],[Tt[y],Tt[at],jt,jt],[tt[at],tt[y],Ee(0,2.85,0),Ee(0,2.85,0)])}n(r(nt),q("#8b8a84",{flatShading:!0}),!0)}b(T(272,58,2.8),9,4.6,6,Le-.3,s("#b3282a")),b(T(272,58,5.3),9.4,.4,6.4,Le-.3,s("#2a2c30"));{let B=[];for(let X=-48;X<106;X+=6)B.push([T(X,-60.5,.3),5.8,1.5,1.6,Le]);w(g,s("#86857f"),B);let[G,K]=[177,-51];b(T(G,K,4),20,8.4,8,Le,s("#d9d8cd"));let J=[];for(let X=-9;X<=9;X++)for(let Ee of[-4.05,4.05])J.push([T(G+X,K+Ee,4),.25,7.8,.2,Le]);w(g,s("#bfbeb2"),J)}ie([[198,-44],[150,-44],[104,-43],[103,-25]].map(([B,G])=>T(B,G)),8,P,.2);{let B=n(new _n(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);B.scale.set(1,.13,1),B.position.copy(T(118,-36,-.15)),w(g,s("#f2efe6"),[[T(118,-36,.5),.45,.16,1.9,Le],[T(165,-36,.06),1.4,.2,1.4,Le+Math.PI/4]])}{let B=new Cn,G=s("#1f5a3a",{roughness:.8}),K=s("#eef0ea",{roughness:.6}),J=o(256,128,(qe,pt,nt)=>{qe.fillStyle="#6f7376",qe.fillRect(0,0,pt,nt);for(let je=0;je<12;je++)for(let tt=-1;tt<18;tt++)qe.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,qe.fillRect(tt*16+je%2*8,je*nt/12,15,nt/12-1)}),X=new Qt({map:J,roughness:.95,side:Dt});B.position.copy(T(213,4)),B.rotation.y=(ke?Math.PI/2:0)-Math.PI/4,i.add(B);let Ee=(qe,pt,nt,je,tt,yt,rt)=>{let Tt=new Nt(g,rt);return Tt.scale.set(qe,pt,nt),Tt.position.set(je,tt,yt),Tt.castShadow=Tt.receiveShadow=!0,B.add(Tt),Tt};Ee(22,9,11,0,4.5,-1,G);for(let qe of[-10.8,10.8])Ee(.9,9,.9,qe,4.5,7.2,K),Ee(.7,9,.7,qe,4.5,4.5,K);Ee(10.5,4.6,.3,.6,5.6,4.6,K),Ee(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let qe=1;qe<6;qe++)Ee(9.7,.08,.35,.6,3.7+qe*.63,4.75,s("#b9bab3"));Ee(11.4,.35,1.6,.6,3.3,5.2,K),Ee(2.2,2.6,.3,-7.8,5.6,4.6,K),Ee(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let qe=0;qe<4;qe++)Ee(2.2,.6,.2,8.6,7.2-qe*.85,4.6,K);let $e=(qe,pt,nt)=>new Q(qe,pt,nt),he=new Nt(r([[$e(-12.2,9.1,8.6),$e(12.2,9.1,8.6),$e(12.2,13,-1),$e(-12.2,13,-1)],[$e(-12.2,13,-1),$e(12.2,13,-1),$e(12.2,9.1,-8),$e(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),X);he.castShadow=!0,B.add(he),Ee(24.6,.8,.4,0,8.9,8.6,K);for(let qe of[-11.05,11.05]){let pt=new Nt(r([[$e(qe,9,7.6),$e(qe,9,-7),$e(qe,12.8,-1),$e(qe,12.8,-.9)]]),q("#1f5a3a"));B.add(pt)}for(let qe of[13,21.4]){let pt=new Nt(new Wt(1,1,3,10),s("#191b1e"));pt.position.set(qe,1.5,2.6),B.add(pt)}let Ke=[],Ge=(qe,pt,nt,je,tt)=>{for(let yt=0;yt<tt;yt++)Ke.push([T(pn(qe,nt,yt/(tt-1)),pn(pt,je,yt/(tt-1)),.7),3.4,1.7,1.8,Le+a()*.3])};Ge(203,-28,228,-28,5),Ge(230,-22,230,24,7),Ge(203,29,228,29,5),w(g,s("#5d5e60"),Ke)}Pe(...(B=>[B.x,-B.z])(ee.P(...t(m+4,-3.7))),34,ee.P(...t(m+4,-3.7)).y),n(new Wt(.14,.22,30,7),P,!1).position.copy(me.P(...t(m+7,1),15));{let B=[],G=[];for(let[je,tt]of[[-17,24],[-26,14]]){let yt=rt=>-rt*Jt+me.turn;for(let rt=0;rt<5;rt++){let Tt=jt=>{let[at,y]=t(m+9+rt*2.3,je);return me.P(at+jt*Math.cos(je*Jt),y-jt*Math.sin(je*Jt),1.2+rt*1.2)};B.push([Tt(0),tt,.28,1.4,yt(je)]);for(let jt of[-tt/2+.2,0,tt/2-.2]){let at=Tt(jt),y=1.2+rt*1.2;at.y-=y/2,G.push([at,.2,y,.2,yt(je)])}}}w(g,s("#b9bec2",{metalness:.4,roughness:.4}),B),w(g,s("#6f767b"),G);let[K,J]=t(m+15,4),X=[];for(let je=0;je<16;je++){let tt=je/16*6.283;X.push([me.P(K+Math.cos(tt)*9,J+Math.sin(tt)*7,.5),2.6,1.8,2,a()*3])}w(new Ti(.6,0),s("#8b8984",{flatShading:!0}),X),w(new _n(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([je,tt,yt])=>[me.P(K+je,J+tt,yt*.6),yt,yt,yt]));let Ee=(je,tt,yt)=>me.by(1,je,tt,yt),$e=[],he=[],Ke=Math.PI/4+me.turn;for(let[je,tt,yt,rt]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])$e.push([Ee(je,yt,0),Ee(tt,rt,0),Ee(tt,rt,11),Ee(je,yt,11)]);$e.push([Ee(100,45,11),Ee(168,45,11),Ee(168,59,11),Ee(100,59,11)]),n(r($e,je=>je===2||je===3?[0,0,5,4]:[0,0,22,je===4?5:4]),W,!1,!1);for(let je of[100,117,134,151,168]){for(let tt of[45,59])he.push([Ee(je,tt,5.5),.3,11,.3,Ke]);he.push([Ee(je,52,11),.3,.3,14,Ke])}for(let je of[45,59])he.push([Ee(134,je,11),68,.3,.3,Ke]);w(g,P,he);let Ge=s("#e0a92a"),qe=s("#2f62b5"),pt=s("#b8402f"),nt=(je,tt,yt,rt,Tt,jt,at,y=0)=>b(T(je,tt,yt),rt,Tt,jt,Le+y,at);for(let je of[268,288]){nt(je,-154,5,.6,10,.6,qe);for(let tt of[-1,1]){let yt=nt(je,-154+tt*2,5,.45,10.6,.45,qe);yt.rotation.order="YXZ",yt.rotation.x=tt*.38}}nt(278,-154,10,21,.5,.5,qe);for(let je of[274,282])nt(je,-154,2,2,.3,1,s("#22252a")),nt(je,-154,6,.1,8,.1,P);nt(302,-157,5,8,.5,8,Ge);for(let[je,tt]of[[298,-161],[306,-161],[298,-153],[306,-153]])nt(je,tt,5.5,.6,11,.6,qe);nt(302,-157,11.2,9.4,.6,9.4,pt);{let je=nt(293,-157,2.7,12,.3,3,Ge);je.rotation.order="YXZ",je.rotation.z=.46;for(let tt of[-1.5,1.5]){let yt=nt(293,-157+tt,3,12,.9,.2,pt);yt.rotation.order="YXZ",yt.rotation.z=.46}nt(308,-157,2.8,.3,5.6,2.6,qe)}for(let[je,tt]of[[259,-214],[259,-206],[279,-6]])b(T(je,tt,4),4,8,4,Le,s("#2f7a4b")),b(T(je,tt,8.2),4.4,.5,4.4,Le,s("#e9ecea"));ie([Y(26,72),...Array.from({length:13},(je,tt)=>Y(85,48-tt*8)),Y(26,-72)].map(([je,tt])=>T(je,tt)),3.4,re,.35),ie([Y(18,84),Y(-9,40),Y(-9,-40),Y(18,-84)].map(([je,tt])=>T(je,tt)),8,P,.2),w(g,s("#fff"),[Y(50,-45),Y(70.7,0),Y(50,45)].map(([je,tt])=>[T(je,tt,.15),1.3,.25,1.3,Le]))}{let[B,G]=[-398,-161],K=s("#3d4348"),J=s("#b9ad97"),X=ke?0:-Math.PI/2;for(let Ee of[-1,1])b(T(B+14,G+Ee*62,3.6),30,7.2,9,X+Ee*Math.PI/4*-1+Math.PI/4*1,J),b(T(B+14,G+Ee*62,7.6),33,.8,12,X+Ee*Math.PI/4*-1+Math.PI/4,K);ie([T(B+6,G-40),T(B-22,G-14),T(B-22,G+14),T(B+6,G+40)],16,P,.3),w(g,s("#fff"),[[B+127,G],[B+64,G-64],[B+64,G+64]].map(([Ee,$e])=>[T(Ee,$e,.2),1.4,.3,1.4,Le]))}{let B=ke?ee:me,G=o(512,ke?300:256,(nt,je,tt)=>{nt.fillStyle="#f4f5f2",nt.fillRect(0,0,je,tt);let yt=ke?74:8;nt.fillStyle="#2446a4",nt.fillRect(8,yt,je-16,tt-yt-8),nt.textAlign="center",nt.font="bold 40px Arial",nt.fillStyle="#f4f5f2",nt.fillText("HOME",92,yt+46),nt.fillText("GUEST",je-96,yt+46),nt.font="bold 30px Arial",nt.fillText("INN",256,yt+140);for(let[rt,Tt]of[["BALL",96],["STRIKE",256],["OUT",je-96]])nt.fillText(rt,Tt,tt-44);nt.fillStyle="#15181c",nt.fillRect(48,yt+58,88,66),nt.fillRect(je-140,yt+58,88,66),nt.fillRect(232,yt+24,48,78)}),[K,J,X,Ee,$e]=ke?[123,20,15,8.8,12]:[168,22,14,7,17],he=B.by(-1,K,J,$e),Ke=new Cn,Ge=s(ke?"#6a5a48":"#3b3a3c");Ke.position.copy(he),Ke.lookAt(B.P(0,30,$e-3));let qe=new Nt(g,s("#83898d")),pt=new Nt(new An(X,Ee),new Kt({map:G,color:"#c9c9c9"}));qe.scale.set(X+.4,Ee+.4,.8),qe.castShadow=!0,pt.position.z=.45,Ke.add(qe,pt);for(let nt of[-X*.25,X*.25]){let je=new Nt(g,Ge);je.scale.set(1.1,$e,.9),je.position.set(nt,-$e/2-1,-.7),Ke.add(je)}i.add(Ke)}let mt=["oak","oak","bare","bare","bare","birch","pine","pine"].map(B=>({k:B,l:[],m:new Kt({map:Ne(B),alphaTest:.32,side:Dt,color:B==="pine"?"#b9c5b2":"#cfcdca"})})),xt=(B,G,K,J)=>[[0,0],[J,0],[-J,0],[0,J],[0,-J]].some(([X,Ee])=>ce(B,G+X,K+Ee)),Ut=(B,G,K,J)=>{let X=Math.hypot(B,G),Ee=Math.atan2(B,G)/Jt,$e=A(1,B,G),he=A(-1,B,G),Ke=_(1,B,G),Ge=_(-1,B,G);return Math.abs(Ee)<=47&&X<m+9||Ke>-34&&Ke<m+12&&$e>-2&&$e<K(Ke)||Ge>-34&&Ge<m+12&&he>-2&&he<J(Ge)||X<52},lt=(B,G)=>{if([De,de].some(X=>xt(X,B,G,5))||xt(ne,B,G,12)||I.some(X=>xt(X,B,G,6))||[le,Se,C].some(X=>xt(X,B,G,4))||B>150&&B<200&&G<-24&&G>-96||B>-64&&B<200&&G<-20&&G>-104||Ut((B-G)*N,(B+G)*N,()=>30,X=>X<78?36:X<130?27:12))return!0;let K=-100-G,J=B+12;return!!Ut((K-J)*N,(K+J)*N,X=>X>88&&X<176?66:40,()=>30)},kt=T(45,-12),Pt=(B,G,K,J,X)=>{let Ee=X??(J?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),$e=Ee>5?.48:.7;mt[Ee].l.push([T(B,G,-.5),K*$e,K,K*$e,a()*6])};for(let B=-500;B<560;B+=10)for(let G=-520;G<460;G+=10){let K=B+a()*9,J=G+a()*9,X=T(K,J),Ee=L(K,J);if(Ee>.1&&Ee<7.5||Math.hypot(X.x-kt.x,X.z-kt.z)>432||lt(K,J))continue;let $e=[[34,0],[-34,0],[0,34],[0,-34]].some(([Ke,Ge])=>lt(K+Ke,J+Ge));if(a()>($e?.97:.46))continue;let he=a()<(J<-230&&K<40&&K>-110?.75:J<-100?.3:.24);Pt(K,J,(he?50:43)*(.72+a()*.5),he)}for(let[B,G,K,J]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])Pt(B,G,K,J>5,J);let Mt=[[0,0]];for(let B of[70,130,196])for(let G=-45;G<=45;G+=7.5)Mt.push(t(B,G));for(let B of[-1,1])Mt.push([B*62,26],[B*40,6]);let Xt=(B,G,K)=>{let J=B.x,X=-B.z,Ee=Math.atan2(G.x-J,-G.z-X),$e=Mt.map(([Ke,Ge])=>[Math.atan2(Ke-J,Ge-X),Math.hypot(Ke-J,Ge-X)]),he=(Ke,Ge)=>Math.abs(((Ke-Ge)/Jt+540)%360-180);return K.map(([Ke,Ge,qe])=>{let pt=Ke.x-J,nt=-Ke.z-X,je=Math.hypot(pt,nt),tt=Math.atan2(pt,nt);if(je<120&&he(tt,Ee)<85||je<Ge*.9)return!0;let yt=Math.atan(Ge*.5/je)/Jt+1.5;return $e.some(([rt,Tt])=>je<Tt&&he(tt,rt)<yt&&B.y*(1-je/Tt)<Ke.y+qe*.97)})},Mn=[[e(0,ke?-106:-124,ke?47:54),e(0,66)],[e(0,-62,31),e(0,105)]];for(let B of mt)B.l.sort((G,K)=>G[0].lengthSq()-K[0].lengthSq());for(let B of mt){let G=w(Oe,B.m,B.l);G&&(G.renderOrder=1,G.frustumCulled=!1,M.push({m:G,hide:(K=>J=>J?Xt(J.E,J.A,B.l):K??=Mn.map(([X,Ee])=>Xt(X,Ee,B.l)).reduce((X,Ee)=>X.map(($e,he)=>$e||Ee[he])))(null),at:B.l.map(K=>K[0]),was:B.l.map((K,J)=>{let X=new Yt;return G.getMatrixAt(J,X),X})}))}{let B=o(4096,256,(K,J,X)=>{K.clearRect(0,0,J,X);for(let[Ee,$e,he]of[[100,.92,.5],[160,.74,.22]]){for(let Ke=0;Ke<Ee;Ke++){let Ge=X*$e*(.72+a()*.28),qe=a()*J;K.drawImage(mt[a()<.3?6:Math.floor(a()*5)].m.map.image,qe-Ge*.36,X-Ge,Ge*.72,Ge)}K.globalCompositeOperation="source-atop",K.fillStyle=`rgba(170,162,158,${he})`,K.fillRect(0,0,J,X),K.globalCompositeOperation="source-over"}});B.wrapS=In;let G=new Nt(new Wt(465,465,86,72,1,!0),new Kt({map:B,side:Sn,transparent:!0,alphaTest:.3}));B.repeat.x=2,G.position.set(kt.x,ke?31:40,kt.z),i.add(G)}{let B=o(256,128,(K,J,X)=>{K.clearRect(0,0,J,X);for(let Ee=0;Ee<230;Ee++){let $e=J*(.5+(a()-.5)*.5),he=($e-J/2)/J*2.4+(a()-.5)*.8,Ke=X*(.35+a()*.6);K.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],K.lineWidth=1+a()*1.8,K.beginPath(),K.moveTo($e,X),K.quadraticCurveTo($e+he*Ke*.3,X-Ke*.6,$e+he*Ke*.8,X-Ke),K.stroke(),a()<.5&&(K.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],K.fillRect($e+he*Ke*.7,X-Ke*.9,5,4))}}),G=[];for(let K=-330;K<420;K+=8)for(let J=-400;J<340;J+=8){let X=K+a()*7,Ee=J+a()*7,$e=Math.hypot(X-(ke?0:60),Ee-(ke?-190:60));if($e>330||lt(X,Ee)||a()>($e<210?.85:.3))continue;let he=4+a()*5;G.push([T(X,Ee,-.3),he*1.9,he,he*1.9,a()*6])}w(Oe,new Kt({map:B,alphaTest:.4,side:Dt,color:"#c9bda9"}),G)}{let B=o(512,128,(J,X,Ee)=>{J.clearRect(0,0,X,Ee);for(let $e=0;$e<900;$e++){let he=a()*X,Ke=Ee*(.25+a()*.6);J.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],J.lineWidth=1+a()*1.6,J.beginPath(),J.moveTo(he,Ee),J.quadraticCurveTo(he+a()*14-7,Ee-Ke*.6,he+a()*34-17,Ee-Ke),J.stroke()}}),G=[],K=(J,X)=>J.slice(0,-1).forEach((Ee,$e)=>{let he=J[$e+1];G.push([Ee,he,he.clone().setY(he.y+X),Ee.clone().setY(Ee.y+X)])});B.wrapS=In;for(let J of[5,12,20]){let X=[];for(let Ee=-45;Ee<=9;Ee+=3)X.push(ee.P(...t(m+J+a()*2,Ee)));K(X,5+J*.2)}for(let J of[13,21,30]){let X=[];for(let Ee=80;Ee<=206;Ee+=9)X.push(ee.by(-1,Ee,(Ee<130?8:0)+J+a()*3));K(X,5+J*.14)}for(let J of[5,12]){let X=[];for(let Ee=26;Ee<=45;Ee+=3)X.push(me.P(...t(m+J,Ee)));K(X,5+J*.2)}n(r(G,J=>[J*.31,0,J*.31+.31,1]),new Kt({map:B,alphaTest:.35,side:Dt,color:"#ded3c0"}),!1,!1)}let Wn=ke?me:ee;for(let B of ke?[-1,1]:[1])for(let G=78;G<(ke?170:104);G+=7+a()*12)h.push(Wn.by(B,G,(ke&&B>0?34:24)+a()*4));for(let B=0;B<7;B++)h.push(T(201-a()*1.5,-12+B*4+a()*2));for(let B=0;B<9;B++)h.push(T(66+B*4.4+a()*3,ke?-66-a()*6:-46-a()*10));return ve.thin=B=>{for(let G of M)G.m.count=Math.ceil(G.at.length*(.25+.75*B))},ve}function nx({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:f,put:u,run:p,link:d,pipe:M,yellow:m,box:g,offOf:v,alongOf:w,later:b,woods:D,paintTree:A,cross:_,flagpole:E}){let W=[21.8,230.5],P=74/99.6,re=-66.6/99.6,ie=(L,T,F=0)=>e(W[0]+P*L-re*T,W[1]+re*L+P*T,F),oe=(L,T)=>(L-W[0])*-re+(T-W[1])*P,ve=Math.atan2(-re,P)*-1,Ne=(L,T)=>{let F=Math.atan2(L,T)/Jt,z=Math.hypot(L,T);return F>-46&&F<-9&&z>207+Math.max(0,F+20)*1.6&&z<330&&oe(L,T)<-13},Oe=(L,T={})=>s(L,{side:Dt,...T});{let F=new An(1300,1300,170,170);F.rotateX(-Math.PI/2),F.translate(0,0,-60);let z=F.attributes.position,ee=[],me=new Bt,Le=new Bt("#5f7236"),ce=new Bt("#7d7a45"),De=new Bt("#97928b"),ne=new Bt("#6b5239");for(let j=0;j<z.count;j++){let Te=z.getX(j),I=-z.getZ(j),H=Math.hypot(Te,I),Y=Math.atan2(Te,I)/Jt,le=H<212&&Math.abs(Y)<70||Math.max(Math.abs(Te),Math.abs(I))<60;z.setY(j,le?-.8:-.25),me.copy(Le).lerp(ce,a()*.9),(v(1,Te,I)>38&&w(1,Te,I)<175&&(I>-60||Te>40)||H>345&&Y<0&&Y>-75)&&me.lerp(ne,.55+a()*.4),Ne(Te,I)&&me.copy(De).multiplyScalar(.9+a()*.16),ee.push(me.r,me.g,me.b)}F.setAttribute("color",new Vt(ee,3)),F.computeVertexNormals();let fe=o(512,512,(j,Te)=>{j.fillStyle="#fff",j.fillRect(0,0,Te,Te);for(let I=0;I<9e3;I++)j.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],j.globalAlpha=.2+a()*.4,j.fillRect(a()*Te,a()*Te,1+a()*3,1+a()*3)});fe.wrapS=fe.wrapT=In,fe.repeat.set(30,30),n(F,new Qt({vertexColors:!0,map:fe,roughness:1}),!1).receiveShadow=!1}n(r([[ie(-420,-11,.06),ie(520,-11,.06),ie(520,11,.06),ie(-420,11,.06)]]),Oe("#6e6e73"),!1);{let L=[];for(let T=-300;T<420;T+=26)L.push([ie(T,-.25,.12),ie(T+12,-.25,.12),ie(T+12,.25,.12),ie(T,.25,.12)]);n(r(L),Oe("#cfc27a"),!1)}{let L=[],T=[];for(let F of[-250,-150,-58,34,200])L.push([ie(F,14,16),.9,32,.9,0]),T.push([ie(F,14,29),7,.5,.5,ve+Math.PI/2]);f(new Wt(.42,.55,1,7),s("#6d5a48"),L),f(g,s("#5d4c3d"),T)}{let L=[];for(let z=-45;z<=45;z+=3)L.push(e(...t(l(z)+.3,z)));p(L,4,m,.34);let T=[],F=(z,ee)=>e(...t(l(z)-.1,z),ee);for(let[z,ee]of[[-12,-4],[-2.4,14.6]])for(let me=0,Le=6;me<Le;me++){let ce=pn(z,ee,me/Le),De=pn(z,ee,(me+1)/Le);T.push([F(ce,.25),F(De,.25),F(De,3.75),F(ce,3.75)])}n(r(T),Oe("#1d5f45",{roughness:.85}),!0),f(new Wt(1,1,1,7),M,[-4,-3.2,-2.4].map(z=>[F(z,2.3),.24,4.6,.24]))}p([e(...t(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,M,.22),p([e(...t(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,M,.22);{let L=[h(-1,14,27),e(-15,-20),e(12,-20),h(1,14,24)],T=s("#8a7862");p(L,14,M,.22),p(L,7,M,.16),b.push(n(r([[e(-15,-20,14),e(12,-20,14),e(12,-15.5,18),e(-15,-15.5,18)]],()=>[0,0,9,2]),d,!1,!1));for(let F=0;F<3;F++){let z=L[F].clone().lerp(L[F+1],.5),ee=L[F+1].clone().sub(L[F]);z.y=.5,u(z,ee.length(),1,.5,-Math.atan2(ee.z,ee.x),T)}n(r([[e(-13,-20.3,1.4),e(9.5,-20.3,1.4),e(9.5,-20.3,6.2),e(-13,-20.3,6.2)]]),Oe("#174f3a",{roughness:1}),!0)}b.push(u(e(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[L,T,F,z]of[[-1,17,39,24],[1,14,34,20]]){let ee=(j,Te,I)=>h(L,j,Te,I),me=z+9,Le=s("#1f3a2c"),ce=(j,Te,I,H,Y,le)=>[ee(j,I,Y),ee(Te,H,Y),ee(Te,H,le),ee(j,I,le)],De=Math.PI/2-L*Math.PI/4;L<0?n(r([ce(T,F,me,me,.6,6.6),ce(T,T,z,me,.6,6.8),ce(F,F,z+3,me,.6,6.8)]),Oe("#1f7152",{roughness:.9}),!0):n(r([ce(T,T,z,me,0,7),ce(F,F,z,me,0,7)],()=>[0,0,3,2.3]),d,!1,!1),n(r([[ee(T-1.4,z-2,8.8),ee(F+1.4,z-2,8.8),ee(F+1.4,me+1,7.3),ee(T-1.4,me+1,7.3)]]),Oe("#33423b"),!0),n(r([ce(T-1.4,F+1.4,z-2,z-2,7.7,8.7),ce(T-1.4,F+1.4,me+1,me+1,6.4,7.25)]),Oe("#1a2f24"),!1),n(r([ce(T-1.4,F+1.4,z-2.05,z-2.05,8.68,8.92)]),Oe("#c9d2cf"),!1),u(ee((T+F)/2,me-1.6,1.7),F-T-2,.25,1.4,De,s("#b9bdb8")),u(ee((T+F)/2,me-.3,3),F-T,.5,.3,De,Le),u(ee((T+F)/2,z,.5),F-T,1,.4,De,Le);let ne=[],fe=4;for(let j=0;j<=fe;j++)for(let Te of[z,me])ne.push([ee(pn(T+.3,F-.3,j/fe),Te,Te===z?3.8:3.4),.5,Te===z?7.6:6.8,.5,De]);f(g,Le,ne);for(let j=0;j<=fe;j++)for(let Te of[-1,1]){let I=pn(T+.3,F-.3,j/fe),H=ee(I,z,5.6),Y=ee(vn(I+Te*2.3,T,F),z,7.7),le=H.distanceTo(Y);if(le<2.4)continue;let de=n(new Wt(.2,.2,le,5),Le,!1);de.position.copy(H).lerp(Y,.5),de.quaternion.setFromUnitVectors(new Q(0,1,0),Y.clone().sub(H).normalize())}if(n(r([ce(T,F-3.5,z,z,1,6.6)],()=>[0,0,6,1.9]),d,!1,!1),n(new Wt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(ee(F-2,z+3,1.5)),L<0){let j=o(256,64,(H,Y,le)=>{H.fillStyle="#e9ebe6",H.fillRect(0,0,Y,le),H.fillStyle="#2a62b8",H.font="bold 50px Arial",H.textAlign="center",H.textBaseline="middle",[..."HOME"].forEach((de,Se)=>H.fillText(de,Y*(.16+Se*.227),le/2+3))}),Te=z-2.15,I=(T+F)/2;n(r([[ee(I+3,Te,7.5),ee(I-3,Te,7.5),ee(I-3,Te,8.65),ee(I+3,Te,8.65)]],()=>[1,0,0,1]),new Kt({map:j,side:Dt}),!1,!1)}}let Pe=(L,T,F,z,ee)=>{let me=[],Le=[];for(let ce=0;ce<5;ce++)me.push([L(0,ce*2.3,1.2+ce*1.25-(z==="#f0f2f0"?.3:0)),F,z==="#f0f2f0"?.9:.28,1.5,T]),Le.push([L(0,ce*2.3-1.1,.5+ce*1.2),F,.2,.9,T]);f(g,s(z,{roughness:.5}),me);for(let ce of[-F/2+.2,F/2-.2])for(let De=0;De<5;De++)Le.push([L(ce,De*2.3,(4+De*1.25)/2),.18,4+De*1.25,.18,T]);Le.push([L(0,10.4,9.2),F,.2,.2,T],[L(0,10.4,7.6),F,.2,.2,T]),f(g,s(z==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),Le);for(let ce=0;ce<5;ce++)for(let De=1.5-F/2;De<F/2;De+=2.4)a()<ee&&c.push(L(De,ce*2.3,1.2+ce*1.25))};for(let[L,T,F]of[[-1,66,33],[1,52,30]])Pe((z,ee,me)=>h(L,T+z,F+ee,me),Math.PI/2-L*Math.PI/4,17,"#2b63c9",.45);{let L=16.3*Jt;Pe((T,F,z)=>{let[ee,me]=t(l(-16.3)+5+F,-16.3);return e(ee+T*Math.cos(L),me+T*Math.sin(L),z)},L,22,"#f0f2f0",.3)}E(...t(214,-8.3),27);{let[L,T]=t(200,-2.2),F=2.2*Jt,z=s("#e6e9e4");u(e(L,T,4.4),17,8.8,11,F,s("#23402f")),u(e(L,T,9),19,.5,13,F,z),u(e(L+4,T-5.6,5.4),4.6,3,.3,F,s("#141a17")),u(e(L-4.6,T-5.6,3.6),3,6.8,.3,F,z)}{let L=[];for(let F=-40;F<-20;F+=1.9+a()*2.4){let z=1.5+a()*1.7;L.push([e(...t(l(F)+11+a()*5,F),z*.35),z*1.3,z*.85,z,a()*3])}f(new Ti(1,0),s("#96938c",{flatShading:!0}),L);let T=s("#6b5a49");for(let F of[-35.5,-27]){let z=e(...t(l(F)+23,F)),ee=-F*Jt,me=Math.cos(ee),Le=Math.sin(ee),ce=(De,ne)=>z.clone().add(new Q(De*Le,ne,De*me));u(ce(0,2.5),6,.25,2.5,ee,T),u(ce(2.3,1.5),6,.2,.9,ee,T),u(ce(-2.3,1.5),6,.2,.9,ee,T),u(ce(0,1.2),4.4,2.3,.3,ee,T)}}{let[L,T]=t(187,-48.5);u(e(L,T,4),4.2,8,4.2,.6,s("#e9ecea")),u(e(L,T,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let ke=(L,T,F,z,ee,me,Le,ce=.32)=>{let De=new Cn;De.position.copy(L),De.rotation.y=ee;let ne=new Nt(g,me);ne.scale.set(T,z,F),ne.position.y=z/2,ne.castShadow=!0,De.add(ne);let fe=(le,de,Se)=>new Q(le,de,Se),j=T/2+1,Te=F/2+1,I=z+T*ce,H=new Nt(r([[fe(-j,z,Te),fe(-j,z,-Te),fe(0,I,-Te),fe(0,I,Te)],[fe(j,z,-Te),fe(j,z,Te),fe(0,I,Te),fe(0,I,-Te)]]),Le);H.castShadow=!0;let Y=new Nt(r([[fe(-T/2,z,F/2),fe(T/2,z,F/2),fe(0,I-.4,F/2),fe(0,I-.4,F/2)],[fe(-T/2,z,-F/2),fe(T/2,z,-F/2),fe(0,I-.4,-F/2),fe(0,I-.4,-F/2)]]),me);return De.add(H,Y),i.add(De),De},N=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],q=new Kt({color:"#39434d"}),ge=s("#f7f7f3"),se=[[],[]];N.forEach(([L,T,F,z,ee,me,Le],ce)=>{let De=ke(ie(L,T),ee,me,Le,ve+(ce%2?0:Math.PI/2),Oe(F),Oe(z),.3);for(let ne of[-1,1])for(let fe of[-1,0,1])for(let j of["z","x"]){let Te=fe*(j==="z"?ee:me)*.31;for(let[I,H,Y]of[[se[0],1,.16],[se[1],.74,.26]]){let le=new On;le.scale.set(j==="z"?3.4*H:Y,4.6*(H+.06),j==="z"?Y:3.4*H),le.position.set(j==="z"?Te:ne*(ee/2+.05),Le*.55,j==="z"?ne*(me/2+.05):Te),De.add(le),I.push(le)}}}),[ge,q].forEach((L,T)=>{i.updateMatrixWorld(!0);let F=se[T],z=new jn(g,L,F.length);F.forEach((ee,me)=>z.setMatrixAt(me,ee.matrixWorld)),i.add(z)});{let L=ke(ie(122,32),22,44,9,ve+Math.PI/2,Oe("#d9d8cf"),Oe("#8a938f"),.2),T=(F,z,ee,me,Le,ce,De)=>{let ne=new Nt(g,De);ne.scale.set(F,z,ee),ne.position.set(me,Le,ce),L.add(ne)};for(let F of[-1,1])T(.3,7,11,F*11.1,3.6,-14,ge),T(.3,7.4,24,F*11.1,3.8,7,s("#2a2d30"))}{let L=(T,F,z,ee,me)=>{let Le=new Cn;Le.position.copy(e(T,F)),Le.rotation.y=me;let ce=o(1024,256,(Y,le,de)=>{Y.fillStyle="#cbbd9f",Y.fillRect(0,0,le,de),Y.fillStyle="rgba(90,75,50,.12)";for(let Se=0;Se<de;Se+=7)Y.fillRect(0,Se,le,1.5);for(let Se=0;Se<14;Se++)for(let C=0;C<3;C++){let pe=(Se+.32)*le/14,Xe=(C+.24)*de/3;Y.fillStyle="#f3f0e6",Y.fillRect(pe-3,Xe-3,32,46),Y.fillStyle=(Se*5+C*3)%7<2?"#ffdf9e":"#3a4650",Y.fillRect(pe,Xe,26,40)}}),De=new Qt({map:ce,roughness:.9}),ne=Oe("#3f444c"),fe=new Nt(g,De);fe.scale.set(z,30,ee),fe.position.y=15,Le.add(fe);let j=(Y,le,de)=>new Q(Y,le,de),Te=z/2+2,I=ee/2+2,H=z/2-ee*.42;Le.add(new Nt(r([[j(-Te,30,I),j(Te,30,I),j(H,46,0),j(-H,46,0)],[j(Te,30,-I),j(-Te,30,-I),j(-H,46,0),j(H,46,0)],[j(Te,30,I),j(Te,30,-I),j(H,46,0),j(H,46,0)],[j(-Te,30,-I),j(-Te,30,I),j(-H,46,0),j(-H,46,0)]]),ne)),i.add(Le)};L(-12,-185,118,56,.16),L(-205,-330,118,56,-.3)}let Fe=["oak","bare","bare","bare","pine","pine"].map(L=>({k:L,l:[],m:new Kt({map:A(L),alphaTest:.32,side:Dt,color:L==="pine"?"#aebba9":"#c4c2c0"})})),k=(L,T,F,z,ee)=>{let me=Math.atan2(L,T)/Jt,Le=Math.hypot(L,T);if(!ee){if(Ne(L,T)||Math.abs(oe(L,T))<20||Math.abs(me)<=46&&Le<l(vn(me,-45,45))+34||T>-150&&Le<190&&Math.abs(L)<(T+126)*.6+26||L<0&&v(-1,L,T)<90&&w(-1,L,T)>-20&&w(-1,L,T)<235)return;for(let[j,Te]of[...N,[122,32]]){let I=ie(j,Te);if(Math.hypot(I.x-L,-I.z-T)<34)return}if(Le<62||Math.abs(L+12)<92&&T<-128&&T>-260||Math.hypot(L+205,T+330)<90||L<-40&&T<-20&&T>-300&&a()<.85)return;let ne=v(1,L,T),fe=w(1,L,T);if(fe>10&&fe<160&&ne>-5&&ne<45)return}let ce=z?4+(a()<.5?0:1):Math.floor(a()*4),De=z?.5:.72;Fe[ce].l.push([e(L,T,-.5),F*De,F,F*De,a()*6])};for(let[L,T,F,z]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])k(...t(L,T),F,z,!0);for(let L=140;L>-60;L-=13)for(let T of[47,66,90,118]){let F=h(1,L+a()*9,T+a()*9);k(F.x,-F.z,46+a()*24,a()<.55)}for(let L=-62;L<-13;L+=1.5)for(let T of[348,372,398])k(...t(T+a()*14,L+a()),44+a()*18,a()<.55);for(let L=0;L<480;L++){let T=a()*360-180,F=80+a()**.7*330;T<-52&&T>-118&&F<300||T>-52&&T<3&&F<335||T>=3&&T<62&&a()<.35||k(...t(F,T),36+a()*20,a()<(T>60?.4:.12))}for(let L of Fe){let T=f(_,L.m,L.l);T&&(T.renderOrder=1,T.frustumCulled=!1,D.push({m:T,at:L.l.map(F=>F[0]),was:L.l.map((F,z)=>{let ee=new Yt;return T.getMatrixAt(z,ee),ee})}))}{let L=o(4096,256,(F,z,ee)=>{F.clearRect(0,0,z,ee);for(let[me,Le,ce]of[[110,.9,.5],[170,.72,.22]]){for(let De=0;De<me;De++){let ne=ee*Le*(.72+a()*.28),fe=a()*z;F.drawImage(Fe[a()<.28?4:Math.floor(a()*4)].m.map.image,fe-ne*.36,ee-ne,ne*.72,ne)}F.globalCompositeOperation="source-atop",F.fillStyle=`rgba(166,162,164,${ce})`,F.fillRect(0,0,z,ee),F.globalCompositeOperation="source-over"}});L.wrapS=In;let T=new Nt(new Wt(455,455,72,72,1,!0),new Kt({map:L,side:Sn,transparent:!0,alphaTest:.3}));L.repeat.x=2,T.position.y=33,i.add(T)}for(let L=84;L<170;L+=6+a()*11)c.push(h(-1,L,(L>98?38:31)+a()*4));for(let L=66;L<108;L+=7+a()*9)c.push(h(1,L,28+a()*4));for(let[L,T]of[[-25,197],[-31,195],[-5.5,193]])c.push(e(...t(T,L)))}function ix(i,e){let t=new Bl({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=Vn,t.toneMapping=yo,t.toneMappingExposure=1.12,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1;let n=new qr,s=new $n(40,1.78,.5,2600),r=Of(e.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:e.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},e.colors),a=!!e.own,l=e.own===2,c=e.own===3,h=e.own===4,f=l||h?46:c?40:a?50:e.base*.67;n.fog=a?new ur("#c9b9a8",260,1300):new ur("#6a5577",300,1500);let u=e.wall,p=x=>{let V=vn(x,-45,45),U=0;for(;U<u.length-2&&V>u[U+1].d;)U++;let te=u[U],$=u[U+1],[ae,ye]=an(te.r,te.d),[xe,Ze]=an($.r,$.d),[ct,zt]=an(1,V);return(ae*(Ze-ye)-ye*(xe-ae))/(ct*(Ze-ye)-zt*(xe-ae))},d=(x,V,U,te=!0)=>{let $=new Nt(x,V);return $.castShadow=!!U,$.receiveShadow=te,n.add($),$},M=(x,V={})=>new Qt({color:x,roughness:.85,...V}),m=(x,V)=>{let U=[],te=[];x.forEach((ae,ye)=>{let xe=V?V(ye):[0,0,1,1],Ze=[[xe[0],xe[1]],[xe[2],xe[1]],[xe[2],xe[3]],[xe[0],xe[3]]];for(let ct of[0,1,2,0,2,3])U.push(ae[ct].x,ae[ct].y,ae[ct].z),te.push(...Ze[ct])});let $=new dn;return $.setAttribute("position",new Vt(U,3)),$.setAttribute("uv",new Vt(te,2)),$.computeVertexNormals(),$},g={value:1};if(n.add(new Nt(new _n(1900,32,20),new gi({uniforms:{dusk:g},side:Sn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(a?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!a){let x=[];for(let U=0;U<420;U++){let te=r()*6.283,$=.32+r()*1.1;x.push(Math.cos(te)*Math.cos($)*1700,Math.sin($)*1700,Math.sin(te)*Math.cos($)*1700)}let V=new dn;V.setAttribute("position",new Vt(x,3)),n.add(new Rs(V,new ls({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!a){let x=Math.round(130*(e.city??1)),V=Math.round(x*1.6),U=ti(256,512,(ae,ye,xe)=>{ae.fillStyle="#000",ae.fillRect(0,0,ye,xe);for(let Ze=6;Ze<xe;Ze+=9)for(let ct=4;ct<ye;ct+=11)r()<.27&&(ae.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],ae.globalAlpha=.15+r()**2*.85,ae.fillRect(ct,Ze,5,4))}),te=new jn(new ln(1,1,1),new Qt({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:U,emissiveIntensity:.7}),Math.max(1,V)),$=new Yt;for(let ae=0;ae<V;ae++){let ye=ae<x?-85+r()*170:95+r()*170,xe=620+r()*420,Ze=22+r()**2.4*(e.city==null?105:40+100*e.city),[ct,zt]=an(xe,ye);$.compose(Lt(ct,zt,Ze/2-4),new Hn().setFromAxisAngle(new Q(0,1,0),r()*.5),new Q(28+r()*42,Ze,28+r()*42)),te.setMatrixAt(ae,$)}V&&n.add(te)}n.add(a?new vr("#bcd2ff","#6b5a3c",1.05):new vr("#8fa8ee","#2b3a22",.62));let v=new Ls(a?"#ffe2b4":"#fff4dc",a?3:2.7);v.position.copy(a?Lt(-190,-40,190):Lt(70,-70,260)),v.target.position.copy(Lt(0,105)),v.castShadow=!0,v.shadow.mapSize.set(2048,2048),v.shadow.bias=-4e-4,v.shadow.normalBias=.35,Object.assign(v.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(v,v.target);let w=new Ls("#dfeaff",.9);w.position.copy(Lt(-150,40,120)),n.add(w);let b=new Ls("#cfe0ff",.8);b.position.copy(Lt(30,330,120)),n.add(b);let D=(x,V)=>{let[U,te]=an((x<0?u[0]:u.at(-1)).r*V,45*x),$=1-Math.min(1,V*V);return{x:U,y:te,nx:x*Math.SQRT1_2,ny:-Math.SQRT1_2,u:$,o:9+17*$,b:x>0?135:225}},A=[];{let x=(V,U)=>({...D(V,1.02),nx:Math.sin(U*Jt),ny:Math.cos(U*Jt),b:U,corner:!0});for(let V of[54,70,86,102,118])A.push(x(1,V));for(let V=1.02;V>.03;V-=.11)A.push(D(1,V));for(let V=135;V<=225;V+=7.5)A.push({x:0,y:0,nx:Math.sin(V*Jt),ny:Math.cos(V*Jt),u:1,o:26,b:V});for(let V=.03;V<1.03;V+=.11)A.push(D(-1,V));for(let V of[242,258,274,290,306])A.push(x(-1,V))}let _=-150,E=-50,W=300,P=e.base,re=ti(2048,2048,(x,V)=>{let U=V/W,te=(Ve,ot)=>[(Ve-_)*U,V-(ot-E)*U],$=(Ve,ot)=>{x.beginPath(),Ve.forEach((We,Rt)=>x[Rt?"lineTo":"moveTo"](...te(...We))),x.closePath(),ot&&(x.fillStyle=ot,x.fill())},ae=(Ve,ot,We,Rt)=>{x.beginPath(),x.arc(...te(Ve,ot),We*U,0,6.2832),x.fillStyle=Rt,x.fill()},ye=h?"#a3988a":l?"#77777b":c?"#6d6e69":a?"#96765f":"#8f5d3a",xe=Ve=>{let ot=[];for(let We=-45;We<=45;We+=.5)ot.push(an(p(We)-Ve,We));return ot};x.fillStyle=l?"#62743a":a?"#6f573b":"#23401f",x.fillRect(0,0,V,V),a&&!l&&x.clearRect(0,0,V,V);let Ze=Ve=>A.filter(ot=>!ot.corner).map(ot=>{let We=Math.max(0,ot.o-Ve);return[ot.x+ot.nx*We,ot.y+ot.ny*We]});if(!h)if(l){$([...Array.from({length:23},(ot,We)=>an(212+Math.max(0,We*2-34)*1.2,We*1.6-46)),an(330,-10),an(360,-46)],"#97928b");let Ve=(ot,We,Rt)=>[(ot*We+ot*Rt)*Math.SQRT1_2,(We-Rt)*Math.SQRT1_2];$([[0,0],...xe(0)],"#5d7a33"),$([[0,0],Ve(-1,0,4),Ve(-1,42,17),Ve(-1,44,24),[-22,-16],[-14,-19],[12,-19],Ve(1,16,20),Ve(1,36,20),Ve(1,32,14),Ve(1,8,9)],ye),x.strokeStyle=ye,x.lineJoin="round",x.lineWidth=4*U,x.stroke()}else if(a){let Ve=(He,St,Ot)=>[(He*St+He*Ot)*Math.SQRT1_2,(St-Ot)*Math.SQRT1_2],ot=c?{[-1]:[[200,5.5],[1,25.4]],1:[[200,25],[1,28]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},We=c?11:14,Rt=-25;$([...xe(-1),...ot[1].map(He=>Ve(1,...He)),[We,Rt],[-We,Rt],...ot[-1].reverse().map(He=>Ve(-1,...He))],"#4b6b2c"),$(c?[Ve(1,48,27.2),Ve(1,1,27.9),[We,Rt],[-We,Rt],Ve(-1,1,25.2),Ve(-1,51,20.2),[0,60]]:[Ve(1,68,17.8),Ve(1,4,25.8),[We,Rt],[-We,Rt],Ve(-1,4,25.8),Ve(-1,75,17.8),[0,60]],ye),c&&ae(0,43,58,ye)}else $([...xe(-1),...Ze(-3)],ye),$([[0,0],...Ze(7).filter((Ve,ot,We)=>ot&&ot<We.length-1)],"#356b26"),$([[0,0],...xe(8)],"#356b26");h&&Ff({poly:$,disc:ae,F3:(Ve,ot,We)=>[(Ve*ot+Ve*We)*Math.SQRT1_2,(ot-We)*Math.SQRT1_2],arcAt:xe,g:x,pol:an,dirt:ye}),x.save(),$([[0,0],...xe(a?0:8)]),x.clip(),a&&(x.globalAlpha=.28),x.translate(...te(0,0)),x.rotate(-Math.PI/4);for(let Ve=-40;Ve<40;Ve++)for(let ot of[0,1]){x.fillStyle=Ve&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let We=9.5*U;ot?x.fillRect(Ve*We,-400*U,We,800*U):x.fillRect(-400*U,Ve*We,800*U,We)}x.restore(),x.save();{let Ve=1.7*Math.SQRT1_2,[ot,We]=an(P*2.4,45);$([[0,-1.7/Math.SQRT1_2],[-ot-Ve,We-Ve],[0,P*3.6],[ot+Ve,We-Ve]])}x.clip(),h||(l?ae(0,46,50,ye):c?ae(0,43,58,ye):a?ae(0,50,59,ye):ae(0,P*.67,P*1.055,ye)),x.restore();let ct=4.4;if(!h){c||$([[0,ct*1.5],an(P-ct*.6,41.6),[0,P*1.414-ct*1.1],an(P-ct*.6,-41.6)],l?"#4f7d2e":a?"#4f702f":"#3a7229"),ae(0,0,l||c?12:a?10:8.2,ye),x.strokeStyle=ye,x.lineWidth=3.4*U;for(let Ve of[-1,1])x.beginPath(),x.moveTo(...te(0,0)),x.lineTo(...te(...an(P,45*Ve))),x.stroke(),ae(Ve*14,-10,1.8,ye);l&&$([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),c?(x.strokeStyle="rgba(240,238,230,.55)",x.lineWidth=.3*U,x.beginPath(),x.arc(...te(0,f),8*U,0,6.2832),x.stroke()):ae(0,f,a?5.6:4.4,l?"#8e8e93":a?"#9d7d66":"#96633f")}if(h){let Ve=[4.3,.33,3.3,6.4,.71],ot=Math.max(2.6,.34*U);x.strokeStyle="#f4f1e8",x.lineWidth=ot;for(let We of[-1,1])x.beginPath(),x.moveTo(...te(We*Ve[0],Ve[0])),x.lineTo(...te(...an(p(45*We),45*We))),x.stroke(),x.strokeRect(...te(We>0?.71+Ve[1]:-.71-Ve[1]-Ve[2],Ve[4]+Ve[3]/2),Ve[2]*U,Ve[3]*U)}else{x.lineWidth=Math.max(2.4,.28*U),x.strokeStyle="#f4f1e8";for(let Ve of[-1,1])x.beginPath(),x.moveTo(...te(Ve*1.6,1.6)),x.lineTo(...te(...an(p(45*Ve),45*Ve))),x.stroke(),x.lineWidth=1.7,x.strokeRect(...te(Ve>0?.7:-2.7,1.6),2*U,3.1*U),x.lineWidth=Math.max(2.4,.28*U)}let zt=x.getImageData(0,0,V,V),Et=zt.data,ft=5;for(let Ve=0;Ve<Et.length;Ve+=4){ft=ft*16807%2147483647;let ot=ft%100/100-.5,We=Et[Ve]>Et[Ve+1]?17:26;Et[Ve]+=ot*We,Et[Ve+1]+=ot*We,Et[Ve+2]+=ot*We*.7}x.putImageData(zt,0,0);for(let Ve=0;Ve<260;Ve++){let[ot,We]=[_+r()*W,E+r()*W],Rt=(4+r()*16)*U,[He,St]=te(ot,We),Ot=x.createRadialGradient(He,St,0,He,St,Rt);Ot.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Ot.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=Ot,x.fillRect(He-Rt,St-Rt,2*Rt,2*Rt)}}),ie=ti(256,256,(x,V)=>{let U=x.createImageData(V,V);for(let te=0;te<U.data.length;te+=4){let $=90+r()*165;U.data[te]=U.data[te+1]=U.data[te+2]=$,U.data[te+3]=255}x.putImageData(U,0,0)});ie.wrapS=ie.wrapT=In,ie.repeat.set(70,70),ie.colorSpace=Ci;{let x=new An(W,W);x.rotateX(-Math.PI/2);let V=d(x,new Qt({map:re,bumpMap:ie,bumpScale:1.1,roughness:.96}));V.position.copy(Lt(_+W/2,E+W/2)),a&&(V.material.transparent=!0,V.material.alphaTest=.5);let U=new Qi(1500,40);U.rotateX(-Math.PI/2),d(U,M(l?"#4b6a2c":a?"#6d5238":"#161d29",{roughness:1})).position.y=c?-23:l?-1.4:a?-12:-.6}{let x=d(new _n(4.4,28,10,0,7,0,1.2),M(h?"#b0a596":l?"#8e8e93":a?"#9d7d66":"#96633f",{bumpMap:ie,bumpScale:1}),!1);x.scale.set(1,.09,1),x.position.copy(Lt(0,f,c?-1:-.1)),d(new ln(1,.12,.3),M("#fff"),!1).position.copy(Lt(0,f,c?.07:.42));for(let[U,te]of[an(P,45),[0,P*1.414],an(P,-45)]){let $=d(new ln(.9,.22,.9),M("#fff",{roughness:.5}),!0);$.position.copy(Lt(U,te,.12)),$.rotation.y=Math.PI/4}d(new Wt(.62,.62,.06,5),M("#fff"),!1).position.copy(Lt(0,.2,.06))}let oe=ti(2048,512,(x,V,U)=>{x.fillStyle=o.wall,x.fillRect(0,0,V,U);for(let xe=0;xe<26;xe++)for(let Ze=0;Ze<4;Ze++)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,x.fillRect(xe*V/26,Ze*U/4,V/26,U/4),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=2,x.strokeRect(xe*V/26,Ze*U/4,V/26,U/4);for(let xe=0;xe<500;xe++){let Ze=r()*V,ct=U*.35+r()*U*.6;x.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,x.beginPath(),x.arc(Ze,ct,1.5+r()*3,0,6.2832),x.fill()}let te=V*.26,$=V*.48,ae=U*.56,ye=U*.38;x.fillStyle="#123524",x.fillRect(te,ae,$,ye),x.strokeStyle="#d9e3da",x.lineWidth=3,x.strokeRect(te,ae,$,ye),x.font="bold 40px Arial",x.textAlign="center",x.textBaseline="middle";for(let xe=0;xe<3;xe++){x.fillStyle="#e8eee6",x.textAlign="left",x.fillText(["INNING","GUEST","HOME"][xe],te+24,ae+ye*(xe+.5)/3+2),x.textAlign="center";for(let Ze=0;Ze<12;Ze++){let ct=te+254+Ze*58+(Ze>8?22:0),zt=ae+ye*(xe+.5)/3;x.fillStyle="#0b2417",x.fillRect(ct-25,zt-25,50,50),x.fillStyle=xe?"#f4f6f0":"#f7c948",x.fillText(xe?Ze<6?String([0,1,0,2,0,0,0,3,0,0,1,0][Ze+xe*6-6]):Ze>8?String([[3,7,0],[4,8,1]][xe-1][Ze-9]):"":Ze<9?String(Ze+1):"RHE"[Ze-9],ct,zt+2)}}x.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([xe,Ze,ct,zt],Et)=>{let ft=ae+ye*(Et+.5)/3;x.fillStyle="#e8eee6",x.textAlign="right",x.fillText(xe,te-122,ft+2);for(let Ve=0;Ve<Ze;Ve++)x.fillStyle=Ve<zt?ct:"#0b2417",x.beginPath(),x.arc(te-98+Ve*32,ft,11,0,6.2832),x.fill()})}),ve=ti(512,128,(x,V,U)=>{x.fillStyle=o.wall,x.fillRect(0,0,V,U);for(let te=0;te<8;te++){let $=x.createLinearGradient(te*64,0,te*64+64,0);$.addColorStop(0,"rgba(0,0,0,.4)"),$.addColorStop(.12,"rgba(255,255,255,.09)"),$.addColorStop(.88,"rgba(0,0,0,.02)"),$.addColorStop(1,"rgba(0,0,0,.4)"),x.fillStyle=$,x.fillRect(te*64,0,64,U)}x.fillStyle=o.line,x.fillRect(0,0,V,9)});ve.wrapS=In;let Ne=e.boston?ti(2048,256,(x,V,U)=>{x.fillStyle=o.wall,x.fillRect(0,0,V,U);for(let $=0;$<9;$++)x.fillStyle=`rgba(${$&1?"0,0,0":"255,255,255"},.03)`,x.fillRect($*V/9,0,V/9,U),x.fillStyle="rgba(0,0,0,.28)",x.fillRect($*V/9,0,2,U);x.fillStyle="rgba(255,255,255,.10)",x.fillRect(0,0,V,10),x.fillStyle="rgba(0,0,0,.18)",x.fillRect(0,10,V,4),x.fillRect(0,U-14,V,14);let te=($,ae,ye,xe,Ze)=>{x.fillStyle="#16382b",x.fillRect($-6,ae-6,ye+12,xe+12),x.fillStyle=Ze,x.fillRect($,ae,ye,xe)};te(V*.47,U*.3,190,U*.7,"#24483a"),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=3;for(let $=1;$<6;$++)x.beginPath(),x.moveTo(V*.47,U*(.3+$*.7/6)),x.lineTo(V*.47+190,U*(.3+$*.7/6)),x.stroke();te(V*.78,U*.24,150,U*.76,"#2b5a48"),x.fillStyle="rgba(0,0,0,.4)",x.fillRect(V*.78+74,U*.24,3,U*.76),x.fillStyle="#f2efe2",x.font="bold 74px Arial",x.textAlign="center",x.textBaseline="middle",x.fillText(String(Math.round(u[1].r*(e.size||1))),V*.045,U*.62),x.fillText(String(Math.round(u[2].r*(e.size||1))),V*.945,U*.62);for(let $=0;$<260;$++)x.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,x.beginPath(),x.arc(r()*V,U*(.35+r()*.6),1.5+r()*2.5,0,6.2832),x.fill()}):null,Oe=(x,V,U,te,$=8)=>{x.fillStyle=te,x.fillRect(0,0,V,U);for(let ae=0,ye=0;ae<U;ae+=$,ye++)for(let xe=ye%2?-$*1.3:0;xe<V;xe+=$*2.6)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,x.fillRect(xe+1,ae+1,$*2.6-2,$-2),x.fillStyle="rgba(30,20,15,.35)",x.fillRect(xe,ae,$*2.6,1),x.fillRect(xe,ae,1,$)},Pe=e.tex?ti(512,256,(x,V,U)=>{if(Oe(x,V,U,"#8a4b38",14),e.tex==="ivy")for(let te=0;te<5200;te++){let $=r()*V,ae=r()**1.25*U;x.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],x.globalAlpha=.85,x.beginPath(),x.ellipse($,ae,3+r()*6,2+r()*4,r()*3,0,7),x.fill()}x.globalAlpha=1}):null;Pe&&(Pe.wrapS=In);let ke=x=>Pe&&(e.tex==="ivy"||u[x].d>=17);if(a||u.slice(0,-1).forEach((x,V)=>{let U=u[V+1],[te,$]=an(x.r,x.d),[ae,ye]=an(U.r,U.d),[xe,Ze]=an(x.r+1.1,x.d),[ct,zt]=an(U.r+1.1,U.d),Et=Math.hypot(ae-te,ye-$),ft=V===e.tall,Ve=e.boston&&(V===1||V===2)?V:0;if(d(m([[Lt(te,$,0),Lt(ae,ye,0),Lt(ae,ye,U.h0),Lt(te,$,x.h1)]],()=>Ve===2?[.12,0,.42,1]:[0,0,ft||Ve?1:Et/24,1]),new Qt({map:ft?oe:Ve?Ne:ke(V)?Pe:ve,roughness:ke(V)?.95:.72}),!0),d(m([[Lt(te,$,x.h1),Lt(ae,ye,U.h0),Lt(ct,zt,U.h0),Lt(xe,Ze,x.h1)]]),M(ft?"#a33428":Ve?"#5d9a80":o.line,{roughness:.6}),!1),Ve){let ot=(We,Rt)=>{let[He,St]=an(We.r+1.1,We.d);return Lt(He,St,Rt)};d(m([[ot(x,x.h1),ot(U,U.h0),ot(U,U.h0+1),ot(x,x.h1+1)]]),M("#3f8067",{side:Dt}),!1)}}),!h)for(let[x,V]of[[u[0],-1],[u.at(-1),1]]){let[U,te]=an(x.r,x.d),$=a?16:Math.max(24,x.h1+12);d(new Wt(.28,.28,$,10),M("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(Lt(U,te,$/2)),d(new An(1.4,$-9),new Qt({color:"#ffcf33",transparent:!0,opacity:.45,side:Dt}),!1).position.copy(Lt(U-V*.9,te,$/2+4))}let N=[],q=[],ge=[],se=N,Fe=[],k=[],L=0;function T(x,V,U=.86,te=se){for(let $=0;$<x.length-1;$++){let ae=x[$],ye=x[$+1],xe=(Et,ft,Ve)=>Lt(pn(Et[0],Et[2],ft),pn(Et[1],Et[3],ft),Ve),Ze=(Et,ft)=>pn(Et[4],Et[5],ft/V);ge.push([xe(ae,0,ae[6]||0),xe(ye,0,ye[6]||0),xe(ye,0,ye[4]),xe(ae,0,ae[4])]);for(let Et=0;Et<V;Et++){let ft=Et/V,Ve=(Et+1)/V,ot=Ze(ae,Et),We=Ze(ye,Et),Rt=Ze(ae,Et+1),He=Ze(ye,Et+1);te.push([xe(ae,ft,ot),xe(ye,ft,We),xe(ye,Ve,We),xe(ae,Ve,ot)],[xe(ae,Ve,ot),xe(ye,Ve,We),xe(ye,Ve,He+L),xe(ae,Ve,Rt+L)]);let St=xe(ae,ft+.45/V,ot),Ot=xe(ye,ft+.45/V,We),hn=Math.floor(St.distanceTo(Ot)/.98);for(let kn=0;kn<hn;kn++){let bn=(kn+.5)/hn;r()<U&&(kn+$*7)%21>1&&q.push(St.clone().lerp(Ot,bn))}}for(let[Et,ft]of[[ae,!$],[ye,$===x.length-2]])if(ft){let Ve=Et[4]>25?Et[4]-3:0;ge.push([xe(Et,0,Ve),xe(Et,1,Ve),xe(Et,1,Et[5]+1.5),xe(Et,0,Et[4]+1.5)])}let ct=Lt(ye[2],ye[3],ye[5]),zt=Lt(ae[2],ae[3],ae[5]);ae[7]!==0&&ge.push([Lt(ae[2],ae[3],0),zt,ct,Lt(ye[2],ye[3],0)])}}let F=[],z=(x,V)=>(V||[]).some(([U,te])=>x>U&&x<te);if(u.slice(0,-1).forEach((x,V)=>{let U=u[V+1],te=e.seats[V];if(!te)return;if(z((x.d+U.d)/2,e.berm)){let ye=Math.max(x.h1,U.h0)-.6,xe=(ct,zt,Et)=>{let[ft,Ve]=an(ct.r+zt,ct.d);return Lt(ft,Ve,Et)};F.push([xe(x,1,ye),xe(U,1,ye),xe(U,42,ye+13),xe(x,42,ye+13)],[xe(x,42,ye+13),xe(U,42,ye+13),xe(U,70,-1),xe(x,70,-1)]);let Ze=Math.round(xe(x,20,0).distanceTo(xe(U,20,0))*1.1);for(let ct=0;ct<Ze;ct++){let zt=r(),Et=4+r()*34,ft=xe(x,Et,0).lerp(xe(U,Et,0),zt);ft.y=ye-.5+Et/42*13,q.push(ft)}return}let $=Math.max(1,Math.round((U.d-x.d)/9)),ae=[];for(let ye=0;ye<=$;ye++){let xe=ye/$,[Ze,ct]=an(x.r,x.d),[zt,Et]=an(U.r,U.d),ft=pn(Ze,zt,xe),Ve=pn(ct,Et,xe),ot=Math.hypot(ft,Ve);ae.push([ft*(1+te[0]/ot),Ve*(1+te[0]/ot),ft*(1+te[1]/ot),Ve*(1+te[1]/ot),te[2],te[3]])}T(ae,Math.max(3,Math.round((te[1]-te[0])/3)))}),L=.65,!a){let x=!!e.boston,V=(He,St)=>A.map(Ot=>[Ot.x+Ot.nx*He(Ot),Ot.y+Ot.ny*He(Ot),Ot.x+Ot.nx*(He(Ot)+St),Ot.y+Ot.ny*(He(Ot)+St)]),U=A.filter(He=>!He.corner),te=(He,St,Ot)=>Lt(He.x+He.nx*St,He.y+He.ny*St,Ot),$=(He,St,Ot,hn,kn)=>He.slice(0,-1).map((bn,ks)=>{let Hi=He[ks+1];return[te(bn,bn.o+St(bn),Ot),te(Hi,Hi.o+St(Hi),Ot),te(Hi,Hi.o+hn(Hi),kn),te(bn,bn.o+hn(bn),kn)]}),ae=He=>36+10*He.u,ye=He=>()=>He,xe=(He,St)=>V(Ot=>Ot.o+44*He,44*(St-He)).map(Ot=>[...Ot,pn(2.4,23,He),pn(2.4,23,St),He?pn(2.4,23,He)-.4:0]);x?(T(xe(0,11/15),11,.88,Fe),T(xe(11/15,1),4,.86,k)):T(xe(0,1),15,.86),T(U.map(He=>{let St=He.o+ae(He);return[He.x+He.nx*St,He.y+He.ny*St,He.x+He.nx*(St+30),He.y+He.ny*(St+30),31,48,26]}),9,.74,x?Fe:se);let Ze=M(x?"#1c4a36":o.roof,{side:Dt,roughness:.7}),ct=ti(1024,64,(He,St,Ot)=>{He.fillStyle=x?"#16392b":"#1b2636",He.fillRect(0,0,St,Ot);for(let hn=0;hn<16;hn++){let kn=He.createLinearGradient(0,0,0,Ot),bn=r()<.8;if(kn.addColorStop(0,bn?"#e9b566":"#33475a"),kn.addColorStop(1,bn?"#6d4a26":"#1b2836"),He.fillStyle=kn,He.globalAlpha=.6+r()*.4,He.fillRect(hn*64+4,8,56,Ot-16),bn){He.fillStyle="#1a1410",He.globalAlpha=.7;for(let ks=0;ks<3;ks++)if(r()<.6){let Hi=hn*64+12+r()*40;He.beginPath(),He.arc(Hi,34,4,0,6.2832),He.fill(),He.fillRect(Hi-6,38,12,22)}}}He.globalAlpha=1});ct.wrapS=In;let zt=new Qt({map:ct,side:Dt,roughness:.3,emissive:"#fff",emissiveMap:ct,emissiveIntensity:.45}),Et=He=>ae(He)-.25;d(m($(U,Et,25.6,Et,32.4)),Ze,!1),d(m($(U,He=>ae(He)-.4,26.7,He=>ae(He)-.4,30),He=>[He/4,0,(He+1)/4,1]),zt,!1),d(m($(A,ye(44.1),22,ye(44.1),26)),Ze,!1);let ft=He=>ae(He)+9,Ve=He=>ae(He)+33;d(m($(U,ft,62,Ve,59)),Ze,!1),d(m($(U,ft,62,ft,64.4)),Ze,!1),d(m($(U,ft,64.4,Ve,60.5)),Ze,!1),d(m($(U,He=>ae(He)+30.4,47,He=>ae(He)+30.4,54)),Ze,!1);let ot=[];U.forEach((He,St)=>{if(!(St%2))for(let[Ot,hn,kn]of[[ae(He)+24,44,60.4],[40,0,27]])ot.push([te(He,He.o+Ot,(hn+kn)/2),.9,kn-hn,.9])});{let He=new jn(new ln(1,1,1),Ze,ot.length),St=new Yt;ot.forEach(([Ot,hn,kn,bn],ks)=>He.setMatrixAt(ks,St.compose(Ot,new Hn,new Q(hn,kn,bn)))),n.add(He)}let We=U.filter(He=>He.b>146&&He.b<214),Rt=He=>ae(He)+13;d(m($(We,Rt,41.5,Rt,45)),Ze,!1),d(m($(We,Rt,45,He=>Rt(He)-1.6,54),He=>[He/8,0,(He+1)/8,1]),zt,!1),d(m($(We,He=>Rt(He)-1.7,54,He=>Rt(He)-1.7,62.2)),Ze,!1);for(let He of[We[0],We.at(-1)])d(m([[te(He,He.o+Rt(He),41),te(He,He.o+Rt(He)+18,41),te(He,He.o+Rt(He)+18,62),te(He,He.o+Rt(He)-1.6,62)]]),Ze,!1);for(let He of[-1,1]){let St=(He<0?u[0]:u.at(-1)).r,Ot=[.2,.27,.34,.41].map(hn=>D(He,hn));d(m($(Ot,ye(-3),0,ye(-3),3.1)),M("#0a0f14",{side:Dt}),!1),d(m([...$(Ot,ye(-3.4),3.1,ye(2),3.9),...$(Ot,ye(-3.4),2.5,ye(-3.4),3.15)]),M(x?"#1f5a40":o.wall,{side:Dt,roughness:.6}),!0);for(let hn of[Ot[0],Ot[3]])d(m([[te(hn,hn.o-3.2,0),te(hn,hn.o+1,0),te(hn,hn.o+1,3.6),te(hn,hn.o-3.2,3.1)]]),Ze,!1)}}F.length&&d(m(F),M("#33601f",{side:Dt,bumpMap:ie,bumpScale:.6}),!1);for(let[x,V]of[[Fe,"#8e2430"],[k,"#23406b"]])x.length&&d(m(x),M(V,{side:Dt,roughness:.8}),!0);N.length&&d(m(N),M(o.seat,{side:Dt,roughness:.8}),!0),ge.length&&d(m(ge),M(e.boston?"#1f5a42":"#2b3a47",{side:Dt}),!0);let ee=new li(new Q(0,1,0),1e5),me=a?tx({S:n,V:Lt,pol:an,add:d,std:M,sheet:m,paper:ti,rnd:r,spec:e,fence:p,people:q}):null,Le={value:0},ce={value:0},De=x=>(x.onBeforeCompile=V=>{V.uniforms.hype=Le,V.uniforms.clock=ce,V.vertexShader=`uniform float hype;uniform float clock;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},x);for(let x=q.length-1;x>0;x--){let V=Math.floor(r()*(x+1));[q[x],q[V]]=[q[V],q[x]]}let ne=q.length,fe=new ho([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(x=>new ut(...x)),7),j=new _n(.24,7,5),Te=new Yt,I=new Bt,H=e.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],Y=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],le=De(M("#fff")),de=De(M("#fff",{roughness:.7})),Se=x=>{let V=new jn(fe,le,x.length),U=new jn(j,de,x.length);return x.forEach((te,$)=>{let ae=.88+r()*.26,ye=a?1.5:1,xe=a?2.5:1,Ze=te.x+(r()-.5)*.3;Te.makeScale(ae*ye,ae*xe,ae*ye).setPosition(Ze,te.y+(a?1.5:.85)*ae,te.z),V.setMatrixAt($,Te),V.setColorAt($,I.set(H[Math.floor(r()*H.length)]).multiplyScalar(.75+r()*.4)),Te.makeScale(ae*ye,ae*ye,ae*ye).setPosition(Ze,te.y+(a?3.15:1.62)*ae,te.z),U.setMatrixAt($,Te),U.setColorAt($,I.set(Y[Math.floor(r()*5)]))}),V.receiveShadow=U.receiveShadow=!0,V.frustumCulled=U.frustumCulled=!1,n.add(V,U),{n:x.length,m:[V,U]}},C=[Se(q.filter(x=>x.z<=60)),Se(q.filter(x=>x.z>60))],pe=ti(128,128,(x,V)=>{let U=x.createRadialGradient(64,64,0,64,64,64);U.addColorStop(0,"rgba(255,250,230,1)"),U.addColorStop(.18,"rgba(255,244,214,.5)"),U.addColorStop(.5,"rgba(255,236,200,.12)"),U.addColorStop(1,"rgba(255,230,190,0)"),x.fillStyle=U,x.fillRect(0,0,V,V)}),Xe=[],et=[],Ue=M("#3b4756",{metalness:.5,roughness:.5});for(let[x,V,U]of a?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!e.boston){let ye=Math.atan2(x,V)/Jt;Math.abs(ye)<45&&([x,V]=an(p(ye)+56,ye))}for(let ye of[-2.4,2.4]){let xe=d(new Wt(.6,1,U,8),Ue,!1);xe.position.copy(Lt(x+ye,V,U/2)),Xe.push([xe,x,V])}let te=new Cn;Xe.push([te,x,V]),te.position.copy(Lt(x,V,U)),te.lookAt(Lt(0,70,0));let $=new Nt(new ln(17,9.6,1),Ue);te.add($);for(let ye=0;ye<4;ye++)for(let xe=0;xe<7;xe++){let Ze=new On;Ze.position.set(-7.2+xe*2.4,-3.4+ye*2.27,.7),te.add(Ze),et.push(Ze)}n.add(te),te.updateMatrixWorld(!0);let ae=new Es(new os({map:pe,blending:wi,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));ae.scale.set(64,50,1),ae.position.copy(Lt(x*.985,V*.985,U)),n.add(ae),Xe.push([ae,x,V])}{let x=new jn(new _n(.82,10,8),new Kt({color:new Bt(6,5.6,4.8),fog:!1}),Math.max(1,et.length));x.visible=et.length>0,et.forEach((V,U)=>x.setMatrixAt(U,V.matrixWorld)),n.add(x),Xe.bulbs=x}let vt=n.children.length;e.props&&Q_({S:n,V:Lt,pol:an,add:d,std:M,sheet:m,paper:ti,rnd:r,W:u,spec:e,fence:p,within:z,bricks:Oe,steel:Ue,glow:pe,clock:ce,mix:pn}),n.children.slice(vt).forEach(x=>x.traverse(V=>{if(!V.material||V===v)return;let U=V.isInstancedMesh?(V.computeBoundingBox(),V.boundingBox):V.geometry?.boundingBox||(V.geometry?.computeBoundingBox?.(),V.geometry?.boundingBox);U&&U.max.y+V.position.y>24&&[].concat(V.material).forEach(te=>{te.clippingPlanes=[ee]})})),t.localClippingEnabled=!0;let ht=a?[]:j_({S:n,V:Lt,pol:an,add:d,std:M,paper:ti,W:u,spec:e,fence:p,veil:ee}),it=document.createElement("canvas");it.width=768,it.height=l?548:320;let R=new _r(it);R.colorSpace=Vn;function S(x,V){let U=it.getContext("2d");if(l)return Re(U);if(c||h)return we(U);if(a)return ue(U,V);U.fillStyle="#050b18",U.fillRect(0,0,768,320),U.textAlign="center",U.fillStyle="#f5a623",U.font="400 92px 'Bebas Neue',Impact,sans-serif",U.fillText(x,384,112,700),U.fillStyle="#fff",U.font="400 170px 'Bebas Neue',Impact,sans-serif",U.fillText(V,384,280,700),U.fillStyle="rgba(0,0,0,.28)";for(let te=0;te<320;te+=4)U.fillRect(0,te,768,1.4);R.needsUpdate=!0}function ue(x,V){x.fillStyle="#f4f5f2",x.fillRect(0,0,768,320),x.fillStyle="#1c3fa0",x.fillRect(12,84,744,224),x.textAlign="center",x.fillStyle="#1c3fa0",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText(e.name||"HOME FIELD",384,70,720),x.fillStyle="#0a1330",x.fillRect(150,100,468,130),x.fillStyle="#ffb52e",x.font="400 132px 'Bebas Neue',Impact,sans-serif",x.fillText(V,384,214,440),x.fillStyle="#fff",x.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[U,te,$]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])x.fillText(U,te,$);x.fillStyle="#0a1330",x.fillRect(48,142,68,84),x.fillRect(652,142,68,84),x.fillStyle="#ff5a3a",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText("0",82,212),x.fillText("0",686,212),R.needsUpdate=!0}function we(x){let te=(ae,ye,xe,Ze)=>{x.fillStyle="#12151a",x.fillRect(ae,ye,xe,Ze)},$=(ae,ye,xe,Ze)=>{x.fillStyle="#f4f6f8",x.font=`bold ${Ze}px Arial,sans-serif`,x.fillText(ae,ye,xe)};x.fillStyle="#e9ecef",x.fillRect(0,0,768,320),x.fillStyle="#2446a4",x.fillRect(8,8,752,304),x.textAlign="center",x.textBaseline="alphabetic",$("HOME",150,66,58),$("GUEST",618,66,58),te(92,82,116,100),te(560,82,116,100),te(352,26,64,104),$("INN",384,178,46),$("BALL",150,244,40),$("STRIKE",384,244,40),$("OUT",618,244,40),te(96,260,108,32),te(346,260,76,32),te(580,260,76,32),R.needsUpdate=!0}function Re(x){let U=($,ae,ye,xe)=>{x.fillStyle="#23282c",x.fillRect($,ae,ye,xe),x.fillStyle="#1a0d10",x.fillRect($+6,ae+6,ye-12,xe-12)},te=($,ae,ye,xe)=>{x.fillStyle="#f3f5f6",x.font=`bold ${xe}px Georgia,'Times New Roman',serif`,x.fillText($,ae,ye)};x.fillStyle="#f3f5f6",x.fillRect(0,0,768,548),x.fillStyle="#2c5bb0",x.fillRect(9,9,750,530),x.fillStyle="#f3f5f6",x.fillRect(9,262,750,9),x.fillRect(9,376,750,9),x.fillRect(272,270,7,108),x.fillRect(508,270,7,108),x.textAlign="center",x.textBaseline="alphabetic",te("HOME",134,62,58),te("INN",384,62,58),te("GUEST",634,62,58),U(24,74,220,168),U(328,74,112,168),U(524,74,220,168),te("BALL",141,318,46),te("STRIKE",393,318,46),te("OUT",634,318,46),U(42,326,198,44),U(326,326,134,44),U(566,326,136,44),U(26,428,66,60),te("HIT",154,476,46),te("ERROR",582,476,46),U(676,428,66,60),R.needsUpdate=!0}let Je,Ye=[0,1];if(l){let x=new Cn,V=(xe,Ze)=>[(xe+Ze)*Math.SQRT1_2,(xe-Ze)*Math.SQRT1_2],[U,te]=V(128,25),$=-133*Jt,ae=Je=new Nt(new An(12.4,8.85),new Kt({map:R,fog:!1})),ye=new Nt(new ln(12.7,9.1,.7),M("#26479a"));x.position.copy(Lt(U,te,11.4)),x.rotation.y=$,ae.position.z=.4,ye.castShadow=!0,x.add(ye,ae);for(let xe of[-3.4,3.4]){let Ze=new Nt(new ln(1.1,11.4,.8),M("#b9ab93"));Ze.position.set(xe,-5.7,-.5),Ze.castShadow=!0,x.add(Ze)}n.add(x),x.updateMatrixWorld(!0)}else if(a){let x=c||h,V=new Cn,[U,te]=x?[-134.4,103.2]:[-101,73],$=x?.28:.3,ae=x?17:12;V.position.copy(Lt(U,te,ae)),V.lookAt(x?Lt(0,30,13):Lt(8,6,9));let ye=new Nt(new ln(52*$,22.3*$,.8),M("#83898d")),xe=Je=new Nt(new An(51,21.3),new Kt({map:R,fog:!1}));xe.scale.setScalar($),xe.position.z=.45,ye.castShadow=!0,V.add(ye,xe),n.add(V),V.updateMatrixWorld(!0);for(let Ze of[-3.8,3.8]){let ct=new Nt(new ln(1.1,ae+1,.9),M(x?"#3b3a3c":"#6a5a48"));ct.position.set(Ze,-ae/2-(x?4:1),-.8),ct.castShadow=!0,V.add(ct)}}else{let[x,V]=an(e.board?.[1]||262,e.board?.[0]??4),U=new Cn,te=e.board?.[2]||47;U.position.copy(Lt(x,V,te)),U.lookAt(Lt(0,0,32));let $=new Nt(new ln(54,24,2),M("#1a2433",{metalness:.3})),ae=Je=new Nt(new An(51,21.3),new Kt({map:R,toneMapped:!1,fog:!1}));ae.position.z=1.1,U.add($,ae),n.add(U),U.updateMatrixWorld(!0);for(let ye of[-18,18])d(new Wt(.8,.8,te-11,8),Ue,!1).position.copy(Lt(x+ye,V+1,(te-11)/2-.5))}S("CAGE NIGHT","PLAY BALL");let Ce=[];function Be(x){let V=JSON.stringify(x)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(V!==Ce.key){Ce.forEach(U=>{n.remove(U.g),U.g.traverse(te=>{te.geometry?.dispose();for(let $ of[].concat(te.material||[]))$.map?.dispose(),$.dispose()})}),Ce=[],Ce.key=V;for(let U of x){let te=U.id==="ramp",$=256,ae=Math.round($*U.w/(te?16:U.tall)),ye=ti(Math.min(1024,ae),$,(ft,Ve,ot)=>{ft.fillStyle=te?"#b45309":"#1740a8",ft.fillRect(0,0,Ve,ot);let We=ft.createLinearGradient(0,0,0,ot);if(We.addColorStop(0,"rgba(255,255,255,.16)"),We.addColorStop(1,"rgba(0,0,0,.25)"),ft.fillStyle=We,ft.fillRect(0,0,Ve,ot),ft.strokeStyle="#fff",ft.lineWidth=14,ft.strokeRect(7,7,Ve-14,ot-14),te){ft.fillStyle="rgba(255,255,255,.9)";for(let He of[.62,.74,.86])ft.beginPath(),ft.moveTo(Ve*.3,ot*(He+.06)),ft.lineTo(Ve*.5,ot*(He-.03)),ft.lineTo(Ve*.7,ot*(He+.06)),ft.lineTo(Ve*.7,ot*(He+.02)),ft.lineTo(Ve*.5,ot*(He-.07)),ft.lineTo(Ve*.3,ot*(He+.02)),ft.fill()}let Rt=Math.min(ot*(te?.5:.84),Ve*.52);ft.fillStyle="#fff",ft.font=`400 ${Rt}px 'Bebas Neue',Impact,sans-serif`,ft.textAlign="center",ft.textBaseline="middle",ft.fillText(U.pts,Ve/2,ot*(te?.3:.5)+Rt*.06,Ve-40)}),xe=new Cn;xe.position.copy(Lt(U.x,U.y,0)),xe.rotation.y=-U.deg*Jt;let Ze=new Qt({map:ye,roughness:.6,emissive:"#fff",emissiveMap:ye,emissiveIntensity:.32}),ct=M("#1a2433"),zt=new Cn;xe.add(zt);let Et=(ft,Ve,ot,We,Rt,He=zt)=>{let St=new Nt(ft,Ve);return St.position.set(ot,We,Rt),St.castShadow=St.receiveShadow=!0,He.add(St),St};if(te){let ft=Math.atan2(U.tall,16),Ve=Et(new ln(U.w,.4,16/Math.cos(ft)),[ct,ct,Ze,ct,ct,ct],0,U.tall/2,0);Ve.rotation.x=ft;let ot=new hs([new ut(-8,0),new ut(8,0),new ut(8,U.tall)]),We=new Nt(new co(ot,{depth:U.w-.4,bevelEnabled:!1}),ct);We.rotation.y=Math.PI/2,We.position.set(-U.w/2+.2,-.15,0),We.castShadow=!0,zt.add(We)}else{zt.position.y=U.up,Et(new ln(U.w,U.tall,.5),[ct,ct,ct,ct,Ze,ct],0,U.tall/2,0);for(let ft of[-.36,.36])U.up&&Et(new Wt(.28,.28,U.up,8),Ue,ft*U.w,U.up/2,-.1,xe)}n.add(xe),Ce.push({id:U.id,g:xe,tip:zt,lit:Ze,ramp:te,at:-1})}t.shadowMap.needsUpdate=!0}}let Me=null,Qe="";function O(x,V){let U=[x,V,!!document.fonts?.check?.("20px 'Bebas Neue'")].join();if(U===Qe||(Qe=U,Me&&(n.remove(Me),Me.traverse(We=>{We.geometry?.dispose();for(let Rt of[].concat(We.material||[]))Rt.map?.dispose(),Rt.dispose()}),Me=null),t.shadowMap.needsUpdate=!0,!x))return;let te=Me=new Cn,$=4,ae=[],ye=[],xe=[],Ze=We=>x<p(We)-2,ct=(We,Rt,He=0)=>Lt(...an(x+He,We),Rt),zt=1.5;for(let We=-45;We<45-.01;We+=zt)!Ze(We)||!Ze(We+zt)||(ae.push([ct(We,.1),ct(We+zt,.1),ct(We+zt,$),ct(We,$)]),ye.push([ct(We,$-.1,-.3),ct(We+zt,$-.1,-.3),ct(We+zt,$+.32,0),ct(We,$+.32,0)]));for(let We=-45;We<=45;We+=10/x/Jt)Ze(We)&&xe.push(ct(We,$/2,.12));let Et=ti(256,128,(We,Rt,He)=>{We.clearRect(0,0,Rt,He),We.fillStyle="rgba(255,106,19,.45)",We.fillRect(0,0,Rt,He),We.strokeStyle="rgba(255,122,40,.95)",We.lineWidth=5;for(let St=0;St<=Rt;St+=32)We.beginPath(),We.moveTo(St,0),We.lineTo(St,He),We.stroke();for(let St=0;St<=He;St+=32)We.beginPath(),We.moveTo(0,St),We.lineTo(Rt,St),We.stroke()});Et.wrapS=In;let ft=(We,Rt,He)=>{let St=new Nt(We,Rt);return St.castShadow=!!He,te.add(St),St};if(!ae.length){n.add(te);return}ft(m(ae,We=>[We*.33,0,We*.33+.33,1]),new Qt({map:Et,transparent:!0,depthWrite:!1,side:Dt,roughness:.9,emissive:"#ff6a13",emissiveIntensity:.3}),!0).renderOrder=1,ft(m(ye),new Qt({color:"#ffd21f",side:Dt,roughness:.6,emissive:"#ffd21f",emissiveIntensity:.25}));let Ve=new jn(new Wt(.11,.11,$+.5,6),M("#f4f4f4"),xe.length),ot=new Yt;xe.forEach((We,Rt)=>Ve.setMatrixAt(Rt,ot.makeTranslation(We.x,We.y,We.z))),te.add(Ve);for(let We of[-27,0,27])if(Ze(We-3)&&Ze(We+3)){let Rt=ti(256,96,(St,Ot,hn)=>{St.fillStyle="#12306f",St.fillRect(0,0,Ot,hn),St.strokeStyle="#ffd21f",St.lineWidth=8,St.strokeRect(4,4,Ot-8,hn-8),St.fillStyle="#fff",St.font="400 88px 'Bebas Neue',Impact,sans-serif",St.textAlign="center",St.textBaseline="middle",St.fillText(V,Ot/2,hn/2+6)}),He=ft(new An(9.6,3.6),new Qt({map:Rt,side:Dt,roughness:.7,emissive:"#fff",emissiveMap:Rt,emissiveIntensity:.35}));He.position.copy(ct(We,2.1,-.35)),He.rotation.y=-We*Jt}n.add(te)}let Ae=[],ze=(x,V,U,te,$)=>{let ae=x.index?x.toNonIndexed():x;ae.translate(U,te,$),ae.deleteAttribute("uv");let ye=new Bt(V),xe=ae.attributes.position.count,Ze=new Float32Array(xe*3);for(let ct=0;ct<xe;ct++)Ze.set([ye.r,ye.g,ye.b],ct*3);return ae.setAttribute("color",new Gn(Ze,3)),ae},st=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],mt=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],xt={},Ut=()=>xt.m||=new Qt({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),lt=()=>xt.d||=new Kt({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),kt=new Qi(1,16).rotateX(-Math.PI/2);function Pt({shirt:x,hat:V,skin:U,hair:te,long:$,glove:ae,helmet:ye,pants:xe="#dfe4ec"}){let Ze=(He,St)=>ze(new cs(.17,1.3,3,6).rotateZ(He>0?.55:-.55).rotateX(-.5),St?U:x,He,3.35,.3),ct=[ze(new Wt(.62,.52,1.9,10),x,0,3.35,0),ze(new _n(.42,10,8),U,0,4.72,0),ze(new Wt(.54,.54,.16,10),V,0,2.42,0),Ze(.82),Ze(-.82),ze(new _n(.2,7,5),U,1.2,2.72,.66)];ye?ct.push(ze(new _n(.52,12,8,0,7,0,1.75),V,0,4.78,0),ze(new Wt(.44,.44,.08,10),V,0,4.86,.34)):ct.push(ze(new _n(.45,10,6,0,7,0,1.5),V,0,4.8,0),ze(new Wt(.42,.42,.07,10),V,0,4.86,.3)),te&&ct.push(ze(new _n(.4,8,6),te,0,4.6,-.12)),$&&ct.push(ze(new cs(.17,.7,3,6),te,0,4.05,-.45)),ae?ct.push(ze(new _n(.42,8,6),"#7a4a24",-1.15,2.75,.7)):ct.push(ze(new _n(.2,7,5),U,-1.2,2.72,.66));let zt=Gl([ze(new cs(.24,1.6,3,7),xe,0,-1.05,0),ze(new cs(.2,.5,3,6),V,0,-1.6,.02),ze(new ln(.4,.26,.8),"#14181f",0,-2.2,.14)]),Et=Gl(ct),ft=new Cn,Ve=new Cn,ot=new Nt(Et,Ut()),We=[-.3,.3].map(He=>{let St=new Nt(zt,Ut());return St.position.set(He,2.35,0),St}),Rt=new Nt(kt,lt());return Rt.position.y=.1,Rt.scale.setScalar(1.1),Ve.add(ot,...We),ft.add(Ve,Rt),n.add(ft),{g:ft,up:Ve,l:We,own:[Et,zt]}}let Mt=x=>{n.remove(x.g),x.own.forEach(V=>V.dispose())},Xt=1.45;function Mn(x,V){let U=x.map(ae=>[ae.tall,ae.look].join()).join("/")+V;if(Ae.key===U&&Ae.length===x.length){Ae.forEach((ae,ye)=>{ae.home=x[ye]});return}Ae.forEach(Mt),Ae=[],Ae.key=U;let[te,$]=V||["#e9edf4","#17305e"];for(let ae of x){let ye=ae.look>=0,xe=Pt({shirt:te,hat:$,skin:ye?st[ae.look%9]:"#c98f68",hair:ye?mt[ae.look%9]:null,long:ye&&[3,6,8].includes(ae.look),glove:!0,pants:V?"#eceff4":"#dfe4ec"}),Ze=Xt*(ae.tall||58)/58,ct=ae.wide||1;xe.g.scale.set(Ze*ct,Ze,Ze*ct),ae.name==="the catcher"&&xe.g.scale.set(1.2*ct,.8*Ze/Xt,1.2*ct),xe.home=ae,Ae.push(xe)}}let Wn=(x,V,U,te,$,ae,ye,xe)=>{x.g.position.copy(Lt(V,U,0));let Ze=Math.atan2(Math.sin($-x.g.rotation.y),Math.cos($-x.g.rotation.y));x.g.rotation.y+=Ze*.25;let ct=Math.sin(ae*15+ye);x.l[0].rotation.x=te?ct*.85:-.22,x.l[1].rotation.x=te?-ct*.85:.1,x.up.position.y=te?Math.abs(ct)*.16:0,x.up.rotation.x=te?xe:.1};function B(x,V){Ae.forEach((U,te)=>{let $=Ke?.men?.[te];$?.b&&x>$.b.t0&&($={x0:$.x1,y0:$.y1,...$.b});let ae=$?vn((x-$.t0)/Math.max(.01,$.t1-$.t0),0,1):0,ye=$?pn($.x0,$.x1,ae):U.home.x,xe=$?pn($.y0,$.y1,ae):U.home.y,Ze=!!$&&ae>0&&ae<1&&Math.hypot($.x1-$.x0,$.y1-$.y0)>2,ct=J.visible?J.position:null;Wn(U,ye,xe,Ze,Ze?Math.atan2($.x1-$.x0,-($.y1-$.y0)):ct?Math.atan2(ct.x-ye,ct.z+xe):Math.atan2(-ye,xe),V,te,.2)})}let G=[];function K(x,V=_e){x.forEach((U,te)=>{let $=U.kit.join();if(G[te]?.kit!==$){G[te]&&Mt(G[te]);let ae=Pt({shirt:U.kit[0],hat:U.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});ae.kit=$,ae.g.scale.setScalar(Xt),ae.g.position.copy(Lt(U.x,U.y)),ae.g.rotation.y=Math.atan2(U.dx||0,-(U.dy||1)),G[te]=ae}G[te].g.visible=!0,Wn(G[te],U.x,U.y,U.go,U.go?Math.atan2(U.dx,-U.dy):Math.atan2(-U.x,U.y),V,te*2,.28)});for(let U=x.length;U<G.length;U++)G[U]&&(G[U].g.visible=!1)}let J=new Nt(new _n(1,20,14),new Qt({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),X=new Es(new os({map:pe,blending:wi,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),Ee=new Nt(new Qi(1,20).rotateX(-Math.PI/2),new Kt({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),$e=new Nt(new uo(1.6,2.2,36).rotateX(-Math.PI/2),new Kt({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Dt}));n.add(J,X,Ee,$e),J.visible=X.visible=Ee.visible=$e.visible=!1;let he=!1,Ke=null,Ge=[],qe=null,pt=null,nt=null,je=!1,tt=3200,yt=new Float32Array(tt*3),rt=new Float32Array(tt*3),Tt=new Float32Array(tt*3),jt=new Float32Array(tt).fill(-9),at=new dn;at.setAttribute("position",new Gn(yt,3)),at.setAttribute("color",new Gn(rt,3));let y=new Rs(at,new ls({size:9.5,map:pe,vertexColors:!0,transparent:!0,blending:wi,depthWrite:!1,toneMapped:!1,fog:!1}));y.frustumCulled=!1,y.visible=!1,n.add(y);let Z=0,Ie=0,_e=0,be=0;function dt(x){let U=Math.atan2(At.x,-At.z)/Jt,[te,$]=an(250+Math.random()*40,U+(Math.random()-.5)*30),ae=62+Math.random()*44,ye=I.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),xe=Lt(te,$,ae);for(let Ze=0;Ze<190;Ze++){let ct=be++%tt,zt=Math.random()*6.283,Et=Math.random()*2-1,ft=(26+(Ze%3===0?9:0))*(.8+Math.random()*.3),Ve=Math.sqrt(1-Et*Et);yt.set([xe.x,xe.y,xe.z],ct*3),Tt.set([Math.cos(zt)*Ve*ft,Et*ft,Math.sin(zt)*Ve*ft],ct*3),rt.set([ye.r*1.5+.08,ye.g*1.5+.08,ye.b*1.5+.08],ct*3),jt[ct]=x}}let bt=Lt(0,-62,31),_t=Lt(0,105,15),gt=bt.clone(),At=_t.clone(),Ft=new Q,$t=new Q,Ct=0,qt=0,xn=0,un=40,cn=1,En=null,It=0,Un=1,tn=0,si=0,Fn=new Q;function Ms(x){let V=1-Math.exp(-x*2.6);cn+=((Ke&&ni?je?1.04:sn?1.2:1.24:!Ke&&a&&!je?Ae.length?1.2:1.3:!Ke&&Ae.length&&!je?1.16:1)-cn)*V,En+=(It-En)*V,s.fov=Math.min(104,un*cn),s.setViewOffset(Ct,qt,0,En*qt,Ct,qt),s.updateProjectionMatrix(),y.material.size=3.9/Math.tan(s.fov*Jt/2)}let ni=!1,sn=null;function rn(x){Ge.forEach(V=>{n.remove(V),V.geometry.dispose()}),Ge=[];for(let[V,U,te]of[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]]){let $=V*x,ae=new Nt(new Ps(pt,160,$,7),new Kt({color:te,transparent:U<1,opacity:U,depthWrite:U===1,blending:U<1?wi:gs,toneMapped:!1,fog:!1}));ae.geometry.setDrawRange(0,0),Ge.push(ae),n.add(ae)}}let Pn=4.4,ri=2.6,mn=x=>!!x&&x.call==="over"&&x.pts.length>20,Rn=Math.max(0,...e.seats.map(x=>x?(x[3]-29.6)*1.9:0));function fi(){let x=Ke.pts.filter((ft,Ve)=>Ve%8===0||Ve===Ke.pts.length-1).map(ft=>Lt(...ft)),V=x.at(-1),U=V.x<=0?1:-1,[te,$]=an((U<0?u[0]:u.at(-1)).r,45*U),ae=Lt(te,$),ye=Lt(V.x/2,-V.z/2),xe=ae.clone().sub(ye).setY(0).normalize().multiplyScalar(.45).addScaledVector(ae.clone().normalize(),.55).normalize(),Ze=new Q,ct=un*(je?1.04:1.2)*Jt/2,zt=Math.atan(Math.tan(ct)*Ct/qt),Et=null;for(let ft=26;ft<=170;ft+=8){Ze.copy(ae).addScaledVector(xe,ft),Ze.y=33+ft*.235+Rn;let Ve=[...x,...je?[]:[Lt(0,-40)]].map(bn=>Math.atan2((bn.x-Ze.x)*xe.z-(bn.z-Ze.z)*xe.x,-(bn.x-Ze.x)*xe.x-(bn.z-Ze.z)*xe.z)),ot=x.map(bn=>Math.atan2(bn.y-Ze.y,Math.hypot(bn.x-Ze.x,bn.z-Ze.z))),We=Math.min(...Ve),Rt=Math.max(...Ve),He=Math.min(...ot),St=Math.max(...ot),Ot=(We+Rt)/2,hn=(He+St)/2,kn=new Q(-xe.x*Math.cos(Ot)+xe.z*Math.sin(Ot),0,-xe.z*Math.cos(Ot)-xe.x*Math.sin(Ot));if(Et={E:Ze.clone(),A:Ze.clone().addScaledVector(kn,150).setY(Ze.y+Math.tan(hn)*150),mid:ye},(Rt-We)/2<zt*.88&&(St-He)/2<ct*.74)break}return Et}let ts=a?0:null;function Bf(){if(ts===sn)return;if(ts==="all")for(let U of vh.splice(0))U.visible=!0;ts=sn,me&&me(sn);for(let U of ht)U.visible=!(sn&&sn.E.x<0);if(sn){let U=sn.A.clone().sub(sn.E).setY(0).normalize();ee.setFromNormalAndCoplanarPoint(U,sn.E.clone().addScaledVector(U,125))}else ee.set(new Q(0,1,0),1e5);let x=Xe.map(([U,te,$])=>{let ae=!!sn&&Math.hypot(te-sn.E.x,-$-sn.E.z)<105;return U.visible=!ae,ae}),V=new Yt().makeScale(0,0,0);et.forEach((U,te)=>Xe.bulbs.setMatrixAt(te,x[Xe.findIndex($=>$[0]===U.parent)]?V:U.matrixWorld)),Xe.bulbs.instanceMatrix.needsUpdate=!0}let zs={from:-19,to:-66,r:232,h:a?74:66},vh=[],Mh=x=>{let V=(zs.from+(zs.to-zs.from)*x)*Jt;return{E:Lt(Math.cos(V)*zs.r,80-Math.sin(V)*zs.r,zs.h+Rn*.7+x*6),A:Lt(0,88-x*14,10)}};function zf(){if(ts==="all")return;ts="all";let x=[0,.2,.4,.6,.8,1].map(Mh);me?.all(x);for(let te of ht)te.visible=!1;if(!a){let te=new mi,$=new Q,ae=new Q;for(let ye of n.children){if(!ye.visible||ye.isInstancedMesh||ye.isLight||ye.isSprite||(te.setFromObject(ye),te.isEmpty()))continue;te.getCenter($),te.getSize(ae);let xe=Math.atan2($.x,-$.z)/Jt;Math.max(ae.x,ae.z)<80&&te.max.y>24&&Math.hypot($.x,$.z)>165&&Math.hypot($.x,$.z)<330&&xe>-32&&xe<75&&(ye.visible=!1,vh.push(ye))}}let V=Xe.map(([te,$,ae])=>{let ye=x.some(xe=>Math.hypot($-xe.E.x,-ae-xe.E.z)<125);return te.visible=!ye,ye}),U=new Yt().makeScale(0,0,0);et.forEach((te,$)=>Xe.bulbs.setMatrixAt($,V[Xe.findIndex(ae=>ae[0]===te.parent)]?U:te.matrixWorld)),Xe.bulbs.instanceMatrix.needsUpdate=!0}let Vi={targets:Be,fence:O,men:Mn,runners:K,crowd(x){for(let V of C)for(let U of V.m)U.count=Math.round(V.n*x);me?.thin?.(x)},renderer:t,scene:n,camera:s,count:()=>({people:ne,tris:t.info.render.triangles,calls:t.info.render.calls}),ballAt(){let x=J.position.clone().project(s);return[(x.x+1)/2,(1-x.y)/2]},size(x,V,U=1,te){(x!==Ct||V!==qt||U!==xn)&&(t.setPixelRatio(U),t.setSize(x,V,!1),t.shadowMap.needsUpdate=!0),Ct=x,qt=V,xn=U,s.aspect=x/V;let $=te||{y:0,h:V};Ye=[$.left??0,$.right??1],s.fov=un=vn(2*Math.atan(Math.tan(23.5*Jt)*(V/x)*(x/V<1?1.35:1.16))/Jt,24,100),je=x/V<1,Un=$.h/V,It=(V/2-($.y+$.h/2))*.92/V,En===null&&(En=It),Ms(0)},play(x,V){if(Ke=x,Ge.forEach(ye=>{n.remove(ye),ye.geometry.dispose()}),Ge=[],Le.value=0,Z=0,Ie=0,tn=si=0,sn=null,g.value=1,$e.visible=!1,y.visible=!1,jt.fill(-9),yt.fill(-999),gt.copy(bt),At.copy(_t),J.visible=X.visible=Ee.visible=!!x,he=!1,Ce.forEach(ye=>{ye.at=-1,ye.tip.rotation.x=0,ye.lit.emissiveIntensity=.32,ye.lit.emissive.set("#fff")}),S("CAGE NIGHT",V||"PLAY BALL"),!x||x.pts.length<3){Ke=null;return}let U=Math.max(1,Math.floor(x.pts.length/220)),te=x.pts.filter((ye,xe)=>xe%U===0||xe===x.pts.length-1).map(ye=>Lt(ye[0],ye[1],Math.max(.35,ye[2]))),$=ye=>{let xe=new ji(ye);return xe.getPointAt=(Ze,ct)=>xe.getPoint(Ze,ct),xe.getTangentAt=(Ze,ct)=>xe.getTangent(Ze,ct),xe};qe=$(te);let ae=[te[0]];nt=[0];for(let ye=1;ye<te.length;ye++)te[ye].distanceTo(ae.at(-1))>.02&&ae.push(te[ye]),nt.push(ae.length-1);pt=ae.length===te.length||ae.length<4?qe:$(ae),pt===qe&&(nt=null),rn(1)},again:x=>mn(x)&&!Vi.calm?x.secs+Pn:1/0,length:x=>x.secs+(mn(x)&&!Vi.calm?Pn+x.secs+ri:0),frame(x,V,U=V){let te=vn(U-_e,0,.1);if(_e=U,ce.value=U%1e3,Ke&&V>=Vi.again(Ke)&&(V-=Vi.again(Ke),x=Math.min(1,V/Ke.secs),sn||(sn=fi(),rn(2.6),y.visible=!1,jt.fill(-9),Z=99,g.value=.8,tn=si=0,je||(cn=1.2))),Ke){let $=vn(x,.004,1),ae=qe.getPoint($),ye=ae.distanceTo(s.position);Ge.forEach(ft=>ft.geometry.setDrawRange(0,Math.ceil((nt?nt[Math.round($*(nt.length-1))]/nt.at(-1):$)*160)*42)),J.position.copy(ae),J.scale.setScalar(vn(ye*.0062,.5,sn?2.3:1.6)),X.position.copy(ae),X.scale.setScalar(vn(ye*.06,4,15));let xe=Ke.cut<1/0&&$*Ke.pts.length>Ke.cut;Ee.visible=!xe&&ae.y>.5,Ee.position.set(ae.x,.12,ae.z),Ee.scale.setScalar(1+ae.y*.012);for(let ft of sn?[]:Ke.marks||[])if($*Ke.pts.length>ft.i){let Ve=Ce.find(We=>We.id===ft.id);if(!Ve)continue;Ve.at<0&&(Ve.at=V,Le.value=Math.max(Le.value,.7));let ot=V-Ve.at;Ve.lit.emissive.set("#ffc24a"),Ve.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(ot*14))*Math.exp(-ot*1.2),Ve.ramp||(Ve.tip.rotation.x=-.85*(1-Math.exp(-ot*5)*Math.cos(ot*9)))}let Ze=Bs(Math.min(1,$*1.25)),ct=Ke.call==="over"?1:.8;if(Ft.copy(bt).lerp(Lt(ae.x*.3,-ae.z*.24-40,20+ae.y*.07),Ze*ct),$t.copy(_t).lerp(ae,(je?.3:.42)*Ze),$t.x=ae.x*(je?.28:.72)*Ze,Ke.call==="over"&&x>=1){let ft=Bs(vn((V-Ke.secs)/1.6,0,1));Ft.lerp(Lt(ae.x*.16,-57,24),ft),$t.lerp(Lt(ae.x*(je?.55:.62),130,je?24:36),ft)}if(x>=1){let ft=Ke.call==="over"?0:Bs(vn((V-Ke.secs)/3,0,1));Ft.lerp(Lt(ae.x*.12,-52,26),ft*.7),$t.lerp(_t,ft*.55),$e.visible=Ke.call!=="over"||ae.y<1,$e.position.set(ae.x,Math.max(.2,ae.y-.3),ae.z),$e.scale.setScalar(1+.25*Math.sin(V*5))}if(Ke.ump&&!sn){let ft=Bs(vn((V-Ke.ump.at+1.5)/1.1,0,1))*(1-Bs(vn((V-Ke.ump.at-1.9)/1.2,0,1))),[Ve,ot]=an(P,45);Ft.lerp(Lt(Ve*(je?.7:.52),ot*.2-26,15),ft),$t.lerp(Lt(Ve,ot,4),ft)}sn?(gt.copy(sn.E).lerp(sn.mid,.05*Bs(vn(V/(Ke.secs+2),0,1))),gt.y=sn.E.y,At.copy(sn.A)):(gt.lerp(Ft,1-Math.exp(-te*3.2)),At.lerp($t,1-Math.exp(-te*4)));let zt=Ke.call==="over",Et=x>=1;ni=!!sn||!Et&&!Vi.calm&&V>0,zt&&Et&&!Vi.calm&&!sn&&(g.value=Math.max(.28,g.value-te*.9)),Le.value=zt&&xe&&!Vi.calm?Math.min(1,Le.value+te*1.6):Math.max(0,Le.value-te*.2),zt&&xe&&!he&&(he=!0,S("WAY BACK","GONE!")),zt&&Et&&!Vi.calm&&!sn&&(y.visible=!0,(V>Ie||!Z)&&(Z<18&&dt(V),Z++,Ie=V+(Z<5?.1:.22)+Math.random()*.18))}else Ae.length?(ni=!1,gt.set(Math.sin(U*.12)*7,(l||c||h?47:a?54:37)+Math.sin(U*.09)*2,l||c||h?106:a?124:76),At.copy(Lt(0,a?66:70,5))):(ni=!1,gt.set(Math.sin(U*.12)*16,31+Math.sin(U*.09)*3,62),At.copy(_t));if(y.visible){for(let $=0;$<tt;$++){let ae=V-jt[$];if(ae>2.2||ae<-.05){yt[$*3+1]=-999;continue}let ye=Math.exp(-te*1.5);for(let Ze=0;Ze<3;Ze++)Tt[$*3+Ze]*=ye,yt[$*3+Ze]+=Tt[$*3+Ze]*te;Tt[$*3+1]-=9*te;let xe=Math.exp(-te*(ae>1.2?2.6:.35));rt[$*3]*=xe,rt[$*3+1]*=xe,rt[$*3+2]*=xe}at.attributes.position.needsUpdate=at.attributes.color.needsUpdate=!0}Ae.length&&B(Ke?Math.min(V,Ke.secs):0,U),Ms(te);for(let $ of C[1].m)$.visible=!!sn;Bf();{let $=ot=>Math.hypot(ot.x-gt.x,ot.z-gt.z),ae=ot=>Math.atan2(ot.y-gt.y,$(ot)),ye=ot=>Math.atan2(ot.x-gt.x,gt.z-ot.z),xe=s.fov*Jt/2,Ze=Math.atan(Math.tan(xe)*Ct/qt),ct=0,zt=0;if(Ke){let ot=J.position,We=ae(ot)-ae(At),Rt=ye(ot)-ye(At),He=xe*Un*(sn?.86:.7),St=Ze*(sn?.9:je?.6:.72);ct=vn(0,We-He,We+He),zt=Rt>St?Rt-St:Rt<-St?Rt+St:0}let Et=(ot,We)=>ot+(We-ot)*(1-Math.exp(-te*(Math.abs(We)>Math.abs(ot)?14:ni?.5:2)));if(tn=Et(tn,ct),Ke){let ot=ae(J.position)-ae(At),We=xe*Un*.74;tn=vn(tn,ot-We,ot+We)}si=Et(si,zt);let ft=ae(At)+tn,Ve=ye(At)+si;Fn.set(gt.x+Math.sin(Ve)*Math.cos(ft)*100,gt.y+Math.sin(ft)*100,gt.z-Math.cos(Ve)*Math.cos(ft)*100)}s.position.copy(gt),s.lookAt(Fn),s.updateMatrixWorld();{let $=xe=>(Ft.set(xe,0,0).applyMatrix4(Je.matrixWorld).project(s).x+1)/2,ae=$(-26)>Ye[0]&&$(26)<Ye[1]||a,ye=Je.material.color;ye.setScalar(vn(ye.r+(ae?1:-1)*Math.max(te,.016)*5,0,1))}t.render(n,s)},tour(x,V=0){ce.value=V%1e3,J.visible=X.visible=Ee.visible=$e.visible=y.visible=!1,g.value=1,zf();for(let ae of C[1].m)ae.visible=!0;let U=vn(x,0,1),te=Mh(U*U*(3-2*U)*.5+U*.5);je&&te.E.sub(te.A).multiplyScalar(1.08).add(te.A);let $=te.A.clone().sub(te.E).setY(0).normalize();gt.copy(te.E),At.copy(te.A),ee.setFromNormalAndCoplanarPoint($,gt.clone().addScaledVector($,a?60:110)),s.fov=Math.min(84,un*(je?1.05:1.12)),s.clearViewOffset(),s.updateProjectionMatrix(),s.position.copy(gt),s.lookAt(At),s.updateMatrixWorld(),Je.material.color.setScalar(1),t.render(n,s)},stop(){Ge.forEach(x=>x.geometry.dispose()),n.traverse(x=>{x.geometry?.dispose();for(let V of[].concat(x.material||[])){for(let U in V)V[U]?.isTexture&&V[U].dispose();V.dispose()}}),t.dispose()}};return Vi}return Xf(sx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
