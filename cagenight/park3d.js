var Park3D=(()=>{var Hl=Object.defineProperty;var kf=Object.getOwnPropertyDescriptor;var Gf=Object.getOwnPropertyNames;var Vf=Object.prototype.hasOwnProperty;var Hf=(i,e)=>{for(var t in e)Hl(i,t,{get:e[t],enumerable:!0})},Wf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Gf(e))!Vf.call(i,s)&&s!==t&&Hl(i,s,{get:()=>e[s],enumerable:!(n=kf(e,s))||n.enumerable});return i};var Xf=i=>Wf(Hl({},"__esModule",{value:!0}),i);var s_={};Hf(s_,{stadium:()=>i_});var au=0,Cc=1,lu=2;var xo=1,cu=2,Sr=3,ms=0,Sn=1,Dt=2,Ds=0,gs=1,wi=2,Ic=3,Pc=4,hu=5;var Ns=100,uu=101,fu=102,du=103,pu=104,mu=200,gu=201,_u=202,xu=203,Lc=204,Dc=205,yu=206,vu=207,Mu=208,Su=209,bu=210,Tu=211,wu=212,Au=213,Eu=214,da=0,pa=1,ma=2,or=3,ga=4,_a=5,xa=6,ya=7,Nc=0,Ru=1,Cu=2,Bi=0,Uc=1,Fc=2,Oc=3,yo=4,Bc=5,zc=6,kc=7;var Gc=300,es=301,_s=302,vo=303,Mo=304,Ln=1e3,Li=1001,va=1002,An=1003,Ya=1004;var Vc=1005;var Qn=1006,Iu=1007;var Us=1008;var si=1009,Hc=1010,Wc=1011,br=1012,Za=1013,Ai=1014,ti=1015,Ei=1016,Ja=1017,$a=1018,Fs=1020,Xc=35902,qc=35899,Yc=1021,Zc=1022,Ri=1023,Ui=1026,zi=1027,Ka=1028,Qa=1029,xs=1030,ja=1031;var el=1033,So=33776,bo=33777,To=33778,wo=33779,tl=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37488,cl=37489,Ao=37490,hl=37491,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,_l=37814,xl=37815,yl=37816,vl=37817,Ml=37818,Sl=37819,bl=37820,Tl=37821,wl=36492,Al=36494,El=36495,Rl=36283,Cl=36284,Eo=36285,Il=36286;var zr=2300,Ma=2301,ua=2302,xc=2303,yc=2400,vc=2401,Mc=2402;var Pu=3200;var Pl=0,Lu=1,Ci="",Vn="srgb",kr="srgb-linear",Gr="linear",fn="srgb";var fa=7680;var Du=519,Nu=512,Uu=513,Fu=514,Jc=515,Ou=516,Bu=517,$c=518,Kc=519,Qc=35044;var jc="300 es",mi=2e3,ar=2001;function qf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Yf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yf.Float16Array=Float16Array);function Zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){let i=Vr("canvas");return i.style.display="block",i}var Sh={},lr=null;function Hr(...i){let e="THREE."+i.shift();lr?lr("log",e,...i):console.log(e,...i)}function ku(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=ku(i);let e="THREE."+i.shift();if(lr)lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Gt(...i){i=ku(i);let e="THREE."+i.shift();if(lr)lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Di(...i){let e=i.join(" ");e in Sh||(Sh[e]=!0,Wt(...i))}function Gu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vu={[da]:da,[ma]:xa,[ga]:ga,[or]:_a,[pa]:pa,[xa]:ma,[ya]:ya,[_a]:or},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wl=Math.PI/180,Sa=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function Jf(i,e){return(i%e+e)%e}function Xl(i,e,t){return(1-t)*i+t*e}function Ll(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var dt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],d=r[o+2],S=r[o+3];if(f!==S||l!==u||c!==p||h!==d){let m=l*u+c*p+h*d+f*S;m<0&&(u=-u,p=-p,d=-d,S=-S,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);g=Math.sin(g*M)/w,a=Math.sin(a*M)/w,l=l*g+u*a,c=c*g+p*a,h=h*g+d*a,f=f*g+S*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+d*a,f=f*g+S*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],d=r[o+3];return e[t]=a*d+h*f+l*p-c*u,e[t+1]=l*d+h*u+c*f-a*p,e[t+2]=c*d+h*p+a*u-l*f,e[t+3]=h*d-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new $,bh=new Hn,Zt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],d=n[8],S=s[0],m=s[3],g=s[6],M=s[1],w=s[4],b=s[7],L=s[2],A=s[5],_=s[8];return r[0]=o*S+a*M+l*L,r[3]=o*m+a*w+l*A,r[6]=o*g+a*b+l*_,r[1]=c*S+h*M+f*L,r[4]=c*m+h*w+f*A,r[7]=c*g+h*b+f*_,r[2]=u*S+p*M+d*L,r[5]=u*m+p*w+d*A,r[8]=u*g+p*b+d*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,d=t*f+n*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/d;return e[0]=f*S,e[1]=(s*c-h*n)*S,e[2]=(a*n-s*o)*S,e[3]=u*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-a*t)*S,e[6]=p*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yl.makeScale(e,t)),this}rotate(e){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yl.makeRotation(-e)),this}translate(e,t){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new Zt,Th=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fn&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fn&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:Th,fromXYZ:wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:e,whitePoint:n,transfer:fn,toXYZ:Th,fromXYZ:wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),i}var on=$f();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=Vr("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kf=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zl(s[o].image)):r.push(Zl(s[o]))}else r=Zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Qf=0,Jl=new $,jn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=Qn,o=Us,a=Ri,l=si,c=i.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=ys(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Wt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Wt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Gc;jn.DEFAULT_ANISOTROPY=1;var _n=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],d=l[9],S=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-S)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+S)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(p+1)/2,L=(g+1)/2,A=(h+u)/4,_=(f+S)/4,E=(d+m)/4;return w>b&&w>L?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=_/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=E/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=_/r,s=E/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-d)*(m-d)+(f-S)*(f-S)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-d)/M,this.y=(f-S)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nn(this.x,e.x,t.x),this.y=nn(this.y,e.y,t.y),this.z=nn(this.z,e.z,t.z),this.w=nn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nn(this.x,e,t),this.y=nn(this.y,e,t),this.z=nn(this.z,e,t),this.w=nn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _n(0,0,e,t),this.scissorTest=!1,this.viewport=new _n(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wr=class extends jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Yt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,f,u,p,d,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,p,d,S,m)}set(e,t,n,s,r,o,a,l,c,h,f,u,p,d,S,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=d,g[11]=S,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*f,d=a*h,S=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+d*c,t[5]=u-S*c,t[9]=-a*l,t[2]=S-u*c,t[6]=d+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,d=c*h,S=c*f;t[0]=u+S*a,t[4]=d*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-d,t[6]=S+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,d=c*h,S=c*f;t[0]=u-S*a,t[4]=-o*f,t[8]=d+p*a,t[1]=p+d*a,t[5]=o*h,t[9]=S-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*f,d=a*h,S=a*f;t[0]=l*h,t[4]=d*c-p,t[8]=u*c+S,t[1]=l*f,t[5]=S*c+u,t[9]=p*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,d=a*l,S=a*c;t[0]=l*h,t[4]=S-u*f,t[8]=d*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+d,t[10]=u-S*f}else if(e.order==="XZY"){let u=o*l,p=o*c,d=a*l,S=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+S,t[5]=o*h,t[9]=p*f-d,t[2]=d*f-p,t[6]=a*h,t[10]=S*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jf,e,ed)}lookAt(e,t,n){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),ns.crossVectors(n,ai),ns.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),ns.crossVectors(n,ai)),ns.normalize(),Lo.crossVectors(ai,ns),s[0]=ns.x,s[4]=Lo.x,s[8]=ai.x,s[1]=ns.y,s[5]=Lo.y,s[9]=ai.y,s[2]=ns.z,s[6]=Lo.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],d=n[2],S=n[6],m=n[10],g=n[14],M=n[3],w=n[7],b=n[11],L=n[15],A=s[0],_=s[4],E=s[8],H=s[12],I=s[1],ae=s[5],oe=s[9],le=s[13],be=s[2],Fe=s[6],Oe=s[10],Le=s[14],Ge=s[3],D=s[7],X=s[11],_e=s[15];return r[0]=o*A+a*I+l*be+c*Ge,r[4]=o*_+a*ae+l*Fe+c*D,r[8]=o*E+a*oe+l*Oe+c*X,r[12]=o*H+a*le+l*Le+c*_e,r[1]=h*A+f*I+u*be+p*Ge,r[5]=h*_+f*ae+u*Fe+p*D,r[9]=h*E+f*oe+u*Oe+p*X,r[13]=h*H+f*le+u*Le+p*_e,r[2]=d*A+S*I+m*be+g*Ge,r[6]=d*_+S*ae+m*Fe+g*D,r[10]=d*E+S*oe+m*Oe+g*X,r[14]=d*H+S*le+m*Le+g*_e,r[3]=M*A+w*I+b*be+L*Ge,r[7]=M*_+w*ae+b*Fe+L*D,r[11]=M*E+w*oe+b*Oe+L*X,r[15]=M*H+w*le+b*Le+L*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],d=e[3],S=e[7],m=e[11],g=e[15],M=l*p-c*u,w=a*p-c*f,b=a*u-l*f,L=o*p-c*h,A=o*u-l*h,_=o*f-a*h;return t*(S*M-m*w+g*b)-n*(d*M-m*L+g*A)+s*(d*w-S*L+g*_)-r*(d*b-S*A+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],d=e[12],S=e[13],m=e[14],g=e[15],M=t*a-n*o,w=t*l-s*o,b=t*c-r*o,L=n*l-s*a,A=n*c-r*a,_=s*c-r*l,E=h*S-f*d,H=h*m-u*d,I=h*g-p*d,ae=f*m-u*S,oe=f*g-p*S,le=u*g-p*m,be=M*le-w*oe+b*ae+L*I-A*H+_*E;if(be===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Fe=1/be;return e[0]=(a*le-l*oe+c*ae)*Fe,e[1]=(s*oe-n*le-r*ae)*Fe,e[2]=(S*_-m*A+g*L)*Fe,e[3]=(u*A-f*_-p*L)*Fe,e[4]=(l*I-o*le-c*H)*Fe,e[5]=(t*le-s*I+r*H)*Fe,e[6]=(m*b-d*_-g*w)*Fe,e[7]=(h*_-u*b+p*w)*Fe,e[8]=(o*oe-a*I+c*E)*Fe,e[9]=(n*I-t*oe-r*E)*Fe,e[10]=(d*A-S*b+g*M)*Fe,e[11]=(f*b-h*A-p*M)*Fe,e[12]=(a*H-o*ae-l*E)*Fe,e[13]=(t*ae-n*H+s*E)*Fe,e[14]=(S*w-d*L-m*M)*Fe,e[15]=(h*L-f*w+u*M)*Fe,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,d=r*f,S=o*h,m=o*f,g=a*f,M=l*c,w=l*h,b=l*f,L=n.x,A=n.y,_=n.z;return s[0]=(1-(S+g))*L,s[1]=(p+b)*L,s[2]=(d-w)*L,s[3]=0,s[4]=(p-b)*A,s[5]=(1-(u+g))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(d+w)*_,s[9]=(m-M)*_,s[10]=(1-(u+S))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let c=1/o,h=1/a,f=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,t.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),d,S;if(l)d=r/(o-r),S=o*r/(o-r);else if(a===mi)d=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===ar)d=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),d,S;if(l)d=1/(o-r),S=o/(o-r);else if(a===mi)d=-2/(o-r),S=-(o+r)/(o-r);else if(a===ar)d=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new $,yi=new Yt,jf=new $(0,0,0),ed=new $(1,1,1),ns=new $,Lo=new $,ai=new $,Ah=new Yt,Eh=new Hn,bi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},td=0,Rh=new $,Hs=new Hn,Wi=new Yt,Do=new $,Er=new $,nd=new $,id=new Hn,Ch=new $(1,0,0),Ih=new $(0,1,0),Ph=new $(0,0,1),Lh={type:"added"},sd={type:"removed"},Ws={type:"childadded",child:null},$l={type:"childremoved",child:null},Kl=!0,Ql=!0,On=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new bi,n=new Hn,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Zt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Kl,this.matrixWorldAutoUpdate=Ql,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Do.copy(e):Do.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Er,Do,this.up):Wi.lookAt(Do,Er,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Wi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sd),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql=e}};On.DEFAULT_UP=new $(0,1,0);var Pn=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},rd={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),g=this._getHandJoint(c,S);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var zt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,on.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=on.workingColorSpace){return this.r=e,this.g=t,this.b=n,on.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=on.workingColorSpace){if(e=Jf(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jl(o,r,e+1/3),this.g=jl(o,r,e),this.b=jl(o,r,e-1/3)}return on.colorSpaceToWorking(this,s),this}setStyle(e,t=Vn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Wt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Wt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let n=Xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Wt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return on.workingToColorSpace(qn.copy(this),e),Math.round(nn(qn.r*255,0,255))*65536+Math.round(nn(qn.g*255,0,255))*256+Math.round(nn(qn.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=on.workingColorSpace){on.workingToColorSpace(qn.copy(this),t);let n=qn.r,s=qn.g,r=qn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=on.workingColorSpace){return on.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Vn){on.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,s=qn.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Ss),vi.s===0&&(vi.h=Ss.h),Ss.s===0&&(Ss.h=vi.h);let n=Xl(vi.h,Ss.h,t),s=Xl(vi.s,Ss.s,t),r=Xl(vi.l,Ss.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new zt;zt.NAMES=Xu;var ur=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qr=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new $,Xi=new $,ec=new $,qi=new $,Xs=new $,qs=new $,Dh=new $,tc=new $,nc=new $,ic=new $,sc=new _n,rc=new _n,oc=new _n,fr=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),Xi.subVectors(n,t),ec.subVectors(e,t);let o=Mi.dot(Mi),a=Mi.dot(Xi),l=Mi.dot(ec),c=Xi.dot(Xi),h=Xi.dot(ec),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return sc.setScalar(0),rc.setScalar(0),oc.setScalar(0),sc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,n),oc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sc,r.x),o.addScaledVector(rc,r.y),o.addScaledVector(oc,r.z),o}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),Xi.subVectors(e,t),Mi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Mi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),qs.subVectors(r,n),tc.subVectors(e,n);let l=Xs.dot(tc),c=qs.dot(tc);if(l<=0&&c<=0)return t.copy(n);nc.subVectors(e,s);let h=Xs.dot(nc),f=qs.dot(nc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Xs,o);ic.subVectors(e,r);let p=Xs.dot(ic),d=qs.dot(ic);if(d>=0&&p<=d)return t.copy(r);let S=p*c-l*d;if(S<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(qs,a);let m=h*d-p*f;if(m<=0&&f-h>=0&&p-d>=0)return Dh.subVectors(r,s),a=(f-h)/(f-h+(p-d)),t.copy(s).addScaledVector(Dh,a);let g=1/(m+S+u);return o=S*g,a=u*g,t.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),No.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)),No.applyMatrix4(e.matrixWorld),this.union(No)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Rr),Uo.subVectors(this.max,Rr),Ys.subVectors(e.a,Rr),Zs.subVectors(e.b,Rr),Js.subVectors(e.c,Rr),!ac(od,Ys,Zs,Js,Uo)))return!1;is.subVectors(Zs,Ys),ss.subVectors(Js,Zs),bs.subVectors(Ys,Js);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-bs.z,bs.y,is.z,0,-is.x,ss.z,0,-ss.x,bs.z,0,-bs.x,-is.y,is.x,0,-ss.y,ss.x,0,-bs.y,bs.x,0];return ac(t,Ys,Zs,Js,Uo)?(Fo.crossVectors(is,ss),t=[Fo.x,Fo.y,Fo.z],ac(t,Ys,Zs,Js,Uo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new $,new $,new $,new $,new $,new $,new $,new $],Si=new $,No=new gi,Ys=new $,Zs=new $,Js=new $,is=new $,ss=new $,bs=new $,Rr=new $,Uo=new $,Fo=new $,Ts=new $,od=[1,0,0,0,1,0,0,0,1];function ac(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ts.fromArray(i,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Nn=new $,Oo=new dt,ad=0,Gn=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ad++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?Dl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.array)}};var dr=class extends Gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pr=class extends Gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vt=class extends Gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},ld=new gi,Cr=new $,lc=new $,$i=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ld.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(lc)),this.expandByPoint(Cr.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cd=0,pi=new Yt,cc=new On,$s=new $,li=new gi,Ir=new gi,Ii=new $,Bo=new $,zo=new $,dn=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qf(e)?pr:dr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return cc.lookAt(e),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Bo.addVectors(this.boundingBox.min,li.min),zo.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Bo),this.boundingBox.expandByPoint(zo)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Bo.addVectors(li.min,Ir.min),zo.addVectors(li.max,Ir.max),li.expandByPoint(Bo),li.expandByPoint(zo)):(li.expandByPoint(Ir.min),li.expandByPoint(Ir.max))}li.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ii));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ii.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),Ii.add($s)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)a[H]=new $,l[H]=new $;let h=new $,f=new $,u=new $,p=new dt,d=new dt,S=new dt,m=new $,g=new $;function M(H,I,ae){c[H]=c[I]=c[ae]=1,h.fromBufferAttribute(n,H),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,ae),p.fromBufferAttribute(r,H),d.fromBufferAttribute(r,I),S.fromBufferAttribute(r,ae),f.sub(h),u.sub(h),d.sub(p),S.sub(p);let oe=1/(d.x*S.y-S.x*d.y);isFinite(oe)&&(m.copy(f).multiplyScalar(S.y).addScaledVector(u,-d.y).multiplyScalar(oe),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-S.x).multiplyScalar(oe),a[H].add(m),a[I].add(m),a[ae].add(m),l[H].add(g),l[I].add(g),l[ae].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let H=0,I=w.length;H<I;++H){let ae=w[H],oe=ae.start,le=ae.count;for(let be=oe,Fe=Math.min(e.count,oe+le);be<Fe;be+=3)M(e.getX(be+0),e.getX(be+1),e.getX(be+2))}let b=new $,L=new $,A=new $,_=new $;function E(H){A.fromBufferAttribute(s,H),_.copy(A);let I=a[H];b.copy(I),b.sub(A.multiplyScalar(A.dot(I))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),L.crossVectors(_,I);let oe=L.dot(l[H])<0?-1:1;o.setXYZW(H,b.x,b.y,b.z,oe)}for(let H=0,I=n.count;H<I;++H)c[H]&&E(H);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,f=new $;if(e)for(let u=0,p=e.count;u<p;u+=3){let d=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ii.fromBufferAttribute(e,t),Ii.normalize(),e.setXYZ(t,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*h;for(let g=0;g<h;g++)u[d++]=c[p++]}return new Gn(u,h,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qc,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $n=new $,mr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Dl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.data.array)}},hc=new $,hd=new $,ud=new Zt,ci=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hc.subVectors(n,t).cross(hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ud.getNormalMatrix(e),s=this.coplanarPoint(hc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fd=0,Oi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=gs,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Wt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Wt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},os=class extends Oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ks,Pr=new $,Qs=new $,js=new $,er=new dt,Lr=new dt,qu=new Yt,ko=new $,Dr=new $,Go=new $,Uh=new dt,uc=new dt,Fh=new dt,Es=class extends On{constructor(e=new os){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new dn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new mr(n,3,0,!1)),Ks.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),qu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Vo(ko.set(-.5,-.5,0),js,o,Qs,s,r),Vo(Dr.set(.5,-.5,0),js,o,Qs,s,r),Vo(Go.set(.5,.5,0),js,o,Qs,s,r),Uh.set(0,0),uc.set(1,0),Fh.set(1,1);let a=e.ray.intersectTriangle(ko,Dr,Go,!1,Pr);if(a===null&&(Vo(Dr.set(-.5,.5,0),js,o,Qs,s,r),uc.set(0,1),a=e.ray.intersectTriangle(ko,Go,Dr,!1,Pr),a===null))return;let l=e.ray.origin.distanceTo(Pr);l<e.near||l>e.far||t.push({distance:l,point:Pr.clone(),uv:fr.getInterpolation(Pr,ko,Dr,Go,Uh,uc,Fh,new dt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Vo(i,e,t,n,s,r){er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Lr.x=r*er.x-s*er.y,Lr.y=s*er.x+r*er.y):Lr.copy(er),i.copy(e),i.x+=Lr.x,i.y+=Lr.y,i.applyMatrix4(qu)}var Zi=new $,fc=new $,Ho=new $,Wo=new $,Zr=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fc.copy(e).add(t).multiplyScalar(.5),Ho.copy(t).sub(e).normalize(),Wo.copy(this.origin).sub(fc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ho),a=Wo.dot(this.direction),l=-Wo.dot(Ho),c=Wo.lengthSq(),h=Math.abs(1-o*o),f,u,p,d;if(h>0)if(f=o*l-a,u=o*a-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let S=1/h;f*=S,u*=S,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fc).addScaledVector(Ho,u),p}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,p=e.z-o.z,d=t.x-o.x,S=t.y-o.y,m=t.z-o.z,g=n.x-o.x,M=n.y-o.y,w=n.z-o.z,b=Math.abs(l),L=Math.abs(c),A=Math.abs(h),_,E,H,I,ae,oe,le,be,Fe,Oe,Le,Ge;if(b>=L&&b>=A?(H=l,oe=f,Fe=d,Ge=g,l>=0?(_=c,E=h,I=u,ae=p,le=S,be=m,Oe=M,Le=w):(_=h,E=c,I=p,ae=u,le=m,be=S,Oe=w,Le=M)):L>=A?(H=c,oe=u,Fe=S,Ge=M,c>=0?(_=h,E=l,I=p,ae=f,le=m,be=d,Oe=w,Le=g):(_=l,E=h,I=f,ae=p,le=d,be=m,Oe=g,Le=w)):(H=h,oe=p,Fe=m,Ge=w,h>=0?(_=l,E=c,I=f,ae=u,le=d,be=S,Oe=g,Le=M):(_=c,E=l,I=u,ae=f,le=S,be=d,Oe=M,Le=g)),H===0)return null;let D=_/H,X=E/H,_e=1/H,ie=I-D*oe,Be=ae-X*oe,O=le-D*Fe,P=be-X*Fe,T=Oe-D*Ge,U=Le-X*Ge,B=T*P-U*O,ee=ie*U-Be*T,ge=O*Be-P*ie;if(s){if(B<0||ee<0||ge<0)return null}else if((B<0||ee<0||ge<0)&&(B>0||ee>0||ge>0))return null;let Ne=B+ee+ge;if(Ne===0)return null;let ue=_e*(B*oe+ee*Fe+ge*Ge);return(Ne>0?ue<0:ue>0)?null:this.at(ue/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oh=new Yt,ws=new Zr,Xo=new $i,Bh=new $,qo=new $,Yo=new $,Zo=new $,zh=new $,kh=new $,Gh=new $,Jo=new dt,$o=new dt,Ko=new dt,dc=new _n,Qo=new _n,Vh=new $,jo=new $,Ut=class extends On{constructor(e=new dn,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Qo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(dc.fromBufferAttribute(o[c],t),a?Qo.addScaledVector(dc,f):Qo.addScaledVector(dc.sub(n),f))}n.add(Qo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(Xo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Xo,Bh)===null||ws.origin.distanceToSquared(Bh)>(e.far-e.near)**2))&&(Oh.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,S=u.length;d<S;d++){let m=u[d],g=o[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,L=w;b<L;b+=3){let A=a.getX(b),_=a.getX(b+1),E=a.getX(b+2);s=ea(this,g,e,n,c,h,f,A,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let m=d,g=S;m<g;m+=3){let M=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=ea(this,o,e,n,c,h,f,M,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,S=u.length;d<S;d++){let m=u[d],g=o[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,L=w;b<L;b+=3){let A=b,_=b+1,E=b+2;s=ea(this,g,e,n,c,h,f,A,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=d,g=S;m<g;m+=3){let M=m,w=m+1,b=m+2;s=ea(this,o,e,n,c,h,f,M,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function dd(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ms,a),l===null)return null;jo.copy(a),jo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(jo);return c<t.near||c>t.far?null:{distance:c,point:jo.clone(),object:i}}function ea(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,qo),i.getVertexAttribute("position",l,Yo),i.getVertexAttribute("position",c,Zo);let h=dd(i,e,t,n,qo,Yo,Zo,Vh);if(h){let f=new $;fr.getBarycoord(Vh,qo,Yo,Zo,f),s&&(i.getVertexAttribute("uv",a,Jo),i.getVertexAttribute("uv",l,$o),i.getVertexAttribute("uv",c,Ko),h.uv=new dt().addScaledVector(Jo,f.x).addScaledVector($o,f.y).addScaledVector(Ko,f.z)),r&&(i.getVertexAttribute("uv1",a,Jo),i.getVertexAttribute("uv1",l,$o),i.getVertexAttribute("uv1",c,Ko),h.uv1=new dt().addScaledVector(Jo,f.x).addScaledVector($o,f.y).addScaledVector(Ko,f.z)),o&&(i.getVertexAttribute("normal",a,zh),i.getVertexAttribute("normal",l,kh),i.getVertexAttribute("normal",c,Gh),h.normal=new $().addScaledVector(zh,f.x).addScaledVector(kh,f.y).addScaledVector(Gh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new $,materialIndex:0};fr.getNormal(qo,Yo,Zo,u.normal),h.face=u,h.barycoord=f}return h}var Jr=class extends jn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=An,h=An,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends Gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new Yt,Hh=new Yt,ta=[],Wh=new gi,pd=new Yt,Nr=new Ut,Ur=new $i,ei=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Wh.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Ur.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Hh.multiplyMatrices(n,tr),Nr.matrixWorld=Hh,Nr.raycast(e,ta);for(let o=0,a=ta.length;o<a;o++){let l=ta[o];l.instanceId=r,l.object=this,t.push(l)}ta.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,Ka,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new $i,md=new dt(.5,.5),na=new $,as=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],d=r[8],S=r[9],m=r[10],g=r[11],M=r[12],w=r[13],b=r[14],L=r[15];if(s[0].setComponents(c-o,p-h,g-d,L-M).normalize(),s[1].setComponents(c+o,p+h,g+d,L+M).normalize(),s[2].setComponents(c+a,p+f,g+S,L+w).normalize(),s[3].setComponents(c-a,p-f,g-S,L-w).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,p-u,g-m,L-b).normalize();else if(s[4].setComponents(c-l,p-u,g-m,L-b).normalize(),t===mi)s[5].setComponents(c+l,p+u,g+m,L+b).normalize();else if(t===ar)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=md.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(na.x=s.normal.x>0?e.max.x:e.min.x,na.y=s.normal.y>0?e.max.y:e.min.y,na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new Yt,Aa=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new as),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ls=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qh=new Yt,Sc=new Zr,ia=new $i,sa=new $,Rs=class extends On{constructor(e=new dn,t=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;qh.copy(s).invert(),Sc.copy(e.ray).applyMatrix4(qh);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=u,S=p;d<S;d++){let m=c.getX(d);sa.fromBufferAttribute(f,m),Yh(sa,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let d=u,S=p;d<S;d++)sa.fromBufferAttribute(f,d),Yh(sa,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yh(i,e,t,n,s,r,o){let a=Sc.distanceSqToPoint(i);if(a<t){let l=new $;Sc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var $r=class extends jn{constructor(e=[],t=es,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_r=class extends jn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends jn{constructor(e,t,n=Ai,s,r,o,a=An,l=An,c,h=Ui,f=1){if(h!==Ui&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Kr=class extends Ki{constructor(e,t=Ai,n=es,s,r,o=An,a=An,l,c=Ui){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qr=class extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ln=class i extends dn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,s,o,2),d("x","z","y",1,-1,e,n,-t,s,o,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2));function d(S,m,g,M,w,b,L,A,_,E,H){let I=b/_,ae=L/E,oe=b/2,le=L/2,be=A/2,Fe=_+1,Oe=E+1,Le=0,Ge=0,D=new $;for(let X=0;X<Oe;X++){let _e=X*ae-le;for(let ie=0;ie<Fe;ie++){let Be=ie*I-oe;D[S]=Be*M,D[m]=_e*w,D[g]=be,c.push(D.x,D.y,D.z),D[S]=0,D[m]=0,D[g]=A>0?1:-1,h.push(D.x,D.y,D.z),f.push(ie/_),f.push(1-X/E),Le+=1}}for(let X=0;X<E;X++)for(let _e=0;_e<_;_e++){let ie=u+_e+Fe*X,Be=u+_e+Fe*(X+1),O=u+(_e+1)+Fe*(X+1),P=u+(_e+1)+Fe*X;l.push(ie,Be,P),l.push(Be,O,P),Ge+=6}a.addGroup(p,Ge,H),p+=Ge,u+=Le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},cs=class i extends dn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,p=2*f+u,d=n*2+r,S=s+1,m=new $,g=new $;for(let M=0;M<=d;M++){let w=0,b=0,L=0,A=0;if(M<=n){let H=M/n,I=H*Math.PI/2;b=-h-e*Math.cos(I),L=e*Math.sin(I),A=-e*Math.cos(I),w=H*f}else if(M<=n+r){let H=(M-n)/r;b=-h+H*t,L=e,A=0,w=f+H*u}else{let H=(M-n-r)/n,I=H*Math.PI/2;b=h+e*Math.sin(I),L=e*Math.cos(I),A=e*Math.sin(I),w=f+u+H*f}let _=Math.max(0,Math.min(1,w/p)),E=0;M===0?E=-.5/s:M===d&&(E=.5/s);for(let H=0;H<=s;H++){let I=H/s,ae=I*Math.PI*2,oe=Math.sin(ae),le=Math.cos(ae);g.x=-L*le,g.y=b,g.z=L*oe,a.push(g.x,g.y,g.z),m.set(-L*le,A,L*oe),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+E,_)}if(M>0){let H=(M-1)*S;for(let I=0;I<s;I++){let ae=H+I,oe=H+I+1,le=M*S+I,be=M*S+I+1;o.push(ae,oe,le),o.push(oe,be,le)}}}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Qi=class i extends dn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new $,h=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xt=class i extends dn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,S=[],m=n/2,g=0;M(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(p,2));function M(){let b=new $,L=new $,A=0,_=(t-e)/n;for(let E=0;E<=r;E++){let H=[],I=E/r,ae=I*(t-e)+e;for(let oe=0;oe<=s;oe++){let le=oe/s,be=le*l+a,Fe=Math.sin(be),Oe=Math.cos(be);L.x=ae*Fe,L.y=-I*n+m,L.z=ae*Oe,f.push(L.x,L.y,L.z),b.set(Fe,_,Oe).normalize(),u.push(b.x,b.y,b.z),p.push(le,1-I),H.push(d++)}S.push(H)}for(let E=0;E<s;E++)for(let H=0;H<r;H++){let I=S[H][E],ae=S[H+1][E],oe=S[H+1][E+1],le=S[H][E+1];(e>0||H!==0)&&(h.push(I,ae,le),A+=3),(t>0||H!==r-1)&&(h.push(ae,oe,le),A+=3)}c.addGroup(g,A,0),g+=A}function w(b){let L=d,A=new dt,_=new $,E=0,H=b===!0?e:t,I=b===!0?1:-1;for(let oe=1;oe<=s;oe++)f.push(0,m*I,0),u.push(0,I,0),p.push(.5,.5),d++;let ae=d;for(let oe=0;oe<=s;oe++){let be=oe/s*l+a,Fe=Math.cos(be),Oe=Math.sin(be);_.x=H*Oe,_.y=m*I,_.z=H*Fe,f.push(_.x,_.y,_.z),u.push(0,I,0),A.x=Fe*.5+.5,A.y=Oe*.5*I+.5,p.push(A.x,A.y),d++}for(let oe=0;oe<s;oe++){let le=L+oe,be=ae+oe;b===!0?h.push(be,be+1,le):h.push(be+1,be,le),E+=3}c.addGroup(g,E,b===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class i extends Xt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jr=class i extends dn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let w=new $,b=new $,L=new $;for(let A=0;A<t.length;A+=3)p(t[A+0],w),p(t[A+1],b),p(t[A+2],L),l(w,b,L,M)}function l(M,w,b,L){let A=L+1,_=[];for(let E=0;E<=A;E++){_[E]=[];let H=M.clone().lerp(b,E/A),I=w.clone().lerp(b,E/A),ae=A-E;for(let oe=0;oe<=ae;oe++)oe===0&&E===A?_[E][oe]=H:_[E][oe]=H.clone().lerp(I,oe/ae)}for(let E=0;E<A;E++)for(let H=0;H<2*(A-E)-1;H++){let I=Math.floor(H/2);H%2===0?(u(_[E][I+1]),u(_[E+1][I]),u(_[E][I])):(u(_[E][I+1]),u(_[E+1][I+1]),u(_[E+1][I]))}}function c(M){let w=new $;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(M),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let M=new $;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];let b=m(M)/2/Math.PI+.5,L=g(M)/Math.PI+.5;o.push(b,1-L)}d(),f()}function f(){for(let M=0;M<o.length;M+=6){let w=o[M+0],b=o[M+2],L=o[M+4],A=Math.max(w,b,L),_=Math.min(w,b,L);A>.9&&_<.1&&(w<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,w){let b=M*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function d(){let M=new $,w=new $,b=new $,L=new $,A=new dt,_=new dt,E=new dt;for(let H=0,I=0;H<r.length;H+=9,I+=6){M.set(r[H+0],r[H+1],r[H+2]),w.set(r[H+3],r[H+4],r[H+5]),b.set(r[H+6],r[H+7],r[H+8]),A.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),E.set(o[I+4],o[I+5]),L.copy(M).add(w).add(b).divideScalar(3);let ae=m(L);S(A,I+0,M,ae),S(_,I+2,w,ae),S(E,I+4,b,ae)}}function S(M,w,b,L){L<0&&M.x===1&&(o[w]=M.x-1),b.x===0&&b.z===0&&(o[w]=L/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ti=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new dt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new $,s=[],r=[],o=[],a=new $,l=new Yt;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(nn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(nn(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends ui{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new dt){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ea=class extends xr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Zh=new $,Jh=new $,pc=new eh,mc=new eh,gc=new eh,ji=class extends ui{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Jh.subVectors(s[0],s[1]).add(s[0]),c=Jh);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),p),S=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);S<1e-4&&(S=1),d<1e-4&&(d=S),m<1e-4&&(m=S),pc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,S,m),mc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,S,m),gc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,S,m)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),mc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),gc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(pc.calc(l),mc.calc(l),gc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $h(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function gd(i,e){let t=1-i;return t*t*e}function _d(i,e){return 2*(1-i)*i*e}function xd(i,e){return i*i*e}function Or(i,e,t,n){return gd(i,e)+_d(i,t)+xd(i,n)}function yd(i,e){let t=1-i;return t*t*t*e}function vd(i,e){let t=1-i;return 3*t*t*i*e}function Md(i,e){return 3*(1-i)*i*i*e}function Sd(i,e){return i*i*i*e}function Br(i,e,t,n,s){return yd(i,e)+vd(i,t)+Md(i,n)+Sd(i,s)}var eo=class extends ui{constructor(e=new dt,t=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new dt){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(e,s.x,r.x,o.x,a.x),Br(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends ui{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(e,s.x,r.x,o.x,a.x),Br(e,s.y,r.y,o.y,a.y),Br(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},to=class extends ui{constructor(e=new dt,t=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new dt){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new dt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends ui{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends ui{constructor(e=new dt,t=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new dt){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,s.x,r.x,o.x),Or(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends ui{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,s.x,r.x,o.x),Or(e,s.y,r.y,o.y),Or(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new dt){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set($h(a,l.x,c.x,h.x,f.x),$h(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new dt().fromArray(s))}return this}},Ia=Object.freeze({__proto__:null,ArcCurve:Ea,CatmullRomCurve3:ji,CubicBezierCurve:eo,CubicBezierCurve3:Ra,EllipseCurve:xr,LineCurve:to,LineCurve3:Ca,QuadraticBezierCurve:no,QuadraticBezierCurve3:io,SplineCurve:so}),Pa=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ia[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ro=class extends Pa{constructor(e){super(),this.type="Path",this.currentPoint=new dt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new to(this.currentPoint.clone(),new dt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new no(this.currentPoint.clone(),new dt(e,t),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new eo(this.currentPoint.clone(),new dt(e,t),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new so(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new xr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hs=class extends ro{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ro().fromJSON(s))}return this}};function bd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Yu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Rd(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let u=t;u<s;u+=t){let p=i[u],d=i[u+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return oo(r,o,t,a,l,c,0),o}function Yu(i,e,t,n,s){let r;if(s===zd(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Kh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Kh(o/n|0,i[o],i[o+1],r);return r&&yr(r,r.next)&&(lo(r),r=r.next),r}function Is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yr(t,t.next)||wn(t.prev,t,t.next)===0)){if(lo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Dd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?wd(i,n,s,r):Td(i)){e.push(l.i,i.i,c.i),lo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ad(Is(i),e),oo(i,e,t,n,s,r,2)):o===2&&Ed(i,e,t,n,s,r):oo(Is(i),e,t,n,s,r,1);break}}}function Td(i){let e=i.prev,t=i,n=i.next;if(wn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=p&&Fr(s,a,r,l,o,c,d.x,d.y)&&wn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function wd(i,e,t,n){let s=i.prev,r=i,o=i.next;if(wn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),d=Math.min(h,f,u),S=Math.max(a,l,c),m=Math.max(h,f,u),g=bc(p,d,e,t,n),M=bc(S,m,e,t,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=g&&b&&b.z<=M;){if(w.x>=p&&w.x<=S&&w.y>=d&&w.y<=m&&w!==s&&w!==o&&Fr(a,h,l,f,c,u,w.x,w.y)&&wn(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=p&&b.x<=S&&b.y>=d&&b.y<=m&&b!==s&&b!==o&&Fr(a,h,l,f,c,u,b.x,b.y)&&wn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=g;){if(w.x>=p&&w.x<=S&&w.y>=d&&w.y<=m&&w!==s&&w!==o&&Fr(a,h,l,f,c,u,w.x,w.y)&&wn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=M;){if(b.x>=p&&b.x<=S&&b.y>=d&&b.y<=m&&b!==s&&b!==o&&Fr(a,h,l,f,c,u,b.x,b.y)&&wn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ad(i,e){let t=i;do{let n=t.prev,s=t.next.next;!yr(n,s)&&Ju(n,t,t.next,s)&&ao(n,s)&&ao(s,n)&&(e.push(n.i,t.i,s.i),lo(t),lo(t.next),t=i=s),t=t.next}while(t!==i);return Is(t)}function Ed(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fd(o,a)){let l=$u(o,a);o=Is(o,o.next),l=Is(l,l.next),oo(o,e,t,n,s,r,0),oo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rd(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Yu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ud(c))}s.sort(Cd);for(let r=0;r<s.length;r++)t=Id(s[r],t);return t}function Cd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Id(i,e){let t=Pd(i,e);if(!t)return e;let n=$u(t,i);return Is(n,n.next),Is(t,t.next)}function Pd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(yr(i,t))return t;do{if(yr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ao(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&Ld(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function Ld(i,e){return wn(i.prev,i,e.prev)<0&&wn(e.next,i,i.next)<0}function Dd(i,e,t,n){let s=i;do s.z===0&&(s.z=bc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nd(s)}function Nd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function bc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ud(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Fr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Zu(i,e,t,n,s,r,o,a)}function Fd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Od(i,e)&&(ao(i,e)&&ao(e,i)&&Bd(i,e)&&(wn(i.prev,i,e.prev)||wn(i,e.prev,e))||yr(i,e)&&wn(i.prev,i,i.next)>0&&wn(e.prev,e,e.next)>0)}function wn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yr(i,e){return i.x===e.x&&i.y===e.y}function Ju(i,e,t,n){let s=oa(wn(i,e,t)),r=oa(wn(i,e,n)),o=oa(wn(t,n,i)),a=oa(wn(t,n,e));return!!(s!==r&&o!==a||s===0&&ra(i,t,e)||r===0&&ra(i,n,e)||o===0&&ra(t,i,n)||a===0&&ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oa(i){return i>0?1:i<0?-1:0}function Od(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ju(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ao(i,e){return wn(i.prev,i,i.next)<0?wn(i,e,i.next)>=0&&wn(i,i.prev,e)>=0:wn(i,e,i.prev)<0||wn(i,i.next,e)<0}function Bd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $u(i,e){let t=Tc(i.i,i.x,i.y),n=Tc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kh(i,e,t,n){let s=Tc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zd(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var wc=class{static triangulate(e,t,n=2){return bd(e,t,n)}},Ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Qh(e),jh(n,e);let o=e.length;t.forEach(Qh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,jh(n,t[l]);let a=wc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var co=class i extends dn{constructor(e=new hs([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:kd,w,b=!1,L,A,_,E;if(g){w=g.getSpacedPoints(h),b=!0,u=!1;let se=g.isCatmullRomCurve3?g.closed:!1;L=g.computeFrenetFrames(h,se),A=new $,_=new $,E=new $}u||(m=0,p=0,d=0,S=0);let H=a.extractPoints(c),I=H.shape,ae=H.holes;!Ni.isClockWise(I)&&(I=I.reverse());for(let se=0,de=ae.length;se<de;se++){let Q=ae[se];Ni.isClockWise(Q)&&(ae[se]=Q.reverse())}function le(se){let Q=10000000000000001e-36,Ae=se[0];for(let Ee=1;Ee<=se.length;Ee++){let Ke=Ee%se.length,ze=se[Ke],pt=ze.x-Ae.x,K=ze.y-Ae.y,re=pt*pt+K*K,C=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Ae.x),Math.abs(Ae.y)),Re=Q*C*C;if(re<=Re){se.splice(Ke,1),Ee--;continue}Ae=ze}}le(I),ae.forEach(le);let be=ae.length,Fe=I;for(let se=0;se<be;se++){let de=ae[se];I=I.concat(de)}function Oe(se,de,Q){return de||Gt("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(de,Q)}let Le=I.length;function Ge(se,de,Q){let Ae,Ee,Ke,ze=se.x-de.x,pt=se.y-de.y,K=Q.x-se.x,re=Q.y-se.y,C=ze*ze+pt*pt,Re=ze*re-pt*K;if(Math.abs(Re)>Number.EPSILON){let me=Math.sqrt(C),Ue=Math.sqrt(K*K+re*re),ne=de.x-pt/me,pe=de.y+ze/me,We=Q.x-re/Ue,Ze=Q.y+K/Ue,R=((We-ne)*re-(Ze-pe)*K)/(ze*re-pt*K);Ae=ne+ze*R-se.x,Ee=pe+pt*R-se.y;let v=Ae*Ae+Ee*Ee;if(v<=2)return new dt(Ae,Ee);Ke=Math.sqrt(v/2)}else{let me=!1;ze>Number.EPSILON?K>Number.EPSILON&&(me=!0):ze<-Number.EPSILON?K<-Number.EPSILON&&(me=!0):Math.sign(pt)===Math.sign(re)&&(me=!0),me?(Ae=-pt,Ee=ze,Ke=Math.sqrt(C)):(Ae=ze,Ee=pt,Ke=Math.sqrt(C/2))}return new dt(Ae/Ke,Ee/Ke)}let D=[];for(let se=0,de=Fe.length,Q=de-1,Ae=se+1;se<de;se++,Q++,Ae++)Q===de&&(Q=0),Ae===de&&(Ae=0),D[se]=Ge(Fe[se],Fe[Q],Fe[Ae]);let X=[],_e,ie=D.concat();for(let se=0,de=be;se<de;se++){let Q=ae[se];_e=[];for(let Ae=0,Ee=Q.length,Ke=Ee-1,ze=Ae+1;Ae<Ee;Ae++,Ke++,ze++)Ke===Ee&&(Ke=0),ze===Ee&&(ze=0),_e[Ae]=Ge(Q[Ae],Q[Ke],Q[ze]);X.push(_e),ie=ie.concat(_e)}let Be;if(m===0)Be=Ni.triangulateShape(Fe,ae);else{let se=[],de=[];for(let Q=0;Q<m;Q++){let Ae=Q/m,Ee=p*Math.cos(Ae*Math.PI/2),Ke=d*Math.sin(Ae*Math.PI/2)+S;for(let ze=0,pt=Fe.length;ze<pt;ze++){let K=Oe(Fe[ze],D[ze],Ke);ee(K.x,K.y,-Ee),Ae===0&&se.push(K)}for(let ze=0,pt=be;ze<pt;ze++){let K=ae[ze];_e=X[ze];let re=[];for(let C=0,Re=K.length;C<Re;C++){let me=Oe(K[C],_e[C],Ke);ee(me.x,me.y,-Ee),Ae===0&&re.push(me)}Ae===0&&de.push(re)}}Be=Ni.triangulateShape(se,de)}let O=Be.length,P=d+S;for(let se=0;se<Le;se++){let de=u?Oe(I[se],ie[se],P):I[se];b?(_.copy(L.normals[0]).multiplyScalar(de.x),A.copy(L.binormals[0]).multiplyScalar(de.y),E.copy(w[0]).add(_).add(A),ee(E.x,E.y,E.z)):ee(de.x,de.y,0)}for(let se=1;se<=h;se++)for(let de=0;de<Le;de++){let Q=u?Oe(I[de],ie[de],P):I[de];b?(_.copy(L.normals[se]).multiplyScalar(Q.x),A.copy(L.binormals[se]).multiplyScalar(Q.y),E.copy(w[se]).add(_).add(A),ee(E.x,E.y,E.z)):ee(Q.x,Q.y,f/h*se)}for(let se=m-1;se>=0;se--){let de=se/m,Q=p*Math.cos(de*Math.PI/2),Ae=d*Math.sin(de*Math.PI/2)+S;for(let Ee=0,Ke=Fe.length;Ee<Ke;Ee++){let ze=Oe(Fe[Ee],D[Ee],Ae);ee(ze.x,ze.y,f+Q)}for(let Ee=0,Ke=ae.length;Ee<Ke;Ee++){let ze=ae[Ee];_e=X[Ee];for(let pt=0,K=ze.length;pt<K;pt++){let re=Oe(ze[pt],_e[pt],Ae);b?ee(re.x,re.y+w[h-1].y,w[h-1].x+Q):ee(re.x,re.y,f+Q)}}}T(),U();function T(){let se=s.length/3;if(u){let de=0,Q=Le*de;for(let Ae=0;Ae<O;Ae++){let Ee=Be[Ae];ge(Ee[2]+Q,Ee[1]+Q,Ee[0]+Q)}de=h+m*2,Q=Le*de;for(let Ae=0;Ae<O;Ae++){let Ee=Be[Ae];ge(Ee[0]+Q,Ee[1]+Q,Ee[2]+Q)}}else{for(let de=0;de<O;de++){let Q=Be[de];ge(Q[2],Q[1],Q[0])}for(let de=0;de<O;de++){let Q=Be[de];ge(Q[0]+Le*h,Q[1]+Le*h,Q[2]+Le*h)}}n.addGroup(se,s.length/3-se,0)}function U(){let se=s.length/3,de=0;B(Fe,de),de+=Fe.length;for(let Q=0,Ae=ae.length;Q<Ae;Q++){let Ee=ae[Q];B(Ee,de),de+=Ee.length}n.addGroup(se,s.length/3-se,1)}function B(se,de){let Q=se.length;for(;--Q>=0;){let Ae=Q,Ee=Q-1;Ee<0&&(Ee=se.length-1);for(let Ke=0,ze=h+m*2;Ke<ze;Ke++){let pt=Le*Ke,K=Le*(Ke+1),re=de+Ae+pt,C=de+Ee+pt,Re=de+Ee+K,me=de+Ae+K;Ne(re,C,Re,me)}}}function ee(se,de,Q){l.push(se),l.push(de),l.push(Q)}function ge(se,de,Q){ue(se),ue(de),ue(Q);let Ae=s.length/3,Ee=M.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);De(Ee[0]),De(Ee[1]),De(Ee[2])}function Ne(se,de,Q,Ae){ue(se),ue(de),ue(Ae),ue(de),ue(Q),ue(Ae);let Ee=s.length/3,Ke=M.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);De(Ke[0]),De(Ke[1]),De(Ke[3]),De(Ke[1]),De(Ke[2]),De(Ke[3])}function ue(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function De(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ia[s.type]().fromJSON(s)),new i(n,e.options)}},kd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],p=e[s*3+1],d=e[s*3+2],S=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-f),new dt(u,1-d),new dt(S,1-g)]:[new dt(a,1-l),new dt(h,1-f),new dt(p,1-d),new dt(m,1-g)]}};function Gd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var us=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ho=class i extends dn{constructor(e=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new $,u=new dt,p=new $,d=new $,S=new $,m=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,p.x=g*1,p.y=-m,p.z=g*0,S.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),l.push(p.x,p.y,p.z),S.copy(d)}for(let M=0;M<=t;M++){let w=n+M*h*s,b=Math.sin(w),L=Math.cos(w);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*b,f.y=e[A].y,f.z=e[A].x*L,o.push(f.x,f.y,f.z),u.x=M/t,u.y=A/(e.length-1),a.push(u.x,u.y);let _=l[3*A+0]*b,E=l[3*A+1],H=l[3*A+0]*L;c.push(_,E,H)}}for(let M=0;M<t;M++)for(let w=0;w<e.length-1;w++){let b=w+M*e.length,L=b,A=b+e.length,_=b+e.length+1,E=b+1;r.push(L,A,E),r.push(_,E,A)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var En=class i extends dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,p=[],d=[],S=[],m=[];for(let g=0;g<h;g++){let M=g*u-o;for(let w=0;w<c;w++){let b=w*f-r;d.push(b,-M,0),S.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let w=M+c*g,b=M+c*(g+1),L=M+1+c*(g+1),A=M+1+c*g;p.push(w,b,A),p.push(b,L,A)}this.setIndex(p),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(S,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},uo=class i extends dn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,p=new $,d=new dt;for(let S=0;S<=s;S++){for(let m=0;m<=n;m++){let g=r+m/n*o;p.x=f*Math.cos(g),p.y=f*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}f+=u}for(let S=0;S<s;S++){let m=S*(n+1);for(let g=0;g<n;g++){let M=g+m,w=M,b=M+n+1,L=M+n+2,A=M+1;a.push(w,b,A),a.push(b,L,A)}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},fo=class i extends dn{constructor(e=new hs([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function c(h){let f=s.length/3,u=h.extractPoints(t),p=u.shape,d=u.holes;Ni.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let M=d[m];Ni.isClockWise(M)===!0&&(d[m]=M.reverse())}let S=Ni.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let M=d[m];p=p.concat(M)}for(let m=0,g=p.length;m<g;m++){let M=p[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,g=S.length;m<g;m++){let M=S[m],w=M[0]+f,b=M[1]+f,L=M[2]+f;n.push(w,b,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Vd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Vd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var xn=class i extends dn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new $,u=new $,p=[],d=[],S=[],m=[];for(let g=0;g<=n;g++){let M=[],w=g/n,b=o+w*a,L=e*Math.cos(b),A=Math.sqrt(e*e-L*L),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let H=E/t,I=s+H*r;f.x=-A*Math.cos(I),f.y=L,f.z=A*Math.sin(I),d.push(f.x,f.y,f.z),u.copy(f).normalize(),S.push(u.x,u.y,u.z),m.push(H+_,1-w),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let w=h[g][M+1],b=h[g][M],L=h[g+1][M],A=h[g+1][M+1];(g!==0||o>0)&&p.push(w,b,A),(g!==n-1||l<Math.PI)&&p.push(b,L,A)}this.setIndex(p),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(S,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ps=class i extends dn{constructor(e=new io(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new $,l=new $,c=new dt,h=new $,f=[],u=[],p=[],d=[];S(),this.setIndex(d),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(p,2));function S(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),M(),g()}function m(w){h=e.getPointAt(w/t,h);let b=o.normals[w],L=o.binormals[w];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,E=Math.sin(_),H=-Math.cos(_);l.x=H*b.x+E*L.x,l.y=H*b.y+E*L.y,l.z=H*b.z+E*L.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=t;w++)for(let b=1;b<=s;b++){let L=(s+1)*(w-1)+(b-1),A=(s+1)*w+(b-1),_=(s+1)*w+b,E=(s+1)*(w-1)+b;d.push(L,A,E),d.push(A,_,E)}}function M(){for(let w=0;w<=t;w++)for(let b=0;b<=s;b++)c.x=w/t,c.y=b/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ia[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(eu(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(eu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:on.workingColorSpace}var Ku={clone:Os,merge:Yn},Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=Hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _n().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},La=class extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Da=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Na=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vc:r=e,a=2*t-n;break;case Mc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:o=e,l=2*n-t;break;case Mc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-t)/(s-t),S=d*d,m=S*d,g=-u*m+2*u*S-u*d,M=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*d+1,w=(-1-p)*m+(1.5+p)*S+.5*d,b=p*m-p*S;for(let L=0;L!==a;++L)r[L]=g*o[h+L]+M*o[c+L]+w*o[l+L]+b*o[f+L];return r}},Fa=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Oa=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ba=class extends fs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-t)/(s-t),S=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*S+o[l+m]*d;return r}let u=a*2,p=e-1;for(let d=0;d!==a;++d){let S=o[c+d],m=o[l+d],g=p*u+d*2,M=f[g],w=f[g+1],b=e*u+d*2,L=h[b],A=h[b+1],_=Yd(n,t,M,L,s);r[d]=Qu(_,S,w,A,m)}return r}};function Qu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Yd(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Qu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=qd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nr(t,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nr(e.times,Array),values:nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),aa(e.settings)&&(n.settings={inTangents:nr(e.settings.inTangents,Array),outTangents:nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ba(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case ua:t=this.InterpolantFactoryMethodSmooth;break;case xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;aa(this.settings)&&(tu(this.settings.inTangents,e),tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;aa(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Gt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Zf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let d=0;d!==n;++d){let S=t[f+d];if(S!==t[u+d]||S!==t[p+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Ma;var ds=class extends fi{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=zr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="color";var ka=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="number";var Ga=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},po=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends fi{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=zr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="vector";var Ha=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ju=new Ha,Wa=class{constructor(e){this.manager=e!==void 0?e:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=class extends On{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vr=class extends mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_c=new Yt,iu=new $,su=new $,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new _n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(iu),su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){_c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_c,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(_c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},la=new $,ca=new Hn,Pi=new $,go=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(la,ca,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new $,ru=new dt,ou=new dt,Kn=class extends go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,ru,ou),t.subVectors(ou,ru)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _o=class extends go{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ac=class extends Xa{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new Ac}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ir=-90,sr=1,Mr=class extends On{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new Kn(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new Kn(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new Kn(ir,sr,e,t);a.layers=this.layers,this.add(a);let l=new Kn(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new Kn(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},qa=class extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",Zd=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",Jd="[^"+nh.replace("\\.","")+"]",$d=/((?:WC+[\/:])*)/.source.replace("WC",ih),Kd=/(WCOD+)?/.source.replace("WCOD",Jd),Qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),ep=new RegExp("^"+$d+Kd+Qd+jd+"$"),tp=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"],Ec=class{constructor(e,t,n){let s=n||vn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zd,"")}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(t.objectIndex)||ha.includes(s)||ha.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=Ec;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);var Rc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function sh(i,e,t,n){let s=np(n);switch(t){case Yc:return i*e;case Ka:return i*e/s.components*s.byteLength;case Qa:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case ja:return i*e*2/s.components*s.byteLength;case Zc:return i*e*3/s.components*s.byteLength;case Ri:return i*e*4/s.components*s.byteLength;case el:return i*e*4/s.components*s.byteLength;case So:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(e,8)/4;case tl:case il:return Math.max(i,8)*Math.max(e,8)/2;case rl:case ol:case ll:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case al:case Ao:case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wl:case Al:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Eo:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function np(i){switch(i){case si:case Hc:return{byteLength:1,components:1};case br:case Wc:case Ei:return{byteLength:2,components:1};case Ja:case $a:return{byteLength:2,components:4};case Ai:case Za:case ti:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lp(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let S=u[p],m=u[d];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++p,u[p]=m)}u.length=p+1;for(let d=0,S=u.length;d<S;d++){let m=u[d];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var cp=`#ifdef USE_ALPHAHASH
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
	`)}var At={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Gi={basic:{uniforms:Yn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:en.meshbasic_vert,fragmentShader:en.meshbasic_frag},lambert:{uniforms:Yn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:en.meshlambert_vert,fragmentShader:en.meshlambert_frag},phong:{uniforms:Yn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:en.meshphong_vert,fragmentShader:en.meshphong_frag},standard:{uniforms:Yn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag},toon:{uniforms:Yn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new zt(0)}}]),vertexShader:en.meshtoon_vert,fragmentShader:en.meshtoon_frag},matcap:{uniforms:Yn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:en.meshmatcap_vert,fragmentShader:en.meshmatcap_frag},points:{uniforms:Yn([At.points,At.fog]),vertexShader:en.points_vert,fragmentShader:en.points_frag},dashed:{uniforms:Yn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:en.linedashed_vert,fragmentShader:en.linedashed_frag},depth:{uniforms:Yn([At.common,At.displacementmap]),vertexShader:en.depth_vert,fragmentShader:en.depth_frag},normal:{uniforms:Yn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:en.meshnormal_vert,fragmentShader:en.meshnormal_frag},sprite:{uniforms:Yn([At.sprite,At.fog]),vertexShader:en.sprite_vert,fragmentShader:en.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:en.background_vert,fragmentShader:en.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:en.backgroundCube_vert,fragmentShader:en.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:en.cube_vert,fragmentShader:en.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:en.equirect_vert,fragmentShader:en.equirect_frag},distance:{uniforms:Yn([At.common,At.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:en.distance_vert,fragmentShader:en.distance_frag},shadow:{uniforms:Yn([At.lights,At.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:en.shadow_vert,fragmentShader:en.shadow_frag}};Gi.physical={uniforms:Yn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag};var Nl={r:0,b:0,g:0},X0=new Yt,bf=new Zt;bf.set(-1,0,0,0,1,0,0,0,1);function q0(i,e,t,n,s,r){let o=new zt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,d=null;function S(L){let A=L.isScene===!0?L.background:null;if(A&&A.isTexture){let _=A.mapping;(_===es||_===_s||_===vo||_===Mo)&&L.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=m(L):A=e.get(A)}return A}function m(L){let A=L.background,_=p.get(L);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(L,_));let E=L.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==E){let H=A.image;if(!(H&&(A.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;d===null&&(d=new ah(i)),_.renderTarget=d.fromTexture(A,E,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function g(L){let A=!1,_=S(L);_===null?w(o,a):_&&_.isColor&&(w(_,1),A=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(L,A){let _=S(A);_&&_.isCubeTexture?(c===void 0&&(c=new Ut(new ln(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Os(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,H,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bf),c.material.toneMapped=on.getTransfer(_.colorSpace)!==fn,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ut(new En(2,2),new _i({name:"BackgroundMaterial",uniforms:Os(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=on.getTransfer(_.colorSpace)!==fn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function w(L,A){L.getRGB(Nl,th(i)),t.buffers.color.setClear(Nl.r,Nl.g,Nl.b,A,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(L,A=1){o.set(L),a=A,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(L){a=L,w(o,a)},render:g,addToRenderList:M,dispose:b}}function Y0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(ae,oe,le,be,Fe){let Oe=!1,Le=f(ae,be,le,oe);r!==Le&&(r=Le,c(r.object)),Oe=p(ae,be,le,Fe),Oe&&d(ae,be,le,Fe),Fe!==null&&e.update(Fe,i.ELEMENT_ARRAY_BUFFER),(Oe||o)&&(o=!1,b(ae,oe,le,be),Fe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Fe).buffer))}function l(){return i.createVertexArray()}function c(ae){return i.bindVertexArray(ae)}function h(ae){return i.deleteVertexArray(ae)}function f(ae,oe,le,be){let Fe=be.wireframe===!0,Oe=n[oe.id];Oe===void 0&&(Oe={},n[oe.id]=Oe);let Le=ae.isInstancedMesh===!0?ae.id:0,Ge=Oe[Le];Ge===void 0&&(Ge={},Oe[Le]=Ge);let D=Ge[le.id];D===void 0&&(D={},Ge[le.id]=D);let X=D[Fe];return X===void 0&&(X=u(l()),D[Fe]=X),X}function u(ae){let oe=[],le=[],be=[];for(let Fe=0;Fe<t;Fe++)oe[Fe]=0,le[Fe]=0,be[Fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:oe,enabledAttributes:le,attributeDivisors:be,object:ae,attributes:{},index:null}}function p(ae,oe,le,be){let Fe=r.attributes,Oe=oe.attributes,Le=0,Ge=le.getAttributes();for(let D in Ge)if(Ge[D].location>=0){let _e=Fe[D],ie=Oe[D];if(ie===void 0&&(D==="instanceMatrix"&&ae.instanceMatrix&&(ie=ae.instanceMatrix),D==="instanceColor"&&ae.instanceColor&&(ie=ae.instanceColor)),_e===void 0||_e.attribute!==ie||ie&&_e.data!==ie.data)return!0;Le++}return r.attributesNum!==Le||r.index!==be}function d(ae,oe,le,be){let Fe={},Oe=oe.attributes,Le=0,Ge=le.getAttributes();for(let D in Ge)if(Ge[D].location>=0){let _e=Oe[D];_e===void 0&&(D==="instanceMatrix"&&ae.instanceMatrix&&(_e=ae.instanceMatrix),D==="instanceColor"&&ae.instanceColor&&(_e=ae.instanceColor));let ie={};ie.attribute=_e,_e&&_e.data&&(ie.data=_e.data),Fe[D]=ie,Le++}r.attributes=Fe,r.attributesNum=Le,r.index=be}function S(){let ae=r.newAttributes;for(let oe=0,le=ae.length;oe<le;oe++)ae[oe]=0}function m(ae){g(ae,0)}function g(ae,oe){let le=r.newAttributes,be=r.enabledAttributes,Fe=r.attributeDivisors;le[ae]=1,be[ae]===0&&(i.enableVertexAttribArray(ae),be[ae]=1),Fe[ae]!==oe&&(i.vertexAttribDivisor(ae,oe),Fe[ae]=oe)}function M(){let ae=r.newAttributes,oe=r.enabledAttributes;for(let le=0,be=oe.length;le<be;le++)oe[le]!==ae[le]&&(i.disableVertexAttribArray(le),oe[le]=0)}function w(ae,oe,le,be,Fe,Oe,Le){Le===!0?i.vertexAttribIPointer(ae,oe,le,Fe,Oe):i.vertexAttribPointer(ae,oe,le,be,Fe,Oe)}function b(ae,oe,le,be){S();let Fe=be.attributes,Oe=le.getAttributes(),Le=oe.defaultAttributeValues;for(let Ge in Oe){let D=Oe[Ge];if(D.location>=0){let X=Fe[Ge];if(X===void 0&&(Ge==="instanceMatrix"&&ae.instanceMatrix&&(X=ae.instanceMatrix),Ge==="instanceColor"&&ae.instanceColor&&(X=ae.instanceColor)),X!==void 0){let _e=X.normalized,ie=X.itemSize,Be=e.get(X);if(Be===void 0)continue;let O=Be.buffer,P=Be.type,T=Be.bytesPerElement,U=P===i.INT||P===i.UNSIGNED_INT||X.gpuType===Za;if(X.isInterleavedBufferAttribute){let B=X.data,ee=B.isInterleavedBuffer===!0?B.stride:B.itemSize,ge=X.offset;if(B.isInstancedInterleavedBuffer||B.isInstancedBufferAttribute){for(let Ne=0;Ne<D.locationSize;Ne++)g(D.location+Ne,B.meshPerAttribute);ae.isInstancedMesh!==!0&&be._maxInstanceCount===void 0&&(be._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Ne=0;Ne<D.locationSize;Ne++)m(D.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Ne=0;Ne<D.locationSize;Ne++)w(D.location+Ne,ie/D.locationSize,P,_e,ee*T,(ge+ie/D.locationSize*Ne)*T,U)}else{if(X.isInstancedBufferAttribute){for(let B=0;B<D.locationSize;B++)g(D.location+B,X.meshPerAttribute);ae.isInstancedMesh!==!0&&be._maxInstanceCount===void 0&&(be._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let B=0;B<D.locationSize;B++)m(D.location+B);i.bindBuffer(i.ARRAY_BUFFER,O);for(let B=0;B<D.locationSize;B++)w(D.location+B,ie/D.locationSize,P,_e,ie*T,ie/D.locationSize*B*T,U)}}else if(Le!==void 0){let _e=Le[Ge];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(D.location,_e);break;case 3:i.vertexAttrib3fv(D.location,_e);break;case 4:i.vertexAttrib4fv(D.location,_e);break;default:i.vertexAttrib1fv(D.location,_e)}}}}M()}function L(){H();for(let ae in n){let oe=n[ae];for(let le in oe){let be=oe[le];for(let Fe in be){let Oe=be[Fe];for(let Le in Oe)h(Oe[Le].object),delete Oe[Le];delete be[Fe]}}delete n[ae]}}function A(ae){if(n[ae.id]===void 0)return;let oe=n[ae.id];for(let le in oe){let be=oe[le];for(let Fe in be){let Oe=be[Fe];for(let Le in Oe)h(Oe[Le].object),delete Oe[Le];delete be[Fe]}}delete n[ae.id]}function _(ae){for(let oe in n){let le=n[oe];for(let be in le){let Fe=le[be];if(Fe[ae.id]===void 0)continue;let Oe=Fe[ae.id];for(let Le in Oe)h(Oe[Le].object),delete Oe[Le];delete Fe[ae.id]}}}function E(ae){for(let oe in n){let le=n[oe],be=ae.isInstancedMesh===!0?ae.id:0,Fe=le[be];if(Fe!==void 0){for(let Oe in Fe){let Le=Fe[Oe];for(let Ge in Le)h(Le[Ge].object),delete Le[Ge];delete Fe[Oe]}delete le[be],Object.keys(le).length===0&&delete n[oe]}}}function H(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:I,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:m,disableUnusedAttributes:M}}function Z0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function J0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ri&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==si&&_!==ti&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:S,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:b,maxSamples:L,samples:A}}function $0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ci,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,w=M*4,b=g.clippingState||null;l.value=b,b=h(d,u,w,p);for(let L=0;L!==w;++L)b[L]=t[L];g.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,d){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=l.value,d!==!0||m===null){let g=p+S*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,b=p;w!==S;++w,b+=4)o.copy(f[w]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var sf=256,K0=3,Q0=20,Tf=256,wf=16,j0=3,eg=new $,tg=new zt,Bl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=eg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(tg));let m=new Mr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sf,Ll(e))}_fromTexture(e,t){e.mapping===es||e.mapping===_s?this._setSize(e.image.length===0?sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ol(e,!1,!1),n=Math.log2(e)-K0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ol(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ng(),this._integrationMaterial=ig());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-j0)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Tf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ng(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function rg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===vo||p===Mo)if(e.has(u)){let d=e.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let S=new Io(d.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",c),a(S.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===vo||p===Mo,S=p===es||p===_s;if(d||S){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Bl(i)),m=d?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return d&&M&&M.height>0||S&&M&&l(M)?(n===null&&(n=new Bl(i)),m=d?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===vo?u.mapping=es:p===Mo&&(u.mapping=_s),u}function l(u){let p=0,d=6;for(let S=0;S<d;S++)u[S]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function og(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function ag(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let S=r.get(d);S&&(e.remove(S),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function h(d){let S=d.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function f(d){let S=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let M=S!==null?S.count:m.count-1,w=m.count>=65535?pr:dr,b=new w(Math.ceil(M/3)*6,1),L=b.array;if(S!==null){let _=S.array;g=S.version;for(let E=0,H=0;E<M;E+=3){let I=_[E+0],ae=_[E+1],oe=_[E+2];L[H++]=I,L[H++]=ae,L[H++]=ae,L[H++]=oe,L[H++]=oe,L[H++]=I}}else{g=m.version;for(let _=0,E=0;_<M;_+=3){let H=_+0,I=_+1,ae=_+2;L[E++]=H,L[E++]=I,L[E++]=I,L[E++]=ae,L[E++]=ae,L[E++]=H}}b.version=g;let A=r.get(d);A&&e.remove(A),r.set(d,b)}function u(d){let S=r.get(d);if(S){let m=d.index;m!==null&&S.version<m.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in s){let S=s[d].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function lg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let S=0;for(let m=0;m<p;m++)S+=u[m];t.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hg(i,e,t){let n=new WeakMap,s=new _n;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let H=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;p===!0&&(w=1),d===!0&&(w=2),S===!0&&(w=3);let b=a.attributes.position.count*w,L=1;b>e.maxTextureSize&&(L=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*L*4*f),_=new Wr(A,b,L,f);_.type=ti,_.needsUpdate=!0;let E=w*4;for(let I=0;I<f;I++){let ae=m[I],oe=g[I],le=M[I],be=b*L*4*I;for(let Fe=0;Fe<ae.count;Fe++){let Oe=Fe*E;p===!0&&(s.fromBufferAttribute(ae,Fe),A[be+Oe+0]=s.x,A[be+Oe+1]=s.y,A[be+Oe+2]=s.z,A[be+Oe+3]=0),d===!0&&(s.fromBufferAttribute(oe,Fe),A[be+Oe+4]=s.x,A[be+Oe+5]=s.y,A[be+Oe+6]=s.z,A[be+Oe+7]=0),S===!0&&(s.fromBufferAttribute(le,Fe),A[be+Oe+8]=s.x,A[be+Oe+9]=s.y,A[be+Oe+10]=s.z,A[be+Oe+11]=le.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new dt(b,L)},n.set(a,u),a.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ug(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var fg={[Uc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[yo]:"ACES_FILMIC_TONE_MAPPING",[zc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Bc]:"CUSTOM_TONE_MAPPING"};function dg(i,e,t,n,s,r){let o=new hi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new dn;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let f=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ut(h,f),p=new _o(-1,1,1,-1,0,1),d=null,S=null,m=!1,g,M=null,w=[],b=!1,L=performance.now();this.setSize=function(A,_){o.setSize(A,_),a!==null&&a.setSize(A,_),l!==null&&l.setSize(A,_);for(let E=0;E<w.length;E++){let H=w[E];H.setSize&&H.setSize(A,_)}},this.setEffects=function(A){w=A,b=w.length>0&&w[0].isRenderPass===!0;let _=o.width,E=o.height;w.length>0&&a===null&&(a=new hi(_,E,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new hi(_,E,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&w.some(I=>I.needsDepthTexture===!0);H!==(o.depthTexture!==null)&&(H===!0&&c===null&&(c=new Ki(_,E),r===!0&&(c.format=zi,c.type=Fs)),o.dispose(),o.depthTexture=H?c:null,o.resolveDepthBuffer=H,o.storeMultisampledDepthBuffer=H);for(let I=0;I<w.length;I++){let ae=w[I];ae.setSize&&ae.setSize(_,E),H&&ae.needsDepthTexture===!0&&ae.setDepthTexture&&ae.setDepthTexture(c)}},this.begin=function(A,_){if(m||A.toneMapping===Bi&&w.length===0)return!1;if(M=_,_!==null){let E=_.width,H=_.height;(o.width!==E||o.height!==H)&&this.setSize(E,H)}return b===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=Bi,!0},this.hasRenderPass=function(){return b},this.end=function(A){A.toneMapping=g,m=!0;let _=performance.now(),E=(_-L)/1e3;L=_;let H=o,I=a;for(let ae=0;ae<w.length;ae++){let oe=w[ae];oe.enabled!==!1&&(oe.render(A,I,H,E),oe.needsSwap!==!1&&(H=I,I=I===a?l:a))}if(d!==A.outputColorSpace||S!==A.toneMapping){d=A.outputColorSpace,S=A.toneMapping,f.defines={},on.getTransfer(d)===fn&&(f.defines.SRGB_TRANSFER="");let ae=fg[S];ae&&(f.defines[ae]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=H.texture,A.setRenderTarget(M),A.render(u,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Af=new jn,Ef=new Ki(1,1),Rf=new Kr(1),Cf=new Wr,If=new wa,Pf=new $r,rf=[],of=[],af=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function Ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rf[s];if(r===void 0&&(r=new Float32Array(s),rf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kl(i,e){let t=of[e];t===void 0&&(t=new Int32Array(e),of[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;i.uniform2fv(this.addr,e),zn(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bn(t,e))return;i.uniform3fv(this.addr,e),zn(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;i.uniform4fv(this.addr,e),zn(t,e)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zn(t,e)}else{if(Bn(t,n))return;cf.set(n),i.uniformMatrix2fv(this.addr,!1,cf),zn(t,n)}}function yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zn(t,e)}else{if(Bn(t,n))return;lf.set(n),i.uniformMatrix3fv(this.addr,!1,lf),zn(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zn(t,e)}else{if(Bn(t,n))return;af.set(n),i.uniformMatrix4fv(this.addr,!1,af),zn(t,n)}}function Mg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;i.uniform2iv(this.addr,e),zn(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bn(t,e))return;i.uniform3iv(this.addr,e),zn(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;i.uniform4iv(this.addr,e),zn(t,e)}}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;i.uniform2uiv(this.addr,e),zn(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bn(t,e))return;i.uniform3uiv(this.addr,e),zn(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;i.uniform4uiv(this.addr,e),zn(t,e)}}function Gl(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gl(Ef):r=Af,t.setTexture2D(e||r,s)}function Ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||If,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gl(Rf):r=Pf,t.setTextureCube(e||r,s)}function Lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cf,s)}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return xg;case 35675:return yg;case 35676:return vg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return Tg;case 5125:return wg;case 36294:return Ag;case 36295:return Eg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ng(i,e){i.uniform1fv(this.addr,e)}function Ug(i,e){let t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function Fg(i,e){let t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function Og(i,e){let t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function Bg(i,e){let t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zg(i,e){let t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kg(i,e){let t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gg(i,e){i.uniform1iv(this.addr,e)}function Vg(i,e){i.uniform2iv(this.addr,e)}function Hg(i,e){i.uniform3iv(this.addr,e)}function Wg(i,e){i.uniform4iv(this.addr,e)}function Xg(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function Yg(i,e){i.uniform3uiv(this.addr,e)}function Zg(i,e){i.uniform4uiv(this.addr,e)}function Jg(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gl(Ef):o=Af;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function $g(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||If,r[o])}function Kg(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gl(Rf):o=Pf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Qg(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Bn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cf,r[o])}function jg(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return kg;case 5124:case 35670:return Gg;case 35667:case 35671:return Vg;case 35668:case 35672:return Hg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Qg}}var lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dg(t.type)}},ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}},hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},rh=/(\w+)(\])?(\[|\.)?/g;function hf(i,e){i.seq.push(e),i.map[e.id]=e}function e1(i,e,t){let n=i.name,s=n.length;for(rh.lastIndex=0;;){let r=rh.exec(n),o=rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hf(t,c===void 0?new lh(a,i,e):new ch(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new hh(a),hf(t,f)),t=f}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);e1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function uf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var t1=37297,n1=0;function i1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ff=new Zt;function s1(i){on._getMatrix(ff,on.workingColorSpace,i);let e=`mat3( ${ff.elements.map(t=>t.toFixed(4))} )`;switch(on.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case fn:return[e,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function df(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+i1(i.getShaderSource(e),a)}else return r}function r1(i,e){let t=s1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o1={[Uc]:"Linear",[Fc]:"Reinhard",[Oc]:"Cineon",[yo]:"ACESFilmic",[zc]:"AgX",[kc]:"Neutral",[Bc]:"Custom"};function a1(i,e){let t=o1[e];return t===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ul=new $;function l1(){on.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),e=Ul.y.toFixed(4),t=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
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
`+m);let M=g+S+o,w=g+m+a,b=uf(s,s.VERTEX_SHADER,M),L=uf(s,s.FRAGMENT_SHADER,w);s.attachShader(d,b),s.attachShader(d,L),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function A(I){if(i.debug.checkShaderErrors){let ae=s.getProgramInfoLog(d)||"",oe=s.getShaderInfoLog(b)||"",le=s.getShaderInfoLog(L)||"",be=ae.trim(),Fe=oe.trim(),Oe=le.trim(),Le=!0,Ge=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(Le=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,b,L);else{let D=df(s,b,"vertex"),X=df(s,L,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+be+`
`+D+`
`+X)}else be!==""?Wt("WebGLProgram: Program Info Log:",be):(Fe===""||Oe==="")&&(Ge=!1);Ge&&(I.diagnostics={runnable:Le,programLog:be,vertexShader:{log:Fe,prefix:S},fragmentShader:{log:Oe,prefix:m}})}s.deleteShader(b),s.deleteShader(L),_=new Tr(s,d),E=u1(s,d)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(d,t1)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n1++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=L,this}var b1=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dh(e),t.set(e,n)),n}},dh=class{constructor(e){this.id=b1++,this.code=e,this.usedTimes=0}};function T1(i){return i===xs||i===Ao||i===Eo}function w1(i,e,t,n,s,r){let o=new Xr,a=new fh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,E,H,I,ae,oe){let le=I.fog,be=ae.geometry,Fe=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,Oe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Le=e.get(_.envMap||Fe,Oe),Ge=u[_.type],D=n.precision;_.precision!==null&&(D=n.getMaxPrecision(_.precision),D!==_.precision&&Wt("WebGLProgram.getParameters:",_.precision,"not supported, using",D,"instead."));let X=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,_e=X!==void 0?X.length:0,ie=0;be.morphAttributes.position!==void 0&&(ie=1),be.morphAttributes.normal!==void 0&&(ie=2),be.morphAttributes.color!==void 0&&(ie=3);let Be,O,P,T;if(Ge){let St=Gi[Ge];Be=St.vertexShader,O=St.fragmentShader}else{Be=_.vertexShader,O=_.fragmentShader;let St=a.getVertexShaderStage(_),Ht=a.getFragmentShaderStage(_);a.update(_,St,Ht),P=St.id,T=Ht.id}let U=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),ee=ae.isInstancedMesh===!0,ge=ae.isBatchedMesh===!0,Ne=!!_.map,ue=!!_.matcap,De=!!Le,se=De&&Le.isPMREMTexture===!0,de=!!_.aoMap,Q=!!_.lightMap,Ae=!!_.bumpMap&&_.wireframe===!1,Ee=!!_.normalMap,Ke=!!_.displacementMap,ze=!!_.emissiveMap,pt=!!_.metalnessMap,K=!!_.roughnessMap,re=_.anisotropy>0,C=_.clearcoat>0,Re=_.diffuseRoughness>0,me=_.dispersion>0,Ue=_.retroreflectivity>0,ne=_.iridescence>0,pe=_.sheen>0,We=_.transmission>0,Ze=re&&!!_.anisotropyMap,R=C&&!!_.clearcoatMap,v=C&&!!_.clearcoatNormalMap,G=C&&!!_.clearcoatRoughnessMap,Me=Re&&!!_.diffuseRoughnessMap,we=ne&&!!_.iridescenceMap,st=ne&&!!_.iridescenceThicknessMap,Qe=pe&&!!_.sheenColorMap,he=pe&&!!_.sheenRoughnessMap,Te=!!_.specularMap,et=!!_.specularColorMap,ut=!!_.specularIntensityMap,z=We&&!!_.transmissionMap,ye=We&&!!_.thicknessMap,te=!!_.gradientMap,ke=!!_.alphaMap,qe=_.alphaTest>0,rt=!!_.alphaHash,Mt=!!_.extensions,nt=Bi;_.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Ft=se?Le.isCompressedCubeTexture?Le.image[0].mipmaps:Le.mipmaps:null,Ct={shaderID:Ge,shaderType:_.type,shaderName:_.name,vertexShader:Be,fragmentShader:O,defines:_.defines,customVertexShaderID:P,customFragmentShaderID:T,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:D,batching:ge,batchingColor:ge&&ae._colorsTexture!==null,instancing:ee,instancingColor:ee&&ae.instanceColor!==null,instancingMorph:ee&&ae.morphTexture!==null,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:on.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:ue,envMap:De,envMapMode:De&&Le.mapping,envMapPMREM:se,envMapMaxLod:se?Ft.length-1:null,envMapSize:se?Ft[0].width:null,aoMap:de,lightMap:Q,bumpMap:Ae,normalMap:Ee,displacementMap:Ke,emissiveMap:ze,normalMapObjectSpace:Ee&&_.normalMapType===Lu,normalMapTangentSpace:Ee&&_.normalMapType===Pl,packedNormalMap:Ee&&_.normalMapType===Pl&&T1(_.normalMap.format),metalnessMap:pt,roughnessMap:K,anisotropy:re,anisotropyMap:Ze,clearcoat:C,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:Re,diffuseRoughnessMap:Me,dispersion:me,retroreflection:Ue,iridescence:ne,iridescenceMap:we,iridescenceThicknessMap:st,sheen:pe,sheenColorMap:Qe,sheenRoughnessMap:he,specularMap:Te,specularColorMap:et,specularIntensityMap:ut,transmission:We,transmissionMap:z,thicknessMap:ye,gradientMap:te,opaque:_.transparent===!1&&_.blending===gs&&_.alphaToCoverage===!1,alphaMap:ke,alphaTest:qe,alphaHash:rt,combine:_.combine,mapUv:Ne&&p(_.map.channel),aoMapUv:de&&p(_.aoMap.channel),lightMapUv:Q&&p(_.lightMap.channel),bumpMapUv:Ae&&p(_.bumpMap.channel),normalMapUv:Ee&&p(_.normalMap.channel),displacementMapUv:Ke&&p(_.displacementMap.channel),emissiveMapUv:ze&&p(_.emissiveMap.channel),metalnessMapUv:pt&&p(_.metalnessMap.channel),roughnessMapUv:K&&p(_.roughnessMap.channel),anisotropyMapUv:Ze&&p(_.anisotropyMap.channel),clearcoatMapUv:R&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:st&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:he&&p(_.sheenRoughnessMap.channel),specularMapUv:Te&&p(_.specularMap.channel),specularColorMapUv:et&&p(_.specularColorMap.channel),specularIntensityMapUv:ut&&p(_.specularIntensityMap.channel),transmissionMapUv:z&&p(_.transmissionMap.channel),thicknessMapUv:ye&&p(_.thicknessMap.channel),alphaMapUv:ke&&p(_.alphaMap.channel),vertexTangents:!!be.attributes.tangent&&(Ee||re),vertexNormals:!!be.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,pointsUvs:ae.isPoints===!0&&!!be.attributes.uv&&(Ne||ke),fog:!!le,useFog:_.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||be.attributes.normal===void 0&&Ee===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:B,skinning:ae.isSkinnedMesh===!0,hasPositionAttribute:be.attributes.position!==void 0,morphTargets:be.morphAttributes.position!==void 0,morphNormals:be.morphAttributes.normal!==void 0,morphColors:be.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ie,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:oe.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&on.getTransfer(_.map.colorSpace)===fn,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&on.getTransfer(_.emissiveMap.colorSpace)===fn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dt,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Mt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&_.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function S(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let H in _.defines)E.push(H),E.push(_.defines[H]);return _.isRawShaderMaterial===!1&&(m(E,_),g(E,_)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let E=u[_.type],H;if(E){let I=Gi[E];H=Ku.clone(I.uniforms)}else H=_.uniforms;return H}function w(_,E){let H=h.get(E);return H!==void 0?++H.usedTimes:(H=new S1(i,E,_,s),c.push(H),h.set(E,H)),H}function b(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function L(_){a.remove(_)}function A(){a.dispose()}return{getParameters:d,getProgramCacheKey:S,getUniforms:M,acquireProgram:w,releaseProgram:b,releaseShaderCache:L,programs:c,dispose:A}}function A1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function E1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,d,S,m,g){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:d,materialVariant:o(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:g},i[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=d,M.materialVariant=o(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=m,M.group=g),e++,M}function l(u,p,d,S,m,g,M){M.reversedDepth===!0&&(m=-m);let w=a(u,p,d,S,m,g);d.transmission>0?n.push(w):d.transparent===!0?s.push(w):t.push(w)}function c(u,p,d,S,m,g){let M=a(u,p,d,S,m,g);d.transmission>0?n.unshift(M):d.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,p){t.length>1&&t.sort(u||E1),n.length>1&&n.sort(p||xf),s.length>1&&s.sort(p||xf)}function f(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function R1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yf,i.set(n,[o])):s>=r.length?(o=new yf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function C1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new zt};break;case"SpotLight":t={position:new $,direction:new $,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new zt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":t={color:new zt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function I1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var P1=0;function L1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D1(i){let e=new C1,t=I1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Yt,o=new Yt;function a(c){let h=0,f=0,u=0,p=0,d=0,S=0,m=0,g=0,M=0,w=0,b=0,L=0,A=0,_=0,E=0,H=0;c.sort(L1);for(let ae=0,oe=c.length;ae<oe;ae++){let le=c[ae],be=le.color,Fe=le.intensity,Oe=le.distance,Le=null;if(le.shadow&&le.shadow.map&&(le.shadow.map.texture.format===xs?Le=le.shadow.map.texture:Le=le.shadow.map.depthTexture||le.shadow.map.texture),le.isAmbientLight)h+=be.r*Fe,f+=be.g*Fe,u+=be.b*Fe;else if(le.isSunLight){let Ge=e.get(le);if(Ge.color.copy(le.color).multiplyScalar(le.intensity),le.castShadow){let D=le.shadow,X=t.get(le);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[d]=X,n.sunShadowMap[d]=Le;let _e=D.getViewportCount();for(let ie=0;ie<_e;ie++)n.sunShadowMatrix[S+ie]=D.getMatrix(ie),n.sunShadowCascade[S+ie]=D._cascadeData[ie];S+=_e,d++}n.sun[p]=Ge,p++}else if(le.isDirectionalLight){let Ge=e.get(le);if(Ge.color.copy(le.color).multiplyScalar(le.intensity),le.castShadow){let D=le.shadow,X=t.get(le);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=Le,n.directionalShadowMatrix[m]=le.shadow.matrix,L++}n.directional[m]=Ge,m++}else if(le.isSpotLight){let Ge=e.get(le);Ge.position.setFromMatrixPosition(le.matrixWorld),Ge.color.copy(be).multiplyScalar(Fe),Ge.distance=Oe,Ge.coneCos=Math.cos(le.angle),Ge.penumbraCos=Math.cos(le.angle*(1-le.penumbra)),Ge.decay=le.decay,n.spot[M]=Ge;let D=le.shadow;if(le.map&&(n.spotLightMap[E]=le.map,E++,D.updateMatrices(le),le.castShadow&&H++),n.spotLightMatrix[M]=D.matrix,le.castShadow){let X=t.get(le);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,n.spotShadow[M]=X,n.spotShadowMap[M]=Le,_++}M++}else if(le.isRectAreaLight){let Ge=e.get(le);Ge.color.copy(be).multiplyScalar(Fe),Ge.halfWidth.set(le.width*.5,0,0),Ge.halfHeight.set(0,le.height*.5,0),n.rectArea[w]=Ge,w++}else if(le.isPointLight){let Ge=e.get(le);if(Ge.color.copy(le.color).multiplyScalar(le.intensity),Ge.distance=le.distance,Ge.decay=le.decay,le.castShadow){let D=le.shadow,X=t.get(le);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,X.shadowCameraNear=D.camera.near,X.shadowCameraFar=D.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=Le,n.pointShadowMatrix[g]=le.shadow.matrix,A++}n.point[g]=Ge,g++}else if(le.isHemisphereLight){let Ge=e.get(le);Ge.skyColor.copy(le.color).multiplyScalar(Fe),Ge.groundColor.copy(le.groundColor).multiplyScalar(Fe),n.hemi[b]=Ge,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==M||I.rectAreaLength!==w||I.hemiLength!==b||I.numSunShadows!==d||I.numDirectionalShadows!==L||I.numPointShadows!==A||I.numSpotShadows!==_||I.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=g,n.hemi.length=b,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-H,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=H,I.sunLength=p,I.directionalLength=m,I.pointLength=g,I.spotLength=M,I.rectAreaLength=w,I.hemiLength=b,I.numSunShadows=d,I.numDirectionalShadows=L,I.numPointShadows=A,I.numSpotShadows=_,I.numSpotMaps=E,n.version=P1++)}function l(c,h){let f=0,u=0,p=0,d=0,S=0,m=0,g=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let b=c[M];if(b.isSunLight){let L=n.sun[f];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let L=n.directional[u];L.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),u++}else if(b.isSpotLight){let L=n.spot[d];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let L=n.rectArea[S];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),S++}else if(b.isPointLight){let L=n.point[p];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let L=n.hemi[m];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function vf(i){let e=new D1(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function N1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vf(i),e.set(s,[a])):r>=o.length?(a=new vf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var U1=`void main() {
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
}`,O1=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],B1=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Mf=new Yt,Ro=new $,oh=new $;function z1(i,e,t){let n=new as,s=new dt,r=new dt,o=new _n,a=new Da,l=new Na,c={},h=t.maxTextureSize,f={[ms]:Sn,[Sn]:ms,[Dt]:Dt},u=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:U1,fragmentShader:F1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new dn;d.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ut(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let g=this.type;this.render=function(A,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===cu&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xo);let H=i.getRenderTarget(),I=i.getActiveCubeFace(),ae=i.getActiveMipmapLevel(),oe=i.state;oe.setBlending(Ds),oe.buffers.depth.getReversed()===!0?oe.buffers.color.setClear(0,0,0,0):oe.buffers.color.setClear(1,1,1,1),oe.buffers.depth.setTest(!0),oe.setScissorTest(!1);let le=g!==this.type;le&&_.traverse(function(be){be.material&&(Array.isArray(be.material)?be.material.forEach(Fe=>Fe.needsUpdate=!0):be.material.needsUpdate=!0)});for(let be=0,Fe=A.length;be<Fe;be++){let Oe=A[be],Le=Oe.shadow;if(Le===void 0){Wt("WebGLShadowMap:",Oe,"has no shadow.");continue}if(Le.autoUpdate===!1&&Le.needsUpdate===!1)continue;s.copy(Le.mapSize);let Ge=Le.getFrameExtents();s.multiply(Ge),r.copy(Le.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ge.x),s.x=r.x*Ge.x,Le.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ge.y),s.y=r.y*Ge.y,Le.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(Le.camera._reversedDepth=D,Le.map===null||le===!0){if(Le.map!==null&&(Le.map.depthTexture!==null&&(Le.map.depthTexture.dispose(),Le.map.depthTexture=null),Le.map.dispose()),this.type===Sr){if(Oe.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Le.map=new hi(s.x,s.y,{format:xs,type:Ei,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),Le.map.texture.name=Oe.name+".shadowMap",Le.map.depthTexture=new Ki(s.x,s.y,ti),Le.map.depthTexture.name=Oe.name+".shadowMapDepth",Le.map.depthTexture.format=Ui,Le.map.depthTexture.compareFunction=null,Le.map.depthTexture.minFilter=An,Le.map.depthTexture.magFilter=An}else Oe.isPointLight?(Le.map=new Io(s.x),Le.map.depthTexture=new Kr(s.x,Ai)):(Le.map=new hi(s.x,s.y),Le.map.depthTexture=new Ki(s.x,s.y,Ai)),Le.map.depthTexture.name=Oe.name+".shadowMap",Le.map.depthTexture.format=Ui,this.type===xo?(Le.map.depthTexture.compareFunction=D?$c:Jc,Le.map.depthTexture.minFilter=Qn,Le.map.depthTexture.magFilter=Qn):(Le.map.depthTexture.compareFunction=null,Le.map.depthTexture.minFilter=An,Le.map.depthTexture.magFilter=An);Le.camera.updateProjectionMatrix()}Le.map.isWebGLCubeRenderTarget!==!0&&(Le.map.width!==s.x||Le.map.height!==s.y)&&Le.map.setSize(s.x,s.y);let X=Le.map.isWebGLCubeRenderTarget?6:Le.getViewportCount();Oe.isPointLight!==!0&&Le.updateMatrices(Oe,E);let _e=(Le.camera.layers.mask&4294967294)!==0?Le.camera.layers:E.layers;for(let ie=0;ie<X;ie++){let Be=Le.getCamera(ie);if(Oe.isPointLight){let O=Le.camera,P=Le.matrix,T=Oe.distance||O.far;T!==O.far&&(O.far=T,O.updateProjectionMatrix()),Ro.setFromMatrixPosition(Oe.matrixWorld),O.position.copy(Ro),oh.copy(O.position),oh.add(O1[ie]),O.up.copy(B1[ie]),O.lookAt(oh),O.updateMatrixWorld(),P.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Mf.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Le._frustum.setFromProjectionMatrix(Mf,O.coordinateSystem,O.reversedDepth)}if(Le.map.isWebGLCubeRenderTarget)i.setRenderTarget(Le.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(Le.map),i.clear());let O=Le.getViewport(ie);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),oe.viewport(o)}n=Le.getFrustum(ie),b(_,E,Be,Oe,_e,this.type)}Le.isPointLightShadow!==!0&&this.type===Sr&&M(Le,E),Le.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(H,I,ae)};function M(A,_){let E=e.update(S);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new hi(s.x,s.y,{format:xs,type:Ei}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,E,u,S,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,E,p,S,null)}function w(A,_,E,H){let I=null,ae=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(ae!==void 0)I=ae;else if(I=E.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let oe=I.uuid,le=_.uuid,be=c[oe];be===void 0&&(be={},c[oe]=be);let Fe=be[le];Fe===void 0&&(Fe=I.clone(),be[le]=Fe,_.addEventListener("dispose",L)),I=Fe}if(I.visible=_.visible,I.wireframe=_.wireframe,H===Sr?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:f[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let oe=i.properties.get(I);oe.light=E}return I}function b(A,_,E,H,I,ae){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&ae===Sr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let be=e.update(A),Fe=A.material;if(Array.isArray(Fe)){let Oe=be.groups;for(let Le=0,Ge=Oe.length;Le<Ge;Le++){let D=Oe[Le],X=Fe[D.materialIndex];if(X&&X.visible){let _e=w(A,X,H,ae);A.onBeforeShadow(i,A,_,E,be,_e,D),i.renderBufferDirect(E,null,be,_e,A,D),A.onAfterShadow(i,A,_,E,be,_e,D)}}}else if(Fe.visible){let Oe=w(A,Fe,H,ae);A.onBeforeShadow(i,A,_,E,be,Oe,null),i.renderBufferDirect(E,null,be,Oe,A,null),A.onAfterShadow(i,A,_,E,be,Oe,null)}}let le=A.children;for(let be=0,Fe=le.length;be<Fe;be++)b(le[be],_,E,H,I,ae)}function L(A){A.target.removeEventListener("dispose",L);for(let E in c){let H=c[E],I=A.target.uuid;I in H&&(H[I].dispose(),delete H[I])}}}function k1(i,e){function t(){let z=!1,ye=new _n,te=null,ke=new _n(0,0,0,0);return{setMask:function(qe){te!==qe&&!z&&(i.colorMask(qe,qe,qe,qe),te=qe)},setLocked:function(qe){z=qe},setClear:function(qe,rt,Mt,nt,Ft){Ft===!0&&(qe*=nt,rt*=nt,Mt*=nt),ye.set(qe,rt,Mt,nt),ke.equals(ye)===!1&&(i.clearColor(qe,rt,Mt,nt),ke.copy(ye))},reset:function(){z=!1,te=null,ke.set(-1,0,0,0)}}}function n(){let z=!1,ye=!1,te=null,ke=null,qe=null;return{setReversed:function(rt){if(ye!==rt){let Mt=e.get("EXT_clip_control");rt?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),ye=rt;let nt=qe;qe=null,this.setClear(nt)}},getReversed:function(){return ye},setTest:function(rt){rt?B(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(rt){te!==rt&&!z&&(i.depthMask(rt),te=rt)},setFunc:function(rt){if(ye&&(rt=Vu[rt]),ke!==rt){switch(rt){case da:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=rt}},setLocked:function(rt){z=rt},setClear:function(rt){qe!==rt&&(qe=rt,ye&&(rt=1-rt),i.clearDepth(rt))},reset:function(){z=!1,te=null,ke=null,qe=null,ye=!1}}}function s(){let z=!1,ye=null,te=null,ke=null,qe=null,rt=null,Mt=null,nt=null,Ft=null;return{setTest:function(Ct){z||(Ct?B(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(Ct){ye!==Ct&&!z&&(i.stencilMask(Ct),ye=Ct)},setFunc:function(Ct,St,Ht){(te!==Ct||ke!==St||qe!==Ht)&&(i.stencilFunc(Ct,St,Ht),te=Ct,ke=St,qe=Ht)},setOp:function(Ct,St,Ht){(rt!==Ct||Mt!==St||nt!==Ht)&&(i.stencilOp(Ct,St,Ht),rt=Ct,Mt=St,nt=Ht)},setLocked:function(Ct){z=Ct},setClear:function(Ct){Ft!==Ct&&(i.clearStencil(Ct),Ft=Ct)},reset:function(){z=!1,ye=null,te=null,ke=null,qe=null,rt=null,Mt=null,nt=null,Ft=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],S=null,m=!1,g=null,M=null,w=null,b=null,L=null,A=null,_=null,E=new zt(0,0,0),H=0,I=!1,ae=null,oe=null,le=null,be=null,Fe=null,Oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Le=!1,Ge=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(Ge=parseFloat(/^WebGL (\d)/.exec(D)[1]),Le=Ge>=1):D.indexOf("OpenGL ES")!==-1&&(Ge=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),Le=Ge>=2);let X=null,_e={},ie=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),O=new _n().fromArray(ie),P=new _n().fromArray(Be);function T(z,ye,te,ke){let qe=new Uint8Array(4),rt=i.createTexture();i.bindTexture(z,rt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<te;Mt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,qe):i.texImage2D(ye+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qe);return rt}let U={};U[i.TEXTURE_2D]=T(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=T(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=T(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=T(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(i.DEPTH_TEST),o.setFunc(or),Ee(!1),Ke(Cc),B(i.CULL_FACE),Q(Ds);function B(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ee(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ge(z,ye){return z===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ye&&u[i.READ_FRAMEBUFFER]===ye?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ye),u[i.DRAW_FRAMEBUFFER]=ye,u[i.READ_FRAMEBUFFER]=ye,!0):u[z]===ye?!1:(i.bindFramebuffer(z,ye),u[z]=ye,!0)}function Ne(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),u[z]||null}function ue(z,ye){let te=d,ke=!1;if(z){te=p.get(ye),te===void 0&&(te=[],p.set(ye,te));let qe=z.textures;if(te.length!==qe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Mt=qe.length;rt<Mt;rt++)te[rt]=i.COLOR_ATTACHMENT0+rt;te.length=qe.length,ke=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ke=!0);ke&&i.drawBuffers(te)}function De(z){return S!==z?(i.useProgram(z),S=z,!0):!1}let se={[Ns]:i.FUNC_ADD,[uu]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};se[du]=i.MIN,se[pu]=i.MAX;let de={[mu]:i.ZERO,[gu]:i.ONE,[_u]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[yu]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[Tu]:i.CONSTANT_COLOR,[wu]:i.ONE_MINUS_CONSTANT_COLOR,[Au]:i.CONSTANT_ALPHA,[Eu]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(z,ye,te,ke,qe,rt,Mt,nt,Ft,Ct){if(z===Ds){m===!0&&(ee(i.BLEND),m=!1);return}if(m===!1&&(B(i.BLEND),m=!0),z!==hu){if(z!==g||Ct!==I){if((M!==Ns||L!==Ns)&&(i.blendEquation(i.FUNC_ADD),M=Ns,L=Ns),Ct)switch(z){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",z);break}else switch(z){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ic:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",z);break}w=null,b=null,A=null,_=null,E.set(0,0,0),H=0,g=z,I=Ct}return}qe=qe||ye,rt=rt||te,Mt=Mt||ke,(ye!==M||qe!==L)&&(i.blendEquationSeparate(se[ye],se[qe]),M=ye,L=qe),(te!==w||ke!==b||rt!==A||Mt!==_)&&(i.blendFuncSeparate(de[te],de[ke],de[rt],de[Mt]),w=te,b=ke,A=rt,_=Mt),(nt.equals(E)===!1||Ft!==H)&&(i.blendColor(nt.r,nt.g,nt.b,Ft),E.copy(nt),H=Ft),g=z,I=!1}function Ae(z,ye){z.side===Dt?ee(i.CULL_FACE):B(i.CULL_FACE);let te=z.side===Sn;ye&&(te=!te),Ee(te),z.blending===gs&&z.transparent===!1?Q(Ds):Q(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ke=z.stencilWrite;a.setTest(ke),ke&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),pt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(z){ae!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),ae=z)}function Ke(z){z!==au?(B(i.CULL_FACE),z!==oe&&(z===Cc?i.cullFace(i.BACK):z===lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),oe=z}function ze(z){z!==le&&(Le&&i.lineWidth(z),le=z)}function pt(z,ye,te){z?(B(i.POLYGON_OFFSET_FILL),(be!==ye||Fe!==te)&&(be=ye,Fe=te,o.getReversed()&&(ye=-ye,te=-te),i.polygonOffset(ye,te))):ee(i.POLYGON_OFFSET_FILL)}function K(z){z?B(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function re(z){z===void 0&&(z=i.TEXTURE0+Oe-1),X!==z&&(i.activeTexture(z),X=z)}function C(z,ye,te){te===void 0&&(X===null?te=i.TEXTURE0+Oe-1:te=X);let ke=_e[te];ke===void 0&&(ke={type:void 0,texture:void 0},_e[te]=ke),(ke.type!==z||ke.texture!==ye)&&(X!==te&&(i.activeTexture(te),X=te),i.bindTexture(z,ye||U[z]),ke.type=z,ke.texture=ye)}function Re(){let z=_e[X];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(z){Gt("WebGLState:",z)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(z){Gt("WebGLState:",z)}}function ne(){try{i.texSubImage2D(...arguments)}catch(z){Gt("WebGLState:",z)}}function pe(){try{i.texSubImage3D(...arguments)}catch(z){Gt("WebGLState:",z)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Gt("WebGLState:",z)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Gt("WebGLState:",z)}}function R(){try{i.texStorage2D(...arguments)}catch(z){Gt("WebGLState:",z)}}function v(){try{i.texStorage3D(...arguments)}catch(z){Gt("WebGLState:",z)}}function G(){try{i.texImage2D(...arguments)}catch(z){Gt("WebGLState:",z)}}function Me(){try{i.texImage3D(...arguments)}catch(z){Gt("WebGLState:",z)}}function we(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function st(z,ye){f[z]!==ye&&(i.pixelStorei(z,ye),f[z]=ye)}function Qe(z){O.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),O.copy(z))}function he(z){P.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),P.copy(z))}function Te(z,ye){let te=c.get(ye);te===void 0&&(te=new WeakMap,c.set(ye,te));let ke=te.get(z);ke===void 0&&(ke=i.getUniformBlockIndex(ye,z.name),i.uniformBlockBinding(ye,ke,ke),te.set(z,ke))}function et(z,ye,te){let qe=c.get(ye).get(z);l[qe]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,qe,te),l[qe]=te)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,_e={},u={},l={},p=new WeakMap,d=[],S=null,m=!1,g=null,M=null,w=null,b=null,L=null,A=null,_=null,E=new zt(0,0,0),H=0,I=!1,ae=null,oe=null,le=null,be=null,Fe=null,O.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:B,disable:ee,bindFramebuffer:ge,getBoundFramebuffer:Ne,drawBuffers:ue,useProgram:De,setBlending:Q,setMaterial:Ae,setFlipSided:Ee,setCullFace:Ke,setLineWidth:ze,setPolygonOffset:pt,setScissorTest:K,activeTexture:re,bindTexture:C,unbindTexture:Re,compressedTexImage2D:me,compressedTexImage3D:Ue,texImage2D:G,texImage3D:Me,pixelStorei:st,getParameter:we,updateUBOMapping:Te,uniformBlockBinding:et,texStorage2D:R,texStorage3D:v,texSubImage2D:ne,texSubImage3D:pe,compressedTexSubImage2D:We,compressedTexSubImage3D:Ze,scissor:Qe,viewport:he,reset:ut}}function G1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,S=new FinalizationRegistry(R=>d.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,v){return m?new OffscreenCanvas(R,v):Vr("canvas")}function M(R,v,G){let Me=1,we=Ze(R);if((we.width>G||we.height>G)&&(Me=G/Math.max(we.width,we.height)),Me<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let st=Math.floor(Me*we.width),Qe=Math.floor(Me*we.height);u===void 0&&(u=g(st,Qe));let he=v?g(st,Qe):u;return he.width=st,he.height=Qe,he.getContext("2d").drawImage(R,0,0,st,Qe),Wt("WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+st+"x"+Qe+")."),he}else return"data"in R&&Wt("WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),R;return R}function w(R){return R.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){i.generateMipmap(R)}function L(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,v,G,Me,we,st=!1){if(R!==null){if(i[R]!==void 0)return i[R];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Qe;Me&&(Qe=e.get("EXT_texture_norm16"),Qe||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=v;if(v===i.RED&&(G===i.FLOAT&&(he=i.R32F),G===i.HALF_FLOAT&&(he=i.R16F),G===i.UNSIGNED_BYTE&&(he=i.R8),G===i.UNSIGNED_SHORT&&Qe&&(he=Qe.R16_EXT),G===i.SHORT&&Qe&&(he=Qe.R16_SNORM_EXT)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(he=i.R8UI),G===i.UNSIGNED_SHORT&&(he=i.R16UI),G===i.UNSIGNED_INT&&(he=i.R32UI),G===i.BYTE&&(he=i.R8I),G===i.SHORT&&(he=i.R16I),G===i.INT&&(he=i.R32I)),v===i.RG&&(G===i.FLOAT&&(he=i.RG32F),G===i.HALF_FLOAT&&(he=i.RG16F),G===i.UNSIGNED_BYTE&&(he=i.RG8),G===i.UNSIGNED_SHORT&&Qe&&(he=Qe.RG16_EXT),G===i.SHORT&&Qe&&(he=Qe.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(he=i.RG8UI),G===i.UNSIGNED_SHORT&&(he=i.RG16UI),G===i.UNSIGNED_INT&&(he=i.RG32UI),G===i.BYTE&&(he=i.RG8I),G===i.SHORT&&(he=i.RG16I),G===i.INT&&(he=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(he=i.RGB8UI),G===i.UNSIGNED_SHORT&&(he=i.RGB16UI),G===i.UNSIGNED_INT&&(he=i.RGB32UI),G===i.BYTE&&(he=i.RGB8I),G===i.SHORT&&(he=i.RGB16I),G===i.INT&&(he=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),G===i.UNSIGNED_INT&&(he=i.RGBA32UI),G===i.BYTE&&(he=i.RGBA8I),G===i.SHORT&&(he=i.RGBA16I),G===i.INT&&(he=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_SHORT&&Qe&&(he=Qe.RGB16_EXT),G===i.SHORT&&Qe&&(he=Qe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),v===i.RGBA){let Te=st?Gr:on.getTransfer(we);G===i.FLOAT&&(he=i.RGBA32F),G===i.HALF_FLOAT&&(he=i.RGBA16F),G===i.UNSIGNED_BYTE&&(he=Te===fn?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Qe&&(he=Qe.RGBA16_EXT),G===i.SHORT&&Qe&&(he=Qe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function _(R,v){let G;return R?v===null||v===Ai||v===Fs?G=i.DEPTH24_STENCIL8:v===ti?G=i.DEPTH32F_STENCIL8:v===br&&(G=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ai||v===Fs?G=i.DEPTH_COMPONENT24:v===ti?G=i.DEPTH_COMPONENT32F:v===br&&(G=i.DEPTH_COMPONENT16),G}function E(R,v){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==An&&R.minFilter!==Qn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function H(R){let v=new WeakRef(R);n.get(R).__ref=v,d.add(v),S.register(R,v,v)}function I(R){let v=n.get(R).__ref;v!==void 0&&(d.delete(v),S.unregister(v))}function ae(R){le(R.target)}function oe(R){be(R.target)}function le(R){R.removeEventListener("dispose",ae),I(R),Oe(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function be(R){R.removeEventListener("dispose",oe),I(R),Ge(R)}function Fe(){for(let R of d){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?be(v):le(v))}d.clear(),f.clear()}function Oe(R){let v=n.get(R);if(v.__webglInit===void 0)return;let G=R.source,Me=p.get(G);if(Me){let we=Me[v.__cacheKey];we.usedTimes--,we.usedTimes===0&&Le(R),Object.keys(Me).length===0&&p.delete(G)}n.remove(R)}function Le(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let G=R.source,Me=p.get(G);delete Me[v.__cacheKey],o.memory.textures--}function Ge(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&le(G),R.isWebGLCubeRenderTarget)for(let we=0;we<6;we++){if(Array.isArray(v.__webglFramebuffer[we]))for(let st=0;st<v.__webglFramebuffer[we].length;st++)i.deleteFramebuffer(v.__webglFramebuffer[we][st]);else i.deleteFramebuffer(v.__webglFramebuffer[we]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[we])}else{if(Array.isArray(v.__webglFramebuffer))for(let we=0;we<v.__webglFramebuffer.length;we++)i.deleteFramebuffer(v.__webglFramebuffer[we]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let we=0;we<v.__webglColorRenderbuffer.length;we++)v.__webglColorRenderbuffer[we]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[we]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Me=R.textures;for(let we=0,st=Me.length;we<st;we++){let Qe=n.get(Me[we]);Qe.__webglTexture&&(i.deleteTexture(Qe.__webglTexture),o.memory.textures--),n.remove(Me[we])}n.remove(R)}let D=0;function X(){D=0}function _e(){return D}function ie(R){D=R}function Be(){let R=D;return R>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function O(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function P(R,v){let G=n.get(R);if(R.isVideoTexture&&pe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let Me=R.image;if(Me===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,R,v);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function T(R,v){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Q(G,R,v);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function U(R,v){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Q(G,R,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function B(R,v){let G=n.get(R);if(R.version>0&&G.__version!==R.version){Ae(G,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let ee={[Ln]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},ge={[An]:i.NEAREST,[Ya]:i.NEAREST_MIPMAP_NEAREST,[Vc]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[Iu]:i.LINEAR_MIPMAP_NEAREST,[Us]:i.LINEAR_MIPMAP_LINEAR},Ne={[Nu]:i.NEVER,[Kc]:i.ALWAYS,[Uu]:i.LESS,[Jc]:i.LEQUAL,[Fu]:i.EQUAL,[$c]:i.GEQUAL,[Ou]:i.GREATER,[Bu]:i.NOTEQUAL};function ue(R,v){let G=v.magFilter,Me=v.minFilter;if(v.type===ti&&v.format!==Ui&&v.format!==zi&&e.has("OES_texture_float_linear")===!1&&((G!==An||Me!==An&&Me!==Ya)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=An,Me=Me!==An&&Me!==Qn&&v.mipmaps.length>0?Ya:An),i.texParameteri(R,i.TEXTURE_WRAP_S,ee[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ee[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ee[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ge[G]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ge[Me]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ne[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===An||v.minFilter!==Vc&&v.minFilter!==Us||v.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let we=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,we.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function De(R,v){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",ae),H(v));let Me=v.source,we=p.get(Me);we===void 0&&(we={},p.set(Me,we));let st=O(v);if(st!==R.__cacheKey){we[st]===void 0&&(we[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),we[st].usedTimes++;let Qe=we[R.__cacheKey];Qe!==void 0&&(we[R.__cacheKey].usedTimes--,Qe.usedTimes===0&&Le(v)),R.__cacheKey=st,R.__webglTexture=we[st].texture}return G}function se(R,v,G){return Math.floor(Math.floor(R/G)/v)}function de(R,v,G,Me){let st=R.updateRanges;if(st.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,Me,v.data);else{st.sort((ut,z)=>ut.start-z.start);let Qe=0;for(let ut=1;ut<st.length;ut++){let z=st[Qe],ye=st[ut],te=z.start+z.count,ke=se(ye.start,v.width,4),qe=se(z.start,v.width,4);ye.start<=te+1&&ke===qe&&se(ye.start+ye.count-1,v.width,4)===ke?z.count=Math.max(z.count,ye.start+ye.count-z.start):(++Qe,st[Qe]=ye)}st.length=Qe+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),Te=t.getParameter(i.UNPACK_SKIP_PIXELS),et=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ut=0,z=st.length;ut<z;ut++){let ye=st[ut],te=Math.floor(ye.start/4),ke=Math.ceil(ye.count/4),qe=te%v.width,rt=Math.floor(te/v.width),Mt=ke,nt=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,rt),t.texSubImage2D(i.TEXTURE_2D,0,qe,rt,Mt,nt,G,Me,v.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,et)}}function Q(R,v,G){let Me=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Me=i.TEXTURE_3D);let we=De(R,v),st=v.source;t.bindTexture(Me,R.__webglTexture,i.TEXTURE0+G);let Qe=n.get(st);if(st.version!==Qe.__version||we===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=on.getPrimaries(on.workingColorSpace),Ft=v.colorSpace===Ci?null:on.getPrimaries(v.colorSpace),Ct=v.colorSpace===Ci||nt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Te=M(v.image,!1,s.maxTextureSize);Te=We(v,Te);let et=r.convert(v.format,v.colorSpace),ut=r.convert(v.type),z=A(v.internalFormat,et,ut,v.normalized,v.colorSpace,v.isVideoTexture);ue(Me,v);let ye,te=v.mipmaps,ke=v.isVideoTexture!==!0,qe=Qe.__version===void 0||we===!0,rt=st.dataReady,Mt=E(v,Te);if(v.isDepthTexture)z=_(v.format===zi,v.type),qe&&(ke?t.texStorage2D(i.TEXTURE_2D,1,z,Te.width,Te.height):t.texImage2D(i.TEXTURE_2D,0,z,Te.width,Te.height,0,et,ut,null));else if(v.isDataTexture)if(te.length>0){ke&&qe&&t.texStorage2D(i.TEXTURE_2D,Mt,z,te[0].width,te[0].height);for(let nt=0,Ft=te.length;nt<Ft;nt++)ye=te[nt],ke?rt&&t.texSubImage2D(i.TEXTURE_2D,nt,0,0,ye.width,ye.height,et,ut,ye.data):t.texImage2D(i.TEXTURE_2D,nt,z,ye.width,ye.height,0,et,ut,ye.data);v.generateMipmaps=!1}else ke?(qe&&t.texStorage2D(i.TEXTURE_2D,Mt,z,Te.width,Te.height),rt&&de(v,Te,et,ut)):t.texImage2D(i.TEXTURE_2D,0,z,Te.width,Te.height,0,et,ut,Te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ke&&qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,z,te[0].width,te[0].height,Te.depth);for(let nt=0,Ft=te.length;nt<Ft;nt++)if(ye=te[nt],v.format!==Ri)if(et!==null)if(ke){if(rt)if(v.layerUpdates.size>0){let Ct=sh(ye.width,ye.height,v.format,v.type);for(let St of v.layerUpdates){let Ht=ye.data.subarray(St*Ct/ye.data.BYTES_PER_ELEMENT,(St+1)*Ct/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,St,ye.width,ye.height,1,et,Ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,ye.width,ye.height,Te.depth,et,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,z,ye.width,ye.height,Te.depth,0,ye.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?rt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,ye.width,ye.height,Te.depth,et,ut,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,nt,z,ye.width,ye.height,Te.depth,0,et,ut,ye.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ke&&qe&&t.texStorage2D(i.TEXTURE_2D,Mt,z,te[0].width,te[0].height);for(let nt=0,Ft=te.length;nt<Ft;nt++)ye=te[nt],v.format!==Ri?et!==null?ke?rt&&t.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,ye.width,ye.height,et,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,nt,z,ye.width,ye.height,0,ye.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?rt&&t.texSubImage2D(i.TEXTURE_2D,nt,0,0,ye.width,ye.height,et,ut,ye.data):t.texImage2D(i.TEXTURE_2D,nt,z,ye.width,ye.height,0,et,ut,ye.data)}else if(v.isDataArrayTexture)if(ke){if(qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,z,Te.width,Te.height,Te.depth),rt)if(v.layerUpdates.size>0){let nt=sh(Te.width,Te.height,v.format,v.type);for(let Ft of v.layerUpdates){let Ct=Te.data.subarray(Ft*nt/Te.data.BYTES_PER_ELEMENT,(Ft+1)*nt/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,Te.width,Te.height,1,et,ut,Ct)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,et,ut,Te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,Te.width,Te.height,Te.depth,0,et,ut,Te.data);else if(v.isData3DTexture)ke?(qe&&t.texStorage3D(i.TEXTURE_3D,Mt,z,Te.width,Te.height,Te.depth),rt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,et,ut,Te.data)):t.texImage3D(i.TEXTURE_3D,0,z,Te.width,Te.height,Te.depth,0,et,ut,Te.data);else if(v.isFramebufferTexture){if(qe)if(ke)t.texStorage2D(i.TEXTURE_2D,Mt,z,Te.width,Te.height);else{let nt=Te.width,Ft=Te.height;for(let Ct=0;Ct<Mt;Ct++)t.texImage2D(i.TEXTURE_2D,Ct,z,nt,Ft,0,et,ut,null),nt>>=1,Ft>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Te.hasAttribute("drawable")||Te.setAttribute("drawable",""),Te.parentNode!==nt){nt.appendChild(Te),f.add(v),nt.onpaint=Ht=>{let gn=Ht.changedElements;for(let Wn of f)gn.includes(Wn.image)&&(Wn.needsUpdate=!0)},nt.requestPaint();return}let Ft;try{Ft=nt.getElementImageDefaultSize(Te)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;nt.requestPaint();return}let Ct=Math.ceil(Ft.width),St=Math.ceil(Ft.height);if(Ct===0||St===0)return;(qe||R.__width!==Ct||R.__height!==St)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,St,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ct,R.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Te,{width:Ct,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(ke&&qe){let nt=Ze(te[0]);t.texStorage2D(i.TEXTURE_2D,Mt,z,nt.width,nt.height)}for(let nt=0,Ft=te.length;nt<Ft;nt++)ye=te[nt],ke?rt&&t.texSubImage2D(i.TEXTURE_2D,nt,0,0,et,ut,ye):t.texImage2D(i.TEXTURE_2D,nt,z,et,ut,ye);v.generateMipmaps=!1}else if(ke){if(qe){let nt=Ze(Te);t.texStorage2D(i.TEXTURE_2D,Mt,z,nt.width,nt.height)}rt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,et,ut,Te)}else t.texImage2D(i.TEXTURE_2D,0,z,et,ut,Te);w(v)&&v.mipmapsAutoUpdate===!0&&b(Me),Qe.__version=st.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Ae(R,v,G){if(v.image.length!==6)return;let Me=De(R,v),we=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let st=n.get(we);if(we.version!==st.__version||Me===!0){t.activeTexture(i.TEXTURE0+G);let Qe=on.getPrimaries(on.workingColorSpace),he=v.colorSpace===Ci?null:on.getPrimaries(v.colorSpace),Te=v.colorSpace===Ci||Qe===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let et=v.isCompressedTexture||v.image[0].isCompressedTexture,ut=v.image[0]&&v.image[0].isDataTexture,z=[];for(let St=0;St<6;St++)!et&&!ut?z[St]=M(v.image[St],!0,s.maxCubemapSize):z[St]=ut?v.image[St].image:v.image[St],z[St]=We(v,z[St]);let ye=z[0],te=r.convert(v.format,v.colorSpace),ke=r.convert(v.type),qe=A(v.internalFormat,te,ke,v.normalized,v.colorSpace),rt=v.isVideoTexture!==!0,Mt=st.__version===void 0||Me===!0,nt=we.dataReady,Ft=E(v,ye);ue(i.TEXTURE_CUBE_MAP,v);let Ct;if(v.isDepthTexture){if(qe=_(v.format===zi,v.type),Mt)if(rt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,qe,ye.width,ye.height);else for(let St=0;St<6;St++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,qe,ye.width,ye.height,0,te,ke,null)}else if(et){rt&&Mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,qe,ye.width,ye.height);for(let St=0;St<6;St++){Ct=z[St].mipmaps;for(let Ht=0;Ht<Ct.length;Ht++){let gn=Ct[Ht];v.format!==Ri?te!==null?rt?nt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,0,0,gn.width,gn.height,te,gn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,qe,gn.width,gn.height,0,gn.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?nt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,0,0,gn.width,gn.height,te,ke,gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,qe,gn.width,gn.height,0,te,ke,gn.data)}}}else{if(Ct=v.mipmaps,rt&&Mt){Ct.length>0&&Ft++;let St=Ze(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,qe,St.width,St.height)}for(let St=0;St<6;St++)if(ut){rt?nt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,z[St].width,z[St].height,te,ke,z[St].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,qe,z[St].width,z[St].height,0,te,ke,z[St].data);for(let Ht=0;Ht<Ct.length;Ht++){let Wn=Ct[Ht].image[St].image;rt?nt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,0,0,Wn.width,Wn.height,te,ke,Wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,qe,Wn.width,Wn.height,0,te,ke,Wn.data)}}else{rt?nt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,te,ke,z[St]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,qe,te,ke,z[St]);for(let Ht=0;Ht<Ct.length;Ht++){let gn=Ct[Ht];rt?nt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,0,0,te,ke,gn.image[St]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,qe,te,ke,gn.image[St])}}}w(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),st.__version=we.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Ee(R,v,G,Me,we,st){let Qe=r.convert(G.format,G.colorSpace),he=r.convert(G.type),Te=A(G.internalFormat,Qe,he,G.normalized,G.colorSpace),et=n.get(v),ut=n.get(G);if(ut.__renderTarget=v,!et.__hasExternalTextures){let z=Math.max(1,v.width>>st),ye=Math.max(1,v.height>>st);we===i.TEXTURE_3D||we===i.TEXTURE_2D_ARRAY?t.texImage3D(we,st,Te,z,ye,v.depth,0,Qe,he,null):t.texImage2D(we,st,Te,z,ye,0,Qe,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ne(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,we,ut.__webglTexture,0,Ue(v)):(we===i.TEXTURE_2D||we>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,we,ut.__webglTexture,st),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(R,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let Me=v.depthTexture,we=Me&&Me.isDepthTexture?Me.type:null,st=_(v.stencilBuffer,we),Qe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ne(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(v),st,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(v),st,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,st,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Qe,i.RENDERBUFFER,R)}else{let Me=v.textures;for(let we=0;we<Me.length;we++){let st=Me[we],Qe=r.convert(st.format,st.colorSpace),he=r.convert(st.type),Te=A(st.internalFormat,Qe,he,st.normalized,st.colorSpace);ne(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(v),Te,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(v),Te,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Te,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(R,v,G){let Me=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let we=n.get(v.depthTexture);we.__renderTarget=v;let st=Me?v.depthTexture.image[0]:v.depthTexture.image;(!we.__webglTexture||st.width!==v.width||st.height!==v.height)&&(st.width=v.width,st.height=v.height,v.depthTexture.needsUpdate=!0),Me?B(v.depthTexture,0):P(v.depthTexture,0);let Qe=we.__webglTexture,he=Ue(v),Te=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,et=v.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ui)ne(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Te,Qe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,et,Te,Qe,0);else if(v.depthTexture.format===zi)ne(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Te,Qe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,et,Te,Qe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(R){let v=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let Me=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Me){let we=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Me.removeEventListener("dispose",we)};Me.addEventListener("dispose",we),v.__depthDisposeCallback=we}v.__boundDepthTexture=Me}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let Me=0;Me<6;Me++)ze(v.__webglFramebuffer[Me],R,Me);else R.texture.mipmaps.length>0?ze(v.__webglFramebuffer[0],R,0):ze(v.__webglFramebuffer,R,0);else if(G){v.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Me]),v.__webglDepthbuffer[Me]===void 0)v.__webglDepthbuffer[Me]=i.createRenderbuffer(),Ke(v.__webglDepthbuffer[Me],R,!1);else{let we=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,st)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ke(v.__webglDepthbuffer,R,!1);else{let we=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,st)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function K(R,v,G){let Me=n.get(R);v!==void 0&&Ee(Me.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&pt(R)}function re(R){let v=R.texture,G=n.get(R),Me=n.get(v);R.addEventListener("dispose",oe),H(R);let we=R.textures,st=R.isWebGLCubeRenderTarget===!0,Qe=we.length>1;if(Qe||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=v.version,o.memory.textures++),st){G.__webglFramebuffer=[];for(let he=0;he<6;he++)if(v.mipmaps.length>0){G.__webglFramebuffer[he]=[];for(let Te=0;Te<v.mipmaps.length;Te++)G.__webglFramebuffer[he][Te]=i.createFramebuffer()}else G.__webglFramebuffer[he]=i.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let he=0;he<v.mipmaps.length;he++)G.__webglFramebuffer[he]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Qe)for(let he=0,Te=we.length;he<Te;he++){let et=n.get(we[he]);et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ne(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let he=0;he<we.length;he++){let Te=we[he];G.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[he]);let et=r.convert(Te.format,Te.colorSpace),ut=r.convert(Te.type),z=A(Te.internalFormat,et,ut,Te.normalized,Te.colorSpace,R.isXRRenderTarget===!0),ye=Ue(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,z,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,G.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),ue(i.TEXTURE_CUBE_MAP,v);for(let he=0;he<6;he++)if(v.mipmaps.length>0)for(let Te=0;Te<v.mipmaps.length;Te++)Ee(G.__webglFramebuffer[he][Te],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Te);else Ee(G.__webglFramebuffer[he],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);w(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Qe){for(let he=0,Te=we.length;he<Te;he++){let et=we[he],ut=n.get(et),z=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,ut.__webglTexture),ue(z,et),Ee(G.__webglFramebuffer,R,et,i.COLOR_ATTACHMENT0+he,z,0),w(et)&&b(z)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Me.__webglTexture),ue(he,v),v.mipmaps.length>0)for(let Te=0;Te<v.mipmaps.length;Te++)Ee(G.__webglFramebuffer[Te],R,v,i.COLOR_ATTACHMENT0,he,Te);else Ee(G.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,he,0);w(v)?b(he):v.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&pt(R)}function C(R){let v=R.textures;for(let G=0,Me=v.length;G<Me;G++){let we=v[G];if(w(we)&&we.mipmapsAutoUpdate===!0){let st=L(R),Qe=n.get(we).__webglTexture;t.bindTexture(st,Qe),b(st),t.unbindTexture()}}}let Re=[];function me(R){if(R.samples>0){if(ne(R)===!1){let v=R.textures,G=R.width,Me=R.height,we=i.COLOR_BUFFER_BIT,st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qe=n.get(R),he=v.length>1;if(he)for(let et=0;et<v.length;et++)t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let et=0;et<v.length;et++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(we|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(we|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Qe.__webglColorRenderbuffer[et]);let ut=n.get(v[et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,G,Me,0,0,G,Me,we,i.NEAREST),l===!0&&(Re.length=0,Re.push(i.COLOR_ATTACHMENT0+et),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Re.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let et=0;et<v.length;et++){t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Qe.__webglColorRenderbuffer[et]);let ut=n.get(v[et]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,ut,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ue(R){return Math.min(s.maxSamples,R.samples)}function ne(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function pe(R){let v=o.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function We(R,v){let G=R.colorSpace,Me=R.format,we=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==kr&&G!==Ci&&(on.getTransfer(G)===fn?(Me!==Ri||we!==si)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",G)),v}function Ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=X,this.getTextureUnits=_e,this.setTextureUnits=ie,this.setTexture2D=P,this.setTexture2DArray=T,this.setTexture3D=U,this.setTextureCube=B,this.rebindTextures=K,this.setupRenderTarget=re,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ne,this.dispose=Fe}function V1(i,e){function t(n,s=Ci){let r,o=on.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===Zc)return i.RGB;if(n===Ri)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===So||n===bo||n===To||n===wo)if(o===fn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===Ao||n===hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===ol)return o===fn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return r.COMPRESSED_R11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return r.COMPRESSED_RG11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===Al||n===El)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return o===fn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===Eo||n===Il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var H1=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _i({vertexShader:H1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,d=null,S=typeof XRWebGLBinding<"u",m=new ph,g={},M=t.getContextAttributes(),w=null,b=null,L=[],A=[],_=new dt,E=null,H=null,I=new Kn;I.viewport=new _n;let ae=new Kn;ae.viewport=new _n;let oe=[I,ae],le=new qa,be=null,Fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let P=L[O];return P===void 0&&(P=new hr,L[O]=P),P.getTargetRaySpace()},this.getControllerGrip=function(O){let P=L[O];return P===void 0&&(P=new hr,L[O]=P),P.getGripSpace()},this.getHand=function(O){let P=L[O];return P===void 0&&(P=new hr,L[O]=P),P.getHandSpace()};function Oe(O){let P=A.indexOf(O.inputSource);if(P===-1)return;let T=L[P];T!==void 0&&(T.update(O.inputSource,O.frame,c||o),T.dispatchEvent({type:O.type,data:O.inputSource}))}function Le(){s.removeEventListener("select",Oe),s.removeEventListener("selectstart",Oe),s.removeEventListener("selectend",Oe),s.removeEventListener("squeeze",Oe),s.removeEventListener("squeezestart",Oe),s.removeEventListener("squeezeend",Oe),s.removeEventListener("end",Le),s.removeEventListener("inputsourceschange",Ge);for(let O=0;O<L.length;O++){let P=A[O];P!==null&&(A[O]=null,L[O].disconnect(P))}be=null,Fe=null,m.reset();for(let O in g)delete g[O];if(e.setRenderTarget(w),p=null,u=null,f=null,s=null,b=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),H!==null){let O=H.camera;O.fov=H.fov,O.zoom=H.zoom,O.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Oe),s.addEventListener("selectstart",Oe),s.addEventListener("selectend",Oe),s.addEventListener("squeeze",Oe),s.addEventListener("squeezestart",Oe),s.addEventListener("squeezeend",Oe),s.addEventListener("end",Le),s.addEventListener("inputsourceschange",Ge),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let T=null,U=null,B=null;M.depth&&(B=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,T=M.stencil?zi:Ui,U=M.stencil?Fs:Ai);let ee={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ee),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new hi(u.textureWidth,u.textureHeight,{format:Ri,type:si,depthTexture:new Ki(u.textureWidth,u.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,T),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let T={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,T),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new hi(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:si,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Ge(O){for(let P=0;P<O.removed.length;P++){let T=O.removed[P],U=A.indexOf(T);U>=0&&(A[U]=null,L[U].disconnect(T))}for(let P=0;P<O.added.length;P++){let T=O.added[P],U=A.indexOf(T);if(U===-1){for(let ee=0;ee<L.length;ee++)if(ee>=A.length){A.push(T),U=ee;break}else if(A[ee]===null){A[ee]=T,U=ee;break}if(U===-1)break}let B=L[U];B&&B.connect(T)}}function D(O,P){P===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(P.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let P=O.near,T=O.far;m.texture!==null&&(m.depthNear>0&&(P=m.depthNear),m.depthFar>0&&(T=m.depthFar)),le.near=ae.near=I.near=P,le.far=ae.far=I.far=T,(be!==le.near||Fe!==le.far)&&(s.updateRenderState({depthNear:le.near,depthFar:le.far}),be=le.near,Fe=le.far),le.layers.mask=O.layers.mask|6,I.layers.mask=le.layers.mask&-5,ae.layers.mask=le.layers.mask&-3;let U=O.parent,B=le.cameras;D(le,U);for(let ee=0;ee<B.length;ee++)D(B[ee],U);le.projectionMatrix.copy(I.projectionMatrix),le.projectionMatrixInverse.copy(I.projectionMatrixInverse),H===null&&O.isPerspectiveCamera&&(H={camera:O,fov:O.fov,zoom:O.zoom}),X(O,le,U)};function X(O,P,T){T===null?O.matrix.copy(P.matrixWorld):(O.matrix.copy(T.matrixWorld),O.matrix.invert(),O.matrix.multiply(P.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Sa*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return le},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(le)},this.getCameraTexture=function(O){return g[O]};let _e=null;function ie(O,P){if(h=P.getViewerPose(c||o),d=P,h!==null){let T=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let U=!1;T.length!==le.cameras.length&&(le.cameras.length=0,U=!0);for(let Ne=0;Ne<T.length;Ne++){let ue=T[Ne],De=null;if(p!==null)De=p.getViewport(ue);else{let de=f.getViewSubImage(u,ue);De=de.viewport,Ne===0&&(e.setRenderTargetTextures(b,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(b))}let se=oe[Ne];se===void 0&&(se=new Kn,se.layers.enable(Ne),se.viewport=new _n,oe[Ne]=se),se.matrix.fromArray(ue.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ue.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(De.x,De.y,De.width,De.height),Ne===0&&(le.matrix.copy(se.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale)),U===!0&&le.cameras.push(se)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let Ne=f.getDepthInformation(T[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,s.renderState)}if(B&&B.includes("camera-access")&&S){e.state.unbindTexture(),f=n.getBinding();for(let Ne=0;Ne<T.length;Ne++){let ue=T[Ne].camera;if(ue){let De=g[ue];De||(De=new Qr,g[ue]=De);let se=f.getCameraImage(ue);De.sourceTexture=se}}}}for(let T=0;T<L.length;T++){let U=A[T],B=L[T];U!==null&&B!==void 0&&B.update(U,P,c||o)}_e&&_e(O,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),d=null}let Be=new Sf;Be.setAnimationLoop(ie),this.setAnimationLoop=function(O){_e=O},this.dispose=function(){}}},X1=new Yt,Lf=new Zt;Lf.set(-1,0,0,0,1,0,0,0,1);function q1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,th(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),S(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),w=M.envMap,b=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(X1.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function S(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y1(i,e,t,n){let s={},r={};function o(M,w){let b=w.program;n.uniformBlockBinding(M,b,s[M.id])}function a(M,w){let b=s[M.id];b===void 0&&(d(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",m));let L=w.program;n.updateUBOMapping(M,L);let A=e.render.frame;r[M.id]!==A&&(c(M),r[M.id]=A)}function l(M){let w=i.createBuffer(),b=M.__size,L=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,L),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],b=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,_=b.length;A<_;A++){let E=b[A];if(Array.isArray(E))for(let H=0,I=E.length;H<I;H++)h(E[H],A,H,L);else h(E,A,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,b,L){if(u(M,w,b,L)===!0){let A=M.__offset,_=M.value;if(Array.isArray(_)){let E=0;for(let H=0;H<_.length;H++){let I=_[H],ae=S(I,!0);f(I,M.__data,E),E+=ae.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,M.__data)}}function f(M,w,b){typeof M=="number"||typeof M=="boolean"?w[b]=M:M.isMatrix3?(w[b]=M.elements[0],w[b+1]=M.elements[1],w[b+2]=M.elements[2],w[b+3]=0,w[b+4]=M.elements[3],w[b+5]=M.elements[4],w[b+6]=M.elements[5],w[b+7]=0,w[b+8]=M.elements[6],w[b+9]=M.elements[7],w[b+10]=M.elements[8],w[b+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-b),b):M.toArray(w,b)}function u(M,w,b,L){let A=M.value,_=w+"_"+b;if(Array.isArray(A)){L[_]===void 0&&(L[_]=[]);let E=L[_],H=!1;for(let I=0;I<A.length;I++)p(A[I],E,I)===!0&&(H=!0);return H}return p(A,L,_)}function p(M,w,b){if(w[b]===void 0)return typeof M=="number"||typeof M=="boolean"?w[b]=M:ArrayBuffer.isView(M)?w[b]=M.slice():w[b]=M.clone(),!0;{let L=w[b];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return w[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(L.equals(M)===!1)return L.copy(M),!0}}return!1}function d(M){let w=M.uniforms,b=0,L=16;for(let _=0,E=w.length;_<E;_++){let H=Array.isArray(w[_])?w[_]:[w[_]];for(let I=0,ae=H.length;I<ae;I++){let oe=H[I],le=Array.isArray(oe.value)?oe.value:[oe.value],be=Array.isArray(w[_])||Array.isArray(oe.value),Fe=b;for(let Le=0,Ge=le.length;Le<Ge;Le++){let D=le[Le],X=S(D,be),_e=b%L,ie=_e%X.boundary,Be=_e+ie;b+=ie,Be!==0&&L-Be<X.storage&&(b+=L-Be),Le===0&&(Fe=b),b+=X.storage}let Oe=oe.type==="int"?Int32Array:oe.type==="uint"?Uint32Array:Float32Array;oe.__data=new Oe((b-Fe)/Float32Array.BYTES_PER_ELEMENT),oe.__offset=Fe}}let A=b%L;return A>0&&(b+=L-A),M.__size=b,M.__cache={},this}function S(M,w){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(M){let w=M.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var Z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function J1(){return ki===null&&(ki=new Jr(Z1,16,16,xs,Ei),ki.name="DFG_LUT",ki.minFilter=Qn,ki.magFilter=Qn,ki.wrapS=Li,ki.wrapT=Li,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var zl=class{constructor(e={}){let{canvas:t=zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=si}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let S=p,m=new Set([el,ja,Qa]),g=new Set([si,Ai,br,Fs,Ja,$a]),M=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,A=null,_=[],E=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ae=!1,oe=null,le=null,be=null,Fe=null;this._outputColorSpace=Vn;let Oe=0,Le=0,Ge=null,D=-1,X=null,_e=new _n,ie=new _n,Be=null,O=new zt(0),P=0,T=t.width,U=t.height,B=1,ee=null,ge=null,Ne=new _n(0,0,T,U),ue=new _n(0,0,T,U),De=!1,se=new as,de=new Aa,Q=!1,Ae=!1,Ee=new Yt,Ke=new $,ze=new _n,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function re(){return Ge===null?B:1}let C=n;function Re(y,q){return t.getContext(y,q)}let me,Ue,ne,pe,We,Ze,R,v,G,Me,we,st,Qe,he,Te,et,ut,z,ye,te,ke,qe,rt;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ft,!1),t.addEventListener("webglcontextrestored",Ct,!1),t.addEventListener("webglcontextcreationerror",St,!1),C===null){let q="webgl2";if(C=Re(q,y),C===null)throw Re(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Mt()}catch(y){throw t.removeEventListener("webglcontextlost",Ft,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",St,!1),Gt("WebGLRenderer: "+y.message),y}function Mt(){me=new og(C),me.init(),ke=new V1(C,me),Ue=new J0(C,me,e,ke),ne=new k1(C,me),Ue.reversedDepthBuffer&&u&&ne.buffers.depth.setReversed(!0),le=C.createFramebuffer(),be=C.createFramebuffer(),Fe=C.createFramebuffer(),pe=new cg(C),We=new A1,Ze=new G1(C,me,ne,We,Ue,ke,pe),R=new rg(I),v=new lp(C),qe=new Y0(C,v),G=new ag(C,v,pe,qe),Me=new ug(C,G,v,qe,pe),z=new hg(C,Ue,Ze),Te=new $0(We),we=new w1(I,R,me,Ue,qe,Te),st=new q1(I,We),Qe=new R1,he=new N1(me),ut=new q0(I,R,ne,Me,d,l),et=new z1(I,Me,Ue),rt=new Y1(C,pe,Ue,ne),ye=new Z0(C,me,pe),te=new lg(C,me,pe),pe.programs=we.programs,I.capabilities=Ue,I.extensions=me,I.properties=We,I.renderLists=Qe,I.shadowMap=et,I.state=ne,I.info=pe}S!==si&&(H=new dg(S,t.width,t.height,a,s,r));let nt=new mh(I,C);this.xr=nt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let y=me.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=me.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(y){y===void 0||y===B||(B=y,this.setSize(T,U,!1))},this.getSize=function(y){return y.set(T,U)},this.setSize=function(y,q,Pe=!0){if(nt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}T=y,U=q,t.width=Math.floor(y*B),t.height=Math.floor(q*B),Pe===!0&&(t.style.width=y+"px",t.style.height=q+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,y,q)},this.getDrawingBufferSize=function(y){return y.set(T*B,U*B).floor()},this.setDrawingBufferSize=function(y,q,Pe){T=y,U=q,B=Pe,t.width=Math.floor(y*Pe),t.height=Math.floor(q*Pe),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,y,q)},this.setEffects=function(y){if(S===si){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let q=0;q<y.length;q++)if(y[q].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(_e)},this.getViewport=function(y){return y.copy(Ne)},this.setViewport=function(y,q,Pe,xe){y.isVector4?Ne.set(y.x,y.y,y.z,y.w):Ne.set(y,q,Pe,xe),ne.viewport(_e.copy(Ne).multiplyScalar(re()).round())},this.getScissor=function(y){return y.copy(ue)},this.setScissor=function(y,q,Pe,xe){y.isVector4?ue.set(y.x,y.y,y.z,y.w):ue.set(y,q,Pe,xe),ne.scissor(ie.copy(ue).multiplyScalar(re()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(y){ne.setScissorTest(De=y)},this.setOpaqueSort=function(y){ee=y},this.setTransparentSort=function(y){ge=y},this.getClearColor=function(y){return y.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(y=!0,q=!0,Pe=!0){let xe=0;if(y){let Ce=!1;if(Ge!==null){let gt=Ge.texture.format;Ce=m.has(gt)}if(Ce){let gt=Ge.texture.type,Tt=g.has(gt),yt=ut.getClearColor(),xt=ut.getClearAlpha(),Et=yt.r,Ot=yt.g,$t=yt.b;Tt?(M[0]=Et,M[1]=Ot,M[2]=$t,M[3]=xt,C.clearBufferuiv(C.COLOR,0,M)):(w[0]=Et,w[1]=Ot,w[2]=$t,w[3]=xt,C.clearBufferiv(C.COLOR,0,w))}else xe|=C.COLOR_BUFFER_BIT}q&&(xe|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Pe&&(xe|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),xe!==0&&C.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),oe=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ft,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",St,!1),H!==null&&H.dispose(),ut.dispose(),Qe.dispose(),he.dispose(),Ze.dispose(),We.dispose(),R.dispose(),Me.dispose(),G.dispose(),qe.dispose(),rt.dispose(),we.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Y),nt.removeEventListener("sessionend",W),Ie.stop()};function Ft(y){y.preventDefault(),Hr("WebGLRenderer: Context Lost."),ae=!0}function Ct(){Hr("WebGLRenderer: Context Restored."),ae=!1;let y=pe.autoReset,q=et.enabled,Pe=et.autoUpdate,xe=et.needsUpdate,Ce=et.type;Mt(),pe.autoReset=y,et.enabled=q,et.autoUpdate=Pe,et.needsUpdate=xe,et.type=Ce}function St(y){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ht(y){let q=y.target;q.removeEventListener("dispose",Ht),gn(q)}function gn(y){Wn(y),We.remove(y)}function Wn(y){let q=We.get(y).programs;q!==void 0&&(q.forEach(function(Pe){we.releaseProgram(Pe)}),(y.isShaderMaterial||y.isNodeMaterial)&&we.releaseShaderCache(y))}this.renderBufferDirect=function(y,q,Pe,xe,Ce,gt){q===null&&(q=pt);let Tt=Ce.isMesh&&Ce.matrixWorld.determinantAffine()<0,yt=lt(y,q,Pe,xe,Ce);ne.setMaterial(xe,Tt);let xt=Pe.index,Et=1;if(xe.wireframe===!0){if(xt=G.getWireframeAttribute(Pe),xt===void 0)return;Et=2}let Ot=Pe.drawRange,$t=Pe.attributes.position,Pt=Ot.start*Et,qt=(Ot.start+Ot.count)*Et;gt!==null&&(Pt=Math.max(Pt,gt.start*Et),qt=Math.min(qt,(gt.start+gt.count)*Et)),xt!==null?(Pt=Math.max(Pt,0),qt=Math.min(qt,xt.count)):$t!=null&&(Pt=Math.max(Pt,0),qt=Math.min(qt,$t.count));let yn=qt-Pt;if(yn<0||yn===1/0)return;qe.setup(Ce,xe,yt,Pe,xt);let un,cn=ye;if(xt!==null&&(un=v.get(xt),cn=te,cn.setIndex(un)),Ce.isMesh)xe.wireframe===!0?(ne.setLineWidth(xe.wireframeLinewidth*re()),cn.setMode(C.LINES)):cn.setMode(C.TRIANGLES);else if(Ce.isLine){let Cn=xe.linewidth;Cn===void 0&&(Cn=1),ne.setLineWidth(Cn*re()),Ce.isLineSegments?cn.setMode(C.LINES):Ce.isLineLoop?cn.setMode(C.LINE_LOOP):cn.setMode(C.LINE_STRIP)}else Ce.isPoints?cn.setMode(C.POINTS):Ce.isSprite&&cn.setMode(C.TRIANGLES);if(Ce.isBatchedMesh)if(me.get("WEBGL_multi_draw"))cn.renderMultiDraw(Ce._multiDrawStarts,Ce._multiDrawCounts,Ce._multiDrawCount);else{let Cn=Ce._multiDrawStarts,Lt=Ce._multiDrawCounts,Un=Ce._multiDrawCount,tn=xt?v.get(xt).bytesPerElement:1,ri=We.get(xe).currentProgram.getUniforms();for(let Fn=0;Fn<Un;Fn++)ri.setValue(C,"_gl_DrawID",Fn),cn.render(Cn[Fn]/tn,Lt[Fn])}else if(Ce.isInstancedMesh)cn.renderInstances(Pt,yn,Ce.count);else if(Pe.isInstancedBufferGeometry){let Cn=Pe._maxInstanceCount!==void 0?Pe._maxInstanceCount:1/0,Lt=Math.min(Pe.instanceCount,Cn);cn.renderInstances(Pt,yn,Lt)}else cn.render(Pt,yn)};function F(y,q,Pe,xe){oe!==null&&y.isNodeMaterial&&oe.setObject(xe,y),Q===!0&&Te.setState(y,Pe,!1),y.transparent===!0&&y.side===Dt&&y.forceSinglePass===!1?(y.side=Sn,y.needsUpdate=!0,at(y,q,xe),y.side=ms,y.needsUpdate=!0,at(y,q,xe),y.side=Dt):at(y,q,xe)}this.compile=function(y,q,Pe=null){Pe===null&&(Pe=y),oe!==null&&oe.renderStart(y,q,Pe),A=he.get(Pe),A.init(q),E.push(A),Pe.traverseVisible(function(Ce){Ce.isLight&&Ce.layers.test(q.layers)&&(A.pushLight(Ce),Ce.castShadow&&A.pushShadow(Ce))}),y!==Pe&&y.traverseVisible(function(Ce){Ce.isLight&&Ce.layers.test(q.layers)&&(A.pushLight(Ce),Ce.castShadow&&A.pushShadow(Ce))}),A.setupLights(),oe!==null&&oe.updateLights(A.state.lightsArray),Ae=this.localClippingEnabled,Q=Te.init(this.clippingPlanes,Ae),Q===!0&&Te.setGlobalState(this.clippingPlanes,q),oe!==null&&et.render(A.state.shadowsArray,Pe,q);let xe=new Set;return y.traverse(function(Ce){if(!(Ce.isMesh||Ce.isPoints||Ce.isLine||Ce.isSprite))return;let gt=Ce.material;if(gt)if(Array.isArray(gt))for(let Tt=0;Tt<gt.length;Tt++){let yt=gt[Tt];F(yt,Pe,q,Ce),xe.add(yt)}else F(gt,Pe,q,Ce),xe.add(gt)}),A=E.pop(),oe!==null&&oe.renderEnd(),xe},this.compileAsync=function(y,q,Pe=null){let xe=this.compile(y,q,Pe);return new Promise(Ce=>{function gt(){if(xe.forEach(function(Tt){let xt=We.get(Tt).currentProgram;(xt===void 0||xt.isReady())&&xe.delete(Tt)}),xe.size===0){Ce(y);return}setTimeout(gt,10)}me.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let k=null;function J(y){k&&k(y)}function Y(){Ie.stop()}function W(){Ie.start()}let Ie=new Sf;Ie.setAnimationLoop(J),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(y){k=y,nt.setAnimationLoop(y),y===null?Ie.stop():Ie.start()},nt.addEventListener("sessionstart",Y),nt.addEventListener("sessionend",W),this.render=function(y,q){if(q!==void 0&&q.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ae===!0)return;oe!==null&&oe.renderStart(y,q);let Pe=nt.enabled===!0&&nt.isPresenting===!0,xe=H!==null&&(Ge===null||Pe)&&H.begin(I,Ge);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(q),q=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(I,y,q,Ge),A=he.get(y,E.length),A.init(q),A.state.textureUnits=Ze.getTextureUnits(),E.push(A),Ee.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?de.setFromArrayCamera(q):se.setFromProjectionMatrix(Ee,mi,q.reversedDepth),Ae=this.localClippingEnabled,Q=Te.init(this.clippingPlanes,Ae),L=Qe.get(y,_.length),L.init(),_.push(L),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Tt=I.xr.getDepthSensingMesh();Tt!==null&&je(Tt,q,-1/0,I.sortObjects)}je(y,q,0,I.sortObjects),L.finish(),oe!==null&&oe.updateLights(A.state.lightsArray),I.sortObjects===!0&&L.sort(ee,ge),K=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,K&&ut.addToRenderList(L,y),this.info.autoReset===!0&&this.info.reset(),Q===!0&&Te.beginShadows();let Ce=A.state.shadowsArray;if(et.render(Ce,y,q),Q===!0&&Te.endShadows(),(xe&&H.hasRenderPass())===!1){let Tt=L.opaque,yt=L.transmissive;if(A.setupLights(),q.isArrayCamera){let xt=q.cameras;if(yt.length>0)for(let Et=0,Ot=xt.length;Et<Ot;Et++){let $t=xt[Et];tt(Tt,yt,y,$t)}K&&ut.render(y);for(let Et=0,Ot=xt.length;Et<Ot;Et++){let $t=xt[Et];fe(L,y,$t,$t.viewport)}}else yt.length>0&&tt(Tt,yt,y,q),K&&ut.render(y),fe(L,y,q)}Ge!==null&&Le===0&&(Ze.updateMultisampleRenderTarget(Ge),Ze.updateRenderTargetMipmap(Ge)),xe&&H.end(I),y.isScene===!0&&y.onAfterRender(I,y,q),qe.resetDefaultState(),D=-1,X=null,E.pop(),E.length>0?(A=E[E.length-1],Ze.setTextureUnits(A.state.textureUnits),Q===!0&&Te.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?L=_[_.length-1]:L=null,oe!==null&&oe.renderEnd()};function je(y,q,Pe,xe){if(y.visible===!1)return;if(y.layers.test(q.layers)){if(y.isGroup)Pe=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(q);else if(y.isLight)A.pushLight(y),y.castShadow&&A.pushShadow(y);else if(y.isSprite){let Tt=q.isArrayCamera?de:se;if(!y.frustumCulled||y.intersectsFrustum(Tt)){xe&&ze.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ee);let yt=Me.update(y),xt=y.material;xt.visible&&L.push(y,yt,xt,Pe,ze.z,null,q)}}else if(y.isMesh||y.isLine||y.isPoints){let Tt=q.isArrayCamera?de:se;if(!y.frustumCulled||y.intersectsFrustum(Tt)){let yt=Me.update(y),xt=y.material;if(xe&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ze.copy(y.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),ze.copy(yt.boundingSphere.center)),ze.applyMatrix4(y.matrixWorld).applyMatrix4(Ee)),Array.isArray(xt)){let Et=yt.groups;for(let Ot=0,$t=Et.length;Ot<$t;Ot++){let Pt=Et[Ot],qt=xt[Pt.materialIndex];qt&&qt.visible&&L.push(y,yt,qt,Pe,ze.z,Pt,q)}}else xt.visible&&L.push(y,yt,xt,Pe,ze.z,null,q)}}}let gt=y.children;for(let Tt=0,yt=gt.length;Tt<yt;Tt++)je(gt[Tt],q,Pe,xe)}function fe(y,q,Pe,xe){let{opaque:Ce,transmissive:gt,transparent:Tt}=y;A.setupLightsView(Pe),Q===!0&&Te.setGlobalState(I.clippingPlanes,Pe),xe&&ne.viewport(_e.copy(xe)),Ce.length>0&&Ve(Ce,q,Pe),gt.length>0&&Ve(gt,q,Pe),Tt.length>0&&Ve(Tt,q,Pe),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function tt(y,q,Pe,xe){if((Pe.isScene===!0?Pe.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[xe.id]===void 0){let Pt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[xe.id]=new hi(1,1,{generateMipmaps:!0,type:Pt?Ei:si,minFilter:Us,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:on.workingColorSpace})}let gt=A.state.transmissionRenderTarget[xe.id],Tt=xe.viewport||_e;gt.setSize(Tt.z*I.transmissionResolutionScale,Tt.w*I.transmissionResolutionScale);let yt=I.getRenderTarget(),xt=I.getActiveCubeFace(),Et=I.getActiveMipmapLevel();I.setRenderTarget(gt),I.getClearColor(O),P=I.getClearAlpha(),P<1&&I.setClearColor(16777215,.5),I.clear(),K&&ut.render(Pe);let Ot=I.toneMapping;I.toneMapping=Bi;let $t=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),A.setupLightsView(xe),Q===!0&&Te.setGlobalState(I.clippingPlanes,xe),Ve(y,Pe,xe),Ze.updateMultisampleRenderTarget(gt),Ze.updateRenderTargetMipmap(gt),me.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let qt=0,yn=q.length;qt<yn;qt++){let un=q[qt],{object:cn,geometry:Cn,material:Lt,group:Un}=un;if(Lt.side===Dt&&cn.layers.test(xe.layers)){let tn=Lt.side;Lt.side=Sn,Lt.needsUpdate=!0,Je(cn,Pe,xe,Cn,Lt,Un),Lt.side=tn,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Ze.updateMultisampleRenderTarget(gt),Ze.updateRenderTargetMipmap(gt))}I.setRenderTarget(yt,xt,Et),I.setClearColor(O,P),$t!==void 0&&(xe.viewport=$t),I.toneMapping=Ot}function Ve(y,q,Pe){let xe=q.isScene===!0?q.overrideMaterial:null;for(let Ce=0,gt=y.length;Ce<gt;Ce++){let Tt=y[Ce],{object:yt,geometry:xt,group:Et}=Tt,Ot=Tt.material;Ot.allowOverride===!0&&xe!==null&&(Ot=xe),yt.layers.test(Pe.layers)&&Je(yt,q,Pe,xt,Ot,Et)}}function Je(y,q,Pe,xe,Ce,gt){oe!==null&&Ce.isNodeMaterial&&oe.setObject(y,Ce),y.onBeforeRender(I,q,Pe,xe,Ce,gt),y.modelViewMatrix.multiplyMatrices(Pe.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Ce.onBeforeRender(I,q,Pe,xe,y,gt),Ce.transparent===!0&&Ce.side===Dt&&Ce.forceSinglePass===!1?(Ce.side=Sn,Ce.needsUpdate=!0,I.renderBufferDirect(Pe,q,xe,Ce,y,gt),Ce.side=ms,Ce.needsUpdate=!0,I.renderBufferDirect(Pe,q,xe,Ce,y,gt),Ce.side=Dt):I.renderBufferDirect(Pe,q,xe,Ce,y,gt),y.onAfterRender(I,q,Pe,xe,Ce,gt)}function _t(y){let q=0;for(let Pe of y)Pe.texture!==null&&q++;return q}function at(y,q,Pe){q.isScene!==!0&&(q=pt);let xe=We.get(y),Ce=A.state.lights,gt=A.state.shadowsArray,Tt=Ce.state.version,yt=we.getParameters(y,Ce.state,gt,q,Pe,A.state.lightProbeGridArray),xt=we.getProgramCacheKey(yt),Et=xe.programs;xe.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?q.environment:null,xe.fog=q.fog;let Ot=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;xe.envMap=R.get(y.envMap||xe.environment,Ot),xe.envMapRotation=xe.environment!==null&&y.envMap===null?q.environmentRotation:y.envMapRotation,Et===void 0&&(y.addEventListener("dispose",Ht),Et=new Map,xe.programs=Et,xe.programVariants=new Map);let $t=Et.get(xt);if($t!==void 0){if(xe.currentProgram===$t&&xe.lightsStateVersion===Tt)return vt(y,yt),$t}else yt.uniforms=we.getUniforms(y),oe!==null&&y.isNodeMaterial&&oe.build(y,Pe,yt),y.onBeforeCompile(yt,I),$t=we.acquireProgram(yt,xt),Et.set(xt,$t),xe.uniforms=yt.uniforms;let Pt=xe.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Pt.clippingPlanes=Te.uniform),vt(y,yt),xe.needsLights=jt(y),xe.lightsStateVersion=Tt,xe.needsLights&&(Pt.ambientLightColor.value=Ce.state.ambient,Pt.sunLights.value=Ce.state.sun,Pt.sunLightShadows.value=Ce.state.sunShadow,Pt.directionalLights.value=Ce.state.directional,Pt.directionalLightShadows.value=Ce.state.directionalShadow,Pt.spotLights.value=Ce.state.spot,Pt.spotLightShadows.value=Ce.state.spotShadow,Pt.rectAreaLights.value=Ce.state.rectArea,Pt.ltc_1.value=Ce.state.rectAreaLTC1,Pt.ltc_2.value=Ce.state.rectAreaLTC2,Pt.pointLights.value=Ce.state.point,Pt.pointLightShadows.value=Ce.state.pointShadow,Pt.hemisphereLights.value=Ce.state.hemi,Pt.sunShadowMatrix.value=Ce.state.sunShadowMatrix,Pt.sunShadowCascade.value=Ce.state.sunShadowCascade,Pt.directionalShadowMatrix.value=Ce.state.directionalShadowMatrix,Pt.spotLightMatrix.value=Ce.state.spotLightMatrix,Pt.spotLightMap.value=Ce.state.spotLightMap,Pt.pointShadowMatrix.value=Ce.state.pointShadowMatrix),xe.numLightProbeGrids=_t(A.state.lightProbeGridArray),xe.currentProgram=$t,xe.uniformsList=null,$t}function it(y,q,Pe,xe,Ce){let gt=We.get(y),Tt=gt.currentProgram.id+","+xe+","+Ce,yt=gt.programVariants.get(Tt);return yt===void 0?(yt=at(y,q,Pe),gt.programVariants.set(Tt,yt)):(gt.currentProgram=yt,gt.uniformsList=null,gt.outputColorSpace=xe,gt.toneMapping=Ce),yt}function ot(y){if(y.uniformsList===null){let q=y.currentProgram.getUniforms();y.uniformsList=Tr.seqWithValue(q.seq,y.uniforms)}return y.uniformsList}function vt(y,q){let Pe=We.get(y);Pe.outputColorSpace=q.outputColorSpace,Pe.batching=q.batching,Pe.batchingColor=q.batchingColor,Pe.instancing=q.instancing,Pe.instancingColor=q.instancingColor,Pe.instancingMorph=q.instancingMorph,Pe.skinning=q.skinning,Pe.morphTargets=q.morphTargets,Pe.morphNormals=q.morphNormals,Pe.morphColors=q.morphColors,Pe.morphTargetsCount=q.morphTargetsCount,Pe.numClippingPlanes=q.numClippingPlanes,Pe.numIntersection=q.numClipIntersection,Pe.vertexAlphas=q.vertexAlphas,Pe.vertexTangents=q.vertexTangents,Pe.toneMapping=q.toneMapping}function lt(y,q,Pe,xe,Ce){q.isScene!==!0&&(q=pt),Ze.resetTextureUnits();let gt=q.fog,Tt=xe.isMeshStandardMaterial||xe.isMeshLambertMaterial||xe.isMeshPhongMaterial?q.environment:null,yt=Ge===null?I.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:on.workingColorSpace,xt=xe.isMeshStandardMaterial||xe.isMeshLambertMaterial&&!xe.envMap||xe.isMeshPhongMaterial&&!xe.envMap,Et=R.get(xe.envMap||Tt,xt),Ot=xe.vertexColors===!0&&!!Pe.attributes.color&&Pe.attributes.color.itemSize===4,$t=!!Pe.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),Pt=!!Pe.morphAttributes.position,qt=!!Pe.morphAttributes.normal,yn=!!Pe.morphAttributes.color,un=Bi;xe.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(un=I.toneMapping);let cn=Pe.morphAttributes.position||Pe.morphAttributes.normal||Pe.morphAttributes.color,Cn=cn!==void 0?cn.length:0,Lt=We.get(xe),Un=A.state.lights;if(Q===!0&&(Ae===!0||y!==X)){let mn=y===X&&xe.id===D;Te.setState(xe,y,mn)}let tn=!1,ri=!1;xe.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Un.state.version||Ce.isBatchedMesh&&Lt.batching===!1||!Ce.isBatchedMesh&&Lt.batching===!0||Ce.isBatchedMesh&&Lt.batchingColor===!0&&Ce._colorsTexture===null||Ce.isBatchedMesh&&Lt.batchingColor===!1&&Ce._colorsTexture!==null||Ce.isInstancedMesh&&Lt.instancing===!1||!Ce.isInstancedMesh&&Lt.instancing===!0||Ce.isSkinnedMesh&&Lt.skinning===!1||!Ce.isSkinnedMesh&&Lt.skinning===!0||Ce.isInstancedMesh&&Lt.instancingColor===!0&&Ce.instanceColor===null||Ce.isInstancedMesh&&Lt.instancingColor===!1&&Ce.instanceColor!==null||Ce.isInstancedMesh&&Lt.instancingMorph===!0&&Ce.morphTexture===null||Ce.isInstancedMesh&&Lt.instancingMorph===!1&&Ce.morphTexture!==null||Lt.envMap!==Et||xe.fog===!0&&Lt.fog!==gt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Te.numPlanes||Lt.numIntersection!==Te.numIntersection)||Lt.vertexAlphas!==Ot||Lt.vertexTangents!==$t||Lt.morphTargets!==Pt||Lt.morphNormals!==qt||Lt.morphColors!==yn||Lt.morphTargetsCount!==Cn||Lt.numLightProbeGrids!==_t(A.state.lightProbeGridArray)?tn=!0:(Lt.outputColorSpace!==yt||Lt.toneMapping!==un)&&(ri=!0):(tn=!0,Lt.__version=xe.version);let Fn=Lt.currentProgram;(tn===!0||ri===!0)&&(Fn=ri===!0?it(xe,q,Ce,yt,un):at(xe,q,Ce),oe&&xe.isNodeMaterial&&oe.onUpdateProgram(xe,Fn,Lt));let Ms=!1,ii=!1,sn=!1,rn=Fn.getUniforms(),Dn=Lt.uniforms;if(ne.useProgram(Fn.program)&&(Ms=!0,ii=!0,sn=!0),xe.id!==D&&(D=xe.id,ii=!0),Ms||X!==y){ne.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),rn.setValue(C,"projectionMatrix",y.projectionMatrix),rn.setValue(C,"viewMatrix",y.matrixWorldInverse);let In=rn.map.cameraPosition;In!==void 0&&In.setValue(C,Ke.setFromMatrixPosition(y.matrixWorld)),Ue.logarithmicDepthBuffer&&rn.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&rn.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),X!==y&&(X=y,ii=!0,sn=!0)}if(Lt.needsLights&&(Un.state.sunShadowMap.length>0&&rn.setValue(C,"sunShadowMap",Un.state.sunShadowMap,Ze),Un.state.directionalShadowMap.length>0&&rn.setValue(C,"directionalShadowMap",Un.state.directionalShadowMap,Ze),Un.state.spotShadowMap.length>0&&rn.setValue(C,"spotShadowMap",Un.state.spotShadowMap,Ze),Un.state.pointShadowMap.length>0&&rn.setValue(C,"pointShadowMap",Un.state.pointShadowMap,Ze)),Ce.isSkinnedMesh){rn.setOptional(C,Ce,"bindMatrix"),rn.setOptional(C,Ce,"bindMatrixInverse");let mn=Ce.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),rn.setValue(C,"boneTexture",mn.boneTexture,Ze))}Ce.isBatchedMesh&&(rn.setOptional(C,Ce,"batchingTexture"),rn.setValue(C,"batchingTexture",Ce._matricesTexture,Ze),rn.setOptional(C,Ce,"batchingIdTexture"),rn.setValue(C,"batchingIdTexture",Ce._indirectTexture,Ze),rn.setOptional(C,Ce,"batchingColorTexture"),Ce._colorsTexture!==null&&rn.setValue(C,"batchingColorTexture",Ce._colorsTexture,Ze));let oi=Pe.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&z.update(Ce,Pe,Fn),(ii||Lt.receiveShadow!==Ce.receiveShadow)&&(Lt.receiveShadow=Ce.receiveShadow,rn.setValue(C,"receiveShadow",Ce.receiveShadow)),(xe.isMeshStandardMaterial||xe.isMeshLambertMaterial||xe.isMeshPhongMaterial)&&xe.envMap===null&&q.environment!==null&&(Dn.envMapIntensity.value=q.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=J1()),ii){if(rn.setValue(C,"toneMappingExposure",I.toneMappingExposure),Lt.needsLights&&wt(Dn,sn),gt&&xe.fog===!0&&st.refreshFogUniforms(Dn,gt),st.refreshMaterialUniforms(Dn,xe,B,U,A.state.transmissionRenderTarget[y.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let mn=b,In=0;for(let di of A.state.lightProbeGridArray)di.texture!==null&&(mn.textures[In]=di.texture,mn.min[In]=di.boundingBox.min,mn.max[In]=di.boundingBox.max,mn.resolution[In]=di.resolution,mn.intensity[In]=di.intensity,In++);for(let di in mn)mn[di].length=In;Dn.probesSH.value=mn.textures,Dn.probesMin.value=mn.min,Dn.probesMax.value=mn.max,Dn.probesResolution.value=mn.resolution,Dn.probesIntensity.value=mn.intensity}Tr.upload(C,ot(Lt),Dn,Ze)}if(xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(Tr.upload(C,ot(Lt),Dn,Ze),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&rn.setValue(C,"center",Ce.center),rn.setValue(C,"modelViewMatrix",Ce.modelViewMatrix),rn.setValue(C,"normalMatrix",Ce.normalMatrix),rn.setValue(C,"modelMatrix",Ce.matrixWorld),xe.uniformsGroups!==void 0){let mn=xe.uniformsGroups;for(let In=0,di=mn.length;In<di;In++){let ts=mn[In];rt.update(ts,Fn),rt.bind(ts,Fn)}}return Fn}function wt(y,q){y.ambientLightColor.needsUpdate=q,y.sunLights.needsUpdate=q,y.sunLightShadows.needsUpdate=q,y.directionalLights.needsUpdate=q,y.directionalLightShadows.needsUpdate=q,y.pointLights.needsUpdate=q,y.pointLightShadows.needsUpdate=q,y.spotLights.needsUpdate=q,y.spotLightShadows.needsUpdate=q,y.rectAreaLights.needsUpdate=q,y.hemisphereLights.needsUpdate=q}function jt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Oe},this.getActiveMipmapLevel=function(){return Le},this.getRenderTarget=function(){return Ge},this.setRenderTargetTextures=function(y,q,Pe){let xe=We.get(y);xe.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),We.get(y.texture).__webglTexture=q,We.get(y.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:Pe,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,q){let Pe=We.get(y);Pe.__webglFramebuffer=q,Pe.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(y,q=0,Pe=0){Ge=y,Oe=q,Le=Pe;let xe=null,Ce=!1,gt=!1;if(y){let yt=We.get(y);if(yt.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(C.FRAMEBUFFER,yt.__webglFramebuffer),_e.copy(y.viewport),ie.copy(y.scissor),Be=y.scissorTest,ne.viewport(_e),ne.scissor(ie),ne.setScissorTest(Be),D=-1;return}else if(yt.__webglFramebuffer===void 0)Ze.setupRenderTarget(y);else if(yt.__hasExternalTextures)Ze.rebindTextures(y,We.get(y.texture).__webglTexture,We.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ot=y.depthTexture;if(yt.__boundDepthTexture!==Ot){if(Ot!==null&&We.has(Ot)&&(y.width!==Ot.image.width||y.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(y)}}let xt=y.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(gt=!0);let Et=We.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Et[q])?xe=Et[q][Pe]:xe=Et[q],Ce=!0):y.samples>0&&Ze.useMultisampledRTT(y)===!1?xe=We.get(y).__webglMultisampledFramebuffer:Array.isArray(Et)?xe=Et[Pe]:xe=Et,_e.copy(y.viewport),ie.copy(y.scissor),Be=y.scissorTest}else _e.copy(Ne).multiplyScalar(B).round(),ie.copy(ue).multiplyScalar(B).round(),Be=De;if(Pe!==0&&(xe=le),ne.bindFramebuffer(C.FRAMEBUFFER,xe)&&ne.drawBuffers(y,xe),ne.viewport(_e),ne.scissor(ie),ne.setScissorTest(Be),Ce){let yt=We.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+q,yt.__webglTexture,Pe)}else if(gt){let yt=q;for(let xt=0;xt<y.textures.length;xt++){let Et=We.get(y.textures[xt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+xt,Et.__webglTexture,Pe,yt)}}else if(y!==null&&Pe!==0){let yt=We.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,yt.__webglTexture,Pe)}D=-1};function ht(y){let q=We.get(y);return(q.__readFormat!==y.format||q.__readType!==y.type)&&(q.__readFormat=y.format,q.__readType=y.type,q.__formatReadable=Ue.textureFormatReadable(y.format),q.__typeReadable=Ue.textureTypeReadable(y.type)),q}this.readRenderTargetPixels=function(y,q,Pe,xe,Ce,gt,Tt,yt=0){if(!(y&&y.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=We.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Tt!==void 0&&(xt=xt[Tt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Et=ne.getBoundFramebuffer(C.READ_FRAMEBUFFER);ne.bindFramebuffer(C.READ_FRAMEBUFFER,xt);try{let Ot=y.textures[yt],$t=Ot.format,Pt=Ot.type;y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+yt);let qt=ht(Ot);if(qt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=y.width-xe&&Pe>=0&&Pe<=y.height-Ce&&C.readPixels(q,Pe,xe,Ce,ke.convert($t),ke.convert(Pt),gt)}finally{ne.bindFramebuffer(C.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(y,q,Pe,xe,Ce,gt,Tt,yt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=We.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Tt!==void 0&&(xt=xt[Tt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(q>=0&&q<=y.width-xe&&Pe>=0&&Pe<=y.height-Ce){let Et=ne.getBoundFramebuffer(C.READ_FRAMEBUFFER);ne.bindFramebuffer(C.READ_FRAMEBUFFER,xt);let Ot=y.textures[yt],$t=Ot.format,Pt=Ot.type;y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+yt);let qt=ht(Ot);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yn=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,yn),C.bufferData(C.PIXEL_PACK_BUFFER,gt.byteLength,C.STREAM_READ),C.readPixels(q,Pe,xe,Ce,ke.convert($t),ke.convert(Pt),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),ne.bindFramebuffer(C.READ_FRAMEBUFFER,Et);let un=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Gu(C,un,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,yn),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,gt),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(yn),C.deleteSync(un),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,q=null,Pe=0){let xe=Math.pow(2,-Pe),Ce=Math.floor(y.image.width*xe),gt=Math.floor(y.image.height*xe),Tt=q!==null?q.x:0,yt=q!==null?q.y:0;Ze.setTexture2D(y,0),ne.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,Pe,0,0,Tt,yt,Ce,gt),ne.unbindTexture()},this.copyTextureToTexture=function(y,q,Pe=null,xe=null,Ce=0,gt=0){let Tt,yt,xt,Et,Ot,$t,Pt,qt,yn,un=y.isCompressedTexture?y.mipmaps[gt]:y.image;if(Pe!==null)Tt=Pe.max.x-Pe.min.x,yt=Pe.max.y-Pe.min.y,xt=Pe.isBox3?Pe.max.z-Pe.min.z:1,Et=Pe.min.x,Ot=Pe.min.y,$t=Pe.isBox3?Pe.min.z:0;else{let rn=Math.pow(2,-Ce);Tt=Math.floor(y.width*rn),yt=Math.floor(y.height*rn),y.isDataArrayTexture?xt=un.depth:y.isData3DTexture?xt=Math.floor(un.depth*rn):xt=1,Et=0,Ot=0,$t=0}xe!==null?(Pt=xe.x,qt=xe.y,yn=xe.z):(Pt=0,qt=0,yn=0);let cn=ke.convert(q.format),Cn=ke.convert(q.type),Lt;q.isData3DTexture?(Ze.setTexture3D(q,0),Lt=C.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ze.setTexture2DArray(q,0),Lt=C.TEXTURE_2D_ARRAY):(Ze.setTexture2D(q,0),Lt=C.TEXTURE_2D),ne.activeTexture(C.TEXTURE0),ne.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,q.flipY),ne.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ne.pixelStorei(C.UNPACK_ALIGNMENT,q.unpackAlignment);let Un=ne.getParameter(C.UNPACK_ROW_LENGTH),tn=ne.getParameter(C.UNPACK_IMAGE_HEIGHT),ri=ne.getParameter(C.UNPACK_SKIP_PIXELS),Fn=ne.getParameter(C.UNPACK_SKIP_ROWS),Ms=ne.getParameter(C.UNPACK_SKIP_IMAGES);ne.pixelStorei(C.UNPACK_ROW_LENGTH,un.width),ne.pixelStorei(C.UNPACK_IMAGE_HEIGHT,un.height),ne.pixelStorei(C.UNPACK_SKIP_PIXELS,Et),ne.pixelStorei(C.UNPACK_SKIP_ROWS,Ot),ne.pixelStorei(C.UNPACK_SKIP_IMAGES,$t);let ii=y.isDataArrayTexture||y.isData3DTexture,sn=q.isDataArrayTexture||q.isData3DTexture;if(y.isDepthTexture){let rn=We.get(y),Dn=We.get(q),oi=We.get(rn.__renderTarget),mn=We.get(Dn.__renderTarget);ne.bindFramebuffer(C.READ_FRAMEBUFFER,oi.__webglFramebuffer),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let In=0;In<xt;In++)ii&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,We.get(y).__webglTexture,Ce,$t+In),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,We.get(q).__webglTexture,gt,yn+In)),C.blitFramebuffer(Et,Ot,Et+Tt,Ot+yt,Pt,qt,Pt+Tt,qt+yt,C.DEPTH_BUFFER_BIT,C.NEAREST);ne.bindFramebuffer(C.READ_FRAMEBUFFER,null),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Ce!==0||y.isRenderTargetTexture||We.has(y)){let rn=We.get(y),Dn=We.get(q);ne.bindFramebuffer(C.READ_FRAMEBUFFER,be),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,Fe);for(let oi=0;oi<xt;oi++)ii?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,rn.__webglTexture,Ce,$t+oi):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,rn.__webglTexture,Ce),sn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Dn.__webglTexture,gt,yn+oi):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Dn.__webglTexture,gt),Ce!==0?C.blitFramebuffer(Et,Ot,Et+Tt,Ot+yt,Pt,qt,Pt+Tt,qt+yt,C.COLOR_BUFFER_BIT,C.NEAREST):sn?C.copyTexSubImage3D(Lt,gt,Pt,qt,yn+oi,Et,Ot,Tt,yt):C.copyTexSubImage2D(Lt,gt,Pt,qt,Et,Ot,Tt,yt);ne.bindFramebuffer(C.READ_FRAMEBUFFER,null),ne.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else sn?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(Lt,gt,Pt,qt,yn,Tt,yt,xt,cn,Cn,un.data):q.isCompressedArrayTexture?C.compressedTexSubImage3D(Lt,gt,Pt,qt,yn,un.width,un.height,xt,cn,un.data):C.texSubImage3D(Lt,gt,Pt,qt,yn,Tt,yt,xt,cn,Cn,un):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,gt,Pt,qt,Tt,yt,cn,Cn,un.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,gt,Pt,qt,un.width,un.height,cn,un.data):C.texSubImage2D(C.TEXTURE_2D,gt,Pt,qt,Tt,yt,cn,Cn,un);ne.pixelStorei(C.UNPACK_ROW_LENGTH,Un),ne.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tn),ne.pixelStorei(C.UNPACK_SKIP_PIXELS,ri),ne.pixelStorei(C.UNPACK_SKIP_ROWS,Fn),ne.pixelStorei(C.UNPACK_SKIP_IMAGES,Ms),gt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&C.generateMipmap(Lt),ne.unbindTexture()},this.initRenderTarget=function(y){We.get(y).__webglFramebuffer===void 0&&Ze.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ze.setTextureCube(y,0):y.isData3DTexture?Ze.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ze.setTexture2DArray(y,0):Ze.setTexture2D(y,0),ne.unbindTexture()},this.resetState=function(){Oe=0,Le=0,Ge=null,ne.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=on._getDrawingBufferColorSpace(e),t.unpackColorSpace=on._getUnpackColorSpace()}};function Vl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new dn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Nf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let S=0;S<o[h].length;++S)p.push(o[h][S][u]);let d=Nf(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Nf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?ti:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Gn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<t;d++){let S=h.getComponent(u,d);a.setComponent(u+f,d,S)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var $1=new Float64Array(1),sv=new Int32Array($1.buffer);var xi=Math.PI/180,Zn=Math.SQRT1_2,Jn=200,bn=(i,e,t=0)=>new $(i,t,-e),Rn=(i,e,t)=>i+(e-i)*t,vs=(i,e,t)=>Math.max(e,Math.min(t,i)),gh=(i,e,t)=>{let n=vs((i-e)/(t-e),0,1);return n*n*(3-2*n)},Po=(i,e,t)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>t!=c>t&&e<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n};function _h(i,e,t=0){let n=[["#121d10","#1f3119","#2f4724","#42602f","#587a3d"],["#111c12","#1c2f1c","#2a4327","#3b5a32","#4f713e"],["#161f10","#27381a","#3a5025","#516a31","#6a823f"]][t%3];return i(448,576,(s,r,o)=>{s.clearRect(0,0,r,o);let a=r/2,l=o*.03,c=o*(.62+e()*.1);s.lineCap="round";let h=(u,p,d,S,m)=>{s.strokeStyle="#4c463e",s.lineWidth=m,s.beginPath(),s.moveTo(u,p),s.quadraticCurveTo(Rn(u,d,.25),Rn(p,S,.6),d,S),s.stroke()};h(a,o,a+(e()-.5)*14,o*.4,15);for(let u=0;u<7;u++)h(a,o*(.72-u*.04),a+(u%2?1:-1)*r*(.14+e()*.22),o*(.5-e()*.22),6);let f=[];for(let u=0;u<34;u++){let p=e(),d=Rn(l+34,c,p),S=r*.5*Math.sin(Math.PI*vs(.24+p*.66,0,1))**.7-34,m=a+(e()*2-1)*Math.max(8,S),g=26+e()*28;f.push([m,d,g])}f.sort((u,p)=>p[1]-u[1]);for(let[u,p,d]of f)for(let S=0;S<230;S++){let m=e()*6.283,g=Math.sqrt(e())*d,M=Math.cos(m)*g,w=Math.sin(m)*g*.8,b=(-M*.5-w)/d*.5+.4+(1-p/o)*.2+(e()-.5)*.34;s.fillStyle=n[vs(Math.floor(b*5),0,4)],s.fillRect(u+M,p+w,1.6+e()*3,1.4+e()*2.6)}s.globalCompositeOperation="destination-out";for(let u=0;u<40;u++)s.beginPath(),s.ellipse(e()*r,Rn(l,c,e()),1.5+e()*4,1.5+e()*3,0,0,7),s.fill();s.globalCompositeOperation="source-over"})}function xh(i,e,t=1){return i(384,768,(n,s,r)=>{n.clearRect(0,0,s,r);let o=s/2,a=r*(t?.74:.56);n.lineCap="round";let l=n.createLinearGradient(o-8,0,o+8,0);l.addColorStop(0,"#6b6054"),l.addColorStop(1,"#38302a"),n.fillStyle=l,n.beginPath(),n.moveTo(o-9,r),n.lineTo(o-1.5,r*.03),n.lineTo(o+1.5,r*.03),n.lineTo(o+9,r),n.fill(),n.strokeStyle="#55493f";for(let h=0;h<9;h++){let f=Rn(a,r*.93,e()),u=e()<.5?-1:1;n.lineWidth=2,n.beginPath(),n.moveTo(o,f),n.lineTo(o+u*(10+e()*34),f-3+e()*10),n.stroke()}let c=[];for(let h=a;h>r*.035;h-=r*(.017+e()*.03)){let f=1-h/a,u=s*.47*Math.min(1,.26+1.25*(1-f))*(f<.16?.72:1);for(let p of[-1,1]){if(e()<.17)continue;let d=u*(.32+e()**.8*.68),S=d*(.04+e()*.34),m=e()*16-8,g=M=>[o+p*M*d,h+m*M+M*8-M*M*S];n.strokeStyle="#40372f",n.lineWidth=3.4*(1-f*.6),n.beginPath(),n.moveTo(o,h);for(let M=.25;M<=1;M+=.25)n.lineTo(...g(M));n.stroke();for(let M=.16;M<=1;M+=6.5/d){let[w,b]=g(M);c.push([w,b,6+7*Math.sin(Math.PI*Math.min(1,M*.9+.08))])}}c.push([o,h-3,8])}for(let[h,f,u]of c)for(let p=0;p<30;p++){let d=(e()*2-1)*u*1.35,S=(e()*1.1-.8)*u*.8,m=.42-S/u*.5+(e()-.5)*.4-d/u*.08,g=-Math.PI/2+(e()-.5)*1.9;n.strokeStyle=["#13211a","#1e3323","#2b472d","#3b5c39","#527650"][vs(Math.floor(m*5),0,4)],n.lineWidth=1.5,n.beginPath(),n.moveTo(h+d,f+S),n.lineTo(h+d+Math.cos(g)*6.5,f+S+Math.sin(g)*6.5),n.stroke()}})}function yh(i,e,t,n=.2){return i(192,192,(s,r)=>{s.clearRect(0,0,r,r);let o=Array.from({length:13},()=>1-e()*n),a=l=>{let c=(l/6.2832%1+1)%1*13,h=Math.floor(c);return Rn(o[h],o[(h+1)%13],c-h)};for(let l=0;l<5200;l++){let c=e()*6.2832,h=Math.sqrt(e()),f=h*r*.48*a(c),u=Math.sin(c*5+h*7)*.16+Math.cos(c*3-h*11)*.13,p=.56-h*.28+u+Math.cos(c+2.3)*h*.16+(e()-.5)*.3;s.fillStyle=t[vs(Math.floor(p*5),0,4)],s.fillRect(r/2+Math.cos(c)*f,r/2+Math.sin(c)*f,2+e()*3,2+e()*3)}})}function K1(i,e,t=62){let n=[[0,0]],s=(o,a)=>[Math.sin(a*xi)*o,Math.cos(a*xi)*o];for(let o of[e*.35,e*.65,e*.98])for(let a=-45;a<=45;a+=7.5)n.push(s(o,a));for(let o of[-1,1])n.push([o*t,26],[o*40,6]);let r=(o,a,l)=>{let c=o.x,h=-o.z,f=Math.atan2(a.x-c,-a.z-h),u=n.map(([d,S])=>[Math.atan2(d-c,S-h),Math.hypot(d-c,S-h)]),p=(d,S)=>Math.abs(((d-S)/xi+540)%360-180);return l.map(([d,S,m])=>{let g=d.x-c,M=-d.z-h,w=Math.hypot(g,M),b=Math.atan2(g,M);if(w<120&&p(b,f)<85||w<S*.9)return!0;let L=Math.atan(S*.5/w)/xi+1.5;return u.some(([A,_])=>w<_&&p(b,A)<L&&o.y*(1-w/_)<d.y+m*.97)})};return o=>{let a=null;return l=>l?r(l.E,l.A,o):a??=i.map(([c,h])=>r(c,h,o)).reduce((c,h)=>c.map((f,u)=>f||h[u]))}}function Uf({S:i,pol:e,add:t,std:n,sheet:s,paper:r,rnd:o,people:a,by:l,many:c,put:h,run:f,link:u,pipe:p,box:d,offOf:S,alongOf:m,later:g,woods:M,cross:w,flagpole:b}){let L=(K,re={})=>n(K,{side:Dt,...re}),A=(K,re)=>[(K-re)*Zn,(K+re)*Zn],_=(K,re)=>A((945-re)*.2404,(1012-K)*.2404),E=(K,re)=>A((1166-re)*.961,(572-K)*.961),H=(K,re)=>-10.5*gh(S(-1,K,re),41,70)*(1-gh(m(-1,K,re),215,290))*(1-gh(-m(-1,K,re),16,54)),I=(K,re,C=0)=>bn(K,re,C+H(K,re)),ae=(K,re)=>[(-112-re-K)*Zn,(-88-re+K)*Zn],oe=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]].map(K=>ae(...K)),le=[[400,-306],[450,-309],[510,-319],[580,-338]].map(K=>ae(...K)),be=[[130,690],[195,705],[172,800],[160,900],[160,1045],[135,1045],[95,960],[75,850],[105,760]].map(K=>_(...K)),Fe=[[1075,235],[1105,235],[1130,420],[1150,520],[1140,620],[1118,560],[1092,400]].map(K=>_(...K)),Oe=(K,re,C,Re,me)=>{let Ue=[];for(let[ne,pe,We]of[[C-me,re+me,-90],[C-me,Re-me,0],[K+me,Re-me,90],[K+me,re+me,180]])for(let Ze=0;Ze<=8;Ze++){let R=(We+Ze*11.25)*xi;Ue.push(E(ne+Math.cos(R)*me,pe+Math.sin(R)*me))}return Ue},Le=Oe(630,852,1030,1256,74),Ge=Oe(648,874,1012,1238,58),D=[[1058,770],[1070,860],[1088,960],[1112,1040],[1160,1120]].map(K=>E(...K)),X=(K,re)=>E(992-re/.961,1039-K/.961),_e=[E(772,1259.5),...Oe(626.5,848.5,1033.5,1259.5,77).slice(18),E(802,848.5)],ie=[18.2,-56.8],Be=(()=>{let K=(re,C)=>{let Re=[];for(let me=1;me<re.length;me++){let[Ue,ne]=[re[me-1],re[me]],pe=Math.ceil(Math.hypot(ne[0]-Ue[0],ne[1]-Ue[1])*4);Re.push(Ue);for(let We=0;We<=pe;We++){let Ze=[Rn(Ue[0],ne[0],We/pe),Rn(Ue[1],ne[1],We/pe)];if(Math.hypot(Ze[0]-ie[0],Ze[1]-ie[1])<C)return Re.push(Ze),Re}}return Re};return[K(_e,5),K([..._e].reverse(),5)]})(),O=[[70,112,21,10,.3],[118,128,25,10,-.2],[16,138,18,9,.5],[172,108,15,7,.1],[92,164,22,10,-.4],[140,176,16,8,.2]].map(([K,re,C,Re,me])=>{let[Ue,ne]=[-(K+re)*Zn,(K-re)*Zn];return{x:Ue,y:ne,r:C,q:Re,t:me}}),P=(K,re=-45,C=45,Re=30)=>Array.from({length:Re+1},(me,Ue)=>e(K,Rn(re,C,Ue/Re)));{let Re=r(2048,2048,(pe,We)=>{let Ze=We/1100,R=(he,Te)=>[(he- -550)*Ze,We-(Te- -430)*Ze],v=he=>{pe.beginPath(),he.forEach((Te,et)=>pe[et?"lineTo":"moveTo"](...R(...Te))),pe.closePath()},G=(he,Te,et=0)=>{if(v(he),pe.fillStyle=Te,pe.fill(),et){pe.strokeStyle=Te,pe.lineJoin="round";for(let[ut,z]of[[1,.5],[2,.25]])pe.globalAlpha=z,pe.lineWidth=et*ut*Ze,pe.stroke();pe.globalAlpha=1}},Me=(he,Te,et,ut,z,ye,te,ke,qe)=>{for(let rt=0;rt<he;rt++){let Mt=Rn(ut,ye,o()),nt=Rn(z,te,o());if(qe&&!qe(Mt,nt))continue;let[Ft,Ct]=R(Mt,nt);pe.globalAlpha=et*(.4+o()*.6),pe.fillStyle=Te[Math.floor(o()*Te.length)],pe.fillRect(Ft,Ct,(.5+o()*ke)*Ze,(.5+o()*ke*.7)*Ze)}pe.globalAlpha=1},we=(he,Te,et)=>{pe.strokeStyle=Te,pe.lineWidth=et*Ze,pe.lineCap=pe.lineJoin="round",pe.beginPath(),he.forEach((ut,z)=>pe[z?"lineTo":"moveTo"](...R(...ut))),pe.stroke()};pe.fillStyle="#465026",pe.fillRect(0,0,We,We),Me(42e3,["#5c6c30","#39441f","#665b38","#4f6330","#75654180"],.6,-550,-430,550,670,3);for(let he of O){let[Te,et]=R(he.x,he.y);pe.save(),pe.translate(Te,et),pe.rotate(he.t);for(let[ut,z]of[[1.5,"rgba(58,48,28,.7)"],[1.22,"rgba(40,40,24,.9)"],[1,"#39453f"],[.8,"#4c5d5c"]])pe.beginPath(),pe.ellipse(0,0,he.r*ut*Ze,he.q*ut*Ze,0,0,7),pe.fillStyle=z,pe.fill();pe.restore()}let st=(he,Te)=>Te.map(([et,ut])=>[he*(et+he*he*ut)*Zn,(et-ut)*Zn]);G([...st(-1,[[24,40],[70,40],[Jn,26]]),...P(Jn+13),...st(1,[[Jn,52],[100,42],[24,38]]),[0,0]],"#566d2e",3),Me(5e3,["#6d8038","#475c26","#7b7a45"],.4,-190,-20,210,230,2,(he,Te)=>Math.hypot(he,Te)<230&&Te>8),G([...st(-1,[[52,21],[52,37],[20,41],[-14,38]]),[-24,-55],[22,-55],...st(1,[[-14,38],[20,42],[50,38],[50,27]]),[0,-10]],"#8b8272",6),Me(3600,["#a69c8a","#6f6757","#7c7a5a","#978b76"],.5,-80,-60,80,20,1.6,(he,Te)=>S(1,he,Te)>24&&S(1,he,Te)<44&&he>0||S(-1,he,Te)>21&&S(-1,he,Te)<42&&he<0||Te<-20&&Math.abs(he)<26),we([[6,-50],ie,[23,-61]],"#8b8272",11),we([[8,-51],ie,[23,-61]],"#968c7a",6),G(Le,"#4d4a48"),G(Ge,"#587530"),Me(5e3,["#6f8a40","#4d6a2c","#7d8748"],.35,40,-300,420,330,4,(he,Te)=>Po(Ge,he,Te));for(let he of[[-207,207],[181,181]])we([X(Math.sign(he[0])*60,60),X(...he)],"#f1eee2",.9);we(D,"#b3a78f",25),we(D,"#77756f",15),we([[430,268],[560,150],[650,98],[760,62],[900,46],[1120,66]].map(he=>_(...he)),"#8f8a5c",11);let Qe="#a89b82";we(le,"#8f8571",33),we(le,"#a0978a",25),G(oe,"#978d7b",4);{let he=oe.map(z=>z[0]),Te=oe.map(z=>z[1]),et=[Math.min(...he),Math.min(...Te),Math.max(...he),Math.max(...Te)],ut=(z,ye)=>Po(oe,z,ye);pe.save(),v(oe),pe.clip();for(let z=0;z<90;z++){let[ye,te]=R(Rn(et[0],et[2],o()),Rn(et[1],et[3],o())),ke=(7+o()*20)*Ze,qe=pe.createRadialGradient(ye,te,0,ye,te,ke),rt=z%3?"124,108,84":"186,177,162";qe.addColorStop(0,`rgba(${rt},.34)`),qe.addColorStop(1,`rgba(${rt},0)`),pe.fillStyle=qe,pe.fillRect(ye-ke,te-ke,ke*2,ke*2)}for(let z of[-9,-3.6,2.2,7.6])we([[430,-304+z*.6],[300,-300+z],[215,-292+z],[212+z,-262],[208+z,-220],[214+z,-186]].map(ye=>ae(...ye)),"rgba(196,188,174,.17)",3.4);pe.restore(),Me(15e3,["#c9c1b2","#6c6354","#857a68","#b3a998","#554e42"],.5,...et,1.3,ut),Me(700,["#5f6b34","#77803f"],.5,...et,3,(z,ye)=>ut(z,ye)&&!ut(z+7,ye)|!ut(z-7,ye)|!ut(z,ye+7)|!ut(z,ye-7))}G(be,Qe,3),G(Fe,"#b09f7f",2.5);for(let he of[be,Fe]){let Te=he.map(ut=>ut[0]),et=he.map(ut=>ut[1]);Me(2600,["#d9cdb3","#8d8068","#a5977b","#75705f"],.5,Math.min(...Te),Math.min(...et),Math.max(...Te),Math.max(...et),1.6,(ut,z)=>Po(he,ut,z))}});Re.anisotropy=8;let me=150,Ue=new En(1100,1100,me,me);Ue.rotateX(-Math.PI/2);let ne=Ue.attributes.position;for(let pe=0;pe<ne.count;pe++){let We=ne.getX(pe)+-550+550,Ze=-ne.getZ(pe)+-430+1100/2,R=I(We,Ze,-.25);ne.setXYZ(pe,R.x,R.y,R.z)}Ue.computeVertexNormals(),t(Ue,new Kt({map:Re,roughness:1}),!1)}{let K=O.map(C=>[I(C.x,C.y,.02),C.r*.97,1,C.q*.97,C.t]),re=new Qi(1,28);re.rotateX(-Math.PI/2),c(re,n("#56696b",{roughness:.12,metalness:.55}),K)}{let re=4.452173913043478,C=r(1024,1024,(G,Me)=>{let we=(ye,te)=>[(ye+115)*re,Me-(te+34)*re],st=(ye,te,ke,qe)=>{G.beginPath(),G.arc(...we(ye,te),ke*re,0,7),G.fillStyle=qe,G.fill()},Qe=(ye,te,ke)=>{G.strokeStyle=te,G.lineWidth=ke*re,G.lineCap=G.lineJoin="round",G.beginPath(),ye.forEach((qe,rt)=>G[rt?"lineTo":"moveTo"](...we(...qe))),G.stroke()},he="#a08c6e",Te="#5b7932",ut=11,z=()=>(ut=ut*16807%2147483647)/2147483647;G.clearRect(0,0,Me,Me),G.save(),G.beginPath();for(let[ye,te]of[[0,-6],[104,98],[104,180],[-104,180],[-104,98]].entries())G[ye?"lineTo":"moveTo"](...we(...te));G.closePath(),G.clip(),st(0,60.5,91,he),G.restore(),st(0,0,13,he),G.save(),G.beginPath();for(let[ye,te]of[[0,5],[63.6-5,63.6],[0,2*63.6-5],[5-63.6,63.6]].entries())G[ye?"lineTo":"moveTo"](...we(...te));G.closePath(),G.fillStyle=Te,G.fill(),G.clip();for(let ye of[[0,0],[63.6,63.6],[0,2*63.6],[-63.6,63.6]])st(...ye,13,he);G.restore(),st(0,60.5,9,he),G.globalCompositeOperation="source-atop";for(let ye=0;ye<15e3;ye++)G.fillStyle=["#c0ad8c","#7f6d52","#6f8a40","#4d6a2c"][ye%4],G.globalAlpha=.1+z()*.16,G.fillRect(z()*Me,z()*Me,1+z()*4,1+z()*3);G.globalAlpha=1,G.globalCompositeOperation="source-over";for(let ye of[-1,1])Qe([[ye*4.5,4.5],[ye*90,90]],"#f4f1e6",.6),G.strokeStyle="#f4f1e6",G.lineWidth=.4*re,G.strokeRect(...we(ye>0?1.4:-5.4,3),4*re,6*re)});C.anisotropy=8;let Re=(G,Me,we)=>bn(...X(G,Me),we),me=t(s([[Re(-115,-34,-.12),Re(115,-34,-.12),Re(115,196,-.12),Re(-115,196,-.12)]],()=>[0,0,1,1]),new Kt({map:C,roughness:1,transparent:!0,side:Dt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),!1);me.renderOrder=-1;let Ue=n("#f6f4ee"),ne=(G,Me)=>-Math.atan2(Me.z-G.z,Me.x-G.x),pe=ne(Re(0,0,0),Re(9,9,0));for(let G of[[63.6,63.6],[0,127.3],[-63.6,63.6]])h(Re(...G,.1),1.4,.3,1.4,pe,Ue);h(Re(0,.7,-.02),1.4,.1,1.4,pe-Math.PI/4,Ue),h(Re(0,60.5,.35),2,.12,.5,pe-Math.PI/4,Ue);let We=n("#c9c6bd"),Ze=n("#8f7a5c"),R=[],v=(G,Me,we,st)=>Re(G*(Me+we)*Zn,(Me-we)*Zn,st);for(let G of[-1,1]){let Me=ne(v(G,0,0,0),v(G,9,0,0));h(v(G,54,29,0),33,.5,8,Me,We),h(v(G,54,31,1.75),27,.2,1.3,Me,Ze),h(v(G,54,31.8,2.75),27,.8,.16,Me,Ze);for(let we of[-12,-4,4,12])R.push([v(G,54+we,31.2,1.1),.2,1.6,1,Me])}c(d,p,R),f([[-19,3],[-9,-14],[9,-14],[19,3]].map(G=>Re(...G,0)),14,p,.2);for(let G of Be)f(G.map(Me=>bn(...Me)),6,p,.32)}f(P(Jn+.3).map(K=>bn(...K)),4,p,.17);let T=(K,re)=>K>0?28-(re-1)*.015:25.4-(re-1)*.1;for(let[K,re,C]of[[1,21,45],[-1,24,48]]){let Re=me=>l(K,me,T(K,me));f([bn(...e(Jn+.3,45*K)),Re(Jn),Re(C)],4,p,.17),f([Re(re),Re(6)],5,p,.17)}c(new Xt(1,1,1,8),n("#f0eee4",{emissive:"#55534c",emissiveIntensity:.4}),[-1,1].map(K=>[bn(...e(Jn+.6,45*K),9),.2,18,.2]));{let K=["#f1efe6","#d79a2b","#f1efe6","#2f55a5","#b33a30","#e9e2c8","#2c6a45","#f1efe6","#d9b23c"],re=K.map(()=>[]),C=96;K.forEach((Re,me)=>{C+=9.6;let Ue=T(-1,C)-.35,ne=l(-1,C,Ue,2.1);h(ne,8,3.1,.18,Math.PI*.75,n(Re,{roughness:.6}),!1);for(let pe=0;pe<2;pe++)re[me].push([l(-1,C,Ue-.13,2.6-pe*.95),pe?4.2:6,.34,.06,Math.PI*.75])}),c(d,n("#39424d"),re.filter((Re,me)=>["#f1efe6","#e9e2c8","#d9b23c","#d79a2b"].includes(K[me])).flat()),c(d,n("#efece0"),re.filter((Re,me)=>["#2f55a5","#b33a30","#2c6a45"].includes(K[me])).flat())}{let re=[[-26.4*Zn,-24.4*Zn],[-10.5,-22.8],[.5,-25.2],[11.5,-24],[29*Zn,-27*Zn]],C=14,Re=(Ue,ne,pe,We=0)=>bn(Rn(re[Ue][0],re[Ue+1][0],ne),Rn(re[Ue][1],re[Ue+1][1],ne)+We,pe),me=[];f(re.map(Ue=>bn(...Ue)),C,p,.2),f(re.map(Ue=>bn(Ue[0],Ue[1])),7,p,.14);for(let Ue=0;Ue<4;Ue++){me.push([Re(Ue,0,C),Re(Ue,1,C),Re(Ue,1,C+3.2,3.6),Re(Ue,0,C+3.2,3.6)]);let ne=Re(Ue,0,.75,.15),pe=Re(Ue,1,.75,.15),We=ne.clone().lerp(pe,.5);h(We,ne.distanceTo(pe),1.5,.2,-Math.atan2(pe.z-ne.z,pe.x-ne.x),n("#7d8a78"))}t(s(me,()=>[0,0,4,1.6]),u,!1,!1)}let U=(()=>{let K=r(256,64,(re,C,Re)=>{re.fillStyle="#c3c7c4",re.fillRect(0,0,C,Re);for(let me=0;me<C;me+=8)re.fillStyle="rgba(255,255,255,.35)",re.fillRect(me,0,2,Re),re.fillStyle="rgba(40,48,50,.28)",re.fillRect(me+4,0,2,Re);for(let me=0;me<26;me++)re.fillStyle=`rgba(120,84,52,${o()*.16})`,re.fillRect(o()*C,o()*Re,6+o()*22,2+o()*5)});return K.wrapS=Ln,new Kt({map:K,side:Dt,roughness:.55,metalness:.35})})();for(let[K,re,C,Re]of[[1,21,45,27.4],[-1,24,48,21.6]]){let me=Re+8.6,Ue=Math.PI/2-K*Math.PI/4,ne=(Me,we,st)=>l(K,Me,we,st),pe=(Me,we,st,Qe,he,Te)=>[ne(Me,st,he),ne(we,Qe,he),ne(we,Qe,Te),ne(Me,st,Te)],We=C-re,Ze=(re+C)/2;t(s([pe(re,C,me,me,0,6.9)],()=>[0,0,We/3,2.3]),u,!1,!1),t(s([pe(re,re,Re,me,0,7.4),pe(C,C,Re,me,0,7.4)],()=>[0,0,2.9,2.4]),u,!1,!1),t(s([pe(re,C-5,Re,Re,0,6),pe(re,C,Re,Re,6,7.7)],Me=>Me?[0,0,We/3,.55]:[0,0,We/3-1.2,2]),u,!1,!1);let R=[],v=4;for(let Me=0;Me<=v;Me++)for(let[we,st]of[[Re,7.8],[me,7]])R.push([ne(Me===3&&we===Re?C-5:Rn(re,C,Me/v),we,st/2),.16,st,.16]);c(new Xt(1,1,1,7),p,R),c(d,p,[[ne(Ze,Re,6),We,.16,.16,Ue],[ne(Ze,Re,7.7),We,.18,.18,Ue],[ne(Ze,me,6.95),We,.18,.18,Ue],[ne(Ze,me,3.4),We,.13,.13,Ue],[ne(re,(Re+me)/2,3.4),.13,.13,8.6,Ue],[ne(C,(Re+me)/2,3.4),.13,.13,8.6,Ue]]),t(s([[ne(re-.9,Re-1.4,8.15),ne(C+.9,Re-1.4,8.15),ne(C+.9,me+.9,6.95),ne(re-.9,me+.9,6.95)]],()=>[0,0,3,1]),U,!0),c(d,n("#9aa09e"),[[ne(Ze,Re-1.4,8.05),We+1.8,.3,.12,Ue]]),h(ne(Ze,me-1.5,1.65),We-2,.22,1.15,Ue,n("#8c7458")),c(d,p,[-.4,-.13,.13,.4].map(Me=>[ne(Ze+Me*(We-2),me-1.5,.8),.2,1.6,.9,Ue])),h(ne(Ze,(Re+me)/2,.06),We,.12,8.6,Ue,n("#aaa79d"),!1);let G=t(new Xt(.75,.75,1.7,14),n("#e4631f",{roughness:.45}),!0);G.position.copy(ne(re+2,me-1.4,2.65)),t(new Xt(.8,.8,.25,14),n("#f2f2ee"),!1).position.copy(G.position).setY(3.6);for(let Me=0;Me<6;Me++){let we=t(new Xt(.09,.12,2.6,6),n(["#b9bec2","#2c3f86","#8f2a2a"][Me%3],{metalness:.5,roughness:.35}),!1);we.position.copy(ne(re+1+Me*.5,Re+.35,1.3)),we.rotation.z=.12*K}}{let me=te=>(te&&g.push(te),te),Ue=(te,ke,qe,rt,Mt,nt,Ft)=>me(h(bn(te,ke,qe),rt,Mt,nt,0,Ft)),ne=(te,ke,qe)=>bn(-1+te,-36+ke,qe),pe=L("#f1f1ec",{roughness:.6}),We=n("#4f6fae",{roughness:.8}),Ze=n("#8a7660"),R=(()=>{let te=r(256,256,(ke,qe,rt)=>{ke.fillStyle="#2c3a72",ke.fillRect(0,0,qe,rt);for(let Mt=0;Mt<rt;Mt+=16)ke.fillStyle="rgba(0,0,12,.4)",ke.fillRect(0,Mt,qe,2.6),ke.fillStyle="rgba(255,255,255,.06)",ke.fillRect(0,Mt+3,qe,3)});return new Kt({map:te,roughness:.75,side:Dt})})();Ue(-1,-36,.5,20,1,11,n("#8b8a86")),Ue(-1,-36,4.4,19,7.4,6.4,We),Ue(-1,-36,8.2,19.5,.4,10.7,n("#1c2446"));let v=(te,ke,qe,rt,Mt,nt)=>{let Ft=(Ct,St,Ht)=>{let gn=t(Ct,n(St),!0);gn.position.copy(ne(te,ke,Ht)),me(gn)};Ft(new Xt(.62,.78,1.9,12),rt,qe),Ft(new xn(.52,14,10),Mt,qe+1.45),Ft(new xn(.56,14,8,0,6.3,0,1.45),nt,qe+1.55)};for(let te of[1,-1]){let ke=(qe,rt,Mt)=>ne(te*qe,te*rt,Mt);for(let qe of[-1,1])Ue(-1+qe*7.2,-36+te*5.2-te*1,4.4,4.6,7.4,2,We);Ue(-1,-36+te*5.2-te*1,1.95,10,2.5,2,We),Ue(-1,-36+te*5.2-te*1,7.5,10,1.2,2,We),Ue(-1,-36+te*5.2-te*1.85,5,9.8,3.8,.1,new Qt({color:"#c99a5a"}));{let qe=["#d8412f","#f0c43a","#3a6fc0","#e8e4d6","#4d9a4f","#e07b2c"],rt=qe.map(()=>[]);for(let Mt of[4.4,5.9]){Ue(-1,-36+te*5.2-te*1.6,Mt-.1,9.6,.12,.5,n("#7a5a38"));for(let nt=-4.5;nt<=4.5;nt+=.62)rt[Math.floor(o()*6)].push([ke(nt,5.2-1.55,Mt+.42),.46,.7+o()*.25,.3])}rt.forEach((Mt,nt)=>me(c(d,new Qt({color:new zt(qe[nt]).multiplyScalar(.75)}),Mt)))}Ue(-1,-36+te*5.2+te*.5,3.25,11,.25,2,n("#d9d4c4")),me(t(s([[ke(-5,5.2+.1,6.95),ke(5,5.2+.1,6.95),ke(5,5.2+3.6,7.7),ke(-5,5.2+3.6,7.7)]]),L("#5b7cbc"),!0)),Ue(-1,-36+te*5.2+te*.15,5,.001,.001,.001,pe);for(let qe of[-1,1])Ue(-1+qe*5.1,-36+te*5.2+te*.05,5,.3,4,.2,pe);Ue(-1,-36+te*5.2+te*.05,7,10.4,.3,.2,pe),v(te*2.2,te*(5.2-.9),4.2,te>0?"#3c6e47":"#e9e6dc","#c08a66",te>0?"#3c6e47":"#b3262c")}{let te=(qe,rt,Mt)=>ne(-qe,-rt,Mt),ke=r(256,256,(qe,rt,Mt)=>{qe.fillStyle="#f3f0e4",qe.fillRect(0,0,rt,Mt),qe.fillStyle="#2c3a72",qe.fillRect(20,16,rt-40,30),qe.fillStyle="#55585c";for(let nt=0;nt<7;nt++)qe.fillRect(24,66+nt*26,90+o()*46,9),qe.fillRect(200,66+nt*26,34,9)});me(t(s([[te(-8.9,5.2+.1,2.8),te(-5.9,5.2+.1,2.8),te(-5.9,5.2+.1,6.4),te(-8.9,5.2+.1,6.4)]]),new Kt({map:ke}),!1))}let G=8.3,Me=19,we=17.4,st=[[ne(-9.6,5.2,G),ne(9.6,5.2,G),ne(9.6,5.2,Me),ne(-9.6,5.2,Me)],[ne(9.6,-5.2,G),ne(-9.6,-5.2,G),ne(-9.6,-5.2,we),ne(9.6,-5.2,we)],...[-1,1].map(te=>[ne(te*9.6,-5.2,G),ne(te*9.6,5.2,G),ne(te*9.6,5.2,Me),ne(te*9.6,-5.2,we)])];me(t(s(st,te=>te<2?[0,0,1.4,1]:[0,0,.8,1]),R,!0));let Qe=(te,ke,qe)=>ne(te,ke,qe+(ke+5.2)/(2*5.2)*(Me-we)+we),he=9.6+.9,Te=5.2+1.4,et=-5.2-3.4;me(t(s([[Qe(-he,Te,.95),Qe(he,Te,.95),Qe(he,et,.95),Qe(-he,et,.95)]]),L("#4a4d50"),!0)),me(t(s([[Qe(-he,Te,-.35),Qe(he,Te,-.35),Qe(he,Te,.95),Qe(-he,Te,.95)],[Qe(-he,et,-.1),Qe(he,et,-.1),Qe(he,et,.95),Qe(-he,et,.95)],...[-1,1].map(te=>[Qe(te*he,et,-.1),Qe(te*he,Te,-.35),Qe(te*he,Te,.95),Qe(te*he,et,.95)]),[Qe(-he,Te,-.1),Qe(he,Te,-.1),Qe(he,et,-.1),Qe(-he,et,-.1)]]),pe,!0));{let te=r(1024,200,(ke,qe,rt)=>{ke.fillStyle="#f6f4ec",ke.fillRect(0,0,qe,rt),ke.strokeStyle="#b3262c",ke.lineWidth=10,ke.strokeRect(14,14,qe-28,rt-28),ke.textAlign="center",ke.textBaseline="middle",ke.fillStyle="#1f2f78",ke.font="bold 104px Arial,sans-serif",ke.fillText("1995 DISTRICT 3 CHAMPS",qe/2,rt/2+5,qe-92)});te.anisotropy=16,Ue(-1,-36+5.2+.3,10.75,14.6,2.95,.2,pe),me(t(s([[ne(-7.2,5.2+.42,9.35),ne(7.2,5.2+.42,9.35),ne(7.2,5.2+.42,12.15),ne(-7.2,5.2+.42,12.15)]],()=>[1,0,0,1]),new Qt({map:te,side:Dt,color:"#e4e4e0"}),!1))}for(let te of[-1,1])Ue(-1+te*3.75,-36+5.2+.1,15.4,6.6,4.2,.2,n("#141a26")),me(t(s([[ne(te*3.75-3.3,5.2+.2,17.5),ne(te*3.75+3.3,5.2+.2,17.5),ne(te*3.75+3.3,5.2+3,18.3),ne(te*3.75-3.3,5.2+3,18.3)]]),L("#24305f"),!0)),Ue(-1+te*7.15,-36+5.2+.2,15.4,.25,4.5,.3,pe),Ue(-1+te*9.45,-36+5.2+.1,13.6,.3,10.4,.3,pe),Ue(-1+te*3.75,-36+5.2+.22,13.2,6.8,.25,.5,pe);Ue(-1,-36+5.2+.22,15.4,.55,4.8,.35,pe);for(let[te,ke,qe]of[[-4.9,"#d9d3c2","#c98f6b"],[2.7,"#a83232","#8d5a3c"]])v(te,5.2+.3,14.3,ke,qe,"#24335f"),Ue(-1+te+.95,-36+5.2+.55,13.9,.1,1.1,.1,n("#1c1f24")),Ue(-1+te+.95,-36+5.2+.55,14.5,.3,.34,.3,n("#1c1f24"));let ut=-9.6-2.7,z=[],ye=(te,ke,qe,rt,Mt,nt)=>z.push([ne(te,ke,qe),rt,Mt,nt,0]);ye(ut,2.2,8.4,5.2,.35,6.2);for(let te of[ut-2.4,ut+2.4])for(let ke of[5,-.7])ye(te,ke,4.2,.4,8.4,.4);for(let[te,ke,qe,rt]of[[ut,5.1,5.2,.25],[ut-2.5,2.2,.25,6]]){ye(te,ke,11.7,qe,.3,rt),ye(te,ke,9.2,qe,.2,rt);for(let Mt=0;Mt<=8;Mt++)ye(te+(qe>1?(Mt/8-.5)*qe:0),ke+(rt>1?(Mt/8-.5)*rt:0),10.2,.16,3,.16)}for(let te=0;te<11;te++){let ke=-1-te*.98,qe=8.4-(te+1)*.7636;ye(ut,ke,qe+.1,4.2,.2,1.1),ye(ut-2.2,ke,qe+1.75,.16,3.4,.16),ye(ut+2.2,ke,qe+1.75,.16,3.4,.16)}me(c(d,Ze,z))}let B=(K,re,C,Re,me="#a08c70")=>{let Ue=[],ne=[];for(let pe=0;pe<6;pe++){Ue.push([K(0,pe*2.3,1.2+pe*1.2),C,.25,1.3,re],[K(0,pe*2.3-1.15,.55+pe*1.2),C,.2,.9,re]);for(let We of[-C/2+.4,0,C/2-.4]){let Ze=1.2+pe*1.2;ne.push([K(We,pe*2.3,Ze/2),.22,Ze,.22,re])}for(let We=1.2-C/2;We<C/2;We+=2.1)o()<Re&&a.push(K(We,pe*2.3,1.3+pe*1.2))}c(d,n(me,me[1]==="b"?{metalness:.4,roughness:.4}:{}),Ue),c(d,n("#6f7678",{metalness:.3}),ne)};for(let[K,re,C]of[[-19,26,.62]])B((Re,me,Ue)=>{let[ne,pe]=e(Jn+9+me,K);return bn(ne+Re*Math.cos(K*xi),pe-Re*Math.sin(K*xi),Ue)},-K*xi,re,C,"#b9bec2");for(let K=84;K<150;K+=6+o()*9)a.push(l(1,K,T(1,K)+3+o()*3));for(let K=80;K<175;K+=7+o()*10)a.push(l(-1,K,T(-1,K)+3+o()*2));for(let K of[-9,-7.6,-3,1.2,2.4,-31,-32.5])a.push(bn(...e(Jn+4+o()*3,K)));for(let[K,re]of[[-4.2,-45.2],[.6,-44.8],[2.4,-48.6],[6.5,-50.4],[-1.5,-49.5]])a.push(bn(K,re));{let[K,re]=e(Jn+15,4),C=[];for(let Re=0;Re<16;Re++){let me=Re/16*6.283;C.push([bn(K+Math.cos(me)*9,re+Math.sin(me)*7,.5),2.6,1.8,2,o()*3])}c(new Ti(.6,0),n("#8b8984",{flatShading:!0}),C),c(new us(1,1),n("#3c5a2e",{flatShading:!0}),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([Re,me,Ue])=>[bn(K+Re,re+me,Ue*.6),Ue,Ue,Ue]))}b(...e(Jn+7,1),32);{let K=n("#20272e",{roughness:.25,metalness:.4}),re=n("#17181a"),C=[],Re=[],me=(ne,pe,We,Ze,R)=>[...ae(ne,pe),We,Ze,R],Ue=(ne,pe,We,Ze)=>[...e(Jn+20,ne),pe,We,Math.PI-ne*xi+Ze];for(let[ne,pe,We,Ze,R]of[Ue(-4.4,"#8f2f2c",0,.06),Ue(-7.3,"#d9dad6",1,-.05),Ue(-11.4,"#2f4f7d",0,.1),Ue(-27.2,"#9aa3a3",1,-.08),Ue(-30.2,"#5f4a34",2,.07),me(243,-196,"#7c2430",0,.86),me(243,-208,"#c8bfa6",1,.74),me(242,-232,"#2d5a47",2,.8),me(243,-243,"#3b4a66",0,.7),me(243,-268,"#b8bcc0",0,.83),me(118,-310,"#6d2f3a",1,-.7),me(131,-309,"#41618c",0,-.86),me(168,-310,"#d6d2c4",2,-.76),me(204,-311,"#7a6a50",0,-.82),me(216,-310,"#2c2f35",1,-.72)]){let v=(Te,et,ut,z,ye,te,ke)=>h(bn(ne+Te*Math.cos(R)-et*Math.sin(-R)*-1,pe+Te*Math.sin(-R)*-1*-1+et*Math.cos(R),ut),z,ye,te,R,ke),G=n(We,{roughness:.35,metalness:.25}),[Me,we,st,Qe,he]=[[15.4,1.7,7.4,-.7,1.9],[15.8,1.9,10.4,-2.4,1.9],[15.6,2.9,12.4,-1.2,2.3]][Ze];v(0,0,1+he/2,5.6,he,Me,G),v(0,Qe,1+he+we/2,5,we,st,K),v(0,Qe,1+he+we,4.9,.22,st-(Ze?.7:2.2),G);for(let Te of[-1,1])for(let et of[-Me*.31,Me*.31]){let ut=bn(ne+Te*2.6*Math.cos(R)+et*Math.sin(-R),pe+Te*2.6*Math.sin(R)+et*Math.cos(R),1.05);C.push([ut,.5,2.1,2.1,R])}}c(d,re,C)}let ee=r(256,512,(K,re,C)=>{K.clearRect(0,0,re,C);let Re=(me,Ue,ne,pe,We,Ze)=>{let R=me+Math.sin(ne)*pe,v=Ue-Math.cos(ne)*pe;K.strokeStyle=Ze>2?"#a7a096":"#8d867c",K.lineWidth=Math.max(1.6,We),K.lineCap="round",K.beginPath(),K.moveTo(me,Ue),K.lineTo(R,v),K.stroke(),Ze&&(Re(R,v,ne*.5+(o()-.5)*.4,pe*.74,We*.66,Ze-1),o()<.85&&Re(Rn(me,R,.7),Rn(Ue,v,.7),ne+(o()<.5?-1:1)*(.8+o()*.5),pe*.42,We*.4,Ze>2?1:0))};Re(re/2,C,0,C*.3,13,4)}),ge=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],Ne=["#12221a","#1a3023","#24402c","#315538","#42684a"],ue=new En(1,1).rotateX(-Math.PI/2),De=(K,re)=>new Qt({map:K,alphaTest:.4,side:Dt,color:re}),se=[yh(r,o,ge),yh(r,o,Ne,.5)],de=[_h(r,o,0),_h(r,o,1),_h(r,o,2),xh(r,o,1),xh(r,o,0),ee,xh(r,o,1)].map((K,re)=>({l:[],up:re<3?.6:.5,top:re===5?null:De(se[re<3?0:1],"#d6dccd"),m:De(K,re===5?"#cfccc4":re>2?"#d3dcd2":"#dadfcf")})),Q=(K,re,C,Re)=>[[0,0],[Re,0],[-Re,0],[0,Re],[0,-Re]].some(([me,Ue])=>Po(K,re+me,C+Ue)),Ae=(K,re,C=1)=>O.some(Re=>Math.hypot(K-Re.x,re-Re.y)<Re.r*C),Ee=(K,re,C)=>D.slice(0,-1).some((Re,me)=>{let Ue=D[me+1],ne=vs(((K-Re[0])*(Ue[0]-Re[0])+(re-Re[1])*(Ue[1]-Re[1]))/((Ue[0]-Re[0])**2+(Ue[1]-Re[1])**2),0,1);return Math.hypot(K-Rn(Re[0],Ue[0],ne),re-Rn(Re[1],Ue[1],ne))<C}),Ke=(K,re)=>{let C=Math.hypot(K,re),Re=Math.atan2(K,re)/xi,me=m(1,K,re),Ue=S(1,K,re),ne=m(-1,K,re),pe=S(-1,K,re);return C<47||Math.abs(Re)<=45&&C<Jn+(Re>6?27:Re<-30?13:15)||Ue>-3&&me>-40&&me<Jn+12&&Ue<(me<60?35:me<84?46:58)||pe>-3&&ne>-34&&ne<Jn+8&&pe<(ne>40&&ne<86?40:27)||Q(oe,K,re,8)||le.some((We,Ze)=>Ze&&Math.hypot(K-Rn(We[0],le[Ze-1][0],.5),re-Rn(We[1],le[Ze-1][1],.5))<36)||Q(be,K,re,4)||Q(Le,K,re,3)||Ee(K,re,17)?!0:Math.abs(K)<22&&re<-26&&re>-52},ze=(K,re,C,Re)=>{let me=C*[.76,.72,.7,.48,.45,.5,.54][Re];de[Re].l.push([I(K,re,-.6),me,C,me,o()*6])};for(let K=-480;K<470;K+=12)for(let re=-400;re<500;re+=12){let C=K+o()*10,Re=re+o()*10;if(Math.hypot(C,Re-60)>440||Ke(C,Re))continue;let me=S(-1,C,Re),Ue=m(-1,C,Re),ne=me>86&&me<235&&Ue>-40&&Ue<215,pe=[[26,0],[-26,0],[0,26],[0,-26]].some(([R,v])=>Ke(C+R,Re+v));if(Ae(C,Re,1.12)||o()>(pe?.98:ne?.5:.6))continue;if(ne&&o()<.3){ze(C,Re,26+o()*22,5);continue}let We=Math.sin(C*.021+1.3)+Math.cos(Re*.026-.4),Ze=o()<vs(.58+We*.24,.22,.9);ze(C,Re,(Ze?84:58)*(.76+o()*.42)*(ne?.74:1),Ze?[3,4,6][Math.floor(o()*3)]:Math.floor(o()*3))}{let K=77,re=()=>(K=K*16807%2147483647)/2147483647;for(let C=-8;C>-190;C-=13)for(let Re=-14;Re<175;Re+=13){let me=C-re()*9,Ue=Re+re()*9,ne=(-me-Ue)*Zn,pe=(Ue-me)*Zn,[We,Ze]=X(me,Ue);if(ne<(pe<92?46:24)||[[6,0],[-6,0],[0,6],[0,-6]].some(([we,st])=>!Po(Ge,We+we,Ze+st))||re()>.8)continue;let R=re()<.7,v=(R?66:50)*(.74+re()*.44),G=R?[3,4,6][Math.floor(re()*3)]:Math.floor(re()*3),Me=v*[.76,.72,.7,.48,.45,.5,.54][G];de[G].l.push([bn(We,Ze,-.6),Me,v,Me,re()*6])}}let pt=K1([[bn(0,-106,47),bn(0,66)],[bn(0,-62,31),bn(0,105)]],Jn);for(let K of de){K.l.sort((C,Re)=>C[0].lengthSq()-Re[0].lengthSq());let re=pt(K.l);for(let[C,Re,me]of[[w,K.m,K.l],...K.top?[[ue,K.top,K.l.map(([Ue,ne,pe,We,Ze])=>[Ue.clone().setY(Ue.y+pe*K.up),ne*.96,1,We*.96,Ze])]]:[]]){let Ue=c(C,Re,me);Ue&&(Ue.renderOrder=1,Ue.frustumCulled=!1,M.push({m:Ue,hide:C===ue?ne=>ne&&ne.E.y>95?re(ne):me.map(()=>!0):re,at:me.map(ne=>ne[0]),was:me.map((ne,pe)=>{let We=new Yt;return Ue.getMatrixAt(pe,We),We})}))}}{let K=r(4096,256,(C,Re,me)=>{C.clearRect(0,0,Re,me);for(let[Ue,ne,pe]of[[120,.94,.42],[190,.74,.16]]){for(let We=0;We<Ue;We++){let Ze=o()<.55?o()<.5?3:6:Math.floor(o()*3),R=Ze>2?.23:.37,v=me*ne*(Ze>2?.82:.62)*(.82+o()*.38),G=o()*Re;C.drawImage(de[Ze].m.map.image,G-v*R,me-v,v*R*2,v)}C.globalCompositeOperation="source-atop",C.fillStyle=`rgba(150,164,160,${pe})`,C.fillRect(0,0,Re,me),C.globalCompositeOperation="source-over"}});K.wrapS=Ln,K.repeat.x=2;let re=new Ut(new Xt(470,470,82,72,1,!0),new Qt({map:K,side:Sn,transparent:!0,alphaTest:.3}));re.position.copy(bn(0,60,36)),i.add(re)}{let K=["#22331b","#314624","#425b2f","#55703b","#6a8649"],re=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],C=(pe,We,Ze)=>r(256,128,(R,v,G)=>{R.clearRect(0,0,v,G);for(let Me=0;Me<We;Me++){let we=o()*2-1,st=v/2+we*v*.48,Qe=G*(.06+.8*Math.abs(we)**2.6+.1*Math.sin(we*9+1)*(1-we*we)+o()*Ze),he=Rn(Qe,G,o()),Te=.86-(he-Qe)/(G-Qe)*.8+(o()-.5)*.45;R.fillStyle=pe[vs(Math.floor(Te*5),0,4)],R.fillRect(st,he,1.6+o()*3.4,1.4+o()*2.6)}}),Re=r(256,256,(pe,We,Ze)=>{pe.clearRect(0,0,We,Ze);for(let R=0;R<90;R++){let v=We*(.12+o()*.76),G=Ze*(.55+o()*.4),Me=(o()-.5)*26;pe.strokeStyle=["#5f7440","#76834a","#4c6032","#8a875a"][Math.floor(o()*4)],pe.lineWidth=1.4+o()*1.6,pe.beginPath(),pe.moveTo(v,Ze),pe.quadraticCurveTo(v+Me*.2,Ze-G*.6,v+Me,Ze-G),pe.stroke(),R%9===0&&(pe.strokeStyle="#5d4029",pe.lineWidth=6,pe.lineCap="round",pe.beginPath(),pe.moveTo(v+Me,Ze-G+4),pe.lineTo(v+Me*.94,Ze-G+28),pe.stroke())}}),me=[],Ue=[],ne=[];for(let pe=-330;pe<330;pe+=6)for(let We=-230;We<330;We+=6){let Ze=pe+o()*6,R=We+o()*6;if(Ke(Ze,R)||Ae(Ze,R,.95)||Math.hypot(Ze,R)<58)continue;let v=[[13,0],[-13,0],[0,13],[0,-13]].some(([Me,we])=>Ke(Ze+Me,R+we)),G=o();if(!(G>(v?.62:.3)))if(G>(v?.4:.1)){let Me=1.5+o()*1.1,we=5+o()*5;Ue.push([I(Ze,R,-.15),we,Me,we,o()*6])}else{let Me=2.6+o()*2.8,we=Me*(1.7+o()*.8);me.push([I(Ze,R,-.2),we,Me,we,o()*6])}}for(let pe of O)for(let We=0;We<13;We++){let Ze=o()*6.283,R=.9+o()*.3,v=Math.cos(Ze)*pe.r*R,G=Math.sin(Ze)*pe.q*R*1.15,Me=3.4+o()*2;ne.push([I(pe.x+v*Math.cos(-pe.t)-G*Math.sin(-pe.t),pe.y+v*Math.sin(-pe.t)+G*Math.cos(-pe.t),-.2),Me,Me,Me,o()*6])}for(let pe of[me,Ue])for(let We=pe.length;We--;)Math.hypot(pe[We][0].x-ie[0],-pe[We][0].z-ie[1])<7+pe[We][1]/2&&pe.splice(We,1);for(let[pe,We,Ze,R]of[[me,K,2600,.1],[Ue,re,1900,.3]]){c(w,De(C(We,Ze,R),"#d2d6c6"),pe);let v=De(yh(r,o,We,.34),"#d2d6c6");c(ue,v,pe.flatMap(([G,Me,we,st,Qe])=>[[G.clone().setY(G.y+we*.34),Me*1.04,1,st*1.04,Qe],[G.clone().setY(G.y+we*.84),Me*.66,1,st*.66,Qe+1]]))}c(w,De(Re,"#cfccba"),ne)}}function Ff({poly:i,disc:e,F3:t,arcAt:n,g:s,P:r,k:o,pol:a,dirt:l}){let c="#4c6c2a",h=(u,p)=>{s.save(),i(u),s.clip(),p(),s.restore()},f=[[11.5,-23.7],[.5,-24.9],[-10.5,-22.5]];i([...n(-1),t(1,200,25),t(1,1,28),...f,t(-1,1,25.4),t(-1,200,5.5)],c),e(0,46,50,l);for(let u of[-1,1]){let p=u>0?27.6:21,d=u>0?47:50;i([t(u,0,-1),t(u,60,-1),t(u,68.5,2.2),t(u,66.6,4.2),t(u,d,p),t(u,0,u>0?28:25.2)],l)}h([t(1,40,0),t(1,40,28),t(1,1,28),...f,t(-1,1,25.4),t(-1,40,25),t(-1,40,0),[0,40]],()=>{e(0,0,13,l),e(0,-13,19.5,l)}),h([[0,0],a(60,45),[0,84.85],a(60,-45)],()=>{i([[0,3.1*Math.SQRT2],[(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2],[0,84.85-3.1*Math.SQRT2],[-(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2]],"#4f702c")});for(let u of[-1,1])i([t(u,17,6.2),t(u,17,12.2),t(u,50,12.2),t(u,50,6.2)],"#4d6e2b");for(let u of[a(60,45),[0,84.85],a(60,-45)])h(Array.from({length:72},(p,d)=>[Math.cos(d*5*xi)*50,46+Math.sin(d*5*xi)*50]),()=>h([t(1,-4,3.3),t(1,130,3.3),[0,180],t(-1,130,3.3),t(-1,-4,3.3)],()=>e(...u,11,l)));e(0,0,13,l),e(0,46,6.2,l)}var Jt=Math.PI/180,Nt=(i,e,t=0)=>new $(i,t,-e),an=(i,e)=>[Math.sin(e*Jt)*i,Math.cos(e*Jt)*i],Of=i=>()=>(i=i*16807%2147483647)/2147483647,pn=(i,e,t)=>i+(e-i)*t,Bs=i=>i*i*(3-2*i),Mn=(i,e,t)=>Math.max(e,Math.min(t,i));function ni(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new _r(n);return s.colorSpace=Vn,s.anisotropy=8,s}function Q1({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:f,bricks:u,steel:p,glow:d,clock:S,mix:m}){let g=D=>{let X=0;for(;X<l.length-2&&D>l[X+1].d;)X++;return X},M=D=>!c.seats[g(D)],w=D=>h(D)+(M(D)?12:f(D,c.berm)?50:56),b=new Yt,L=new Hn,A=new $(0,1,0),_=(D,X,_e)=>{let ie=new ei(D,X,_e.length);return _e.forEach(([Be,O,P,T,U=0],B)=>ie.setMatrixAt(B,b.compose(Be,L.setFromAxisAngle(A,U),new $(O,P,T)))),ie.castShadow=!1,i.add(ie),ie},E=(D,X,_e,ie)=>{let Be=Math.max(1,Math.round((X-D)*Jt*240/_e));for(let O=0;O<=Be;O++)ie(m(D,X,O/Be),O)},H=(D,X,_e)=>n(new Ps(new ji(D),Math.max(12,D.length*3),X,6),_e,!1,!1),I=(D,X=.22)=>s(D,{emissive:D,emissiveIntensity:X}),ae=(D,X,_e,ie,Be,O=30)=>{let P=Math.max(3,Math.round(_e/9)),T=Math.max(2,Math.round(ie/11)),U=(de,Q,Ae,Ee)=>{for(let Ke=0;Ke<P;Ke++)for(let ze=0;ze<T;ze++){let pt=(Ke+.3)*Q/P,K=(ze+.28)*Ae/T,re=Q/P*.4,C=Ae/T*.5;Ee(pt,K,re,C,(Ke*7+ze*13+Math.round(_e))%5<3)}},B=o(512,256,(de,Q,Ae)=>{u(de,Q,Ae,Be,7),U(de,Q,Ae,(Ee,Ke,ze,pt,K)=>{de.fillStyle="#d8cdb8",de.fillRect(Ee-3,Ke-3,ze+6,pt+6),de.fillStyle=K?"#ffd99a":"#1c2430",de.fillRect(Ee,Ke,ze,pt)}),de.fillStyle="rgba(0,0,0,.35)",de.fillRect(0,0,Q,6)}),ee=o(512,256,(de,Q,Ae)=>{de.fillStyle="#150c08",de.fillRect(0,0,Q,Ae),U(de,Q,Ae,(Ee,Ke,ze,pt,K)=>{K&&(de.fillStyle="#ffcf86",de.fillRect(Ee,Ke,ze,pt))})}),ge=new Kt({map:B,roughness:.9,emissive:"#fff",emissiveMap:ee,emissiveIntensity:.75}),Ne=s("#2b2320"),ue=new Ut(new ln(_e,ie,O),[ge,ge,Ne,Ne,ge,ge]),[De,se]=t(X+O/2,D);return ue.position.copy(e(De,se,ie/2-.5)),ue.rotation.y=-D*Jt,i.add(ue),ue},oe=(D,X,_e,ie,Be=-.2)=>{let O=[];for(let T=D;T<X;T+=3){let U=Math.min(X,T+3),B=(ee,ge)=>e(...t(ee===null?h(Math.max(-45,Math.min(45,ge)))+12:ee,ge),Be);O.push([B(_e,T),B(_e,U),B(ie,U),B(ie,T)])}let P=o(256,256,(T,U)=>{T.fillStyle="#16344f",T.fillRect(0,0,U,U);for(let B=0;B<420;B++)T.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][B%3],T.fillRect(a()*U,a()*U,8+a()*34,1.5)});P.wrapS=P.wrapT=Ln,n(r(O,T=>[T,0,T+1,6]),new Kt({map:P,emissive:"#fff",emissiveMap:P,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Dt}),!1,!1)},le=(D,X,_e,ie,Be,O,P)=>{let T=new dn,U=[],B=[],ee=360,ge=new zt(_e),Ne=new zt("#c9d3ea"),ue=null;for(let se=0;se<=ee;se++){let de=m(ie,Be,se/ee),Q=se/ee*15,Ae=X*(.45+.3*Math.sin(Q*1.7+1)*Math.sin(Q*.9)+O*(.24*Math.abs(Math.sin(Q*4.3))+.13*Math.abs(Math.sin(Q*9.1+2))+.1*a())),Ee=[de,Math.max(4,Ae)];if(ue){let Ke=e(...t(D,ue[0]),-5),ze=e(...t(D,de),-5),pt=e(...t(D,ue[0]),ue[1]),K=e(...t(D,de),Ee[1]),re=X*.52,C=P?[Math.max(-4,Math.min(ue[1],re+a()*X*.1)),Math.max(-4,Math.min(Ee[1],re+a()*X*.1))]:[ue[1],Ee[1]],Re=e(...t(D,ue[0]),C[0]),me=e(...t(D,de),C[1]);for(let[Ue,ne]of[[[Ke,ze,me,Ke,me,Re],ge],[[Re,me,K,Re,K,pt],Ne]])for(let pe of Ue)U.push(pe.x,pe.y,pe.z),B.push(ne.r,ne.g,ne.b)}ue=Ee}T.setAttribute("position",new Vt(U,3)),T.setAttribute("color",new Vt(B,3));let De=new Ut(T,new Qt({vertexColors:!0,side:Dt,fog:!1}));De.renderOrder=-1,i.add(De)},be=(D,X,_e)=>{let ie=[],Be=[];if(E(D,X,_e==="palm"?11:_e==="pine"?7:11,(P,T)=>{let U=w(P)+3+a()*9,B=P+(a()-.5)*1.2,[ee,ge]=t(U,B),Ne=(M(P),0),ue=!M(P),De=_e==="palm"?(ue?52:30)+a()*9:_e==="pine"?(ue?46:26)+a()*10:(ue?42:20)+a()*5;if(_e==="pine"){ie.push([e(ee,ge,De*.1),.8,De*.2,.8]);for(let[se,de,Q]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])Be.push([e(ee,ge,De*se),De*de,De*Q,De*de,a()*6])}else if(_e==="palm"){ie.push([e(ee,ge,De/2),.7,De,.7]);for(let se=0;se<9;se++)Be.push([e(ee,ge,De),1,1,1,se*.7+a()*.3])}else{ie.push([e(ee,ge,De*.3),.9,De*.6,.9]);for(let se=0;se<9;se++)Be.push([e(ee+(a()-.5)*13,ge+(a()-.5)*9,De*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),_(new Xt(.8,1,1,6),s(_e==="palm"?"#7a6248":"#4b3626"),ie),_e==="pine")_(new Cs(1,1,8),I("#1f4a2a",.28),Be);else if(_e==="palm"){let P=[];for(let T=0;T<5;T++){let U=T/5,B=(T+1)/5,ee=(ge,Ne)=>new $(ge*9.5,1.6*Math.sin(ge*2.6)-ge*ge*5,Ne*1.25*Math.sin(Math.PI*Math.min(.97,ge+.08)));P.push([ee(U,-1),ee(B,-1),ee(B,1),ee(U,1)])}_(r(P),s("#3d7a35",{side:Dt,emissive:"#3d7a35",emissiveIntensity:.3}),Be)}else _(new us(1,1),I("#e9a3bd",.3),Be)},Fe=(D,X)=>{let _e=I(X,.35),ie=420,Be=(ge,Ne)=>{let[ue,De]=t(ie,D),se=D*Jt;return e(ue+ge*Math.cos(se),De-ge*Math.sin(se),Ne)},O=150;for(let ge of[-60,60])n(new ln(7,92,7),_e,!1,!1).position.copy(Be(ge,46));let P=ge=>{let Ne=Math.abs(ge);return Ne<=60?30+60*(Ne/60)**2:90-62*((Ne-60)/90)},T=[];for(let ge=-O;ge<=O;ge+=10)T.push(Be(ge,P(ge)));H(T,1.5,_e);let U=n(new ln(O*2,4,9),_e,!1,!1);U.position.copy(Be(0,26)),U.rotation.y=-D*Jt;let B=[],ee=[];for(let ge=-O+8;ge<O;ge+=8){let Ne=P(ge)-26;Ne>2&&B.push([Be(ge,26+Ne/2),.5,Ne,.5]),ee.push([Be(ge,P(ge)+1),1,1,1])}_(new ln(1,1,1),_e,B),_(new xn(1,6,5),new Qt({color:"#ffe2a8",fog:!1}),ee)},Oe=[],Le={hills:D=>le(1250,D*1.5,"#33304a",-178,178,.25),mountains:(D,X="#3a3f63",_e=1)=>{le(1500,D*1.7,X,-178,178,1,_e),le(1300,D*.62,"#2b2d49",-178,178,.5)},brick:(D,X,_e,ie,Be)=>ae(D,Math.max(X,h(Math.max(-45,Math.min(45,D)))+(M(D)?14:58)),_e,ie,Be),flats:(D,X)=>{let _e=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],ie=0;E(D,X,40,Be=>{let O=48+a()*10,P=h(Be)+62;ae(Be,P,36,O,_e[ie++%5],26);let T=[];for(let U=0;U<4;U++){let B=(ee,ge,Ne)=>{let[ue,De]=t(P+6+ge*4,Be),se=Be*Jt;return e(ue+ee*Math.cos(se),De-ee*Math.sin(se),O-.5+Ne)};T.push([B(-14,U,U*2.2),B(14,U,U*2.2),B(14,U+1,U*2.2),B(-14,U+1,U*2.2)],[B(-14,U+1,U*2.2),B(14,U+1,U*2.2),B(14,U+1,U*2.2+2.2),B(-14,U+1,U*2.2+2.2)])}n(r(T),s(c.colors.seat,{side:Dt}),!1,!1)})},palms:(D,X)=>be(D,X,"palm"),pines:(D,X)=>be(D,X,"pine"),blossoms:(D,X)=>be(D,X,"blossom"),rocks:D=>{let X=[];for(let ie=0;ie<46;ie++){let Be=a(),O=D+(a()-.5)*13,P=w(O)-(M(O)?6:0)+a()*16,T=(M(O)?3:34)+(1-Math.abs(O-D)/6.5)*17*Be,U=4+a()*5;X.push([e(...t(P,O),T),U,U*.8,U,a()*6])}_(new Ti(1,0),s("#7d6a58",{flatShading:!0}),X),n(new Cs(23,M(D)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(e(...t(w(D)+15,D),M(D)?9:24)),Le.jet(D,3,M(D)?24:58,0,w(D)-(M(D)?4:2))},jet:(D,X,_e,ie,Be)=>{for(let O=0;O<X;O++){let P=D+(X>1?(O/(X-1)-.5)*(ie||3.4):0);Oe.push([e(...t(Be??w(P)+4,P),0),_e])}},fountain:(D,X)=>{let _e=[];for(let O=D;O<X;O+=2){let P=Math.min(X,O+2),T=3;_e.push([e(...t(h(O)+3,O),T),e(...t(h(P)+3,P),T),e(...t(h(P)+34,P),T+2),e(...t(h(O)+34,O),T+2)])}n(r(_e),new Kt({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Dt,roughness:.2}),!1,!1);let ie=(X-D)*Jt*200,Be=Math.max(3,Math.round(ie/9));for(let O=0;O<Be;O++){let P=m(D+1,X-1,O/(Be-1));Oe.push([e(...t(h(P)+14,P),3),17+9*Math.sin(O*1.4)**2])}},water:(D,X)=>oe(D,X,null,900),pool:D=>{let X=h(D),_e=Ge(D)+.3,ie=(P,T,U=_e)=>e(...t(X+T,D+P),U),Be=[[ie(-4.4,1.5),ie(4.4,1.5),ie(4.4,30),ie(-4.4,30)]];n(r(Be),s("#c9b79a",{side:Dt}),!1),n(r([[ie(-3,5,_e+.3),ie(3,5,_e+.3),ie(3,17,_e+.3),ie(-3,17,_e+.3)]]),new Qt({color:"#39c3ee",side:Dt}),!1,!1),n(r([[ie(-4.4,30,0),ie(4.4,30,0),ie(4.4,30,16),ie(-4.4,30,16)]]),s("#8d6a4c",{side:Dt}),!1);let O=[];for(let P=0;P<7;P++)O.push([ie(-4+P*1.3,22,_e+4),2.6,1.3,2.6]);_(new Cs(1,1,10),I("#e8ddc4",.3),O)},stacks:D=>{for(let Be of[-3,3]){let O=w(D)+16,[P,T]=t(O,D+Be);n(new Xt(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(e(P,T,31));for(let B of[50,62])n(new Xt(4,3.1,4,16),I("#c8423a",.3),!1).position.copy(e(P,T,B))}let[X,_e]=t(w(D)+16,D),ie=n(new ln(44,13,12),I("#d9d3c4",.25),!0);ie.position.copy(e(X,_e,7.5)),ie.rotation.y=-D*Jt},truss:()=>{let D=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),X=(O,P,T)=>{let U=[];for(let B=0;B<=24;B++){let ee=B/24*2-1;U.push(e(ee*250,O-60*ee*ee,46+P*(1-ee*ee)))}return H(U,T,D),U},_e=[];for(let O=0;O<4;O++)_e.push([X(272+O*22,34+O*9,1.3),X(272+O*22,26+O*9,.8)]);let ie=[];for(let[O,P]of _e)for(let T=1;T<24;T++){let U=O[T],B=P[T+(T%2?0:-1)],ee=U.distanceTo(B),ge=new Ut(new Xt(.5,.5,ee,5),D);ge.position.copy(U).add(B).multiplyScalar(.5),ge.quaternion.setFromUnitVectors(A,U.clone().sub(B).normalize()),i.add(ge)}let Be=[];for(let O=0;O<3;O++)for(let P=0;P<24;P++)Be.push([_e[O][0][P],_e[O][0][P+1],_e[O+1][0][P+1],_e[O+1][0][P]]);n(r(Be),s("#3a4658",{side:Dt,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let O of[-1,1])n(new ln(16,58,60),s("#4b5566"),!1,!1).position.copy(e(O*252,240,28))},fan:()=>{let D=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),X=330,_e=170,ie=[];for(let O=0;O<=30;O++){let P=Math.PI*O/30;ie.push(e(Math.cos(P)*_e*1.25,X,34+Math.sin(P)*_e*.72))}H(ie,3,D);let Be=[];for(let O=0;O<30;O++)Be.push([e(0,X+1,34),ie[O],ie[O+1],e(0,X+1,34)]);n(r(Be),new Qt({color:"#2b3f5c",side:Dt,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let O=0;O<=30;O+=2.5){let P=ie[Math.round(O)];H([e(0,X-1,34),e(0,X-1,34).lerp(P,.5),P],1.1,D)}for(let O of[.4,.7])H(ie.map(P=>e(0,X-1,34).lerp(P,O)),.8,D)},dome:()=>{let D=new Ut(new xn(330,36,14,0,6.284,0,1.5),new Qt({color:"#8e97a6",side:Sn,fog:!1}));D.scale.y=.58,D.position.copy(e(0,100,0)),i.add(D);let X=new Ut(new xn(327,36,14,0,6.284,0,1.5),new Qt({color:"#5c6675",wireframe:!0,fog:!1}));X.scale.y=.58,X.position.copy(D.position),i.add(X);let _e=new Ut(new Xt(322,322,72,48,1,!0),new Qt({color:"#39424f",side:Sn,fog:!1}));_e.position.copy(e(0,100,20)),i.add(_e);for(let[ie,Be]of[[205,118],[150,138]]){let O=[];for(let P=0;P<=48;P++)O.push(e(Math.cos(P/24*Math.PI)*ie,100+Math.sin(P/24*Math.PI)*ie,Be));H(O,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let D=o(256,128,(ie,Be,O)=>{ie.clearRect(0,0,Be,O),ie.fillStyle="#f4f6fa",ie.fillRect(0,0,Be,26),ie.beginPath(),ie.moveTo(0,26),ie.lineTo(0,120),ie.quadraticCurveTo(Be*.06,60,Be*.25,52),ie.quadraticCurveTo(Be*.45,46,Be*.5,70),ie.quadraticCurveTo(Be*.55,46,Be*.75,52),ie.quadraticCurveTo(Be*.94,60,Be,120),ie.lineTo(Be,26),ie.fill(),ie.globalCompositeOperation="destination-out";for(let P=0;P<8;P++)ie.fillRect(10+P*31,31,17,13);ie.globalCompositeOperation="source-over"});D.wrapS=Ln;let X=[],_e=[];for(let ie=-45;ie<45;ie+=3){let Be=(P,T)=>e(...t(h(P)+49,P),T),O=(c.hiTop||34)+21;X.push([Be(ie,O-12),Be(ie+3,O-12),Be(ie+3,O),Be(ie,O)]),_e.push([Be(ie,O/2),.6,O,.6])}n(r(X,ie=>[ie*.5,0,ie*.5+.5,1]),new Kt({map:D,transparent:!0,alphaTest:.4,side:Dt,emissive:"#fff",emissiveMap:D,emissiveIntensity:.38}),!1,!1),_(new ln(1,1,1),s("#d9dfe8"),_e)},zigzag:(D,X)=>{let _e=[],ie=Math.round((X-D)/2.6),Be=[];for(let O=0;O<ie;O++){let P=m(D,X,O/ie),T=m(D,X,(O+1)/ie),U=ee=>40+(ee%2?6:0),B=(ee,ge,Ne)=>e(...t(h(ee)+ge,ee),U(Ne)+(ge-22)*.1);_e.push([B(P,22,O),B(T,22,O+1),B(T,52,O+1),B(P,52,O)]),O%2===0&&Be.push([e(...t(h(P)+47,P),21),.7,42,.7])}n(r(_e),s("#e6e9ee",{side:Dt,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),_(new Xt(1,1,1,6),s("#c9d0da"),Be)},span:Fe,arch:D=>{let[X,_e]=t(640,D),ie=[];for(let Be=0;Be<=40;Be++){let O=Be/40*2-1,P=150*(1-(Math.cosh(O*2.1)-1)/(Math.cosh(2.1)-1));ie.push(e(X+O*78,_e,P))}n(new Ps(new ji(ie),90,4.2,3),new Kt({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:D=>{let[X,_e]=t(620,D),ie=I("#b9c0ca",.35),Be=(O,P,T,U,B=ie)=>{n(new Xt(O,P,T,18),B,!1,!1).position.copy(e(X,_e,U))};Be(2.6,7,116,58),Be(11,7,7,117),Be(11,11,4,122,new Qt({color:"#ff6a5a",fog:!1})),Be(6,10,5,127),Be(1.8,2.6,24,141),Be(.4,1.2,28,166)},pins:D=>{let X=c.board[1],_e=(c.board[2]||47)+12,ie=D*Jt,Be=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let O=0;O<7;O++){let P=(O-3)*8.4,[T,U]=t(X,D),B=e(T+P*Math.cos(ie),U-P*Math.sin(ie),_e+8);n(new Xt(.3,.3,8,6),p,!1,!1).position.copy(B).setY(_e+4);let ge=new hs;for(let ue=0;ue<16;ue++){let De=ue/16*6.283,se=ue%2?1.5:3.7;ge[ue?"lineTo":"moveTo"](Math.cos(De)*se,Math.sin(De)*se)}let Ne=n(new fo(ge),new Qt({color:Be[O],side:Dt,fog:!1}),!1,!1);Ne.position.copy(B),Ne.rotation.y=-ie}}};Object.assign(Le,{flag:D=>{let[X,_e]=t(h(D)+74,D);n(new Xt(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(e(X,_e,34));let Be=o(190,100,(U,B,ee)=>{for(let ge=0;ge<13;ge++)U.fillStyle=ge%2?"#f2f2f0":"#b0273a",U.fillRect(0,ge*ee/13,B,ee/13+1);U.fillStyle="#1f2f63",U.fillRect(0,0,B*.4,ee*7/13),U.fillStyle="#fff";for(let ge=0;ge<9;ge++)for(let Ne=ge%2;Ne<11;Ne+=2)U.fillRect(4+Ne*6.4,3.5+ge*5.4,2.6,2.6)}),O=new En(19,10,14,1),P=O.attributes.position;for(let U=0;U<P.count;U++)P.setZ(U,Math.sin((P.getX(U)+9.5)*.6)*.7);O.computeVertexNormals(),n(O,new Kt({map:Be,side:Dt,emissive:"#fff",emissiveMap:Be,emissiveIntensity:.28}),!1,!1).position.copy(e(X+9.8,_e,62))},pens:(D,X)=>{let _e=(c.seats[g((D+X)/2)]?.[0]||11)-.6,ie=(B,ee,ge)=>e(...t(h(B)+1.2+(_e-1.2)*ee,B),ge),Be=(B,ee,ge)=>{let Ne=[];for(let ue=D;ue<X-.01;ue+=1.5){let De=Math.min(X,ue+1.5);Ne.push([ie(ue,B,ge),ie(De,B,ge),ie(De,ee,ge),ie(ue,ee,ge)])}return Ne};n(r(Be(0,1,.1)),s("#7d5236",{side:Dt}),!1),n(r(Be(.3,.72,.18)),s("#356b26",{side:Dt}),!1);let O=(D+X)/2,P=n(r([[ie(O,0,0),ie(O,1,0),ie(O,1,5),ie(O,0,2.6)]]),s("#1f5a40",{side:Dt}),!1),T=[];for(let B of[-1,1])for(let ee=0;ee<6;ee++)T.push([ie(O+B*(3+ee*.8),.86,.9),1.1,1.8,1]);_(new Xt(.42,.5,1,8),s("#e4e8ee"),T);let U=T.map(([B])=>[B.clone().setY(2.1),1,1,1]);_(new xn(.36,8,6),s("#c98f68"),U);for(let B of[-1,1]){let ee=n(new xn(3,16,6,0,7,0,1.2),s("#96633f"),!1);ee.scale.set(1,.12,.8),ee.position.copy(ie(O+B*5.4,.5,0))}},ladder:()=>{let D=l[0],X=l[1],_e=.085,[ie,Be]=t(D.r,D.d),[O,P]=t(X.r,X.d),T=Math.hypot(O-ie,P-Be),U=(O-ie)/T,B=(P-Be)/T,ee=B,ge=-U,Ne=ee*-ie+ge*-Be>0?1:-1,ue=(Ae,Ee)=>e(ie+U*(T*_e+Ae)+ee*Ne*.35,Be+B*(T*_e+Ae)+ge*Ne*.35,Ee),De=D.h1,se=[];for(let Ae of[-.7,.7])se.push([ue(Ae,De*.66),.16,De*.68,.16]);_(new ln(1,1,1),s("#dfe8e2"),se);let de=Math.atan2(B,U),Q=[];for(let Ae=De*.34;Ae<De;Ae+=.95)Q.push([ue(0,Ae),1.4,.11,.11,de]);_(new ln(1,1,1),s("#dfe8e2"),Q)},backwall:(D,X)=>{let _e=[],ie=[],Be=[],O=T=>{let U=c.seats[g(T)];return[h(T)+U[1]+.4,U[3]]};for(let T=D;T<X-.01;T+=1.5){let U=Math.min(X,T+1.5),[B,ee]=O(T),[ge,Ne]=O(U-.01),ue=(De,se,de)=>e(...t(se,De),de);_e.push([ue(T,B,0),ue(U,ge,0),ue(U,ge,Ne+6),ue(T,B,ee+6)]),ie.push([ue(T,B-.5,ee+6.05),ue(U,ge-.5,Ne+6.05),ue(U,ge+.7,Ne+6.05),ue(T,B+.7,ee+6.05)]),Be.push([ue(T,B-.15,ee+3),.35,6,.35,T*Jt])}n(r(_e),s("#35705a",{side:Dt,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(ie),s("#5d9a80",{side:Dt}),!1),_(new ln(1,1,1),s("#2b5a48"),Be);let P=(T,U,B,ee,ge,Ne=512)=>{let[ue,De]=O(T),se=o(Ne,Math.round(Ne*B/U),ge),de=new Pn,Q=new Ut(new ln(U+.8,B+.8,1),s("#1b3a2e")),Ae=new Ut(new En(U,B),new Qt({map:se,fog:!1}));Ae.position.z=.56,de.add(Q,Ae),de.position.copy(e(...t(ue+3,T),De+6+ee+B/2)),de.lookAt(e(0,0,30)),i.add(de);for(let Ee of[-U*.36,U*.36]){let[Ke,ze]=t(ue+3.6,T),pt=T*Jt;n(new Xt(.4,.5,De+6+ee,8),p,!1,!1).position.copy(e(Ke+Ee*Math.cos(pt),ze-Ee*Math.sin(pt),(De+6+ee)/2))}};P(-4.6,22,11,3.5,(T,U,B)=>{T.fillStyle="#071224",T.fillRect(0,0,U,B),T.textBaseline="middle",T.fillStyle="#f5a623",T.font=`400 ${B*.2}px 'Bebas Neue',Impact,sans-serif`,T.textAlign="center",T.fillText("LINE SCORE",U/2,B*.15),T.fillStyle="#fff",["GUEST","HOME"].forEach((ee,ge)=>{let Ne=B*(.46+ge*.3);T.font=`400 ${B*.22}px 'Bebas Neue',Impact,sans-serif`,T.textAlign="left",T.fillText(ee,U*.06,Ne),T.textAlign="center",["3 7 0","4 8 1"][ge].split(" ").forEach((ue,De)=>{T.fillStyle=De?"#fff":"#f5a623",T.fillText(ue,U*(.62+De*.14),Ne),T.fillStyle="#fff"})})}),P(20.5,17,7,1.2,(T,U,B)=>{T.fillStyle="#0d1f3c",T.fillRect(0,0,U,B),T.strokeStyle="#f5a623",T.lineWidth=9,T.strokeRect(9,9,U-18,B-18),T.textAlign="center",T.textBaseline="middle",T.font=`400 ${B*.58}px 'Bebas Neue',Impact,sans-serif`,T.fillStyle="#fff",T.fillText("CAGE NIGHT",U/2,B*.54)}),P(29.5,17,7,1.2,(T,U,B)=>{T.fillStyle="#f2efe2",T.fillRect(0,0,U,B),T.fillStyle="#b0273a",T.textAlign="center",T.textBaseline="middle",T.font=`400 ${B*.58}px 'Bebas Neue',Impact,sans-serif`,T.fillText("HIT IT HERE",U/2,B*.54)})},redseat:D=>{let X=c.seats[g(D)];if(!X)return;let _e=.62,ie=n(new ln(1.7,1.9,1.5),new Qt({color:"#e0202c"}),!1,!1);ie.position.copy(e(...t(h(D)+m(X[0],X[1],_e),D),m(X[2],X[3],_e)+1.1)),ie.rotation.y=-D*Jt}});let Ge=D=>{let X=g(D);return Math.max(l[X].h1,l[X+1].h0)};for(let[D,...X]of c.props)Le[D]?.(...X);if(Oe.length){let D=new Qt({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:wi});D.onBeforeCompile=ie=>{ie.uniforms.clock=S,ie.vertexShader=`uniform float clock;
`+ie.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let X=new Xt(.35,1,1,8,6,!0);X.translate(0,.5,0),_(X,D,Oe.map(([ie,Be])=>[ie,1.1,Be,1.1]));let _e=Oe.map(([ie,Be])=>{let O=new Es(new os({map:d,color:"#9fd4ff",transparent:!0,opacity:.32,blending:wi,depthWrite:!1}));return O.scale.set(11,Be*.9,1),O.position.copy(ie),O.position.y+=Be*.55,O});i.add(..._e)}}function j1({S:i,V:e,pol:t,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(ue=>ue[0]==="dome"))return h;let f=Of((a.seed||11)+77),u=a.city??.7,p=(a.props||[]).filter(ue=>ue[0]==="water"),d=(a.props||[]).filter(ue=>ue[0]==="brick"||ue[0]==="flats"),S=(a.props||[]).filter(ue=>ue[0]==="span"),m=(a.props||[]).filter(ue=>ue[0]==="arch"||ue[0]==="needle"),g=.32,M=Math.cos(g),w=Math.sin(g),b=132,L=88,A=24,_={clippingPlanes:[c]},E=[[o[0],-45],[o.at(-1),45]].map(([ue,De])=>t(ue.r*1.12,De)),H=(ue,De,[se,de])=>{let Q=Mn((ue*se+De*de)/(se*se+de*de),0,1);return Math.hypot(ue-se*Q,De-de*Q)},I=(ue,De,se=0)=>{let de=Math.hypot(ue,De),Q=Math.atan2(ue,De)/Jt,Ae=Math.abs(Q),Ee=a.boston&&Q>-37&&Q<-9;return de>1130||!Ee&&E.some(Ke=>H(ue,De,Ke)<150+se)||Ae<=50&&de<l(Mn(Q,-45,45))+(Ee?34:80)+se||Ee&&[[-128,158],[-62,232]].some(([Ke,ze])=>Math.hypot(ue-Ke,De-ze)<19)||p.some(([,Ke,ze])=>Q>Ke-1&&Q<ze+1&&de<915)||d.some(([Ke,ze,pt])=>Ke==="flats"?Q>ze-4&&Q<pt+4&&de<l(Mn(Q,-45,45))+116:Ae<=60&&Math.abs(Q-ze)<22&&de<370)||m.some(Ke=>{let[ze,pt]=t(Ke[0]==="arch"?640:620,Ke[1]);return Math.hypot(ue-ze,De-pt)<(Ke[0]==="arch"?96:34)})?!1:!S.some(Ke=>Math.abs(Q-Ke[1])<24&&Math.abs(de-420)<34)},ae=new Yt,oe=new Hn,le=new $(0,1,0),be=new zt,Fe=(ue,De)=>[ue*M-De*w,ue*w+De*M],Oe=(ue,De,se,de)=>{if(!se.length)return;let Q=new ei(ue,De,se.length);se.forEach(([Ae,Ee,Ke,ze,pt,K,re,C],Re)=>{Q.setMatrixAt(Re,ae.compose(e(Ae,Ee,Ke),oe.setFromAxisAngle(le,re),new $(ze,pt,K))),de&&Q.setColorAt(Re,be.set(C))}),i.add(Q),se.close&&h.push(Q)},Le=[],Ge=[],D=[],X=[],_e=[],ie=9,Be=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],O=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let ue=-ie;ue<=ie;ue++)for(let De=-13;De<=13;De++){let se=f()<.05+.1*(1-u),de=4,Q=2,Ae=(b-A)/de,Ee=(L-A)/Q;for(let Ke=0;Ke<de;Ke++)for(let ze=0;ze<Q;ze++){let[pt,K]=Fe(ue*b+(Ke+.5)*Ae-(b-A)/2,De*L+(ze+.5)*Ee-(L-A)/2),re=Math.hypot(pt,K);if(!I(pt,K)){f();continue}if(se||f()<.1*(1.4-u)){for(let pe=0;pe<3;pe++){let We=5+f()*4;X.push([pt+(f()-.5)*Ae,K+(f()-.5)*Ee,We*.95+2,We,We*1.05,We,f()*6,["#24482b","#2c5530","#1d3d28"][pe]])}continue}let C=Mn((re-420)/560,0,1),Re=f()<.1+C*(.25+.6*u),me=Re?30+f()**1.8*(26+74*C*(.35+u)):15+f()*13,Ue=Ae-1.5-f()*3,ne=Ee-3-f()*5;(Re?Ge:Le).push([pt,K,me/2-.5,Ue,me,ne,g,(Re?O:Be)[Math.floor(f()*(Re?5:7))]]),!Re&&f()<.62&&D.push([pt,K,me-.5,Ue+1.4,5+f()*4,ne+1.4,g,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(f()*4)]])}for(let[Ke,ze]of[[-b/2,-L/2],[0,-L/2],[-b/2,0],[b/4,-L/2],[-b/4,-L/2]]){let[pt,K]=Fe(ue*b+Ke,De*L+ze);if(I(pt,K,6)&&(_e.push(e(pt,K,11)),f()<.75)){let re=4.2+f()*3,[C,Re]=Fe(ue*b+Ke+9,De*L+ze+9);X.push([C,Re,re+2.5,re,re*1.1,re,0,"#28502e"])}}}let P=(ue,De,se)=>r(256,256,(de,Q)=>{de.fillStyle="#000",de.fillRect(0,0,Q,Q);for(let Ae=0;Ae<De;Ae++)for(let Ee=0;Ee<ue;Ee++)f()<se&&(de.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(f()**1.5*4)],de.globalAlpha=.35+f()*.65,de.fillRect((Ee+.28)*Q/ue,(Ae+.26)*Q/De,Q/ue*.44,Q/De*.5));de.globalAlpha=1}),T=(ue,De,se,de)=>new Kt({roughness:.9,emissive:"#fff",emissiveMap:P(ue,De,se),emissiveIntensity:de,..._}),U=new Kt({color:"#8b8794",roughness:1,..._}),B=new ln(1,1,1),ee=ue=>[ue,ue,U,U,ue,ue],ge=([ue,De])=>{let se=Math.atan2(ue,De)/Jt;return!!a.boston&&se>-40&&se<-6&&Math.hypot(ue,De)<l(se)+96},Ne=(ue,De,se)=>{Oe(ue,De,se.filter(Q=>!ge(Q)),!0);let de=se.filter(ge);de.close=!0,Oe(ue,De,de,!0)};Ne(B,ee(T(4,3,.5,.8)),Le),Ne(B,ee(T(7,11,.34,.6)),Ge);{let ue=new dn,De=[-.5,0,.5],se=[.5,0,.5],de=[.5,0,-.5],Q=[-.5,0,-.5],Ae=[-.5,1,0],Ee=[.5,1,0];ue.setAttribute("position",new Vt([De,se,Ee,De,Ee,Ae,de,Q,Ae,de,Ae,Ee,se,de,Ee,Q,De,Ae].flat(),3)),ue.computeVertexNormals(),Ne(ue,new Kt({roughness:.95,..._}),D)}Ne(new us(1,1),new Kt({roughness:1,emissive:"#16301c",emissiveIntensity:.5,..._}),X),_e.length&&i.add(new Rs(new dn().setFromPoints(_e),new ls({color:"#ffc67a",size:7,map:e_(r),transparent:!0,depthWrite:!1,blending:wi,..._})));{let ue=r(528,352,(Q,Ae,Ee)=>{let Ke=Ae/b;Q.fillStyle="#262a36",Q.fillRect(0,0,Ae,Ee),Q.fillStyle="#39403c",Q.fillRect(A/2*Ke,A/2*Ke,Ae-A*Ke,Ee-A*Ke),Q.strokeStyle="#5a5d68",Q.lineWidth=6,Q.strokeRect(A/2*Ke,A/2*Ke,Ae-A*Ke,Ee-A*Ke),Q.fillStyle="rgba(240,205,130,.5)";for(let ze=0;ze<12;ze++)Q.fillRect(ze*Ae/12,-1,Ae/26,3),Q.fillRect(-1,ze*Ee/12,3,Ee/26);for(let[ze,pt]of[[0,0],[Ae/2,0],[Ae/4,0],[Ae*.75,0],[0,Ee/2]])for(let[K,re]of[[0,0],[Ae,0],[0,Ee],[Ae,Ee]]){let C=Q.createRadialGradient(ze+K,pt+re,0,ze+K,pt+re,70);C.addColorStop(0,"rgba(255,196,120,.55)"),C.addColorStop(1,"rgba(255,196,120,0)"),Q.fillStyle=C,Q.fillRect(0,0,Ae,Ee)}});ue.wrapS=ue.wrapT=Ln;let De=new En(2640,2640),se=De.attributes.uv;for(let Q=0;Q<se.count;Q++)se.setXY(Q,se.getX(Q)*2640/b+.5,se.getY(Q)*2640/L+.5);De.rotateX(-Math.PI/2);let de=n(De,new Kt({map:ue,emissive:"#fff",emissiveMap:ue,emissiveIntensity:.35,roughness:1}),!1,!1);de.rotation.y=g,de.position.y=-.4}{let ue=r(4096,256,(se,de,Q)=>{se.clearRect(0,0,de,Q);for(let[Ae,Ee,Ke]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let ze=0;ze<de;){let pt=Ke*(.4+f()),K=Q*Ee*(.22+f()**2.2*.7*(.35+.65*u)+.08);se.fillStyle=Ae,se.fillRect(ze,Q-K,pt+1,K),se.fillStyle="#ffd9a0";for(let re=0;re<pt*K/260;re++)se.globalAlpha=.25+f()*.6,se.fillRect(ze+2+f()*(pt-4),Q-K+4+f()*(K-6),2,2);se.globalAlpha=1,ze+=pt}}),De=new Ut(new Xt(1190,1190,150,96,1,!0),new Qt({map:ue,side:Sn,transparent:!0,alphaTest:.5,fog:!1}));ue.wrapS=Ln,ue.repeat.x=2,De.position.y=70,i.add(De)}return h}var e_=i=>i(64,64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)});function t_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h}){let f=new Yt,u=new Hn,p=new $(0,1,0),d=[],S=[],m=200,g=new ln(1,1,1),M=(F,k,J,Y=0)=>{let[W,Ie]=t(k,45*F);return e(W+F*J*Math.SQRT1_2,Ie-J*Math.SQRT1_2,Y)},w=(F,k,J)=>{if(!J.length)return;let Y=new ei(F,k,J.length);return J.forEach(([W,Ie,je,fe,tt=0],Ve)=>Y.setMatrixAt(Ve,f.compose(W,u.setFromAxisAngle(p,tt),new $(Ie,je,fe)))),i.add(Y),Y},b=(F,k,J,Y,W,Ie,je=!0)=>{let fe=n(g,Ie,je);return fe.scale.set(k,J,Y),fe.position.copy(F),fe.rotation.y=W,fe},L=(F,k,J)=>Bs(Mn((F-k)/(J-k),0,1)),A=(F,k,J)=>(F*k-J)*Math.SQRT1_2,_=(F,k,J)=>(F*k+J)*Math.SQRT1_2,E=o(256,256,(F,k)=>{F.clearRect(0,0,k,k),F.strokeStyle="rgba(196,203,206,.85)",F.lineWidth=5;for(let J=-8;J<=8;J++)F.beginPath(),F.moveTo(J*32,0),F.lineTo(J*32+k,k),F.stroke(),F.beginPath(),F.moveTo(J*32+k,0),F.lineTo(J*32,k),F.stroke()});E.wrapS=E.wrapT=Ln;let H=new Kt({map:E,transparent:!0,side:Dt,depthWrite:!1,roughness:.6,metalness:.2}),I=s("#aeb6ba",{metalness:.5,roughness:.45}),ae=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),oe=(F,k,J,Y=.3)=>{let W=[],Ie=[],je=[],fe=[];F.slice(0,-1).forEach((Ve,Je)=>{let _t=F[Je+1],at=Ve.distanceTo(_t),it=Math.max(1,Math.round(at/9)),ot=-Math.atan2(_t.z-Ve.z,_t.x-Ve.x);W.push([Ve,_t,_t.clone().setY(_t.y+k),Ve.clone().setY(Ve.y+k)]),Ie.push(at);for(let lt=0;lt<=it;lt++)je.push([Ve.clone().lerp(_t,lt/it).add(new $(0,k/2,0)),.17,k,.17]);let vt=Ve.clone().lerp(_t,.5);vt.y+=k,fe.push(new Yt().compose(vt,new Hn().setFromEuler(new bi(0,ot,Math.atan2(_t.y-Ve.y,Math.hypot(_t.x-Ve.x,_t.z-Ve.z)),"YXZ")),new $(at+.1,Y,Y)))});let tt=new ei(g,J,fe.length);fe.forEach((Ve,Je)=>tt.setMatrixAt(Je,Ve)),i.add(tt),n(r(W,Ve=>[0,0,Ie[Ve]/3,k/3]),H,!1,!1),w(new Xt(1,1,1,6),I,je)},le=new Yt().makeScale(0,0,0),be=F=>{d.forEach(J=>{J.visible=!!F});let k=F&&F.A.clone().sub(F.E).setY(0).normalize();for(let J of S){let Y=J.hide?.(F);J.at.forEach((W,Ie)=>J.m.setMatrixAt(Ie,(Y?Y[Ie]:k&&W.clone().sub(F.E).dot(k)<215)?le:J.was[Ie])),J.m.instanceMatrix.needsUpdate=!0}};be.all=F=>{d.forEach(J=>{J.visible=!0});let k=F.map(J=>J.A.clone().sub(J.E).setY(0).normalize());for(let J of S){let Y=F.map(W=>J.hide?.(W));J.at.forEach((W,Ie)=>J.m.setMatrixAt(Ie,F.some((je,fe)=>Y[fe]?Y[fe][Ie]:W.clone().sub(je.E).dot(k[fe])<150)?le:J.was[Ie])),J.m.instanceMatrix.needsUpdate=!0}};let Fe=F=>o(256,512,(k,J,Y)=>{if(k.clearRect(0,0,J,Y),F==="pine"){k.fillStyle="#4b3a2c",k.fillRect(J/2-4,Y*.1,8,Y*.9);for(let fe=Y*.04,tt=0;fe<Y*.86;fe+=Y*.033,tt++){let Ve=(8+fe/Y*118)*(.72+a()*.42);for(let Je of[-1,1])for(let _t=0;_t<26;_t++){let at=a(),it=J/2+Je*at*Ve,ot=fe+at*12+(a()-.5)*17;k.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],k.globalAlpha=.9,k.beginPath(),k.ellipse(it,ot,5+a()*9,2+a()*3,Je*.35,0,7),k.fill()}}k.globalAlpha=1;return}let W=F==="birch",Ie=W?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],je=(fe,tt,Ve,Je,_t,at)=>{let it=fe+Math.sin(Ve)*Je,ot=tt-Math.cos(Ve)*Je;if(k.strokeStyle=Ie[at>3?0:1],k.lineWidth=Math.max(1.1,_t),k.lineCap="round",k.beginPath(),k.moveTo(fe,tt),k.quadraticCurveTo((fe+it)/2+(a()-.5)*Je*.16,(tt+ot)/2,it,ot),k.stroke(),!at){if(F==="oak")for(let lt=0;lt<2;lt++)a()<.5&&(k.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],k.fillRect(it+a()*6-3,ot+a()*6-3,4,3));return}let vt=at>4?2:2+(a()<.55?1:0);for(let lt=0;lt<vt;lt++)je(it,ot,Ve*.82+(lt-(vt-1)/2)*(.52+a()*.28)+(a()-.5)*.16,Je*(.68+a()*.16),_t*.64,at-1);at>2&&je(pn(fe,it,.6),pn(tt,ot,.6),Ve+(a()<.5?-1:1)*(.6+a()*.35),Je*.6,_t*.45,at-2)};je(J/2,Y,(a()-.5)*.1,Y*(W?.3:.27),W?9:15,6)}),Oe=(()=>{let F=new En(1,1),k=F.clone().rotateY(Math.PI/2),J=Vl([F,k]);return J.translate(0,.5,0),J})(),Le=(F,k,J,Y=0)=>{n(new Xt(.16,.3,J,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(e(F,k,Y+J/2)),n(new xn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(e(F,k,Y+J+.2));let je=o(190,100,(Ve,Je,_t)=>{for(let at=0;at<13;at++)Ve.fillStyle=at%2?"#f2f2f0":"#b0273a",Ve.fillRect(0,at*_t/13,Je,_t/13+1);Ve.fillStyle="#1f2f63",Ve.fillRect(0,0,Je*.4,_t*7/13),Ve.fillStyle="#fff";for(let at=0;at<9;at++)for(let it=at%2;it<11;it+=2)Ve.fillRect(4+it*6.4,3.5+at*5.4,2.6,2.6)}),fe=new En(9.5,5.4,12,1),tt=fe.attributes.position;for(let Ve=0;Ve<tt.count;Ve++)tt.setZ(Ve,Math.sin((tt.getX(Ve)+4.7)*1.1)*.4);fe.computeVertexNormals(),n(fe,new Kt({map:je,side:Dt,emissive:"#fff",emissiveMap:je,emissiveIntensity:.2}),!1,!1).position.copy(e(F+4.95,k,Y+J-3.4))};if(l.own===2)return n_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:M,many:w,put:b,run:oe,link:H,pipe:I,yellow:ae,box:g,offOf:A,alongOf:_,later:d,woods:S,paintTree:Fe,cross:Oe,flagpole:Le}),be;if(l.own===4)return Uf({S:i,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,people:h,by:M,many:w,put:b,run:oe,link:H,pipe:I,box:g,offOf:A,alongOf:_,later:d,woods:S,cross:Oe,flagpole:Le}),be;let Ge=l.own===3,D=Math.SQRT1_2,X=(F,k={})=>s(F,{side:Dt,...k}),_e=11,ie=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],Be=F=>{let k=0;for(;k<ie.length-2&&F>ie[k+1][0];)k++;let[J,Y,W]=ie[k],[Ie,je,fe]=ie[k+1],tt=L(F,J,Ie);return[pn(Y,je,tt),pn(W,fe,tt)]},O=(F,k)=>Math.max(_e*L(-k,...Be(F)),8*L(-(F+k)*D,31,58)*(1-L((k-F)*D,45,120)))*(1-.72*L(-F,74,126)*L(-k,-40,20)),P=(F,k)=>11*L(Math.max(-F-17,Math.hypot(F,k)-m-7),0,50)*L(k,118,165)*(1-L(F,50,130)),T=(F,k,J=0)=>{let Y=O(F,k)-P(F,k)+J-(Ge?_e:0),W=-100-k,Ie=F+12;return Ge?e((W-Ie)*D,(W+Ie)*D,Y):e((F-k)*D,(F+k)*D,Y)},U=(F,k)=>Ge?[(k-F)*D-12,-100-(F+k)*D]:[(F+k)*D,(k-F)*D],B=(F,k)=>({P:F,turn:k,by:(J,Y,W,Ie=0)=>{let[je,fe]=t(Y,45*J);return F(je+J*W*D,fe-W*D,Ie)}}),ee=B((F,k,J=0)=>T((F+k)*D,(k-F)*D,J),Ge?Math.PI/2:0),ge=B((F,k,J=0)=>T((k-F)*D-12,-100-(F+k)*D,J),Ge?0:-Math.PI/2),Ne=Ge?Math.PI*.75:Math.PI/4,ue=(F,k,J)=>{let Y=!1;for(let W=0,Ie=F.length-1;W<F.length;Ie=W++){let[je,fe]=F[W],[tt,Ve]=F[Ie];fe>J!=Ve>J&&k<(tt-je)*(J-fe)/(Ve-fe)+je&&(Y=!Y)}return Y},De=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],se=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],de=(F,k)=>{let J=new ji(F.map(([Ie,je])=>new $(Ie,0,je))).getPoints(28),Y=[],W=[];return J.forEach((Ie,je)=>{let fe=J[Math.max(0,je-1)],tt=J[Math.min(J.length-1,je+1)],Ve=Math.hypot(tt.x-fe.x,tt.z-fe.z),Je=-(tt.z-fe.z)/Ve*k/2,_t=(tt.x-fe.x)/Ve*k/2;Y.push([Ie.x+Je,Ie.z+_t]),W.unshift([Ie.x-Je,Ie.z-_t])}),[...Y,...W]},Q=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],Ae=Q.map((F,k)=>de(F,k>1?26:21)),Ee=Q.map((F,k)=>de(F,k>1?33:28)),Ke=[271,-36],ze=(F,k)=>[Ke[0]+F*Math.cos(k*Jt),Ke[1]+F*Math.sin(k*Jt)],pt=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(F,k)=>ze(86,48-k*8))],K=[[196,-27],[230,-27],[230,28],[196,28]],re=[[256,-174],[256,-136],[314,-146],[316,-180]],C=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],Re=(F,k)=>{let[J,Y]=t(F,k);return[(J+Y)*D,(Y-J)*D]},me=(F,k)=>{let[J,Y]=t(F,k);return[(Y-J)*D-12,-100-(J+Y)*D]},Ue=(F,k,J=-45,Y=45)=>Array.from({length:31},(W,Ie)=>F(k,pn(J,Y,Ie/30))),ne=(F,k,J)=>F>0?[k,-J]:[-J,k],pe=(F,k,J)=>F>0?[J-12,-100-k].map((Y,W)=>W?Y:-J-12):[k-12,-100+J];{let k=o(2048,2048,(fe,tt)=>{let Ve=tt/1040,Je=(lt,wt)=>{fe.beginPath(),lt.forEach((jt,ht)=>fe[ht?"lineTo":"moveTo"](...jt)),fe.closePath(),fe.fillStyle=wt,fe.fill()},_t=(lt,wt,jt,ht,y,q,Pe,xe=1.6,Ce)=>{for(let gt=0;gt<lt;gt++){let Tt=pn(ht,q,a()),yt=pn(y,Pe,a());Ce&&!Ce(Tt,yt)||(fe.globalAlpha=jt*(.4+a()*.6),fe.fillStyle=wt[Math.floor(a()*wt.length)],fe.fillRect(Tt,yt,.5+a()*xe,.5+a()*xe*.7))}fe.globalAlpha=1};fe.setTransform(Ve,0,0,Ve,460*Ve,520*Ve),fe.fillStyle="#6a5037",fe.fillRect(-460,-520,1040,1040),_t(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),Je(C,"#526f30"),_t(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(lt,wt)=>ue(C,lt,wt));{let[lt,wt]=[-398,-161],jt="#97846f",ht=(q,Pe)=>[lt+(q+Pe)*D,wt+(q-Pe)*D],y=(q,Pe,xe,Ce)=>{fe.beginPath(),fe.arc(q,Pe,xe,0,6.2832),fe.fillStyle=Ce,fe.fill()};fe.save(),Je([ht(-6,-6),ht(240,-6),ht(240,240),ht(-6,240)],"rgba(0,0,0,0)"),fe.clip(),y(lt+60,wt,95,jt),fe.restore(),Je([ht(7,7),ht(84,7),ht(84,84),ht(7,84)],"#526f30"),y(lt,wt,14,jt),y(lt+60,wt,9,jt),fe.strokeStyle="#efece2",fe.lineWidth=.6;for(let q of[ht(300,0),ht(0,300)])fe.beginPath(),fe.moveTo(lt,wt),fe.lineTo(...q),fe.stroke()}Je([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),Je([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let lt of[-16,-21.5])Je([[92,lt],[92,lt-1.6],[199,lt-5.6],[199,lt-3.6]],"rgba(118,104,76,.55)");Je([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[lt,wt]of[[118,6.5],[165,6]])fe.beginPath(),fe.arc(lt,-36,wt,0,6.2832),fe.fillStyle="#96765f",fe.fill();_t(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),_t(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),Je([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),_t(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),Je([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let lt of Ee)Je(lt,"#857d6c");for(let[lt,wt]of[...Ae.map(jt=>[jt,"#737477"]),[De,"#77787b"],[se,"#7e7d7b"],[K,"#85837e"],[pt,"#8f8e8a"],[re,"#a08a68"]]){Je(lt,wt);let jt=lt.map(y=>y[0]),ht=lt.map(y=>y[1]);_t(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...jt),Math.min(...ht),Math.max(...jt),Math.max(...ht),1,(y,q)=>ue(lt,y,q))}{let lt=(wt,jt,ht)=>{fe.beginPath(),fe.arc(...wt,jt,0,6.2832),fe.fillStyle=ht,fe.fill()};fe.save(),Je([ze(-4,0),ze(86,-45),ze(110,0),ze(86,45)],"rgba(0,0,0,0)"),fe.clip(),lt(ze(30,0),40,"#9b8f7d"),fe.restore(),lt(ze(0,0),7,"#9b8f7d"),lt(ze(32,0),3,"#b3a893"),fe.strokeStyle="#f2efe6",fe.lineWidth=.7;for(let wt of[-45,45])fe.beginPath(),fe.moveTo(...ze(1,wt)),fe.lineTo(...ze(85,wt)),fe.stroke()}fe.strokeStyle="rgba(240,240,236,.5)",fe.lineWidth=.5;for(let lt=-280;lt<-186;lt+=10)fe.beginPath(),fe.moveTo(253,lt),fe.lineTo(235,lt),fe.stroke();for(let lt=92;lt<250;lt+=10)fe.beginPath(),fe.moveTo(lt,-317),fe.lineTo(lt,-299),fe.stroke();{let lt=fe.createLinearGradient(-97,0,-46,0);lt.addColorStop(0,"rgba(106,80,55,1)"),lt.addColorStop(.25,"rgba(106,80,55,1)"),lt.addColorStop(1,"rgba(106,80,55,0)"),fe.fillStyle=lt,fe.fillRect(-97,-81,52,56),_t(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let at=lt=>{fe.save(),fe.beginPath(),[lt(0,0),...Ue(lt,200)].forEach((wt,jt)=>fe[jt?"lineTo":"moveTo"](...wt)),fe.clip();for(let wt=-45;wt<60;wt++)fe.fillStyle=wt&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",fe.fillRect(-440,wt*9.5,880,9.5),fe.fillRect(wt*9.5,-440,9.5,880);fe.restore()},it="#4b6b2c",ot="#96765f",vt="#6d6e69";Je([...Ue(Re,201),ne(1,200,7),ne(1,80,14),ne(1,40,24),ne(1,0,24),[-24,-14],[-24,0],ne(-1,40,24),ne(-1,80,14),ne(-1,200,7)],it),at(Re),Je([[-20,-20],[58,-19],...Ue((lt,wt)=>{let[jt,ht]=t(lt,wt);return[(jt+ht+50)*D,(ht+50-jt)*D]},59,-78,78).reverse(),[-19,58]],ot),Je([[6,6],[64,4],[66,66],[4,64]],it);{let[lt,wt]=Re(50,0);fe.beginPath(),fe.arc(lt,wt,5.6,0,6.2832),fe.fillStyle=ot,fe.fill()}Je([...Ue(me,201),pe(1,200,25),pe(1,0,28),pe(-1,0,25),pe(-1,200,5.5)],it),at(me);{let[lt,wt]=me(43,0);fe.beginPath(),fe.arc(lt,wt,58,0,6.2832),fe.fillStyle=vt,fe.fill(),Je([pe(1,48,27.4),pe(1,-3,28.4),pe(-1,-3,25.8),pe(-1,51,20.4),[lt,wt]],vt)}fe.strokeStyle="#efece2",fe.lineWidth=.5;for(let[lt,wt]of[[Re,45],[Re,-45],[me,45],[me,-45]])fe.beginPath(),fe.moveTo(...lt(2,wt)),fe.lineTo(...lt(200,wt)),fe.stroke()});k.anisotropy=8;let J=188,Y=1130,W=new En(Y,Y,J,J);W.rotateX(-Math.PI/2);let Ie=W.attributes.position,je=W.attributes.uv;for(let fe=0;fe<Ie.count;fe++){let tt=Ie.getX(fe)+45,Ve=-Ie.getZ(fe)-12,Je=T(tt,Ve,-.25);Ie.setXYZ(fe,Je.x,Je.y,Je.z),je.setXY(fe,Mn((tt+460)/1040,.004,.996),Mn(1-(Ve+520)/1040,.004,.996))}W.computeVertexNormals(),n(W,new Kt({map:k,roughness:1}),!1)}let We=X("#1b5a3f",{roughness:.85}),Ze=X("#17181b",{roughness:1}),R=F=>{let k=[];for(let J=-45;J<=45;J+=3)k.push(F.P(...t(m+.3,J)));return k},v=(F,k,J)=>{let Y=[],W=(Ie,je)=>F.P(...t(m-.1,Ie),je);for(let Ie=0;Ie<6;Ie++){let je=pn(k,J,Ie/6),fe=pn(k,J,(Ie+1)/6);Y.push([W(je,.15),W(fe,.15),W(fe,3.7),W(je,3.7)])}n(r(Y),We,!0)};oe(R(ee),4,ae,.4),oe(R(ge),4,ae,.4),v(ee,-9,4),v(ge,-10,-.8),v(ge,.4,9),oe([ee.by(1,68,19),ee.by(1,130,12),ee.by(1,m,7),ee.P(...t(m+.3,45))],4,ae,.3),oe([ee.by(-1,75,19),ee.by(-1,140,12),ee.by(-1,m,7),ee.P(...t(m+.3,-45))],4,I,.22);for(let F of[-1,1])oe([ee.by(F,6,25),ee.by(F,42,20)],5,I,.2);let G=(F,k)=>F>0?28-(k-1)*.015:25.4-(k-1)*.1;for(let[F,k,J,Y]of[[1,21,45,60],[-1,24,48,76]]){let W=Ie=>ge.by(F,Ie,G(F,Ie));oe([ge.P(...t(m+.3,45*F)),W(m),W(Y)],4,ae,.3),oe([W(Y),W(J)],5,I,.2),oe([W(k),W(6)],5,I,.2)}for(let F of[ee,ge])w(new Xt(1,1,1,8),s("#f2c81e"),[-1,1].map(k=>[F.P(...t(m+.6,45*k),6),.3,12,.3]));let Me=()=>{let F=ge,k=14,J=(fe,tt,Ve)=>[(fe*tt+fe*Ve)*D,(tt-Ve)*D],Y=[J(-1,1,G(-1,1)),[-10.5,-22.8],[.5,-25.2],[11.5,-24],J(1,1,G(1,1))],W=(fe,tt,Ve,Je=0)=>{let[_t,at]=Y[fe],[it,ot]=Y[fe+1];return F.P(pn(_t,it,tt),pn(at,ot,tt)+Je,Ve)},Ie=[],je=[];oe(Y.map(fe=>F.P(...fe)),k,I,.2);for(let fe=0;fe<4;fe++){Ie.push([W(fe,0,k),W(fe,1,k),W(fe,1,k+3.2,3.6),W(fe,0,k+3.2,3.6)]);let tt=fe?0:.3,Ve=fe<3?1:.97;je.push([W(fe,tt,.1,.3),W(fe,Ve,.1,.3),W(fe,Ve,4.7,.3),W(fe,tt,4.7,.3)])}n(r(Ie,()=>[0,0,4,1.6]),H,!1,!1),n(r(je),Ze,!0)};((F,k,J,Y,W)=>{oe([F.by(-1,4,26),F.P(-k,J),F.P(k,J),F.by(1,4,26)],Y,I,.2),n(r([[F.P(-k,J,Y),F.P(k,J,Y),F.P(k,J+4,Y+3.5),F.P(-k,J+4,Y+3.5)]],()=>[0,0,9,2]),H,!1,!1),n(r([[F.P(-W,J+.3,.1),F.P(W,J+.3,.1),F.P(W,J+.3,4.6),F.P(-W,J+.3,4.6)]]),Ze,!0)})(ee,14,-25,13,11),Me();{let F=ee,k=(W,Ie,je,fe,tt,Ve,Je)=>{let _t=F.P(W,Ie,0);return _t.y=F.P(W,-45,0).y+je,b(_t,fe,tt,Ve,F.turn,Je)};k(2,-45,4.6,10,9.6,8,s("#23914c")),k(2,-45,9.7,11.4,.6,9.6,s("#17633a")),k(2,-40.9,6.4,5,3,.25,s("#1a743c")),k(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let J=[],Y=[F.by(-1,46,28),F.by(-1,8,32),F.P(-15,-30),F.P(15,-30),F.by(1,8,32),F.by(1,40,28)];Y.slice(0,-1).forEach((W,Ie)=>{let je=Y[Ie+1],fe=W.distanceTo(je),tt=Math.atan2(-(je.z-W.z),je.x-W.x);for(let Ve=0;Ve<fe;Ve+=1.75)for(let Je=0;Je<3;Je++)J.push([W.clone().lerp(je,(Ve+Je%2*.8)/fe).setY(Ge?-_e+.5+Je*.95:.5+Je*.95),1.9+a()*.8,1.1,1.5,tt+a()*.25])}),w(new Ti(.62,0),s("#74757a",{flatShading:!0}),J)}let st=(()=>{let F=o(256,256,(k,J,Y)=>{k.fillStyle="#27315c",k.fillRect(0,0,J,Y);for(let W=0;W<Y;W+=16)k.fillStyle="rgba(0,0,12,.4)",k.fillRect(0,W,J,2.6),k.fillStyle="rgba(255,255,255,.05)",k.fillRect(0,W+3,J,3)});return new Kt({map:F,roughness:.75,side:Dt})})(),Qe=X("#f1f1ec",{roughness:.6}),he=s("#8b8a86");{let F=ge,k=-2,J=-36,Y=9.6,W=5.2,Ie=Je=>(Je&&d.push(Je),Je),je=(Je,_t,at,it,ot,vt,lt)=>Ie(b(F.P(Je,_t,at),it,ot,vt,F.turn,lt)),fe=s("#4f6fae",{roughness:.8}),tt=s("#8a7660"),Ve=(Je,_t,at)=>F.P(k+Je,J+_t,at);je(k,J,.5,20,1,11,he),je(k,J,4.4,19,7.4,10.2,fe);for(let Je of[-1,1])je(k+Je*6.4,J+W+.1,4.6,5.4,6.4,.3,s("#456099"));je(k,J+W+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),je(k,J,8.2,19.5,.4,10.7,s("#1c2446"));{let it=[[Ve(-Y,W,8.3),Ve(Y,W,8.3),Ve(Y,W,19),Ve(-Y,W,19)],[Ve(Y,-W,8.3),Ve(-Y,-W,8.3),Ve(-Y,-W,17.4),Ve(Y,-W,17.4)],...[-1,1].map(vt=>[Ve(vt*Y,-W,8.3),Ve(vt*Y,W,8.3),Ve(vt*Y,W,19),Ve(vt*Y,-W,17.4)])];Ie(n(r(it,vt=>vt<2?[0,0,1.4,1]:[0,0,.8,1]),st,!0));let ot=(vt,lt,wt)=>Ve(vt,lt,wt+(lt+W)/(2*W)*(19-17.4)+17.4);Ie(n(r([[ot(-Y-.9,W+1.4,.95),ot(Y+.9,W+1.4,.95),ot(Y+.9,-W-3.4,.95),ot(-Y-.9,-W-3.4,.95)]]),X("#4a4d50"),!0)),Ie(n(r([[ot(-Y-.9,W+1.4,-.35),ot(Y+.9,W+1.4,-.35),ot(Y+.9,W+1.4,.95),ot(-Y-.9,W+1.4,.95)],[ot(-Y-.9,-W-3.4,-.1),ot(Y+.9,-W-3.4,-.1),ot(Y+.9,-W-3.4,.95),ot(-Y-.9,-W-3.4,.95)],...[-1,1].map(vt=>[ot(vt*(Y+.9),-W-3.4,-.1),ot(vt*(Y+.9),W+1.4,-.35),ot(vt*(Y+.9),W+1.4,.95),ot(vt*(Y+.9),-W-3.4,.95)]),[ot(-Y-.9,W+1.4,-.1),ot(Y+.9,W+1.4,-.1),ot(Y+.9,-W-3.4,-.1),ot(-Y-.9,-W-3.4,-.1)]]),Qe,!0))}for(let Je of[-1,1])je(k+Je*3.75,J+W+.15,15.6,6.6,4.4,.25,s("#1f2850")),je(k+Je*7.15,J+W+.2,15.6,.25,4.5,.3,Qe),je(k+Je*9.45,J+W+.1,13.6,.3,10.4,.3,Qe),je(k+Je*3.75,J+W+.22,13.3,6.8,.2,.3,Qe);je(k,J+W+.22,15.6,.55,4.8,.35,s("#e9e4c9")),je(k,J+W+.2,11.2,9.4,2.4,.25,Qe);{let jt=function(ht){Ie(w(g,tt,ht))},Je=-Y-2.7,_t=[],at=(ht,y,q,Pe,xe,Ce)=>_t.push([Ve(ht,y,q),Pe,xe,Ce,F.turn]);at(Je,2.2,8.4,5.2,.35,6.2);for(let ht of[Je-2.4,Je+2.4])for(let y of[5,-.7])at(ht,y,4.2,.4,8.4,.4);for(let[ht,y,q,Pe]of[[Je,5.1,5.2,.25],[Je-2.5,2.2,.25,6]]){at(ht,y,11.7,q,.3,Pe),at(ht,y,9.2,q,.2,Pe);let xe=8;for(let Ce=0;Ce<=xe;Ce++)at(ht+(q>1?(Ce/xe-.5)*q:0),y+(Pe>1?(Ce/xe-.5)*Pe:0),10.2,.16,3,.16)}let it=11,ot=-1,vt=.98,lt=8.4/it;for(let ht=0;ht<it;ht++){let y=ot-ht*vt,q=8.4-(ht+1)*lt;at(Je,y,q+.1,4.2,.2,1.1),at(Je-2.2,y,q+1.75,.16,3.4,.16),at(Je+2.2,y,q+1.75,.16,3.4,.16)}jt(_t);let wt=[];for(let ht of[Je-2.2,Je+2.2])for(let[y,q]of[[3.45,.3],[.1,.7]])wt.push([Ve(ht,ot+.5,8.4+y-.4),Ve(ht,ot-it*vt+.4,y),Ve(ht,ot-it*vt+.4,y+q),Ve(ht,ot+.5,8.4+y+q-.4)]);Ie(n(r(wt),X("#8a7660"),!0)),je(k-Y-.1,J+1.6,11.9,.25,6.6,3,Qe)}}let Te=o(512,128,(F,k,J)=>{F.fillStyle="#d3ad77",F.fillRect(0,0,k,J);for(let Y=0;Y<170;Y++){F.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,F.lineWidth=1+a()*2;let W=a()*J;F.beginPath(),F.moveTo(0,W),F.bezierCurveTo(k*.3,W+a()*14-7,k*.6,W+a()*14-7,k,W),F.stroke()}F.fillStyle="rgba(70,40,15,.45)";for(let Y=0;Y<8;Y++)F.fillRect(Y*64,0,1.8,J)}),et=new Kt({map:Te,roughness:.85,side:Dt}),ut=X("#4b372b"),z=X("#4a4d50"),ye=s("#c59d64"),te=(F,k,J,Y,W,Ie,je,fe,tt)=>{let Ve=W+Ie,Je=Math.PI/2-k*Math.PI/4+F.turn,_t=(ht,y,q)=>F.by(k,ht,y,q),at=(ht,y,q,Pe,xe,Ce,gt=Ce)=>[_t(ht,q,xe),_t(y,Pe,xe),_t(y,Pe,gt),_t(ht,q,Ce)],it=st,ot=je?1:0,vt=(J+Y)/2,lt=Y-J;n(r([at(J,Y,Ve,Ve,ot,7.9),at(J,J,W,Ve,ot,9,7.9),at(Y,Y,W,Ve,ot,9,7.9)],ht=>ht?[0,0,.5,1]:[0,0,3,1]),it,!0),n(r([at(J+.2,Y-.2,Ve-.15,Ve-.15,ot,7.8),at(J+.15,J+.15,W+.5,Ve,ot,8.8,7.8),at(Y-.15,Y-.15,W+.5,Ve,ot,8.8,7.8)],ht=>ht?[0,0,.5,1]:[0,0,1,1]),je?ut:et,!1),je&&b(_t(vt,(W+Ve)/2,.5),lt,1,Ie,Je,he),n(r([[_t(J-1,W-1.8,9.9),_t(Y+1,W-1.8,9.9),_t(Y+1,Ve+1,8.1),_t(J-1,Ve+1,8.1)]]),z,!0),n(r([at(J-1,Y+1,W-1.85,W-1.85,8.8,9.95),at(J-1.05,J-1.05,W-1.8,Ve+1,9.1,9.95,8.15).map((ht,y)=>y===1?_t(J-1.05,Ve+1,7.3):ht),at(Y+1.05,Y+1.05,W-1.8,Ve+1,9.1,9.95,8.15).map((ht,y)=>y===1?_t(Y+1.05,Ve+1,7.3):ht),at(J-1,Y+1,Ve+1.05,Ve+1.05,7.4,8.15)]),Qe,!1);let wt=[],jt=s("#24272b");for(let ht=0;ht<5;ht++)wt.push([_t(pn(J+.3,Y-.3,ht/4),W,4.5),ht%4?.35:.8,9,ht%4?.35:.8,Je]);if(w(g,Qe,wt.filter((ht,y)=>!(y%4)||!je)),je&&w(g,jt,wt.filter((ht,y)=>y%4)),je||w(g,Qe,[J,Y].map(ht=>[_t(ht,Ve,4),.8,8,.8,Je])),b(_t(vt,Ve-1.6,ot+1.6),lt-2,.3,1.5,Je,je?s("#4a608c"):ye),b(_t(vt,Ve-.5,ot+2.9),lt-2,1.2,.3,Je,je?s("#4a608c"):ye),tt&&(n(r([at(Y-5,Y,W-.1,W-.1,0,9)],()=>[0,0,.5,1]),st,!0),n(r([at(Y-4.9,Y-.1,W+.1,W+.1,0,8.9)],()=>[0,0,.3,1]),et,!1),w(g,Qe,[[_t(Y-5,W-.1,4.5),.5,9,.5,Je]])),n(r([at(J,Y-(tt?9:5),W,W,0,je?6:tt?8.6:3.8)],()=>[0,0,lt/3,1.6]),H,!1,!1),je){let ht=[],y=[];for(let gt of[-.3,0,.3])for(let Tt of[Ve+.1,Ve-.3])ht.push([_t(vt+gt*lt,Tt,6.2),2.9,1.7,.25,Je]),y.push([_t(vt+gt*lt,Tt+(Tt>Ve?.1:-.1),6.2),2.3,1.1,.3,Je]);w(g,Qe,ht),w(g,s("#2b3440"),y),n(new Xt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(_t(k<0?Y-2.4:J+2.4,W+3,2.5));let Pe=o(512,64,(gt,Tt,yt)=>{gt.fillStyle="#f4f5f2",gt.fillRect(0,0,Tt,yt),gt.fillStyle="#27407c",gt.font="bold 50px Arial",gt.textAlign="center",gt.textBaseline="middle",[...fe].forEach((xt,Et)=>gt.fillText(xt,Tt/2+(Et-(fe.length-1)/2)*50,yt/2+3))}),xe=W-2,Ce=(gt,Tt)=>_t(vt-k*gt,xe,Tt);n(r([[Ce(-4.4,8.75),Ce(4.4,8.75),Ce(4.4,9.95),Ce(-4.4,9.95)]],()=>[0,0,1,1]),new Kt({map:Pe,side:Dt}),!1,!1)}};te(ee,1,42,68,18,10,!1,"",!0),te(ee,-1,46,74,18,10,!1),te(ge,1,21,45,27.4,10,!0,"VISITORS"),te(ge,-1,24,48,21.6,10,!0,"HOME");let ke=(F,k)=>w(g,k,F.flatMap(([J,Y])=>{let W=(Ie,je,fe)=>J.clone().add(new $(Ie*Math.cos(Y)+fe*Math.sin(Y),je,-Ie*Math.sin(Y)+fe*Math.cos(Y)));return[[W(0,2.5,0),6.4,.25,2.6,Y],[W(0,1.5,2.4),6.4,.2,.9,Y],[W(0,1.5,-2.4),6.4,.2,.9,Y],[W(-2,1.2,0),.3,2.4,3.6,Y],[W(2,1.2,0),.3,2.4,3.6,Y]]}));ke([[ge.by(-1,15,29.5),Ne],[ge.by(1,12,34),Ne+Math.PI/2],[T(133,-25.5),Ne],[T(144,-26),Ne]],s("#2b56a8")),ke([[ge.by(-1,58,25),Ne],[T(155,-26.5),Ne],[T(214,-20),Ne],[T(214,23),Ne]],s("#6b5a49"));{let J=Math.cos(Ne+Math.PI/2),Y=Math.sin(Ne+Math.PI/2),W=T(140,-76),Ie=(ht,y,q)=>new $(W.x+ht*J+q*Y,W.y+y,W.z-ht*Y+q*J),je=[],fe=["#77736c","#8a857b","#625f5a","#7f7566"].map(ht=>s(ht,{flatShading:!0})),tt=[[],[],[],[]],Ve=Ne+Math.PI/2;b(Ie(0,1.35,0),6,2.9,3.5,Ve,s("#4a4742"));for(let ht=0;ht<5;ht++){let y=.28+ht*.6,q=ht%2*.55;for(let Pe of[-1,1]){for(let xe=-3.2+q;xe<3.3;xe+=1.08)tt[Math.floor(a()*4)].push([Ie(xe+a()*.2,y,Pe*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,Ve+a()*.2-.1]);for(let xe=-1.5+q;xe<1.6;xe+=1.05)tt[Math.floor(a()*4)].push([Ie(Pe*(3.12+a()*.22),y,xe),.7,.56+a()*.1,.95+a()*.25,Ve+a()*.2-.1])}}tt.forEach((ht,y)=>w(new Ti(.62,0),fe[y],ht.map(([q,Pe,xe,Ce,gt])=>[q,Pe,xe,Ce,gt])));let Je=13,_t=Array.from({length:Je},(ht,y)=>{let q=y/Je*6.2832,Pe=.9+a()*.2;return[Math.cos(q)*5.3*Pe,Math.sin(q)*3.2*Pe]}),at=[],it=(ht,y,q)=>_t.map(([Pe,xe],Ce)=>Ie(Pe*ht,y+Math.sin(Ce*2.3+q)*.08,xe*ht)),ot=it(.9,2.85,0),vt=it(1,3.3,1),lt=it(.97,3.85,2),wt=it(.6,4.02,3),jt=Ie(0,4.05,0);for(let ht=0;ht<Je;ht++){let y=(ht+1)%Je;at.push([ot[y],ot[ht],vt[ht],vt[y]],[vt[y],vt[ht],lt[ht],lt[y]],[lt[y],lt[ht],wt[ht],wt[y]],[wt[y],wt[ht],jt,jt],[ot[ht],ot[y],Ie(0,2.85,0),Ie(0,2.85,0)])}n(r(at),X("#8b8a84",{flatShading:!0}),!0)}b(T(272,58,2.8),9,4.6,6,Ne-.3,s("#b3282a")),b(T(272,58,5.3),9.4,.4,6.4,Ne-.3,s("#2a2c30"));{let F=[];for(let W=-48;W<106;W+=6)F.push([T(W,-60.5,.3),5.8,1.5,1.6,Ne]);w(g,s("#86857f"),F);let[k,J]=[177,-51];b(T(k,J,4),20,8.4,8,Ne,s("#d9d8cd"));let Y=[];for(let W=-9;W<=9;W++)for(let Ie of[-4.05,4.05])Y.push([T(k+W,J+Ie,4),.25,7.8,.2,Ne]);w(g,s("#bfbeb2"),Y)}oe([[198,-44],[150,-44],[104,-43],[103,-25]].map(([F,k])=>T(F,k)),8,I,.2);{let F=n(new xn(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);F.scale.set(1,.13,1),F.position.copy(T(118,-36,-.15)),w(g,s("#f2efe6"),[[T(118,-36,.5),.45,.16,1.9,Ne],[T(165,-36,.06),1.4,.2,1.4,Ne+Math.PI/4]])}{let F=new Pn,k=s("#1f5a3a",{roughness:.8}),J=s("#eef0ea",{roughness:.6}),Y=o(256,128,(Je,_t,at)=>{Je.fillStyle="#6f7376",Je.fillRect(0,0,_t,at);for(let it=0;it<12;it++)for(let ot=-1;ot<18;ot++)Je.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,Je.fillRect(ot*16+it%2*8,it*at/12,15,at/12-1)}),W=new Kt({map:Y,roughness:.95,side:Dt});F.position.copy(T(213,4)),F.rotation.y=(Ge?Math.PI/2:0)-Math.PI/4,i.add(F);let Ie=(Je,_t,at,it,ot,vt,lt)=>{let wt=new Ut(g,lt);return wt.scale.set(Je,_t,at),wt.position.set(it,ot,vt),wt.castShadow=wt.receiveShadow=!0,F.add(wt),wt};Ie(22,9,11,0,4.5,-1,k);for(let Je of[-10.8,10.8])Ie(.9,9,.9,Je,4.5,7.2,J),Ie(.7,9,.7,Je,4.5,4.5,J);Ie(10.5,4.6,.3,.6,5.6,4.6,J),Ie(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let Je=1;Je<6;Je++)Ie(9.7,.08,.35,.6,3.7+Je*.63,4.75,s("#b9bab3"));Ie(11.4,.35,1.6,.6,3.3,5.2,J),Ie(2.2,2.6,.3,-7.8,5.6,4.6,J),Ie(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let Je=0;Je<4;Je++)Ie(2.2,.6,.2,8.6,7.2-Je*.85,4.6,J);let je=(Je,_t,at)=>new $(Je,_t,at),fe=new Ut(r([[je(-12.2,9.1,8.6),je(12.2,9.1,8.6),je(12.2,13,-1),je(-12.2,13,-1)],[je(-12.2,13,-1),je(12.2,13,-1),je(12.2,9.1,-8),je(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),W);fe.castShadow=!0,F.add(fe),Ie(24.6,.8,.4,0,8.9,8.6,J);for(let Je of[-11.05,11.05]){let _t=new Ut(r([[je(Je,9,7.6),je(Je,9,-7),je(Je,12.8,-1),je(Je,12.8,-.9)]]),X("#1f5a3a"));F.add(_t)}for(let Je of[13,21.4]){let _t=new Ut(new Xt(1,1,3,10),s("#191b1e"));_t.position.set(Je,1.5,2.6),F.add(_t)}let tt=[],Ve=(Je,_t,at,it,ot)=>{for(let vt=0;vt<ot;vt++)tt.push([T(pn(Je,at,vt/(ot-1)),pn(_t,it,vt/(ot-1)),.7),3.4,1.7,1.8,Ne+a()*.3])};Ve(203,-28,228,-28,5),Ve(230,-22,230,24,7),Ve(203,29,228,29,5),w(g,s("#5d5e60"),tt)}Le(...(F=>[F.x,-F.z])(ee.P(...t(m+4,-3.7))),34,ee.P(...t(m+4,-3.7)).y),n(new Xt(.14,.22,30,7),I,!1).position.copy(ge.P(...t(m+7,1),15));{let F=[],k=[];for(let[it,ot]of[[-17,24],[-26,14]]){let vt=lt=>-lt*Jt+ge.turn;for(let lt=0;lt<5;lt++){let wt=jt=>{let[ht,y]=t(m+9+lt*2.3,it);return ge.P(ht+jt*Math.cos(it*Jt),y-jt*Math.sin(it*Jt),1.2+lt*1.2)};F.push([wt(0),ot,.28,1.4,vt(it)]);for(let jt of[-ot/2+.2,0,ot/2-.2]){let ht=wt(jt),y=1.2+lt*1.2;ht.y-=y/2,k.push([ht,.2,y,.2,vt(it)])}}}w(g,s("#b9bec2",{metalness:.4,roughness:.4}),F),w(g,s("#6f767b"),k);let[J,Y]=t(m+15,4),W=[];for(let it=0;it<16;it++){let ot=it/16*6.283;W.push([ge.P(J+Math.cos(ot)*9,Y+Math.sin(ot)*7,.5),2.6,1.8,2,a()*3])}w(new Ti(.6,0),s("#8b8984",{flatShading:!0}),W),w(new xn(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([it,ot,vt])=>[ge.P(J+it,Y+ot,vt*.6),vt,vt,vt]));let Ie=(it,ot,vt)=>ge.by(1,it,ot,vt),je=[],fe=[],tt=Math.PI/4+ge.turn;for(let[it,ot,vt,lt]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])je.push([Ie(it,vt,0),Ie(ot,lt,0),Ie(ot,lt,11),Ie(it,vt,11)]);je.push([Ie(100,45,11),Ie(168,45,11),Ie(168,59,11),Ie(100,59,11)]),n(r(je,it=>it===2||it===3?[0,0,5,4]:[0,0,22,it===4?5:4]),H,!1,!1);for(let it of[100,117,134,151,168]){for(let ot of[45,59])fe.push([Ie(it,ot,5.5),.3,11,.3,tt]);fe.push([Ie(it,52,11),.3,.3,14,tt])}for(let it of[45,59])fe.push([Ie(134,it,11),68,.3,.3,tt]);w(g,I,fe);let Ve=s("#e0a92a"),Je=s("#2f62b5"),_t=s("#b8402f"),at=(it,ot,vt,lt,wt,jt,ht,y=0)=>b(T(it,ot,vt),lt,wt,jt,Ne+y,ht);for(let it of[268,288]){at(it,-154,5,.6,10,.6,Je);for(let ot of[-1,1]){let vt=at(it,-154+ot*2,5,.45,10.6,.45,Je);vt.rotation.order="YXZ",vt.rotation.x=ot*.38}}at(278,-154,10,21,.5,.5,Je);for(let it of[274,282])at(it,-154,2,2,.3,1,s("#22252a")),at(it,-154,6,.1,8,.1,I);at(302,-157,5,8,.5,8,Ve);for(let[it,ot]of[[298,-161],[306,-161],[298,-153],[306,-153]])at(it,ot,5.5,.6,11,.6,Je);at(302,-157,11.2,9.4,.6,9.4,_t);{let it=at(293,-157,2.7,12,.3,3,Ve);it.rotation.order="YXZ",it.rotation.z=.46;for(let ot of[-1.5,1.5]){let vt=at(293,-157+ot,3,12,.9,.2,_t);vt.rotation.order="YXZ",vt.rotation.z=.46}at(308,-157,2.8,.3,5.6,2.6,Je)}for(let[it,ot]of[[259,-214],[259,-206],[279,-6]])b(T(it,ot,4),4,8,4,Ne,s("#2f7a4b")),b(T(it,ot,8.2),4.4,.5,4.4,Ne,s("#e9ecea"));oe([ze(26,72),...Array.from({length:13},(it,ot)=>ze(85,48-ot*8)),ze(26,-72)].map(([it,ot])=>T(it,ot)),3.4,ae,.35),oe([ze(18,84),ze(-9,40),ze(-9,-40),ze(18,-84)].map(([it,ot])=>T(it,ot)),8,I,.2),w(g,s("#fff"),[ze(50,-45),ze(70.7,0),ze(50,45)].map(([it,ot])=>[T(it,ot,.15),1.3,.25,1.3,Ne]))}{let[F,k]=[-398,-161],J=s("#3d4348"),Y=s("#b9ad97"),W=Ge?0:-Math.PI/2;for(let Ie of[-1,1])b(T(F+14,k+Ie*62,3.6),30,7.2,9,W+Ie*Math.PI/4*-1+Math.PI/4*1,Y),b(T(F+14,k+Ie*62,7.6),33,.8,12,W+Ie*Math.PI/4*-1+Math.PI/4,J);oe([T(F+6,k-40),T(F-22,k-14),T(F-22,k+14),T(F+6,k+40)],16,I,.3),w(g,s("#fff"),[[F+127,k],[F+64,k-64],[F+64,k+64]].map(([Ie,je])=>[T(Ie,je,.2),1.4,.3,1.4,Ne]))}{let F=Ge?ee:ge,k=o(512,Ge?300:256,(at,it,ot)=>{at.fillStyle="#f4f5f2",at.fillRect(0,0,it,ot);let vt=Ge?74:8;at.fillStyle="#2446a4",at.fillRect(8,vt,it-16,ot-vt-8),at.textAlign="center",at.font="bold 40px Arial",at.fillStyle="#f4f5f2",at.fillText("HOME",92,vt+46),at.fillText("GUEST",it-96,vt+46),at.font="bold 30px Arial",at.fillText("INN",256,vt+140);for(let[lt,wt]of[["BALL",96],["STRIKE",256],["OUT",it-96]])at.fillText(lt,wt,ot-44);at.fillStyle="#15181c",at.fillRect(48,vt+58,88,66),at.fillRect(it-140,vt+58,88,66),at.fillRect(232,vt+24,48,78)}),[J,Y,W,Ie,je]=Ge?[123,20,15,8.8,12]:[168,22,14,7,17],fe=F.by(-1,J,Y,je),tt=new Pn,Ve=s(Ge?"#6a5a48":"#3b3a3c");tt.position.copy(fe),tt.lookAt(F.P(0,30,je-3));let Je=new Ut(g,s("#83898d")),_t=new Ut(new En(W,Ie),new Qt({map:k,color:"#c9c9c9"}));Je.scale.set(W+.4,Ie+.4,.8),Je.castShadow=!0,_t.position.z=.45,tt.add(Je,_t);for(let at of[-W*.25,W*.25]){let it=new Ut(g,Ve);it.scale.set(1.1,je,.9),it.position.set(at,-je/2-1,-.7),tt.add(it)}i.add(tt)}let qe=["oak","oak","bare","bare","bare","birch","pine","pine"].map(F=>({k:F,l:[],m:new Qt({map:Fe(F),alphaTest:.32,side:Dt,color:F==="pine"?"#b9c5b2":"#cfcdca"})})),rt=(F,k,J,Y)=>[[0,0],[Y,0],[-Y,0],[0,Y],[0,-Y]].some(([W,Ie])=>ue(F,k+W,J+Ie)),Mt=(F,k,J,Y)=>{let W=Math.hypot(F,k),Ie=Math.atan2(F,k)/Jt,je=A(1,F,k),fe=A(-1,F,k),tt=_(1,F,k),Ve=_(-1,F,k);return Math.abs(Ie)<=47&&W<m+9||tt>-34&&tt<m+12&&je>-2&&je<J(tt)||Ve>-34&&Ve<m+12&&fe>-2&&fe<Y(Ve)||W<52},nt=(F,k)=>{if([De,K].some(W=>rt(W,F,k,5))||rt(se,F,k,12)||Ee.some(W=>rt(W,F,k,6))||[pt,re,C].some(W=>rt(W,F,k,4))||F>150&&F<200&&k<-24&&k>-96||F>-64&&F<200&&k<-20&&k>-104||Mt((F-k)*D,(F+k)*D,()=>30,W=>W<78?36:W<130?27:12))return!0;let J=-100-k,Y=F+12;return!!Mt((J-Y)*D,(J+Y)*D,W=>W>88&&W<176?66:40,()=>30)},Ft=T(45,-12),Ct=(F,k,J,Y,W)=>{let Ie=W??(Y?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),je=Ie>5?.48:.7;qe[Ie].l.push([T(F,k,-.5),J*je,J,J*je,a()*6])};for(let F=-500;F<560;F+=10)for(let k=-520;k<460;k+=10){let J=F+a()*9,Y=k+a()*9,W=T(J,Y),Ie=P(J,Y);if(Ie>.1&&Ie<7.5||Math.hypot(W.x-Ft.x,W.z-Ft.z)>432||nt(J,Y))continue;let je=[[34,0],[-34,0],[0,34],[0,-34]].some(([tt,Ve])=>nt(J+tt,Y+Ve));if(a()>(je?.97:.46))continue;let fe=a()<(Y<-230&&J<40&&J>-110?.75:Y<-100?.3:.24);Ct(J,Y,(fe?50:43)*(.72+a()*.5),fe)}for(let[F,k,J,Y]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])Ct(F,k,J,Y>5,Y);let St=[[0,0]];for(let F of[70,130,196])for(let k=-45;k<=45;k+=7.5)St.push(t(F,k));for(let F of[-1,1])St.push([F*62,26],[F*40,6]);let Ht=(F,k,J)=>{let Y=F.x,W=-F.z,Ie=Math.atan2(k.x-Y,-k.z-W),je=St.map(([tt,Ve])=>[Math.atan2(tt-Y,Ve-W),Math.hypot(tt-Y,Ve-W)]),fe=(tt,Ve)=>Math.abs(((tt-Ve)/Jt+540)%360-180);return J.map(([tt,Ve,Je])=>{let _t=tt.x-Y,at=-tt.z-W,it=Math.hypot(_t,at),ot=Math.atan2(_t,at);if(it<120&&fe(ot,Ie)<85||it<Ve*.9)return!0;let vt=Math.atan(Ve*.5/it)/Jt+1.5;return je.some(([lt,wt])=>it<wt&&fe(ot,lt)<vt&&F.y*(1-it/wt)<tt.y+Je*.97)})},gn=[[e(0,Ge?-106:-124,Ge?47:54),e(0,66)],[e(0,-62,31),e(0,105)]];for(let F of qe)F.l.sort((k,J)=>k[0].lengthSq()-J[0].lengthSq());for(let F of qe){let k=w(Oe,F.m,F.l);k&&(k.renderOrder=1,k.frustumCulled=!1,S.push({m:k,hide:(J=>Y=>Y?Ht(Y.E,Y.A,F.l):J??=gn.map(([W,Ie])=>Ht(W,Ie,F.l)).reduce((W,Ie)=>W.map((je,fe)=>je||Ie[fe])))(null),at:F.l.map(J=>J[0]),was:F.l.map((J,Y)=>{let W=new Yt;return k.getMatrixAt(Y,W),W})}))}{let F=o(4096,256,(J,Y,W)=>{J.clearRect(0,0,Y,W);for(let[Ie,je,fe]of[[100,.92,.5],[160,.74,.22]]){for(let tt=0;tt<Ie;tt++){let Ve=W*je*(.72+a()*.28),Je=a()*Y;J.drawImage(qe[a()<.3?6:Math.floor(a()*5)].m.map.image,Je-Ve*.36,W-Ve,Ve*.72,Ve)}J.globalCompositeOperation="source-atop",J.fillStyle=`rgba(170,162,158,${fe})`,J.fillRect(0,0,Y,W),J.globalCompositeOperation="source-over"}});F.wrapS=Ln;let k=new Ut(new Xt(465,465,86,72,1,!0),new Qt({map:F,side:Sn,transparent:!0,alphaTest:.3}));F.repeat.x=2,k.position.set(Ft.x,Ge?31:40,Ft.z),i.add(k)}{let F=o(256,128,(J,Y,W)=>{J.clearRect(0,0,Y,W);for(let Ie=0;Ie<230;Ie++){let je=Y*(.5+(a()-.5)*.5),fe=(je-Y/2)/Y*2.4+(a()-.5)*.8,tt=W*(.35+a()*.6);J.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],J.lineWidth=1+a()*1.8,J.beginPath(),J.moveTo(je,W),J.quadraticCurveTo(je+fe*tt*.3,W-tt*.6,je+fe*tt*.8,W-tt),J.stroke(),a()<.5&&(J.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],J.fillRect(je+fe*tt*.7,W-tt*.9,5,4))}}),k=[];for(let J=-330;J<420;J+=8)for(let Y=-400;Y<340;Y+=8){let W=J+a()*7,Ie=Y+a()*7,je=Math.hypot(W-(Ge?0:60),Ie-(Ge?-190:60));if(je>330||nt(W,Ie)||a()>(je<210?.85:.3))continue;let fe=4+a()*5;k.push([T(W,Ie,-.3),fe*1.9,fe,fe*1.9,a()*6])}w(Oe,new Qt({map:F,alphaTest:.4,side:Dt,color:"#c9bda9"}),k)}{let F=o(512,128,(Y,W,Ie)=>{Y.clearRect(0,0,W,Ie);for(let je=0;je<900;je++){let fe=a()*W,tt=Ie*(.25+a()*.6);Y.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],Y.lineWidth=1+a()*1.6,Y.beginPath(),Y.moveTo(fe,Ie),Y.quadraticCurveTo(fe+a()*14-7,Ie-tt*.6,fe+a()*34-17,Ie-tt),Y.stroke()}}),k=[],J=(Y,W)=>Y.slice(0,-1).forEach((Ie,je)=>{let fe=Y[je+1];k.push([Ie,fe,fe.clone().setY(fe.y+W),Ie.clone().setY(Ie.y+W)])});F.wrapS=Ln;for(let Y of[5,12,20]){let W=[];for(let Ie=-45;Ie<=9;Ie+=3)W.push(ee.P(...t(m+Y+a()*2,Ie)));J(W,5+Y*.2)}for(let Y of[13,21,30]){let W=[];for(let Ie=80;Ie<=206;Ie+=9)W.push(ee.by(-1,Ie,(Ie<130?8:0)+Y+a()*3));J(W,5+Y*.14)}for(let Y of[5,12]){let W=[];for(let Ie=26;Ie<=45;Ie+=3)W.push(ge.P(...t(m+Y,Ie)));J(W,5+Y*.2)}n(r(k,Y=>[Y*.31,0,Y*.31+.31,1]),new Qt({map:F,alphaTest:.35,side:Dt,color:"#ded3c0"}),!1,!1)}let Wn=Ge?ge:ee;for(let F of Ge?[-1,1]:[1])for(let k=78;k<(Ge?170:104);k+=7+a()*12)h.push(Wn.by(F,k,(Ge&&F>0?34:24)+a()*4));for(let F=0;F<7;F++)h.push(T(201-a()*1.5,-12+F*4+a()*2));for(let F=0;F<9;F++)h.push(T(66+F*4.4+a()*3,Ge?-66-a()*6:-46-a()*10));return be.thin=F=>{for(let k of S)k.m.count=Math.ceil(k.at.length*(.25+.75*F))},be}function n_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:f,put:u,run:p,link:d,pipe:S,yellow:m,box:g,offOf:M,alongOf:w,later:b,woods:L,paintTree:A,cross:_,flagpole:E}){let H=[21.8,230.5],I=74/99.6,ae=-66.6/99.6,oe=(P,T,U=0)=>e(H[0]+I*P-ae*T,H[1]+ae*P+I*T,U),le=(P,T)=>(P-H[0])*-ae+(T-H[1])*I,be=Math.atan2(-ae,I)*-1,Fe=(P,T)=>{let U=Math.atan2(P,T)/Jt,B=Math.hypot(P,T);return U>-46&&U<-9&&B>207+Math.max(0,U+20)*1.6&&B<330&&le(P,T)<-13},Oe=(P,T={})=>s(P,{side:Dt,...T});{let U=new En(1300,1300,170,170);U.rotateX(-Math.PI/2),U.translate(0,0,-60);let B=U.attributes.position,ee=[],ge=new zt,Ne=new zt("#5f7236"),ue=new zt("#7d7a45"),De=new zt("#97928b"),se=new zt("#6b5239");for(let Q=0;Q<B.count;Q++){let Ae=B.getX(Q),Ee=-B.getZ(Q),Ke=Math.hypot(Ae,Ee),ze=Math.atan2(Ae,Ee)/Jt,pt=Ke<212&&Math.abs(ze)<70||Math.max(Math.abs(Ae),Math.abs(Ee))<60;B.setY(Q,pt?-.8:-.25),ge.copy(Ne).lerp(ue,a()*.9),(M(1,Ae,Ee)>38&&w(1,Ae,Ee)<175&&(Ee>-60||Ae>40)||Ke>345&&ze<0&&ze>-75)&&ge.lerp(se,.55+a()*.4),Fe(Ae,Ee)&&ge.copy(De).multiplyScalar(.9+a()*.16),ee.push(ge.r,ge.g,ge.b)}U.setAttribute("color",new Vt(ee,3)),U.computeVertexNormals();let de=o(512,512,(Q,Ae)=>{Q.fillStyle="#fff",Q.fillRect(0,0,Ae,Ae);for(let Ee=0;Ee<9e3;Ee++)Q.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],Q.globalAlpha=.2+a()*.4,Q.fillRect(a()*Ae,a()*Ae,1+a()*3,1+a()*3)});de.wrapS=de.wrapT=Ln,de.repeat.set(30,30),n(U,new Kt({vertexColors:!0,map:de,roughness:1}),!1).receiveShadow=!1}n(r([[oe(-420,-11,.06),oe(520,-11,.06),oe(520,11,.06),oe(-420,11,.06)]]),Oe("#6e6e73"),!1);{let P=[];for(let T=-300;T<420;T+=26)P.push([oe(T,-.25,.12),oe(T+12,-.25,.12),oe(T+12,.25,.12),oe(T,.25,.12)]);n(r(P),Oe("#cfc27a"),!1)}{let P=[],T=[];for(let U of[-250,-150,-58,34,200])P.push([oe(U,14,16),.9,32,.9,0]),T.push([oe(U,14,29),7,.5,.5,be+Math.PI/2]);f(new Xt(.42,.55,1,7),s("#6d5a48"),P),f(g,s("#5d4c3d"),T)}{let P=[];for(let B=-45;B<=45;B+=3)P.push(e(...t(l(B)+.3,B)));p(P,4,m,.34);let T=[],U=(B,ee)=>e(...t(l(B)-.1,B),ee);for(let[B,ee]of[[-12,-4],[-2.4,14.6]])for(let ge=0,Ne=6;ge<Ne;ge++){let ue=pn(B,ee,ge/Ne),De=pn(B,ee,(ge+1)/Ne);T.push([U(ue,.25),U(De,.25),U(De,3.75),U(ue,3.75)])}n(r(T),Oe("#1d5f45",{roughness:.85}),!0),f(new Xt(1,1,1,7),S,[-4,-3.2,-2.4].map(B=>[U(B,2.3),.24,4.6,.24]))}p([e(...t(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,S,.22),p([e(...t(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,S,.22);{let P=[h(-1,14,27),e(-15,-20),e(12,-20),h(1,14,24)],T=s("#8a7862");p(P,14,S,.22),p(P,7,S,.16),b.push(n(r([[e(-15,-20,14),e(12,-20,14),e(12,-15.5,18),e(-15,-15.5,18)]],()=>[0,0,9,2]),d,!1,!1));for(let U=0;U<3;U++){let B=P[U].clone().lerp(P[U+1],.5),ee=P[U+1].clone().sub(P[U]);B.y=.5,u(B,ee.length(),1,.5,-Math.atan2(ee.z,ee.x),T)}n(r([[e(-13,-20.3,1.4),e(9.5,-20.3,1.4),e(9.5,-20.3,6.2),e(-13,-20.3,6.2)]]),Oe("#174f3a",{roughness:1}),!0)}b.push(u(e(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[P,T,U,B]of[[-1,17,39,24],[1,14,34,20]]){let ee=(Q,Ae,Ee)=>h(P,Q,Ae,Ee),ge=B+9,Ne=s("#1f3a2c"),ue=(Q,Ae,Ee,Ke,ze,pt)=>[ee(Q,Ee,ze),ee(Ae,Ke,ze),ee(Ae,Ke,pt),ee(Q,Ee,pt)],De=Math.PI/2-P*Math.PI/4;P<0?n(r([ue(T,U,ge,ge,.6,6.6),ue(T,T,B,ge,.6,6.8),ue(U,U,B+3,ge,.6,6.8)]),Oe("#1f7152",{roughness:.9}),!0):n(r([ue(T,T,B,ge,0,7),ue(U,U,B,ge,0,7)],()=>[0,0,3,2.3]),d,!1,!1),n(r([[ee(T-1.4,B-2,8.8),ee(U+1.4,B-2,8.8),ee(U+1.4,ge+1,7.3),ee(T-1.4,ge+1,7.3)]]),Oe("#33423b"),!0),n(r([ue(T-1.4,U+1.4,B-2,B-2,7.7,8.7),ue(T-1.4,U+1.4,ge+1,ge+1,6.4,7.25)]),Oe("#1a2f24"),!1),n(r([ue(T-1.4,U+1.4,B-2.05,B-2.05,8.68,8.92)]),Oe("#c9d2cf"),!1),u(ee((T+U)/2,ge-1.6,1.7),U-T-2,.25,1.4,De,s("#b9bdb8")),u(ee((T+U)/2,ge-.3,3),U-T,.5,.3,De,Ne),u(ee((T+U)/2,B,.5),U-T,1,.4,De,Ne);let se=[],de=4;for(let Q=0;Q<=de;Q++)for(let Ae of[B,ge])se.push([ee(pn(T+.3,U-.3,Q/de),Ae,Ae===B?3.8:3.4),.5,Ae===B?7.6:6.8,.5,De]);f(g,Ne,se);for(let Q=0;Q<=de;Q++)for(let Ae of[-1,1]){let Ee=pn(T+.3,U-.3,Q/de),Ke=ee(Ee,B,5.6),ze=ee(Mn(Ee+Ae*2.3,T,U),B,7.7),pt=Ke.distanceTo(ze);if(pt<2.4)continue;let K=n(new Xt(.2,.2,pt,5),Ne,!1);K.position.copy(Ke).lerp(ze,.5),K.quaternion.setFromUnitVectors(new $(0,1,0),ze.clone().sub(Ke).normalize())}if(n(r([ue(T,U-3.5,B,B,1,6.6)],()=>[0,0,6,1.9]),d,!1,!1),n(new Xt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(ee(U-2,B+3,1.5)),P<0){let Q=o(256,64,(Ke,ze,pt)=>{Ke.fillStyle="#e9ebe6",Ke.fillRect(0,0,ze,pt),Ke.fillStyle="#2a62b8",Ke.font="bold 50px Arial",Ke.textAlign="center",Ke.textBaseline="middle",[..."HOME"].forEach((K,re)=>Ke.fillText(K,ze*(.16+re*.227),pt/2+3))}),Ae=B-2.15,Ee=(T+U)/2;n(r([[ee(Ee+3,Ae,7.5),ee(Ee-3,Ae,7.5),ee(Ee-3,Ae,8.65),ee(Ee+3,Ae,8.65)]],()=>[1,0,0,1]),new Qt({map:Q,side:Dt}),!1,!1)}}let Le=(P,T,U,B,ee)=>{let ge=[],Ne=[];for(let ue=0;ue<5;ue++)ge.push([P(0,ue*2.3,1.2+ue*1.25-(B==="#f0f2f0"?.3:0)),U,B==="#f0f2f0"?.9:.28,1.5,T]),Ne.push([P(0,ue*2.3-1.1,.5+ue*1.2),U,.2,.9,T]);f(g,s(B,{roughness:.5}),ge);for(let ue of[-U/2+.2,U/2-.2])for(let De=0;De<5;De++)Ne.push([P(ue,De*2.3,(4+De*1.25)/2),.18,4+De*1.25,.18,T]);Ne.push([P(0,10.4,9.2),U,.2,.2,T],[P(0,10.4,7.6),U,.2,.2,T]),f(g,s(B==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),Ne);for(let ue=0;ue<5;ue++)for(let De=1.5-U/2;De<U/2;De+=2.4)a()<ee&&c.push(P(De,ue*2.3,1.2+ue*1.25))};for(let[P,T,U]of[[-1,66,33],[1,52,30]])Le((B,ee,ge)=>h(P,T+B,U+ee,ge),Math.PI/2-P*Math.PI/4,17,"#2b63c9",.45);{let P=16.3*Jt;Le((T,U,B)=>{let[ee,ge]=t(l(-16.3)+5+U,-16.3);return e(ee+T*Math.cos(P),ge+T*Math.sin(P),B)},P,22,"#f0f2f0",.3)}E(...t(214,-8.3),27);{let[P,T]=t(200,-2.2),U=2.2*Jt,B=s("#e6e9e4");u(e(P,T,4.4),17,8.8,11,U,s("#23402f")),u(e(P,T,9),19,.5,13,U,B),u(e(P+4,T-5.6,5.4),4.6,3,.3,U,s("#141a17")),u(e(P-4.6,T-5.6,3.6),3,6.8,.3,U,B)}{let P=[];for(let U=-40;U<-20;U+=1.9+a()*2.4){let B=1.5+a()*1.7;P.push([e(...t(l(U)+11+a()*5,U),B*.35),B*1.3,B*.85,B,a()*3])}f(new Ti(1,0),s("#96938c",{flatShading:!0}),P);let T=s("#6b5a49");for(let U of[-35.5,-27]){let B=e(...t(l(U)+23,U)),ee=-U*Jt,ge=Math.cos(ee),Ne=Math.sin(ee),ue=(De,se)=>B.clone().add(new $(De*Ne,se,De*ge));u(ue(0,2.5),6,.25,2.5,ee,T),u(ue(2.3,1.5),6,.2,.9,ee,T),u(ue(-2.3,1.5),6,.2,.9,ee,T),u(ue(0,1.2),4.4,2.3,.3,ee,T)}}{let[P,T]=t(187,-48.5);u(e(P,T,4),4.2,8,4.2,.6,s("#e9ecea")),u(e(P,T,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let Ge=(P,T,U,B,ee,ge,Ne,ue=.32)=>{let De=new Pn;De.position.copy(P),De.rotation.y=ee;let se=new Ut(g,ge);se.scale.set(T,B,U),se.position.y=B/2,se.castShadow=!0,De.add(se);let de=(pt,K,re)=>new $(pt,K,re),Q=T/2+1,Ae=U/2+1,Ee=B+T*ue,Ke=new Ut(r([[de(-Q,B,Ae),de(-Q,B,-Ae),de(0,Ee,-Ae),de(0,Ee,Ae)],[de(Q,B,-Ae),de(Q,B,Ae),de(0,Ee,Ae),de(0,Ee,-Ae)]]),Ne);Ke.castShadow=!0;let ze=new Ut(r([[de(-T/2,B,U/2),de(T/2,B,U/2),de(0,Ee-.4,U/2),de(0,Ee-.4,U/2)],[de(-T/2,B,-U/2),de(T/2,B,-U/2),de(0,Ee-.4,-U/2),de(0,Ee-.4,-U/2)]]),ge);return De.add(Ke,ze),i.add(De),De},D=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],X=new Qt({color:"#39434d"}),_e=s("#f7f7f3"),ie=[[],[]];D.forEach(([P,T,U,B,ee,ge,Ne],ue)=>{let De=Ge(oe(P,T),ee,ge,Ne,be+(ue%2?0:Math.PI/2),Oe(U),Oe(B),.3);for(let se of[-1,1])for(let de of[-1,0,1])for(let Q of["z","x"]){let Ae=de*(Q==="z"?ee:ge)*.31;for(let[Ee,Ke,ze]of[[ie[0],1,.16],[ie[1],.74,.26]]){let pt=new On;pt.scale.set(Q==="z"?3.4*Ke:ze,4.6*(Ke+.06),Q==="z"?ze:3.4*Ke),pt.position.set(Q==="z"?Ae:se*(ee/2+.05),Ne*.55,Q==="z"?se*(ge/2+.05):Ae),De.add(pt),Ee.push(pt)}}}),[_e,X].forEach((P,T)=>{i.updateMatrixWorld(!0);let U=ie[T],B=new ei(g,P,U.length);U.forEach((ee,ge)=>B.setMatrixAt(ge,ee.matrixWorld)),i.add(B)});{let P=Ge(oe(122,32),22,44,9,be+Math.PI/2,Oe("#d9d8cf"),Oe("#8a938f"),.2),T=(U,B,ee,ge,Ne,ue,De)=>{let se=new Ut(g,De);se.scale.set(U,B,ee),se.position.set(ge,Ne,ue),P.add(se)};for(let U of[-1,1])T(.3,7,11,U*11.1,3.6,-14,_e),T(.3,7.4,24,U*11.1,3.8,7,s("#2a2d30"))}{let P=(T,U,B,ee,ge)=>{let Ne=new Pn;Ne.position.copy(e(T,U)),Ne.rotation.y=ge;let ue=o(1024,256,(ze,pt,K)=>{ze.fillStyle="#cbbd9f",ze.fillRect(0,0,pt,K),ze.fillStyle="rgba(90,75,50,.12)";for(let re=0;re<K;re+=7)ze.fillRect(0,re,pt,1.5);for(let re=0;re<14;re++)for(let C=0;C<3;C++){let Re=(re+.32)*pt/14,me=(C+.24)*K/3;ze.fillStyle="#f3f0e6",ze.fillRect(Re-3,me-3,32,46),ze.fillStyle=(re*5+C*3)%7<2?"#ffdf9e":"#3a4650",ze.fillRect(Re,me,26,40)}}),De=new Kt({map:ue,roughness:.9}),se=Oe("#3f444c"),de=new Ut(g,De);de.scale.set(B,30,ee),de.position.y=15,Ne.add(de);let Q=(ze,pt,K)=>new $(ze,pt,K),Ae=B/2+2,Ee=ee/2+2,Ke=B/2-ee*.42;Ne.add(new Ut(r([[Q(-Ae,30,Ee),Q(Ae,30,Ee),Q(Ke,46,0),Q(-Ke,46,0)],[Q(Ae,30,-Ee),Q(-Ae,30,-Ee),Q(-Ke,46,0),Q(Ke,46,0)],[Q(Ae,30,Ee),Q(Ae,30,-Ee),Q(Ke,46,0),Q(Ke,46,0)],[Q(-Ae,30,-Ee),Q(-Ae,30,Ee),Q(-Ke,46,0),Q(-Ke,46,0)]]),se)),i.add(Ne)};P(-12,-185,118,56,.16),P(-205,-330,118,56,-.3)}let Be=["oak","bare","bare","bare","pine","pine"].map(P=>({k:P,l:[],m:new Qt({map:A(P),alphaTest:.32,side:Dt,color:P==="pine"?"#aebba9":"#c4c2c0"})})),O=(P,T,U,B,ee)=>{let ge=Math.atan2(P,T)/Jt,Ne=Math.hypot(P,T);if(!ee){if(Fe(P,T)||Math.abs(le(P,T))<20||Math.abs(ge)<=46&&Ne<l(Mn(ge,-45,45))+34||T>-150&&Ne<190&&Math.abs(P)<(T+126)*.6+26||P<0&&M(-1,P,T)<90&&w(-1,P,T)>-20&&w(-1,P,T)<235)return;for(let[Q,Ae]of[...D,[122,32]]){let Ee=oe(Q,Ae);if(Math.hypot(Ee.x-P,-Ee.z-T)<34)return}if(Ne<62||Math.abs(P+12)<92&&T<-128&&T>-260||Math.hypot(P+205,T+330)<90||P<-40&&T<-20&&T>-300&&a()<.85)return;let se=M(1,P,T),de=w(1,P,T);if(de>10&&de<160&&se>-5&&se<45)return}let ue=B?4+(a()<.5?0:1):Math.floor(a()*4),De=B?.5:.72;Be[ue].l.push([e(P,T,-.5),U*De,U,U*De,a()*6])};for(let[P,T,U,B]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])O(...t(P,T),U,B,!0);for(let P=140;P>-60;P-=13)for(let T of[47,66,90,118]){let U=h(1,P+a()*9,T+a()*9);O(U.x,-U.z,46+a()*24,a()<.55)}for(let P=-62;P<-13;P+=1.5)for(let T of[348,372,398])O(...t(T+a()*14,P+a()),44+a()*18,a()<.55);for(let P=0;P<480;P++){let T=a()*360-180,U=80+a()**.7*330;T<-52&&T>-118&&U<300||T>-52&&T<3&&U<335||T>=3&&T<62&&a()<.35||O(...t(U,T),36+a()*20,a()<(T>60?.4:.12))}for(let P of Be){let T=f(_,P.m,P.l);T&&(T.renderOrder=1,T.frustumCulled=!1,L.push({m:T,at:P.l.map(U=>U[0]),was:P.l.map((U,B)=>{let ee=new Yt;return T.getMatrixAt(B,ee),ee})}))}{let P=o(4096,256,(U,B,ee)=>{U.clearRect(0,0,B,ee);for(let[ge,Ne,ue]of[[110,.9,.5],[170,.72,.22]]){for(let De=0;De<ge;De++){let se=ee*Ne*(.72+a()*.28),de=a()*B;U.drawImage(Be[a()<.28?4:Math.floor(a()*4)].m.map.image,de-se*.36,ee-se,se*.72,se)}U.globalCompositeOperation="source-atop",U.fillStyle=`rgba(166,162,164,${ue})`,U.fillRect(0,0,B,ee),U.globalCompositeOperation="source-over"}});P.wrapS=Ln;let T=new Ut(new Xt(455,455,72,72,1,!0),new Qt({map:P,side:Sn,transparent:!0,alphaTest:.3}));P.repeat.x=2,T.position.y=33,i.add(T)}for(let P=84;P<170;P+=6+a()*11)c.push(h(-1,P,(P>98?38:31)+a()*4));for(let P=66;P<108;P+=7+a()*9)c.push(h(1,P,28+a()*4));for(let[P,T]of[[-25,197],[-31,195],[-5.5,193]])c.push(e(...t(T,P)))}function i_(i,e){let t=new zl({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=Vn,t.toneMapping=yo,t.toneMappingExposure=1.12,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1;let n=new qr,s=new Kn(40,1.78,.5,2600),r=Of(e.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:e.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},e.colors),a=!!e.own,l=e.own===2,c=e.own===3,h=e.own===4,f=l||h?46:c?40:a?50:e.base*.67;n.fog=a?new ur("#c9b9a8",260,1300):new ur("#6a5577",300,1500);let u=e.wall,p=x=>{let V=Mn(x,-45,45),N=0;for(;N<u.length-2&&V>u[N+1].d;)N++;let j=u[N],Z=u[N+1],[ce,Se]=an(j.r,j.d),[ve,$e]=an(Z.r,Z.d),[ft,kt]=an(1,V);return(ce*($e-Se)-Se*(ve-ce))/(ft*($e-Se)-kt*(ve-ce))},d=(x,V,N,j=!0)=>{let Z=new Ut(x,V);return Z.castShadow=!!N,Z.receiveShadow=j,n.add(Z),Z},S=(x,V={})=>new Kt({color:x,roughness:.85,...V}),m=(x,V)=>{let N=[],j=[];x.forEach((ce,Se)=>{let ve=V?V(Se):[0,0,1,1],$e=[[ve[0],ve[1]],[ve[2],ve[1]],[ve[2],ve[3]],[ve[0],ve[3]]];for(let ft of[0,1,2,0,2,3])N.push(ce[ft].x,ce[ft].y,ce[ft].z),j.push(...$e[ft])});let Z=new dn;return Z.setAttribute("position",new Vt(N,3)),Z.setAttribute("uv",new Vt(j,2)),Z.computeVertexNormals(),Z},g={value:1};if(n.add(new Ut(new xn(1900,32,20),new _i({uniforms:{dusk:g},side:Sn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(a?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!a){let x=[];for(let N=0;N<420;N++){let j=r()*6.283,Z=.32+r()*1.1;x.push(Math.cos(j)*Math.cos(Z)*1700,Math.sin(Z)*1700,Math.sin(j)*Math.cos(Z)*1700)}let V=new dn;V.setAttribute("position",new Vt(x,3)),n.add(new Rs(V,new ls({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!a){let x=Math.round(130*(e.city??1)),V=Math.round(x*1.6),N=ni(256,512,(ce,Se,ve)=>{ce.fillStyle="#000",ce.fillRect(0,0,Se,ve);for(let $e=6;$e<ve;$e+=9)for(let ft=4;ft<Se;ft+=11)r()<.27&&(ce.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],ce.globalAlpha=.15+r()**2*.85,ce.fillRect(ft,$e,5,4))}),j=new ei(new ln(1,1,1),new Kt({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:N,emissiveIntensity:.7}),Math.max(1,V)),Z=new Yt;for(let ce=0;ce<V;ce++){let Se=ce<x?-85+r()*170:95+r()*170,ve=620+r()*420,$e=22+r()**2.4*(e.city==null?105:40+100*e.city),[ft,kt]=an(ve,Se);Z.compose(Nt(ft,kt,$e/2-4),new Hn().setFromAxisAngle(new $(0,1,0),r()*.5),new $(28+r()*42,$e,28+r()*42)),j.setMatrixAt(ce,Z)}V&&n.add(j)}n.add(a?new vr("#bcd2ff","#6b5a3c",1.05):new vr("#8fa8ee","#2b3a22",.62));let M=new Ls(a?"#ffe2b4":"#fff4dc",a?3:2.7);M.position.copy(a?Nt(-190,-40,190):Nt(70,-70,260)),M.target.position.copy(Nt(0,105)),M.castShadow=!0,M.shadow.mapSize.set(2048,2048),M.shadow.bias=-4e-4,M.shadow.normalBias=.35,Object.assign(M.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(M,M.target);let w=new Ls("#dfeaff",.9);w.position.copy(Nt(-150,40,120)),n.add(w);let b=new Ls("#cfe0ff",.8);b.position.copy(Nt(30,330,120)),n.add(b);let L=(x,V)=>{let[N,j]=an((x<0?u[0]:u.at(-1)).r*V,45*x),Z=1-Math.min(1,V*V);return{x:N,y:j,nx:x*Math.SQRT1_2,ny:-Math.SQRT1_2,u:Z,o:9+17*Z,b:x>0?135:225}},A=[];{let x=(V,N)=>({...L(V,1.02),nx:Math.sin(N*Jt),ny:Math.cos(N*Jt),b:N,corner:!0});for(let V of[54,70,86,102,118])A.push(x(1,V));for(let V=1.02;V>.03;V-=.11)A.push(L(1,V));for(let V=135;V<=225;V+=7.5)A.push({x:0,y:0,nx:Math.sin(V*Jt),ny:Math.cos(V*Jt),u:1,o:26,b:V});for(let V=.03;V<1.03;V+=.11)A.push(L(-1,V));for(let V of[242,258,274,290,306])A.push(x(-1,V))}let _=-150,E=-50,H=300,I=e.base,ae=ni(2048,2048,(x,V)=>{let N=V/H,j=(He,ct)=>[(He-_)*N,V-(ct-E)*N],Z=(He,ct)=>{x.beginPath(),He.forEach((Ye,It)=>x[It?"lineTo":"moveTo"](...j(...Ye))),x.closePath(),ct&&(x.fillStyle=ct,x.fill())},ce=(He,ct,Ye,It)=>{x.beginPath(),x.arc(...j(He,ct),Ye*N,0,6.2832),x.fillStyle=It,x.fill()},Se=h?"#a3988a":l?"#77777b":c?"#6d6e69":a?"#96765f":"#8f5d3a",ve=He=>{let ct=[];for(let Ye=-45;Ye<=45;Ye+=.5)ct.push(an(p(Ye)-He,Ye));return ct};x.fillStyle=l?"#62743a":a?"#6f573b":"#23401f",x.fillRect(0,0,V,V),a&&!l&&x.clearRect(0,0,V,V);let $e=He=>A.filter(ct=>!ct.corner).map(ct=>{let Ye=Math.max(0,ct.o-He);return[ct.x+ct.nx*Ye,ct.y+ct.ny*Ye]});if(!h)if(l){Z([...Array.from({length:23},(ct,Ye)=>an(212+Math.max(0,Ye*2-34)*1.2,Ye*1.6-46)),an(330,-10),an(360,-46)],"#97928b");let He=(ct,Ye,It)=>[(ct*Ye+ct*It)*Math.SQRT1_2,(Ye-It)*Math.SQRT1_2];Z([[0,0],...ve(0)],"#5d7a33"),Z([[0,0],He(-1,0,4),He(-1,42,17),He(-1,44,24),[-22,-16],[-14,-19],[12,-19],He(1,16,20),He(1,36,20),He(1,32,14),He(1,8,9)],Se),x.strokeStyle=Se,x.lineJoin="round",x.lineWidth=4*N,x.stroke()}else if(a){let He=(Xe,bt,Bt)=>[(Xe*bt+Xe*Bt)*Math.SQRT1_2,(bt-Bt)*Math.SQRT1_2],ct=c?{[-1]:[[200,5.5],[1,25.4]],1:[[200,25],[1,28]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},Ye=c?11:14,It=-25;Z([...ve(-1),...ct[1].map(Xe=>He(1,...Xe)),[Ye,It],[-Ye,It],...ct[-1].reverse().map(Xe=>He(-1,...Xe))],"#4b6b2c"),Z(c?[He(1,48,27.2),He(1,1,27.9),[Ye,It],[-Ye,It],He(-1,1,25.2),He(-1,51,20.2),[0,60]]:[He(1,68,17.8),He(1,4,25.8),[Ye,It],[-Ye,It],He(-1,4,25.8),He(-1,75,17.8),[0,60]],Se),c&&ce(0,43,58,Se)}else Z([...ve(-1),...$e(-3)],Se),Z([[0,0],...$e(7).filter((He,ct,Ye)=>ct&&ct<Ye.length-1)],"#356b26"),Z([[0,0],...ve(8)],"#356b26");h&&Ff({poly:Z,disc:ce,F3:(He,ct,Ye)=>[(He*ct+He*Ye)*Math.SQRT1_2,(ct-Ye)*Math.SQRT1_2],arcAt:ve,g:x,pol:an,dirt:Se}),x.save(),Z([[0,0],...ve(a?0:8)]),x.clip(),a&&(x.globalAlpha=.28),x.translate(...j(0,0)),x.rotate(-Math.PI/4);for(let He=-40;He<40;He++)for(let ct of[0,1]){x.fillStyle=He&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let Ye=9.5*N;ct?x.fillRect(He*Ye,-400*N,Ye,800*N):x.fillRect(-400*N,He*Ye,800*N,Ye)}x.restore(),x.save();{let He=1.7*Math.SQRT1_2,[ct,Ye]=an(I*2.4,45);Z([[0,-1.7/Math.SQRT1_2],[-ct-He,Ye-He],[0,I*3.6],[ct+He,Ye-He]])}x.clip(),h||(l?ce(0,46,50,Se):c?ce(0,43,58,Se):a?ce(0,50,59,Se):ce(0,I*.67,I*1.055,Se)),x.restore();let ft=4.4;if(!h){c||Z([[0,ft*1.5],an(I-ft*.6,41.6),[0,I*1.414-ft*1.1],an(I-ft*.6,-41.6)],l?"#4f7d2e":a?"#4f702f":"#3a7229"),ce(0,0,l||c?12:a?10:8.2,Se),x.strokeStyle=Se,x.lineWidth=3.4*N;for(let He of[-1,1])x.beginPath(),x.moveTo(...j(0,0)),x.lineTo(...j(...an(I,45*He))),x.stroke(),ce(He*14,-10,1.8,Se);l&&Z([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),c?(x.strokeStyle="rgba(240,238,230,.55)",x.lineWidth=.3*N,x.beginPath(),x.arc(...j(0,f),8*N,0,6.2832),x.stroke()):ce(0,f,a?5.6:4.4,l?"#8e8e93":a?"#9d7d66":"#96633f")}if(h){let He=[4.3,.33,3.3,6.4,.71],ct=Math.max(2.6,.34*N);x.strokeStyle="#f4f1e8",x.lineWidth=ct;for(let Ye of[-1,1])x.beginPath(),x.moveTo(...j(Ye*He[0],He[0])),x.lineTo(...j(...an(p(45*Ye),45*Ye))),x.stroke(),x.strokeRect(...j(Ye>0?.71+He[1]:-.71-He[1]-He[2],He[4]+He[3]/2),He[2]*N,He[3]*N)}else{x.lineWidth=Math.max(2.4,.28*N),x.strokeStyle="#f4f1e8";for(let He of[-1,1])x.beginPath(),x.moveTo(...j(He*1.6,1.6)),x.lineTo(...j(...an(p(45*He),45*He))),x.stroke(),x.lineWidth=1.7,x.strokeRect(...j(He>0?.7:-2.7,1.6),2*N,3.1*N),x.lineWidth=Math.max(2.4,.28*N)}let kt=x.getImageData(0,0,V,V),Rt=kt.data,mt=5;for(let He=0;He<Rt.length;He+=4){mt=mt*16807%2147483647;let ct=mt%100/100-.5,Ye=Rt[He]>Rt[He+1]?17:26;Rt[He]+=ct*Ye,Rt[He+1]+=ct*Ye,Rt[He+2]+=ct*Ye*.7}x.putImageData(kt,0,0);for(let He=0;He<260;He++){let[ct,Ye]=[_+r()*H,E+r()*H],It=(4+r()*16)*N,[Xe,bt]=j(ct,Ye),Bt=x.createRadialGradient(Xe,bt,0,Xe,bt,It);Bt.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Bt.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=Bt,x.fillRect(Xe-It,bt-It,2*It,2*It)}}),oe=ni(256,256,(x,V)=>{let N=x.createImageData(V,V);for(let j=0;j<N.data.length;j+=4){let Z=90+r()*165;N.data[j]=N.data[j+1]=N.data[j+2]=Z,N.data[j+3]=255}x.putImageData(N,0,0)});oe.wrapS=oe.wrapT=Ln,oe.repeat.set(70,70),oe.colorSpace=Ci;{let x=new En(H,H);x.rotateX(-Math.PI/2);let V=d(x,new Kt({map:ae,bumpMap:oe,bumpScale:1.1,roughness:.96}));V.position.copy(Nt(_+H/2,E+H/2)),a&&(V.material.transparent=!0,V.material.alphaTest=.5);let N=new Qi(1500,40);N.rotateX(-Math.PI/2),d(N,S(l?"#4b6a2c":a?"#6d5238":"#161d29",{roughness:1})).position.y=c?-23:l?-1.4:a?-12:-.6}{let x=d(new xn(4.4,28,10,0,7,0,1.2),S(h?"#b0a596":l?"#8e8e93":a?"#9d7d66":"#96633f",{bumpMap:oe,bumpScale:1}),!1);x.scale.set(1,.09,1),x.position.copy(Nt(0,f,c?-1:-.1)),d(new ln(1,.12,.3),S("#fff"),!1).position.copy(Nt(0,f,c?.07:.42));for(let[N,j]of[an(I,45),[0,I*1.414],an(I,-45)]){let Z=d(new ln(.9,.22,.9),S("#fff",{roughness:.5}),!0);Z.position.copy(Nt(N,j,.12)),Z.rotation.y=Math.PI/4}d(new Xt(.62,.62,.06,5),S("#fff"),!1).position.copy(Nt(0,.2,.06))}let le=ni(2048,512,(x,V,N)=>{x.fillStyle=o.wall,x.fillRect(0,0,V,N);for(let ve=0;ve<26;ve++)for(let $e=0;$e<4;$e++)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,x.fillRect(ve*V/26,$e*N/4,V/26,N/4),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=2,x.strokeRect(ve*V/26,$e*N/4,V/26,N/4);for(let ve=0;ve<500;ve++){let $e=r()*V,ft=N*.35+r()*N*.6;x.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,x.beginPath(),x.arc($e,ft,1.5+r()*3,0,6.2832),x.fill()}let j=V*.26,Z=V*.48,ce=N*.56,Se=N*.38;x.fillStyle="#123524",x.fillRect(j,ce,Z,Se),x.strokeStyle="#d9e3da",x.lineWidth=3,x.strokeRect(j,ce,Z,Se),x.font="bold 40px Arial",x.textAlign="center",x.textBaseline="middle";for(let ve=0;ve<3;ve++){x.fillStyle="#e8eee6",x.textAlign="left",x.fillText(["INNING","GUEST","HOME"][ve],j+24,ce+Se*(ve+.5)/3+2),x.textAlign="center";for(let $e=0;$e<12;$e++){let ft=j+254+$e*58+($e>8?22:0),kt=ce+Se*(ve+.5)/3;x.fillStyle="#0b2417",x.fillRect(ft-25,kt-25,50,50),x.fillStyle=ve?"#f4f6f0":"#f7c948",x.fillText(ve?$e<6?String([0,1,0,2,0,0,0,3,0,0,1,0][$e+ve*6-6]):$e>8?String([[3,7,0],[4,8,1]][ve-1][$e-9]):"":$e<9?String($e+1):"RHE"[$e-9],ft,kt+2)}}x.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([ve,$e,ft,kt],Rt)=>{let mt=ce+Se*(Rt+.5)/3;x.fillStyle="#e8eee6",x.textAlign="right",x.fillText(ve,j-122,mt+2);for(let He=0;He<$e;He++)x.fillStyle=He<kt?ft:"#0b2417",x.beginPath(),x.arc(j-98+He*32,mt,11,0,6.2832),x.fill()})}),be=ni(512,128,(x,V,N)=>{x.fillStyle=o.wall,x.fillRect(0,0,V,N);for(let j=0;j<8;j++){let Z=x.createLinearGradient(j*64,0,j*64+64,0);Z.addColorStop(0,"rgba(0,0,0,.4)"),Z.addColorStop(.12,"rgba(255,255,255,.09)"),Z.addColorStop(.88,"rgba(0,0,0,.02)"),Z.addColorStop(1,"rgba(0,0,0,.4)"),x.fillStyle=Z,x.fillRect(j*64,0,64,N)}x.fillStyle=o.line,x.fillRect(0,0,V,9)});be.wrapS=Ln;let Fe=e.boston?ni(2048,256,(x,V,N)=>{x.fillStyle=o.wall,x.fillRect(0,0,V,N);for(let Z=0;Z<9;Z++)x.fillStyle=`rgba(${Z&1?"0,0,0":"255,255,255"},.03)`,x.fillRect(Z*V/9,0,V/9,N),x.fillStyle="rgba(0,0,0,.28)",x.fillRect(Z*V/9,0,2,N);x.fillStyle="rgba(255,255,255,.10)",x.fillRect(0,0,V,10),x.fillStyle="rgba(0,0,0,.18)",x.fillRect(0,10,V,4),x.fillRect(0,N-14,V,14);let j=(Z,ce,Se,ve,$e)=>{x.fillStyle="#16382b",x.fillRect(Z-6,ce-6,Se+12,ve+12),x.fillStyle=$e,x.fillRect(Z,ce,Se,ve)};j(V*.47,N*.3,190,N*.7,"#24483a"),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=3;for(let Z=1;Z<6;Z++)x.beginPath(),x.moveTo(V*.47,N*(.3+Z*.7/6)),x.lineTo(V*.47+190,N*(.3+Z*.7/6)),x.stroke();j(V*.78,N*.24,150,N*.76,"#2b5a48"),x.fillStyle="rgba(0,0,0,.4)",x.fillRect(V*.78+74,N*.24,3,N*.76),x.fillStyle="#f2efe2",x.font="bold 74px Arial",x.textAlign="center",x.textBaseline="middle",x.fillText(String(Math.round(u[1].r*(e.size||1))),V*.045,N*.62),x.fillText(String(Math.round(u[2].r*(e.size||1))),V*.945,N*.62);for(let Z=0;Z<260;Z++)x.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,x.beginPath(),x.arc(r()*V,N*(.35+r()*.6),1.5+r()*2.5,0,6.2832),x.fill()}):null,Oe=(x,V,N,j,Z=8)=>{x.fillStyle=j,x.fillRect(0,0,V,N);for(let ce=0,Se=0;ce<N;ce+=Z,Se++)for(let ve=Se%2?-Z*1.3:0;ve<V;ve+=Z*2.6)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,x.fillRect(ve+1,ce+1,Z*2.6-2,Z-2),x.fillStyle="rgba(30,20,15,.35)",x.fillRect(ve,ce,Z*2.6,1),x.fillRect(ve,ce,1,Z)},Le=e.tex?ni(512,256,(x,V,N)=>{if(Oe(x,V,N,"#8a4b38",14),e.tex==="ivy")for(let j=0;j<5200;j++){let Z=r()*V,ce=r()**1.25*N;x.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],x.globalAlpha=.85,x.beginPath(),x.ellipse(Z,ce,3+r()*6,2+r()*4,r()*3,0,7),x.fill()}x.globalAlpha=1}):null;Le&&(Le.wrapS=Ln);let Ge=x=>Le&&(e.tex==="ivy"||u[x].d>=17);if(a||u.slice(0,-1).forEach((x,V)=>{let N=u[V+1],[j,Z]=an(x.r,x.d),[ce,Se]=an(N.r,N.d),[ve,$e]=an(x.r+1.1,x.d),[ft,kt]=an(N.r+1.1,N.d),Rt=Math.hypot(ce-j,Se-Z),mt=V===e.tall,He=e.boston&&(V===1||V===2)?V:0;if(d(m([[Nt(j,Z,0),Nt(ce,Se,0),Nt(ce,Se,N.h0),Nt(j,Z,x.h1)]],()=>He===2?[.12,0,.42,1]:[0,0,mt||He?1:Rt/24,1]),new Kt({map:mt?le:He?Fe:Ge(V)?Le:be,roughness:Ge(V)?.95:.72}),!0),d(m([[Nt(j,Z,x.h1),Nt(ce,Se,N.h0),Nt(ft,kt,N.h0),Nt(ve,$e,x.h1)]]),S(mt?"#a33428":He?"#5d9a80":o.line,{roughness:.6}),!1),He){let ct=(Ye,It)=>{let[Xe,bt]=an(Ye.r+1.1,Ye.d);return Nt(Xe,bt,It)};d(m([[ct(x,x.h1),ct(N,N.h0),ct(N,N.h0+1),ct(x,x.h1+1)]]),S("#3f8067",{side:Dt}),!1)}}),!h)for(let[x,V]of[[u[0],-1],[u.at(-1),1]]){let[N,j]=an(x.r,x.d),Z=a?16:Math.max(24,x.h1+12);d(new Xt(.28,.28,Z,10),S("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(Nt(N,j,Z/2)),d(new En(1.4,Z-9),new Kt({color:"#ffcf33",transparent:!0,opacity:.45,side:Dt}),!1).position.copy(Nt(N-V*.9,j,Z/2+4))}let D=[],X=[],_e=[],ie=D,Be=[],O=[],P=0;function T(x,V,N=.86,j=ie){for(let Z=0;Z<x.length-1;Z++){let ce=x[Z],Se=x[Z+1],ve=(Rt,mt,He)=>Nt(pn(Rt[0],Rt[2],mt),pn(Rt[1],Rt[3],mt),He),$e=(Rt,mt)=>pn(Rt[4],Rt[5],mt/V);_e.push([ve(ce,0,ce[6]||0),ve(Se,0,Se[6]||0),ve(Se,0,Se[4]),ve(ce,0,ce[4])]);for(let Rt=0;Rt<V;Rt++){let mt=Rt/V,He=(Rt+1)/V,ct=$e(ce,Rt),Ye=$e(Se,Rt),It=$e(ce,Rt+1),Xe=$e(Se,Rt+1);j.push([ve(ce,mt,ct),ve(Se,mt,Ye),ve(Se,He,Ye),ve(ce,He,ct)],[ve(ce,He,ct),ve(Se,He,Ye),ve(Se,He,Xe+P),ve(ce,He,It+P)]);let bt=ve(ce,mt+.45/V,ct),Bt=ve(Se,mt+.45/V,Ye),hn=Math.floor(bt.distanceTo(Bt)/.98);for(let kn=0;kn<hn;kn++){let Tn=(kn+.5)/hn;r()<N&&(kn+Z*7)%21>1&&X.push(bt.clone().lerp(Bt,Tn))}}for(let[Rt,mt]of[[ce,!Z],[Se,Z===x.length-2]])if(mt){let He=Rt[4]>25?Rt[4]-3:0;_e.push([ve(Rt,0,He),ve(Rt,1,He),ve(Rt,1,Rt[5]+1.5),ve(Rt,0,Rt[4]+1.5)])}let ft=Nt(Se[2],Se[3],Se[5]),kt=Nt(ce[2],ce[3],ce[5]);ce[7]!==0&&_e.push([Nt(ce[2],ce[3],0),kt,ft,Nt(Se[2],Se[3],0)])}}let U=[],B=(x,V)=>(V||[]).some(([N,j])=>x>N&&x<j);if(u.slice(0,-1).forEach((x,V)=>{let N=u[V+1],j=e.seats[V];if(!j)return;if(B((x.d+N.d)/2,e.berm)){let Se=Math.max(x.h1,N.h0)-.6,ve=(ft,kt,Rt)=>{let[mt,He]=an(ft.r+kt,ft.d);return Nt(mt,He,Rt)};U.push([ve(x,1,Se),ve(N,1,Se),ve(N,42,Se+13),ve(x,42,Se+13)],[ve(x,42,Se+13),ve(N,42,Se+13),ve(N,70,-1),ve(x,70,-1)]);let $e=Math.round(ve(x,20,0).distanceTo(ve(N,20,0))*1.1);for(let ft=0;ft<$e;ft++){let kt=r(),Rt=4+r()*34,mt=ve(x,Rt,0).lerp(ve(N,Rt,0),kt);mt.y=Se-.5+Rt/42*13,X.push(mt)}return}let Z=Math.max(1,Math.round((N.d-x.d)/9)),ce=[];for(let Se=0;Se<=Z;Se++){let ve=Se/Z,[$e,ft]=an(x.r,x.d),[kt,Rt]=an(N.r,N.d),mt=pn($e,kt,ve),He=pn(ft,Rt,ve),ct=Math.hypot(mt,He);ce.push([mt*(1+j[0]/ct),He*(1+j[0]/ct),mt*(1+j[1]/ct),He*(1+j[1]/ct),j[2],j[3]])}T(ce,Math.max(3,Math.round((j[1]-j[0])/3)))}),P=.65,!a){let x=!!e.boston,V=(Xe,bt)=>A.map(Bt=>[Bt.x+Bt.nx*Xe(Bt),Bt.y+Bt.ny*Xe(Bt),Bt.x+Bt.nx*(Xe(Bt)+bt),Bt.y+Bt.ny*(Xe(Bt)+bt)]),N=A.filter(Xe=>!Xe.corner),j=(Xe,bt,Bt)=>Nt(Xe.x+Xe.nx*bt,Xe.y+Xe.ny*bt,Bt),Z=(Xe,bt,Bt,hn,kn)=>Xe.slice(0,-1).map((Tn,ks)=>{let Hi=Xe[ks+1];return[j(Tn,Tn.o+bt(Tn),Bt),j(Hi,Hi.o+bt(Hi),Bt),j(Hi,Hi.o+hn(Hi),kn),j(Tn,Tn.o+hn(Tn),kn)]}),ce=Xe=>36+10*Xe.u,Se=Xe=>()=>Xe,ve=(Xe,bt)=>V(Bt=>Bt.o+44*Xe,44*(bt-Xe)).map(Bt=>[...Bt,pn(2.4,23,Xe),pn(2.4,23,bt),Xe?pn(2.4,23,Xe)-.4:0]);x?(T(ve(0,11/15),11,.88,Be),T(ve(11/15,1),4,.86,O)):T(ve(0,1),15,.86),T(N.map(Xe=>{let bt=Xe.o+ce(Xe);return[Xe.x+Xe.nx*bt,Xe.y+Xe.ny*bt,Xe.x+Xe.nx*(bt+30),Xe.y+Xe.ny*(bt+30),31,48,26]}),9,.74,x?Be:ie);let $e=S(x?"#1c4a36":o.roof,{side:Dt,roughness:.7}),ft=ni(1024,64,(Xe,bt,Bt)=>{Xe.fillStyle=x?"#16392b":"#1b2636",Xe.fillRect(0,0,bt,Bt);for(let hn=0;hn<16;hn++){let kn=Xe.createLinearGradient(0,0,0,Bt),Tn=r()<.8;if(kn.addColorStop(0,Tn?"#e9b566":"#33475a"),kn.addColorStop(1,Tn?"#6d4a26":"#1b2836"),Xe.fillStyle=kn,Xe.globalAlpha=.6+r()*.4,Xe.fillRect(hn*64+4,8,56,Bt-16),Tn){Xe.fillStyle="#1a1410",Xe.globalAlpha=.7;for(let ks=0;ks<3;ks++)if(r()<.6){let Hi=hn*64+12+r()*40;Xe.beginPath(),Xe.arc(Hi,34,4,0,6.2832),Xe.fill(),Xe.fillRect(Hi-6,38,12,22)}}}Xe.globalAlpha=1});ft.wrapS=Ln;let kt=new Kt({map:ft,side:Dt,roughness:.3,emissive:"#fff",emissiveMap:ft,emissiveIntensity:.45}),Rt=Xe=>ce(Xe)-.25;d(m(Z(N,Rt,25.6,Rt,32.4)),$e,!1),d(m(Z(N,Xe=>ce(Xe)-.4,26.7,Xe=>ce(Xe)-.4,30),Xe=>[Xe/4,0,(Xe+1)/4,1]),kt,!1),d(m(Z(A,Se(44.1),22,Se(44.1),26)),$e,!1);let mt=Xe=>ce(Xe)+9,He=Xe=>ce(Xe)+33;d(m(Z(N,mt,62,He,59)),$e,!1),d(m(Z(N,mt,62,mt,64.4)),$e,!1),d(m(Z(N,mt,64.4,He,60.5)),$e,!1),d(m(Z(N,Xe=>ce(Xe)+30.4,47,Xe=>ce(Xe)+30.4,54)),$e,!1);let ct=[];N.forEach((Xe,bt)=>{if(!(bt%2))for(let[Bt,hn,kn]of[[ce(Xe)+24,44,60.4],[40,0,27]])ct.push([j(Xe,Xe.o+Bt,(hn+kn)/2),.9,kn-hn,.9])});{let Xe=new ei(new ln(1,1,1),$e,ct.length),bt=new Yt;ct.forEach(([Bt,hn,kn,Tn],ks)=>Xe.setMatrixAt(ks,bt.compose(Bt,new Hn,new $(hn,kn,Tn)))),n.add(Xe)}let Ye=N.filter(Xe=>Xe.b>146&&Xe.b<214),It=Xe=>ce(Xe)+13;d(m(Z(Ye,It,41.5,It,45)),$e,!1),d(m(Z(Ye,It,45,Xe=>It(Xe)-1.6,54),Xe=>[Xe/8,0,(Xe+1)/8,1]),kt,!1),d(m(Z(Ye,Xe=>It(Xe)-1.7,54,Xe=>It(Xe)-1.7,62.2)),$e,!1);for(let Xe of[Ye[0],Ye.at(-1)])d(m([[j(Xe,Xe.o+It(Xe),41),j(Xe,Xe.o+It(Xe)+18,41),j(Xe,Xe.o+It(Xe)+18,62),j(Xe,Xe.o+It(Xe)-1.6,62)]]),$e,!1);for(let Xe of[-1,1]){let bt=(Xe<0?u[0]:u.at(-1)).r,Bt=[.2,.27,.34,.41].map(hn=>L(Xe,hn));d(m(Z(Bt,Se(-3),0,Se(-3),3.1)),S("#0a0f14",{side:Dt}),!1),d(m([...Z(Bt,Se(-3.4),3.1,Se(2),3.9),...Z(Bt,Se(-3.4),2.5,Se(-3.4),3.15)]),S(x?"#1f5a40":o.wall,{side:Dt,roughness:.6}),!0);for(let hn of[Bt[0],Bt[3]])d(m([[j(hn,hn.o-3.2,0),j(hn,hn.o+1,0),j(hn,hn.o+1,3.6),j(hn,hn.o-3.2,3.1)]]),$e,!1)}}U.length&&d(m(U),S("#33601f",{side:Dt,bumpMap:oe,bumpScale:.6}),!1);for(let[x,V]of[[Be,"#8e2430"],[O,"#23406b"]])x.length&&d(m(x),S(V,{side:Dt,roughness:.8}),!0);D.length&&d(m(D),S(o.seat,{side:Dt,roughness:.8}),!0),_e.length&&d(m(_e),S(e.boston?"#1f5a42":"#2b3a47",{side:Dt}),!0);let ee=new ci(new $(0,1,0),1e5),ge=a?t_({S:n,V:Nt,pol:an,add:d,std:S,sheet:m,paper:ni,rnd:r,spec:e,fence:p,people:X}):null,Ne={value:0},ue={value:0},De=x=>(x.onBeforeCompile=V=>{V.uniforms.hype=Ne,V.uniforms.clock=ue,V.vertexShader=`uniform float hype;uniform float clock;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},x);for(let x=X.length-1;x>0;x--){let V=Math.floor(r()*(x+1));[X[x],X[V]]=[X[V],X[x]]}let se=X.length,de=new ho([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(x=>new dt(...x)),7),Q=new xn(.24,7,5),Ae=new Yt,Ee=new zt,Ke=e.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],ze=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],pt=De(S("#fff")),K=De(S("#fff",{roughness:.7})),re=x=>{let V=new ei(de,pt,x.length),N=new ei(Q,K,x.length);return x.forEach((j,Z)=>{let ce=.88+r()*.26,Se=a?1.5:1,ve=a?2.5:1,$e=j.x+(r()-.5)*.3;Ae.makeScale(ce*Se,ce*ve,ce*Se).setPosition($e,j.y+(a?1.5:.85)*ce,j.z),V.setMatrixAt(Z,Ae),V.setColorAt(Z,Ee.set(Ke[Math.floor(r()*Ke.length)]).multiplyScalar(.75+r()*.4)),Ae.makeScale(ce*Se,ce*Se,ce*Se).setPosition($e,j.y+(a?3.15:1.62)*ce,j.z),N.setMatrixAt(Z,Ae),N.setColorAt(Z,Ee.set(ze[Math.floor(r()*5)]))}),V.receiveShadow=N.receiveShadow=!0,V.frustumCulled=N.frustumCulled=!1,n.add(V,N),{n:x.length,m:[V,N]}},C=[re(X.filter(x=>x.z<=60)),re(X.filter(x=>x.z>60))],Re=ni(128,128,(x,V)=>{let N=x.createRadialGradient(64,64,0,64,64,64);N.addColorStop(0,"rgba(255,250,230,1)"),N.addColorStop(.18,"rgba(255,244,214,.5)"),N.addColorStop(.5,"rgba(255,236,200,.12)"),N.addColorStop(1,"rgba(255,230,190,0)"),x.fillStyle=N,x.fillRect(0,0,V,V)}),me=[],Ue=[],ne=S("#3b4756",{metalness:.5,roughness:.5});for(let[x,V,N]of a?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!e.boston){let Se=Math.atan2(x,V)/Jt;Math.abs(Se)<45&&([x,V]=an(p(Se)+56,Se))}for(let Se of[-2.4,2.4]){let ve=d(new Xt(.6,1,N,8),ne,!1);ve.position.copy(Nt(x+Se,V,N/2)),me.push([ve,x,V])}let j=new Pn;me.push([j,x,V]),j.position.copy(Nt(x,V,N)),j.lookAt(Nt(0,70,0));let Z=new Ut(new ln(17,9.6,1),ne);j.add(Z);for(let Se=0;Se<4;Se++)for(let ve=0;ve<7;ve++){let $e=new On;$e.position.set(-7.2+ve*2.4,-3.4+Se*2.27,.7),j.add($e),Ue.push($e)}n.add(j),j.updateMatrixWorld(!0);let ce=new Es(new os({map:Re,blending:wi,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));ce.scale.set(64,50,1),ce.position.copy(Nt(x*.985,V*.985,N)),n.add(ce),me.push([ce,x,V])}{let x=new ei(new xn(.82,10,8),new Qt({color:new zt(6,5.6,4.8),fog:!1}),Math.max(1,Ue.length));x.visible=Ue.length>0,Ue.forEach((V,N)=>x.setMatrixAt(N,V.matrixWorld)),n.add(x),me.bulbs=x}let pe=n.children.length;e.props&&Q1({S:n,V:Nt,pol:an,add:d,std:S,sheet:m,paper:ni,rnd:r,W:u,spec:e,fence:p,within:B,bricks:Oe,steel:ne,glow:Re,clock:ue,mix:pn}),n.children.slice(pe).forEach(x=>x.traverse(V=>{if(!V.material||V===M)return;let N=V.isInstancedMesh?(V.computeBoundingBox(),V.boundingBox):V.geometry?.boundingBox||(V.geometry?.computeBoundingBox?.(),V.geometry?.boundingBox);N&&N.max.y+V.position.y>24&&[].concat(V.material).forEach(j=>{j.clippingPlanes=[ee]})})),t.localClippingEnabled=!0;let We=a?[]:j1({S:n,V:Nt,pol:an,add:d,std:S,paper:ni,W:u,spec:e,fence:p,veil:ee}),Ze=document.createElement("canvas");Ze.width=768,Ze.height=l?548:320;let R=new _r(Ze);R.colorSpace=Vn;function v(x,V){let N=Ze.getContext("2d");if(l)return we(N);if(c||h)return Me(N);if(a)return G(N,V);N.fillStyle="#050b18",N.fillRect(0,0,768,320),N.textAlign="center",N.fillStyle="#f5a623",N.font="400 92px 'Bebas Neue',Impact,sans-serif",N.fillText(x,384,112,700),N.fillStyle="#fff",N.font="400 170px 'Bebas Neue',Impact,sans-serif",N.fillText(V,384,280,700),N.fillStyle="rgba(0,0,0,.28)";for(let j=0;j<320;j+=4)N.fillRect(0,j,768,1.4);R.needsUpdate=!0}function G(x,V){x.fillStyle="#f4f5f2",x.fillRect(0,0,768,320),x.fillStyle="#1c3fa0",x.fillRect(12,84,744,224),x.textAlign="center",x.fillStyle="#1c3fa0",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText(e.name||"HOME FIELD",384,70,720),x.fillStyle="#0a1330",x.fillRect(150,100,468,130),x.fillStyle="#ffb52e",x.font="400 132px 'Bebas Neue',Impact,sans-serif",x.fillText(V,384,214,440),x.fillStyle="#fff",x.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[N,j,Z]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])x.fillText(N,j,Z);x.fillStyle="#0a1330",x.fillRect(48,142,68,84),x.fillRect(652,142,68,84),x.fillStyle="#ff5a3a",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText("0",82,212),x.fillText("0",686,212),R.needsUpdate=!0}function Me(x){let j=(ce,Se,ve,$e)=>{x.fillStyle="#12151a",x.fillRect(ce,Se,ve,$e)},Z=(ce,Se,ve,$e)=>{x.fillStyle="#f4f6f8",x.font=`bold ${$e}px Arial,sans-serif`,x.fillText(ce,Se,ve)};x.fillStyle="#e9ecef",x.fillRect(0,0,768,320),x.fillStyle="#2446a4",x.fillRect(8,8,752,304),x.textAlign="center",x.textBaseline="alphabetic",Z("HOME",150,66,58),Z("GUEST",618,66,58),j(92,82,116,100),j(560,82,116,100),j(352,26,64,104),Z("INN",384,178,46),Z("BALL",150,244,40),Z("STRIKE",384,244,40),Z("OUT",618,244,40),j(96,260,108,32),j(346,260,76,32),j(580,260,76,32),R.needsUpdate=!0}function we(x){let N=(Z,ce,Se,ve)=>{x.fillStyle="#23282c",x.fillRect(Z,ce,Se,ve),x.fillStyle="#1a0d10",x.fillRect(Z+6,ce+6,Se-12,ve-12)},j=(Z,ce,Se,ve)=>{x.fillStyle="#f3f5f6",x.font=`bold ${ve}px Georgia,'Times New Roman',serif`,x.fillText(Z,ce,Se)};x.fillStyle="#f3f5f6",x.fillRect(0,0,768,548),x.fillStyle="#2c5bb0",x.fillRect(9,9,750,530),x.fillStyle="#f3f5f6",x.fillRect(9,262,750,9),x.fillRect(9,376,750,9),x.fillRect(272,270,7,108),x.fillRect(508,270,7,108),x.textAlign="center",x.textBaseline="alphabetic",j("HOME",134,62,58),j("INN",384,62,58),j("GUEST",634,62,58),N(24,74,220,168),N(328,74,112,168),N(524,74,220,168),j("BALL",141,318,46),j("STRIKE",393,318,46),j("OUT",634,318,46),N(42,326,198,44),N(326,326,134,44),N(566,326,136,44),N(26,428,66,60),j("HIT",154,476,46),j("ERROR",582,476,46),N(676,428,66,60),R.needsUpdate=!0}let st,Qe=[0,1];if(l){let x=new Pn,V=(ve,$e)=>[(ve+$e)*Math.SQRT1_2,(ve-$e)*Math.SQRT1_2],[N,j]=V(128,25),Z=-133*Jt,ce=st=new Ut(new En(12.4,8.85),new Qt({map:R,fog:!1})),Se=new Ut(new ln(12.7,9.1,.7),S("#26479a"));x.position.copy(Nt(N,j,11.4)),x.rotation.y=Z,ce.position.z=.4,Se.castShadow=!0,x.add(Se,ce);for(let ve of[-3.4,3.4]){let $e=new Ut(new ln(1.1,11.4,.8),S("#b9ab93"));$e.position.set(ve,-5.7,-.5),$e.castShadow=!0,x.add($e)}n.add(x),x.updateMatrixWorld(!0)}else if(a){let x=c||h,V=new Pn,[N,j]=x?[-134.4,103.2]:[-101,73],Z=x?.28:.3,ce=x?17:12;V.position.copy(Nt(N,j,ce)),V.lookAt(x?Nt(0,30,13):Nt(8,6,9));let Se=new Ut(new ln(52*Z,22.3*Z,.8),S("#83898d")),ve=st=new Ut(new En(51,21.3),new Qt({map:R,fog:!1}));ve.scale.setScalar(Z),ve.position.z=.45,Se.castShadow=!0,V.add(Se,ve),n.add(V),V.updateMatrixWorld(!0);for(let $e of[-3.8,3.8]){let ft=new Ut(new ln(1.1,ce+1,.9),S(x?"#3b3a3c":"#6a5a48"));ft.position.set($e,-ce/2-(x?4:1),-.8),ft.castShadow=!0,V.add(ft)}}else{let[x,V]=an(e.board?.[1]||262,e.board?.[0]??4),N=new Pn,j=e.board?.[2]||47;N.position.copy(Nt(x,V,j)),N.lookAt(Nt(0,0,32));let Z=new Ut(new ln(54,24,2),S("#1a2433",{metalness:.3})),ce=st=new Ut(new En(51,21.3),new Qt({map:R,toneMapped:!1,fog:!1}));ce.position.z=1.1,N.add(Z,ce),n.add(N),N.updateMatrixWorld(!0);for(let Se of[-18,18])d(new Xt(.8,.8,j-11,8),ne,!1).position.copy(Nt(x+Se,V+1,(j-11)/2-.5))}v("CAGE NIGHT","PLAY BALL");let he=[];function Te(x){let V=JSON.stringify(x)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(V!==he.key){he.forEach(N=>{n.remove(N.g),N.g.traverse(j=>{j.geometry?.dispose();for(let Z of[].concat(j.material||[]))Z.map?.dispose(),Z.dispose()})}),he=[],he.key=V;for(let N of x){let j=N.id==="ramp",Z=256,ce=Math.round(Z*N.w/(j?16:N.tall)),Se=ni(Math.min(1024,ce),Z,(mt,He,ct)=>{mt.fillStyle=j?"#b45309":"#1740a8",mt.fillRect(0,0,He,ct);let Ye=mt.createLinearGradient(0,0,0,ct);if(Ye.addColorStop(0,"rgba(255,255,255,.16)"),Ye.addColorStop(1,"rgba(0,0,0,.25)"),mt.fillStyle=Ye,mt.fillRect(0,0,He,ct),mt.strokeStyle="#fff",mt.lineWidth=14,mt.strokeRect(7,7,He-14,ct-14),j){mt.fillStyle="rgba(255,255,255,.9)";for(let Xe of[.62,.74,.86])mt.beginPath(),mt.moveTo(He*.3,ct*(Xe+.06)),mt.lineTo(He*.5,ct*(Xe-.03)),mt.lineTo(He*.7,ct*(Xe+.06)),mt.lineTo(He*.7,ct*(Xe+.02)),mt.lineTo(He*.5,ct*(Xe-.07)),mt.lineTo(He*.3,ct*(Xe+.02)),mt.fill()}let It=Math.min(ct*(j?.5:.84),He*.52);mt.fillStyle="#fff",mt.font=`400 ${It}px 'Bebas Neue',Impact,sans-serif`,mt.textAlign="center",mt.textBaseline="middle",mt.fillText(N.pts,He/2,ct*(j?.3:.5)+It*.06,He-40)}),ve=new Pn;ve.position.copy(Nt(N.x,N.y,0)),ve.rotation.y=-N.deg*Jt;let $e=new Kt({map:Se,roughness:.6,emissive:"#fff",emissiveMap:Se,emissiveIntensity:.32}),ft=S("#1a2433"),kt=new Pn;ve.add(kt);let Rt=(mt,He,ct,Ye,It,Xe=kt)=>{let bt=new Ut(mt,He);return bt.position.set(ct,Ye,It),bt.castShadow=bt.receiveShadow=!0,Xe.add(bt),bt};if(j){let mt=Math.atan2(N.tall,16),He=Rt(new ln(N.w,.4,16/Math.cos(mt)),[ft,ft,$e,ft,ft,ft],0,N.tall/2,0);He.rotation.x=mt;let ct=new hs([new dt(-8,0),new dt(8,0),new dt(8,N.tall)]),Ye=new Ut(new co(ct,{depth:N.w-.4,bevelEnabled:!1}),ft);Ye.rotation.y=Math.PI/2,Ye.position.set(-N.w/2+.2,-.15,0),Ye.castShadow=!0,kt.add(Ye)}else{kt.position.y=N.up,Rt(new ln(N.w,N.tall,.5),[ft,ft,ft,ft,$e,ft],0,N.tall/2,0);for(let mt of[-.36,.36])N.up&&Rt(new Xt(.28,.28,N.up,8),ne,mt*N.w,N.up/2,-.1,ve)}n.add(ve),he.push({id:N.id,g:ve,tip:kt,lit:$e,ramp:j,at:-1})}t.shadowMap.needsUpdate=!0}}let et=null,ut="";function z(x,V){let N=[x,V,!!document.fonts?.check?.("20px 'Bebas Neue'")].join();if(N===ut||(ut=N,et&&(n.remove(et),et.traverse(Ye=>{Ye.geometry?.dispose();for(let It of[].concat(Ye.material||[]))It.map?.dispose(),It.dispose()}),et=null),t.shadowMap.needsUpdate=!0,!x))return;let j=et=new Pn,Z=4,ce=[],Se=[],ve=[],$e=Ye=>x<p(Ye)-2,ft=(Ye,It,Xe=0)=>Nt(...an(x+Xe,Ye),It),kt=1.5;for(let Ye=-45;Ye<45-.01;Ye+=kt)!$e(Ye)||!$e(Ye+kt)||(ce.push([ft(Ye,.1),ft(Ye+kt,.1),ft(Ye+kt,Z),ft(Ye,Z)]),Se.push([ft(Ye,Z-.1,-.3),ft(Ye+kt,Z-.1,-.3),ft(Ye+kt,Z+.32,0),ft(Ye,Z+.32,0)]));for(let Ye=-45;Ye<=45;Ye+=10/x/Jt)$e(Ye)&&ve.push(ft(Ye,Z/2,.12));let Rt=ni(256,128,(Ye,It,Xe)=>{Ye.clearRect(0,0,It,Xe),Ye.fillStyle="rgba(255,106,19,.45)",Ye.fillRect(0,0,It,Xe),Ye.strokeStyle="rgba(255,122,40,.95)",Ye.lineWidth=5;for(let bt=0;bt<=It;bt+=32)Ye.beginPath(),Ye.moveTo(bt,0),Ye.lineTo(bt,Xe),Ye.stroke();for(let bt=0;bt<=Xe;bt+=32)Ye.beginPath(),Ye.moveTo(0,bt),Ye.lineTo(It,bt),Ye.stroke()});Rt.wrapS=Ln;let mt=(Ye,It,Xe)=>{let bt=new Ut(Ye,It);return bt.castShadow=!!Xe,j.add(bt),bt};if(!ce.length){n.add(j);return}mt(m(ce,Ye=>[Ye*.33,0,Ye*.33+.33,1]),new Kt({map:Rt,transparent:!0,depthWrite:!1,side:Dt,roughness:.9,emissive:"#ff6a13",emissiveIntensity:.3}),!0).renderOrder=1,mt(m(Se),new Kt({color:"#ffd21f",side:Dt,roughness:.6,emissive:"#ffd21f",emissiveIntensity:.25}));let He=new ei(new Xt(.11,.11,Z+.5,6),S("#f4f4f4"),ve.length),ct=new Yt;ve.forEach((Ye,It)=>He.setMatrixAt(It,ct.makeTranslation(Ye.x,Ye.y,Ye.z))),j.add(He);for(let Ye of[-27,0,27])if($e(Ye-3)&&$e(Ye+3)){let It=ni(256,96,(bt,Bt,hn)=>{bt.fillStyle="#12306f",bt.fillRect(0,0,Bt,hn),bt.strokeStyle="#ffd21f",bt.lineWidth=8,bt.strokeRect(4,4,Bt-8,hn-8),bt.fillStyle="#fff",bt.font="400 88px 'Bebas Neue',Impact,sans-serif",bt.textAlign="center",bt.textBaseline="middle",bt.fillText(V,Bt/2,hn/2+6)}),Xe=mt(new En(9.6,3.6),new Kt({map:It,side:Dt,roughness:.7,emissive:"#fff",emissiveMap:It,emissiveIntensity:.35}));Xe.position.copy(ft(Ye,2.1,-.35)),Xe.rotation.y=-Ye*Jt}n.add(j)}let ye=[],te=(x,V,N,j,Z)=>{let ce=x.index?x.toNonIndexed():x;ce.translate(N,j,Z),ce.deleteAttribute("uv");let Se=new zt(V),ve=ce.attributes.position.count,$e=new Float32Array(ve*3);for(let ft=0;ft<ve;ft++)$e.set([Se.r,Se.g,Se.b],ft*3);return ce.setAttribute("color",new Gn($e,3)),ce},ke=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],qe=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],rt={},Mt=()=>rt.m||=new Kt({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),nt=()=>rt.d||=new Qt({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),Ft=new Qi(1,16).rotateX(-Math.PI/2);function Ct({shirt:x,hat:V,skin:N,hair:j,long:Z,glove:ce,helmet:Se,pants:ve="#dfe4ec"}){let $e=(Xe,bt)=>te(new cs(.17,1.3,3,6).rotateZ(Xe>0?.55:-.55).rotateX(-.5),bt?N:x,Xe,3.35,.3),ft=[te(new Xt(.62,.52,1.9,10),x,0,3.35,0),te(new xn(.42,10,8),N,0,4.72,0),te(new Xt(.54,.54,.16,10),V,0,2.42,0),$e(.82),$e(-.82),te(new xn(.2,7,5),N,1.2,2.72,.66)];Se?ft.push(te(new xn(.52,12,8,0,7,0,1.75),V,0,4.78,0),te(new Xt(.44,.44,.08,10),V,0,4.86,.34)):ft.push(te(new xn(.45,10,6,0,7,0,1.5),V,0,4.8,0),te(new Xt(.42,.42,.07,10),V,0,4.86,.3)),j&&ft.push(te(new xn(.4,8,6),j,0,4.6,-.12)),Z&&ft.push(te(new cs(.17,.7,3,6),j,0,4.05,-.45)),ce?ft.push(te(new xn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):ft.push(te(new xn(.2,7,5),N,-1.2,2.72,.66));let kt=Vl([te(new cs(.24,1.6,3,7),ve,0,-1.05,0),te(new cs(.2,.5,3,6),V,0,-1.6,.02),te(new ln(.4,.26,.8),"#14181f",0,-2.2,.14)]),Rt=Vl(ft),mt=new Pn,He=new Pn,ct=new Ut(Rt,Mt()),Ye=[-.3,.3].map(Xe=>{let bt=new Ut(kt,Mt());return bt.position.set(Xe,2.35,0),bt}),It=new Ut(Ft,nt());return It.position.y=.1,It.scale.setScalar(1.1),He.add(ct,...Ye),mt.add(He,It),n.add(mt),{g:mt,up:He,l:Ye,own:[Rt,kt]}}let St=x=>{n.remove(x.g),x.own.forEach(V=>V.dispose())},Ht=1.45;function gn(x,V){let N=x.map(ce=>[ce.tall,ce.look].join()).join("/")+V;if(ye.key===N&&ye.length===x.length){ye.forEach((ce,Se)=>{ce.home=x[Se]});return}ye.forEach(St),ye=[],ye.key=N;let[j,Z]=V||["#e9edf4","#17305e"];for(let ce of x){let Se=ce.look>=0,ve=Ct({shirt:j,hat:Z,skin:Se?ke[ce.look%9]:"#c98f68",hair:Se?qe[ce.look%9]:null,long:Se&&[3,6,8].includes(ce.look),glove:!0,pants:V?"#eceff4":"#dfe4ec"}),$e=Ht*(ce.tall||58)/58,ft=ce.wide||1;ve.g.scale.set($e*ft,$e,$e*ft),ce.name==="the catcher"&&ve.g.scale.set(1.2*ft,.8*$e/Ht,1.2*ft),ve.home=ce,ye.push(ve)}}let Wn=(x,V,N,j,Z,ce,Se,ve)=>{x.g.position.copy(Nt(V,N,0));let $e=Math.atan2(Math.sin(Z-x.g.rotation.y),Math.cos(Z-x.g.rotation.y));x.g.rotation.y+=$e*.25;let ft=Math.sin(ce*15+Se);x.l[0].rotation.x=j?ft*.85:-.22,x.l[1].rotation.x=j?-ft*.85:.1,x.up.position.y=j?Math.abs(ft)*.16:0,x.up.rotation.x=j?ve:.1};function F(x,V){ye.forEach((N,j)=>{let Z=tt?.men?.[j];Z?.b&&x>Z.b.t0&&(Z={x0:Z.x1,y0:Z.y1,...Z.b});let ce=Z?Mn((x-Z.t0)/Math.max(.01,Z.t1-Z.t0),0,1):0,Se=Z?pn(Z.x0,Z.x1,ce):N.home.x,ve=Z?pn(Z.y0,Z.y1,ce):N.home.y,$e=!!Z&&ce>0&&ce<1&&Math.hypot(Z.x1-Z.x0,Z.y1-Z.y0)>2,ft=Y.visible?Y.position:null;Wn(N,Se,ve,$e,$e?Math.atan2(Z.x1-Z.x0,-(Z.y1-Z.y0)):ft?Math.atan2(ft.x-Se,ft.z+ve):Math.atan2(-Se,ve),V,j,.2)})}let k=[];function J(x,V=xe){x.forEach((N,j)=>{let Z=N.kit.join();if(k[j]?.kit!==Z){k[j]&&St(k[j]);let ce=Ct({shirt:N.kit[0],hat:N.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});ce.kit=Z,ce.g.scale.setScalar(Ht),ce.g.position.copy(Nt(N.x,N.y)),ce.g.rotation.y=Math.atan2(N.dx||0,-(N.dy||1)),k[j]=ce}k[j].g.visible=!0,Wn(k[j],N.x,N.y,N.go,N.go?Math.atan2(N.dx,-N.dy):Math.atan2(-N.x,N.y),V,j*2,.28)});for(let N=x.length;N<k.length;N++)k[N]&&(k[N].g.visible=!1)}let Y=new Ut(new xn(1,20,14),new Kt({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),W=new Es(new os({map:Re,blending:wi,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),Ie=new Ut(new Qi(1,20).rotateX(-Math.PI/2),new Qt({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),je=new Ut(new uo(1.6,2.2,36).rotateX(-Math.PI/2),new Qt({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Dt}));n.add(Y,W,Ie,je),Y.visible=W.visible=Ie.visible=je.visible=!1;let fe=!1,tt=null,Ve=[],Je=null,_t=null,at=null,it=!1,ot=3200,vt=new Float32Array(ot*3),lt=new Float32Array(ot*3),wt=new Float32Array(ot*3),jt=new Float32Array(ot).fill(-9),ht=new dn;ht.setAttribute("position",new Gn(vt,3)),ht.setAttribute("color",new Gn(lt,3));let y=new Rs(ht,new ls({size:9.5,map:Re,vertexColors:!0,transparent:!0,blending:wi,depthWrite:!1,toneMapped:!1,fog:!1}));y.frustumCulled=!1,y.visible=!1,n.add(y);let q=0,Pe=0,xe=0,Ce=0;function gt(x){let N=Math.atan2(Et.x,-Et.z)/Jt,[j,Z]=an(250+Math.random()*40,N+(Math.random()-.5)*30),ce=62+Math.random()*44,Se=Ee.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),ve=Nt(j,Z,ce);for(let $e=0;$e<190;$e++){let ft=Ce++%ot,kt=Math.random()*6.283,Rt=Math.random()*2-1,mt=(26+($e%3===0?9:0))*(.8+Math.random()*.3),He=Math.sqrt(1-Rt*Rt);vt.set([ve.x,ve.y,ve.z],ft*3),wt.set([Math.cos(kt)*He*mt,Rt*mt,Math.sin(kt)*He*mt],ft*3),lt.set([Se.r*1.5+.08,Se.g*1.5+.08,Se.b*1.5+.08],ft*3),jt[ft]=x}}let Tt=Nt(0,-62,31),yt=Nt(0,105,15),xt=Tt.clone(),Et=yt.clone(),Ot=new $,$t=new $,Pt=0,qt=0,yn=0,un=40,cn=1,Cn=null,Lt=0,Un=1,tn=0,ri=0,Fn=new $;function Ms(x){let V=1-Math.exp(-x*2.6);cn+=((tt&&ii?it?1.04:sn?1.2:1.24:!tt&&a&&!it?ye.length?1.2:1.3:!tt&&ye.length&&!it?1.16:1)-cn)*V,Cn+=(Lt-Cn)*V,s.fov=Math.min(104,un*cn),s.setViewOffset(Pt,qt,0,Cn*qt,Pt,qt),s.updateProjectionMatrix(),y.material.size=3.9/Math.tan(s.fov*Jt/2)}let ii=!1,sn=null;function rn(x){Ve.forEach(V=>{n.remove(V),V.geometry.dispose()}),Ve=[];for(let[V,N,j]of[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]]){let Z=V*x,ce=new Ut(new Ps(_t,160,Z,7),new Qt({color:j,transparent:N<1,opacity:N,depthWrite:N===1,blending:N<1?wi:gs,toneMapped:!1,fog:!1}));ce.geometry.setDrawRange(0,0),Ve.push(ce),n.add(ce)}}let Dn=4.4,oi=2.6,mn=x=>!!x&&x.call==="over"&&x.pts.length>20,In=Math.max(0,...e.seats.map(x=>x?(x[3]-29.6)*1.9:0));function di(){let x=tt.pts.filter((mt,He)=>He%8===0||He===tt.pts.length-1).map(mt=>Nt(...mt)),V=x.at(-1),N=V.x<=0?1:-1,[j,Z]=an((N<0?u[0]:u.at(-1)).r,45*N),ce=Nt(j,Z),Se=Nt(V.x/2,-V.z/2),ve=ce.clone().sub(Se).setY(0).normalize().multiplyScalar(.45).addScaledVector(ce.clone().normalize(),.55).normalize(),$e=new $,ft=un*(it?1.04:1.2)*Jt/2,kt=Math.atan(Math.tan(ft)*Pt/qt),Rt=null;for(let mt=26;mt<=170;mt+=8){$e.copy(ce).addScaledVector(ve,mt),$e.y=33+mt*.235+In;let He=[...x,...it?[]:[Nt(0,-40)]].map(Tn=>Math.atan2((Tn.x-$e.x)*ve.z-(Tn.z-$e.z)*ve.x,-(Tn.x-$e.x)*ve.x-(Tn.z-$e.z)*ve.z)),ct=x.map(Tn=>Math.atan2(Tn.y-$e.y,Math.hypot(Tn.x-$e.x,Tn.z-$e.z))),Ye=Math.min(...He),It=Math.max(...He),Xe=Math.min(...ct),bt=Math.max(...ct),Bt=(Ye+It)/2,hn=(Xe+bt)/2,kn=new $(-ve.x*Math.cos(Bt)+ve.z*Math.sin(Bt),0,-ve.z*Math.cos(Bt)-ve.x*Math.sin(Bt));if(Rt={E:$e.clone(),A:$e.clone().addScaledVector(kn,150).setY($e.y+Math.tan(hn)*150),mid:Se},(It-Ye)/2<kt*.88&&(bt-Xe)/2<ft*.74)break}return Rt}let ts=a?0:null;function Bf(){if(ts===sn)return;if(ts==="all")for(let N of vh.splice(0))N.visible=!0;ts=sn,ge&&ge(sn);for(let N of We)N.visible=!(sn&&sn.E.x<0);if(sn){let N=sn.A.clone().sub(sn.E).setY(0).normalize();ee.setFromNormalAndCoplanarPoint(N,sn.E.clone().addScaledVector(N,125))}else ee.set(new $(0,1,0),1e5);let x=me.map(([N,j,Z])=>{let ce=!!sn&&Math.hypot(j-sn.E.x,-Z-sn.E.z)<105;return N.visible=!ce,ce}),V=new Yt().makeScale(0,0,0);Ue.forEach((N,j)=>me.bulbs.setMatrixAt(j,x[me.findIndex(Z=>Z[0]===N.parent)]?V:N.matrixWorld)),me.bulbs.instanceMatrix.needsUpdate=!0}let zs={from:-19,to:-66,r:232,h:a?74:66},vh=[],Mh=x=>{let V=(zs.from+(zs.to-zs.from)*x)*Jt;return{E:Nt(Math.cos(V)*zs.r,80-Math.sin(V)*zs.r,zs.h+In*.7+x*6),A:Nt(0,88-x*14,10)}};function zf(){if(ts==="all")return;ts="all";let x=[0,.2,.4,.6,.8,1].map(Mh);ge?.all(x);for(let j of We)j.visible=!1;if(!a){let j=new gi,Z=new $,ce=new $;for(let Se of n.children){if(!Se.visible||Se.isInstancedMesh||Se.isLight||Se.isSprite||(j.setFromObject(Se),j.isEmpty()))continue;j.getCenter(Z),j.getSize(ce);let ve=Math.atan2(Z.x,-Z.z)/Jt;Math.max(ce.x,ce.z)<80&&j.max.y>24&&Math.hypot(Z.x,Z.z)>165&&Math.hypot(Z.x,Z.z)<330&&ve>-32&&ve<75&&(Se.visible=!1,vh.push(Se))}}let V=me.map(([j,Z,ce])=>{let Se=x.some(ve=>Math.hypot(Z-ve.E.x,-ce-ve.E.z)<125);return j.visible=!Se,Se}),N=new Yt().makeScale(0,0,0);Ue.forEach((j,Z)=>me.bulbs.setMatrixAt(Z,V[me.findIndex(ce=>ce[0]===j.parent)]?N:j.matrixWorld)),me.bulbs.instanceMatrix.needsUpdate=!0}let Vi={targets:Te,fence:z,men:gn,runners:J,crowd(x){for(let V of C)for(let N of V.m)N.count=Math.round(V.n*x);ge?.thin?.(x)},renderer:t,scene:n,camera:s,count:()=>({people:se,tris:t.info.render.triangles,calls:t.info.render.calls}),ballAt(){let x=Y.position.clone().project(s);return[(x.x+1)/2,(1-x.y)/2]},size(x,V,N=1,j){(x!==Pt||V!==qt||N!==yn)&&(t.setPixelRatio(N),t.setSize(x,V,!1),t.shadowMap.needsUpdate=!0),Pt=x,qt=V,yn=N,s.aspect=x/V;let Z=j||{y:0,h:V};Qe=[Z.left??0,Z.right??1],s.fov=un=Mn(2*Math.atan(Math.tan(23.5*Jt)*(V/x)*(x/V<1?1.35:1.16))/Jt,24,100),it=x/V<1,Un=Z.h/V,Lt=(V/2-(Z.y+Z.h/2))*.92/V,Cn===null&&(Cn=Lt),Ms(0)},play(x,V){if(tt=x,Ve.forEach(Se=>{n.remove(Se),Se.geometry.dispose()}),Ve=[],Ne.value=0,q=0,Pe=0,tn=ri=0,sn=null,g.value=1,je.visible=!1,y.visible=!1,jt.fill(-9),vt.fill(-999),xt.copy(Tt),Et.copy(yt),Y.visible=W.visible=Ie.visible=!!x,fe=!1,he.forEach(Se=>{Se.at=-1,Se.tip.rotation.x=0,Se.lit.emissiveIntensity=.32,Se.lit.emissive.set("#fff")}),v("CAGE NIGHT",V||"PLAY BALL"),!x||x.pts.length<3){tt=null;return}let N=Math.max(1,Math.floor(x.pts.length/220)),j=x.pts.filter((Se,ve)=>ve%N===0||ve===x.pts.length-1).map(Se=>Nt(Se[0],Se[1],Math.max(.35,Se[2]))),Z=Se=>{let ve=new ji(Se);return ve.getPointAt=($e,ft)=>ve.getPoint($e,ft),ve.getTangentAt=($e,ft)=>ve.getTangent($e,ft),ve};Je=Z(j);let ce=[j[0]];at=[0];for(let Se=1;Se<j.length;Se++)j[Se].distanceTo(ce.at(-1))>.02&&ce.push(j[Se]),at.push(ce.length-1);_t=ce.length===j.length||ce.length<4?Je:Z(ce),_t===Je&&(at=null),rn(1)},again:x=>mn(x)&&!Vi.calm?x.secs+Dn:1/0,length:x=>x.secs+(mn(x)&&!Vi.calm?Dn+x.secs+oi:0),frame(x,V,N=V){let j=Mn(N-xe,0,.1);if(xe=N,ue.value=N%1e3,tt&&V>=Vi.again(tt)&&(V-=Vi.again(tt),x=Math.min(1,V/tt.secs),sn||(sn=di(),rn(2.6),y.visible=!1,jt.fill(-9),q=99,g.value=.8,tn=ri=0,it||(cn=1.2))),tt){let Z=Mn(x,.004,1),ce=Je.getPoint(Z),Se=ce.distanceTo(s.position);Ve.forEach(mt=>mt.geometry.setDrawRange(0,Math.ceil((at?at[Math.round(Z*(at.length-1))]/at.at(-1):Z)*160)*42)),Y.position.copy(ce),Y.scale.setScalar(Mn(Se*.0062,.5,sn?2.3:1.6)),W.position.copy(ce),W.scale.setScalar(Mn(Se*.06,4,15));let ve=tt.cut<1/0&&Z*tt.pts.length>tt.cut;Ie.visible=!ve&&ce.y>.5,Ie.position.set(ce.x,.12,ce.z),Ie.scale.setScalar(1+ce.y*.012);for(let mt of sn?[]:tt.marks||[])if(Z*tt.pts.length>mt.i){let He=he.find(Ye=>Ye.id===mt.id);if(!He)continue;He.at<0&&(He.at=V,Ne.value=Math.max(Ne.value,.7));let ct=V-He.at;He.lit.emissive.set("#ffc24a"),He.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(ct*14))*Math.exp(-ct*1.2),He.ramp||(He.tip.rotation.x=-.85*(1-Math.exp(-ct*5)*Math.cos(ct*9)))}let $e=Bs(Math.min(1,Z*1.25)),ft=tt.call==="over"?1:.8;if(Ot.copy(Tt).lerp(Nt(ce.x*.3,-ce.z*.24-40,20+ce.y*.07),$e*ft),$t.copy(yt).lerp(ce,(it?.3:.42)*$e),$t.x=ce.x*(it?.28:.72)*$e,tt.call==="over"&&x>=1){let mt=Bs(Mn((V-tt.secs)/1.6,0,1));Ot.lerp(Nt(ce.x*.16,-57,24),mt),$t.lerp(Nt(ce.x*(it?.55:.62),130,it?24:36),mt)}if(x>=1){let mt=tt.call==="over"?0:Bs(Mn((V-tt.secs)/3,0,1));Ot.lerp(Nt(ce.x*.12,-52,26),mt*.7),$t.lerp(yt,mt*.55),je.visible=tt.call!=="over"||ce.y<1,je.position.set(ce.x,Math.max(.2,ce.y-.3),ce.z),je.scale.setScalar(1+.25*Math.sin(V*5))}if(tt.ump&&!sn){let mt=Bs(Mn((V-tt.ump.at+1.5)/1.1,0,1))*(1-Bs(Mn((V-tt.ump.at-1.9)/1.2,0,1))),[He,ct]=an(I,45);Ot.lerp(Nt(He*(it?.7:.52),ct*.2-26,15),mt),$t.lerp(Nt(He,ct,4),mt)}sn?(xt.copy(sn.E).lerp(sn.mid,.05*Bs(Mn(V/(tt.secs+2),0,1))),xt.y=sn.E.y,Et.copy(sn.A)):(xt.lerp(Ot,1-Math.exp(-j*3.2)),Et.lerp($t,1-Math.exp(-j*4)));let kt=tt.call==="over",Rt=x>=1;ii=!!sn||!Rt&&!Vi.calm&&V>0,kt&&Rt&&!Vi.calm&&!sn&&(g.value=Math.max(.28,g.value-j*.9)),Ne.value=kt&&ve&&!Vi.calm?Math.min(1,Ne.value+j*1.6):Math.max(0,Ne.value-j*.2),kt&&ve&&!fe&&(fe=!0,v("WAY BACK","GONE!")),kt&&Rt&&!Vi.calm&&!sn&&(y.visible=!0,(V>Pe||!q)&&(q<18&&gt(V),q++,Pe=V+(q<5?.1:.22)+Math.random()*.18))}else ye.length?(ii=!1,xt.set(Math.sin(N*.12)*7,(l||c||h?47:a?54:37)+Math.sin(N*.09)*2,l||c||h?106:a?124:76),Et.copy(Nt(0,a?66:70,5))):(ii=!1,xt.set(Math.sin(N*.12)*16,31+Math.sin(N*.09)*3,62),Et.copy(yt));if(y.visible){for(let Z=0;Z<ot;Z++){let ce=V-jt[Z];if(ce>2.2||ce<-.05){vt[Z*3+1]=-999;continue}let Se=Math.exp(-j*1.5);for(let $e=0;$e<3;$e++)wt[Z*3+$e]*=Se,vt[Z*3+$e]+=wt[Z*3+$e]*j;wt[Z*3+1]-=9*j;let ve=Math.exp(-j*(ce>1.2?2.6:.35));lt[Z*3]*=ve,lt[Z*3+1]*=ve,lt[Z*3+2]*=ve}ht.attributes.position.needsUpdate=ht.attributes.color.needsUpdate=!0}ye.length&&F(tt?Math.min(V,tt.secs):0,N),Ms(j);for(let Z of C[1].m)Z.visible=!!sn;Bf();{let Z=ct=>Math.hypot(ct.x-xt.x,ct.z-xt.z),ce=ct=>Math.atan2(ct.y-xt.y,Z(ct)),Se=ct=>Math.atan2(ct.x-xt.x,xt.z-ct.z),ve=s.fov*Jt/2,$e=Math.atan(Math.tan(ve)*Pt/qt),ft=0,kt=0;if(tt){let ct=Y.position,Ye=ce(ct)-ce(Et),It=Se(ct)-Se(Et),Xe=ve*Un*(sn?.86:.7),bt=$e*(sn?.9:it?.6:.72);ft=Mn(0,Ye-Xe,Ye+Xe),kt=It>bt?It-bt:It<-bt?It+bt:0}let Rt=(ct,Ye)=>ct+(Ye-ct)*(1-Math.exp(-j*(Math.abs(Ye)>Math.abs(ct)?14:ii?.5:2)));if(tn=Rt(tn,ft),tt){let ct=ce(Y.position)-ce(Et),Ye=ve*Un*.74;tn=Mn(tn,ct-Ye,ct+Ye)}ri=Rt(ri,kt);let mt=ce(Et)+tn,He=Se(Et)+ri;Fn.set(xt.x+Math.sin(He)*Math.cos(mt)*100,xt.y+Math.sin(mt)*100,xt.z-Math.cos(He)*Math.cos(mt)*100)}s.position.copy(xt),s.lookAt(Fn),s.updateMatrixWorld();{let Z=ve=>(Ot.set(ve,0,0).applyMatrix4(st.matrixWorld).project(s).x+1)/2,ce=Z(-26)>Qe[0]&&Z(26)<Qe[1]||a,Se=st.material.color;Se.setScalar(Mn(Se.r+(ce?1:-1)*Math.max(j,.016)*5,0,1))}t.render(n,s)},tour(x,V=0){ue.value=V%1e3,Y.visible=W.visible=Ie.visible=je.visible=y.visible=!1,g.value=1,zf();for(let ce of C[1].m)ce.visible=!0;let N=Mn(x,0,1),j=Mh(N*N*(3-2*N)*.5+N*.5);it&&j.E.sub(j.A).multiplyScalar(1.08).add(j.A);let Z=j.A.clone().sub(j.E).setY(0).normalize();xt.copy(j.E),Et.copy(j.A),ee.setFromNormalAndCoplanarPoint(Z,xt.clone().addScaledVector(Z,a?60:110)),s.fov=Math.min(84,un*(it?1.05:1.12)),s.clearViewOffset(),s.updateProjectionMatrix(),s.position.copy(xt),s.lookAt(Et),s.updateMatrixWorld(),st.material.color.setScalar(1),t.render(n,s)},stop(){Ve.forEach(x=>x.geometry.dispose()),n.traverse(x=>{x.geometry?.dispose();for(let V of[].concat(x.material||[])){for(let N in V)V[N]?.isTexture&&V[N].dispose();V.dispose()}}),t.dispose()}};return Vi}return Xf(s_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
