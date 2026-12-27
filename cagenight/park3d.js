var Park3D=(()=>{var Ll=Object.defineProperty;var xf=Object.getOwnPropertyDescriptor;var yf=Object.getOwnPropertyNames;var vf=Object.prototype.hasOwnProperty;var Mf=(i,e)=>{for(var t in e)Ll(i,t,{get:e[t],enumerable:!0})},Sf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of yf(e))!vf.call(i,s)&&s!==t&&Ll(i,s,{get:()=>e[s],enumerable:!(n=xf(e,s))||n.enumerable});return i};var bf=i=>Sf(Ll({},"__esModule",{value:!0}),i);var F_={};Mf(F_,{stadium:()=>U_});var Wh=0,xc=1,Xh=2;var ao=1,qh=2,fr=3,rs=0,bn=1,Et=2,bs=0,os=1,di=2,yc=3,vc=4,Yh=5;var Ts=100,Zh=101,Jh=102,$h=103,Kh=104,Qh=200,jh=201,eu=202,tu=203,Mc=204,Sc=205,nu=206,iu=207,su=208,ru=209,ou=210,au=211,lu=212,cu=213,hu=214,na=0,ia=1,sa=2,Js=3,ra=4,oa=5,aa=6,la=7,bc=0,uu=1,fu=2,Ii=0,Tc=1,wc=2,Ac=3,lo=4,Ec=5,Rc=6,Cc=7;var Ic=300,Hi=301,as=302,co=303,ho=304,On=1e3,bi=1001,ca=1002,yn=1003,Fa=1004;var Pc=1005;var Xn=1006,du=1007;var ws=1008;var Kn=1009,Lc=1010,Dc=1011,dr=1012,Oa=1013,pi=1014,Yn=1015,mi=1016,Ba=1017,za=1018,As=1020,Nc=35902,Uc=35899,Fc=1021,Oc=1022,gi=1023,Ai=1026,Pi=1027,Ga=1028,ka=1029,ls=1030,Va=1031;var Ha=1033,uo=33776,fo=33777,po=33778,mo=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,Za=36196,Ja=37492,$a=37496,Ka=37488,Qa=37489,go=37490,ja=37491,el=37808,tl=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,ll=37816,cl=37817,hl=37818,ul=37819,fl=37820,dl=37821,pl=36492,ml=36494,gl=36495,_l=36283,xl=36284,_o=36285,yl=36286;var Cr=2300,ha=2301,ea=2302,ac=2303,lc=2400,cc=2401,hc=2402;var pu=3200;var vl=0,mu=1,_i="",Bn="srgb",Ir="srgb-linear",Pr="linear",rn="srgb";var ta=7680;var gu=519,_u=512,xu=513,yu=514,Bc=515,vu=516,Mu=517,zc=518,Gc=519,kc=35044;var Vc="300 es",oi=2e3,$s=2001;function Tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var wf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wf.Float16Array=Float16Array);function Af(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Su(){let i=Lr("canvas");return i.style.display="block",i}var rh={},Ks=null;function Dr(...i){let e="THREE."+i.shift();Ks?Ks("log",e,...i):console.log(e,...i)}function bu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=bu(i);let e="THREE."+i.shift();if(Ks)Ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pt(...i){i=bu(i);let e="THREE."+i.shift();if(Ks)Ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ti(...i){let e=i.join(" ");e in rh||(rh[e]=!0,Ut(...i))}function Tu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wu={[na]:na,[sa]:aa,[ra]:ra,[Js]:oa,[ia]:ia,[aa]:sa,[la]:la,[oa]:Js},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,ua=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Wt(i,e,t){return Math.max(e,Math.min(t,i))}function Ef(i,e){return(i%e+e)%e}function Nl(i,e,t){return(1-t)*i+t*e}function Ml(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Au(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Eu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var He=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Wt(this.x,e.x,t.x),this.y=Wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Wt(this.x,e,t),this.y=Wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],M=r[o+3];if(u!==M||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*M;m<0&&(f=-f,d=-d,g=-g,M=-M,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);p=Math.sin(p*y)/E,a=Math.sin(a*y)/E,l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+M*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+M*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Wt(this.x,e.x,t.x),this.y=Wt(this.y,e.y,t.y),this.z=Wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Wt(this.x,e,t),this.y=Wt(this.y,e,t),this.z=Wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new W,oh=new zn,Ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],M=s[0],m=s[3],p=s[6],y=s[1],E=s[4],v=s[7],D=s[2],b=s[5],_=s[8];return r[0]=o*M+a*y+l*D,r[3]=o*m+a*E+l*b,r[6]=o*p+a*v+l*_,r[1]=c*M+h*y+u*D,r[4]=c*m+h*E+u*b,r[7]=c*p+h*v+u*_,r[2]=f*M+d*y+g*D,r[5]=f*m+d*E+g*b,r[8]=f*p+d*v+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=u*M,e[1]=(s*c-h*n)*M,e[2]=(a*n-s*o)*M,e[3]=f*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new Ot,ah=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lh=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rn&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rn&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:ah,fromXYZ:lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:n,transfer:rn,toXYZ:ah,fromXYZ:lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),i}var Zt=Rf();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=Lr("canvas")),Is.width=e.width,Is.height=e.height;let s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cf=0,Qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ol(s[o].image)):r.push(Ol(s[o]))}else r=Ol(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var If=0,Bl=new W,qn=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,s=bi,r=Xn,o=ws,a=gi,l=Kn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=cs(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ut(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=Ic;qn.DEFAULT_ANISOTROPY=1;var fn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Wt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,v=(d+1)/2,D=(p+1)/2,b=(h+f)/4,_=(u+M)/4,w=(g+m)/4;return E>v&&E>D?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=_/n):v>D?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=w/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=_/r,s=w/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-M)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Wt(this.x,e.x,t.x),this.y=Wt(this.y,e.y,t.y),this.z=Wt(this.z,e.z,t.z),this.w=Wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Wt(this.x,e,t),this.y=Wt(this.y,e,t),this.z=Wt(this.z,e,t),this.w=Wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fn(0,0,e,t),this.scissorTest=!1,this.viewport=new fn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Gt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,M,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,M,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,M=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-M*c,t[9]=-a*l,t[2]=M-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,M=c*u;t[0]=f+M*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,M=c*u;t[0]=f-M*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=M-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,M=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+M,t[1]=l*u,t[5]=M*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,M=a*c;t[0]=l*h,t[4]=M-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-M*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,M=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+M,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=M*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pf,e,Lf)}lookAt(e,t,n){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Xi.crossVectors(n,Qn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Xi.crossVectors(n,Qn)),Xi.normalize(),Mo.crossVectors(Qn,Xi),s[0]=Xi.x,s[4]=Mo.x,s[8]=Qn.x,s[1]=Xi.y,s[5]=Mo.y,s[9]=Qn.y,s[2]=Xi.z,s[6]=Mo.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],M=n[6],m=n[10],p=n[14],y=n[3],E=n[7],v=n[11],D=n[15],b=s[0],_=s[4],w=s[8],G=s[12],N=s[1],$=s[5],te=s[9],j=s[13],pe=s[2],Se=s[6],be=s[10],ye=s[14],we=s[3],P=s[7],V=s[11],ce=s[15];return r[0]=o*b+a*N+l*pe+c*we,r[4]=o*_+a*$+l*Se+c*P,r[8]=o*w+a*te+l*be+c*V,r[12]=o*G+a*j+l*ye+c*ce,r[1]=h*b+u*N+f*pe+d*we,r[5]=h*_+u*$+f*Se+d*P,r[9]=h*w+u*te+f*be+d*V,r[13]=h*G+u*j+f*ye+d*ce,r[2]=g*b+M*N+m*pe+p*we,r[6]=g*_+M*$+m*Se+p*P,r[10]=g*w+M*te+m*be+p*V,r[14]=g*G+M*j+m*ye+p*ce,r[3]=y*b+E*N+v*pe+D*we,r[7]=y*_+E*$+v*Se+D*P,r[11]=y*w+E*te+v*be+D*V,r[15]=y*G+E*j+v*ye+D*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],M=e[7],m=e[11],p=e[15],y=l*d-c*f,E=a*d-c*u,v=a*f-l*u,D=o*d-c*h,b=o*f-l*h,_=o*u-a*h;return t*(M*y-m*E+p*v)-n*(g*y-m*D+p*b)+s*(g*E-M*D+p*_)-r*(g*v-M*b+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],M=e[13],m=e[14],p=e[15],y=t*a-n*o,E=t*l-s*o,v=t*c-r*o,D=n*l-s*a,b=n*c-r*a,_=s*c-r*l,w=h*M-u*g,G=h*m-f*g,N=h*p-d*g,$=u*m-f*M,te=u*p-d*M,j=f*p-d*m,pe=y*j-E*te+v*$+D*N-b*G+_*w;if(pe===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Se=1/pe;return e[0]=(a*j-l*te+c*$)*Se,e[1]=(s*te-n*j-r*$)*Se,e[2]=(M*_-m*b+p*D)*Se,e[3]=(f*b-u*_-d*D)*Se,e[4]=(l*N-o*j-c*G)*Se,e[5]=(t*j-s*N+r*G)*Se,e[6]=(m*v-g*_-p*E)*Se,e[7]=(h*_-f*v+d*E)*Se,e[8]=(o*te-a*N+c*w)*Se,e[9]=(n*N-t*te-r*w)*Se,e[10]=(g*b-M*v+p*y)*Se,e[11]=(u*v-h*b-d*y)*Se,e[12]=(a*G-o*$-l*w)*Se,e[13]=(t*$-n*G+s*w)*Se,e[14]=(M*E-g*D-m*y)*Se,e[15]=(h*D-u*E+f*y)*Se,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,M=o*h,m=o*u,p=a*u,y=l*c,E=l*h,v=l*u,D=n.x,b=n.y,_=n.z;return s[0]=(1-(M+p))*D,s[1]=(d+v)*D,s[2]=(g-E)*D,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+p))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+E)*_,s[9]=(m-y)*_,s[10]=(1-(f+M))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ps.set(s[0],s[1],s[2]).length(),a=Ps.set(s[4],s[5],s[6]).length(),l=Ps.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);let c=1/o,h=1/a,u=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,t.setFromRotationMatrix(li),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,M;if(l)g=r/(o-r),M=o*r/(o-r);else if(a===oi)g=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===$s)g=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,M;if(l)g=1/(o-r),M=o/(o-r);else if(a===oi)g=-2/(o-r),M=-(o+r)/(o-r);else if(a===$s)g=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new W,li=new Gt,Pf=new W(0,0,0),Lf=new W(1,1,1),Xi=new W,Mo=new W,Qn=new W,ch=new Gt,hh=new zn,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ch,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hh.setFromEuler(this),this.setFromQuaternion(hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Df=0,uh=new W,Ls=new zn,Ui=new Gt,So=new W,_r=new W,Nf=new W,Uf=new zn,fh=new W(1,0,0),dh=new W(0,1,0),ph=new W(0,0,1),mh={type:"added"},Ff={type:"removed"},Ds={type:"childadded",child:null},zl={type:"childremoved",child:null},Gl=!0,kl=!0,Cn=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new fi,n=new zn,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Ot}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Gl,this.matrixWorldAutoUpdate=kl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(dh,e)}rotateZ(e){return this.rotateOnAxis(ph,e)}translateOnAxis(e,t){return uh.copy(e).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(dh,e)}translateZ(e){return this.translateOnAxis(ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(_r,So,this.up):Ui.lookAt(So,_r,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(Ui),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mh),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ff),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mh),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl=e}};Cn.DEFAULT_UP=new W(0,1,0);var Tn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},us={h:0,s:0,l:0};function Vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Zt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Zt.workingColorSpace){if(e=Ef(e,1),t=Wt(t,0,1),n=Wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vl(o,r,e+1/3),this.g=Vl(o,r,e),this.b=Vl(o,r,e-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(e,t=Bn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ut("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){let n=Ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return Zt.workingToColorSpace(kn.copy(this),e),Math.round(Wt(kn.r*255,0,255))*65536+Math.round(Wt(kn.g*255,0,255))*256+Math.round(Wt(kn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Zt.workingColorSpace){Zt.workingToColorSpace(kn.copy(this),t);let n=kn.r,s=kn.g,r=kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Zt.workingColorSpace){return Zt.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Bn){Zt.workingToColorSpace(kn.copy(this),e);let t=kn.r,n=kn.g,s=kn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(us),ci.s===0&&(ci.h=us.h),us.s===0&&(us.h=ci.h);let n=Nl(ci.h,us.h,t),s=Nl(ci.s,us.s,t),r=Nl(ci.l,us.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Rt;Rt.NAMES=Ru;var er=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fr=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new W,Fi=new W,Hl=new W,Oi=new W,Ns=new W,Us=new W,gh=new W,Wl=new W,Xl=new W,ql=new W,Yl=new fn,Zl=new fn,Jl=new fn,tr=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),Fi.subVectors(n,t),Hl.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(Fi),l=hi.dot(Hl),c=Fi.dot(Fi),h=Fi.dot(Hl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Yl.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),Yl.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yl,r.x),o.addScaledVector(Zl,r.y),o.addScaledVector(Jl,r.z),o}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),Fi.subVectors(e,t),hi.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),hi.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,n),Us.subVectors(r,n),Wl.subVectors(e,n);let l=Ns.dot(Wl),c=Us.dot(Wl);if(l<=0&&c<=0)return t.copy(n);Xl.subVectors(e,s);let h=Ns.dot(Xl),u=Us.dot(Xl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ns,o);ql.subVectors(e,r);let d=Ns.dot(ql),g=Us.dot(ql);if(g>=0&&d<=g)return t.copy(r);let M=d*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Us,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return gh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(gh,a);let p=1/(m+M+f);return o=M*p,a=f*p,t.copy(n).addScaledVector(Ns,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xr),To.subVectors(this.max,xr),Fs.subVectors(e.a,xr),Os.subVectors(e.b,xr),Bs.subVectors(e.c,xr),!$l(Bf,Fs,Os,Bs,To)))return!1;qi.subVectors(Os,Fs),Yi.subVectors(Bs,Os),fs.subVectors(Fs,Bs);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-fs.z,fs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,fs.z,0,-fs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-fs.y,fs.x,0];return $l(t,Fs,Os,Bs,To)?(wo.crossVectors(qi,Yi),t=[wo.x,wo.y,wo.z],$l(t,Fs,Os,Bs,To)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new W,new W,new W,new W,new W,new W,new W,new W],ui=new W,bo=new Ri,Fs=new W,Os=new W,Bs=new W,qi=new W,Yi=new W,fs=new W,xr=new W,To=new W,wo=new W,ds=new W,Bf=[1,0,0,0,1,0,0,0,1];function $l(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var En=new W,Ao=new He,zf=0,Fn=class extends Ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Au(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Eu(e,this.array)}};var nr=class extends Fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ir=class extends Fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends Fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gf=new Ri,yr=new W,Kl=new W,ki=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(Kl)),this.expandByPoint(yr.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kf=0,ri=new Gt,Ql=new Cn,zs=new W,jn=new Ri,vr=new Ri,Mi=new W,Eo=new W,Ro=new W,an=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tf(e)?ir:nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,jn.min),Ro.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Eo),this.boundingBox.expandByPoint(Ro)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Eo.addVectors(jn.min,vr.min),Ro.addVectors(jn.max,vr.max),jn.expandByPoint(Eo),jn.expandByPoint(Ro)):(jn.expandByPoint(vr.min),jn.expandByPoint(vr.max))}jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Mi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mi.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(e,c),Mi.add(zs)),s=Math.max(s,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let G=0;G<n.count;G++)a[G]=new W,l[G]=new W;let h=new W,u=new W,f=new W,d=new He,g=new He,M=new He,m=new W,p=new W;function y(G,N,$){c[G]=c[N]=c[$]=1,h.fromBufferAttribute(n,G),u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,$),d.fromBufferAttribute(r,G),g.fromBufferAttribute(r,N),M.fromBufferAttribute(r,$),u.sub(h),f.sub(h),g.sub(d),M.sub(d);let te=1/(g.x*M.y-M.x*g.y);isFinite(te)&&(m.copy(u).multiplyScalar(M.y).addScaledVector(f,-g.y).multiplyScalar(te),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-M.x).multiplyScalar(te),a[G].add(m),a[N].add(m),a[$].add(m),l[G].add(p),l[N].add(p),l[$].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let G=0,N=E.length;G<N;++G){let $=E[G],te=$.start,j=$.count;for(let pe=te,Se=Math.min(e.count,te+j);pe<Se;pe+=3)y(e.getX(pe+0),e.getX(pe+1),e.getX(pe+2))}let v=new W,D=new W,b=new W,_=new W;function w(G){b.fromBufferAttribute(s,G),_.copy(b);let N=a[G];v.copy(N),v.sub(b.multiplyScalar(b.dot(N))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),D.crossVectors(_,N);let te=D.dot(l[G])<0?-1:1;o.setXYZW(G,v.x,v.y,v.z,te)}for(let G=0,N=n.count;G<N;++G)c[G]&&w(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),M=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mi.fromBufferAttribute(e,t),Mi.normalize(),e.setXYZ(t,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Fn(f,h,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_h(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_h(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _h(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Hn=new W,sr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Sl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Dr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Dr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Au(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Eu(e,this.data.array)}},jl=new W,Vf=new W,Hf=new Ot,ei=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jl.subVectors(n,t).cross(Vf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hf.getNormalMatrix(e),s=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wf=0,Ci=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=os,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Sc,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ta,this.stencilZFail=ta,this.stencilZPass=ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ut(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ji=class extends Ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gs,Mr=new W,ks=new W,Vs=new W,Hs=new He,Sr=new He,Cu=new Gt,Co=new W,br=new W,Io=new W,xh=new He,ec=new He,yh=new He,gs=class extends Cn{constructor(e=new Ji){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new an;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Or(t,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new sr(n,3,0,!1)),Gs.setAttribute("uv",new sr(n,2,3,!1))}this.geometry=Gs,this.material=e,this.center=new He(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),Cu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Po(Co.set(-.5,-.5,0),Vs,o,ks,s,r),Po(br.set(.5,-.5,0),Vs,o,ks,s,r),Po(Io.set(.5,.5,0),Vs,o,ks,s,r),xh.set(0,0),ec.set(1,0),yh.set(1,1);let a=e.ray.intersectTriangle(Co,br,Io,!1,Mr);if(a===null&&(Po(br.set(-.5,.5,0),Vs,o,ks,s,r),ec.set(0,1),a=e.ray.intersectTriangle(Co,Io,br,!1,Mr),a===null))return;let l=e.ray.origin.distanceTo(Mr);l<e.near||l>e.far||t.push({distance:l,point:Mr.clone(),uv:tr.getInterpolation(Mr,Co,br,Io,xh,ec,yh,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Po(i,e,t,n,s,r){Hs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*Hs.x-s*Hs.y,Sr.y=s*Hs.x+r*Hs.y):Sr.copy(Hs),i.copy(e),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(Cu)}var zi=new W,tc=new W,Lo=new W,Do=new W,Br=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tc.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(tc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),a=Do.dot(this.direction),l=-Do.dot(Lo),c=Do.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let M=1/h;u*=M,f*=M,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tc).addScaledVector(Lo,f),d}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,M=t.y-o.y,m=t.z-o.z,p=n.x-o.x,y=n.y-o.y,E=n.z-o.z,v=Math.abs(l),D=Math.abs(c),b=Math.abs(h),_,w,G,N,$,te,j,pe,Se,be,ye,we;if(v>=D&&v>=b?(G=l,te=u,Se=g,we=p,l>=0?(_=c,w=h,N=f,$=d,j=M,pe=m,be=y,ye=E):(_=h,w=c,N=d,$=f,j=m,pe=M,be=E,ye=y)):D>=b?(G=c,te=f,Se=M,we=y,c>=0?(_=h,w=l,N=d,$=u,j=m,pe=g,be=E,ye=p):(_=l,w=h,N=u,$=d,j=g,pe=m,be=p,ye=E)):(G=h,te=d,Se=m,we=E,h>=0?(_=l,w=c,N=u,$=f,j=g,pe=M,be=p,ye=y):(_=c,w=l,N=f,$=u,j=M,pe=g,be=y,ye=p)),G===0)return null;let P=_/G,V=w/G,ce=1/G,Q=N-P*te,le=$-V*te,B=j-P*Se,L=pe-V*Se,A=be-P*we,R=ye-V*we,U=A*L-R*B,re=Q*R-le*A,ge=B*le-L*Q;if(s){if(U<0||re<0||ge<0)return null}else if((U<0||re<0||ge<0)&&(U>0||re>0||ge>0))return null;let Ee=U+re+ge;if(Ee===0)return null;let ie=ce*(U*te+re*Se+ge*we);return(Ee>0?ie<0:ie>0)?null:this.at(ie/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vh=new Gt,ps=new Br,No=new ki,Mh=new W,Uo=new W,Fo=new W,Oo=new W,Sh=new W,bh=new W,Th=new W,Bo=new He,zo=new He,Go=new He,nc=new fn,ko=new fn,wh=new W,Vo=new W,Tt=class extends Cn{constructor(e=new an,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ko.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(nc.fromBufferAttribute(o[c],t),a?ko.addScaledVector(nc,u):ko.addScaledVector(nc.sub(n),u))}n.add(ko)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(No.containsPoint(ps.origin)===!1&&(ps.intersectSphere(No,Mh)===null||ps.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(vh.copy(r).invert(),ps.copy(e.ray).applyMatrix4(vh),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,D=E;v<D;v+=3){let b=a.getX(v),_=a.getX(v+1),w=a.getX(v+2);s=Ho(this,p,e,n,c,h,u,b,_,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){let y=a.getX(m),E=a.getX(m+1),v=a.getX(m+2);s=Ho(this,o,e,n,c,h,u,y,E,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,D=E;v<D;v+=3){let b=v,_=v+1,w=v+2;s=Ho(this,p,e,n,c,h,u,b,_,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){let y=m,E=m+1,v=m+2;s=Ho(this,o,e,n,c,h,u,y,E,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xf(i,e,t,n,s,r,o,a){let l;if(e.side===bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===rs,a),l===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:i}}function Ho(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Uo),i.getVertexAttribute("position",l,Fo),i.getVertexAttribute("position",c,Oo);let h=Xf(i,e,t,n,Uo,Fo,Oo,wh);if(h){let u=new W;tr.getBarycoord(wh,Uo,Fo,Oo,u),s&&(i.getVertexAttribute("uv",a,Bo),i.getVertexAttribute("uv",l,zo),i.getVertexAttribute("uv",c,Go),h.uv=new He().addScaledVector(Bo,u.x).addScaledVector(zo,u.y).addScaledVector(Go,u.z)),r&&(i.getVertexAttribute("uv1",a,Bo),i.getVertexAttribute("uv1",l,zo),i.getVertexAttribute("uv1",c,Go),h.uv1=new He().addScaledVector(Bo,u.x).addScaledVector(zo,u.y).addScaledVector(Go,u.z)),o&&(i.getVertexAttribute("normal",a,Sh),i.getVertexAttribute("normal",l,bh),i.getVertexAttribute("normal",c,Th),h.normal=new W().addScaledVector(Sh,u.x).addScaledVector(bh,u.y).addScaledVector(Th,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new W,materialIndex:0};tr.getNormal(Uo,Fo,Oo,f.normal),h.face=f,h.barycoord=u}return h}var zr=class extends qn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=yn,h=yn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends Fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ws=new Gt,Ah=new Gt,Wo=[],Eh=new Ri,qf=new Gt,Tr=new Tt,wr=new ki,$n=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Eh.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),wr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),e.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),Ah.multiplyMatrices(n,Ws),Tr.matrixWorld=Ah,Tr.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){let l=Wo[o];l.instanceId=r,l.object=this,t.push(l)}Wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(s*this.count),s,this.count,Ga,Yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ms=new ki,Yf=new He(.5,.5),Xo=new W,$i=class{constructor(e=new ei,t=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],M=r[9],m=r[10],p=r[11],y=r[12],E=r[13],v=r[14],D=r[15];if(s[0].setComponents(c-o,d-h,p-g,D-y).normalize(),s[1].setComponents(c+o,d+h,p+g,D+y).normalize(),s[2].setComponents(c+a,d+u,p+M,D+E).normalize(),s[3].setComponents(c-a,d-u,p-M,D-E).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,D-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,D-v).normalize(),t===oi)s[5].setComponents(c+l,d+f,p+m,D+v).normalize();else if(t===$s)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=Yf.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rh=new Gt,ma=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $i),n[s].setFromProjectionMatrix(Rh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ki=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ch=new Gt,uc=new Br,qo=new ki,Yo=new W,_s=class extends Cn{constructor(e=new an,t=new Ki){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;Ch.copy(s).invert(),uc.copy(e.ray).applyMatrix4(Ch);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,M=d;g<M;g++){let m=c.getX(g);Yo.fromBufferAttribute(u,m),Ih(Yo,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,M=d;g<M;g++)Yo.fromBufferAttribute(u,g),Ih(Yo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ih(i,e,t,n,s,r,o){let a=uc.distanceSqToPoint(i);if(a<t){let l=new W;uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Gr=class extends qn{constructor(e=[],t=Hi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},or=class extends qn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends qn{constructor(e,t,n=pi,s,r,o,a=yn,l=yn,c,h=Ai,u=1){if(h!==Ai&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},kr=class extends Vi{constructor(e,t=pi,n=Hi,s,r,o=yn,a=yn,l,c=Ai){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vr=class extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jt=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function g(M,m,p,y,E,v,D,b,_,w,G){let N=v/_,$=D/w,te=v/2,j=D/2,pe=b/2,Se=_+1,be=w+1,ye=0,we=0,P=new W;for(let V=0;V<be;V++){let ce=V*$-j;for(let Q=0;Q<Se;Q++){let le=Q*N-te;P[M]=le*y,P[m]=ce*E,P[p]=pe,c.push(P.x,P.y,P.z),P[M]=0,P[m]=0,P[p]=b>0?1:-1,h.push(P.x,P.y,P.z),u.push(Q/_),u.push(1-V/w),ye+=1}}for(let V=0;V<w;V++)for(let ce=0;ce<_;ce++){let Q=f+ce+Se*V,le=f+ce+Se*(V+1),B=f+(ce+1)+Se*(V+1),L=f+(ce+1)+Se*V;l.push(Q,le,L),l.push(le,B,L),we+=6}a.addGroup(d,we,G),d+=we,f+=ye}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Qi=class i extends an{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,M=s+1,m=new W,p=new W;for(let y=0;y<=g;y++){let E=0,v=0,D=0,b=0;if(y<=n){let G=y/n,N=G*Math.PI/2;v=-h-e*Math.cos(N),D=e*Math.sin(N),b=-e*Math.cos(N),E=G*u}else if(y<=n+r){let G=(y-n)/r;v=-h+G*t,D=e,b=0,E=u+G*f}else{let G=(y-n-r)/n,N=G*Math.PI/2;v=h+e*Math.sin(N),D=e*Math.cos(N),b=e*Math.sin(N),E=u+f+G*u}let _=Math.max(0,Math.min(1,E/d)),w=0;y===0?w=-.5/s:y===g&&(w=.5/s);for(let G=0;G<=s;G++){let N=G/s,$=N*Math.PI*2,te=Math.sin($),j=Math.cos($);p.x=-D*j,p.y=v,p.z=D*te,a.push(p.x,p.y,p.z),m.set(-D*j,b,D*te),m.normalize(),l.push(m.x,m.y,m.z),c.push(N+w,_)}if(y>0){let G=(y-1)*M;for(let N=0;N<s;N++){let $=G+N,te=G+N+1,j=y*M+N,pe=y*M+N+1;o.push($,te,j),o.push(te,pe,j)}}}this.setIndex(o),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},xs=class i extends an{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new W,h=new He;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(a,3)),this.setAttribute("uv",new Dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xt=class i extends an{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,M=[],m=n/2,p=0;y(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function y(){let v=new W,D=new W,b=0,_=(t-e)/n;for(let w=0;w<=r;w++){let G=[],N=w/r,$=N*(t-e)+e;for(let te=0;te<=s;te++){let j=te/s,pe=j*l+a,Se=Math.sin(pe),be=Math.cos(pe);D.x=$*Se,D.y=-N*n+m,D.z=$*be,u.push(D.x,D.y,D.z),v.set(Se,_,be).normalize(),f.push(v.x,v.y,v.z),d.push(j,1-N),G.push(g++)}M.push(G)}for(let w=0;w<s;w++)for(let G=0;G<r;G++){let N=M[G][w],$=M[G+1][w],te=M[G+1][w+1],j=M[G][w+1];(e>0||G!==0)&&(h.push(N,$,j),b+=3),(t>0||G!==r-1)&&(h.push($,te,j),b+=3)}c.addGroup(p,b,0),p+=b}function E(v){let D=g,b=new He,_=new W,w=0,G=v===!0?e:t,N=v===!0?1:-1;for(let te=1;te<=s;te++)u.push(0,m*N,0),f.push(0,N,0),d.push(.5,.5),g++;let $=g;for(let te=0;te<=s;te++){let pe=te/s*l+a,Se=Math.cos(pe),be=Math.sin(pe);_.x=G*be,_.y=m*N,_.z=G*Se,u.push(_.x,_.y,_.z),f.push(0,N,0),b.x=Se*.5+.5,b.y=be*.5*N+.5,d.push(b.x,b.y),g++}for(let te=0;te<s;te++){let j=D+te,pe=$+te;v===!0?h.push(pe,pe+1,j):h.push(pe+1,pe,j),w+=3}c.addGroup(p,w,v===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ys=class i extends Xt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hr=class i extends an{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let E=new W,v=new W,D=new W;for(let b=0;b<t.length;b+=3)d(t[b+0],E),d(t[b+1],v),d(t[b+2],D),l(E,v,D,y)}function l(y,E,v,D){let b=D+1,_=[];for(let w=0;w<=b;w++){_[w]=[];let G=y.clone().lerp(v,w/b),N=E.clone().lerp(v,w/b),$=b-w;for(let te=0;te<=$;te++)te===0&&w===b?_[w][te]=G:_[w][te]=G.clone().lerp(N,te/$)}for(let w=0;w<b;w++)for(let G=0;G<2*(b-w)-1;G++){let N=Math.floor(G/2);G%2===0?(f(_[w][N+1]),f(_[w+1][N]),f(_[w][N])):(f(_[w][N+1]),f(_[w+1][N+1]),f(_[w+1][N]))}}function c(y){let E=new W;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(y),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let y=new W;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let v=m(y)/2/Math.PI+.5,D=p(y)/Math.PI+.5;o.push(v,1-D)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let E=o[y+0],v=o[y+2],D=o[y+4],b=Math.max(E,v,D),_=Math.min(E,v,D);b>.9&&_<.1&&(E<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),D<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,E){let v=y*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function g(){let y=new W,E=new W,v=new W,D=new W,b=new He,_=new He,w=new He;for(let G=0,N=0;G<r.length;G+=9,N+=6){y.set(r[G+0],r[G+1],r[G+2]),E.set(r[G+3],r[G+4],r[G+5]),v.set(r[G+6],r[G+7],r[G+8]),b.set(o[N+0],o[N+1]),_.set(o[N+2],o[N+3]),w.set(o[N+4],o[N+5]),D.copy(y).add(E).add(v).divideScalar(3);let $=m(D);M(b,N+0,y,$),M(_,N+2,E,$),M(w,N+4,v,$)}}function M(y,E,v,D){D<0&&y.x===1&&(o[E]=y.x-1),v.x===0&&v.z===0&&(o[E]=D/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},ji=class i extends Hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new He:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new Gt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Wt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Wt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ar=class extends ni{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new He){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ga=class extends ar{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ph=new W,Lh=new W,ic=new Hc,sc=new Hc,rc=new Hc,es=class extends ni{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Lh.subVectors(s[0],s[1]).add(s[0]),c=Lh);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ph),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),ic.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,M,m),sc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,M,m),rc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,M,m)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),sc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),rc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ic.calc(l),sc.calc(l),rc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Zf(i,e){let t=1-i;return t*t*e}function Jf(i,e){return 2*(1-i)*i*e}function $f(i,e){return i*i*e}function Er(i,e,t,n){return Zf(i,e)+Jf(i,t)+$f(i,n)}function Kf(i,e){let t=1-i;return t*t*t*e}function Qf(i,e){let t=1-i;return 3*t*t*i*e}function jf(i,e){return 3*(1-i)*i*i*e}function ed(i,e){return i*i*i*e}function Rr(i,e,t,n,s){return Kf(i,e)+Qf(i,t)+jf(i,n)+ed(i,s)}var Wr=class extends ni{constructor(e=new He,t=new He,n=new He,s=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends ni{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y),Rr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xr=class extends ni{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends ni{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends ni{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends ni{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y),Er(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Dh(a,l.x,c.x,h.x,u.x),Dh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new He().fromArray(s))}return this}},ya=Object.freeze({__proto__:null,ArcCurve:ga,CatmullRomCurve3:es,CubicBezierCurve:Wr,CubicBezierCurve3:_a,EllipseCurve:ar,LineCurve:Xr,LineCurve3:xa,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Yr,SplineCurve:Zr}),va=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Jr=class extends va{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xr(this.currentPoint.clone(),new He(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new qr(this.currentPoint.clone(),new He(e,t),new He(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Wr(this.currentPoint.clone(),new He(e,t),new He(n,s),new He(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ar(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ts=class extends Jr{constructor(e){super(e),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Jr().fromJSON(s))}return this}};function td(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Iu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=od(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return $r(r,o,t,a,l,c,0),o}function Iu(i,e,t,n,s){let r;if(s===_d(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Nh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Nh(o/n|0,i[o],i[o+1],r);return r&&lr(r,r.next)&&(Qr(r),r=r.next),r}function vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lr(t,t.next)||xn(t.prev,t,t.next)===0)){if(Qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $r(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ud(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?id(i,n,s,r):nd(i)){e.push(l.i,i.i,c.i),Qr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=sd(vs(i),e),$r(i,e,t,n,s,r,2)):o===2&&rd(i,e,t,n,s,r):$r(vs(i),e,t,n,s,r,1);break}}}function nd(i){let e=i.prev,t=i,n=i.next;if(xn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ar(s,a,r,l,o,c,g.x,g.y)&&xn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function id(i,e,t,n){let s=i.prev,r=i,o=i.next;if(xn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),M=Math.max(a,l,c),m=Math.max(h,u,f),p=fc(d,g,e,t,n),y=fc(M,m,e,t,n),E=i.prevZ,v=i.nextZ;for(;E&&E.z>=p&&v&&v.z<=y;){if(E.x>=d&&E.x<=M&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ar(a,h,l,u,c,f,E.x,E.y)&&xn(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=d&&v.x<=M&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ar(a,h,l,u,c,f,v.x,v.y)&&xn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=M&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ar(a,h,l,u,c,f,E.x,E.y)&&xn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=M&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ar(a,h,l,u,c,f,v.x,v.y)&&xn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function sd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!lr(n,s)&&Lu(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),Qr(t),Qr(t.next),t=i=s),t=t.next}while(t!==i);return vs(t)}function rd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pd(o,a)){let l=Du(o,a);o=vs(o,o.next),l=vs(l,l.next),$r(o,e,t,n,s,r,0),$r(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function od(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Iu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(dd(c))}s.sort(ad);for(let r=0;r<s.length;r++)t=ld(s[r],t);return t}function ad(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ld(i,e){let t=cd(i,e);if(!t)return e;let n=Du(t,i);return vs(n,n.next),vs(t,t.next)}function cd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(lr(i,t))return t;do{if(lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&hd(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function hd(i,e){return xn(i.prev,i,e.prev)<0&&xn(e.next,i,i.next)<0}function ud(i,e,t,n){let s=i;do s.z===0&&(s.z=fc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fd(s)}function fd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function fc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function dd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ar(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Pu(i,e,t,n,s,r,o,a)}function pd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!md(i,e)&&(Kr(i,e)&&Kr(e,i)&&gd(i,e)&&(xn(i.prev,i,e.prev)||xn(i,e.prev,e))||lr(i,e)&&xn(i.prev,i,i.next)>0&&xn(e.prev,e,e.next)>0)}function xn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lr(i,e){return i.x===e.x&&i.y===e.y}function Lu(i,e,t,n){let s=Jo(xn(i,e,t)),r=Jo(xn(i,e,n)),o=Jo(xn(t,n,i)),a=Jo(xn(t,n,e));return!!(s!==r&&o!==a||s===0&&Zo(i,t,e)||r===0&&Zo(i,n,e)||o===0&&Zo(t,i,n)||a===0&&Zo(t,e,n))}function Zo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jo(i){return i>0?1:i<0?-1:0}function md(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return xn(i.prev,i,i.next)<0?xn(i,e,i.next)>=0&&xn(i,i.prev,e)>=0:xn(i,e,i.prev)<0||xn(i,i.next,e)<0}function gd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Du(i,e){let t=dc(i.i,i.x,i.y),n=dc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nh(i,e,t,n){let s=dc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _d(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var pc=class{static triangulate(e,t,n=2){return td(e,t,n)}},wi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Uh(e),Fh(n,e);let o=e.length;t.forEach(Uh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Fh(n,t[l]);let a=pc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Uh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var jr=class i extends an{constructor(e=new ts([new He(.5,.5),new He(-.5,.5),new He(-.5,-.5),new He(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Dt(s,3)),this.setAttribute("uv",new Dt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:xd,E,v=!1,D,b,_,w;if(p){E=p.getSpacedPoints(h),v=!0,f=!1;let K=p.isCatmullRomCurve3?p.closed:!1;D=p.computeFrenetFrames(h,K),b=new W,_=new W,w=new W}f||(m=0,d=0,g=0,M=0);let G=a.extractPoints(c),N=G.shape,$=G.holes;!wi.isClockWise(N)&&(N=N.reverse());for(let K=0,ae=$.length;K<ae;K++){let X=$[K];wi.isClockWise(X)&&($[K]=X.reverse())}function j(K){let X=10000000000000001e-36,de=K[0];for(let fe=1;fe<=K.length;fe++){let De=fe%K.length,Ce=K[De],We=Ce.x-de.x,et=Ce.y-de.y,lt=We*We+et*et,q=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(de.x),Math.abs(de.y)),Nt=X*q*q;if(lt<=Nt){K.splice(De,1),fe--;continue}de=Ce}}j(N),$.forEach(j);let pe=$.length,Se=N;for(let K=0;K<pe;K++){let ae=$[K];N=N.concat(ae)}function be(K,ae,X){return ae||Pt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ae,X)}let ye=N.length;function we(K,ae,X){let de,fe,De,Ce=K.x-ae.x,We=K.y-ae.y,et=X.x-K.x,lt=X.y-K.y,q=Ce*Ce+We*We,Nt=Ce*lt-We*et;if(Math.abs(Nt)>Number.EPSILON){let bt=Math.sqrt(q),zt=Math.sqrt(et*et+lt*lt),Ze=ae.x-We/bt,Jt=ae.y+Ce/bt,dt=X.x-lt/zt,St=X.y+et/zt,F=((dt-Ze)*lt-(St-Jt)*et)/(Ce*lt-We*et);de=Ze+Ce*F-K.x,fe=Jt+We*F-K.y;let S=de*de+fe*fe;if(S<=2)return new He(de,fe);De=Math.sqrt(S/2)}else{let bt=!1;Ce>Number.EPSILON?et>Number.EPSILON&&(bt=!0):Ce<-Number.EPSILON?et<-Number.EPSILON&&(bt=!0):Math.sign(We)===Math.sign(lt)&&(bt=!0),bt?(de=-We,fe=Ce,De=Math.sqrt(q)):(de=Ce,fe=We,De=Math.sqrt(q/2))}return new He(de/De,fe/De)}let P=[];for(let K=0,ae=Se.length,X=ae-1,de=K+1;K<ae;K++,X++,de++)X===ae&&(X=0),de===ae&&(de=0),P[K]=we(Se[K],Se[X],Se[de]);let V=[],ce,Q=P.concat();for(let K=0,ae=pe;K<ae;K++){let X=$[K];ce=[];for(let de=0,fe=X.length,De=fe-1,Ce=de+1;de<fe;de++,De++,Ce++)De===fe&&(De=0),Ce===fe&&(Ce=0),ce[de]=we(X[de],X[De],X[Ce]);V.push(ce),Q=Q.concat(ce)}let le;if(m===0)le=wi.triangulateShape(Se,$);else{let K=[],ae=[];for(let X=0;X<m;X++){let de=X/m,fe=d*Math.cos(de*Math.PI/2),De=g*Math.sin(de*Math.PI/2)+M;for(let Ce=0,We=Se.length;Ce<We;Ce++){let et=be(Se[Ce],P[Ce],De);re(et.x,et.y,-fe),de===0&&K.push(et)}for(let Ce=0,We=pe;Ce<We;Ce++){let et=$[Ce];ce=V[Ce];let lt=[];for(let q=0,Nt=et.length;q<Nt;q++){let bt=be(et[q],ce[q],De);re(bt.x,bt.y,-fe),de===0&&lt.push(bt)}de===0&&ae.push(lt)}}le=wi.triangulateShape(K,ae)}let B=le.length,L=g+M;for(let K=0;K<ye;K++){let ae=f?be(N[K],Q[K],L):N[K];v?(_.copy(D.normals[0]).multiplyScalar(ae.x),b.copy(D.binormals[0]).multiplyScalar(ae.y),w.copy(E[0]).add(_).add(b),re(w.x,w.y,w.z)):re(ae.x,ae.y,0)}for(let K=1;K<=h;K++)for(let ae=0;ae<ye;ae++){let X=f?be(N[ae],Q[ae],L):N[ae];v?(_.copy(D.normals[K]).multiplyScalar(X.x),b.copy(D.binormals[K]).multiplyScalar(X.y),w.copy(E[K]).add(_).add(b),re(w.x,w.y,w.z)):re(X.x,X.y,u/h*K)}for(let K=m-1;K>=0;K--){let ae=K/m,X=d*Math.cos(ae*Math.PI/2),de=g*Math.sin(ae*Math.PI/2)+M;for(let fe=0,De=Se.length;fe<De;fe++){let Ce=be(Se[fe],P[fe],de);re(Ce.x,Ce.y,u+X)}for(let fe=0,De=$.length;fe<De;fe++){let Ce=$[fe];ce=V[fe];for(let We=0,et=Ce.length;We<et;We++){let lt=be(Ce[We],ce[We],de);v?re(lt.x,lt.y+E[h-1].y,E[h-1].x+X):re(lt.x,lt.y,u+X)}}}A(),R();function A(){let K=s.length/3;if(f){let ae=0,X=ye*ae;for(let de=0;de<B;de++){let fe=le[de];ge(fe[2]+X,fe[1]+X,fe[0]+X)}ae=h+m*2,X=ye*ae;for(let de=0;de<B;de++){let fe=le[de];ge(fe[0]+X,fe[1]+X,fe[2]+X)}}else{for(let ae=0;ae<B;ae++){let X=le[ae];ge(X[2],X[1],X[0])}for(let ae=0;ae<B;ae++){let X=le[ae];ge(X[0]+ye*h,X[1]+ye*h,X[2]+ye*h)}}n.addGroup(K,s.length/3-K,0)}function R(){let K=s.length/3,ae=0;U(Se,ae),ae+=Se.length;for(let X=0,de=$.length;X<de;X++){let fe=$[X];U(fe,ae),ae+=fe.length}n.addGroup(K,s.length/3-K,1)}function U(K,ae){let X=K.length;for(;--X>=0;){let de=X,fe=X-1;fe<0&&(fe=K.length-1);for(let De=0,Ce=h+m*2;De<Ce;De++){let We=ye*De,et=ye*(De+1),lt=ae+de+We,q=ae+fe+We,Nt=ae+fe+et,bt=ae+de+et;Ee(lt,q,Nt,bt)}}}function re(K,ae,X){l.push(K),l.push(ae),l.push(X)}function ge(K,ae,X){ie(K),ie(ae),ie(X);let de=s.length/3,fe=y.generateTopUV(n,s,de-3,de-2,de-1);ue(fe[0]),ue(fe[1]),ue(fe[2])}function Ee(K,ae,X,de){ie(K),ie(ae),ie(de),ie(ae),ie(X),ie(de);let fe=s.length/3,De=y.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);ue(De[0]),ue(De[1]),ue(De[3]),ue(De[1]),ue(De[2]),ue(De[3])}function ie(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function ue(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ya[s.type]().fromJSON(s)),new i(n,e.options)}},xd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new He(r,o),new He(a,l),new He(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],M=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new He(o,1-l),new He(c,1-u),new He(f,1-g),new He(M,1-p)]:[new He(a,1-l),new He(h,1-u),new He(d,1-g),new He(m,1-p)]}};function yd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cr=class i extends Hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},eo=class i extends an{constructor(e=[new He(0,-.5),new He(.5,0),new He(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Wt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new W,f=new He,d=new W,g=new W,M=new W,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(g)}for(let y=0;y<=t;y++){let E=n+y*h*s,v=Math.sin(E),D=Math.cos(E);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*D,o.push(u.x,u.y,u.z),f.x=y/t,f.y=b/(e.length-1),a.push(f.x,f.y);let _=l[3*b+0]*v,w=l[3*b+1],G=l[3*b+0]*D;c.push(_,w,G)}}for(let y=0;y<t;y++)for(let E=0;E<e.length-1;E++){let v=E+y*e.length,D=v,b=v+e.length,_=v+e.length+1,w=v+1;r.push(D,b,w),r.push(_,w,b)}this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("uv",new Dt(a,2)),this.setAttribute("normal",new Dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var In=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],M=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let E=0;E<c;E++){let v=E*u-r;g.push(v,-y,0),M.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let E=y+c*p,v=y+c*(p+1),D=y+1+c*(p+1),b=y+1+c*p;d.push(E,v,b),d.push(v,D,b)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(M,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},to=class i extends an{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new W,g=new He;for(let M=0;M<=s;M++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let M=0;M<s;M++){let m=M*(n+1);for(let p=0;p<n;p++){let y=p+m,E=y,v=y+n+1,D=y+n+2,b=y+1;a.push(E,v,b),a.push(v,D,b)}}this.setIndex(a),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},no=class i extends an{constructor(e=new ts([new He(0,.5),new He(-.5,-.5),new He(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(r,3)),this.setAttribute("uv",new Dt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;wi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];wi.isClockWise(y)===!0&&(g[m]=y.reverse())}let M=wi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=M.length;m<p;m++){let y=M[m],E=y[0]+u,v=y[1]+u,D=y[2]+u;n.push(E,v,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return vd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function vd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var vn=class i extends an{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new W,f=new W,d=[],g=[],M=[],m=[];for(let p=0;p<=n;p++){let y=[],E=p/n,v=o+E*a,D=e*Math.cos(v),b=Math.sqrt(e*e-D*D),_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let G=w/t,N=s+G*r;u.x=-b*Math.cos(N),u.y=D,u.z=b*Math.sin(N),g.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),m.push(G+_,1-E),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let E=h[p][y+1],v=h[p][y],D=h[p+1][y],b=h[p+1][y+1];(p!==0||o>0)&&d.push(E,v,b),(p!==n-1||l<Math.PI)&&d.push(v,D,b)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(M,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ms=class i extends an{constructor(e=new Yr(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new He,h=new W,u=[],f=[],d=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function M(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),y(),p()}function m(E){h=e.getPointAt(E/t,h);let v=o.normals[E],D=o.binormals[E];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,w=Math.sin(_),G=-Math.cos(_);l.x=G*v.x+w*D.x,l.y=G*v.y+w*D.y,l.z=G*v.z+w*D.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=t;E++)for(let v=1;v<=s;v++){let D=(s+1)*(E-1)+(v-1),b=(s+1)*E+(v-1),_=(s+1)*E+v,w=(s+1)*(E-1)+v;g.push(D,b,w),g.push(b,_,w)}}function y(){for(let E=0;E<=t;E++)for(let v=0;v<=s;v++)c.x=E/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ya[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Oh(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Oh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function Oh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Md(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Zt.workingColorSpace}var Nu={clone:Es,merge:Vn},Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Md(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ma=class extends ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sa=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ba=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cc:r=e,a=2*t-n;break;case hc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cc:o=e,l=2*n-t;break;case hc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),M=g*g,m=M*g,p=-f*m+2*f*M-f*g,y=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*g+1,E=(-1-d)*m+(1.5+d)*M+.5*g,v=d*m-d*M;for(let D=0;D!==a;++D)r[D]=p*o[h+D]+y*o[c+D]+E*o[l+D]+v*o[u+D];return r}},wa=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Aa=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ea=class extends ns{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),M=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*M+o[l+m]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let M=o[c+g],m=o[l+g],p=d*f+g*2,y=u[p],E=u[p+1],v=e*f+g*2,D=h[v],b=h[v+1],_=wd(n,t,y,D,s);r[g]=Uu(_,M,E,b,m)}return r}};function Uu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Td(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wd(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Uu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Td(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xs(t,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xs(e.times,Array),values:Xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),$o(e.settings)&&(n.settings={inTangents:Xs(e.settings.inTangents,Array),outTangents:Xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ea(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cr:t=this.InterpolantFactoryMethodDiscrete;break;case ha:t=this.InterpolantFactoryMethodLinear;break;case ea:t=this.InterpolantFactoryMethodSmooth;break;case ac:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return ea;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;$o(this.settings)&&(Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;$o(this.settings)&&(zh(this.settings.inTangents,e),zh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Pt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Af(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Pt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let M=t[u+g];if(M!==t[f+g]||M!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,$o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=ha;var is=class extends ii{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Cr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};Ra.prototype.ValueTypeName="color";var Ca=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="number";var Ia=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)zn.slerpFlat(r,0,o,c-a,o,c,l);return r}},io=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends ii{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Cr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="vector";var La=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new La,Da=class{constructor(e){this.manager=e!==void 0?e:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends Cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hr=class extends so{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},oc=new Gt,Gh=new W,kh=new W,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gh),kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(oc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ko=new W,Qo=new zn,Si=new W,ro=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ko,Qo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ko,Qo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,Si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new W,Vh=new He,Hh=new He,Wn=class extends ro{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,Hh),t.subVectors(Hh,Vh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var oo=class extends ro{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends Na{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends so{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qs=-90,Ys=1,ur=class extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(qs,Ys,e,t);s.layers=this.layers,this.add(s);let r=new Wn(qs,Ys,e,t);r.layers=this.layers,this.add(r);let o=new Wn(qs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new Wn(qs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new Wn(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new Wn(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ua=class extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xc="\\[\\]\\.:\\/",Ad=new RegExp("["+Xc+"]","g"),qc="[^"+Xc+"]",Ed="[^"+Xc.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",qc),Cd=/(WCOD+)?/.source.replace("WCOD",Ed),Id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),Pd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),Ld=new RegExp("^"+Rd+Cd+Id+Pd+"$"),Dd=["material","materials","bones","map"],jo=["__proto__","constructor","prototype"],gc=class{constructor(e,t,n){let s=n||mn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ad,"")}static parseTrackName(e){let t=Ld.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(jo.includes(n)||jo.includes(t.objectIndex)||jo.includes(s)||jo.includes(r)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=gc;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var _c=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Yc(i,e,t,n){let s=Nd(n);switch(t){case Fc:return i*e;case Ga:return i*e/s.components*s.byteLength;case ka:return i*e/s.components*s.byteLength;case ls:return i*e*2/s.components*s.byteLength;case Va:return i*e*2/s.components*s.byteLength;case Oc:return i*e*3/s.components*s.byteLength;case gi:return i*e*4/s.components*s.byteLength;case Ha:return i*e*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:case Ya:return Math.max(i,16)*Math.max(e,8)/4;case Wa:case qa:return Math.max(i,8)*Math.max(e,8)/2;case Za:case Ja:case Ka:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case go:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _l:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _o:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nd(i){switch(i){case Kn:case Lc:return{byteLength:1,components:1};case dr:case Dc:case mi:return{byteLength:2,components:1};case Ba:case za:return{byteLength:2,components:4};case pi:case Oa:case Yn:return{byteLength:4,components:1};case Nc:case Uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gd(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let M=f[d],m=f[g];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,M=f.length;g<M;g++){let m=f[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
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
#endif`,Hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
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
#endif`,Zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hp=`#define PI 3.141592653589793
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
} // validated`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lp=`#ifdef USE_ANISOTROPY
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,Bp=`uniform sampler2D dfgLUT;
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
}`,zp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,Kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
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
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform float backgroundBlurriness;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,o0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,d0=`#define TOON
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
}`,p0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,_0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:kd,alphahash_pars_fragment:Vd,alphamap_fragment:Hd,alphamap_pars_fragment:Wd,alphatest_fragment:Xd,alphatest_pars_fragment:qd,aomap_fragment:Yd,aomap_pars_fragment:Zd,batching_pars_vertex:Jd,batching_vertex:$d,begin_vertex:Kd,beginnormal_vertex:Qd,bsdfs:jd,iridescence_fragment:ep,bumpmap_pars_fragment:tp,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:sp,clipping_planes_vertex:rp,color_fragment:op,color_pars_fragment:ap,color_pars_vertex:lp,color_vertex:cp,common:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:fp,displacementmap_vertex:dp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:_p,envmap_fragment:xp,envmap_common_pars_fragment:yp,envmap_pars_fragment:vp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Lp,envmap_vertex:Sp,fog_vertex:bp,fog_pars_vertex:Tp,fog_fragment:wp,fog_pars_fragment:Ap,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Rp,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Pp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Np,lights_phong_fragment:Up,lights_phong_pars_fragment:Fp,lights_physical_fragment:Op,lights_physical_pars_fragment:Bp,lights_fragment_begin:zp,lights_fragment_maps:Gp,lights_fragment_end:kp,lightprobes_pars_fragment:Vp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:qp,map_fragment:Yp,map_pars_fragment:Zp,map_particle_fragment:Jp,map_particle_pars_fragment:$p,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:jp,morphcolor_vertex:em,morphnormal_vertex:tm,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:om,normal_pars_vertex:am,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:fm,iridescence_pars_fragment:dm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:_m,dithering_fragment:xm,dithering_pars_fragment:ym,roughnessmap_fragment:vm,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:bm,shadowmap_vertex:Tm,shadowmask_pars_fragment:wm,skinbase_vertex:Am,skinning_pars_vertex:Em,skinning_vertex:Rm,skinnormal_vertex:Cm,specularmap_fragment:Im,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Nm,transmission_pars_fragment:Um,uv_pars_fragment:Fm,uv_pars_vertex:Om,uv_vertex:Bm,worldpos_vertex:zm,background_vert:Gm,background_frag:km,backgroundCube_vert:Vm,backgroundCube_frag:Hm,cube_vert:Wm,cube_frag:Xm,depth_vert:qm,depth_frag:Ym,distance_vert:Zm,distance_frag:Jm,equirect_vert:$m,equirect_frag:Km,linedashed_vert:Qm,linedashed_frag:jm,meshbasic_vert:e0,meshbasic_frag:t0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:o0,meshnormal_frag:a0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:h0,meshphysical_frag:u0,meshtoon_vert:f0,meshtoon_frag:d0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:_0,sprite_vert:x0,sprite_frag:y0},vo=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:bs});r.uniforms.tEquirect.value=t;let o=new Tt(s,r),a=t.minFilter;return t.minFilter===ws&&(t.minFilter=Xn),new ur(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},wl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ur(1,10,null),this._boxMesh=new Tt(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Hi||e.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Al(i,e,t){return new vo(i,{minFilter:ws,generateMipmaps:e,type:mi,colorSpace:Ir,depthBuffer:t})}function mr(i,e,t){return new ai({name:i,uniforms:e,vertexShader:Ht.cube_vert,fragmentShader:t,side:bn,blending:bs,depthTest:!1,depthWrite:!1})}function Ou(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bu(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var v0=256,zu=256,M0=512,$c=class{constructor(e){this._cubeMapGenerator=new wl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ml(6/r),16),v0),a=Math.min(2*o,zu),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Al(o,!1,!1),n.texture.minFilter=Xn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=S0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Hi||e.mapping===as?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ml(s),zu),M0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Al(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function S0(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ct={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Di={basic:{uniforms:Vn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Vn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Vn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Vn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Vn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Vn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Vn([ct.points,ct.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Vn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Vn([ct.common,ct.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Vn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Vn([ct.sprite,ct.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:Vn([ct.common,ct.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:Vn([ct.lights,ct.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Di.physical={uniforms:Vn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var bl={r:0,b:0,g:0},b0=new Gt,of=new Ot;of.set(-1,0,0,0,1,0,0,0,1);function T0(i,e,t,n,s,r){let o=new Rt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function M(D){let b=D.isScene===!0?D.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Hi||_===as||_===co||_===ho)&&D.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(D):b=e.get(b)}return b}function m(D){let b=D.background,_=d.get(D);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(D,_));let w=D.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==w){let G=b.image;if(!(G&&(b.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;g===null&&(g=new $c(i)),_.renderTarget=g.fromTexture(b,w,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function p(D){let b=!1,_=M(D);_===null?E(o,a):_&&_.isColor&&(E(_,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(D,b){let _=M(b);_&&_.isCubeTexture?(c===void 0&&(c=new Tt(new jt(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Es(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,G,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(of),c.material.toneMapped=Zt.getTransfer(_.colorSpace)!==rn,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Tt(new In(2,2),new ai({name:"BackgroundMaterial",uniforms:Es(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(_.colorSpace)!==rn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function E(D,b){D.getRGB(bl,Wc(i)),t.buffers.color.setClear(bl.r,bl.g,bl.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(D,b=1){o.set(D),a=b,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,E(o,a)},render:p,addToRenderList:y,dispose:v}}function w0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a($,te,j,pe,Se){let be=!1,ye=u($,pe,j,te);r!==ye&&(r=ye,c(r.object)),be=d($,pe,j,Se),be&&g($,pe,j,Se),Se!==null&&e.update(Se,i.ELEMENT_ARRAY_BUFFER),(be||o)&&(o=!1,v($,te,j,pe),Se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Se).buffer))}function l(){return i.createVertexArray()}function c($){return i.bindVertexArray($)}function h($){return i.deleteVertexArray($)}function u($,te,j,pe){let Se=pe.wireframe===!0,be=n[te.id];be===void 0&&(be={},n[te.id]=be);let ye=$.isInstancedMesh===!0?$.id:0,we=be[ye];we===void 0&&(we={},be[ye]=we);let P=we[j.id];P===void 0&&(P={},we[j.id]=P);let V=P[Se];return V===void 0&&(V=f(l()),P[Se]=V),V}function f($){let te=[],j=[],pe=[];for(let Se=0;Se<t;Se++)te[Se]=0,j[Se]=0,pe[Se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:j,attributeDivisors:pe,object:$,attributes:{},index:null}}function d($,te,j,pe){let Se=r.attributes,be=te.attributes,ye=0,we=j.getAttributes();for(let P in we)if(we[P].location>=0){let ce=Se[P],Q=be[P];if(Q===void 0&&(P==="instanceMatrix"&&$.instanceMatrix&&(Q=$.instanceMatrix),P==="instanceColor"&&$.instanceColor&&(Q=$.instanceColor)),ce===void 0||ce.attribute!==Q||Q&&ce.data!==Q.data)return!0;ye++}return r.attributesNum!==ye||r.index!==pe}function g($,te,j,pe){let Se={},be=te.attributes,ye=0,we=j.getAttributes();for(let P in we)if(we[P].location>=0){let ce=be[P];ce===void 0&&(P==="instanceMatrix"&&$.instanceMatrix&&(ce=$.instanceMatrix),P==="instanceColor"&&$.instanceColor&&(ce=$.instanceColor));let Q={};Q.attribute=ce,ce&&ce.data&&(Q.data=ce.data),Se[P]=Q,ye++}r.attributes=Se,r.attributesNum=ye,r.index=pe}function M(){let $=r.newAttributes;for(let te=0,j=$.length;te<j;te++)$[te]=0}function m($){p($,0)}function p($,te){let j=r.newAttributes,pe=r.enabledAttributes,Se=r.attributeDivisors;j[$]=1,pe[$]===0&&(i.enableVertexAttribArray($),pe[$]=1),Se[$]!==te&&(i.vertexAttribDivisor($,te),Se[$]=te)}function y(){let $=r.newAttributes,te=r.enabledAttributes;for(let j=0,pe=te.length;j<pe;j++)te[j]!==$[j]&&(i.disableVertexAttribArray(j),te[j]=0)}function E($,te,j,pe,Se,be,ye){ye===!0?i.vertexAttribIPointer($,te,j,Se,be):i.vertexAttribPointer($,te,j,pe,Se,be)}function v($,te,j,pe){M();let Se=pe.attributes,be=j.getAttributes(),ye=te.defaultAttributeValues;for(let we in be){let P=be[we];if(P.location>=0){let V=Se[we];if(V===void 0&&(we==="instanceMatrix"&&$.instanceMatrix&&(V=$.instanceMatrix),we==="instanceColor"&&$.instanceColor&&(V=$.instanceColor)),V!==void 0){let ce=V.normalized,Q=V.itemSize,le=e.get(V);if(le===void 0)continue;let B=le.buffer,L=le.type,A=le.bytesPerElement,R=L===i.INT||L===i.UNSIGNED_INT||V.gpuType===Oa;if(V.isInterleavedBufferAttribute){let U=V.data,re=U.isInterleavedBuffer===!0?U.stride:U.itemSize,ge=V.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let Ee=0;Ee<P.locationSize;Ee++)p(P.location+Ee,U.meshPerAttribute);$.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let Ee=0;Ee<P.locationSize;Ee++)m(P.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Ee=0;Ee<P.locationSize;Ee++)E(P.location+Ee,Q/P.locationSize,L,ce,re*A,(ge+Q/P.locationSize*Ee)*A,R)}else{if(V.isInstancedBufferAttribute){for(let U=0;U<P.locationSize;U++)p(P.location+U,V.meshPerAttribute);$.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let U=0;U<P.locationSize;U++)m(P.location+U);i.bindBuffer(i.ARRAY_BUFFER,B);for(let U=0;U<P.locationSize;U++)E(P.location+U,Q/P.locationSize,L,ce,Q*A,Q/P.locationSize*U*A,R)}}else if(ye!==void 0){let ce=ye[we];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(P.location,ce);break;case 3:i.vertexAttrib3fv(P.location,ce);break;case 4:i.vertexAttrib4fv(P.location,ce);break;default:i.vertexAttrib1fv(P.location,ce)}}}}y()}function D(){G();for(let $ in n){let te=n[$];for(let j in te){let pe=te[j];for(let Se in pe){let be=pe[Se];for(let ye in be)h(be[ye].object),delete be[ye];delete pe[Se]}}delete n[$]}}function b($){if(n[$.id]===void 0)return;let te=n[$.id];for(let j in te){let pe=te[j];for(let Se in pe){let be=pe[Se];for(let ye in be)h(be[ye].object),delete be[ye];delete pe[Se]}}delete n[$.id]}function _($){for(let te in n){let j=n[te];for(let pe in j){let Se=j[pe];if(Se[$.id]===void 0)continue;let be=Se[$.id];for(let ye in be)h(be[ye].object),delete be[ye];delete Se[$.id]}}}function w($){for(let te in n){let j=n[te],pe=$.isInstancedMesh===!0?$.id:0,Se=j[pe];if(Se!==void 0){for(let be in Se){let ye=Se[be];for(let we in ye)h(ye[we].object),delete ye[we];delete Se[be]}delete j[pe],Object.keys(j).length===0&&delete n[te]}}}function G(){N(),o=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:G,resetDefaultState:N,dispose:D,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:m,disableUnusedAttributes:y}}function A0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function E0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==gi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Kn&&_!==Yn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:v,maxSamples:D,samples:b}}function R0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ei,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,E=y*4,v=p.clippingState||null;l.value=v,v=h(g,f,E,d);for(let D=0;D!==E;++D)v[D]=t[D];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=l.value,g!==!0||m===null){let p=d+M*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,v=d;E!==M;++E,v+=4)o.copy(u[E]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}var Gu=256,C0=3,I0=20,af=256,lf=16,P0=3,L0=new W,D0=new Rt,El=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=L0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(D0));let m=new ur(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gu,Ml(e))}_fromTexture(e,t){e.mapping===Hi||e.mapping===as?this._setSize(e.image.length===0?Gu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Al(e,!1,!1),n=Math.log2(e)-C0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Al(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=N0(),this._integrationMaterial=U0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-P0)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(af*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=F0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function N0(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${af}u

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
	`)}function U0(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lf}},`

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
	`)}function F0(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${I0}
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
	`)}function O0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===co||d===ho)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let M=new vo(g.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===co||d===ho,M=d===Hi||d===as;if(g||M){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new El(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return g&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new El(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===co?f.mapping=Hi:d===ho&&(f.mapping=as),f}function l(f){let d=0,g=6;for(let M=0;M<g;M++)f[M]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function B0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ti("WebGLRenderer: "+n+" extension not supported."),s}}}function z0(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function h(g){let M=g.attributes;for(let m in M)e.update(M[m],i.ARRAY_BUFFER)}function u(g){let M=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=M!==null?M.count:m.count-1,E=m.count>=65535?ir:nr,v=new E(Math.ceil(y/3)*6,1),D=v.array;if(M!==null){let _=M.array;p=M.version;for(let w=0,G=0;w<y;w+=3){let N=_[w+0],$=_[w+1],te=_[w+2];D[G++]=N,D[G++]=$,D[G++]=$,D[G++]=te,D[G++]=te,D[G++]=N}}else{p=m.version;for(let _=0,w=0;_<y;_+=3){let G=_+0,N=_+1,$=_+2;D[w++]=G,D[w++]=N,D[w++]=N,D[w++]=$,D[w++]=$,D[w++]=G}}v.version=p;let b=r.get(g);b&&e.remove(b),r.set(g,v)}function f(g){let M=r.get(g);if(M){let m=g.index;m!==null&&M.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function G0(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let M=0;for(let m=0;m<d;m++)M+=f[m];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function k0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Pt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function V0(i,e,t){let n=new WeakMap,s=new fn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let G=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",G)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),M===!0&&(E=3);let v=a.attributes.position.count*E,D=1;v>e.maxTextureSize&&(D=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*D*4*u),_=new Nr(b,v,D,u);_.type=Yn,_.needsUpdate=!0;let w=E*4;for(let N=0;N<u;N++){let $=m[N],te=p[N],j=y[N],pe=v*D*4*N;for(let Se=0;Se<$.count;Se++){let be=Se*w;d===!0&&(s.fromBufferAttribute($,Se),b[pe+be+0]=s.x,b[pe+be+1]=s.y,b[pe+be+2]=s.z,b[pe+be+3]=0),g===!0&&(s.fromBufferAttribute(te,Se),b[pe+be+4]=s.x,b[pe+be+5]=s.y,b[pe+be+6]=s.z,b[pe+be+7]=0),M===!0&&(s.fromBufferAttribute(j,Se),b[pe+be+8]=s.x,b[pe+be+9]=s.y,b[pe+be+10]=s.z,b[pe+be+11]=j.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new He(v,D)},n.set(a,f),a.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function H0(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var W0={[Tc]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[lo]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Cc]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function X0(i,e,t,n,s,r){let o=new ti(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new an;h.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let u=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Tt(h,u),d=new oo(-1,1,1,-1,0,1),g=null,M=null,m=!1,p,y=null,E=[],v=!1,D=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let w=0;w<E.length;w++){let G=E[w];G.setSize&&G.setSize(b,_)}},this.setEffects=function(b){E=b,v=E.length>0&&E[0].isRenderPass===!0;let _=o.width,w=o.height;E.length>0&&a===null&&(a=new ti(_,w,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new ti(_,w,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&E.some(N=>N.needsDepthTexture===!0);G!==(o.depthTexture!==null)&&(G===!0&&c===null&&(c=new Vi(_,w),r===!0&&(c.format=Pi,c.type=As)),o.dispose(),o.depthTexture=G?c:null,o.resolveDepthBuffer=G,o.storeMultisampledDepthBuffer=G);for(let N=0;N<E.length;N++){let $=E[N];$.setSize&&$.setSize(_,w),G&&$.needsDepthTexture===!0&&$.setDepthTexture&&$.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===Ii&&E.length===0)return!1;if(y=_,_!==null){let w=_.width,G=_.height;(o.width!==w||o.height!==G)&&this.setSize(w,G)}return v===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Ii,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=p,m=!0;let _=performance.now(),w=(_-D)/1e3;D=_;let G=o,N=a;for(let $=0;$<E.length;$++){let te=E[$];te.enabled!==!1&&(te.render(b,N,G,w),te.needsSwap!==!1&&(G=N,N=N===a?l:a))}if(g!==b.outputColorSpace||M!==b.toneMapping){g=b.outputColorSpace,M=b.toneMapping,u.defines={},Zt.getTransfer(g)===rn&&(u.defines.SRGB_TRANSFER="");let $=W0[M];$&&(u.defines[$]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=G.texture,b.setRenderTarget(y),b.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var cf=new qn,hf=new Vi(1,1),uf=new kr(1),ff=new Nr,df=new pa,pf=new Gr,ku=[],Vu=[],Hu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cl(i,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function q0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2fv(this.addr,e),Ln(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;i.uniform3fv(this.addr,e),Ln(t,e)}}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4fv(this.addr,e),Ln(t,e)}}function $0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,n))return;Xu.set(n),i.uniformMatrix2fv(this.addr,!1,Xu),Ln(t,n)}}function K0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,n))return;Wu.set(n),i.uniformMatrix3fv(this.addr,!1,Wu),Ln(t,n)}}function Q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,n))return;Hu.set(n),i.uniformMatrix4fv(this.addr,!1,Hu),Ln(t,n)}}function j0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2iv(this.addr,e),Ln(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3iv(this.addr,e),Ln(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4iv(this.addr,e),Ln(t,e)}}function ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2uiv(this.addr,e),Ln(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3uiv(this.addr,e),Ln(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4uiv(this.addr,e),Ln(t,e)}}function Il(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Il(hf):r=cf,t.setTexture2D(e||r,s)}function lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||df,s)}function cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Il(uf):r=pf,t.setTextureCube(e||r,s)}function hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ff,s)}function ug(i){switch(i){case 5126:return q0;case 35664:return Y0;case 35665:return Z0;case 35666:return J0;case 35674:return $0;case 35675:return K0;case 35676:return Q0;case 5124:case 35670:return j0;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}function fg(i,e){i.uniform1fv(this.addr,e)}function dg(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function pg(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function mg(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function gg(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _g(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xg(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yg(i,e){i.uniform1iv(this.addr,e)}function vg(i,e){i.uniform2iv(this.addr,e)}function Mg(i,e){i.uniform3iv(this.addr,e)}function Sg(i,e){i.uniform4iv(this.addr,e)}function bg(i,e){i.uniform1uiv(this.addr,e)}function Tg(i,e){i.uniform2uiv(this.addr,e)}function wg(i,e){i.uniform3uiv(this.addr,e)}function Ag(i,e){i.uniform4uiv(this.addr,e)}function Eg(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Il(hf):o=cf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Rg(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||df,r[o])}function Cg(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Il(uf):o=pf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Ig(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ff,r[o])}function Pg(i){switch(i){case 5126:return fg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return _g;case 35676:return xg;case 5124:case 35670:return yg;case 35667:case 35671:return vg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return Tg;case 36295:return wg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Ig}}var Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ug(t.type)}},Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pg(t.type)}},jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function qu(i,e){i.seq.push(e),i.map[e.id]=e}function Lg(i,e,t){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),o=Zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qu(t,c===void 0?new Kc(a,i,e):new Qc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new jc(a),qu(t,u)),t=u}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Lg(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Yu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dg=37297,Ng=0;function Ug(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Zu=new Ot;function Fg(i){Zt._getMatrix(Zu,Zt.workingColorSpace,i);let e=`mat3( ${Zu.elements.map(t=>t.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case rn:return[e,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ug(i.getShaderSource(e),a)}else return r}function Og(i,e){let t=Fg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bg={[Tc]:"Linear",[wc]:"Reinhard",[Ac]:"Cineon",[lo]:"ACESFilmic",[Rc]:"AgX",[Cc]:"Neutral",[Ec]:"Custom"};function zg(i,e){let t=Bg[e];return t===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tl=new W;function Gg(){Zt.getLuminanceCoefficients(Tl);let i=Tl.x.toFixed(4),e=Tl.y.toFixed(4),t=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function Vg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function yo(i){return i!==""}function $u(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ku(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(i){return i.replace(Wg,Xg)}function Xg(i,e){let t=Ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return eh(t)}var qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(i){return i.replace(qg,Yg)}function Yg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Zg={[ao]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Jg(i){return Zg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $g={[as]:"ENVMAP_MODE_REFRACTION"};function Kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$g[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qg={[bc]:"ENVMAP_BLENDING_MULTIPLY",[uu]:"ENVMAP_BLENDING_MIX",[fu]:"ENVMAP_BLENDING_ADD"};function jg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qg[i.combine]||"ENVMAP_BLENDING_NONE"}function e_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Jg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Kg(t),u=jg(t),f=kg(t),d=Vg(r),g=s.createProgram(),M,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(M=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?Ht.tonemapping_pars_fragment:"",t.toneMapping!==Ii?zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Og("linearToOutputTexel",t.outputColorSpace),Gg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),o=eh(o),o=$u(o,t),o=Ku(o,t),a=eh(a),a=$u(a,t),a=Ku(a,t),o=Qu(o),a=Qu(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+M+o,E=p+m+a,v=Yu(s,s.VERTEX_SHADER,y),D=Yu(s,s.FRAGMENT_SHADER,E);s.attachShader(g,v),s.attachShader(g,D),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(N){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(g)||"",te=s.getShaderInfoLog(v)||"",j=s.getShaderInfoLog(D)||"",pe=$.trim(),Se=te.trim(),be=j.trim(),ye=!0,we=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(ye=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,D);else{let P=Ju(s,v,"vertex"),V=Ju(s,D,"fragment");Pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+pe+`
`+P+`
`+V)}else pe!==""?Ut("WebGLProgram: Program Info Log:",pe):(Se===""||be==="")&&(we=!1);we&&(N.diagnostics={runnable:ye,programLog:pe,vertexShader:{log:Se,prefix:M},fragmentShader:{log:be,prefix:m}})}s.deleteShader(v),s.deleteShader(D),_=new pr(s,g),w=Hg(s,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(g,Dg)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ng++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=D,this}var t_=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nh(e),t.set(e,n)),n}},nh=class{constructor(e){this.id=t_++,this.code=e,this.usedTimes=0}};function n_(i){return i===ls||i===go||i===_o}function i_(i,e,t,n,s,r){let o=new Ur,a=new th,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,G,N,$,te){let j=N.fog,pe=$.geometry,Se=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,be=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ye=e.get(_.envMap||Se,be),we=f[_.type],P=n.precision;_.precision!==null&&(P=n.getMaxPrecision(_.precision),P!==_.precision&&Ut("WebGLProgram.getParameters:",_.precision,"not supported, using",P,"instead."));let V=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,ce=V!==void 0?V.length:0,Q=0;pe.morphAttributes.position!==void 0&&(Q=1),pe.morphAttributes.normal!==void 0&&(Q=2),pe.morphAttributes.color!==void 0&&(Q=3);let le,B,L,A;if(we){let ee=Di[we];le=ee.vertexShader,B=ee.fragmentShader}else{le=_.vertexShader,B=_.fragmentShader;let ee=a.getVertexShaderStage(_),Te=a.getFragmentShaderStage(_);a.update(_,ee,Te),L=ee.id,A=Te.id}let R=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),re=$.isInstancedMesh===!0,ge=$.isBatchedMesh===!0,Ee=!!_.map,ie=!!_.matcap,ue=!!ye,K=ue&&ye.isPMREMTexture===!0,ae=!!_.aoMap,X=!!_.lightMap,de=!!_.bumpMap&&_.wireframe===!1,fe=!!_.normalMap,De=!!_.displacementMap,Ce=!!_.emissiveMap,We=!!_.metalnessMap,et=!!_.roughnessMap,lt=_.anisotropy>0,q=_.clearcoat>0,Nt=_.diffuseRoughness>0,bt=_.dispersion>0,zt=_.retroreflectivity>0,Ze=_.iridescence>0,Jt=_.sheen>0,dt=_.transmission>0,St=lt&&!!_.anisotropyMap,F=q&&!!_.clearcoatMap,S=q&&!!_.clearcoatNormalMap,Me=q&&!!_.clearcoatRoughnessMap,ke=Nt&&!!_.diffuseRoughnessMap,Oe=Ze&&!!_.iridescenceMap,Ke=Ze&&!!_.iridescenceThicknessMap,je=Jt&&!!_.sheenColorMap,Ue=Jt&&!!_.sheenRoughnessMap,Re=!!_.specularMap,Xe=!!_.specularColorMap,ut=!!_.specularIntensityMap,H=dt&&!!_.transmissionMap,Ie=dt&&!!_.thicknessMap,Ge=!!_.gradientMap,Qe=!!_.alphaMap,st=_.alphaTest>0,C=!!_.alphaHash,z=!!_.extensions,I=Ii;_.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(I=i.toneMapping);let Z=K?ye.isCompressedCubeTexture?ye.image[0].mipmaps:ye.mipmaps:null,J={shaderID:we,shaderType:_.type,shaderName:_.name,vertexShader:le,fragmentShader:B,defines:_.defines,customVertexShaderID:L,customFragmentShaderID:A,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:P,batching:ge,batchingColor:ge&&$._colorsTexture!==null,instancing:re,instancingColor:re&&$.instanceColor!==null,instancingMorph:re&&$.morphTexture!==null,outputColorSpace:R===null?i.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ee,matcap:ie,envMap:ue,envMapMode:ue&&ye.mapping,envMapPMREM:K,envMapMaxLod:K?Z.length-1:null,envMapSize:K?Z[0].width:null,aoMap:ae,lightMap:X,bumpMap:de,normalMap:fe,displacementMap:De,emissiveMap:Ce,normalMapObjectSpace:fe&&_.normalMapType===mu,normalMapTangentSpace:fe&&_.normalMapType===vl,packedNormalMap:fe&&_.normalMapType===vl&&n_(_.normalMap.format),metalnessMap:We,roughnessMap:et,anisotropy:lt,anisotropyMap:St,clearcoat:q,clearcoatMap:F,clearcoatNormalMap:S,clearcoatRoughnessMap:Me,diffuseRoughness:Nt,diffuseRoughnessMap:ke,dispersion:bt,retroreflection:zt,iridescence:Ze,iridescenceMap:Oe,iridescenceThicknessMap:Ke,sheen:Jt,sheenColorMap:je,sheenRoughnessMap:Ue,specularMap:Re,specularColorMap:Xe,specularIntensityMap:ut,transmission:dt,transmissionMap:H,thicknessMap:Ie,gradientMap:Ge,opaque:_.transparent===!1&&_.blending===os&&_.alphaToCoverage===!1,alphaMap:Qe,alphaTest:st,alphaHash:C,combine:_.combine,mapUv:Ee&&d(_.map.channel),aoMapUv:ae&&d(_.aoMap.channel),lightMapUv:X&&d(_.lightMap.channel),bumpMapUv:de&&d(_.bumpMap.channel),normalMapUv:fe&&d(_.normalMap.channel),displacementMapUv:De&&d(_.displacementMap.channel),emissiveMapUv:Ce&&d(_.emissiveMap.channel),metalnessMapUv:We&&d(_.metalnessMap.channel),roughnessMapUv:et&&d(_.roughnessMap.channel),anisotropyMapUv:St&&d(_.anisotropyMap.channel),clearcoatMapUv:F&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ke&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Oe&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:je&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&d(_.sheenRoughnessMap.channel),specularMapUv:Re&&d(_.specularMap.channel),specularColorMapUv:Xe&&d(_.specularColorMap.channel),specularIntensityMapUv:ut&&d(_.specularIntensityMap.channel),transmissionMapUv:H&&d(_.transmissionMap.channel),thicknessMapUv:Ie&&d(_.thicknessMap.channel),alphaMapUv:Qe&&d(_.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(fe||lt),vertexNormals:!!pe.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!pe.attributes.uv&&(Ee||Qe),fog:!!j,useFog:_.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||pe.attributes.normal===void 0&&fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:U,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:pe.attributes.position!==void 0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Q,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:te.filter(ee=>ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:I,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&Zt.getTransfer(_.map.colorSpace)===rn,decodeVideoTextureEmissive:Ce&&_.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(_.emissiveMap.colorSpace)===rn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Et,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:z&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z&&_.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return J.vertexUv1s=l.has(1),J.vertexUv2s=l.has(2),J.vertexUv3s=l.has(3),l.clear(),J}function M(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let G in _.defines)w.push(G),w.push(_.defines[G]);return _.isRawShaderMaterial===!1&&(m(w,_),p(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function p(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let w=f[_.type],G;if(w){let N=Di[w];G=Nu.clone(N.uniforms)}else G=_.uniforms;return G}function E(_,w){let G=h.get(w);return G!==void 0?++G.usedTimes:(G=new e_(i,w,_,s),c.push(G),h.set(w,G)),G}function v(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function D(_){a.remove(_)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:y,acquireProgram:E,releaseProgram:v,releaseShaderCache:D,programs:c,dispose:b}}function s_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function r_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,M,m,p){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:m,group:p},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=o(f),y.groupOrder=M,y.renderOrder=f.renderOrder,y.z=m,y.group=p),e++,y}function l(f,d,g,M,m,p,y){y.reversedDepth===!0&&(m=-m);let E=a(f,d,g,M,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(f,d,g,M,m,p){let y=a(f,d,g,M,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||r_),n.length>1&&n.sort(d||ef),s.length>1&&s.sort(d||ef)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function o_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new tf,i.set(n,[o])):s>=r.length?(o=new tf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function a_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Rt};break;case"SpotLight":t={position:new W,direction:new W,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function l_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var c_=0;function h_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function u_(i){let e=new a_,t=l_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Gt,o=new Gt;function a(c){let h=0,u=0,f=0,d=0,g=0,M=0,m=0,p=0,y=0,E=0,v=0,D=0,b=0,_=0,w=0,G=0;c.sort(h_);for(let $=0,te=c.length;$<te;$++){let j=c[$],pe=j.color,Se=j.intensity,be=j.distance,ye=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===ls?ye=j.shadow.map.texture:ye=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)h+=pe.r*Se,u+=pe.g*Se,f+=pe.b*Se;else if(j.isSunLight){let we=e.get(j);if(we.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let P=j.shadow,V=t.get(j);V.shadowIntensity=P.intensity,V.shadowBias=P.bias,V.shadowNormalBias=P.normalBias,V.shadowRadius=P.radius,V.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=ye;let ce=P.getViewportCount();for(let Q=0;Q<ce;Q++)n.sunShadowMatrix[M+Q]=P.getMatrix(Q),n.sunShadowCascade[M+Q]=P._cascadeData[Q];M+=ce,g++}n.sun[d]=we,d++}else if(j.isDirectionalLight){let we=e.get(j);if(we.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let P=j.shadow,V=t.get(j);V.shadowIntensity=P.intensity,V.shadowBias=P.bias,V.shadowNormalBias=P.normalBias,V.shadowRadius=P.radius,V.shadowMapSize=P.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=ye,n.directionalShadowMatrix[m]=j.shadow.matrix,D++}n.directional[m]=we,m++}else if(j.isSpotLight){let we=e.get(j);we.position.setFromMatrixPosition(j.matrixWorld),we.color.copy(pe).multiplyScalar(Se),we.distance=be,we.coneCos=Math.cos(j.angle),we.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),we.decay=j.decay,n.spot[y]=we;let P=j.shadow;if(j.map&&(n.spotLightMap[w]=j.map,w++,P.updateMatrices(j),j.castShadow&&G++),n.spotLightMatrix[y]=P.matrix,j.castShadow){let V=t.get(j);V.shadowIntensity=P.intensity,V.shadowBias=P.bias,V.shadowNormalBias=P.normalBias,V.shadowRadius=P.radius,V.shadowMapSize=P.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=ye,_++}y++}else if(j.isRectAreaLight){let we=e.get(j);we.color.copy(pe).multiplyScalar(Se),we.halfWidth.set(j.width*.5,0,0),we.halfHeight.set(0,j.height*.5,0),n.rectArea[E]=we,E++}else if(j.isPointLight){let we=e.get(j);if(we.color.copy(j.color).multiplyScalar(j.intensity),we.distance=j.distance,we.decay=j.decay,j.castShadow){let P=j.shadow,V=t.get(j);V.shadowIntensity=P.intensity,V.shadowBias=P.bias,V.shadowNormalBias=P.normalBias,V.shadowRadius=P.radius,V.shadowMapSize=P.mapSize,V.shadowCameraNear=P.camera.near,V.shadowCameraFar=P.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=ye,n.pointShadowMatrix[p]=j.shadow.matrix,b++}n.point[p]=we,p++}else if(j.isHemisphereLight){let we=e.get(j);we.skyColor.copy(j.color).multiplyScalar(Se),we.groundColor.copy(j.groundColor).multiplyScalar(Se),n.hemi[v]=we,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==y||N.rectAreaLength!==E||N.hemiLength!==v||N.numSunShadows!==g||N.numDirectionalShadows!==D||N.numPointShadows!==b||N.numSpotShadows!==_||N.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=E,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-G,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=G,N.sunLength=d,N.directionalLength=m,N.pointLength=p,N.spotLength=y,N.rectAreaLength=E,N.hemiLength=v,N.numSunShadows=g,N.numDirectionalShadows=D,N.numPointShadows=b,N.numSpotShadows=_,N.numSpotMaps=w,n.version=c_++)}function l(c,h){let u=0,f=0,d=0,g=0,M=0,m=0,p=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let v=c[y];if(v.isSunLight){let D=n.sun[u];D.direction.setFromMatrixPosition(v.matrixWorld),D.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let D=n.directional[f];D.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(p),f++}else if(v.isSpotLight){let D=n.spot[g];D.position.setFromMatrixPosition(v.matrixWorld),D.position.applyMatrix4(p),D.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let D=n.rectArea[M];D.position.setFromMatrixPosition(v.matrixWorld),D.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),D.halfWidth.set(v.width*.5,0,0),D.halfHeight.set(0,v.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),M++}else if(v.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(v.matrixWorld),D.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(v.matrixWorld),D.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function nf(i){let e=new u_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function f_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nf(i),e.set(s,[a])):r>=o.length?(a=new nf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`,m_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],g_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],sf=new Gt,xo=new W,Jc=new W;function __(i,e,t){let n=new $i,s=new He,r=new He,o=new fn,a=new Sa,l=new ba,c={},h=t.maxTextureSize,u={[rs]:bn,[bn]:rs,[Et]:Et},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:d_,fragmentShader:p_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new an;g.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Tt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let p=this.type;this.render=function(b,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===qh&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let G=i.getRenderTarget(),N=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),te=i.state;te.setBlending(bs),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);let j=p!==this.type;j&&_.traverse(function(pe){pe.material&&(Array.isArray(pe.material)?pe.material.forEach(Se=>Se.needsUpdate=!0):pe.material.needsUpdate=!0)});for(let pe=0,Se=b.length;pe<Se;pe++){let be=b[pe],ye=be.shadow;if(ye===void 0){Ut("WebGLShadowMap:",be,"has no shadow.");continue}if(ye.autoUpdate===!1&&ye.needsUpdate===!1)continue;s.copy(ye.mapSize);let we=ye.getFrameExtents();s.multiply(we),r.copy(ye.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/we.x),s.x=r.x*we.x,ye.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/we.y),s.y=r.y*we.y,ye.mapSize.y=r.y));let P=i.state.buffers.depth.getReversed();if(ye.camera._reversedDepth=P,ye.map===null||j===!0){if(ye.map!==null&&(ye.map.depthTexture!==null&&(ye.map.depthTexture.dispose(),ye.map.depthTexture=null),ye.map.dispose()),this.type===fr){if(be.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ye.map=new ti(s.x,s.y,{format:ls,type:mi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),ye.map.texture.name=be.name+".shadowMap",ye.map.depthTexture=new Vi(s.x,s.y,Yn),ye.map.depthTexture.name=be.name+".shadowMapDepth",ye.map.depthTexture.format=Ai,ye.map.depthTexture.compareFunction=null,ye.map.depthTexture.minFilter=yn,ye.map.depthTexture.magFilter=yn}else be.isPointLight?(ye.map=new vo(s.x),ye.map.depthTexture=new kr(s.x,pi)):(ye.map=new ti(s.x,s.y),ye.map.depthTexture=new Vi(s.x,s.y,pi)),ye.map.depthTexture.name=be.name+".shadowMap",ye.map.depthTexture.format=Ai,this.type===ao?(ye.map.depthTexture.compareFunction=P?zc:Bc,ye.map.depthTexture.minFilter=Xn,ye.map.depthTexture.magFilter=Xn):(ye.map.depthTexture.compareFunction=null,ye.map.depthTexture.minFilter=yn,ye.map.depthTexture.magFilter=yn);ye.camera.updateProjectionMatrix()}ye.map.isWebGLCubeRenderTarget!==!0&&(ye.map.width!==s.x||ye.map.height!==s.y)&&ye.map.setSize(s.x,s.y);let V=ye.map.isWebGLCubeRenderTarget?6:ye.getViewportCount();be.isPointLight!==!0&&ye.updateMatrices(be,w);let ce=(ye.camera.layers.mask&4294967294)!==0?ye.camera.layers:w.layers;for(let Q=0;Q<V;Q++){let le=ye.getCamera(Q);if(be.isPointLight){let B=ye.camera,L=ye.matrix,A=be.distance||B.far;A!==B.far&&(B.far=A,B.updateProjectionMatrix()),xo.setFromMatrixPosition(be.matrixWorld),B.position.copy(xo),Jc.copy(B.position),Jc.add(m_[Q]),B.up.copy(g_[Q]),B.lookAt(Jc),B.updateMatrixWorld(),L.makeTranslation(-xo.x,-xo.y,-xo.z),sf.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ye._frustum.setFromProjectionMatrix(sf,B.coordinateSystem,B.reversedDepth)}if(ye.map.isWebGLCubeRenderTarget)i.setRenderTarget(ye.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(ye.map),i.clear());let B=ye.getViewport(Q);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),te.viewport(o)}n=ye.getFrustum(Q),v(_,w,le,be,ce,this.type)}ye.isPointLightShadow!==!0&&this.type===fr&&y(ye,w),ye.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(G,N,$)};function y(b,_){let w=e.update(M);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new ti(s.x,s.y,{format:ls,type:mi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,w,f,M,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,w,d,M,null)}function E(b,_,w,G){let N=null,$=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if($!==void 0)N=$;else if(N=w.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let te=N.uuid,j=_.uuid,pe=c[te];pe===void 0&&(pe={},c[te]=pe);let Se=pe[j];Se===void 0&&(Se=N.clone(),pe[j]=Se,_.addEventListener("dispose",D)),N=Se}if(N.visible=_.visible,N.wireframe=_.wireframe,G===fr?N.side=_.shadowSide!==null?_.shadowSide:_.side:N.side=_.shadowSide!==null?_.shadowSide:u[_.side],N.alphaMap=_.alphaMap,N.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,N.map=_.map,N.clipShadows=_.clipShadows,N.clippingPlanes=_.clippingPlanes,N.clipIntersection=_.clipIntersection,N.displacementMap=_.displacementMap,N.displacementScale=_.displacementScale,N.displacementBias=_.displacementBias,N.wireframeLinewidth=_.wireframeLinewidth,N.linewidth=_.linewidth,w.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let te=i.properties.get(N);te.light=w}return N}function v(b,_,w,G,N,$){if(b.visible===!1)return;if(b.layers.test(N)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&$===fr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let pe=e.update(b),Se=b.material;if(Array.isArray(Se)){let be=pe.groups;for(let ye=0,we=be.length;ye<we;ye++){let P=be[ye],V=Se[P.materialIndex];if(V&&V.visible){let ce=E(b,V,G,$);b.onBeforeShadow(i,b,_,w,pe,ce,P),i.renderBufferDirect(w,null,pe,ce,b,P),b.onAfterShadow(i,b,_,w,pe,ce,P)}}}else if(Se.visible){let be=E(b,Se,G,$);b.onBeforeShadow(i,b,_,w,pe,be,null),i.renderBufferDirect(w,null,pe,be,b,null),b.onAfterShadow(i,b,_,w,pe,be,null)}}let j=b.children;for(let pe=0,Se=j.length;pe<Se;pe++)v(j[pe],_,w,G,N,$)}function D(b){b.target.removeEventListener("dispose",D);for(let w in c){let G=c[w],N=b.target.uuid;N in G&&(G[N].dispose(),delete G[N])}}}function x_(i,e){function t(){let H=!1,Ie=new fn,Ge=null,Qe=new fn(0,0,0,0);return{setMask:function(st){Ge!==st&&!H&&(i.colorMask(st,st,st,st),Ge=st)},setLocked:function(st){H=st},setClear:function(st,C,z,I,Z){Z===!0&&(st*=I,C*=I,z*=I),Ie.set(st,C,z,I),Qe.equals(Ie)===!1&&(i.clearColor(st,C,z,I),Qe.copy(Ie))},reset:function(){H=!1,Ge=null,Qe.set(-1,0,0,0)}}}function n(){let H=!1,Ie=!1,Ge=null,Qe=null,st=null;return{setReversed:function(C){if(Ie!==C){let z=e.get("EXT_clip_control");C?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),Ie=C;let I=st;st=null,this.setClear(I)}},getReversed:function(){return Ie},setTest:function(C){C?U(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(C){Ge!==C&&!H&&(i.depthMask(C),Ge=C)},setFunc:function(C){if(Ie&&(C=wu[C]),Qe!==C){switch(C){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case oa:i.depthFunc(i.GEQUAL);break;case aa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Qe=C}},setLocked:function(C){H=C},setClear:function(C){st!==C&&(st=C,Ie&&(C=1-C),i.clearDepth(C))},reset:function(){H=!1,Ge=null,Qe=null,st=null,Ie=!1}}}function s(){let H=!1,Ie=null,Ge=null,Qe=null,st=null,C=null,z=null,I=null,Z=null;return{setTest:function(J){H||(J?U(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(J){Ie!==J&&!H&&(i.stencilMask(J),Ie=J)},setFunc:function(J,ee,Te){(Ge!==J||Qe!==ee||st!==Te)&&(i.stencilFunc(J,ee,Te),Ge=J,Qe=ee,st=Te)},setOp:function(J,ee,Te){(C!==J||z!==ee||I!==Te)&&(i.stencilOp(J,ee,Te),C=J,z=ee,I=Te)},setLocked:function(J){H=J},setClear:function(J){Z!==J&&(i.clearStencil(J),Z=J)},reset:function(){H=!1,Ie=null,Ge=null,Qe=null,st=null,C=null,z=null,I=null,Z=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],M=null,m=!1,p=null,y=null,E=null,v=null,D=null,b=null,_=null,w=new Rt(0,0,0),G=0,N=!1,$=null,te=null,j=null,pe=null,Se=null,be=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ye=!1,we=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(we=parseFloat(/^WebGL (\d)/.exec(P)[1]),ye=we>=1):P.indexOf("OpenGL ES")!==-1&&(we=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),ye=we>=2);let V=null,ce={},Q=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),B=new fn().fromArray(Q),L=new fn().fromArray(le);function A(H,Ie,Ge,Qe){let st=new Uint8Array(4),C=i.createTexture();i.bindTexture(H,C),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let z=0;z<Ge;z++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,Qe,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(Ie+z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return C}let R={};R[i.TEXTURE_2D]=A(i.TEXTURE_2D,i.TEXTURE_2D,1),R[i.TEXTURE_CUBE_MAP]=A(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[i.TEXTURE_2D_ARRAY]=A(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),R[i.TEXTURE_3D]=A(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(i.DEPTH_TEST),o.setFunc(Js),fe(!1),De(xc),U(i.CULL_FACE),X(bs);function U(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function re(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function ge(H,Ie){return H===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Ie&&f[i.READ_FRAMEBUFFER]===Ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ie),f[i.DRAW_FRAMEBUFFER]=Ie,f[i.READ_FRAMEBUFFER]=Ie,!0):f[H]===Ie?!1:(i.bindFramebuffer(H,Ie),f[H]=Ie,!0)}function Ee(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),f[H]||null}function ie(H,Ie){let Ge=g,Qe=!1;if(H){Ge=d.get(Ie),Ge===void 0&&(Ge=[],d.set(Ie,Ge));let st=H.textures;if(Ge.length!==st.length||Ge[0]!==i.COLOR_ATTACHMENT0){for(let C=0,z=st.length;C<z;C++)Ge[C]=i.COLOR_ATTACHMENT0+C;Ge.length=st.length,Qe=!0}}else Ge[0]!==i.BACK&&(Ge[0]=i.BACK,Qe=!0);Qe&&i.drawBuffers(Ge)}function ue(H){return M!==H?(i.useProgram(H),M=H,!0):!1}let K={[Ts]:i.FUNC_ADD,[Zh]:i.FUNC_SUBTRACT,[Jh]:i.FUNC_REVERSE_SUBTRACT};K[$h]=i.MIN,K[Kh]=i.MAX;let ae={[Qh]:i.ZERO,[jh]:i.ONE,[eu]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[ou]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[nu]:i.DST_ALPHA,[tu]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[ru]:i.ONE_MINUS_DST_COLOR,[iu]:i.ONE_MINUS_DST_ALPHA,[au]:i.CONSTANT_COLOR,[lu]:i.ONE_MINUS_CONSTANT_COLOR,[cu]:i.CONSTANT_ALPHA,[hu]:i.ONE_MINUS_CONSTANT_ALPHA};function X(H,Ie,Ge,Qe,st,C,z,I,Z,J){if(H===bs){m===!0&&(re(i.BLEND),m=!1);return}if(m===!1&&(U(i.BLEND),m=!0),H!==Yh){if(H!==p||J!==N){if((y!==Ts||D!==Ts)&&(i.blendEquation(i.FUNC_ADD),y=Ts,D=Ts),J)switch(H){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pt("WebGLState: Invalid blending: ",H);break}else switch(H){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",H);break}E=null,v=null,b=null,_=null,w.set(0,0,0),G=0,p=H,N=J}return}st=st||Ie,C=C||Ge,z=z||Qe,(Ie!==y||st!==D)&&(i.blendEquationSeparate(K[Ie],K[st]),y=Ie,D=st),(Ge!==E||Qe!==v||C!==b||z!==_)&&(i.blendFuncSeparate(ae[Ge],ae[Qe],ae[C],ae[z]),E=Ge,v=Qe,b=C,_=z),(I.equals(w)===!1||Z!==G)&&(i.blendColor(I.r,I.g,I.b,Z),w.copy(I),G=Z),p=H,N=!1}function de(H,Ie){H.side===Et?re(i.CULL_FACE):U(i.CULL_FACE);let Ge=H.side===bn;Ie&&(Ge=!Ge),fe(Ge),H.blending===os&&H.transparent===!1?X(bs):X(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Qe=H.stencilWrite;a.setTest(Qe),Qe&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),We(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(H){$!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),$=H)}function De(H){H!==Wh?(U(i.CULL_FACE),H!==te&&(H===xc?i.cullFace(i.BACK):H===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),te=H}function Ce(H){H!==j&&(ye&&i.lineWidth(H),j=H)}function We(H,Ie,Ge){H?(U(i.POLYGON_OFFSET_FILL),(pe!==Ie||Se!==Ge)&&(pe=Ie,Se=Ge,o.getReversed()&&(Ie=-Ie,Ge=-Ge),i.polygonOffset(Ie,Ge))):re(i.POLYGON_OFFSET_FILL)}function et(H){H?U(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function lt(H){H===void 0&&(H=i.TEXTURE0+be-1),V!==H&&(i.activeTexture(H),V=H)}function q(H,Ie,Ge){Ge===void 0&&(V===null?Ge=i.TEXTURE0+be-1:Ge=V);let Qe=ce[Ge];Qe===void 0&&(Qe={type:void 0,texture:void 0},ce[Ge]=Qe),(Qe.type!==H||Qe.texture!==Ie)&&(V!==Ge&&(i.activeTexture(Ge),V=Ge),i.bindTexture(H,Ie||R[H]),Qe.type=H,Qe.texture=Ie)}function Nt(){let H=ce[V];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(H){Pt("WebGLState:",H)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(H){Pt("WebGLState:",H)}}function Ze(){try{i.texSubImage2D(...arguments)}catch(H){Pt("WebGLState:",H)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(H){Pt("WebGLState:",H)}}function dt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Pt("WebGLState:",H)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Pt("WebGLState:",H)}}function F(){try{i.texStorage2D(...arguments)}catch(H){Pt("WebGLState:",H)}}function S(){try{i.texStorage3D(...arguments)}catch(H){Pt("WebGLState:",H)}}function Me(){try{i.texImage2D(...arguments)}catch(H){Pt("WebGLState:",H)}}function ke(){try{i.texImage3D(...arguments)}catch(H){Pt("WebGLState:",H)}}function Oe(H){return u[H]!==void 0?u[H]:i.getParameter(H)}function Ke(H,Ie){u[H]!==Ie&&(i.pixelStorei(H,Ie),u[H]=Ie)}function je(H){B.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),B.copy(H))}function Ue(H){L.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),L.copy(H))}function Re(H,Ie){let Ge=c.get(Ie);Ge===void 0&&(Ge=new WeakMap,c.set(Ie,Ge));let Qe=Ge.get(H);Qe===void 0&&(Qe=i.getUniformBlockIndex(Ie,H.name),i.uniformBlockBinding(Ie,Qe,Qe),Ge.set(H,Qe))}function Xe(H,Ie,Ge){let st=c.get(Ie).get(H);l[st]!==Ge&&(i.bindBufferBase(i.UNIFORM_BUFFER,st,Ge),l[st]=Ge)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,ce={},f={},l={},d=new WeakMap,g=[],M=null,m=!1,p=null,y=null,E=null,v=null,D=null,b=null,_=null,w=new Rt(0,0,0),G=0,N=!1,$=null,te=null,j=null,pe=null,Se=null,B.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:U,disable:re,bindFramebuffer:ge,getBoundFramebuffer:Ee,drawBuffers:ie,useProgram:ue,setBlending:X,setMaterial:de,setFlipSided:fe,setCullFace:De,setLineWidth:Ce,setPolygonOffset:We,setScissorTest:et,activeTexture:lt,bindTexture:q,unbindTexture:Nt,compressedTexImage2D:bt,compressedTexImage3D:zt,texImage2D:Me,texImage3D:ke,pixelStorei:Ke,getParameter:Oe,updateUBOMapping:Re,uniformBlockBinding:Xe,texStorage2D:F,texStorage3D:S,texSubImage2D:Ze,texSubImage3D:Jt,compressedTexSubImage2D:dt,compressedTexSubImage3D:St,scissor:je,viewport:Ue,reset:ut}}function y_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,M=new FinalizationRegistry(F=>g.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,S){return m?new OffscreenCanvas(F,S):Lr("canvas")}function y(F,S,Me){let ke=1,Oe=St(F);if((Oe.width>Me||Oe.height>Me)&&(ke=Me/Math.max(Oe.width,Oe.height)),ke<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ke=Math.floor(ke*Oe.width),je=Math.floor(ke*Oe.height);f===void 0&&(f=p(Ke,je));let Ue=S?p(Ke,je):f;return Ue.width=Ke,Ue.height=je,Ue.getContext("2d").drawImage(F,0,0,Ke,je),Ut("WebGLRenderer: Texture has been resized from ("+Oe.width+"x"+Oe.height+") to ("+Ke+"x"+je+")."),Ue}else return"data"in F&&Ut("WebGLRenderer: Image in DataTexture is too big ("+Oe.width+"x"+Oe.height+")."),F;return F}function E(F){return F.type===Yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function v(F){i.generateMipmap(F)}function D(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(F,S,Me,ke,Oe,Ke=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let je;ke&&(je=e.get("EXT_texture_norm16"),je||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ue=S;if(S===i.RED&&(Me===i.FLOAT&&(Ue=i.R32F),Me===i.HALF_FLOAT&&(Ue=i.R16F),Me===i.UNSIGNED_BYTE&&(Ue=i.R8),Me===i.UNSIGNED_SHORT&&je&&(Ue=je.R16_EXT),Me===i.SHORT&&je&&(Ue=je.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Ue=i.R8UI),Me===i.UNSIGNED_SHORT&&(Ue=i.R16UI),Me===i.UNSIGNED_INT&&(Ue=i.R32UI),Me===i.BYTE&&(Ue=i.R8I),Me===i.SHORT&&(Ue=i.R16I),Me===i.INT&&(Ue=i.R32I)),S===i.RG&&(Me===i.FLOAT&&(Ue=i.RG32F),Me===i.HALF_FLOAT&&(Ue=i.RG16F),Me===i.UNSIGNED_BYTE&&(Ue=i.RG8),Me===i.UNSIGNED_SHORT&&je&&(Ue=je.RG16_EXT),Me===i.SHORT&&je&&(Ue=je.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Ue=i.RG8UI),Me===i.UNSIGNED_SHORT&&(Ue=i.RG16UI),Me===i.UNSIGNED_INT&&(Ue=i.RG32UI),Me===i.BYTE&&(Ue=i.RG8I),Me===i.SHORT&&(Ue=i.RG16I),Me===i.INT&&(Ue=i.RG32I)),S===i.RGB_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Ue=i.RGB8UI),Me===i.UNSIGNED_SHORT&&(Ue=i.RGB16UI),Me===i.UNSIGNED_INT&&(Ue=i.RGB32UI),Me===i.BYTE&&(Ue=i.RGB8I),Me===i.SHORT&&(Ue=i.RGB16I),Me===i.INT&&(Ue=i.RGB32I)),S===i.RGBA_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Ue=i.RGBA8UI),Me===i.UNSIGNED_SHORT&&(Ue=i.RGBA16UI),Me===i.UNSIGNED_INT&&(Ue=i.RGBA32UI),Me===i.BYTE&&(Ue=i.RGBA8I),Me===i.SHORT&&(Ue=i.RGBA16I),Me===i.INT&&(Ue=i.RGBA32I)),S===i.RGB&&(Me===i.UNSIGNED_SHORT&&je&&(Ue=je.RGB16_EXT),Me===i.SHORT&&je&&(Ue=je.RGB16_SNORM_EXT),Me===i.UNSIGNED_INT_5_9_9_9_REV&&(Ue=i.RGB9_E5),Me===i.UNSIGNED_INT_10F_11F_11F_REV&&(Ue=i.R11F_G11F_B10F)),S===i.RGBA){let Re=Ke?Pr:Zt.getTransfer(Oe);Me===i.FLOAT&&(Ue=i.RGBA32F),Me===i.HALF_FLOAT&&(Ue=i.RGBA16F),Me===i.UNSIGNED_BYTE&&(Ue=Re===rn?i.SRGB8_ALPHA8:i.RGBA8),Me===i.UNSIGNED_SHORT&&je&&(Ue=je.RGBA16_EXT),Me===i.SHORT&&je&&(Ue=je.RGBA16_SNORM_EXT),Me===i.UNSIGNED_SHORT_4_4_4_4&&(Ue=i.RGBA4),Me===i.UNSIGNED_SHORT_5_5_5_1&&(Ue=i.RGB5_A1)}return(Ue===i.R16F||Ue===i.R32F||Ue===i.RG16F||Ue===i.RG32F||Ue===i.RGBA16F||Ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Ue}function _(F,S){let Me;return F?S===null||S===pi||S===As?Me=i.DEPTH24_STENCIL8:S===Yn?Me=i.DEPTH32F_STENCIL8:S===dr&&(Me=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===pi||S===As?Me=i.DEPTH_COMPONENT24:S===Yn?Me=i.DEPTH_COMPONENT32F:S===dr&&(Me=i.DEPTH_COMPONENT16),Me}function w(F,S){return E(F)===!0||F.isFramebufferTexture&&F.minFilter!==yn&&F.minFilter!==Xn?Math.log2(Math.max(S.width,S.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?S.mipmaps.length:1}function G(F){let S=new WeakRef(F);n.get(F).__ref=S,g.add(S),M.register(F,S,S)}function N(F){let S=n.get(F).__ref;S!==void 0&&(g.delete(S),M.unregister(S))}function $(F){j(F.target)}function te(F){pe(F.target)}function j(F){F.removeEventListener("dispose",$),N(F),be(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function pe(F){F.removeEventListener("dispose",te),N(F),we(F)}function Se(){for(let F of g){let S=F.deref();S!==void 0&&(S.isRenderTarget===!0?pe(S):j(S))}g.clear(),u.clear()}function be(F){let S=n.get(F);if(S.__webglInit===void 0)return;let Me=F.source,ke=d.get(Me);if(ke){let Oe=ke[S.__cacheKey];Oe.usedTimes--,Oe.usedTimes===0&&ye(F),Object.keys(ke).length===0&&d.delete(Me)}n.remove(F)}function ye(F){let S=n.get(F);i.deleteTexture(S.__webglTexture);let Me=F.source,ke=d.get(Me);delete ke[S.__cacheKey],o.memory.textures--}function we(F){let S=n.get(F);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Me=F.depthTexture;if(Me&&Me.renderTarget===F&&j(Me),F.isWebGLCubeRenderTarget)for(let Oe=0;Oe<6;Oe++){if(Array.isArray(S.__webglFramebuffer[Oe]))for(let Ke=0;Ke<S.__webglFramebuffer[Oe].length;Ke++)i.deleteFramebuffer(S.__webglFramebuffer[Oe][Ke]);else i.deleteFramebuffer(S.__webglFramebuffer[Oe]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Oe])}else{if(Array.isArray(S.__webglFramebuffer))for(let Oe=0;Oe<S.__webglFramebuffer.length;Oe++)i.deleteFramebuffer(S.__webglFramebuffer[Oe]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Oe=0;Oe<S.__webglColorRenderbuffer.length;Oe++)S.__webglColorRenderbuffer[Oe]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Oe]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ke=F.textures;for(let Oe=0,Ke=ke.length;Oe<Ke;Oe++){let je=n.get(ke[Oe]);je.__webglTexture&&(i.deleteTexture(je.__webglTexture),o.memory.textures--),n.remove(ke[Oe])}n.remove(F)}let P=0;function V(){P=0}function ce(){return P}function Q(F){P=F}function le(){let F=P;return F>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,F}function B(F){let S=[];return S.push(F.wrapS),S.push(F.wrapT),S.push(F.wrapR||0),S.push(F.magFilter),S.push(F.minFilter),S.push(F.anisotropy),S.push(F.internalFormat),S.push(F.format),S.push(F.type),S.push(F.generateMipmaps),S.push(F.mipmapsAutoUpdate),S.push(F.premultiplyAlpha),S.push(F.flipY),S.push(F.unpackAlignment),S.push(F.colorSpace),S.join()}function L(F,S){let Me=n.get(F);if(F.isVideoTexture&&Jt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Me.__version!==F.version){let ke=F.image;if(ke===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ke.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{X(Me,F,S);return}}else F.isExternalTexture&&(Me.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture,i.TEXTURE0+S)}function A(F,S){let Me=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Me.__version!==F.version){X(Me,F,S);return}else F.isExternalTexture&&(Me.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Me.__webglTexture,i.TEXTURE0+S)}function R(F,S){let Me=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Me.__version!==F.version){X(Me,F,S);return}t.bindTexture(i.TEXTURE_3D,Me.__webglTexture,i.TEXTURE0+S)}function U(F,S){let Me=n.get(F);if(F.version>0&&Me.__version!==F.version){de(Me,F,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture,i.TEXTURE0+S)}let re={[On]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},ge={[yn]:i.NEAREST,[Fa]:i.NEAREST_MIPMAP_NEAREST,[Pc]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[du]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},Ee={[_u]:i.NEVER,[Gc]:i.ALWAYS,[xu]:i.LESS,[Bc]:i.LEQUAL,[yu]:i.EQUAL,[zc]:i.GEQUAL,[vu]:i.GREATER,[Mu]:i.NOTEQUAL};function ie(F,S){let Me=S.magFilter,ke=S.minFilter;if(S.type===Yn&&S.format!==Ai&&S.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((Me!==yn||ke!==yn&&ke!==Fa)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Me=yn,ke=ke!==yn&&ke!==Xn&&S.mipmaps.length>0?Fa:yn),i.texParameteri(F,i.TEXTURE_WRAP_S,re[S.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,re[S.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,re[S.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,ge[Me]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,ge[ke]),S.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Ee[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===yn||S.minFilter!==Pc&&S.minFilter!==ws||S.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ue(F,S){let Me=!1;F.__webglInit===void 0&&(F.__webglInit=!0,S.addEventListener("dispose",$),G(S));let ke=S.source,Oe=d.get(ke);Oe===void 0&&(Oe={},d.set(ke,Oe));let Ke=B(S);if(Ke!==F.__cacheKey){Oe[Ke]===void 0&&(Oe[Ke]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Me=!0),Oe[Ke].usedTimes++;let je=Oe[F.__cacheKey];je!==void 0&&(Oe[F.__cacheKey].usedTimes--,je.usedTimes===0&&ye(S)),F.__cacheKey=Ke,F.__webglTexture=Oe[Ke].texture}return Me}function K(F,S,Me){return Math.floor(Math.floor(F/Me)/S)}function ae(F,S,Me,ke){let Ke=F.updateRanges;if(Ke.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Me,ke,S.data);else{Ke.sort((ut,H)=>ut.start-H.start);let je=0;for(let ut=1;ut<Ke.length;ut++){let H=Ke[je],Ie=Ke[ut],Ge=H.start+H.count,Qe=K(Ie.start,S.width,4),st=K(H.start,S.width,4);Ie.start<=Ge+1&&Qe===st&&K(Ie.start+Ie.count-1,S.width,4)===Qe?H.count=Math.max(H.count,Ie.start+Ie.count-H.start):(++je,Ke[je]=Ie)}Ke.length=je+1;let Ue=t.getParameter(i.UNPACK_ROW_LENGTH),Re=t.getParameter(i.UNPACK_SKIP_PIXELS),Xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ut=0,H=Ke.length;ut<H;ut++){let Ie=Ke[ut],Ge=Math.floor(Ie.start/4),Qe=Math.ceil(Ie.count/4),st=Ge%S.width,C=Math.floor(Ge/S.width),z=Qe,I=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,st),t.pixelStorei(i.UNPACK_SKIP_ROWS,C),t.texSubImage2D(i.TEXTURE_2D,0,st,C,z,I,Me,ke,S.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe)}}function X(F,S,Me){let ke=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ke=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ke=i.TEXTURE_3D);let Oe=ue(F,S),Ke=S.source;t.bindTexture(ke,F.__webglTexture,i.TEXTURE0+Me);let je=n.get(Ke);if(Ke.version!==je.__version||Oe===!0){if(t.activeTexture(i.TEXTURE0+Me),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let I=Zt.getPrimaries(Zt.workingColorSpace),Z=S.colorSpace===_i?null:Zt.getPrimaries(S.colorSpace),J=S.colorSpace===_i||I===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Re=y(S.image,!1,s.maxTextureSize);Re=dt(S,Re);let Xe=r.convert(S.format,S.colorSpace),ut=r.convert(S.type),H=b(S.internalFormat,Xe,ut,S.normalized,S.colorSpace,S.isVideoTexture);ie(ke,S);let Ie,Ge=S.mipmaps,Qe=S.isVideoTexture!==!0,st=je.__version===void 0||Oe===!0,C=Ke.dataReady,z=w(S,Re);if(S.isDepthTexture)H=_(S.format===Pi,S.type),st&&(Qe?t.texStorage2D(i.TEXTURE_2D,1,H,Re.width,Re.height):t.texImage2D(i.TEXTURE_2D,0,H,Re.width,Re.height,0,Xe,ut,null));else if(S.isDataTexture)if(Ge.length>0){Qe&&st&&t.texStorage2D(i.TEXTURE_2D,z,H,Ge[0].width,Ge[0].height);for(let I=0,Z=Ge.length;I<Z;I++)Ie=Ge[I],Qe?C&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,Ie.width,Ie.height,Xe,ut,Ie.data):t.texImage2D(i.TEXTURE_2D,I,H,Ie.width,Ie.height,0,Xe,ut,Ie.data);S.generateMipmaps=!1}else Qe?(st&&t.texStorage2D(i.TEXTURE_2D,z,H,Re.width,Re.height),C&&ae(S,Re,Xe,ut)):t.texImage2D(i.TEXTURE_2D,0,H,Re.width,Re.height,0,Xe,ut,Re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Qe&&st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,z,H,Ge[0].width,Ge[0].height,Re.depth);for(let I=0,Z=Ge.length;I<Z;I++)if(Ie=Ge[I],S.format!==gi)if(Xe!==null)if(Qe){if(C)if(S.layerUpdates.size>0){let J=Yc(Ie.width,Ie.height,S.format,S.type);for(let ee of S.layerUpdates){let Te=Ie.data.subarray(ee*J/Ie.data.BYTES_PER_ELEMENT,(ee+1)*J/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,ee,Ie.width,Ie.height,1,Xe,Te)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,Ie.width,Ie.height,Re.depth,Xe,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,I,H,Ie.width,Ie.height,Re.depth,0,Ie.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?C&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,Ie.width,Ie.height,Re.depth,Xe,ut,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,I,H,Ie.width,Ie.height,Re.depth,0,Xe,ut,Ie.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Qe&&st&&t.texStorage2D(i.TEXTURE_2D,z,H,Ge[0].width,Ge[0].height);for(let I=0,Z=Ge.length;I<Z;I++)Ie=Ge[I],S.format!==gi?Xe!==null?Qe?C&&t.compressedTexSubImage2D(i.TEXTURE_2D,I,0,0,Ie.width,Ie.height,Xe,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,I,H,Ie.width,Ie.height,0,Ie.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?C&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,Ie.width,Ie.height,Xe,ut,Ie.data):t.texImage2D(i.TEXTURE_2D,I,H,Ie.width,Ie.height,0,Xe,ut,Ie.data)}else if(S.isDataArrayTexture)if(Qe){if(st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,z,H,Re.width,Re.height,Re.depth),C)if(S.layerUpdates.size>0){let I=Yc(Re.width,Re.height,S.format,S.type);for(let Z of S.layerUpdates){let J=Re.data.subarray(Z*I/Re.data.BYTES_PER_ELEMENT,(Z+1)*I/Re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,Re.width,Re.height,1,Xe,ut,J)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,Xe,ut,Re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,H,Re.width,Re.height,Re.depth,0,Xe,ut,Re.data);else if(S.isData3DTexture)Qe?(st&&t.texStorage3D(i.TEXTURE_3D,z,H,Re.width,Re.height,Re.depth),C&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,Xe,ut,Re.data)):t.texImage3D(i.TEXTURE_3D,0,H,Re.width,Re.height,Re.depth,0,Xe,ut,Re.data);else if(S.isFramebufferTexture){if(st)if(Qe)t.texStorage2D(i.TEXTURE_2D,z,H,Re.width,Re.height);else{let I=Re.width,Z=Re.height;for(let J=0;J<z;J++)t.texImage2D(i.TEXTURE_2D,J,H,I,Z,0,Xe,ut,null),I>>=1,Z>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let I=i.canvas;if(I.getAttribute("content")!=="drawable"&&I.setAttribute("content","drawable"),Re.hasAttribute("drawable")||Re.setAttribute("drawable",""),Re.parentNode!==I){I.appendChild(Re),u.add(S),I.onpaint=Te=>{let he=Te.changedElements;for(let Be of u)he.includes(Be.image)&&(Be.needsUpdate=!0)},I.requestPaint();return}let Z;try{Z=I.getElementImageDefaultSize(Re)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;I.requestPaint();return}let J=Math.ceil(Z.width),ee=Math.ceil(Z.height);if(J===0||ee===0)return;(st||F.__width!==J||F.__height!==ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,J,ee,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=J,F.__height=ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Re,{width:J,height:ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(Qe&&st){let I=St(Ge[0]);t.texStorage2D(i.TEXTURE_2D,z,H,I.width,I.height)}for(let I=0,Z=Ge.length;I<Z;I++)Ie=Ge[I],Qe?C&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,Xe,ut,Ie):t.texImage2D(i.TEXTURE_2D,I,H,Xe,ut,Ie);S.generateMipmaps=!1}else if(Qe){if(st){let I=St(Re);t.texStorage2D(i.TEXTURE_2D,z,H,I.width,I.height)}C&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe,ut,Re)}else t.texImage2D(i.TEXTURE_2D,0,H,Xe,ut,Re);E(S)&&S.mipmapsAutoUpdate===!0&&v(ke),je.__version=Ke.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function de(F,S,Me){if(S.image.length!==6)return;let ke=ue(F,S),Oe=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Me);let Ke=n.get(Oe);if(Oe.version!==Ke.__version||ke===!0){t.activeTexture(i.TEXTURE0+Me);let je=Zt.getPrimaries(Zt.workingColorSpace),Ue=S.colorSpace===_i?null:Zt.getPrimaries(S.colorSpace),Re=S.colorSpace===_i||je===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Xe=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,H=[];for(let ee=0;ee<6;ee++)!Xe&&!ut?H[ee]=y(S.image[ee],!0,s.maxCubemapSize):H[ee]=ut?S.image[ee].image:S.image[ee],H[ee]=dt(S,H[ee]);let Ie=H[0],Ge=r.convert(S.format,S.colorSpace),Qe=r.convert(S.type),st=b(S.internalFormat,Ge,Qe,S.normalized,S.colorSpace),C=S.isVideoTexture!==!0,z=Ke.__version===void 0||ke===!0,I=Oe.dataReady,Z=w(S,Ie);ie(i.TEXTURE_CUBE_MAP,S);let J;if(S.isDepthTexture){if(st=_(S.format===Pi,S.type),z)if(C)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,st,Ie.width,Ie.height);else for(let ee=0;ee<6;ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,st,Ie.width,Ie.height,0,Ge,Qe,null)}else if(Xe){C&&z&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,st,Ie.width,Ie.height);for(let ee=0;ee<6;ee++){J=H[ee].mipmaps;for(let Te=0;Te<J.length;Te++){let he=J[Te];S.format!==gi?Ge!==null?C?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,he.width,he.height,Ge,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,st,he.width,he.height,0,he.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,he.width,he.height,Ge,Qe,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,st,he.width,he.height,0,Ge,Qe,he.data)}}}else{if(J=S.mipmaps,C&&z){J.length>0&&Z++;let ee=St(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,st,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ut){C?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,H[ee].width,H[ee].height,Ge,Qe,H[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,st,H[ee].width,H[ee].height,0,Ge,Qe,H[ee].data);for(let Te=0;Te<J.length;Te++){let Be=J[Te].image[ee].image;C?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,Be.width,Be.height,Ge,Qe,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,st,Be.width,Be.height,0,Ge,Qe,Be.data)}}else{C?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ge,Qe,H[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,st,Ge,Qe,H[ee]);for(let Te=0;Te<J.length;Te++){let he=J[Te];C?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,Ge,Qe,he.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,st,Ge,Qe,he.image[ee])}}}E(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Ke.__version=Oe.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function fe(F,S,Me,ke,Oe,Ke){let je=r.convert(Me.format,Me.colorSpace),Ue=r.convert(Me.type),Re=b(Me.internalFormat,je,Ue,Me.normalized,Me.colorSpace),Xe=n.get(S),ut=n.get(Me);if(ut.__renderTarget=S,!Xe.__hasExternalTextures){let H=Math.max(1,S.width>>Ke),Ie=Math.max(1,S.height>>Ke);Oe===i.TEXTURE_3D||Oe===i.TEXTURE_2D_ARRAY?t.texImage3D(Oe,Ke,Re,H,Ie,S.depth,0,je,Ue,null):t.texImage2D(Oe,Ke,Re,H,Ie,0,je,Ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ze(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,Oe,ut.__webglTexture,0,zt(S)):(Oe===i.TEXTURE_2D||Oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ke,Oe,ut.__webglTexture,Ke),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(F,S,Me){if(i.bindRenderbuffer(i.RENDERBUFFER,F),S.depthBuffer){let ke=S.depthTexture,Oe=ke&&ke.isDepthTexture?ke.type:null,Ke=_(S.stencilBuffer,Oe),je=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ze(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),Ke,S.width,S.height):Me?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),Ke,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ke,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,je,i.RENDERBUFFER,F)}else{let ke=S.textures;for(let Oe=0;Oe<ke.length;Oe++){let Ke=ke[Oe],je=r.convert(Ke.format,Ke.colorSpace),Ue=r.convert(Ke.type),Re=b(Ke.internalFormat,je,Ue,Ke.normalized,Ke.colorSpace);Ze(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),Re,S.width,S.height):Me?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),Re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Re,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(F,S,Me){let ke=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Oe=n.get(S.depthTexture);Oe.__renderTarget=S;let Ke=ke?S.depthTexture.image[0]:S.depthTexture.image;(!Oe.__webglTexture||Ke.width!==S.width||Ke.height!==S.height)&&(Ke.width=S.width,Ke.height=S.height,S.depthTexture.needsUpdate=!0),ke?U(S.depthTexture,0):L(S.depthTexture,0);let je=Oe.__webglTexture,Ue=zt(S),Re=ke?i.TEXTURE_CUBE_MAP_POSITIVE_X+Me:i.TEXTURE_2D,Xe=S.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ai)Ze(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xe,Re,je,0,Ue):i.framebufferTexture2D(i.FRAMEBUFFER,Xe,Re,je,0);else if(S.depthTexture.format===Pi)Ze(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xe,Re,je,0,Ue):i.framebufferTexture2D(i.FRAMEBUFFER,Xe,Re,je,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(F){let S=n.get(F),Me=F.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==F.depthTexture){let ke=F.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ke){let Oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ke.removeEventListener("dispose",Oe)};ke.addEventListener("dispose",Oe),S.__depthDisposeCallback=Oe}S.__boundDepthTexture=ke}if(F.depthTexture&&!S.__autoAllocateDepthBuffer)if(Me)for(let ke=0;ke<6;ke++)Ce(S.__webglFramebuffer[ke],F,ke);else F.texture.mipmaps.length>0?Ce(S.__webglFramebuffer[0],F,0):Ce(S.__webglFramebuffer,F,0);else if(Me){S.__webglDepthbuffer=[];for(let ke=0;ke<6;ke++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ke]),S.__webglDepthbuffer[ke]===void 0)S.__webglDepthbuffer[ke]=i.createRenderbuffer(),De(S.__webglDepthbuffer[ke],F,!1);else{let Oe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ke=S.__webglDepthbuffer[ke];i.bindRenderbuffer(i.RENDERBUFFER,Ke),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,Ke)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),De(S.__webglDepthbuffer,F,!1);else{let Oe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ke=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ke),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,Ke)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(F,S,Me){let ke=n.get(F);S!==void 0&&fe(ke.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Me!==void 0&&We(F)}function lt(F){let S=F.texture,Me=n.get(F),ke=n.get(S);F.addEventListener("dispose",te),G(F);let Oe=F.textures,Ke=F.isWebGLCubeRenderTarget===!0,je=Oe.length>1;if(je||(ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture()),ke.__version=S.version,o.memory.textures++),Ke){Me.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(S.mipmaps.length>0){Me.__webglFramebuffer[Ue]=[];for(let Re=0;Re<S.mipmaps.length;Re++)Me.__webglFramebuffer[Ue][Re]=i.createFramebuffer()}else Me.__webglFramebuffer[Ue]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Me.__webglFramebuffer=[];for(let Ue=0;Ue<S.mipmaps.length;Ue++)Me.__webglFramebuffer[Ue]=i.createFramebuffer()}else Me.__webglFramebuffer=i.createFramebuffer();if(je)for(let Ue=0,Re=Oe.length;Ue<Re;Ue++){let Xe=n.get(Oe[Ue]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Ze(F)===!1){Me.__webglMultisampledFramebuffer=i.createFramebuffer(),Me.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Oe.length;Ue++){let Re=Oe[Ue];Me.__webglColorRenderbuffer[Ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ue]);let Xe=r.convert(Re.format,Re.colorSpace),ut=r.convert(Re.type),H=b(Re.internalFormat,Xe,ut,Re.normalized,Re.colorSpace,F.isXRRenderTarget===!0),Ie=zt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,H,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Me.__webglDepthRenderbuffer=i.createRenderbuffer(),De(Me.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ke){t.bindTexture(i.TEXTURE_CUBE_MAP,ke.__webglTexture),ie(i.TEXTURE_CUBE_MAP,S);for(let Ue=0;Ue<6;Ue++)if(S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)fe(Me.__webglFramebuffer[Ue][Re],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Re);else fe(Me.__webglFramebuffer[Ue],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);E(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(je){for(let Ue=0,Re=Oe.length;Ue<Re;Ue++){let Xe=Oe[Ue],ut=n.get(Xe),H=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(H=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,ut.__webglTexture),ie(H,Xe),fe(Me.__webglFramebuffer,F,Xe,i.COLOR_ATTACHMENT0+Ue,H,0),E(Xe)&&v(H)}t.unbindTexture()}else{let Ue=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ue=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ue,ke.__webglTexture),ie(Ue,S),S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)fe(Me.__webglFramebuffer[Re],F,S,i.COLOR_ATTACHMENT0,Ue,Re);else fe(Me.__webglFramebuffer,F,S,i.COLOR_ATTACHMENT0,Ue,0);E(S)?v(Ue):S.mipmaps.length>0&&i.texParameteri(Ue,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&We(F)}function q(F){let S=F.textures;for(let Me=0,ke=S.length;Me<ke;Me++){let Oe=S[Me];if(E(Oe)&&Oe.mipmapsAutoUpdate===!0){let Ke=D(F),je=n.get(Oe).__webglTexture;t.bindTexture(Ke,je),v(Ke),t.unbindTexture()}}}let Nt=[];function bt(F){if(F.samples>0){if(Ze(F)===!1){let S=F.textures,Me=F.width,ke=F.height,Oe=i.COLOR_BUFFER_BIT,Ke=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,je=n.get(F),Ue=S.length>1;if(Ue)for(let Xe=0;Xe<S.length;Xe++)t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Xe=0;Xe<S.length;Xe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Oe|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Oe|=i.STENCIL_BUFFER_BIT)),Ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,je.__webglColorRenderbuffer[Xe]);let ut=n.get(S[Xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,Me,ke,0,0,Me,ke,Oe,i.NEAREST),l===!0&&(Nt.length=0,Nt.push(i.COLOR_ATTACHMENT0+Xe),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Nt.push(Ke),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ue)for(let Xe=0;Xe<S.length;Xe++){t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,je.__webglColorRenderbuffer[Xe]);let ut=n.get(S[Xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,ut,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let S=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function zt(F){return Math.min(s.maxSamples,F.samples)}function Ze(F){let S=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Jt(F){let S=o.render.frame;h.get(F)!==S&&(h.set(F,S),F.update())}function dt(F,S){let Me=F.colorSpace,ke=F.format,Oe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Me!==Ir&&Me!==_i&&(Zt.getTransfer(Me)===rn?(ke!==gi||Oe!==Kn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",Me)),S}function St(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=V,this.getTextureUnits=ce,this.setTextureUnits=Q,this.setTexture2D=L,this.setTexture2DArray=A,this.setTexture3D=R,this.setTextureCube=U,this.rebindTextures=et,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ze,this.dispose=Se}function v_(i,e){function t(n,s=_i){let r,o=Zt.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lc)return i.BYTE;if(n===Dc)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Oa)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Fc)return i.ALPHA;if(n===Oc)return i.RGB;if(n===gi)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Ga)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===Ha)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===rn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===Ya)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===go||n===ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===Ja)return o===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ka)return r.COMPRESSED_R11_EAC;if(n===Qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return o===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===xl||n===_o||n===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ai({vertexShader:M_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends Ei{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,M=typeof XRWebGLBinding<"u",m=new ih,p={},y=t.getContextAttributes(),E=null,v=null,D=[],b=[],_=new He,w=null,G=null,N=new Wn;N.viewport=new fn;let $=new Wn;$.viewport=new fn;let te=[N,$],j=new Ua,pe=null,Se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let L=D[B];return L===void 0&&(L=new js,D[B]=L),L.getTargetRaySpace()},this.getControllerGrip=function(B){let L=D[B];return L===void 0&&(L=new js,D[B]=L),L.getGripSpace()},this.getHand=function(B){let L=D[B];return L===void 0&&(L=new js,D[B]=L),L.getHandSpace()};function be(B){let L=b.indexOf(B.inputSource);if(L===-1)return;let A=D[L];A!==void 0&&(A.update(B.inputSource,B.frame,c||o),A.dispatchEvent({type:B.type,data:B.inputSource}))}function ye(){s.removeEventListener("select",be),s.removeEventListener("selectstart",be),s.removeEventListener("selectend",be),s.removeEventListener("squeeze",be),s.removeEventListener("squeezestart",be),s.removeEventListener("squeezeend",be),s.removeEventListener("end",ye),s.removeEventListener("inputsourceschange",we);for(let B=0;B<D.length;B++){let L=b[B];L!==null&&(b[B]=null,D[B].disconnect(L))}pe=null,Se=null,m.reset();for(let B in p)delete p[B];if(e.setRenderTarget(E),d=null,f=null,u=null,s=null,v=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),G!==null){let B=G.camera;B.fov=G.fov,B.zoom=G.zoom,B.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",be),s.addEventListener("selectstart",be),s.addEventListener("selectend",be),s.addEventListener("squeeze",be),s.addEventListener("squeezestart",be),s.addEventListener("squeezeend",be),s.addEventListener("end",ye),s.addEventListener("inputsourceschange",we),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let A=null,R=null,U=null;y.depth&&(U=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,A=y.stencil?Pi:Ai,R=y.stencil?As:pi);let re={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ti(f.textureWidth,f.textureHeight,{format:gi,type:Kn,depthTexture:new Vi(f.textureWidth,f.textureHeight,R,void 0,void 0,void 0,void 0,void 0,void 0,A),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let A={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,A),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ti(d.framebufferWidth,d.framebufferHeight,{format:gi,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function we(B){for(let L=0;L<B.removed.length;L++){let A=B.removed[L],R=b.indexOf(A);R>=0&&(b[R]=null,D[R].disconnect(A))}for(let L=0;L<B.added.length;L++){let A=B.added[L],R=b.indexOf(A);if(R===-1){for(let re=0;re<D.length;re++)if(re>=b.length){b.push(A),R=re;break}else if(b[re]===null){b[re]=A,R=re;break}if(R===-1)break}let U=D[R];U&&U.connect(A)}}function P(B,L){L===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(L.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let L=B.near,A=B.far;m.texture!==null&&(m.depthNear>0&&(L=m.depthNear),m.depthFar>0&&(A=m.depthFar)),j.near=$.near=N.near=L,j.far=$.far=N.far=A,(pe!==j.near||Se!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),pe=j.near,Se=j.far),j.layers.mask=B.layers.mask|6,N.layers.mask=j.layers.mask&-5,$.layers.mask=j.layers.mask&-3;let R=B.parent,U=j.cameras;P(j,R);for(let re=0;re<U.length;re++)P(U[re],R);j.projectionMatrix.copy(N.projectionMatrix),j.projectionMatrixInverse.copy(N.projectionMatrixInverse),G===null&&B.isPerspectiveCamera&&(G={camera:B,fov:B.fov,zoom:B.zoom}),V(B,j,R)};function V(B,L,A){A===null?B.matrix.copy(L.matrixWorld):(B.matrix.copy(A.matrixWorld),B.matrix.invert(),B.matrix.multiply(L.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(L.projectionMatrix),B.projectionMatrixInverse.copy(L.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ua*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(B){return p[B]};let ce=null;function Q(B,L){if(h=L.getViewerPose(c||o),g=L,h!==null){let A=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let R=!1;A.length!==j.cameras.length&&(j.cameras.length=0,R=!0);for(let Ee=0;Ee<A.length;Ee++){let ie=A[Ee],ue=null;if(d!==null)ue=d.getViewport(ie);else{let ae=u.getViewSubImage(f,ie);ue=ae.viewport,Ee===0&&(e.setRenderTargetTextures(v,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(v))}let K=te[Ee];K===void 0&&(K=new Wn,K.layers.enable(Ee),K.viewport=new fn,te[Ee]=K),K.matrix.fromArray(ie.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ie.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ue.x,ue.y,ue.width,ue.height),Ee===0&&(j.matrix.copy(K.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),R===!0&&j.cameras.push(K)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let Ee=u.getDepthInformation(A[0]);Ee&&Ee.isValid&&Ee.texture&&m.init(Ee,s.renderState)}if(U&&U.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let Ee=0;Ee<A.length;Ee++){let ie=A[Ee].camera;if(ie){let ue=p[ie];ue||(ue=new Vr,p[ie]=ue);let K=u.getCameraImage(ie);ue.sourceTexture=K}}}}for(let A=0;A<D.length;A++){let R=b[A],U=D[A];R!==null&&U!==void 0&&U.update(R,L,c||o)}ce&&ce(B,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),g=null}let le=new rf;le.setAnimationLoop(Q),this.setAnimationLoop=function(B){ce=B},this.dispose=function(){}}},b_=new Gt,mf=new Ot;mf.set(-1,0,0,0,1,0,0,0,1);function T_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,E,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),E=y.envMap,v=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w_(i,e,t,n){let s={},r={};function o(y,E){let v=E.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,E){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let D=E.program;n.updateUBOMapping(y,D);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let E=i.createBuffer(),v=y.__size,D=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,D),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],v=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,_=v.length;b<_;b++){let w=v[b];if(Array.isArray(w))for(let G=0,N=w.length;G<N;G++)h(w[G],b,G,D);else h(w,b,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,v,D){if(f(y,E,v,D)===!0){let b=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let G=0;G<_.length;G++){let N=_[G],$=M(N,!0);u(N,y.__data,w),w+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,E,v){typeof y=="number"||typeof y=="boolean"?E[v]=y:y.isMatrix3?(E[v]=y.elements[0],E[v+1]=y.elements[1],E[v+2]=y.elements[2],E[v+3]=0,E[v+4]=y.elements[3],E[v+5]=y.elements[4],E[v+6]=y.elements[5],E[v+7]=0,E[v+8]=y.elements[6],E[v+9]=y.elements[7],E[v+10]=y.elements[8],E[v+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-v),v):y.toArray(E,v)}function f(y,E,v,D){let b=y.value,_=E+"_"+v;if(Array.isArray(b)){D[_]===void 0&&(D[_]=[]);let w=D[_],G=!1;for(let N=0;N<b.length;N++)d(b[N],w,N)===!0&&(G=!0);return G}return d(b,D,_)}function d(y,E,v){if(E[v]===void 0)return typeof y=="number"||typeof y=="boolean"?E[v]=y:ArrayBuffer.isView(y)?E[v]=y.slice():E[v]=y.clone(),!0;{let D=E[v];if(typeof y=="number"||typeof y=="boolean"){if(D!==y)return E[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(D.equals(y)===!1)return D.copy(y),!0}}return!1}function g(y){let E=y.uniforms,v=0,D=16;for(let _=0,w=E.length;_<w;_++){let G=Array.isArray(E[_])?E[_]:[E[_]];for(let N=0,$=G.length;N<$;N++){let te=G[N],j=Array.isArray(te.value)?te.value:[te.value],pe=Array.isArray(E[_])||Array.isArray(te.value),Se=v;for(let ye=0,we=j.length;ye<we;ye++){let P=j[ye],V=M(P,pe),ce=v%D,Q=ce%V.boundary,le=ce+Q;v+=Q,le!==0&&D-le<V.storage&&(v+=D-le),ye===0&&(Se=v),v+=V.storage}let be=te.type==="int"?Int32Array:te.type==="uint"?Uint32Array:Float32Array;te.__data=new be((v-Se)/Float32Array.BYTES_PER_ELEMENT),te.__offset=Se}}let b=v%D;return b>0&&(v+=D-b),y.__size=v,y.__cache={},this}function M(y,E){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let E=y.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function E_(){return Li===null&&(Li=new zr(A_,16,16,ls,mi),Li.name="DFG_LUT",Li.minFilter=Xn,Li.magFilter=Xn,Li.wrapS=bi,Li.wrapT=bi,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Rl=class{constructor(e={}){let{canvas:t=Su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Kn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let M=d,m=new Set([Ha,Va,ka]),p=new Set([Kn,pi,dr,As,Ba,za]),y=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,b=null,_=[],w=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,$=!1,te=null,j=null,pe=null,Se=null;this._outputColorSpace=Bn;let be=0,ye=0,we=null,P=-1,V=null,ce=new fn,Q=new fn,le=null,B=new Rt(0),L=0,A=t.width,R=t.height,U=1,re=null,ge=null,Ee=new fn(0,0,A,R),ie=new fn(0,0,A,R),ue=!1,K=new $i,ae=new ma,X=!1,de=!1,fe=new Gt,De=new W,Ce=new fn,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function lt(){return we===null?U:1}let q=n;function Nt(T,ne){return t.getContext(T,ne)}let bt,zt,Ze,Jt,dt,St,F,S,Me,ke,Oe,Ke,je,Ue,Re,Xe,ut,H,Ie,Ge,Qe,st,C;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",J,!1),t.addEventListener("webglcontextcreationerror",ee,!1),q===null){let ne="webgl2";if(q=Nt(ne,T),q===null)throw Nt(ne)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}z()}catch(T){throw t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Pt("WebGLRenderer: "+T.message),T}function z(){bt=new B0(q),bt.init(),Qe=new v_(q,bt),zt=new E0(q,bt,e,Qe),Ze=new x_(q,bt),zt.reversedDepthBuffer&&f&&Ze.buffers.depth.setReversed(!0),j=q.createFramebuffer(),pe=q.createFramebuffer(),Se=q.createFramebuffer(),Jt=new k0(q),dt=new s_,St=new y_(q,bt,Ze,dt,zt,Qe,Jt),F=new O0(N),S=new Gd(q),st=new w0(q,S),Me=new z0(q,S,Jt,st),ke=new H0(q,Me,S,st,Jt),H=new V0(q,zt,St),Re=new R0(dt),Oe=new i_(N,F,bt,zt,st,Re),Ke=new T_(N,dt),je=new o_,Ue=new f_(bt),ut=new T0(N,F,Ze,ke,g,l),Xe=new __(N,ke,zt),C=new w_(q,Jt,zt,Ze),Ie=new A0(q,bt,Jt),Ge=new G0(q,bt,Jt),Jt.programs=Oe.programs,N.capabilities=zt,N.extensions=bt,N.properties=dt,N.renderLists=je,N.shadowMap=Xe,N.state=Ze,N.info=Jt}M!==Kn&&(G=new X0(M,t.width,t.height,a,s,r));let I=new sh(N,q);this.xr=I,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let T=bt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=bt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(T){T===void 0||T===U||(U=T,this.setSize(A,R,!1))},this.getSize=function(T){return T.set(A,R)},this.setSize=function(T,ne,Ae=!0){if(I.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}A=T,R=ne,t.width=Math.floor(T*U),t.height=Math.floor(ne*U),Ae===!0&&(t.style.width=T+"px",t.style.height=ne+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,T,ne)},this.getDrawingBufferSize=function(T){return T.set(A*U,R*U).floor()},this.setDrawingBufferSize=function(T,ne,Ae){A=T,R=ne,U=Ae,t.width=Math.floor(T*Ae),t.height=Math.floor(ne*Ae),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,T,ne)},this.setEffects=function(T){if(M===Kn){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let ne=0;ne<T.length;ne++)if(T[ne].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ce)},this.getViewport=function(T){return T.copy(Ee)},this.setViewport=function(T,ne,Ae,ve){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,ne,Ae,ve),Ze.viewport(ce.copy(Ee).multiplyScalar(lt()).round())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,ne,Ae,ve){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,ne,Ae,ve),Ze.scissor(Q.copy(ie).multiplyScalar(lt()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){Ze.setScissorTest(ue=T)},this.setOpaqueSort=function(T){re=T},this.setTransparentSort=function(T){ge=T},this.getClearColor=function(T){return T.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(T=!0,ne=!0,Ae=!0){let ve=0;if(T){let _e=!1;if(we!==null){let Je=we.texture.format;_e=m.has(Je)}if(_e){let Je=we.texture.type,ft=p.has(Je),nt=ut.getClearColor(),ot=ut.getClearAlpha(),vt=nt.r,Ct=nt.g,Vt=nt.b;ft?(y[0]=vt,y[1]=Ct,y[2]=Vt,y[3]=ot,q.clearBufferuiv(q.COLOR,0,y)):(E[0]=vt,E[1]=Ct,E[2]=Vt,E[3]=ot,q.clearBufferiv(q.COLOR,0,E))}else ve|=q.COLOR_BUFFER_BIT}ne&&(ve|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ae&&(ve|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ve!==0&&q.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),te=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),G!==null&&G.dispose(),ut.dispose(),je.dispose(),Ue.dispose(),St.dispose(),dt.dispose(),F.dispose(),ke.dispose(),Me.dispose(),st.dispose(),C.dispose(),Oe.dispose(),I.dispose(),I.removeEventListener("sessionstart",at),I.removeEventListener("sessionend",Fe),it.stop()};function Z(T){T.preventDefault(),Dr("WebGLRenderer: Context Lost."),$=!0}function J(){Dr("WebGLRenderer: Context Restored."),$=!1;let T=Jt.autoReset,ne=Xe.enabled,Ae=Xe.autoUpdate,ve=Xe.needsUpdate,_e=Xe.type;z(),Jt.autoReset=T,Xe.enabled=ne,Xe.autoUpdate=Ae,Xe.needsUpdate=ve,Xe.type=_e}function ee(T){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Te(T){let ne=T.target;ne.removeEventListener("dispose",Te),he(ne)}function he(T){Be(T),dt.remove(T)}function Be(T){let ne=dt.get(T).programs;ne!==void 0&&(ne.forEach(function(Ae){Oe.releaseProgram(Ae)}),(T.isShaderMaterial||T.isNodeMaterial)&&Oe.releaseShaderCache(T))}this.renderBufferDirect=function(T,ne,Ae,ve,_e,Je){ne===null&&(ne=We);let ft=_e.isMesh&&_e.matrixWorld.determinantAffine()<0,nt=Mn(T,ne,Ae,ve,_e);Ze.setMaterial(ve,ft);let ot=Ae.index,vt=1;if(ve.wireframe===!0){if(ot=Me.getWireframeAttribute(Ae),ot===void 0)return;vt=2}let Ct=Ae.drawRange,Vt=Ae.attributes.position,xt=Ct.start*vt,Bt=(Ct.start+Ct.count)*vt;Je!==null&&(xt=Math.max(xt,Je.start*vt),Bt=Math.min(Bt,(Je.start+Je.count)*vt)),ot!==null?(xt=Math.max(xt,0),Bt=Math.min(Bt,ot.count)):Vt!=null&&(xt=Math.max(xt,0),Bt=Math.min(Bt,Vt.count));let pn=Bt-xt;if(pn<0||pn===1/0)return;st.setup(_e,ve,nt,Ae,ot);let sn,$t=Ie;if(ot!==null&&(sn=S.get(ot),$t=Ge,$t.setIndex(sn)),_e.isMesh)ve.wireframe===!0?(Ze.setLineWidth(ve.wireframeLinewidth*lt()),$t.setMode(q.LINES)):$t.setMode(q.TRIANGLES);else if(_e.isLine){let Sn=ve.linewidth;Sn===void 0&&(Sn=1),Ze.setLineWidth(Sn*lt()),_e.isLineSegments?$t.setMode(q.LINES):_e.isLineLoop?$t.setMode(q.LINE_LOOP):$t.setMode(q.LINE_STRIP)}else _e.isPoints?$t.setMode(q.POINTS):_e.isSprite&&$t.setMode(q.TRIANGLES);if(_e.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))$t.renderMultiDraw(_e._multiDrawStarts,_e._multiDrawCounts,_e._multiDrawCount);else{let Sn=_e._multiDrawStarts,_t=_e._multiDrawCounts,Nn=_e._multiDrawCount,Yt=ot?S.get(ot).bytesPerElement:1,qt=dt.get(ve).currentProgram.getUniforms();for(let Rn=0;Rn<Nn;Rn++)qt.setValue(q,"_gl_DrawID",Rn),$t.render(Sn[Rn]/Yt,_t[Rn])}else if(_e.isInstancedMesh)$t.renderInstances(xt,pn,_e.count);else if(Ae.isInstancedBufferGeometry){let Sn=Ae._maxInstanceCount!==void 0?Ae._maxInstanceCount:1/0,_t=Math.min(Ae.instanceCount,Sn);$t.renderInstances(xt,pn,_t)}else $t.render(xt,pn)};function Ye(T,ne,Ae,ve){te!==null&&T.isNodeMaterial&&te.setObject(ve,T),X===!0&&Re.setState(T,Ae,!1),T.transparent===!0&&T.side===Et&&T.forceSinglePass===!1?(T.side=bn,T.needsUpdate=!0,hn(T,ne,ve),T.side=rs,T.needsUpdate=!0,hn(T,ne,ve),T.side=Et):hn(T,ne,ve)}this.compile=function(T,ne,Ae=null){Ae===null&&(Ae=T),te!==null&&te.renderStart(T,ne,Ae),b=Ue.get(Ae),b.init(ne),w.push(b),Ae.traverseVisible(function(_e){_e.isLight&&_e.layers.test(ne.layers)&&(b.pushLight(_e),_e.castShadow&&b.pushShadow(_e))}),T!==Ae&&T.traverseVisible(function(_e){_e.isLight&&_e.layers.test(ne.layers)&&(b.pushLight(_e),_e.castShadow&&b.pushShadow(_e))}),b.setupLights(),te!==null&&te.updateLights(b.state.lightsArray),de=this.localClippingEnabled,X=Re.init(this.clippingPlanes,de),X===!0&&Re.setGlobalState(this.clippingPlanes,ne),te!==null&&Xe.render(b.state.shadowsArray,Ae,ne);let ve=new Set;return T.traverse(function(_e){if(!(_e.isMesh||_e.isPoints||_e.isLine||_e.isSprite))return;let Je=_e.material;if(Je)if(Array.isArray(Je))for(let ft=0;ft<Je.length;ft++){let nt=Je[ft];Ye(nt,Ae,ne,_e),ve.add(nt)}else Ye(Je,Ae,ne,_e),ve.add(Je)}),b=w.pop(),te!==null&&te.renderEnd(),ve},this.compileAsync=function(T,ne,Ae=null){let ve=this.compile(T,ne,Ae);return new Promise(_e=>{function Je(){if(ve.forEach(function(ft){let ot=dt.get(ft).currentProgram;(ot===void 0||ot.isReady())&&ve.delete(ft)}),ve.size===0){_e(T);return}setTimeout(Je,10)}bt.get("KHR_parallel_shader_compile")!==null?Je():setTimeout(Je,10)})};let ze=null;function ht(T){ze&&ze(T)}function at(){it.stop()}function Fe(){it.start()}let it=new rf;it.setAnimationLoop(ht),typeof self<"u"&&it.setContext(self),this.setAnimationLoop=function(T){ze=T,I.setAnimationLoop(T),T===null?it.stop():it.start()},I.addEventListener("sessionstart",at),I.addEventListener("sessionend",Fe),this.render=function(T,ne){if(ne!==void 0&&ne.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;te!==null&&te.renderStart(T,ne);let Ae=I.enabled===!0&&I.isPresenting===!0,ve=G!==null&&(we===null||Ae)&&G.begin(N,we);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(I.cameraAutoUpdate===!0&&I.updateCamera(ne),ne=I.getCamera()),T.isScene===!0&&T.onBeforeRender(N,T,ne,we),b=Ue.get(T,w.length),b.init(ne),b.state.textureUnits=St.getTextureUnits(),w.push(b),fe.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),ne.isArrayCamera?ae.setFromArrayCamera(ne):K.setFromProjectionMatrix(fe,oi,ne.reversedDepth),de=this.localClippingEnabled,X=Re.init(this.clippingPlanes,de),D=je.get(T,_.length),D.init(),_.push(D),this.info.render.frame++,I.enabled===!0&&I.isPresenting===!0){let ft=N.xr.getDepthSensingMesh();ft!==null&&yt(ft,ne,-1/0,N.sortObjects)}yt(T,ne,0,N.sortObjects),D.finish(),te!==null&&te.updateLights(b.state.lightsArray),N.sortObjects===!0&&D.sort(re,ge),et=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,et&&ut.addToRenderList(D,T),this.info.autoReset===!0&&this.info.reset(),X===!0&&Re.beginShadows();let _e=b.state.shadowsArray;if(Xe.render(_e,T,ne),X===!0&&Re.endShadows(),(ve&&G.hasRenderPass())===!1){let ft=D.opaque,nt=D.transmissive;if(b.setupLights(),ne.isArrayCamera){let ot=ne.cameras;if(nt.length>0)for(let vt=0,Ct=ot.length;vt<Ct;vt++){let Vt=ot[vt];mt(ft,nt,T,Vt)}et&&ut.render(T);for(let vt=0,Ct=ot.length;vt<Ct;vt++){let Vt=ot[vt];tt(D,T,Vt,Vt.viewport)}}else nt.length>0&&mt(ft,nt,T,ne),et&&ut.render(T),tt(D,T,ne)}we!==null&&ye===0&&(St.updateMultisampleRenderTarget(we),St.updateRenderTargetMipmap(we)),ve&&G.end(N),T.isScene===!0&&T.onAfterRender(N,T,ne),st.resetDefaultState(),P=-1,V=null,w.pop(),w.length>0?(b=w[w.length-1],St.setTextureUnits(b.state.textureUnits),X===!0&&Re.setGlobalState(N.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?D=_[_.length-1]:D=null,te!==null&&te.renderEnd()};function yt(T,ne,Ae,ve){if(T.visible===!1)return;if(T.layers.test(ne.layers)){if(T.isGroup)Ae=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(ne);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let ft=ne.isArrayCamera?ae:K;if(!T.frustumCulled||T.intersectsFrustum(ft)){ve&&Ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(fe);let nt=ke.update(T),ot=T.material;ot.visible&&D.push(T,nt,ot,Ae,Ce.z,null,ne)}}else if(T.isMesh||T.isLine||T.isPoints){let ft=ne.isArrayCamera?ae:K;if(!T.frustumCulled||T.intersectsFrustum(ft)){let nt=ke.update(T),ot=T.material;if(ve&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ce.copy(T.boundingSphere.center)):(nt.boundingSphere===null&&nt.computeBoundingSphere(),Ce.copy(nt.boundingSphere.center)),Ce.applyMatrix4(T.matrixWorld).applyMatrix4(fe)),Array.isArray(ot)){let vt=nt.groups;for(let Ct=0,Vt=vt.length;Ct<Vt;Ct++){let xt=vt[Ct],Bt=ot[xt.materialIndex];Bt&&Bt.visible&&D.push(T,nt,Bt,Ae,Ce.z,xt,ne)}}else ot.visible&&D.push(T,nt,ot,Ae,Ce.z,null,ne)}}}let Je=T.children;for(let ft=0,nt=Je.length;ft<nt;ft++)yt(Je[ft],ne,Ae,ve)}function tt(T,ne,Ae,ve){let{opaque:_e,transmissive:Je,transparent:ft}=T;b.setupLightsView(Ae),X===!0&&Re.setGlobalState(N.clippingPlanes,Ae),ve&&Ze.viewport(ce.copy(ve)),_e.length>0&&gt(_e,ne,Ae),Je.length>0&&gt(Je,ne,Ae),ft.length>0&&gt(ft,ne,Ae),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function mt(T,ne,Ae,ve){if((Ae.isScene===!0?Ae.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ve.id]===void 0){let xt=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ve.id]=new ti(1,1,{generateMipmaps:!0,type:xt?mi:Kn,minFilter:ws,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let Je=b.state.transmissionRenderTarget[ve.id],ft=ve.viewport||ce;Je.setSize(ft.z*N.transmissionResolutionScale,ft.w*N.transmissionResolutionScale);let nt=N.getRenderTarget(),ot=N.getActiveCubeFace(),vt=N.getActiveMipmapLevel();N.setRenderTarget(Je),N.getClearColor(B),L=N.getClearAlpha(),L<1&&N.setClearColor(16777215,.5),N.clear(),et&&ut.render(Ae);let Ct=N.toneMapping;N.toneMapping=Ii;let Vt=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),b.setupLightsView(ve),X===!0&&Re.setGlobalState(N.clippingPlanes,ve),gt(T,Ae,ve),St.updateMultisampleRenderTarget(Je),St.updateRenderTargetMipmap(Je),bt.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Bt=0,pn=ne.length;Bt<pn;Bt++){let sn=ne[Bt],{object:$t,geometry:Sn,material:_t,group:Nn}=sn;if(_t.side===Et&&$t.layers.test(ve.layers)){let Yt=_t.side;_t.side=bn,_t.needsUpdate=!0,wt($t,Ae,ve,Sn,_t,Nn),_t.side=Yt,_t.needsUpdate=!0,xt=!0}}xt===!0&&(St.updateMultisampleRenderTarget(Je),St.updateRenderTargetMipmap(Je))}N.setRenderTarget(nt,ot,vt),N.setClearColor(B,L),Vt!==void 0&&(ve.viewport=Vt),N.toneMapping=Ct}function gt(T,ne,Ae){let ve=ne.isScene===!0?ne.overrideMaterial:null;for(let _e=0,Je=T.length;_e<Je;_e++){let ft=T[_e],{object:nt,geometry:ot,group:vt}=ft,Ct=ft.material;Ct.allowOverride===!0&&ve!==null&&(Ct=ve),nt.layers.test(Ae.layers)&&wt(nt,ne,Ae,ot,Ct,vt)}}function wt(T,ne,Ae,ve,_e,Je){te!==null&&_e.isNodeMaterial&&te.setObject(T,_e),T.onBeforeRender(N,ne,Ae,ve,_e,Je),T.modelViewMatrix.multiplyMatrices(Ae.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),_e.onBeforeRender(N,ne,Ae,ve,T,Je),_e.transparent===!0&&_e.side===Et&&_e.forceSinglePass===!1?(_e.side=bn,_e.needsUpdate=!0,N.renderBufferDirect(Ae,ne,ve,_e,T,Je),_e.side=rs,_e.needsUpdate=!0,N.renderBufferDirect(Ae,ne,ve,_e,T,Je),_e.side=Et):N.renderBufferDirect(Ae,ne,ve,_e,T,Je),T.onAfterRender(N,ne,Ae,ve,_e,Je)}function en(T){let ne=0;for(let Ae of T)Ae.texture!==null&&ne++;return ne}function hn(T,ne,Ae){ne.isScene!==!0&&(ne=We);let ve=dt.get(T),_e=b.state.lights,Je=b.state.shadowsArray,ft=_e.state.version,nt=Oe.getParameters(T,_e.state,Je,ne,Ae,b.state.lightProbeGridArray),ot=Oe.getProgramCacheKey(nt),vt=ve.programs;ve.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?ne.environment:null,ve.fog=ne.fog;let Ct=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ve.envMap=F.get(T.envMap||ve.environment,Ct),ve.envMapRotation=ve.environment!==null&&T.envMap===null?ne.environmentRotation:T.envMapRotation,vt===void 0&&(T.addEventListener("dispose",Te),vt=new Map,ve.programs=vt,ve.programVariants=new Map);let Vt=vt.get(ot);if(Vt!==void 0){if(ve.currentProgram===Vt&&ve.lightsStateVersion===ft)return ln(T,nt),Vt}else nt.uniforms=Oe.getUniforms(T),te!==null&&T.isNodeMaterial&&te.build(T,Ae,nt),T.onBeforeCompile(nt,N),Vt=Oe.acquireProgram(nt,ot),vt.set(ot,Vt),ve.uniforms=nt.uniforms;let xt=ve.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(xt.clippingPlanes=Re.uniform),ln(T,nt),ve.needsLights=xi(T),ve.lightsStateVersion=ft,ve.needsLights&&(xt.ambientLightColor.value=_e.state.ambient,xt.sunLights.value=_e.state.sun,xt.sunLightShadows.value=_e.state.sunShadow,xt.directionalLights.value=_e.state.directional,xt.directionalLightShadows.value=_e.state.directionalShadow,xt.spotLights.value=_e.state.spot,xt.spotLightShadows.value=_e.state.spotShadow,xt.rectAreaLights.value=_e.state.rectArea,xt.ltc_1.value=_e.state.rectAreaLTC1,xt.ltc_2.value=_e.state.rectAreaLTC2,xt.pointLights.value=_e.state.point,xt.pointLightShadows.value=_e.state.pointShadow,xt.hemisphereLights.value=_e.state.hemi,xt.sunShadowMatrix.value=_e.state.sunShadowMatrix,xt.sunShadowCascade.value=_e.state.sunShadowCascade,xt.directionalShadowMatrix.value=_e.state.directionalShadowMatrix,xt.spotLightMatrix.value=_e.state.spotLightMatrix,xt.spotLightMap.value=_e.state.spotLightMap,xt.pointShadowMatrix.value=_e.state.pointShadowMatrix),ve.numLightProbeGrids=en(b.state.lightProbeGridArray),ve.currentProgram=Vt,ve.uniformsList=null,Vt}function Dn(T,ne,Ae,ve,_e){let Je=dt.get(T),ft=Je.currentProgram.id+","+ve+","+_e,nt=Je.programVariants.get(ft);return nt===void 0?(nt=hn(T,ne,Ae),Je.programVariants.set(ft,nt)):(Je.currentProgram=nt,Je.uniformsList=null,Je.outputColorSpace=ve,Je.toneMapping=_e),nt}function wn(T){if(T.uniformsList===null){let ne=T.currentProgram.getUniforms();T.uniformsList=pr.seqWithValue(ne.seq,T.uniforms)}return T.uniformsList}function ln(T,ne){let Ae=dt.get(T);Ae.outputColorSpace=ne.outputColorSpace,Ae.batching=ne.batching,Ae.batchingColor=ne.batchingColor,Ae.instancing=ne.instancing,Ae.instancingColor=ne.instancingColor,Ae.instancingMorph=ne.instancingMorph,Ae.skinning=ne.skinning,Ae.morphTargets=ne.morphTargets,Ae.morphNormals=ne.morphNormals,Ae.morphColors=ne.morphColors,Ae.morphTargetsCount=ne.morphTargetsCount,Ae.numClippingPlanes=ne.numClippingPlanes,Ae.numIntersection=ne.numClipIntersection,Ae.vertexAlphas=ne.vertexAlphas,Ae.vertexTangents=ne.vertexTangents,Ae.toneMapping=ne.toneMapping}function Mn(T,ne,Ae,ve,_e){ne.isScene!==!0&&(ne=We),St.resetTextureUnits();let Je=ne.fog,ft=ve.isMeshStandardMaterial||ve.isMeshLambertMaterial||ve.isMeshPhongMaterial?ne.environment:null,nt=we===null?N.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Zt.workingColorSpace,ot=ve.isMeshStandardMaterial||ve.isMeshLambertMaterial&&!ve.envMap||ve.isMeshPhongMaterial&&!ve.envMap,vt=F.get(ve.envMap||ft,ot),Ct=ve.vertexColors===!0&&!!Ae.attributes.color&&Ae.attributes.color.itemSize===4,Vt=!!Ae.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),xt=!!Ae.morphAttributes.position,Bt=!!Ae.morphAttributes.normal,pn=!!Ae.morphAttributes.color,sn=Ii;ve.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(sn=N.toneMapping);let $t=Ae.morphAttributes.position||Ae.morphAttributes.normal||Ae.morphAttributes.color,Sn=$t!==void 0?$t.length:0,_t=dt.get(ve),Nn=b.state.lights;if(X===!0&&(de===!0||T!==V)){let un=T===V&&ve.id===P;Re.setState(ve,T,un)}let Yt=!1,qt=!1;ve.version===_t.__version?_t.needsLights&&_t.lightsStateVersion!==Nn.state.version||_e.isBatchedMesh&&_t.batching===!1||!_e.isBatchedMesh&&_t.batching===!0||_e.isBatchedMesh&&_t.batchingColor===!0&&_e._colorsTexture===null||_e.isBatchedMesh&&_t.batchingColor===!1&&_e._colorsTexture!==null||_e.isInstancedMesh&&_t.instancing===!1||!_e.isInstancedMesh&&_t.instancing===!0||_e.isSkinnedMesh&&_t.skinning===!1||!_e.isSkinnedMesh&&_t.skinning===!0||_e.isInstancedMesh&&_t.instancingColor===!0&&_e.instanceColor===null||_e.isInstancedMesh&&_t.instancingColor===!1&&_e.instanceColor!==null||_e.isInstancedMesh&&_t.instancingMorph===!0&&_e.morphTexture===null||_e.isInstancedMesh&&_t.instancingMorph===!1&&_e.morphTexture!==null||_t.envMap!==vt||ve.fog===!0&&_t.fog!==Je||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==Re.numPlanes||_t.numIntersection!==Re.numIntersection)||_t.vertexAlphas!==Ct||_t.vertexTangents!==Vt||_t.morphTargets!==xt||_t.morphNormals!==Bt||_t.morphColors!==pn||_t.morphTargetsCount!==Sn||_t.numLightProbeGrids!==en(b.state.lightProbeGridArray)?Yt=!0:(_t.outputColorSpace!==nt||_t.toneMapping!==sn)&&(qt=!0):(Yt=!0,_t.__version=ve.version);let Rn=_t.currentProgram;(Yt===!0||qt===!0)&&(Rn=qt===!0?Dn(ve,ne,_e,nt,sn):hn(ve,ne,_e),te&&ve.isNodeMaterial&&te.onUpdateProgram(ve,Rn,_t));let hs=!1,yi=!1,vi=!1,Kt=Rn.getUniforms(),An=_t.uniforms;if(Ze.useProgram(Rn.program)&&(hs=!0,yi=!0,vi=!0),ve.id!==P&&(P=ve.id,yi=!0),hs||V!==T){Ze.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Kt.setValue(q,"projectionMatrix",T.projectionMatrix),Kt.setValue(q,"viewMatrix",T.matrixWorldInverse);let on=Kt.map.cameraPosition;on!==void 0&&on.setValue(q,De.setFromMatrixPosition(T.matrixWorld)),zt.logarithmicDepthBuffer&&Kt.setValue(q,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&Kt.setValue(q,"isOrthographic",T.isOrthographicCamera===!0),V!==T&&(V=T,yi=!0,vi=!0)}if(_t.needsLights&&(Nn.state.sunShadowMap.length>0&&Kt.setValue(q,"sunShadowMap",Nn.state.sunShadowMap,St),Nn.state.directionalShadowMap.length>0&&Kt.setValue(q,"directionalShadowMap",Nn.state.directionalShadowMap,St),Nn.state.spotShadowMap.length>0&&Kt.setValue(q,"spotShadowMap",Nn.state.spotShadowMap,St),Nn.state.pointShadowMap.length>0&&Kt.setValue(q,"pointShadowMap",Nn.state.pointShadowMap,St)),_e.isSkinnedMesh){Kt.setOptional(q,_e,"bindMatrix"),Kt.setOptional(q,_e,"bindMatrixInverse");let un=_e.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Kt.setValue(q,"boneTexture",un.boneTexture,St))}_e.isBatchedMesh&&(Kt.setOptional(q,_e,"batchingTexture"),Kt.setValue(q,"batchingTexture",_e._matricesTexture,St),Kt.setOptional(q,_e,"batchingIdTexture"),Kt.setValue(q,"batchingIdTexture",_e._indirectTexture,St),Kt.setOptional(q,_e,"batchingColorTexture"),_e._colorsTexture!==null&&Kt.setValue(q,"batchingColorTexture",_e._colorsTexture,St));let Jn=Ae.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&H.update(_e,Ae,Rn),(yi||_t.receiveShadow!==_e.receiveShadow)&&(_t.receiveShadow=_e.receiveShadow,Kt.setValue(q,"receiveShadow",_e.receiveShadow)),(ve.isMeshStandardMaterial||ve.isMeshLambertMaterial||ve.isMeshPhongMaterial)&&ve.envMap===null&&ne.environment!==null&&(An.envMapIntensity.value=ne.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=E_()),yi){if(Kt.setValue(q,"toneMappingExposure",N.toneMappingExposure),_t.needsLights&&Zn(An,vi),Je&&ve.fog===!0&&Ke.refreshFogUniforms(An,Je),Ke.refreshMaterialUniforms(An,ve,U,R,b.state.transmissionRenderTarget[T.id]),_t.needsLights&&_t.numLightProbeGrids>0){let un=v,on=0;for(let x of b.state.lightProbeGridArray)x.texture!==null&&(un.textures[on]=x.texture,un.min[on]=x.boundingBox.min,un.max[on]=x.boundingBox.max,un.resolution[on]=x.resolution,un.intensity[on]=x.intensity,on++);for(let x in un)un[x].length=on;An.probesSH.value=un.textures,An.probesMin.value=un.min,An.probesMax.value=un.max,An.probesResolution.value=un.resolution,An.probesIntensity.value=un.intensity}pr.upload(q,wn(_t),An,St)}if(ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(pr.upload(q,wn(_t),An,St),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&Kt.setValue(q,"center",_e.center),Kt.setValue(q,"modelViewMatrix",_e.modelViewMatrix),Kt.setValue(q,"normalMatrix",_e.normalMatrix),Kt.setValue(q,"modelMatrix",_e.matrixWorld),ve.uniformsGroups!==void 0){let un=ve.uniformsGroups;for(let on=0,x=un.length;on<x;on++){let k=un[on];C.update(k,Rn),C.bind(k,Rn)}}return Rn}function Zn(T,ne){T.ambientLightColor.needsUpdate=ne,T.sunLights.needsUpdate=ne,T.sunLightShadows.needsUpdate=ne,T.directionalLights.needsUpdate=ne,T.directionalLightShadows.needsUpdate=ne,T.pointLights.needsUpdate=ne,T.pointLightShadows.needsUpdate=ne,T.spotLights.needsUpdate=ne,T.spotLightShadows.needsUpdate=ne,T.rectAreaLights.needsUpdate=ne,T.hemisphereLights.needsUpdate=ne}function xi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return be},this.getActiveMipmapLevel=function(){return ye},this.getRenderTarget=function(){return we},this.setRenderTargetTextures=function(T,ne,Ae){let ve=dt.get(T);ve.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ve.__autoAllocateDepthBuffer===!1&&(ve.__useRenderToTexture=!1),dt.get(T.texture).__webglTexture=ne,dt.get(T.depthTexture).__webglTexture=ve.__autoAllocateDepthBuffer?void 0:Ae,ve.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,ne){let Ae=dt.get(T);Ae.__webglFramebuffer=ne,Ae.__useDefaultFramebuffer=ne===void 0},this.setRenderTarget=function(T,ne=0,Ae=0){we=T,be=ne,ye=Ae;let ve=null,_e=!1,Je=!1;if(T){let nt=dt.get(T);if(nt.__useDefaultFramebuffer!==void 0){Ze.bindFramebuffer(q.FRAMEBUFFER,nt.__webglFramebuffer),ce.copy(T.viewport),Q.copy(T.scissor),le=T.scissorTest,Ze.viewport(ce),Ze.scissor(Q),Ze.setScissorTest(le),P=-1;return}else if(nt.__webglFramebuffer===void 0)St.setupRenderTarget(T);else if(nt.__hasExternalTextures)St.rebindTextures(T,dt.get(T.texture).__webglTexture,dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ct=T.depthTexture;if(nt.__boundDepthTexture!==Ct){if(Ct!==null&&dt.has(Ct)&&(T.width!==Ct.image.width||T.height!==Ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(T)}}let ot=T.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Je=!0);let vt=dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(vt[ne])?ve=vt[ne][Ae]:ve=vt[ne],_e=!0):T.samples>0&&St.useMultisampledRTT(T)===!1?ve=dt.get(T).__webglMultisampledFramebuffer:Array.isArray(vt)?ve=vt[Ae]:ve=vt,ce.copy(T.viewport),Q.copy(T.scissor),le=T.scissorTest}else ce.copy(Ee).multiplyScalar(U).round(),Q.copy(ie).multiplyScalar(U).round(),le=ue;if(Ae!==0&&(ve=j),Ze.bindFramebuffer(q.FRAMEBUFFER,ve)&&Ze.drawBuffers(T,ve),Ze.viewport(ce),Ze.scissor(Q),Ze.setScissorTest(le),_e){let nt=dt.get(T.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+ne,nt.__webglTexture,Ae)}else if(Je){let nt=ne;for(let ot=0;ot<T.textures.length;ot++){let vt=dt.get(T.textures[ot]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+ot,vt.__webglTexture,Ae,nt)}}else if(T!==null&&Ae!==0){let nt=dt.get(T.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,nt.__webglTexture,Ae)}P=-1};function Wi(T){let ne=dt.get(T);return(ne.__readFormat!==T.format||ne.__readType!==T.type)&&(ne.__readFormat=T.format,ne.__readType=T.type,ne.__formatReadable=zt.textureFormatReadable(T.format),ne.__typeReadable=zt.textureTypeReadable(T.type)),ne}this.readRenderTargetPixels=function(T,ne,Ae,ve,_e,Je,ft,nt=0){if(!(T&&T.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(ot=ot[ft]),Array.isArray(ot)&&(ot=ot[0]),ot){let vt=Ze.getBoundFramebuffer(q.READ_FRAMEBUFFER);Ze.bindFramebuffer(q.READ_FRAMEBUFFER,ot);try{let Ct=T.textures[nt],Vt=Ct.format,xt=Ct.type;T.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+nt);let Bt=Wi(Ct);if(Bt.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=T.width-ve&&Ae>=0&&Ae<=T.height-_e&&q.readPixels(ne,Ae,ve,_e,Qe.convert(Vt),Qe.convert(xt),Je)}finally{Ze.bindFramebuffer(q.READ_FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(T,ne,Ae,ve,_e,Je,ft,nt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ot=dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(ot=ot[ft]),Array.isArray(ot)&&(ot=ot[0]),ot)if(ne>=0&&ne<=T.width-ve&&Ae>=0&&Ae<=T.height-_e){let vt=Ze.getBoundFramebuffer(q.READ_FRAMEBUFFER);Ze.bindFramebuffer(q.READ_FRAMEBUFFER,ot);let Ct=T.textures[nt],Vt=Ct.format,xt=Ct.type;T.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+nt);let Bt=Wi(Ct);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,pn),q.bufferData(q.PIXEL_PACK_BUFFER,Je.byteLength,q.STREAM_READ),q.readPixels(ne,Ae,ve,_e,Qe.convert(Vt),Qe.convert(xt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Ze.bindFramebuffer(q.READ_FRAMEBUFFER,vt);let sn=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Tu(q,sn,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,pn),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Je),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(pn),q.deleteSync(sn),Je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,ne=null,Ae=0){let ve=Math.pow(2,-Ae),_e=Math.floor(T.image.width*ve),Je=Math.floor(T.image.height*ve),ft=ne!==null?ne.x:0,nt=ne!==null?ne.y:0;St.setTexture2D(T,0),Ze.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,Ae,0,0,ft,nt,_e,Je),Ze.unbindTexture()},this.copyTextureToTexture=function(T,ne,Ae=null,ve=null,_e=0,Je=0){let ft,nt,ot,vt,Ct,Vt,xt,Bt,pn,sn=T.isCompressedTexture?T.mipmaps[Je]:T.image;if(Ae!==null)ft=Ae.max.x-Ae.min.x,nt=Ae.max.y-Ae.min.y,ot=Ae.isBox3?Ae.max.z-Ae.min.z:1,vt=Ae.min.x,Ct=Ae.min.y,Vt=Ae.isBox3?Ae.min.z:0;else{let Kt=Math.pow(2,-_e);ft=Math.floor(T.width*Kt),nt=Math.floor(T.height*Kt),T.isDataArrayTexture?ot=sn.depth:T.isData3DTexture?ot=Math.floor(sn.depth*Kt):ot=1,vt=0,Ct=0,Vt=0}ve!==null?(xt=ve.x,Bt=ve.y,pn=ve.z):(xt=0,Bt=0,pn=0);let $t=Qe.convert(ne.format),Sn=Qe.convert(ne.type),_t;ne.isData3DTexture?(St.setTexture3D(ne,0),_t=q.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(St.setTexture2DArray(ne,0),_t=q.TEXTURE_2D_ARRAY):(St.setTexture2D(ne,0),_t=q.TEXTURE_2D),Ze.activeTexture(q.TEXTURE0),Ze.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,ne.flipY),Ze.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),Ze.pixelStorei(q.UNPACK_ALIGNMENT,ne.unpackAlignment);let Nn=Ze.getParameter(q.UNPACK_ROW_LENGTH),Yt=Ze.getParameter(q.UNPACK_IMAGE_HEIGHT),qt=Ze.getParameter(q.UNPACK_SKIP_PIXELS),Rn=Ze.getParameter(q.UNPACK_SKIP_ROWS),hs=Ze.getParameter(q.UNPACK_SKIP_IMAGES);Ze.pixelStorei(q.UNPACK_ROW_LENGTH,sn.width),Ze.pixelStorei(q.UNPACK_IMAGE_HEIGHT,sn.height),Ze.pixelStorei(q.UNPACK_SKIP_PIXELS,vt),Ze.pixelStorei(q.UNPACK_SKIP_ROWS,Ct),Ze.pixelStorei(q.UNPACK_SKIP_IMAGES,Vt);let yi=T.isDataArrayTexture||T.isData3DTexture,vi=ne.isDataArrayTexture||ne.isData3DTexture;if(T.isDepthTexture){let Kt=dt.get(T),An=dt.get(ne),Jn=dt.get(Kt.__renderTarget),un=dt.get(An.__renderTarget);Ze.bindFramebuffer(q.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Ze.bindFramebuffer(q.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let on=0;on<ot;on++)yi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,dt.get(T).__webglTexture,_e,Vt+on),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,dt.get(ne).__webglTexture,Je,pn+on)),q.blitFramebuffer(vt,Ct,vt+ft,Ct+nt,xt,Bt,xt+ft,Bt+nt,q.DEPTH_BUFFER_BIT,q.NEAREST);Ze.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(_e!==0||T.isRenderTargetTexture||dt.has(T)){let Kt=dt.get(T),An=dt.get(ne);Ze.bindFramebuffer(q.READ_FRAMEBUFFER,pe),Ze.bindFramebuffer(q.DRAW_FRAMEBUFFER,Se);for(let Jn=0;Jn<ot;Jn++)yi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Kt.__webglTexture,_e,Vt+Jn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Kt.__webglTexture,_e),vi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,An.__webglTexture,Je,pn+Jn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,An.__webglTexture,Je),_e!==0?q.blitFramebuffer(vt,Ct,vt+ft,Ct+nt,xt,Bt,xt+ft,Bt+nt,q.COLOR_BUFFER_BIT,q.NEAREST):vi?q.copyTexSubImage3D(_t,Je,xt,Bt,pn+Jn,vt,Ct,ft,nt):q.copyTexSubImage2D(_t,Je,xt,Bt,vt,Ct,ft,nt);Ze.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else vi?T.isDataTexture||T.isData3DTexture?q.texSubImage3D(_t,Je,xt,Bt,pn,ft,nt,ot,$t,Sn,sn.data):ne.isCompressedArrayTexture?q.compressedTexSubImage3D(_t,Je,xt,Bt,pn,sn.width,sn.height,ot,$t,sn.data):q.texSubImage3D(_t,Je,xt,Bt,pn,ft,nt,ot,$t,Sn,sn):T.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Je,xt,Bt,ft,nt,$t,Sn,sn.data):T.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Je,xt,Bt,sn.width,sn.height,$t,sn.data):q.texSubImage2D(q.TEXTURE_2D,Je,xt,Bt,ft,nt,$t,Sn,sn);Ze.pixelStorei(q.UNPACK_ROW_LENGTH,Nn),Ze.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Yt),Ze.pixelStorei(q.UNPACK_SKIP_PIXELS,qt),Ze.pixelStorei(q.UNPACK_SKIP_ROWS,Rn),Ze.pixelStorei(q.UNPACK_SKIP_IMAGES,hs),Je===0&&ne.generateMipmaps===!0&&ne.mipmapsAutoUpdate===!0&&q.generateMipmap(_t),Ze.unbindTexture()},this.initRenderTarget=function(T){dt.get(T).__webglFramebuffer===void 0&&St.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?St.setTextureCube(T,0):T.isData3DTexture?St.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?St.setTexture2DArray(T,0):St.setTexture2D(T,0),Ze.unbindTexture()},this.resetState=function(){be=0,ye=0,we=null,Ze.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Zt._getUnpackColorSpace()}};function Pl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new an;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=gf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let M=0;M<o[h].length;++M)d.push(o[h][M][f]);let g=gf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function gf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Yn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Fn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let M=h.getComponent(f,g);a.setComponent(f+u,g,M)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var C_=new Float64Array(1),Fv=new Int32Array(C_.buffer);var kt=Math.PI/180,Mt=(i,e,t=0)=>new W(i,t,-e),nn=(i,e)=>[Math.sin(e*kt)*i,Math.cos(e*kt)*i],_f=i=>()=>(i=i*16807%2147483647)/2147483647,dn=(i,e,t)=>i+(e-i)*t,Rs=i=>i*i*(3-2*i),gn=(i,e,t)=>Math.max(e,Math.min(t,i));function si(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new or(n);return s.colorSpace=Bn,s.anisotropy=8,s}function I_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:u,bricks:f,steel:d,glow:g,clock:M,mix:m}){let p=P=>{let V=0;for(;V<l.length-2&&P>l[V+1].d;)V++;return V},y=P=>!c.seats[p(P)],E=P=>h(P)+(y(P)?12:u(P,c.berm)?50:56),v=new Gt,D=new zn,b=new W(0,1,0),_=(P,V,ce)=>{let Q=new $n(P,V,ce.length);return ce.forEach(([le,B,L,A,R=0],U)=>Q.setMatrixAt(U,v.compose(le,D.setFromAxisAngle(b,R),new W(B,L,A)))),Q.castShadow=!1,i.add(Q),Q},w=(P,V,ce,Q)=>{let le=Math.max(1,Math.round((V-P)*kt*240/ce));for(let B=0;B<=le;B++)Q(m(P,V,B/le),B)},G=(P,V,ce)=>n(new Ms(new es(P),Math.max(12,P.length*3),V,6),ce,!1,!1),N=(P,V=.22)=>s(P,{emissive:P,emissiveIntensity:V}),$=(P,V,ce,Q,le,B=30)=>{let L=Math.max(3,Math.round(ce/9)),A=Math.max(2,Math.round(Q/11)),R=(ae,X,de,fe)=>{for(let De=0;De<L;De++)for(let Ce=0;Ce<A;Ce++){let We=(De+.3)*X/L,et=(Ce+.28)*de/A,lt=X/L*.4,q=de/A*.5;fe(We,et,lt,q,(De*7+Ce*13+Math.round(ce))%5<3)}},U=o(512,256,(ae,X,de)=>{f(ae,X,de,le,7),R(ae,X,de,(fe,De,Ce,We,et)=>{ae.fillStyle="#d8cdb8",ae.fillRect(fe-3,De-3,Ce+6,We+6),ae.fillStyle=et?"#ffd99a":"#1c2430",ae.fillRect(fe,De,Ce,We)}),ae.fillStyle="rgba(0,0,0,.35)",ae.fillRect(0,0,X,6)}),re=o(512,256,(ae,X,de)=>{ae.fillStyle="#150c08",ae.fillRect(0,0,X,de),R(ae,X,de,(fe,De,Ce,We,et)=>{et&&(ae.fillStyle="#ffcf86",ae.fillRect(fe,De,Ce,We))})}),ge=new tn({map:U,roughness:.9,emissive:"#fff",emissiveMap:re,emissiveIntensity:.75}),Ee=s("#2b2320"),ie=new Tt(new jt(ce,Q,B),[ge,ge,Ee,Ee,ge,ge]),[ue,K]=t(V+B/2,P);return ie.position.copy(e(ue,K,Q/2-.5)),ie.rotation.y=-P*kt,i.add(ie),ie},te=(P,V,ce,Q,le=-.2)=>{let B=[];for(let A=P;A<V;A+=3){let R=Math.min(V,A+3),U=(re,ge)=>e(...t(re===null?h(Math.max(-45,Math.min(45,ge)))+12:re,ge),le);B.push([U(ce,A),U(ce,R),U(Q,R),U(Q,A)])}let L=o(256,256,(A,R)=>{A.fillStyle="#16344f",A.fillRect(0,0,R,R);for(let U=0;U<420;U++)A.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][U%3],A.fillRect(a()*R,a()*R,8+a()*34,1.5)});L.wrapS=L.wrapT=On,n(r(B,A=>[A,0,A+1,6]),new tn({map:L,emissive:"#fff",emissiveMap:L,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Et}),!1,!1)},j=(P,V,ce,Q,le,B,L)=>{let A=new an,R=[],U=[],re=360,ge=new Rt(ce),Ee=new Rt("#c9d3ea"),ie=null;for(let K=0;K<=re;K++){let ae=m(Q,le,K/re),X=K/re*15,de=V*(.45+.3*Math.sin(X*1.7+1)*Math.sin(X*.9)+B*(.24*Math.abs(Math.sin(X*4.3))+.13*Math.abs(Math.sin(X*9.1+2))+.1*a())),fe=[ae,Math.max(4,de)];if(ie){let De=e(...t(P,ie[0]),-5),Ce=e(...t(P,ae),-5),We=e(...t(P,ie[0]),ie[1]),et=e(...t(P,ae),fe[1]),lt=V*.52,q=L?[Math.max(-4,Math.min(ie[1],lt+a()*V*.1)),Math.max(-4,Math.min(fe[1],lt+a()*V*.1))]:[ie[1],fe[1]],Nt=e(...t(P,ie[0]),q[0]),bt=e(...t(P,ae),q[1]);for(let[zt,Ze]of[[[De,Ce,bt,De,bt,Nt],ge],[[Nt,bt,et,Nt,et,We],Ee]])for(let Jt of zt)R.push(Jt.x,Jt.y,Jt.z),U.push(Ze.r,Ze.g,Ze.b)}ie=fe}A.setAttribute("position",new Dt(R,3)),A.setAttribute("color",new Dt(U,3));let ue=new Tt(A,new Qt({vertexColors:!0,side:Et,fog:!1}));ue.renderOrder=-1,i.add(ue)},pe=(P,V,ce)=>{let Q=[],le=[];if(w(P,V,ce==="palm"?11:ce==="pine"?7:11,(L,A)=>{let R=E(L)+3+a()*9,U=L+(a()-.5)*1.2,[re,ge]=t(R,U),Ee=(y(L),0),ie=!y(L),ue=ce==="palm"?(ie?52:30)+a()*9:ce==="pine"?(ie?46:26)+a()*10:(ie?42:20)+a()*5;if(ce==="pine"){Q.push([e(re,ge,ue*.1),.8,ue*.2,.8]);for(let[K,ae,X]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])le.push([e(re,ge,ue*K),ue*ae,ue*X,ue*ae,a()*6])}else if(ce==="palm"){Q.push([e(re,ge,ue/2),.7,ue,.7]);for(let K=0;K<9;K++)le.push([e(re,ge,ue),1,1,1,K*.7+a()*.3])}else{Q.push([e(re,ge,ue*.3),.9,ue*.6,.9]);for(let K=0;K<9;K++)le.push([e(re+(a()-.5)*13,ge+(a()-.5)*9,ue*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),_(new Xt(.8,1,1,6),s(ce==="palm"?"#7a6248":"#4b3626"),Q),ce==="pine")_(new ys(1,1,8),N("#1f4a2a",.28),le);else if(ce==="palm"){let L=[];for(let A=0;A<5;A++){let R=A/5,U=(A+1)/5,re=(ge,Ee)=>new W(ge*9.5,1.6*Math.sin(ge*2.6)-ge*ge*5,Ee*1.25*Math.sin(Math.PI*Math.min(.97,ge+.08)));L.push([re(R,-1),re(U,-1),re(U,1),re(R,1)])}_(r(L),s("#3d7a35",{side:Et,emissive:"#3d7a35",emissiveIntensity:.3}),le)}else _(new cr(1,1),N("#e9a3bd",.3),le)},Se=(P,V)=>{let ce=N(V,.35),Q=420,le=(ge,Ee)=>{let[ie,ue]=t(Q,P),K=P*kt;return e(ie+ge*Math.cos(K),ue-ge*Math.sin(K),Ee)},B=150;for(let ge of[-60,60])n(new jt(7,92,7),ce,!1,!1).position.copy(le(ge,46));let L=ge=>{let Ee=Math.abs(ge);return Ee<=60?30+60*(Ee/60)**2:90-62*((Ee-60)/90)},A=[];for(let ge=-B;ge<=B;ge+=10)A.push(le(ge,L(ge)));G(A,1.5,ce);let R=n(new jt(B*2,4,9),ce,!1,!1);R.position.copy(le(0,26)),R.rotation.y=-P*kt;let U=[],re=[];for(let ge=-B+8;ge<B;ge+=8){let Ee=L(ge)-26;Ee>2&&U.push([le(ge,26+Ee/2),.5,Ee,.5]),re.push([le(ge,L(ge)+1),1,1,1])}_(new jt(1,1,1),ce,U),_(new vn(1,6,5),new Qt({color:"#ffe2a8",fog:!1}),re)},be=[],ye={hills:P=>j(1250,P*1.5,"#33304a",-178,178,.25),mountains:(P,V="#3a3f63",ce=1)=>{j(1500,P*1.7,V,-178,178,1,ce),j(1300,P*.62,"#2b2d49",-178,178,.5)},brick:(P,V,ce,Q,le)=>$(P,Math.max(V,h(Math.max(-45,Math.min(45,P)))+(y(P)?14:58)),ce,Q,le),flats:(P,V)=>{let ce=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],Q=0;w(P,V,40,le=>{let B=48+a()*10,L=h(le)+62;$(le,L,36,B,ce[Q++%5],26);let A=[];for(let R=0;R<4;R++){let U=(re,ge,Ee)=>{let[ie,ue]=t(L+6+ge*4,le),K=le*kt;return e(ie+re*Math.cos(K),ue-re*Math.sin(K),B-.5+Ee)};A.push([U(-14,R,R*2.2),U(14,R,R*2.2),U(14,R+1,R*2.2),U(-14,R+1,R*2.2)],[U(-14,R+1,R*2.2),U(14,R+1,R*2.2),U(14,R+1,R*2.2+2.2),U(-14,R+1,R*2.2+2.2)])}n(r(A),s(c.colors.seat,{side:Et}),!1,!1)})},palms:(P,V)=>pe(P,V,"palm"),pines:(P,V)=>pe(P,V,"pine"),blossoms:(P,V)=>pe(P,V,"blossom"),rocks:P=>{let V=[];for(let Q=0;Q<46;Q++){let le=a(),B=P+(a()-.5)*13,L=E(B)-(y(B)?6:0)+a()*16,A=(y(B)?3:34)+(1-Math.abs(B-P)/6.5)*17*le,R=4+a()*5;V.push([e(...t(L,B),A),R,R*.8,R,a()*6])}_(new ji(1,0),s("#7d6a58",{flatShading:!0}),V),n(new ys(23,y(P)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(e(...t(E(P)+15,P),y(P)?9:24)),ye.jet(P,3,y(P)?24:58,0,E(P)-(y(P)?4:2))},jet:(P,V,ce,Q,le)=>{for(let B=0;B<V;B++){let L=P+(V>1?(B/(V-1)-.5)*(Q||3.4):0);be.push([e(...t(le??E(L)+4,L),0),ce])}},fountain:(P,V)=>{let ce=[];for(let B=P;B<V;B+=2){let L=Math.min(V,B+2),A=3;ce.push([e(...t(h(B)+3,B),A),e(...t(h(L)+3,L),A),e(...t(h(L)+34,L),A+2),e(...t(h(B)+34,B),A+2)])}n(r(ce),new tn({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Et,roughness:.2}),!1,!1);let Q=(V-P)*kt*200,le=Math.max(3,Math.round(Q/9));for(let B=0;B<le;B++){let L=m(P+1,V-1,B/(le-1));be.push([e(...t(h(L)+14,L),3),17+9*Math.sin(B*1.4)**2])}},water:(P,V)=>te(P,V,null,900),pool:P=>{let V=h(P),ce=we(P)+.3,Q=(L,A,R=ce)=>e(...t(V+A,P+L),R),le=[[Q(-4.4,1.5),Q(4.4,1.5),Q(4.4,30),Q(-4.4,30)]];n(r(le),s("#c9b79a",{side:Et}),!1),n(r([[Q(-3,5,ce+.3),Q(3,5,ce+.3),Q(3,17,ce+.3),Q(-3,17,ce+.3)]]),new Qt({color:"#39c3ee",side:Et}),!1,!1),n(r([[Q(-4.4,30,0),Q(4.4,30,0),Q(4.4,30,16),Q(-4.4,30,16)]]),s("#8d6a4c",{side:Et}),!1);let B=[];for(let L=0;L<7;L++)B.push([Q(-4+L*1.3,22,ce+4),2.6,1.3,2.6]);_(new ys(1,1,10),N("#e8ddc4",.3),B)},stacks:P=>{for(let le of[-3,3]){let B=E(P)+16,[L,A]=t(B,P+le);n(new Xt(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(e(L,A,31));for(let U of[50,62])n(new Xt(4,3.1,4,16),N("#c8423a",.3),!1).position.copy(e(L,A,U))}let[V,ce]=t(E(P)+16,P),Q=n(new jt(44,13,12),N("#d9d3c4",.25),!0);Q.position.copy(e(V,ce,7.5)),Q.rotation.y=-P*kt},truss:()=>{let P=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),V=(B,L,A)=>{let R=[];for(let U=0;U<=24;U++){let re=U/24*2-1;R.push(e(re*250,B-60*re*re,46+L*(1-re*re)))}return G(R,A,P),R},ce=[];for(let B=0;B<4;B++)ce.push([V(272+B*22,34+B*9,1.3),V(272+B*22,26+B*9,.8)]);let Q=[];for(let[B,L]of ce)for(let A=1;A<24;A++){let R=B[A],U=L[A+(A%2?0:-1)],re=R.distanceTo(U),ge=new Tt(new Xt(.5,.5,re,5),P);ge.position.copy(R).add(U).multiplyScalar(.5),ge.quaternion.setFromUnitVectors(b,R.clone().sub(U).normalize()),i.add(ge)}let le=[];for(let B=0;B<3;B++)for(let L=0;L<24;L++)le.push([ce[B][0][L],ce[B][0][L+1],ce[B+1][0][L+1],ce[B+1][0][L]]);n(r(le),s("#3a4658",{side:Et,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let B of[-1,1])n(new jt(16,58,60),s("#4b5566"),!1,!1).position.copy(e(B*252,240,28))},fan:()=>{let P=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),V=330,ce=170,Q=[];for(let B=0;B<=30;B++){let L=Math.PI*B/30;Q.push(e(Math.cos(L)*ce*1.25,V,34+Math.sin(L)*ce*.72))}G(Q,3,P);let le=[];for(let B=0;B<30;B++)le.push([e(0,V+1,34),Q[B],Q[B+1],e(0,V+1,34)]);n(r(le),new Qt({color:"#2b3f5c",side:Et,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let B=0;B<=30;B+=2.5){let L=Q[Math.round(B)];G([e(0,V-1,34),e(0,V-1,34).lerp(L,.5),L],1.1,P)}for(let B of[.4,.7])G(Q.map(L=>e(0,V-1,34).lerp(L,B)),.8,P)},dome:()=>{let P=new Tt(new vn(330,36,14,0,6.284,0,1.5),new Qt({color:"#8e97a6",side:bn,fog:!1}));P.scale.y=.58,P.position.copy(e(0,100,0)),i.add(P);let V=new Tt(new vn(327,36,14,0,6.284,0,1.5),new Qt({color:"#5c6675",wireframe:!0,fog:!1}));V.scale.y=.58,V.position.copy(P.position),i.add(V);let ce=new Tt(new Xt(322,322,72,48,1,!0),new Qt({color:"#39424f",side:bn,fog:!1}));ce.position.copy(e(0,100,20)),i.add(ce);for(let[Q,le]of[[205,118],[150,138]]){let B=[];for(let L=0;L<=48;L++)B.push(e(Math.cos(L/24*Math.PI)*Q,100+Math.sin(L/24*Math.PI)*Q,le));G(B,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let P=o(256,128,(Q,le,B)=>{Q.clearRect(0,0,le,B),Q.fillStyle="#f4f6fa",Q.fillRect(0,0,le,26),Q.beginPath(),Q.moveTo(0,26),Q.lineTo(0,120),Q.quadraticCurveTo(le*.06,60,le*.25,52),Q.quadraticCurveTo(le*.45,46,le*.5,70),Q.quadraticCurveTo(le*.55,46,le*.75,52),Q.quadraticCurveTo(le*.94,60,le,120),Q.lineTo(le,26),Q.fill(),Q.globalCompositeOperation="destination-out";for(let L=0;L<8;L++)Q.fillRect(10+L*31,31,17,13);Q.globalCompositeOperation="source-over"});P.wrapS=On;let V=[],ce=[];for(let Q=-45;Q<45;Q+=3){let le=(L,A)=>e(...t(h(L)+49,L),A),B=(c.hiTop||34)+21;V.push([le(Q,B-12),le(Q+3,B-12),le(Q+3,B),le(Q,B)]),ce.push([le(Q,B/2),.6,B,.6])}n(r(V,Q=>[Q*.5,0,Q*.5+.5,1]),new tn({map:P,transparent:!0,alphaTest:.4,side:Et,emissive:"#fff",emissiveMap:P,emissiveIntensity:.38}),!1,!1),_(new jt(1,1,1),s("#d9dfe8"),ce)},zigzag:(P,V)=>{let ce=[],Q=Math.round((V-P)/2.6),le=[];for(let B=0;B<Q;B++){let L=m(P,V,B/Q),A=m(P,V,(B+1)/Q),R=re=>40+(re%2?6:0),U=(re,ge,Ee)=>e(...t(h(re)+ge,re),R(Ee)+(ge-22)*.1);ce.push([U(L,22,B),U(A,22,B+1),U(A,52,B+1),U(L,52,B)]),B%2===0&&le.push([e(...t(h(L)+47,L),21),.7,42,.7])}n(r(ce),s("#e6e9ee",{side:Et,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),_(new Xt(1,1,1,6),s("#c9d0da"),le)},span:Se,arch:P=>{let[V,ce]=t(640,P),Q=[];for(let le=0;le<=40;le++){let B=le/40*2-1,L=150*(1-(Math.cosh(B*2.1)-1)/(Math.cosh(2.1)-1));Q.push(e(V+B*78,ce,L))}n(new Ms(new es(Q),90,4.2,3),new tn({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:P=>{let[V,ce]=t(620,P),Q=N("#b9c0ca",.35),le=(B,L,A,R,U=Q)=>{n(new Xt(B,L,A,18),U,!1,!1).position.copy(e(V,ce,R))};le(2.6,7,116,58),le(11,7,7,117),le(11,11,4,122,new Qt({color:"#ff6a5a",fog:!1})),le(6,10,5,127),le(1.8,2.6,24,141),le(.4,1.2,28,166)},pins:P=>{let V=c.board[1],ce=(c.board[2]||47)+12,Q=P*kt,le=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let B=0;B<7;B++){let L=(B-3)*8.4,[A,R]=t(V,P),U=e(A+L*Math.cos(Q),R-L*Math.sin(Q),ce+8);n(new Xt(.3,.3,8,6),d,!1,!1).position.copy(U).setY(ce+4);let ge=new ts;for(let ie=0;ie<16;ie++){let ue=ie/16*6.283,K=ie%2?1.5:3.7;ge[ie?"lineTo":"moveTo"](Math.cos(ue)*K,Math.sin(ue)*K)}let Ee=n(new no(ge),new Qt({color:le[B],side:Et,fog:!1}),!1,!1);Ee.position.copy(U),Ee.rotation.y=-Q}}};Object.assign(ye,{flag:P=>{let[V,ce]=t(h(P)+74,P);n(new Xt(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(e(V,ce,34));let le=o(190,100,(R,U,re)=>{for(let ge=0;ge<13;ge++)R.fillStyle=ge%2?"#f2f2f0":"#b0273a",R.fillRect(0,ge*re/13,U,re/13+1);R.fillStyle="#1f2f63",R.fillRect(0,0,U*.4,re*7/13),R.fillStyle="#fff";for(let ge=0;ge<9;ge++)for(let Ee=ge%2;Ee<11;Ee+=2)R.fillRect(4+Ee*6.4,3.5+ge*5.4,2.6,2.6)}),B=new In(19,10,14,1),L=B.attributes.position;for(let R=0;R<L.count;R++)L.setZ(R,Math.sin((L.getX(R)+9.5)*.6)*.7);B.computeVertexNormals(),n(B,new tn({map:le,side:Et,emissive:"#fff",emissiveMap:le,emissiveIntensity:.28}),!1,!1).position.copy(e(V+9.8,ce,62))},pens:(P,V)=>{let ce=(c.seats[p((P+V)/2)]?.[0]||11)-.6,Q=(U,re,ge)=>e(...t(h(U)+1.2+(ce-1.2)*re,U),ge),le=(U,re,ge)=>{let Ee=[];for(let ie=P;ie<V-.01;ie+=1.5){let ue=Math.min(V,ie+1.5);Ee.push([Q(ie,U,ge),Q(ue,U,ge),Q(ue,re,ge),Q(ie,re,ge)])}return Ee};n(r(le(0,1,.1)),s("#7d5236",{side:Et}),!1),n(r(le(.3,.72,.18)),s("#356b26",{side:Et}),!1);let B=(P+V)/2,L=n(r([[Q(B,0,0),Q(B,1,0),Q(B,1,5),Q(B,0,2.6)]]),s("#1f5a40",{side:Et}),!1),A=[];for(let U of[-1,1])for(let re=0;re<6;re++)A.push([Q(B+U*(3+re*.8),.86,.9),1.1,1.8,1]);_(new Xt(.42,.5,1,8),s("#e4e8ee"),A);let R=A.map(([U])=>[U.clone().setY(2.1),1,1,1]);_(new vn(.36,8,6),s("#c98f68"),R);for(let U of[-1,1]){let re=n(new vn(3,16,6,0,7,0,1.2),s("#96633f"),!1);re.scale.set(1,.12,.8),re.position.copy(Q(B+U*5.4,.5,0))}},ladder:()=>{let P=l[0],V=l[1],ce=.085,[Q,le]=t(P.r,P.d),[B,L]=t(V.r,V.d),A=Math.hypot(B-Q,L-le),R=(B-Q)/A,U=(L-le)/A,re=U,ge=-R,Ee=re*-Q+ge*-le>0?1:-1,ie=(de,fe)=>e(Q+R*(A*ce+de)+re*Ee*.35,le+U*(A*ce+de)+ge*Ee*.35,fe),ue=P.h1,K=[];for(let de of[-.7,.7])K.push([ie(de,ue*.66),.16,ue*.68,.16]);_(new jt(1,1,1),s("#dfe8e2"),K);let ae=Math.atan2(U,R),X=[];for(let de=ue*.34;de<ue;de+=.95)X.push([ie(0,de),1.4,.11,.11,ae]);_(new jt(1,1,1),s("#dfe8e2"),X)},backwall:(P,V)=>{let ce=[],Q=[],le=[],B=A=>{let R=c.seats[p(A)];return[h(A)+R[1]+.4,R[3]]};for(let A=P;A<V-.01;A+=1.5){let R=Math.min(V,A+1.5),[U,re]=B(A),[ge,Ee]=B(R-.01),ie=(ue,K,ae)=>e(...t(K,ue),ae);ce.push([ie(A,U,0),ie(R,ge,0),ie(R,ge,Ee+6),ie(A,U,re+6)]),Q.push([ie(A,U-.5,re+6.05),ie(R,ge-.5,Ee+6.05),ie(R,ge+.7,Ee+6.05),ie(A,U+.7,re+6.05)]),le.push([ie(A,U-.15,re+3),.35,6,.35,A*kt])}n(r(ce),s("#35705a",{side:Et,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(Q),s("#5d9a80",{side:Et}),!1),_(new jt(1,1,1),s("#2b5a48"),le);let L=(A,R,U,re,ge,Ee=512)=>{let[ie,ue]=B(A),K=o(Ee,Math.round(Ee*U/R),ge),ae=new Tn,X=new Tt(new jt(R+.8,U+.8,1),s("#1b3a2e")),de=new Tt(new In(R,U),new Qt({map:K,fog:!1}));de.position.z=.56,ae.add(X,de),ae.position.copy(e(...t(ie+3,A),ue+6+re+U/2)),ae.lookAt(e(0,0,30)),i.add(ae);for(let fe of[-R*.36,R*.36]){let[De,Ce]=t(ie+3.6,A),We=A*kt;n(new Xt(.4,.5,ue+6+re,8),d,!1,!1).position.copy(e(De+fe*Math.cos(We),Ce-fe*Math.sin(We),(ue+6+re)/2))}};L(-4.6,22,11,3.5,(A,R,U)=>{A.fillStyle="#071224",A.fillRect(0,0,R,U),A.textBaseline="middle",A.fillStyle="#f5a623",A.font=`400 ${U*.2}px 'Bebas Neue',Impact,sans-serif`,A.textAlign="center",A.fillText("LINE SCORE",R/2,U*.15),A.fillStyle="#fff",["GUEST","HOME"].forEach((re,ge)=>{let Ee=U*(.46+ge*.3);A.font=`400 ${U*.22}px 'Bebas Neue',Impact,sans-serif`,A.textAlign="left",A.fillText(re,R*.06,Ee),A.textAlign="center",["3 7 0","4 8 1"][ge].split(" ").forEach((ie,ue)=>{A.fillStyle=ue?"#fff":"#f5a623",A.fillText(ie,R*(.62+ue*.14),Ee),A.fillStyle="#fff"})})}),L(20.5,17,7,1.2,(A,R,U)=>{A.fillStyle="#0d1f3c",A.fillRect(0,0,R,U),A.strokeStyle="#f5a623",A.lineWidth=9,A.strokeRect(9,9,R-18,U-18),A.textAlign="center",A.textBaseline="middle",A.font=`400 ${U*.58}px 'Bebas Neue',Impact,sans-serif`,A.fillStyle="#fff",A.fillText("CAGE NIGHT",R/2,U*.54)}),L(29.5,17,7,1.2,(A,R,U)=>{A.fillStyle="#f2efe2",A.fillRect(0,0,R,U),A.fillStyle="#b0273a",A.textAlign="center",A.textBaseline="middle",A.font=`400 ${U*.58}px 'Bebas Neue',Impact,sans-serif`,A.fillText("HIT IT HERE",R/2,U*.54)})},redseat:P=>{let V=c.seats[p(P)];if(!V)return;let ce=.62,Q=n(new jt(1.7,1.9,1.5),new Qt({color:"#e0202c"}),!1,!1);Q.position.copy(e(...t(h(P)+m(V[0],V[1],ce),P),m(V[2],V[3],ce)+1.1)),Q.rotation.y=-P*kt}});let we=P=>{let V=p(P);return Math.max(l[V].h1,l[V+1].h0)};for(let[P,...V]of c.props)ye[P]?.(...V);if(be.length){let P=new Qt({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:di});P.onBeforeCompile=Q=>{Q.uniforms.clock=M,Q.vertexShader=`uniform float clock;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let V=new Xt(.35,1,1,8,6,!0);V.translate(0,.5,0),_(V,P,be.map(([Q,le])=>[Q,1.1,le,1.1]));let ce=be.map(([Q,le])=>{let B=new gs(new Ji({map:g,color:"#9fd4ff",transparent:!0,opacity:.32,blending:di,depthWrite:!1}));return B.scale.set(11,le*.9,1),B.position.copy(Q),B.position.y+=le*.55,B});i.add(...ce)}}function P_({S:i,V:e,pol:t,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(ie=>ie[0]==="dome"))return h;let u=_f((a.seed||11)+77),f=a.city??.7,d=(a.props||[]).filter(ie=>ie[0]==="water"),g=(a.props||[]).filter(ie=>ie[0]==="brick"||ie[0]==="flats"),M=(a.props||[]).filter(ie=>ie[0]==="span"),m=(a.props||[]).filter(ie=>ie[0]==="arch"||ie[0]==="needle"),p=.32,y=Math.cos(p),E=Math.sin(p),v=132,D=88,b=24,_={clippingPlanes:[c]},w=[[o[0],-45],[o.at(-1),45]].map(([ie,ue])=>t(ie.r*1.12,ue)),G=(ie,ue,[K,ae])=>{let X=gn((ie*K+ue*ae)/(K*K+ae*ae),0,1);return Math.hypot(ie-K*X,ue-ae*X)},N=(ie,ue,K=0)=>{let ae=Math.hypot(ie,ue),X=Math.atan2(ie,ue)/kt,de=Math.abs(X),fe=a.boston&&X>-37&&X<-9;return ae>1130||!fe&&w.some(De=>G(ie,ue,De)<150+K)||de<=50&&ae<l(gn(X,-45,45))+(fe?34:80)+K||fe&&[[-128,158],[-62,232]].some(([De,Ce])=>Math.hypot(ie-De,ue-Ce)<19)||d.some(([,De,Ce])=>X>De-1&&X<Ce+1&&ae<915)||g.some(([De,Ce,We])=>De==="flats"?X>Ce-4&&X<We+4&&ae<l(gn(X,-45,45))+116:de<=60&&Math.abs(X-Ce)<22&&ae<370)||m.some(De=>{let[Ce,We]=t(De[0]==="arch"?640:620,De[1]);return Math.hypot(ie-Ce,ue-We)<(De[0]==="arch"?96:34)})?!1:!M.some(De=>Math.abs(X-De[1])<24&&Math.abs(ae-420)<34)},$=new Gt,te=new zn,j=new W(0,1,0),pe=new Rt,Se=(ie,ue)=>[ie*y-ue*E,ie*E+ue*y],be=(ie,ue,K,ae)=>{if(!K.length)return;let X=new $n(ie,ue,K.length);K.forEach(([de,fe,De,Ce,We,et,lt,q],Nt)=>{X.setMatrixAt(Nt,$.compose(e(de,fe,De),te.setFromAxisAngle(j,lt),new W(Ce,We,et))),ae&&X.setColorAt(Nt,pe.set(q))}),i.add(X),K.close&&h.push(X)},ye=[],we=[],P=[],V=[],ce=[],Q=9,le=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],B=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let ie=-Q;ie<=Q;ie++)for(let ue=-13;ue<=13;ue++){let K=u()<.05+.1*(1-f),ae=4,X=2,de=(v-b)/ae,fe=(D-b)/X;for(let De=0;De<ae;De++)for(let Ce=0;Ce<X;Ce++){let[We,et]=Se(ie*v+(De+.5)*de-(v-b)/2,ue*D+(Ce+.5)*fe-(D-b)/2),lt=Math.hypot(We,et);if(!N(We,et)){u();continue}if(K||u()<.1*(1.4-f)){for(let Jt=0;Jt<3;Jt++){let dt=5+u()*4;V.push([We+(u()-.5)*de,et+(u()-.5)*fe,dt*.95+2,dt,dt*1.05,dt,u()*6,["#24482b","#2c5530","#1d3d28"][Jt]])}continue}let q=gn((lt-420)/560,0,1),Nt=u()<.1+q*(.25+.6*f),bt=Nt?30+u()**1.8*(26+74*q*(.35+f)):15+u()*13,zt=de-1.5-u()*3,Ze=fe-3-u()*5;(Nt?we:ye).push([We,et,bt/2-.5,zt,bt,Ze,p,(Nt?B:le)[Math.floor(u()*(Nt?5:7))]]),!Nt&&u()<.62&&P.push([We,et,bt-.5,zt+1.4,5+u()*4,Ze+1.4,p,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(u()*4)]])}for(let[De,Ce]of[[-v/2,-D/2],[0,-D/2],[-v/2,0],[v/4,-D/2],[-v/4,-D/2]]){let[We,et]=Se(ie*v+De,ue*D+Ce);if(N(We,et,6)&&(ce.push(e(We,et,11)),u()<.75)){let lt=4.2+u()*3,[q,Nt]=Se(ie*v+De+9,ue*D+Ce+9);V.push([q,Nt,lt+2.5,lt,lt*1.1,lt,0,"#28502e"])}}}let L=(ie,ue,K)=>r(256,256,(ae,X)=>{ae.fillStyle="#000",ae.fillRect(0,0,X,X);for(let de=0;de<ue;de++)for(let fe=0;fe<ie;fe++)u()<K&&(ae.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(u()**1.5*4)],ae.globalAlpha=.35+u()*.65,ae.fillRect((fe+.28)*X/ie,(de+.26)*X/ue,X/ie*.44,X/ue*.5));ae.globalAlpha=1}),A=(ie,ue,K,ae)=>new tn({roughness:.9,emissive:"#fff",emissiveMap:L(ie,ue,K),emissiveIntensity:ae,..._}),R=new tn({color:"#8b8794",roughness:1,..._}),U=new jt(1,1,1),re=ie=>[ie,ie,R,R,ie,ie],ge=([ie,ue])=>{let K=Math.atan2(ie,ue)/kt;return!!a.boston&&K>-40&&K<-6&&Math.hypot(ie,ue)<l(K)+96},Ee=(ie,ue,K)=>{be(ie,ue,K.filter(X=>!ge(X)),!0);let ae=K.filter(ge);ae.close=!0,be(ie,ue,ae,!0)};Ee(U,re(A(4,3,.5,.8)),ye),Ee(U,re(A(7,11,.34,.6)),we);{let ie=new an,ue=[-.5,0,.5],K=[.5,0,.5],ae=[.5,0,-.5],X=[-.5,0,-.5],de=[-.5,1,0],fe=[.5,1,0];ie.setAttribute("position",new Dt([ue,K,fe,ue,fe,de,ae,X,de,ae,de,fe,K,ae,fe,X,ue,de].flat(),3)),ie.computeVertexNormals(),Ee(ie,new tn({roughness:.95,..._}),P)}Ee(new cr(1,1),new tn({roughness:1,emissive:"#16301c",emissiveIntensity:.5,..._}),V),ce.length&&i.add(new _s(new an().setFromPoints(ce),new Ki({color:"#ffc67a",size:7,map:L_(r),transparent:!0,depthWrite:!1,blending:di,..._})));{let ie=r(528,352,(X,de,fe)=>{let De=de/v;X.fillStyle="#262a36",X.fillRect(0,0,de,fe),X.fillStyle="#39403c",X.fillRect(b/2*De,b/2*De,de-b*De,fe-b*De),X.strokeStyle="#5a5d68",X.lineWidth=6,X.strokeRect(b/2*De,b/2*De,de-b*De,fe-b*De),X.fillStyle="rgba(240,205,130,.5)";for(let Ce=0;Ce<12;Ce++)X.fillRect(Ce*de/12,-1,de/26,3),X.fillRect(-1,Ce*fe/12,3,fe/26);for(let[Ce,We]of[[0,0],[de/2,0],[de/4,0],[de*.75,0],[0,fe/2]])for(let[et,lt]of[[0,0],[de,0],[0,fe],[de,fe]]){let q=X.createRadialGradient(Ce+et,We+lt,0,Ce+et,We+lt,70);q.addColorStop(0,"rgba(255,196,120,.55)"),q.addColorStop(1,"rgba(255,196,120,0)"),X.fillStyle=q,X.fillRect(0,0,de,fe)}});ie.wrapS=ie.wrapT=On;let ue=new In(2640,2640),K=ue.attributes.uv;for(let X=0;X<K.count;X++)K.setXY(X,K.getX(X)*2640/v+.5,K.getY(X)*2640/D+.5);ue.rotateX(-Math.PI/2);let ae=n(ue,new tn({map:ie,emissive:"#fff",emissiveMap:ie,emissiveIntensity:.35,roughness:1}),!1,!1);ae.rotation.y=p,ae.position.y=-.4}{let ie=r(4096,256,(K,ae,X)=>{K.clearRect(0,0,ae,X);for(let[de,fe,De]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let Ce=0;Ce<ae;){let We=De*(.4+u()),et=X*fe*(.22+u()**2.2*.7*(.35+.65*f)+.08);K.fillStyle=de,K.fillRect(Ce,X-et,We+1,et),K.fillStyle="#ffd9a0";for(let lt=0;lt<We*et/260;lt++)K.globalAlpha=.25+u()*.6,K.fillRect(Ce+2+u()*(We-4),X-et+4+u()*(et-6),2,2);K.globalAlpha=1,Ce+=We}}),ue=new Tt(new Xt(1190,1190,150,96,1,!0),new Qt({map:ie,side:bn,transparent:!0,alphaTest:.5,fog:!1}));ie.wrapS=On,ie.repeat.x=2,ue.position.y=70,i.add(ue)}return h}var L_=i=>i(64,64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)});function D_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h}){let u=new Gt,f=new zn,d=new W(0,1,0),g=[],M=[],m=200,p=new jt(1,1,1),y=(C,z,I,Z=0)=>{let[J,ee]=t(z,45*C);return e(J+C*I*Math.SQRT1_2,ee-I*Math.SQRT1_2,Z)},E=(C,z,I)=>{if(!I.length)return;let Z=new $n(C,z,I.length);return I.forEach(([J,ee,Te,he,Be=0],Ye)=>Z.setMatrixAt(Ye,u.compose(J,f.setFromAxisAngle(d,Be),new W(ee,Te,he)))),i.add(Z),Z},v=(C,z,I,Z,J,ee,Te=!0)=>{let he=n(p,ee,Te);return he.scale.set(z,I,Z),he.position.copy(C),he.rotation.y=J,he},D=(C,z,I)=>Rs(gn((C-z)/(I-z),0,1)),b=(C,z,I)=>(C*z-I)*Math.SQRT1_2,_=(C,z,I)=>(C*z+I)*Math.SQRT1_2,w=o(256,256,(C,z)=>{C.clearRect(0,0,z,z),C.strokeStyle="rgba(196,203,206,.85)",C.lineWidth=5;for(let I=-8;I<=8;I++)C.beginPath(),C.moveTo(I*32,0),C.lineTo(I*32+z,z),C.stroke(),C.beginPath(),C.moveTo(I*32+z,0),C.lineTo(I*32,z),C.stroke()});w.wrapS=w.wrapT=On;let G=new tn({map:w,transparent:!0,side:Et,depthWrite:!1,roughness:.6,metalness:.2}),N=s("#aeb6ba",{metalness:.5,roughness:.45}),$=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),te=(C,z,I,Z=.3)=>{let J=[],ee=[],Te=[],he=[];C.slice(0,-1).forEach((Ye,ze)=>{let ht=C[ze+1],at=Ye.distanceTo(ht),Fe=Math.max(1,Math.round(at/9)),it=-Math.atan2(ht.z-Ye.z,ht.x-Ye.x);J.push([Ye,ht,ht.clone().setY(ht.y+z),Ye.clone().setY(Ye.y+z)]),ee.push(at);for(let tt=0;tt<=Fe;tt++)Te.push([Ye.clone().lerp(ht,tt/Fe).add(new W(0,z/2,0)),.17,z,.17]);let yt=Ye.clone().lerp(ht,.5);yt.y+=z,he.push(new Gt().compose(yt,new zn().setFromEuler(new fi(0,it,Math.atan2(ht.y-Ye.y,Math.hypot(ht.x-Ye.x,ht.z-Ye.z)),"YXZ")),new W(at+.1,Z,Z)))});let Be=new $n(p,I,he.length);he.forEach((Ye,ze)=>Be.setMatrixAt(ze,Ye)),i.add(Be),n(r(J,Ye=>[0,0,ee[Ye]/3,z/3]),G,!1,!1),E(new Xt(1,1,1,6),N,Te)},j=new Gt().makeScale(0,0,0),pe=C=>{g.forEach(I=>{I.visible=!!C});let z=C&&C.A.clone().sub(C.E).setY(0).normalize();for(let I of M){let Z=I.hide?.(C);I.at.forEach((J,ee)=>I.m.setMatrixAt(ee,(Z?Z[ee]:z&&J.clone().sub(C.E).dot(z)<215)?j:I.was[ee])),I.m.instanceMatrix.needsUpdate=!0}},Se=C=>o(256,512,(z,I,Z)=>{if(z.clearRect(0,0,I,Z),C==="pine"){z.fillStyle="#4b3a2c",z.fillRect(I/2-4,Z*.1,8,Z*.9);for(let he=Z*.04,Be=0;he<Z*.86;he+=Z*.033,Be++){let Ye=(8+he/Z*118)*(.72+a()*.42);for(let ze of[-1,1])for(let ht=0;ht<26;ht++){let at=a(),Fe=I/2+ze*at*Ye,it=he+at*12+(a()-.5)*17;z.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],z.globalAlpha=.9,z.beginPath(),z.ellipse(Fe,it,5+a()*9,2+a()*3,ze*.35,0,7),z.fill()}}z.globalAlpha=1;return}let J=C==="birch",ee=J?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],Te=(he,Be,Ye,ze,ht,at)=>{let Fe=he+Math.sin(Ye)*ze,it=Be-Math.cos(Ye)*ze;if(z.strokeStyle=ee[at>3?0:1],z.lineWidth=Math.max(1.1,ht),z.lineCap="round",z.beginPath(),z.moveTo(he,Be),z.quadraticCurveTo((he+Fe)/2+(a()-.5)*ze*.16,(Be+it)/2,Fe,it),z.stroke(),!at){if(C==="oak")for(let tt=0;tt<2;tt++)a()<.5&&(z.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],z.fillRect(Fe+a()*6-3,it+a()*6-3,4,3));return}let yt=at>4?2:2+(a()<.55?1:0);for(let tt=0;tt<yt;tt++)Te(Fe,it,Ye*.82+(tt-(yt-1)/2)*(.52+a()*.28)+(a()-.5)*.16,ze*(.68+a()*.16),ht*.64,at-1);at>2&&Te(dn(he,Fe,.6),dn(Be,it,.6),Ye+(a()<.5?-1:1)*(.6+a()*.35),ze*.6,ht*.45,at-2)};Te(I/2,Z,(a()-.5)*.1,Z*(J?.3:.27),J?9:15,6)}),be=(()=>{let C=new In(1,1),z=C.clone().rotateY(Math.PI/2),I=Pl([C,z]);return I.translate(0,.5,0),I})(),ye=(C,z,I,Z=0)=>{n(new Xt(.16,.3,I,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(e(C,z,Z+I/2)),n(new vn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(e(C,z,Z+I+.2));let Te=o(190,100,(Ye,ze,ht)=>{for(let at=0;at<13;at++)Ye.fillStyle=at%2?"#f2f2f0":"#b0273a",Ye.fillRect(0,at*ht/13,ze,ht/13+1);Ye.fillStyle="#1f2f63",Ye.fillRect(0,0,ze*.4,ht*7/13),Ye.fillStyle="#fff";for(let at=0;at<9;at++)for(let Fe=at%2;Fe<11;Fe+=2)Ye.fillRect(4+Fe*6.4,3.5+at*5.4,2.6,2.6)}),he=new In(9.5,5.4,12,1),Be=he.attributes.position;for(let Ye=0;Ye<Be.count;Ye++)Be.setZ(Ye,Math.sin((Be.getX(Ye)+4.7)*1.1)*.4);he.computeVertexNormals(),n(he,new tn({map:Te,side:Et,emissive:"#fff",emissiveMap:Te,emissiveIntensity:.2}),!1,!1).position.copy(e(C+4.95,z,Z+I-3.4))};if(l.own===2)return N_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:y,many:E,put:v,run:te,link:G,pipe:N,yellow:$,box:p,offOf:b,alongOf:_,later:g,woods:M,paintTree:Se,cross:be,flagpole:ye}),pe;let we=l.own===3,P=Math.SQRT1_2,V=(C,z={})=>s(C,{side:Et,...z}),ce=11,Q=(C,z)=>{let I=D(C,178,206);return Math.max(ce*D(-z,dn(33,84,I),dn(60,99,I)),8*D(-(C+z)*P,31,58)*(1-D((z-C)*P,45,120)))*(1-.72*D(-C,74,126)*D(-z,-40,20))},le=(C,z,I=0)=>{let Z=Q(C,z)+I-(we?ce:0),J=-100-z,ee=C+12;return we?e((J-ee)*P,(J+ee)*P,Z):e((C-z)*P,(C+z)*P,Z)},B=(C,z)=>we?[(z-C)*P-12,-100-(C+z)*P]:[(C+z)*P,(z-C)*P],L=(C,z)=>({P:C,turn:z,by:(I,Z,J,ee=0)=>{let[Te,he]=t(Z,45*I);return C(Te+I*J*P,he-J*P,ee)}}),A=L((C,z,I=0)=>le((C+z)*P,(z-C)*P,I),we?Math.PI/2:0),R=L((C,z,I=0)=>le((z-C)*P-12,-100-(C+z)*P,I),we?0:-Math.PI/2),U=we?Math.PI*.75:Math.PI/4,re=(C,z,I)=>{let Z=!1;for(let J=0,ee=C.length-1;J<C.length;ee=J++){let[Te,he]=C[J],[Be,Ye]=C[ee];he>I!=Ye>I&&z<(Be-Te)*(I-he)/(Ye-he)+Te&&(Z=!Z)}return Z},ge=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],Ee=[[195,-82],[197,50],[196,88],[277,84],[305,38],[262,-35],[284,-69],[214,-88]],ie=[271,-36],ue=(C,z)=>[ie[0]+C*Math.cos(z*kt),ie[1]+C*Math.sin(z*kt)],K=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(C,z)=>ue(86,48-z*8))],ae=[[196,-27],[230,-27],[230,28],[196,28]],X=[[252,-176],[252,-128],[318,-112],[326,-162]],de=[[204,-140],[226,-142],[232,-96],[226,-78],[204,-78]],fe=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],De=(C,z)=>{let[I,Z]=t(C,z);return[(I+Z)*P,(Z-I)*P]},Ce=(C,z)=>{let[I,Z]=t(C,z);return[(Z-I)*P-12,-100-(I+Z)*P]},We=(C,z,I=-45,Z=45)=>Array.from({length:31},(J,ee)=>C(z,dn(I,Z,ee/30))),et=(C,z,I)=>C>0?[z,-I]:[-I,z],lt=(C,z,I)=>C>0?[I-12,-100-z].map((Z,J)=>J?Z:-I-12):[z-12,-100+I];{let z=o(2048,2048,(he,Be)=>{let Ye=Be/1040,ze=(tt,mt)=>{he.beginPath(),tt.forEach((gt,wt)=>he[wt?"lineTo":"moveTo"](...gt)),he.closePath(),he.fillStyle=mt,he.fill()},ht=(tt,mt,gt,wt,en,hn,Dn,wn=1.6,ln)=>{for(let Mn=0;Mn<tt;Mn++){let Zn=dn(wt,hn,a()),xi=dn(en,Dn,a());ln&&!ln(Zn,xi)||(he.globalAlpha=gt*(.4+a()*.6),he.fillStyle=mt[Math.floor(a()*mt.length)],he.fillRect(Zn,xi,.5+a()*wn,.5+a()*wn*.7))}he.globalAlpha=1};he.setTransform(Ye,0,0,Ye,460*Ye,520*Ye),he.fillStyle="#6a5037",he.fillRect(-460,-520,1040,1040),ht(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),ze(fe,"#526f30"),ht(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(tt,mt)=>re(fe,tt,mt));{let[tt,mt]=[-398,-161],gt="#97846f",wt=(hn,Dn)=>[tt+(hn+Dn)*P,mt+(hn-Dn)*P],en=(hn,Dn,wn,ln)=>{he.beginPath(),he.arc(hn,Dn,wn,0,7),he.fillStyle=ln,he.fill()};he.save(),ze([wt(-6,-6),wt(240,-6),wt(240,240),wt(-6,240)],"rgba(0,0,0,0)"),he.clip(),en(tt+60,mt,95,gt),he.restore(),ze([wt(7,7),wt(84,7),wt(84,84),wt(7,84)],"#526f30"),en(tt,mt,14,gt),en(tt+60,mt,9,gt),he.strokeStyle="#efece2",he.lineWidth=.6;for(let hn of[wt(300,0),wt(0,300)])he.beginPath(),he.moveTo(tt,mt),he.lineTo(...hn),he.stroke()}ze([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),ze([[110,-18],[196,-9],[196,-84],[150,-72]],"#5f7836"),ht(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),ze([[-96,-80],[-96,-61],[118,-61],[150,-74],[150,-82],[30,-78]],"#77736b");for(let[tt,mt]of[[de,"#8d877c"],[ge,"#77787b"],[Ee,"#7e7d7b"],[ae,"#85837e"],[K,"#8f8e8a"],[X,"#a08a68"]]){ze(tt,mt);let gt=tt.map(en=>en[0]),wt=tt.map(en=>en[1]);ht(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...gt),Math.min(...wt),Math.max(...gt),Math.max(...wt),1,(en,hn)=>re(tt,en,hn))}{let tt=(mt,gt,wt)=>{he.beginPath(),he.arc(...mt,gt,0,7),he.fillStyle=wt,he.fill()};he.save(),ze([ue(-4,0),ue(86,-45),ue(110,0),ue(86,45)],"rgba(0,0,0,0)"),he.clip(),tt(ue(30,0),40,"#9b8f7d"),he.restore(),tt(ue(0,0),7,"#9b8f7d"),tt(ue(32,0),3,"#b3a893"),he.strokeStyle="#f2efe6",he.lineWidth=.7;for(let mt of[-45,45])he.beginPath(),he.moveTo(...ue(1,mt)),he.lineTo(...ue(85,mt)),he.stroke()}he.strokeStyle="rgba(240,240,236,.5)",he.lineWidth=.5;for(let tt=-280;tt<-186;tt+=10)he.beginPath(),he.moveTo(253,tt),he.lineTo(235,tt),he.stroke();for(let tt=92;tt<250;tt+=10)he.beginPath(),he.moveTo(tt,-317),he.lineTo(tt,-299),he.stroke();{let tt=he.createLinearGradient(-97,0,-46,0);tt.addColorStop(0,"rgba(106,80,55,1)"),tt.addColorStop(.25,"rgba(106,80,55,1)"),tt.addColorStop(1,"rgba(106,80,55,0)"),he.fillStyle=tt,he.fillRect(-97,-81,52,56),ht(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let at=tt=>{he.save(),he.beginPath(),[tt(0,0),...We(tt,200)].forEach((mt,gt)=>he[gt?"lineTo":"moveTo"](...mt)),he.clip();for(let mt=-45;mt<60;mt++)he.fillStyle=mt&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",he.fillRect(-440,mt*9.5,880,9.5),he.fillRect(mt*9.5,-440,9.5,880);he.restore()},Fe="#4b6b2c",it="#96765f",yt="#6d6e69";ze([...We(De,201),et(1,200,7),et(1,80,14),et(1,40,24),et(1,0,24),[-24,-14],[-24,0],et(-1,40,24),et(-1,80,14),et(-1,200,7)],Fe),at(De),ze([[-20,-20],[58,-19],...We((tt,mt)=>{let[gt,wt]=t(tt,mt);return[(gt+wt+50)*P,(wt+50-gt)*P]},59,-78,78).reverse(),[-19,58]],it),ze([[6,6],[64,4],[66,66],[4,64]],Fe);{let[tt,mt]=De(50,0);he.beginPath(),he.arc(tt,mt,5.6,0,7),he.fillStyle=it,he.fill()}ze([...We(Ce,201),lt(1,200,24),lt(1,0,24),lt(-1,0,20),lt(-1,60,15),lt(-1,200,5)],Fe),at(Ce);{let[tt,mt]=Ce(43,0);he.beginPath(),he.arc(tt,mt,58,0,7),he.fillStyle=yt,he.fill(),ze([lt(1,46,24),lt(1,-8,24),lt(-1,-8,20),lt(-1,50,14),[tt,mt]],yt)}he.strokeStyle="#efece2",he.lineWidth=.5;for(let[tt,mt]of[[De,45],[De,-45],[Ce,45],[Ce,-45]])he.beginPath(),he.moveTo(...tt(2,mt)),he.lineTo(...tt(200,mt)),he.stroke()});z.anisotropy=8;let I=180,Z=1300,J=new In(Z,Z,I,I);J.rotateX(-Math.PI/2),J.translate(0,0,-60);let ee=J.attributes.position,Te=J.attributes.uv;for(let he=0;he<ee.count;he++){let[Be,Ye]=B(ee.getX(he),-ee.getZ(he));ee.setY(he,le(Be,Ye,-.25).y),Te.setXY(he,gn((Be+460)/1040,.004,.996),gn(1-(Ye+520)/1040,.004,.996))}J.computeVertexNormals(),n(J,new tn({map:z,roughness:1}),!1)}let q=V("#1b5a3f",{roughness:.85}),Nt=V("#17181b",{roughness:1}),bt=C=>{let z=[];for(let I=-45;I<=45;I+=3)z.push(C.P(...t(m+.3,I)));return z},zt=(C,z,I)=>{let Z=[],J=(ee,Te)=>C.P(...t(m-.1,ee),Te);for(let ee=0;ee<6;ee++){let Te=dn(z,I,ee/6),he=dn(z,I,(ee+1)/6);Z.push([J(Te,.15),J(he,.15),J(he,3.7),J(Te,3.7)])}n(r(Z),q,!0)};te(bt(A),4,$,.4),te(bt(R),4,$,.4),zt(A,-9,4),zt(R,-10,-.8),zt(R,.4,9),te([A.by(1,68,19),A.by(1,130,12),A.by(1,m,7),A.P(...t(m+.3,45))],4,$,.3),te([A.by(-1,75,19),A.by(-1,140,12),A.by(-1,m,7),A.P(...t(m+.3,-45))],4,N,.22);for(let C of[-1,1])te([A.by(C,6,25),A.by(C,42,20)],5,N,.2);te([R.P(...t(m+.3,45)),R.by(1,m,25),R.by(1,60,29)],4,$,.3),te([R.by(1,60,29),R.by(1,46,24)],5,N,.2),te([R.by(1,20,24),R.by(1,-2,27)],5,N,.2),te([R.P(...t(m+.3,-45)),R.by(-1,m,5),R.by(-1,76,17)],4,$,.3),te([R.by(-1,76,17),R.by(-1,49,15)],5,N,.2),te([R.by(-1,23,15),R.by(-1,4,26)],5,N,.2);for(let C of[A,R])E(new Xt(1,1,1,8),s("#f2c81e"),[-1,1].map(z=>[C.P(...t(m+.6,45*z),6),.3,12,.3]));let Ze=(C,z,I,Z,J)=>{te([C.by(-1,4,26),C.P(-z,I),C.P(z,I),C.by(1,4,26)],Z,N,.2),n(r([[C.P(-z,I,Z),C.P(z,I,Z),C.P(z,I+4,Z+3.5),C.P(-z,I+4,Z+3.5)]],()=>[0,0,9,2]),G,!1,!1),n(r([[C.P(-J,I+.3,.1),C.P(J,I+.3,.1),C.P(J,I+.3,4.6),C.P(-J,I+.3,4.6)]]),Nt,!0)};Ze(A,14,-25,13,11),Ze(R,17,-24,14,17);{let C=A,z=(J,ee,Te,he,Be,Ye,ze)=>{let ht=C.P(J,ee,0);return ht.y=C.P(J,-45,0).y+Te,v(ht,he,Be,Ye,C.turn,ze)};z(2,-45,4.6,10,9.6,8,s("#23914c")),z(2,-45,9.7,11.4,.6,9.6,s("#17633a")),z(2,-40.9,6.4,5,3,.25,s("#1a743c")),z(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let I=[],Z=[C.by(-1,46,28),C.by(-1,8,32),C.P(-15,-30),C.P(15,-30),C.by(1,8,32),C.by(1,40,28)];Z.slice(0,-1).forEach((J,ee)=>{let Te=Z[ee+1],he=J.distanceTo(Te),Be=Math.atan2(-(Te.z-J.z),Te.x-J.x);for(let Ye=0;Ye<he;Ye+=1.75)for(let ze=0;ze<3;ze++)I.push([J.clone().lerp(Te,(Ye+ze%2*.8)/he).setY(we?-ce+.5+ze*.95:.5+ze*.95),1.9+a()*.8,1.1,1.5,Be+a()*.25])}),E(new ji(.62,0),s("#74757a",{flatShading:!0}),I)}let Jt=(()=>{let C=o(256,256,(z,I,Z)=>{z.fillStyle="#27315c",z.fillRect(0,0,I,Z);for(let J=0;J<Z;J+=16)z.fillStyle="rgba(0,0,12,.4)",z.fillRect(0,J,I,2.6),z.fillStyle="rgba(255,255,255,.05)",z.fillRect(0,J+3,I,3)});return new tn({map:C,roughness:.75,side:Et})})(),dt=V("#f1f1ec",{roughness:.6}),St=s("#8b8a86");{let C=R,z=(I,Z,J,ee,Te,he,Be)=>{let Ye=v(C.P(I,Z,J),ee,Te,he,C.turn,Be);return g.push(Ye),Ye};z(-2,-34,1.2,14,2.4,9,St),z(-2,-34,8,14,11.4,9,Jt),z(-2,-33.4,14,15.6,.8,11.4,dt);for(let I of[-3.4,3.4])z(-2+I,-29.4,11.2,5.6,3.4,.25,s("#1c2446")),z(-2+I,-29.3,9.4,5.9,.25,.3,dt);z(-2,-29.35,11.2,.4,3.8,.3,s("#d8c27a")),z(-11.4,-34,6.6,5,.4,8,s("#7d6248")),z(-11.4,-30,8.4,5,.3,.3,s("#7d6248"));for(let[I,Z]of[[-13.6,-30],[-9.4,-30],[-13.6,-38],[-9.4,-38]])z(I,Z,4.4,.4,8.4,.4,s("#7d6248"))}let F=o(512,128,(C,z,I)=>{C.fillStyle="#d3ad77",C.fillRect(0,0,z,I);for(let Z=0;Z<170;Z++){C.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,C.lineWidth=1+a()*2;let J=a()*I;C.beginPath(),C.moveTo(0,J),C.bezierCurveTo(z*.3,J+a()*14-7,z*.6,J+a()*14-7,z,J),C.stroke()}C.fillStyle="rgba(70,40,15,.45)";for(let Z=0;Z<8;Z++)C.fillRect(Z*64,0,1.8,I)}),S=new tn({map:F,roughness:.85,side:Et}),Me=V("#4b372b"),ke=V("#4a4d50"),Oe=s("#c59d64"),Ke=(C,z,I,Z,J,ee,Te,he)=>{let Be=J+ee,Ye=Math.PI/2-z*Math.PI/4+C.turn,ze=(gt,wt,en)=>C.by(z,gt,wt,en),ht=(gt,wt,en,hn,Dn,wn,ln=wn)=>[ze(gt,en,Dn),ze(wt,hn,Dn),ze(wt,hn,ln),ze(gt,en,wn)],at=Te?Jt:S,Fe=Te?1:0,it=(I+Z)/2,yt=Z-I;n(r([ht(I,Z,Be,Be,Fe,7.9),ht(I,I,J,Be,Fe,9,7.9),ht(Z,Z,J,Be,Fe,9,7.9)],gt=>gt?[0,0,.5,1]:[0,0,Te?3:1,1]),at,!0),Te&&(n(r([ht(I+.2,Z-.2,Be-.15,Be-.15,1,7.8),ht(I+.15,I+.15,J+.5,Be,1,8.8,7.8),ht(Z-.15,Z-.15,J+.5,Be,1,8.8,7.8)]),Me,!1),v(ze(it,(J+Be)/2,.5),yt,1,ee,Ye,St)),n(r([[ze(I-1,J-1.8,9.9),ze(Z+1,J-1.8,9.9),ze(Z+1,Be+1,8.1),ze(I-1,Be+1,8.1)]]),ke,!0),n(r([ht(I-1,Z+1,J-1.85,J-1.85,8.8,9.95),ht(I-1.05,I-1.05,J-1.8,Be+1,9.1,9.95,8.15).map((gt,wt)=>wt===1?ze(I-1.05,Be+1,7.3):gt),ht(Z+1.05,Z+1.05,J-1.8,Be+1,9.1,9.95,8.15).map((gt,wt)=>wt===1?ze(Z+1.05,Be+1,7.3):gt),ht(I-1,Z+1,Be+1.05,Be+1.05,7.4,8.15)]),dt,!1);let tt=[],mt=s("#24272b");for(let gt=0;gt<5;gt++)tt.push([ze(dn(I+.3,Z-.3,gt/4),J,4.5),gt%4?.35:.8,9,gt%4?.35:.8,Ye]);if(E(p,dt,tt.filter((gt,wt)=>!(wt%4)||!Te)),Te&&E(p,mt,tt.filter((gt,wt)=>wt%4)),Te||E(p,dt,[I,Z].map(gt=>[ze(gt,Be,4),.8,8,.8,Ye])),v(ze(it,Be-1.6,Fe+1.6),yt-2,.3,1.5,Ye,Te?s("#4a608c"):Oe),v(ze(it,Be-.5,Fe+2.9),yt-2,1.2,.3,Ye,Te?s("#4a608c"):Oe),n(r([ht(I,Z-5,J,J,0,Te?6:3.8)],()=>[0,0,yt/3,1.6]),G,!1,!1),Te){let gt=[],wt=[];for(let ln of[-.3,0,.3])for(let Mn of[Be+.1,Be-.3])gt.push([ze(it+ln*yt,Mn,6.2),2.9,1.7,.25,Ye]),wt.push([ze(it+ln*yt,Mn+(Mn>Be?.1:-.1),6.2),2.3,1.1,.3,Ye]);E(p,dt,gt),E(p,s("#2b3440"),wt),n(new Xt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(ze(z<0?Z-2.4:I+2.4,J+3,2.5));let hn=o(512,64,(ln,Mn,Zn)=>{ln.fillStyle="#f4f5f2",ln.fillRect(0,0,Mn,Zn),ln.fillStyle="#27407c",ln.font="bold 50px Arial",ln.textAlign="center",ln.textBaseline="middle",[...he].forEach((xi,Wi)=>ln.fillText(xi,Mn/2+(Wi-(he.length-1)/2)*50,Zn/2+3))}),Dn=J-2,wn=(ln,Mn)=>ze(it-z*ln,Dn,Mn);n(r([[wn(-4.4,8.75),wn(4.4,8.75),wn(4.4,9.95),wn(-4.4,9.95)]],()=>[0,0,1,1]),new tn({map:hn,side:Et}),!1,!1)}};Ke(A,1,42,68,18,10,!1),Ke(A,-1,46,74,18,10,!1),Ke(R,1,21,45,24,10,!0,"VISITORS"),Ke(R,-1,24,48,15,10,!0,"HOME");let je=(C,z)=>E(p,z,C.flatMap(([I,Z])=>{let J=(ee,Te,he)=>I.clone().add(new W(ee*Math.cos(Z)+he*Math.sin(Z),Te,-ee*Math.sin(Z)+he*Math.cos(Z)));return[[J(0,2.5,0),6.4,.25,2.6,Z],[J(0,1.5,2.4),6.4,.2,.9,Z],[J(0,1.5,-2.4),6.4,.2,.9,Z],[J(-2,1.2,0),.3,2.4,3.6,Z],[J(2,1.2,0),.3,2.4,3.6,Z]]}));je([[R.by(-1,14,27),U],[R.by(1,10,35),U+.8],[le(120,-46),U+.3],[le(140,-50),U-.2]],s("#2b56a8")),je([[R.by(-1,58,24),U],[le(178,-44),U],[le(214,-20),U],[le(214,23),U]],s("#6b5a49"));{let C=[];for(let I=-48;I<116;I+=6)C.push([le(I,-60.5,.3),5.8,1.5,1.6,U]);E(p,s("#86857f"),C),v(le(160,-56,4),18,8,8,U,s("#d9d8cd"));let z=[];for(let I=-8;I<=8;I++)for(let Z of[-4.05,4.05])z.push([le(160+I,-56+Z,4).setY(le(160,-56,4).y),.25,7.6,.2,U]);E(p,s("#bfbeb2"),z)}{let C=new Tn,z=s("#1f5a3a",{roughness:.8}),I=s("#eef0ea",{roughness:.6}),Z=o(256,128,(ze,ht,at)=>{ze.fillStyle="#6f7376",ze.fillRect(0,0,ht,at);for(let Fe=0;Fe<12;Fe++)for(let it=-1;it<18;it++)ze.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,ze.fillRect(it*16+Fe%2*8,Fe*at/12,15,at/12-1)}),J=new tn({map:Z,roughness:.95,side:Et});C.position.copy(le(213,4)),C.rotation.y=(we?Math.PI/2:0)-Math.PI/4,i.add(C);let ee=(ze,ht,at,Fe,it,yt,tt)=>{let mt=new Tt(p,tt);return mt.scale.set(ze,ht,at),mt.position.set(Fe,it,yt),mt.castShadow=mt.receiveShadow=!0,C.add(mt),mt};ee(22,9,11,0,4.5,-1,z);for(let ze of[-10.8,10.8])ee(.9,9,.9,ze,4.5,7.2,I),ee(.7,9,.7,ze,4.5,4.5,I);ee(10.5,4.6,.3,.6,5.6,4.6,I),ee(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let ze=1;ze<6;ze++)ee(9.7,.08,.35,.6,3.7+ze*.63,4.75,s("#b9bab3"));ee(11.4,.35,1.6,.6,3.3,5.2,I),ee(2.2,2.6,.3,-7.8,5.6,4.6,I),ee(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let ze=0;ze<4;ze++)ee(2.2,.6,.2,8.6,7.2-ze*.85,4.6,I);let Te=(ze,ht,at)=>new W(ze,ht,at),he=new Tt(r([[Te(-12.2,9.1,8.6),Te(12.2,9.1,8.6),Te(12.2,13,-1),Te(-12.2,13,-1)],[Te(-12.2,13,-1),Te(12.2,13,-1),Te(12.2,9.1,-8),Te(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),J);he.castShadow=!0,C.add(he),ee(24.6,.8,.4,0,8.9,8.6,I);for(let ze of[-11.05,11.05]){let ht=new Tt(r([[Te(ze,9,7.6),Te(ze,9,-7),Te(ze,12.8,-1),Te(ze,12.8,-.9)]]),V("#1f5a3a"));C.add(ht)}ee(4,8,4,17.5,4,-3,s("#2f7a4b")),ee(4.4,.5,4.4,17.5,8.2,-3,s("#e9ecea"));for(let ze of[13,21.4]){let ht=new Tt(new Xt(1,1,3,10),s("#191b1e"));ht.position.set(ze,1.5,2.6),C.add(ht)}let Be=[],Ye=(ze,ht,at,Fe,it)=>{for(let yt=0;yt<it;yt++)Be.push([le(dn(ze,at,yt/(it-1)),dn(ht,Fe,yt/(it-1)),.7),3.4,1.7,1.8,U+a()*.3])};Ye(203,-28,228,-28,5),Ye(230,-22,230,24,7),Ye(203,29,228,29,5),E(p,s("#5d5e60"),Be)}ye(...(C=>[C.x,-C.z])(A.P(...t(m+4,-3.7))),34,A.P(...t(m+4,-3.7)).y),n(new Xt(.14,.22,30,7),N,!1).position.copy(R.P(...t(m+7,1),15));{let C=[],z=[];for(let[Fe,it]of[[-17,24],[-26,14]]){let yt=tt=>-tt*kt+R.turn;for(let tt=0;tt<5;tt++){let mt=gt=>{let[wt,en]=t(m+9+tt*2.3,Fe);return R.P(wt+gt*Math.cos(Fe*kt),en-gt*Math.sin(Fe*kt),1.2+tt*1.2)};C.push([mt(0),it,.28,1.4,yt(Fe)]);for(let gt of[-it/2+.2,0,it/2-.2]){let wt=mt(gt),en=1.2+tt*1.2;wt.y-=en/2,z.push([wt,.2,en,.2,yt(Fe)])}}}E(p,s("#b9bec2",{metalness:.4,roughness:.4}),C),E(p,s("#6f767b"),z);let[I,Z]=t(m+15,4),J=[];for(let Fe=0;Fe<16;Fe++){let it=Fe/16*6.283;J.push([R.P(I+Math.cos(it)*9,Z+Math.sin(it)*7,.5),2.6,1.8,2,a()*3])}E(new ji(.6,0),s("#8b8984",{flatShading:!0}),J),E(new vn(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([Fe,it,yt])=>[R.P(I+Fe,Z+it,yt*.6),yt,yt,yt]));let ee=(Fe,it,yt)=>R.by(1,Fe,it,yt),Te=[],he=[],Be=Math.PI/4+R.turn;for(let[Fe,it,yt,tt]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])Te.push([ee(Fe,yt,0),ee(it,tt,0),ee(it,tt,11),ee(Fe,yt,11)]);Te.push([ee(100,45,11),ee(168,45,11),ee(168,59,11),ee(100,59,11)]),n(r(Te,Fe=>Fe===2||Fe===3?[0,0,5,4]:[0,0,22,Fe===4?5:4]),G,!1,!1);for(let Fe of[100,117,134,151,168]){for(let it of[45,59])he.push([ee(Fe,it,5.5),.3,11,.3,Be]);he.push([ee(Fe,52,11),.3,.3,14,Be])}for(let Fe of[45,59])he.push([ee(134,Fe,11),68,.3,.3,Be]);E(p,N,he);let Ye=s("#e0a92a"),ze=s("#2f62b5"),ht=s("#b8402f"),at=(Fe,it,yt,tt,mt,gt,wt,en=0)=>v(le(Fe,it,yt),tt,mt,gt,U+en,wt);for(let Fe of[268,288]){at(Fe,-143,5,.6,10,.6,ze);for(let it of[-1,1]){let yt=at(Fe,-143+it*2,5,.45,10.6,.45,ze);yt.rotation.order="YXZ",yt.rotation.x=it*.38}}at(278,-143,10,21,.5,.5,ze);for(let Fe of[274,282])at(Fe,-143,2,2,.3,1,s("#22252a")),at(Fe,-143,6,.1,8,.1,N);at(302,-146,5,8,.5,8,Ye);for(let[Fe,it]of[[298,-150],[306,-150],[298,-142],[306,-142]])at(Fe,it,5.5,.6,11,.6,ze);at(302,-146,11.2,9.4,.6,9.4,ht);{let Fe=at(293,-146,2.7,12,.3,3,Ye);Fe.rotation.order="YXZ",Fe.rotation.z=.46;for(let it of[-1.5,1.5]){let yt=at(293,-146+it,3,12,.9,.2,ht);yt.rotation.order="YXZ",yt.rotation.z=.46}at(308,-146,2.8,.3,5.6,2.6,ze)}for(let Fe of[-214,-206])v(le(259,Fe,4),4,8,4,U,s("#2f7a4b")),v(le(259,Fe,8.2),4.4,.5,4.4,U,s("#e9ecea"));te([ue(26,72),...Array.from({length:13},(Fe,it)=>ue(85,48-it*8)),ue(26,-72)].map(([Fe,it])=>le(Fe,it)),3.4,$,.35),te([ue(18,84),ue(-9,40),ue(-9,-40),ue(18,-84)].map(([Fe,it])=>le(Fe,it)),8,N,.2),E(p,s("#fff"),[ue(50,-45),ue(70.7,0),ue(50,45)].map(([Fe,it])=>[le(Fe,it,.15),1.3,.25,1.3,U]))}{let[C,z]=[-398,-161],I=s("#3d4348"),Z=s("#b9ad97"),J=we?0:-Math.PI/2;for(let ee of[-1,1])v(le(C+14,z+ee*62,3.6),30,7.2,9,J+ee*Math.PI/4*-1+Math.PI/4*1,Z),v(le(C+14,z+ee*62,7.6),33,.8,12,J+ee*Math.PI/4*-1+Math.PI/4,I);te([le(C+6,z-40),le(C-22,z-14),le(C-22,z+14),le(C+6,z+40)],16,N,.3),E(p,s("#fff"),[[C+127,z],[C+64,z-64],[C+64,z+64]].map(([ee,Te])=>[le(ee,Te,.2),1.4,.3,1.4,U]))}{let C=we?A:R,z=o(512,we?300:256,(at,Fe,it)=>{at.fillStyle="#f4f5f2",at.fillRect(0,0,Fe,it);let yt=we?74:8;at.fillStyle="#2446a4",at.fillRect(8,yt,Fe-16,it-yt-8),at.textAlign="center",at.font="bold 40px Arial",at.fillStyle="#f4f5f2",at.fillText("HOME",92,yt+46),at.fillText("GUEST",Fe-96,yt+46),at.font="bold 30px Arial",at.fillText("INN",256,yt+140);for(let[tt,mt]of[["BALL",96],["STRIKE",256],["OUT",Fe-96]])at.fillText(tt,mt,it-44);at.fillStyle="#15181c",at.fillRect(48,yt+58,88,66),at.fillRect(Fe-140,yt+58,88,66),at.fillRect(232,yt+24,48,78)}),[I,Z,J,ee,Te]=we?[123,20,15,8.8,12]:[168,22,14,7,17],he=C.by(-1,I,Z,Te),Be=new Tn,Ye=s(we?"#6a5a48":"#3b3a3c");Be.position.copy(he),Be.lookAt(C.P(0,30,Te-3));let ze=new Tt(p,s("#83898d")),ht=new Tt(new In(J,ee),new Qt({map:z,color:"#c9c9c9"}));ze.scale.set(J+.4,ee+.4,.8),ze.castShadow=!0,ht.position.z=.45,Be.add(ze,ht);for(let at of[-J*.25,J*.25]){let Fe=new Tt(p,Ye);Fe.scale.set(1.1,Te,.9),Fe.position.set(at,-Te/2-1,-.7),Be.add(Fe)}i.add(Be)}let Ue=["oak","oak","bare","bare","bare","birch","pine","pine"].map(C=>({k:C,l:[],m:new Qt({map:Se(C),alphaTest:.32,side:Et,color:C==="pine"?"#b9c5b2":"#cfcdca"})})),Re=(C,z,I,Z)=>[[0,0],[Z,0],[-Z,0],[0,Z],[0,-Z]].some(([J,ee])=>re(C,z+J,I+ee)),Xe=(C,z,I,Z)=>{let J=Math.hypot(C,z),ee=Math.atan2(C,z)/kt,Te=b(1,C,z),he=b(-1,C,z),Be=_(1,C,z),Ye=_(-1,C,z);return Math.abs(ee)<=47&&J<m+9||Be>-34&&Be<m+12&&Te>-2&&Te<I(Be)||Ye>-34&&Ye<m+12&&he>-2&&he<Z(Ye)||J<52},ut=(C,z)=>{if([ge,Ee,ae,de].some(J=>Re(J,C,z,5))||[K,X,fe].some(J=>Re(J,C,z,4))||C>150&&C<200&&z<-24&&z>-96||C>-64&&C<200&&z<-20&&z>-104||Xe((C-z)*P,(C+z)*P,()=>30,J=>J<78?36:J<130?27:12))return!0;let I=-100-z,Z=C+12;return!!Xe((I-Z)*P,(I+Z)*P,J=>J>88&&J<176?66:40,()=>30)},H=(C,z,I,Z,J)=>{let ee=J??(Z?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),Te=ee>5?.48:.7;Ue[ee].l.push([le(C,z,-.5),I*Te,I,I*Te,a()*6])};for(let C=-500;C<560;C+=10)for(let z=-520;z<460;z+=10){let I=C+a()*9,Z=z+a()*9,J=le(I,Z);if(Math.hypot(J.x,J.z+40)>430||ut(I,Z))continue;let ee=[[34,0],[-34,0],[0,34],[0,-34]].some(([he,Be])=>ut(I+he,Z+Be));if(a()>(ee?.97:.46))continue;let Te=a()<(Z<-230&&I<40&&I>-110?.75:Z<-100?.3:.24);H(I,Z,(Te?50:43)*(.72+a()*.5),Te)}for(let[C,z,I,Z]of[[125,-72,66,0],[57,-55,72,2],[66,-64,60,3],[96,-58,58,1],[22,-52,74,0],[6,-58,64,4],[-16,-50,70,2],[-34,-56,62,0],[-46,-74,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[156,-64,50,1],[184,-100,46,2]])H(C,z,I,Z>5,Z);let Ie=[[0,0]];for(let C of[70,130,196])for(let z=-45;z<=45;z+=7.5)Ie.push(t(C,z));for(let C of[-1,1])Ie.push([C*62,26],[C*40,6]);let Ge=(C,z,I)=>{let Z=C.x,J=-C.z,ee=Math.atan2(z.x-Z,-z.z-J),Te=Ie.map(([Be,Ye])=>[Math.atan2(Be-Z,Ye-J),Math.hypot(Be-Z,Ye-J)]),he=(Be,Ye)=>Math.abs(((Be-Ye)/kt+540)%360-180);return I.map(([Be,Ye,ze])=>{let ht=Be.x-Z,at=-Be.z-J,Fe=Math.hypot(ht,at),it=Math.atan2(ht,at);if(Fe<120&&he(it,ee)<85)return!0;let yt=Math.atan(Ye*.5/Fe)/kt+1.5;return Te.some(([tt,mt])=>Fe<mt&&he(it,tt)<yt&&C.y*(1-Fe/mt)<Be.y+ze*.97)})},Qe=[[e(0,we?-106:-124,we?47:54),e(0,66)],[e(0,-62,31),e(0,105)]];for(let C of Ue)C.l.sort((z,I)=>z[0].lengthSq()-I[0].lengthSq());for(let C of Ue){let z=E(be,C.m,C.l);z&&(z.renderOrder=1,z.frustumCulled=!1,M.push({m:z,hide:(I=>Z=>Z?Ge(Z.E,Z.A,C.l):I??=Qe.map(([J,ee])=>Ge(J,ee,C.l)).reduce((J,ee)=>J.map((Te,he)=>Te||ee[he])))(null),at:C.l.map(I=>I[0]),was:C.l.map((I,Z)=>{let J=new Gt;return z.getMatrixAt(Z,J),J})}))}{let C=o(4096,256,(I,Z,J)=>{I.clearRect(0,0,Z,J);for(let[ee,Te,he]of[[100,.92,.5],[160,.74,.22]]){for(let Be=0;Be<ee;Be++){let Ye=J*Te*(.72+a()*.28),ze=a()*Z;I.drawImage(Ue[a()<.3?6:Math.floor(a()*5)].m.map.image,ze-Ye*.36,J-Ye,Ye*.72,Ye)}I.globalCompositeOperation="source-atop",I.fillStyle=`rgba(170,162,158,${he})`,I.fillRect(0,0,Z,J),I.globalCompositeOperation="source-over"}});C.wrapS=On;let z=new Tt(new Xt(465,465,84,72,1,!0),new Qt({map:C,side:bn,transparent:!0,alphaTest:.3}));C.repeat.x=2,z.position.y=we?30:39,i.add(z)}{let C=o(256,128,(I,Z,J)=>{I.clearRect(0,0,Z,J);for(let ee=0;ee<230;ee++){let Te=Z*(.5+(a()-.5)*.5),he=(Te-Z/2)/Z*2.4+(a()-.5)*.8,Be=J*(.35+a()*.6);I.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],I.lineWidth=1+a()*1.8,I.beginPath(),I.moveTo(Te,J),I.quadraticCurveTo(Te+he*Be*.3,J-Be*.6,Te+he*Be*.8,J-Be),I.stroke(),a()<.5&&(I.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],I.fillRect(Te+he*Be*.7,J-Be*.9,5,4))}}),z=[];for(let I=-330;I<420;I+=8)for(let Z=-400;Z<340;Z+=8){let J=I+a()*7,ee=Z+a()*7,Te=Math.hypot(J-(we?0:60),ee-(we?-190:60));if(Te>330||ut(J,ee)||a()>(Te<210?.85:.3))continue;let he=4+a()*5;z.push([le(J,ee,-.3),he*1.9,he,he*1.9,a()*6])}E(be,new Qt({map:C,alphaTest:.4,side:Et,color:"#c9bda9"}),z)}{let C=o(512,128,(Z,J,ee)=>{Z.clearRect(0,0,J,ee);for(let Te=0;Te<900;Te++){let he=a()*J,Be=ee*(.25+a()*.6);Z.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],Z.lineWidth=1+a()*1.6,Z.beginPath(),Z.moveTo(he,ee),Z.quadraticCurveTo(he+a()*14-7,ee-Be*.6,he+a()*34-17,ee-Be),Z.stroke()}}),z=[],I=(Z,J)=>Z.slice(0,-1).forEach((ee,Te)=>{let he=Z[Te+1];z.push([ee,he,he.clone().setY(he.y+J),ee.clone().setY(ee.y+J)])});C.wrapS=On;for(let Z of[5,12,20]){let J=[];for(let ee=-45;ee<=9;ee+=3)J.push(A.P(...t(m+Z+a()*2,ee)));I(J,5+Z*.2)}for(let Z of[13,21,30]){let J=[];for(let ee=80;ee<=206;ee+=9)J.push(A.by(-1,ee,(ee<130?8:0)+Z+a()*3));I(J,5+Z*.14)}for(let Z of[5,12]){let J=[];for(let ee=26;ee<=45;ee+=3)J.push(R.P(...t(m+Z,ee)));I(J,5+Z*.2)}n(r(z,Z=>[Z*.31,0,Z*.31+.31,1]),new Qt({map:C,alphaTest:.35,side:Et,color:"#ded3c0"}),!1,!1)}let st=we?R:A;for(let C of we?[-1,1]:[1])for(let z=78;z<170;z+=7+a()*12)h.push(st.by(C,z,(we&&C>0?34:24)+a()*4));for(let C=0;C<7;C++)h.push(le(201-a()*1.5,-12+C*4+a()*2));for(let C=0;C<9;C++)h.push(le(82+C*7+a()*4,we?-66-a()*6:-46-a()*10));return pe.thin=C=>{for(let z of M)z.m.count=Math.ceil(z.at.length*(.25+.75*C))},pe}function N_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:u,put:f,run:d,link:g,pipe:M,yellow:m,box:p,offOf:y,alongOf:E,later:v,woods:D,paintTree:b,cross:_,flagpole:w}){let G=[21.8,230.5],N=74/99.6,$=-66.6/99.6,te=(L,A,R=0)=>e(G[0]+N*L-$*A,G[1]+$*L+N*A,R),j=(L,A)=>(L-G[0])*-$+(A-G[1])*N,pe=Math.atan2(-$,N)*-1,Se=(L,A)=>{let R=Math.atan2(L,A)/kt,U=Math.hypot(L,A);return R>-46&&R<-9&&U>207+Math.max(0,R+20)*1.6&&U<330&&j(L,A)<-13},be=(L,A={})=>s(L,{side:Et,...A});{let R=new In(1300,1300,170,170);R.rotateX(-Math.PI/2),R.translate(0,0,-60);let U=R.attributes.position,re=[],ge=new Rt,Ee=new Rt("#5f7236"),ie=new Rt("#7d7a45"),ue=new Rt("#97928b"),K=new Rt("#6b5239");for(let X=0;X<U.count;X++){let de=U.getX(X),fe=-U.getZ(X),De=Math.hypot(de,fe),Ce=Math.atan2(de,fe)/kt,We=De<212&&Math.abs(Ce)<70||Math.max(Math.abs(de),Math.abs(fe))<60;U.setY(X,We?-.8:-.25),ge.copy(Ee).lerp(ie,a()*.9),(y(1,de,fe)>38&&E(1,de,fe)<175&&(fe>-60||de>40)||De>345&&Ce<0&&Ce>-75)&&ge.lerp(K,.55+a()*.4),Se(de,fe)&&ge.copy(ue).multiplyScalar(.9+a()*.16),re.push(ge.r,ge.g,ge.b)}R.setAttribute("color",new Dt(re,3)),R.computeVertexNormals();let ae=o(512,512,(X,de)=>{X.fillStyle="#fff",X.fillRect(0,0,de,de);for(let fe=0;fe<9e3;fe++)X.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],X.globalAlpha=.2+a()*.4,X.fillRect(a()*de,a()*de,1+a()*3,1+a()*3)});ae.wrapS=ae.wrapT=On,ae.repeat.set(30,30),n(R,new tn({vertexColors:!0,map:ae,roughness:1}),!1).receiveShadow=!1}n(r([[te(-420,-11,.06),te(520,-11,.06),te(520,11,.06),te(-420,11,.06)]]),be("#6e6e73"),!1);{let L=[];for(let A=-300;A<420;A+=26)L.push([te(A,-.25,.12),te(A+12,-.25,.12),te(A+12,.25,.12),te(A,.25,.12)]);n(r(L),be("#cfc27a"),!1)}{let L=[],A=[];for(let R of[-250,-150,-58,34,200])L.push([te(R,14,16),.9,32,.9,0]),A.push([te(R,14,29),7,.5,.5,pe+Math.PI/2]);u(new Xt(.42,.55,1,7),s("#6d5a48"),L),u(p,s("#5d4c3d"),A)}{let L=[];for(let U=-45;U<=45;U+=3)L.push(e(...t(l(U)+.3,U)));d(L,4,m,.34);let A=[],R=(U,re)=>e(...t(l(U)-.1,U),re);for(let[U,re]of[[-12,-4],[-2.4,14.6]])for(let ge=0,Ee=6;ge<Ee;ge++){let ie=dn(U,re,ge/Ee),ue=dn(U,re,(ge+1)/Ee);A.push([R(ie,.25),R(ue,.25),R(ue,3.75),R(ie,3.75)])}n(r(A),be("#1d5f45",{roughness:.85}),!0),u(new Xt(1,1,1,7),M,[-4,-3.2,-2.4].map(U=>[R(U,2.3),.24,4.6,.24]))}d([e(...t(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,M,.22),d([e(...t(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,M,.22);{let L=[h(-1,14,27),e(-15,-20),e(12,-20),h(1,14,24)],A=s("#8a7862");d(L,14,M,.22),d(L,7,M,.16),v.push(n(r([[e(-15,-20,14),e(12,-20,14),e(12,-15.5,18),e(-15,-15.5,18)]],()=>[0,0,9,2]),g,!1,!1));for(let R=0;R<3;R++){let U=L[R].clone().lerp(L[R+1],.5),re=L[R+1].clone().sub(L[R]);U.y=.5,f(U,re.length(),1,.5,-Math.atan2(re.z,re.x),A)}n(r([[e(-13,-20.3,1.4),e(9.5,-20.3,1.4),e(9.5,-20.3,6.2),e(-13,-20.3,6.2)]]),be("#174f3a",{roughness:1}),!0)}v.push(f(e(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[L,A,R,U]of[[-1,17,39,24],[1,14,34,20]]){let re=(X,de,fe)=>h(L,X,de,fe),ge=U+9,Ee=s("#1f3a2c"),ie=(X,de,fe,De,Ce,We)=>[re(X,fe,Ce),re(de,De,Ce),re(de,De,We),re(X,fe,We)],ue=Math.PI/2-L*Math.PI/4;L<0?n(r([ie(A,R,ge,ge,.6,6.6),ie(A,A,U,ge,.6,6.8),ie(R,R,U+3,ge,.6,6.8)]),be("#1f7152",{roughness:.9}),!0):n(r([ie(A,A,U,ge,0,7),ie(R,R,U,ge,0,7)],()=>[0,0,3,2.3]),g,!1,!1),n(r([[re(A-1.4,U-2,8.8),re(R+1.4,U-2,8.8),re(R+1.4,ge+1,7.3),re(A-1.4,ge+1,7.3)]]),be("#33423b"),!0),n(r([ie(A-1.4,R+1.4,U-2,U-2,7.7,8.7),ie(A-1.4,R+1.4,ge+1,ge+1,6.4,7.25)]),be("#1a2f24"),!1),n(r([ie(A-1.4,R+1.4,U-2.05,U-2.05,8.68,8.92)]),be("#c9d2cf"),!1),f(re((A+R)/2,ge-1.6,1.7),R-A-2,.25,1.4,ue,s("#b9bdb8")),f(re((A+R)/2,ge-.3,3),R-A,.5,.3,ue,Ee),f(re((A+R)/2,U,.5),R-A,1,.4,ue,Ee);let K=[],ae=4;for(let X=0;X<=ae;X++)for(let de of[U,ge])K.push([re(dn(A+.3,R-.3,X/ae),de,de===U?3.8:3.4),.5,de===U?7.6:6.8,.5,ue]);u(p,Ee,K);for(let X=0;X<=ae;X++)for(let de of[-1,1]){let fe=dn(A+.3,R-.3,X/ae),De=re(fe,U,5.6),Ce=re(gn(fe+de*2.3,A,R),U,7.7),We=De.distanceTo(Ce);if(We<2.4)continue;let et=n(new Xt(.2,.2,We,5),Ee,!1);et.position.copy(De).lerp(Ce,.5),et.quaternion.setFromUnitVectors(new W(0,1,0),Ce.clone().sub(De).normalize())}if(n(r([ie(A,R-3.5,U,U,1,6.6)],()=>[0,0,6,1.9]),g,!1,!1),n(new Xt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(re(R-2,U+3,1.5)),L<0){let X=o(256,64,(De,Ce,We)=>{De.fillStyle="#e9ebe6",De.fillRect(0,0,Ce,We),De.fillStyle="#2a62b8",De.font="bold 50px Arial",De.textAlign="center",De.textBaseline="middle",[..."HOME"].forEach((et,lt)=>De.fillText(et,Ce*(.16+lt*.227),We/2+3))}),de=U-2.15,fe=(A+R)/2;n(r([[re(fe+3,de,7.5),re(fe-3,de,7.5),re(fe-3,de,8.65),re(fe+3,de,8.65)]],()=>[1,0,0,1]),new Qt({map:X,side:Et}),!1,!1)}}let ye=(L,A,R,U,re)=>{let ge=[],Ee=[];for(let ie=0;ie<5;ie++)ge.push([L(0,ie*2.3,1.2+ie*1.25-(U==="#f0f2f0"?.3:0)),R,U==="#f0f2f0"?.9:.28,1.5,A]),Ee.push([L(0,ie*2.3-1.1,.5+ie*1.2),R,.2,.9,A]);u(p,s(U,{roughness:.5}),ge);for(let ie of[-R/2+.2,R/2-.2])for(let ue=0;ue<5;ue++)Ee.push([L(ie,ue*2.3,(4+ue*1.25)/2),.18,4+ue*1.25,.18,A]);Ee.push([L(0,10.4,9.2),R,.2,.2,A],[L(0,10.4,7.6),R,.2,.2,A]),u(p,s(U==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),Ee);for(let ie=0;ie<5;ie++)for(let ue=1.5-R/2;ue<R/2;ue+=2.4)a()<re&&c.push(L(ue,ie*2.3,1.2+ie*1.25))};for(let[L,A,R]of[[-1,66,33],[1,52,30]])ye((U,re,ge)=>h(L,A+U,R+re,ge),Math.PI/2-L*Math.PI/4,17,"#2b63c9",.45);{let L=16.3*kt;ye((A,R,U)=>{let[re,ge]=t(l(-16.3)+5+R,-16.3);return e(re+A*Math.cos(L),ge+A*Math.sin(L),U)},L,22,"#f0f2f0",.3)}w(...t(214,-8.3),27);{let[L,A]=t(200,-2.2),R=2.2*kt,U=s("#e6e9e4");f(e(L,A,4.4),17,8.8,11,R,s("#23402f")),f(e(L,A,9),19,.5,13,R,U),f(e(L+4,A-5.6,5.4),4.6,3,.3,R,s("#141a17")),f(e(L-4.6,A-5.6,3.6),3,6.8,.3,R,U)}{let L=[];for(let R=-40;R<-20;R+=1.9+a()*2.4){let U=1.5+a()*1.7;L.push([e(...t(l(R)+11+a()*5,R),U*.35),U*1.3,U*.85,U,a()*3])}u(new ji(1,0),s("#96938c",{flatShading:!0}),L);let A=s("#6b5a49");for(let R of[-35.5,-27]){let U=e(...t(l(R)+23,R)),re=-R*kt,ge=Math.cos(re),Ee=Math.sin(re),ie=(ue,K)=>U.clone().add(new W(ue*Ee,K,ue*ge));f(ie(0,2.5),6,.25,2.5,re,A),f(ie(2.3,1.5),6,.2,.9,re,A),f(ie(-2.3,1.5),6,.2,.9,re,A),f(ie(0,1.2),4.4,2.3,.3,re,A)}}{let[L,A]=t(187,-48.5);f(e(L,A,4),4.2,8,4.2,.6,s("#e9ecea")),f(e(L,A,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let we=(L,A,R,U,re,ge,Ee,ie=.32)=>{let ue=new Tn;ue.position.copy(L),ue.rotation.y=re;let K=new Tt(p,ge);K.scale.set(A,U,R),K.position.y=U/2,K.castShadow=!0,ue.add(K);let ae=(We,et,lt)=>new W(We,et,lt),X=A/2+1,de=R/2+1,fe=U+A*ie,De=new Tt(r([[ae(-X,U,de),ae(-X,U,-de),ae(0,fe,-de),ae(0,fe,de)],[ae(X,U,-de),ae(X,U,de),ae(0,fe,de),ae(0,fe,-de)]]),Ee);De.castShadow=!0;let Ce=new Tt(r([[ae(-A/2,U,R/2),ae(A/2,U,R/2),ae(0,fe-.4,R/2),ae(0,fe-.4,R/2)],[ae(-A/2,U,-R/2),ae(A/2,U,-R/2),ae(0,fe-.4,-R/2),ae(0,fe-.4,-R/2)]]),ge);return ue.add(De,Ce),i.add(ue),ue},P=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],V=new Qt({color:"#39434d"}),ce=s("#f7f7f3"),Q=[[],[]];P.forEach(([L,A,R,U,re,ge,Ee],ie)=>{let ue=we(te(L,A),re,ge,Ee,pe+(ie%2?0:Math.PI/2),be(R),be(U),.3);for(let K of[-1,1])for(let ae of[-1,0,1])for(let X of["z","x"]){let de=ae*(X==="z"?re:ge)*.31;for(let[fe,De,Ce]of[[Q[0],1,.16],[Q[1],.74,.26]]){let We=new Cn;We.scale.set(X==="z"?3.4*De:Ce,4.6*(De+.06),X==="z"?Ce:3.4*De),We.position.set(X==="z"?de:K*(re/2+.05),Ee*.55,X==="z"?K*(ge/2+.05):de),ue.add(We),fe.push(We)}}}),[ce,V].forEach((L,A)=>{i.updateMatrixWorld(!0);let R=Q[A],U=new $n(p,L,R.length);R.forEach((re,ge)=>U.setMatrixAt(ge,re.matrixWorld)),i.add(U)});{let L=we(te(122,32),22,44,9,pe+Math.PI/2,be("#d9d8cf"),be("#8a938f"),.2),A=(R,U,re,ge,Ee,ie,ue)=>{let K=new Tt(p,ue);K.scale.set(R,U,re),K.position.set(ge,Ee,ie),L.add(K)};for(let R of[-1,1])A(.3,7,11,R*11.1,3.6,-14,ce),A(.3,7.4,24,R*11.1,3.8,7,s("#2a2d30"))}{let L=(A,R,U,re,ge)=>{let Ee=new Tn;Ee.position.copy(e(A,R)),Ee.rotation.y=ge;let ie=o(1024,256,(Ce,We,et)=>{Ce.fillStyle="#cbbd9f",Ce.fillRect(0,0,We,et),Ce.fillStyle="rgba(90,75,50,.12)";for(let lt=0;lt<et;lt+=7)Ce.fillRect(0,lt,We,1.5);for(let lt=0;lt<14;lt++)for(let q=0;q<3;q++){let Nt=(lt+.32)*We/14,bt=(q+.24)*et/3;Ce.fillStyle="#f3f0e6",Ce.fillRect(Nt-3,bt-3,32,46),Ce.fillStyle=(lt*5+q*3)%7<2?"#ffdf9e":"#3a4650",Ce.fillRect(Nt,bt,26,40)}}),ue=new tn({map:ie,roughness:.9}),K=be("#3f444c"),ae=new Tt(p,ue);ae.scale.set(U,30,re),ae.position.y=15,Ee.add(ae);let X=(Ce,We,et)=>new W(Ce,We,et),de=U/2+2,fe=re/2+2,De=U/2-re*.42;Ee.add(new Tt(r([[X(-de,30,fe),X(de,30,fe),X(De,46,0),X(-De,46,0)],[X(de,30,-fe),X(-de,30,-fe),X(-De,46,0),X(De,46,0)],[X(de,30,fe),X(de,30,-fe),X(De,46,0),X(De,46,0)],[X(-de,30,-fe),X(-de,30,fe),X(-De,46,0),X(-De,46,0)]]),K)),i.add(Ee)};L(-12,-185,118,56,.16),L(-205,-330,118,56,-.3)}let le=["oak","bare","bare","bare","pine","pine"].map(L=>({k:L,l:[],m:new Qt({map:b(L),alphaTest:.32,side:Et,color:L==="pine"?"#aebba9":"#c4c2c0"})})),B=(L,A,R,U,re)=>{let ge=Math.atan2(L,A)/kt,Ee=Math.hypot(L,A);if(!re){if(Se(L,A)||Math.abs(j(L,A))<20||Math.abs(ge)<=46&&Ee<l(gn(ge,-45,45))+34||A>-150&&Ee<190&&Math.abs(L)<(A+126)*.6+26||L<0&&y(-1,L,A)<90&&E(-1,L,A)>-20&&E(-1,L,A)<235)return;for(let[X,de]of[...P,[122,32]]){let fe=te(X,de);if(Math.hypot(fe.x-L,-fe.z-A)<34)return}if(Ee<62||Math.abs(L+12)<92&&A<-128&&A>-260||Math.hypot(L+205,A+330)<90||L<-40&&A<-20&&A>-300&&a()<.85)return;let K=y(1,L,A),ae=E(1,L,A);if(ae>10&&ae<160&&K>-5&&K<45)return}let ie=U?4+(a()<.5?0:1):Math.floor(a()*4),ue=U?.5:.72;le[ie].l.push([e(L,A,-.5),R*ue,R,R*ue,a()*6])};for(let[L,A,R,U]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])B(...t(L,A),R,U,!0);for(let L=140;L>-60;L-=13)for(let A of[47,66,90,118]){let R=h(1,L+a()*9,A+a()*9);B(R.x,-R.z,46+a()*24,a()<.55)}for(let L=-62;L<-13;L+=1.5)for(let A of[348,372,398])B(...t(A+a()*14,L+a()),44+a()*18,a()<.55);for(let L=0;L<480;L++){let A=a()*360-180,R=80+a()**.7*330;A<-52&&A>-118&&R<300||A>-52&&A<3&&R<335||A>=3&&A<62&&a()<.35||B(...t(R,A),36+a()*20,a()<(A>60?.4:.12))}for(let L of le){let A=u(_,L.m,L.l);A&&(A.renderOrder=1,A.frustumCulled=!1,D.push({m:A,at:L.l.map(R=>R[0]),was:L.l.map((R,U)=>{let re=new Gt;return A.getMatrixAt(U,re),re})}))}{let L=o(4096,256,(R,U,re)=>{R.clearRect(0,0,U,re);for(let[ge,Ee,ie]of[[110,.9,.5],[170,.72,.22]]){for(let ue=0;ue<ge;ue++){let K=re*Ee*(.72+a()*.28),ae=a()*U;R.drawImage(le[a()<.28?4:Math.floor(a()*4)].m.map.image,ae-K*.36,re-K,K*.72,K)}R.globalCompositeOperation="source-atop",R.fillStyle=`rgba(166,162,164,${ie})`,R.fillRect(0,0,U,re),R.globalCompositeOperation="source-over"}});L.wrapS=On;let A=new Tt(new Xt(455,455,72,72,1,!0),new Qt({map:L,side:bn,transparent:!0,alphaTest:.3}));L.repeat.x=2,A.position.y=33,i.add(A)}for(let L=84;L<170;L+=6+a()*11)c.push(h(-1,L,(L>98?38:31)+a()*4));for(let L=66;L<108;L+=7+a()*9)c.push(h(1,L,28+a()*4));for(let[L,A]of[[-25,197],[-31,195],[-5.5,193]])c.push(e(...t(A,L)))}function U_(i,e){let t=new Rl({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=Bn,t.toneMapping=lo,t.toneMappingExposure=1.12,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1;let n=new Fr,s=new Wn(40,1.78,.5,2600),r=_f(e.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:e.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},e.colors),a=!!e.own,l=e.own===2,c=e.own===3,h=l?46:c?40:a?50:e.base*.67;n.fog=a?new er("#c9b9a8",260,1300):new er("#6a5577",300,1500);let u=e.wall,f=x=>{let k=gn(x,-45,45),O=0;for(;O<u.length-2&&k>u[O+1].d;)O++;let se=u[O],Y=u[O+1],[oe,xe]=nn(se.r,se.d),[me,Ne]=nn(Y.r,Y.d),[$e,Ft]=nn(1,k);return(oe*(Ne-xe)-xe*(me-oe))/($e*(Ne-xe)-Ft*(me-oe))},d=(x,k,O,se=!0)=>{let Y=new Tt(x,k);return Y.castShadow=!!O,Y.receiveShadow=se,n.add(Y),Y},g=(x,k={})=>new tn({color:x,roughness:.85,...k}),M=(x,k)=>{let O=[],se=[];x.forEach((oe,xe)=>{let me=k?k(xe):[0,0,1,1],Ne=[[me[0],me[1]],[me[2],me[1]],[me[2],me[3]],[me[0],me[3]]];for(let $e of[0,1,2,0,2,3])O.push(oe[$e].x,oe[$e].y,oe[$e].z),se.push(...Ne[$e])});let Y=new an;return Y.setAttribute("position",new Dt(O,3)),Y.setAttribute("uv",new Dt(se,2)),Y.computeVertexNormals(),Y},m={value:1};if(n.add(new Tt(new vn(1900,32,20),new ai({uniforms:{dusk:m},side:bn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(a?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!a){let x=[];for(let O=0;O<420;O++){let se=r()*6.283,Y=.32+r()*1.1;x.push(Math.cos(se)*Math.cos(Y)*1700,Math.sin(Y)*1700,Math.sin(se)*Math.cos(Y)*1700)}let k=new an;k.setAttribute("position",new Dt(x,3)),n.add(new _s(k,new Ki({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!a){let x=Math.round(130*(e.city??1)),k=Math.round(x*1.6),O=si(256,512,(oe,xe,me)=>{oe.fillStyle="#000",oe.fillRect(0,0,xe,me);for(let Ne=6;Ne<me;Ne+=9)for(let $e=4;$e<xe;$e+=11)r()<.27&&(oe.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],oe.globalAlpha=.15+r()**2*.85,oe.fillRect($e,Ne,5,4))}),se=new $n(new jt(1,1,1),new tn({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:O,emissiveIntensity:.7}),Math.max(1,k)),Y=new Gt;for(let oe=0;oe<k;oe++){let xe=oe<x?-85+r()*170:95+r()*170,me=620+r()*420,Ne=22+r()**2.4*(e.city==null?105:40+100*e.city),[$e,Ft]=nn(me,xe);Y.compose(Mt($e,Ft,Ne/2-4),new zn().setFromAxisAngle(new W(0,1,0),r()*.5),new W(28+r()*42,Ne,28+r()*42)),se.setMatrixAt(oe,Y)}k&&n.add(se)}n.add(a?new hr("#bcd2ff","#6b5a3c",1.05):new hr("#8fa8ee","#2b3a22",.62));let p=new Ss(a?"#ffe2b4":"#fff4dc",a?3:2.7);p.position.copy(a?Mt(-190,-40,190):Mt(70,-70,260)),p.target.position.copy(Mt(0,105)),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.bias=-4e-4,p.shadow.normalBias=.35,Object.assign(p.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(p,p.target);let y=new Ss("#dfeaff",.9);y.position.copy(Mt(-150,40,120)),n.add(y);let E=new Ss("#cfe0ff",.8);E.position.copy(Mt(30,330,120)),n.add(E);let v=(x,k)=>{let[O,se]=nn((x<0?u[0]:u.at(-1)).r*k,45*x),Y=1-Math.min(1,k*k);return{x:O,y:se,nx:x*Math.SQRT1_2,ny:-Math.SQRT1_2,u:Y,o:9+17*Y,b:x>0?135:225}},D=[];{let x=(k,O)=>({...v(k,1.02),nx:Math.sin(O*kt),ny:Math.cos(O*kt),b:O,corner:!0});for(let k of[54,70,86,102,118])D.push(x(1,k));for(let k=1.02;k>.03;k-=.11)D.push(v(1,k));for(let k=135;k<=225;k+=7.5)D.push({x:0,y:0,nx:Math.sin(k*kt),ny:Math.cos(k*kt),u:1,o:26,b:k});for(let k=.03;k<1.03;k+=.11)D.push(v(-1,k));for(let k of[242,258,274,290,306])D.push(x(-1,k))}let b=-150,_=-50,w=300,G=e.base,N=si(2048,2048,(x,k)=>{let O=k/w,se=(Le,Ve)=>[(Le-b)*O,k-(Ve-_)*O],Y=(Le,Ve)=>{x.beginPath(),Le.forEach((rt,It)=>x[It?"lineTo":"moveTo"](...se(...rt))),x.closePath(),Ve&&(x.fillStyle=Ve,x.fill())},oe=(Le,Ve,rt,It)=>{x.beginPath(),x.arc(...se(Le,Ve),rt*O,0,7),x.fillStyle=It,x.fill()},xe=l?"#77777b":c?"#6d6e69":a?"#96765f":"#8f5d3a",me=Le=>{let Ve=[];for(let rt=-45;rt<=45;rt+=.5)Ve.push(nn(f(rt)-Le,rt));return Ve};x.fillStyle=l?"#62743a":a?"#6f573b":"#23401f",x.fillRect(0,0,k,k),a&&!l&&x.clearRect(0,0,k,k);let Ne=Le=>D.filter(Ve=>!Ve.corner).map(Ve=>{let rt=Math.max(0,Ve.o-Le);return[Ve.x+Ve.nx*rt,Ve.y+Ve.ny*rt]});if(l){Y([...Array.from({length:23},(Ve,rt)=>nn(212+Math.max(0,rt*2-34)*1.2,rt*1.6-46)),nn(330,-10),nn(360,-46)],"#97928b");let Le=(Ve,rt,It)=>[(Ve*rt+Ve*It)*Math.SQRT1_2,(rt-It)*Math.SQRT1_2];Y([[0,0],...me(0)],"#5d7a33"),Y([[0,0],Le(-1,0,4),Le(-1,42,17),Le(-1,44,24),[-22,-16],[-14,-19],[12,-19],Le(1,16,20),Le(1,36,20),Le(1,32,14),Le(1,8,9)],xe),x.strokeStyle=xe,x.lineJoin="round",x.lineWidth=4*O,x.stroke()}else if(a){let Le=(Pe,At,Lt)=>[(Pe*At+Pe*Lt)*Math.SQRT1_2,(At-Lt)*Math.SQRT1_2],Ve=c?{[-1]:[[200,5],[76,17],[49,15],[4,26]],1:[[200,25],[60,29],[46,24],[4,26]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},rt=c?17:14,It=c?-24:-25;Y([...me(-1),...Ve[1].map(Pe=>Le(1,...Pe)),[rt,It],[-rt,It],...Ve[-1].reverse().map(Pe=>Le(-1,...Pe))],"#4b6b2c"),Y(c?[Le(1,47,23.8),Le(1,4,25.8),[rt,It],[-rt,It],Le(-1,4,25.8),Le(-1,50,14.8),[0,60]]:[Le(1,68,17.8),Le(1,4,25.8),[rt,It],[-rt,It],Le(-1,4,25.8),Le(-1,75,17.8),[0,60]],xe),c&&oe(0,43,58,xe)}else Y([...me(-1),...Ne(-3)],xe),Y([[0,0],...Ne(7).filter((Le,Ve,rt)=>Ve&&Ve<rt.length-1)],"#356b26"),Y([[0,0],...me(8)],"#356b26");x.save(),Y([[0,0],...me(a?0:8)]),x.clip(),a&&(x.globalAlpha=.28),x.translate(...se(0,0)),x.rotate(-Math.PI/4);for(let Le=-40;Le<40;Le++)for(let Ve of[0,1]){x.fillStyle=Le&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let rt=9.5*O;Ve?x.fillRect(Le*rt,-400*O,rt,800*O):x.fillRect(-400*O,Le*rt,800*O,rt)}x.restore(),x.save();{let Le=1.7*Math.SQRT1_2,[Ve,rt]=nn(G*2.4,45);Y([[0,-1.7/Math.SQRT1_2],[-Ve-Le,rt-Le],[0,G*3.6],[Ve+Le,rt-Le]])}x.clip(),l?oe(0,46,50,xe):c?oe(0,43,58,xe):a?oe(0,50,59,xe):oe(0,G*.67,G*1.055,xe),x.restore();let $e=4.4;c||Y([[0,$e*1.5],nn(G-$e*.6,41.6),[0,G*1.414-$e*1.1],nn(G-$e*.6,-41.6)],l?"#4f7d2e":a?"#4f702f":"#3a7229"),oe(0,0,l||c?12:a?10:8.2,xe),x.strokeStyle=xe,x.lineWidth=3.4*O;for(let Le of[-1,1])x.beginPath(),x.moveTo(...se(0,0)),x.lineTo(...se(...nn(G,45*Le))),x.stroke(),oe(Le*14,-10,1.8,xe);l?Y([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"):a&&!c&&Y([[-3.2,45.6],[0,41.6],[3.2,45.6]],"#8f6f5a"),c?(x.strokeStyle="rgba(240,238,230,.55)",x.lineWidth=.3*O,x.beginPath(),x.arc(...se(0,h),8*O,0,7),x.stroke()):oe(0,h,a?5.6:4.4,l?"#8e8e93":a?"#9d7d66":"#96633f"),x.lineWidth=Math.max(2.4,.28*O),x.strokeStyle="#f4f1e8";for(let Le of[-1,1])x.beginPath(),x.moveTo(...se(Le*1.6,1.6)),x.lineTo(...se(...nn(f(45*Le),45*Le))),x.stroke(),x.lineWidth=1.7,x.strokeRect(...se(Le>0?.7:-2.7,1.6),2*O,3.1*O),x.lineWidth=Math.max(2.4,.28*O);let Ft=x.getImageData(0,0,k,k),pt=Ft.data,qe=5;for(let Le=0;Le<pt.length;Le+=4){qe=qe*16807%2147483647;let Ve=qe%100/100-.5,rt=pt[Le]>pt[Le+1]?17:26;pt[Le]+=Ve*rt,pt[Le+1]+=Ve*rt,pt[Le+2]+=Ve*rt*.7}x.putImageData(Ft,0,0);for(let Le=0;Le<260;Le++){let[Ve,rt]=[b+r()*w,_+r()*w],It=(4+r()*16)*O,[Pe,At]=se(Ve,rt),Lt=x.createRadialGradient(Pe,At,0,Pe,At,It);Lt.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Lt.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=Lt,x.fillRect(Pe-It,At-It,2*It,2*It)}}),$=si(256,256,(x,k)=>{let O=x.createImageData(k,k);for(let se=0;se<O.data.length;se+=4){let Y=90+r()*165;O.data[se]=O.data[se+1]=O.data[se+2]=Y,O.data[se+3]=255}x.putImageData(O,0,0)});$.wrapS=$.wrapT=On,$.repeat.set(70,70),$.colorSpace=_i;{let x=new In(w,w);x.rotateX(-Math.PI/2);let k=d(x,new tn({map:N,bumpMap:$,bumpScale:1.1,roughness:.96}));k.position.copy(Mt(b+w/2,_+w/2)),a&&(k.material.transparent=!0,k.material.alphaTest=.5);let O=new xs(1500,40);O.rotateX(-Math.PI/2),d(O,g(l?"#4b6a2c":a?"#6d5238":"#161d29",{roughness:1})).position.y=c?-13:a?-1.4:-.6}{let x=d(new vn(4.4,28,10,0,7,0,1.2),g(l?"#8e8e93":a?"#9d7d66":"#96633f",{bumpMap:$,bumpScale:1}),!1);x.scale.set(1,.09,1),x.position.copy(Mt(0,h,c?-1:-.1)),d(new jt(1,.12,.3),g("#fff"),!1).position.copy(Mt(0,h,c?.07:.42));for(let[O,se]of[nn(G,45),[0,G*1.414],nn(G,-45)]){let Y=d(new jt(.9,.22,.9),g("#fff",{roughness:.5}),!0);Y.position.copy(Mt(O,se,.12)),Y.rotation.y=Math.PI/4}d(new Xt(.62,.62,.06,5),g("#fff"),!1).position.copy(Mt(0,.2,.06))}let te=si(2048,512,(x,k,O)=>{x.fillStyle=o.wall,x.fillRect(0,0,k,O);for(let me=0;me<26;me++)for(let Ne=0;Ne<4;Ne++)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,x.fillRect(me*k/26,Ne*O/4,k/26,O/4),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=2,x.strokeRect(me*k/26,Ne*O/4,k/26,O/4);for(let me=0;me<500;me++){let Ne=r()*k,$e=O*.35+r()*O*.6;x.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,x.beginPath(),x.arc(Ne,$e,1.5+r()*3,0,7),x.fill()}let se=k*.26,Y=k*.48,oe=O*.56,xe=O*.38;x.fillStyle="#123524",x.fillRect(se,oe,Y,xe),x.strokeStyle="#d9e3da",x.lineWidth=3,x.strokeRect(se,oe,Y,xe),x.font="bold 40px Arial",x.textAlign="center",x.textBaseline="middle";for(let me=0;me<3;me++){x.fillStyle="#e8eee6",x.textAlign="left",x.fillText(["INNING","GUEST","HOME"][me],se+24,oe+xe*(me+.5)/3+2),x.textAlign="center";for(let Ne=0;Ne<12;Ne++){let $e=se+254+Ne*58+(Ne>8?22:0),Ft=oe+xe*(me+.5)/3;x.fillStyle="#0b2417",x.fillRect($e-25,Ft-25,50,50),x.fillStyle=me?"#f4f6f0":"#f7c948",x.fillText(me?Ne<6?String([0,1,0,2,0,0,0,3,0,0,1,0][Ne+me*6-6]):Ne>8?String([[3,7,0],[4,8,1]][me-1][Ne-9]):"":Ne<9?String(Ne+1):"RHE"[Ne-9],$e,Ft+2)}}x.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([me,Ne,$e,Ft],pt)=>{let qe=oe+xe*(pt+.5)/3;x.fillStyle="#e8eee6",x.textAlign="right",x.fillText(me,se-122,qe+2);for(let Le=0;Le<Ne;Le++)x.fillStyle=Le<Ft?$e:"#0b2417",x.beginPath(),x.arc(se-98+Le*32,qe,11,0,7),x.fill()})}),j=si(512,128,(x,k,O)=>{x.fillStyle=o.wall,x.fillRect(0,0,k,O);for(let se=0;se<8;se++){let Y=x.createLinearGradient(se*64,0,se*64+64,0);Y.addColorStop(0,"rgba(0,0,0,.4)"),Y.addColorStop(.12,"rgba(255,255,255,.09)"),Y.addColorStop(.88,"rgba(0,0,0,.02)"),Y.addColorStop(1,"rgba(0,0,0,.4)"),x.fillStyle=Y,x.fillRect(se*64,0,64,O)}x.fillStyle=o.line,x.fillRect(0,0,k,9)});j.wrapS=On;let pe=e.boston?si(2048,256,(x,k,O)=>{x.fillStyle=o.wall,x.fillRect(0,0,k,O);for(let Y=0;Y<9;Y++)x.fillStyle=`rgba(${Y&1?"0,0,0":"255,255,255"},.03)`,x.fillRect(Y*k/9,0,k/9,O),x.fillStyle="rgba(0,0,0,.28)",x.fillRect(Y*k/9,0,2,O);x.fillStyle="rgba(255,255,255,.10)",x.fillRect(0,0,k,10),x.fillStyle="rgba(0,0,0,.18)",x.fillRect(0,10,k,4),x.fillRect(0,O-14,k,14);let se=(Y,oe,xe,me,Ne)=>{x.fillStyle="#16382b",x.fillRect(Y-6,oe-6,xe+12,me+12),x.fillStyle=Ne,x.fillRect(Y,oe,xe,me)};se(k*.47,O*.3,190,O*.7,"#24483a"),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=3;for(let Y=1;Y<6;Y++)x.beginPath(),x.moveTo(k*.47,O*(.3+Y*.7/6)),x.lineTo(k*.47+190,O*(.3+Y*.7/6)),x.stroke();se(k*.78,O*.24,150,O*.76,"#2b5a48"),x.fillStyle="rgba(0,0,0,.4)",x.fillRect(k*.78+74,O*.24,3,O*.76),x.fillStyle="#f2efe2",x.font="bold 74px Arial",x.textAlign="center",x.textBaseline="middle",x.fillText(String(Math.round(u[1].r)),k*.045,O*.62),x.fillText(String(Math.round(u[2].r)),k*.945,O*.62);for(let Y=0;Y<260;Y++)x.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,x.beginPath(),x.arc(r()*k,O*(.35+r()*.6),1.5+r()*2.5,0,7),x.fill()}):null,Se=(x,k,O,se,Y=8)=>{x.fillStyle=se,x.fillRect(0,0,k,O);for(let oe=0,xe=0;oe<O;oe+=Y,xe++)for(let me=xe%2?-Y*1.3:0;me<k;me+=Y*2.6)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,x.fillRect(me+1,oe+1,Y*2.6-2,Y-2),x.fillStyle="rgba(30,20,15,.35)",x.fillRect(me,oe,Y*2.6,1),x.fillRect(me,oe,1,Y)},be=e.tex?si(512,256,(x,k,O)=>{if(Se(x,k,O,"#8a4b38",14),e.tex==="ivy")for(let se=0;se<5200;se++){let Y=r()*k,oe=r()**1.25*O;x.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],x.globalAlpha=.85,x.beginPath(),x.ellipse(Y,oe,3+r()*6,2+r()*4,r()*3,0,7),x.fill()}x.globalAlpha=1}):null;be&&(be.wrapS=On);let ye=x=>be&&(e.tex==="ivy"||u[x].d>=17);a||u.slice(0,-1).forEach((x,k)=>{let O=u[k+1],[se,Y]=nn(x.r,x.d),[oe,xe]=nn(O.r,O.d),[me,Ne]=nn(x.r+1.1,x.d),[$e,Ft]=nn(O.r+1.1,O.d),pt=Math.hypot(oe-se,xe-Y),qe=k===e.tall,Le=e.boston&&(k===1||k===2)?k:0;if(d(M([[Mt(se,Y,0),Mt(oe,xe,0),Mt(oe,xe,O.h0),Mt(se,Y,x.h1)]],()=>Le===2?[.12,0,.42,1]:[0,0,qe||Le?1:pt/24,1]),new tn({map:qe?te:Le?pe:ye(k)?be:j,roughness:ye(k)?.95:.72}),!0),d(M([[Mt(se,Y,x.h1),Mt(oe,xe,O.h0),Mt($e,Ft,O.h0),Mt(me,Ne,x.h1)]]),g(qe?"#a33428":Le?"#5d9a80":o.line,{roughness:.6}),!1),Le){let Ve=(rt,It)=>{let[Pe,At]=nn(rt.r+1.1,rt.d);return Mt(Pe,At,It)};d(M([[Ve(x,x.h1),Ve(O,O.h0),Ve(O,O.h0+1),Ve(x,x.h1+1)]]),g("#3f8067",{side:Et}),!1)}});for(let[x,k]of[[u[0],-1],[u.at(-1),1]]){let[O,se]=nn(x.r,x.d),Y=a?16:Math.max(24,x.h1+12);d(new Xt(.28,.28,Y,10),g("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(Mt(O,se,Y/2)),d(new In(1.4,Y-9),new tn({color:"#ffcf33",transparent:!0,opacity:.45,side:Et}),!1).position.copy(Mt(O-k*.9,se,Y/2+4))}let we=[],P=[],V=[],ce=we,Q=[],le=[],B=0;function L(x,k,O=.86,se=ce){for(let Y=0;Y<x.length-1;Y++){let oe=x[Y],xe=x[Y+1],me=(pt,qe,Le)=>Mt(dn(pt[0],pt[2],qe),dn(pt[1],pt[3],qe),Le),Ne=(pt,qe)=>dn(pt[4],pt[5],qe/k);V.push([me(oe,0,oe[6]||0),me(xe,0,xe[6]||0),me(xe,0,xe[4]),me(oe,0,oe[4])]);for(let pt=0;pt<k;pt++){let qe=pt/k,Le=(pt+1)/k,Ve=Ne(oe,pt),rt=Ne(xe,pt),It=Ne(oe,pt+1),Pe=Ne(xe,pt+1);se.push([me(oe,qe,Ve),me(xe,qe,rt),me(xe,Le,rt),me(oe,Le,Ve)],[me(oe,Le,Ve),me(xe,Le,rt),me(xe,Le,Pe+B),me(oe,Le,It+B)]);let At=me(oe,qe+.45/k,Ve),Lt=me(xe,qe+.45/k,rt),cn=Math.floor(At.distanceTo(Lt)/.98);for(let Un=0;Un<cn;Un++){let _n=(Un+.5)/cn;r()<O&&(Un+Y*7)%21>1&&P.push(At.clone().lerp(Lt,_n))}}for(let[pt,qe]of[[oe,!Y],[xe,Y===x.length-2]])if(qe){let Le=pt[4]>25?pt[4]-3:0;V.push([me(pt,0,Le),me(pt,1,Le),me(pt,1,pt[5]+1.5),me(pt,0,pt[4]+1.5)])}let $e=Mt(xe[2],xe[3],xe[5]),Ft=Mt(oe[2],oe[3],oe[5]);oe[7]!==0&&V.push([Mt(oe[2],oe[3],0),Ft,$e,Mt(xe[2],xe[3],0)])}}let A=[],R=(x,k)=>(k||[]).some(([O,se])=>x>O&&x<se);if(u.slice(0,-1).forEach((x,k)=>{let O=u[k+1],se=e.seats[k];if(!se)return;if(R((x.d+O.d)/2,e.berm)){let xe=Math.max(x.h1,O.h0)-.6,me=($e,Ft,pt)=>{let[qe,Le]=nn($e.r+Ft,$e.d);return Mt(qe,Le,pt)};A.push([me(x,1,xe),me(O,1,xe),me(O,42,xe+13),me(x,42,xe+13)],[me(x,42,xe+13),me(O,42,xe+13),me(O,70,-1),me(x,70,-1)]);let Ne=Math.round(me(x,20,0).distanceTo(me(O,20,0))*1.1);for(let $e=0;$e<Ne;$e++){let Ft=r(),pt=4+r()*34,qe=me(x,pt,0).lerp(me(O,pt,0),Ft);qe.y=xe-.5+pt/42*13,P.push(qe)}return}let Y=Math.max(1,Math.round((O.d-x.d)/9)),oe=[];for(let xe=0;xe<=Y;xe++){let me=xe/Y,[Ne,$e]=nn(x.r,x.d),[Ft,pt]=nn(O.r,O.d),qe=dn(Ne,Ft,me),Le=dn($e,pt,me),Ve=Math.hypot(qe,Le);oe.push([qe*(1+se[0]/Ve),Le*(1+se[0]/Ve),qe*(1+se[1]/Ve),Le*(1+se[1]/Ve),se[2],se[3]])}L(oe,Math.max(3,Math.round((se[1]-se[0])/3)))}),B=.65,!a){let x=!!e.boston,k=(Pe,At)=>D.map(Lt=>[Lt.x+Lt.nx*Pe(Lt),Lt.y+Lt.ny*Pe(Lt),Lt.x+Lt.nx*(Pe(Lt)+At),Lt.y+Lt.ny*(Pe(Lt)+At)]),O=D.filter(Pe=>!Pe.corner),se=(Pe,At,Lt)=>Mt(Pe.x+Pe.nx*At,Pe.y+Pe.ny*At,Lt),Y=(Pe,At,Lt,cn,Un)=>Pe.slice(0,-1).map((_n,Cs)=>{let Ni=Pe[Cs+1];return[se(_n,_n.o+At(_n),Lt),se(Ni,Ni.o+At(Ni),Lt),se(Ni,Ni.o+cn(Ni),Un),se(_n,_n.o+cn(_n),Un)]}),oe=Pe=>36+10*Pe.u,xe=Pe=>()=>Pe,me=(Pe,At)=>k(Lt=>Lt.o+44*Pe,44*(At-Pe)).map(Lt=>[...Lt,dn(2.4,23,Pe),dn(2.4,23,At),Pe?dn(2.4,23,Pe)-.4:0]);x?(L(me(0,11/15),11,.88,Q),L(me(11/15,1),4,.86,le)):L(me(0,1),15,.86),L(O.map(Pe=>{let At=Pe.o+oe(Pe);return[Pe.x+Pe.nx*At,Pe.y+Pe.ny*At,Pe.x+Pe.nx*(At+30),Pe.y+Pe.ny*(At+30),31,48,26]}),9,.74,x?Q:ce);let Ne=g(x?"#1c4a36":o.roof,{side:Et,roughness:.7}),$e=si(1024,64,(Pe,At,Lt)=>{Pe.fillStyle=x?"#16392b":"#1b2636",Pe.fillRect(0,0,At,Lt);for(let cn=0;cn<16;cn++){let Un=Pe.createLinearGradient(0,0,0,Lt),_n=r()<.8;if(Un.addColorStop(0,_n?"#e9b566":"#33475a"),Un.addColorStop(1,_n?"#6d4a26":"#1b2836"),Pe.fillStyle=Un,Pe.globalAlpha=.6+r()*.4,Pe.fillRect(cn*64+4,8,56,Lt-16),_n){Pe.fillStyle="#1a1410",Pe.globalAlpha=.7;for(let Cs=0;Cs<3;Cs++)if(r()<.6){let Ni=cn*64+12+r()*40;Pe.beginPath(),Pe.arc(Ni,34,4,0,7),Pe.fill(),Pe.fillRect(Ni-6,38,12,22)}}}Pe.globalAlpha=1});$e.wrapS=On;let Ft=new tn({map:$e,side:Et,roughness:.3,emissive:"#fff",emissiveMap:$e,emissiveIntensity:.45}),pt=Pe=>oe(Pe)-.25;d(M(Y(O,pt,25.6,pt,32.4)),Ne,!1),d(M(Y(O,Pe=>oe(Pe)-.4,26.7,Pe=>oe(Pe)-.4,30),Pe=>[Pe/4,0,(Pe+1)/4,1]),Ft,!1),d(M(Y(D,xe(44.1),22,xe(44.1),26)),Ne,!1);let qe=Pe=>oe(Pe)+9,Le=Pe=>oe(Pe)+33;d(M(Y(O,qe,62,Le,59)),Ne,!1),d(M(Y(O,qe,62,qe,64.4)),Ne,!1),d(M(Y(O,qe,64.4,Le,60.5)),Ne,!1),d(M(Y(O,Pe=>oe(Pe)+30.4,47,Pe=>oe(Pe)+30.4,54)),Ne,!1);let Ve=[];O.forEach((Pe,At)=>{if(!(At%2))for(let[Lt,cn,Un]of[[oe(Pe)+24,44,60.4],[40,0,27]])Ve.push([se(Pe,Pe.o+Lt,(cn+Un)/2),.9,Un-cn,.9])});{let Pe=new $n(new jt(1,1,1),Ne,Ve.length),At=new Gt;Ve.forEach(([Lt,cn,Un,_n],Cs)=>Pe.setMatrixAt(Cs,At.compose(Lt,new zn,new W(cn,Un,_n)))),n.add(Pe)}let rt=O.filter(Pe=>Pe.b>146&&Pe.b<214),It=Pe=>oe(Pe)+13;d(M(Y(rt,It,41.5,It,45)),Ne,!1),d(M(Y(rt,It,45,Pe=>It(Pe)-1.6,54),Pe=>[Pe/8,0,(Pe+1)/8,1]),Ft,!1),d(M(Y(rt,Pe=>It(Pe)-1.7,54,Pe=>It(Pe)-1.7,62.2)),Ne,!1);for(let Pe of[rt[0],rt.at(-1)])d(M([[se(Pe,Pe.o+It(Pe),41),se(Pe,Pe.o+It(Pe)+18,41),se(Pe,Pe.o+It(Pe)+18,62),se(Pe,Pe.o+It(Pe)-1.6,62)]]),Ne,!1);for(let Pe of[-1,1]){let At=(Pe<0?u[0]:u.at(-1)).r,Lt=[.2,.27,.34,.41].map(cn=>v(Pe,cn));d(M(Y(Lt,xe(-3),0,xe(-3),3.1)),g("#0a0f14",{side:Et}),!1),d(M([...Y(Lt,xe(-3.4),3.1,xe(2),3.9),...Y(Lt,xe(-3.4),2.5,xe(-3.4),3.15)]),g(x?"#1f5a40":o.wall,{side:Et,roughness:.6}),!0);for(let cn of[Lt[0],Lt[3]])d(M([[se(cn,cn.o-3.2,0),se(cn,cn.o+1,0),se(cn,cn.o+1,3.6),se(cn,cn.o-3.2,3.1)]]),Ne,!1)}}A.length&&d(M(A),g("#33601f",{side:Et,bumpMap:$,bumpScale:.6}),!1);for(let[x,k]of[[Q,"#8e2430"],[le,"#23406b"]])x.length&&d(M(x),g(k,{side:Et,roughness:.8}),!0);we.length&&d(M(we),g(o.seat,{side:Et,roughness:.8}),!0),V.length&&d(M(V),g(e.boston?"#1f5a42":"#2b3a47",{side:Et}),!0);let U=new ei(new W(0,1,0),1e5),re=a?D_({S:n,V:Mt,pol:nn,add:d,std:g,sheet:M,paper:si,rnd:r,spec:e,fence:f,people:P}):null,ge={value:0},Ee={value:0},ie=x=>(x.onBeforeCompile=k=>{k.uniforms.hype=ge,k.uniforms.clock=Ee,k.vertexShader=`uniform float hype;uniform float clock;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},x);for(let x=P.length-1;x>0;x--){let k=Math.floor(r()*(x+1));[P[x],P[k]]=[P[k],P[x]]}let ue=P.length,K=new eo([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(x=>new He(...x)),7),ae=new vn(.24,7,5),X=new Gt,de=new Rt,fe=e.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],De=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],Ce=ie(g("#fff")),We=ie(g("#fff",{roughness:.7})),et=x=>{let k=new $n(K,Ce,x.length),O=new $n(ae,We,x.length);return x.forEach((se,Y)=>{let oe=.88+r()*.26,xe=a?1.5:1,me=a?2.5:1,Ne=se.x+(r()-.5)*.3;X.makeScale(oe*xe,oe*me,oe*xe).setPosition(Ne,se.y+(a?1.5:.85)*oe,se.z),k.setMatrixAt(Y,X),k.setColorAt(Y,de.set(fe[Math.floor(r()*fe.length)]).multiplyScalar(.75+r()*.4)),X.makeScale(oe*xe,oe*xe,oe*xe).setPosition(Ne,se.y+(a?3.15:1.62)*oe,se.z),O.setMatrixAt(Y,X),O.setColorAt(Y,de.set(De[Math.floor(r()*5)]))}),k.receiveShadow=O.receiveShadow=!0,k.frustumCulled=O.frustumCulled=!1,n.add(k,O),{n:x.length,m:[k,O]}},lt=[et(P.filter(x=>x.z<=60)),et(P.filter(x=>x.z>60))],q=si(128,128,(x,k)=>{let O=x.createRadialGradient(64,64,0,64,64,64);O.addColorStop(0,"rgba(255,250,230,1)"),O.addColorStop(.18,"rgba(255,244,214,.5)"),O.addColorStop(.5,"rgba(255,236,200,.12)"),O.addColorStop(1,"rgba(255,230,190,0)"),x.fillStyle=O,x.fillRect(0,0,k,k)}),Nt=[],bt=[],zt=g("#3b4756",{metalness:.5,roughness:.5});for(let[x,k,O]of a?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!e.boston){let xe=Math.atan2(x,k)/kt;Math.abs(xe)<45&&([x,k]=nn(f(xe)+56,xe))}for(let xe of[-2.4,2.4]){let me=d(new Xt(.6,1,O,8),zt,!1);me.position.copy(Mt(x+xe,k,O/2)),Nt.push([me,x,k])}let se=new Tn;Nt.push([se,x,k]),se.position.copy(Mt(x,k,O)),se.lookAt(Mt(0,70,0));let Y=new Tt(new jt(17,9.6,1),zt);se.add(Y);for(let xe=0;xe<4;xe++)for(let me=0;me<7;me++){let Ne=new Cn;Ne.position.set(-7.2+me*2.4,-3.4+xe*2.27,.7),se.add(Ne),bt.push(Ne)}n.add(se),se.updateMatrixWorld(!0);let oe=new gs(new Ji({map:q,blending:di,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));oe.scale.set(64,50,1),oe.position.copy(Mt(x*.985,k*.985,O)),n.add(oe),Nt.push([oe,x,k])}{let x=new $n(new vn(.82,10,8),new Qt({color:new Rt(6,5.6,4.8),fog:!1}),Math.max(1,bt.length));x.visible=bt.length>0,bt.forEach((k,O)=>x.setMatrixAt(O,k.matrixWorld)),n.add(x),Nt.bulbs=x}let Ze=n.children.length;e.props&&I_({S:n,V:Mt,pol:nn,add:d,std:g,sheet:M,paper:si,rnd:r,W:u,spec:e,fence:f,within:R,bricks:Se,steel:zt,glow:q,clock:Ee,mix:dn}),n.children.slice(Ze).forEach(x=>x.traverse(k=>{if(!k.material||k===p)return;let O=k.isInstancedMesh?(k.computeBoundingBox(),k.boundingBox):k.geometry?.boundingBox||(k.geometry?.computeBoundingBox?.(),k.geometry?.boundingBox);O&&O.max.y+k.position.y>24&&[].concat(k.material).forEach(se=>{se.clippingPlanes=[U]})})),t.localClippingEnabled=!0;let Jt=a?[]:P_({S:n,V:Mt,pol:nn,add:d,std:g,paper:si,W:u,spec:e,fence:f,veil:U}),dt=document.createElement("canvas");dt.width=768,dt.height=l?548:320;let St=new or(dt);St.colorSpace=Bn;function F(x,k){let O=dt.getContext("2d");if(l)return ke(O);if(c)return Me(O);if(a)return S(O,k);O.fillStyle="#050b18",O.fillRect(0,0,768,320),O.textAlign="center",O.fillStyle="#f5a623",O.font="400 92px 'Bebas Neue',Impact,sans-serif",O.fillText(x,384,112,700),O.fillStyle="#fff",O.font="400 170px 'Bebas Neue',Impact,sans-serif",O.fillText(k,384,280,700),O.fillStyle="rgba(0,0,0,.28)";for(let se=0;se<320;se+=4)O.fillRect(0,se,768,1.4);St.needsUpdate=!0}function S(x,k){x.fillStyle="#f4f5f2",x.fillRect(0,0,768,320),x.fillStyle="#1c3fa0",x.fillRect(12,84,744,224),x.textAlign="center",x.fillStyle="#1c3fa0",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText(e.name||"HOME FIELD",384,70,720),x.fillStyle="#0a1330",x.fillRect(150,100,468,130),x.fillStyle="#ffb52e",x.font="400 132px 'Bebas Neue',Impact,sans-serif",x.fillText(k,384,214,440),x.fillStyle="#fff",x.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[O,se,Y]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])x.fillText(O,se,Y);x.fillStyle="#0a1330",x.fillRect(48,142,68,84),x.fillRect(652,142,68,84),x.fillStyle="#ff5a3a",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText("0",82,212),x.fillText("0",686,212),St.needsUpdate=!0}function Me(x){let se=(oe,xe,me,Ne)=>{x.fillStyle="#12151a",x.fillRect(oe,xe,me,Ne)},Y=(oe,xe,me,Ne)=>{x.fillStyle="#f4f6f8",x.font=`bold ${Ne}px Arial,sans-serif`,x.fillText(oe,xe,me)};x.fillStyle="#e9ecef",x.fillRect(0,0,768,320),x.fillStyle="#2446a4",x.fillRect(8,8,752,304),x.textAlign="center",x.textBaseline="alphabetic",Y("HOME",150,66,58),Y("GUEST",618,66,58),se(92,82,116,100),se(560,82,116,100),se(352,26,64,104),Y("INN",384,178,46),Y("BALL",150,244,40),Y("STRIKE",384,244,40),Y("OUT",618,244,40),se(96,260,108,32),se(346,260,76,32),se(580,260,76,32),St.needsUpdate=!0}function ke(x){let O=(Y,oe,xe,me)=>{x.fillStyle="#23282c",x.fillRect(Y,oe,xe,me),x.fillStyle="#1a0d10",x.fillRect(Y+6,oe+6,xe-12,me-12)},se=(Y,oe,xe,me)=>{x.fillStyle="#f3f5f6",x.font=`bold ${me}px Georgia,'Times New Roman',serif`,x.fillText(Y,oe,xe)};x.fillStyle="#f3f5f6",x.fillRect(0,0,768,548),x.fillStyle="#2c5bb0",x.fillRect(9,9,750,530),x.fillStyle="#f3f5f6",x.fillRect(9,262,750,9),x.fillRect(9,376,750,9),x.fillRect(272,270,7,108),x.fillRect(508,270,7,108),x.textAlign="center",x.textBaseline="alphabetic",se("HOME",134,62,58),se("INN",384,62,58),se("GUEST",634,62,58),O(24,74,220,168),O(328,74,112,168),O(524,74,220,168),se("BALL",141,318,46),se("STRIKE",393,318,46),se("OUT",634,318,46),O(42,326,198,44),O(326,326,134,44),O(566,326,136,44),O(26,428,66,60),se("HIT",154,476,46),se("ERROR",582,476,46),O(676,428,66,60),St.needsUpdate=!0}let Oe,Ke=[0,1];if(l){let x=new Tn,k=(me,Ne)=>[(me+Ne)*Math.SQRT1_2,(me-Ne)*Math.SQRT1_2],[O,se]=k(128,25),Y=-133*kt,oe=Oe=new Tt(new In(12.4,8.85),new Qt({map:St,fog:!1})),xe=new Tt(new jt(12.7,9.1,.7),g("#26479a"));x.position.copy(Mt(O,se,11.4)),x.rotation.y=Y,oe.position.z=.4,xe.castShadow=!0,x.add(xe,oe);for(let me of[-3.4,3.4]){let Ne=new Tt(new jt(1.1,11.4,.8),g("#b9ab93"));Ne.position.set(me,-5.7,-.5),Ne.castShadow=!0,x.add(Ne)}n.add(x),x.updateMatrixWorld(!0)}else if(a){let x=new Tn,[k,O]=c?[-134.4,103.2]:[-101,73],se=c?.28:.3,Y=c?17:12;x.position.copy(Mt(k,O,Y)),x.lookAt(c?Mt(0,30,13):Mt(8,6,9));let oe=new Tt(new jt(52*se,22.3*se,.8),g("#83898d")),xe=Oe=new Tt(new In(51,21.3),new Qt({map:St,fog:!1}));xe.scale.setScalar(se),xe.position.z=.45,oe.castShadow=!0,x.add(oe,xe),n.add(x),x.updateMatrixWorld(!0);for(let me of[-3.8,3.8]){let Ne=new Tt(new jt(1.1,Y+1,.9),g(c?"#3b3a3c":"#6a5a48"));Ne.position.set(me,-Y/2-(c?4:1),-.8),Ne.castShadow=!0,x.add(Ne)}}else{let[x,k]=nn(e.board?.[1]||262,e.board?.[0]??4),O=new Tn,se=e.board?.[2]||47;O.position.copy(Mt(x,k,se)),O.lookAt(Mt(0,0,32));let Y=new Tt(new jt(54,24,2),g("#1a2433",{metalness:.3})),oe=Oe=new Tt(new In(51,21.3),new Qt({map:St,toneMapped:!1,fog:!1}));oe.position.z=1.1,O.add(Y,oe),n.add(O),O.updateMatrixWorld(!0);for(let xe of[-18,18])d(new Xt(.8,.8,se-11,8),zt,!1).position.copy(Mt(x+xe,k+1,(se-11)/2-.5))}F("CAGE NIGHT","PLAY BALL");let je=[];function Ue(x){let k=JSON.stringify(x)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(k!==je.key){je.forEach(O=>{n.remove(O.g),O.g.traverse(se=>{se.geometry?.dispose();for(let Y of[].concat(se.material||[]))Y.map?.dispose(),Y.dispose()})}),je=[],je.key=k;for(let O of x){let se=O.id==="ramp",Y=256,oe=Math.round(Y*O.w/(se?16:O.tall)),xe=si(Math.min(1024,oe),Y,(qe,Le,Ve)=>{qe.fillStyle=se?"#b45309":"#1740a8",qe.fillRect(0,0,Le,Ve);let rt=qe.createLinearGradient(0,0,0,Ve);if(rt.addColorStop(0,"rgba(255,255,255,.16)"),rt.addColorStop(1,"rgba(0,0,0,.25)"),qe.fillStyle=rt,qe.fillRect(0,0,Le,Ve),qe.strokeStyle="#fff",qe.lineWidth=14,qe.strokeRect(7,7,Le-14,Ve-14),se){qe.fillStyle="rgba(255,255,255,.9)";for(let Pe of[.62,.74,.86])qe.beginPath(),qe.moveTo(Le*.3,Ve*(Pe+.06)),qe.lineTo(Le*.5,Ve*(Pe-.03)),qe.lineTo(Le*.7,Ve*(Pe+.06)),qe.lineTo(Le*.7,Ve*(Pe+.02)),qe.lineTo(Le*.5,Ve*(Pe-.07)),qe.lineTo(Le*.3,Ve*(Pe+.02)),qe.fill()}let It=Math.min(Ve*(se?.5:.84),Le*.52);qe.fillStyle="#fff",qe.font=`400 ${It}px 'Bebas Neue',Impact,sans-serif`,qe.textAlign="center",qe.textBaseline="middle",qe.fillText(O.pts,Le/2,Ve*(se?.3:.5)+It*.06,Le-40)}),me=new Tn;me.position.copy(Mt(O.x,O.y,0)),me.rotation.y=-O.deg*kt;let Ne=new tn({map:xe,roughness:.6,emissive:"#fff",emissiveMap:xe,emissiveIntensity:.32}),$e=g("#1a2433"),Ft=new Tn;me.add(Ft);let pt=(qe,Le,Ve,rt,It,Pe=Ft)=>{let At=new Tt(qe,Le);return At.position.set(Ve,rt,It),At.castShadow=At.receiveShadow=!0,Pe.add(At),At};if(se){let qe=Math.atan2(O.tall,16),Le=pt(new jt(O.w,.4,16/Math.cos(qe)),[$e,$e,Ne,$e,$e,$e],0,O.tall/2,0);Le.rotation.x=qe;let Ve=new ts([new He(-8,0),new He(8,0),new He(8,O.tall)]),rt=new Tt(new jr(Ve,{depth:O.w-.4,bevelEnabled:!1}),$e);rt.rotation.y=Math.PI/2,rt.position.set(-O.w/2+.2,-.15,0),rt.castShadow=!0,Ft.add(rt)}else{Ft.position.y=O.up,pt(new jt(O.w,O.tall,.5),[$e,$e,$e,$e,Ne,$e],0,O.tall/2,0);for(let qe of[-.36,.36])O.up&&pt(new Xt(.28,.28,O.up,8),zt,qe*O.w,O.up/2,-.1,me)}n.add(me),je.push({id:O.id,g:me,tip:Ft,lit:Ne,ramp:se,at:-1})}t.shadowMap.needsUpdate=!0}}let Re=[],Xe=(x,k,O,se,Y)=>{let oe=x.index?x.toNonIndexed():x;oe.translate(O,se,Y),oe.deleteAttribute("uv");let xe=new Rt(k),me=oe.attributes.position.count,Ne=new Float32Array(me*3);for(let $e=0;$e<me;$e++)Ne.set([xe.r,xe.g,xe.b],$e*3);return oe.setAttribute("color",new Fn(Ne,3)),oe},ut=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],H=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],Ie={},Ge=()=>Ie.m||=new tn({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),Qe=()=>Ie.d||=new Qt({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),st=new xs(1,16).rotateX(-Math.PI/2);function C({shirt:x,hat:k,skin:O,hair:se,long:Y,glove:oe,helmet:xe,pants:me="#dfe4ec"}){let Ne=(Pe,At)=>Xe(new Qi(.17,1.3,3,6).rotateZ(Pe>0?.55:-.55).rotateX(-.5),At?O:x,Pe,3.35,.3),$e=[Xe(new Xt(.62,.52,1.9,10),x,0,3.35,0),Xe(new vn(.42,10,8),O,0,4.72,0),Xe(new Xt(.54,.54,.16,10),k,0,2.42,0),Ne(.82),Ne(-.82),Xe(new vn(.2,7,5),O,1.2,2.72,.66)];xe?$e.push(Xe(new vn(.52,12,8,0,7,0,1.75),k,0,4.78,0),Xe(new Xt(.44,.44,.08,10),k,0,4.86,.34)):$e.push(Xe(new vn(.45,10,6,0,7,0,1.5),k,0,4.8,0),Xe(new Xt(.42,.42,.07,10),k,0,4.86,.3)),se&&$e.push(Xe(new vn(.4,8,6),se,0,4.6,-.12)),Y&&$e.push(Xe(new Qi(.17,.7,3,6),se,0,4.05,-.45)),oe?$e.push(Xe(new vn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):$e.push(Xe(new vn(.2,7,5),O,-1.2,2.72,.66));let Ft=Pl([Xe(new Qi(.24,1.6,3,7),me,0,-1.05,0),Xe(new Qi(.2,.5,3,6),k,0,-1.6,.02),Xe(new jt(.4,.26,.8),"#14181f",0,-2.2,.14)]),pt=Pl($e),qe=new Tn,Le=new Tn,Ve=new Tt(pt,Ge()),rt=[-.3,.3].map(Pe=>{let At=new Tt(Ft,Ge());return At.position.set(Pe,2.35,0),At}),It=new Tt(st,Qe());return It.position.y=.1,It.scale.setScalar(1.1),Le.add(Ve,...rt),qe.add(Le,It),n.add(qe),{g:qe,up:Le,l:rt,own:[pt,Ft]}}let z=x=>{n.remove(x.g),x.own.forEach(k=>k.dispose())},I=1.45;function Z(x,k){let O=x.map(oe=>[oe.tall,oe.look].join()).join("/")+k;if(Re.key===O&&Re.length===x.length){Re.forEach((oe,xe)=>{oe.home=x[xe]});return}Re.forEach(z),Re=[],Re.key=O;let[se,Y]=k||["#e9edf4","#17305e"];for(let oe of x){let xe=oe.look>=0,me=C({shirt:se,hat:Y,skin:xe?ut[oe.look%9]:"#c98f68",hair:xe?H[oe.look%9]:null,long:xe&&[3,6,8].includes(oe.look),glove:!0,pants:k?"#eceff4":"#dfe4ec"}),Ne=I*(oe.tall||58)/58,$e=oe.wide||1;me.g.scale.set(Ne*$e,Ne,Ne*$e),oe.name==="the catcher"&&me.g.scale.set(1.2*$e,.8*Ne/I,1.2*$e),me.home=oe,Re.push(me)}}let J=(x,k,O,se,Y,oe,xe,me)=>{x.g.position.copy(Mt(k,O,0));let Ne=Math.atan2(Math.sin(Y-x.g.rotation.y),Math.cos(Y-x.g.rotation.y));x.g.rotation.y+=Ne*.25;let $e=Math.sin(oe*15+xe);x.l[0].rotation.x=se?$e*.85:-.22,x.l[1].rotation.x=se?-$e*.85:.1,x.up.position.y=se?Math.abs($e)*.16:0,x.up.rotation.x=se?me:.1};function ee(x,k){Re.forEach((O,se)=>{let Y=Fe?.men?.[se];Y?.b&&x>Y.b.t0&&(Y={x0:Y.x1,y0:Y.y1,...Y.b});let oe=Y?gn((x-Y.t0)/Math.max(.01,Y.t1-Y.t0),0,1):0,xe=Y?dn(Y.x0,Y.x1,oe):O.home.x,me=Y?dn(Y.y0,Y.y1,oe):O.home.y,Ne=!!Y&&oe>0&&oe<1&&Math.hypot(Y.x1-Y.x0,Y.y1-Y.y0)>2,$e=Be.visible?Be.position:null;J(O,xe,me,Ne,Ne?Math.atan2(Y.x1-Y.x0,-(Y.y1-Y.y0)):$e?Math.atan2($e.x-xe,$e.z+me):Math.atan2(-xe,me),k,se,.2)})}let Te=[];function he(x,k=Wi){x.forEach((O,se)=>{let Y=O.kit.join();if(Te[se]?.kit!==Y){Te[se]&&z(Te[se]);let oe=C({shirt:O.kit[0],hat:O.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});oe.kit=Y,oe.g.scale.setScalar(I),oe.g.position.copy(Mt(O.x,O.y)),oe.g.rotation.y=Math.atan2(O.dx||0,-(O.dy||1)),Te[se]=oe}Te[se].g.visible=!0,J(Te[se],O.x,O.y,O.go,O.go?Math.atan2(O.dx,-O.dy):Math.atan2(-O.x,O.y),k,se*2,.28)});for(let O=x.length;O<Te.length;O++)Te[O]&&(Te[O].g.visible=!1)}let Be=new Tt(new vn(1,20,14),new tn({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),Ye=new gs(new Ji({map:q,blending:di,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),ze=new Tt(new xs(1,20).rotateX(-Math.PI/2),new Qt({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),ht=new Tt(new to(1.6,2.2,36).rotateX(-Math.PI/2),new Qt({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Et}));n.add(Be,Ye,ze,ht),Be.visible=Ye.visible=ze.visible=ht.visible=!1;let at=!1,Fe=null,it=[],yt=null,tt=null,mt=null,gt=!1,wt=3200,en=new Float32Array(wt*3),hn=new Float32Array(wt*3),Dn=new Float32Array(wt*3),wn=new Float32Array(wt).fill(-9),ln=new an;ln.setAttribute("position",new Fn(en,3)),ln.setAttribute("color",new Fn(hn,3));let Mn=new _s(ln,new Ki({size:9.5,map:q,vertexColors:!0,transparent:!0,blending:di,depthWrite:!1,toneMapped:!1,fog:!1}));Mn.frustumCulled=!1,Mn.visible=!1,n.add(Mn);let Zn=0,xi=0,Wi=0,T=0;function ne(x){let O=Math.atan2(Je.x,-Je.z)/kt,[se,Y]=nn(250+Math.random()*40,O+(Math.random()-.5)*30),oe=62+Math.random()*44,xe=de.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),me=Mt(se,Y,oe);for(let Ne=0;Ne<190;Ne++){let $e=T++%wt,Ft=Math.random()*6.283,pt=Math.random()*2-1,qe=(26+(Ne%3===0?9:0))*(.8+Math.random()*.3),Le=Math.sqrt(1-pt*pt);en.set([me.x,me.y,me.z],$e*3),Dn.set([Math.cos(Ft)*Le*qe,pt*qe,Math.sin(Ft)*Le*qe],$e*3),hn.set([xe.r*1.5+.08,xe.g*1.5+.08,xe.b*1.5+.08],$e*3),wn[$e]=x}}let Ae=Mt(0,-62,31),ve=Mt(0,105,15),_e=Ae.clone(),Je=ve.clone(),ft=new W,nt=new W,ot=0,vt=0,Ct=0,Vt=40,xt=1,Bt=null,pn=0,sn=1,$t=0,Sn=0,_t=new W;function Nn(x){let k=1-Math.exp(-x*2.6);xt+=((Fe&&Yt?gt?1.04:qt?1.2:1.24:!Fe&&a&&!gt?Re.length?1.2:1.3:!Fe&&Re.length&&!gt?1.16:1)-xt)*k,Bt+=(pn-Bt)*k,s.fov=Math.min(104,Vt*xt),s.setViewOffset(ot,vt,0,Bt*vt,ot,vt),s.updateProjectionMatrix(),Mn.material.size=3.9/Math.tan(s.fov*kt/2)}let Yt=!1,qt=null;function Rn(x){it.forEach(k=>{n.remove(k),k.geometry.dispose()}),it=[];for(let[k,O,se]of[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]]){let Y=k*x,oe=new Tt(new Ms(tt,160,Y,7),new Qt({color:se,transparent:O<1,opacity:O,depthWrite:O===1,blending:O<1?di:os,toneMapped:!1,fog:!1}));oe.geometry.setDrawRange(0,0),it.push(oe),n.add(oe)}}let hs=4.4,yi=2.6,vi=x=>!!x&&x.call==="over"&&x.pts.length>20,Kt=Math.max(0,...e.seats.map(x=>x?(x[3]-29.6)*1.9:0));function An(){let x=Fe.pts.filter((qe,Le)=>Le%8===0||Le===Fe.pts.length-1).map(qe=>Mt(...qe)),k=x.at(-1),O=k.x<=0?1:-1,[se,Y]=nn((O<0?u[0]:u.at(-1)).r,45*O),oe=Mt(se,Y),xe=Mt(k.x/2,-k.z/2),me=oe.clone().sub(xe).setY(0).normalize().multiplyScalar(.45).addScaledVector(oe.clone().normalize(),.55).normalize(),Ne=new W,$e=Vt*(gt?1.04:1.2)*kt/2,Ft=Math.atan(Math.tan($e)*ot/vt),pt=null;for(let qe=26;qe<=170;qe+=8){Ne.copy(oe).addScaledVector(me,qe),Ne.y=33+qe*.235+Kt;let Le=[...x,...gt?[]:[Mt(0,-40)]].map(_n=>Math.atan2((_n.x-Ne.x)*me.z-(_n.z-Ne.z)*me.x,-(_n.x-Ne.x)*me.x-(_n.z-Ne.z)*me.z)),Ve=x.map(_n=>Math.atan2(_n.y-Ne.y,Math.hypot(_n.x-Ne.x,_n.z-Ne.z))),rt=Math.min(...Le),It=Math.max(...Le),Pe=Math.min(...Ve),At=Math.max(...Ve),Lt=(rt+It)/2,cn=(Pe+At)/2,Un=new W(-me.x*Math.cos(Lt)+me.z*Math.sin(Lt),0,-me.z*Math.cos(Lt)-me.x*Math.sin(Lt));if(pt={E:Ne.clone(),A:Ne.clone().addScaledVector(Un,150).setY(Ne.y+Math.tan(cn)*150),mid:xe},(It-rt)/2<Ft*.88&&(At-Pe)/2<$e*.74)break}return pt}let Jn=a?0:null;function un(){if(Jn===qt)return;Jn=qt,re&&re(qt);for(let O of Jt)O.visible=!(qt&&qt.E.x<0);if(qt){let O=qt.A.clone().sub(qt.E).setY(0).normalize();U.setFromNormalAndCoplanarPoint(O,qt.E.clone().addScaledVector(O,125))}else U.set(new W(0,1,0),1e5);let x=Nt.map(([O,se,Y])=>{let oe=!!qt&&Math.hypot(se-qt.E.x,-Y-qt.E.z)<105;return O.visible=!oe,oe}),k=new Gt().makeScale(0,0,0);bt.forEach((O,se)=>Nt.bulbs.setMatrixAt(se,x[Nt.findIndex(Y=>Y[0]===O.parent)]?k:O.matrixWorld)),Nt.bulbs.instanceMatrix.needsUpdate=!0}let on={targets:Ue,men:Z,runners:he,crowd(x){for(let k of lt)for(let O of k.m)O.count=Math.round(k.n*x);re?.thin?.(x)},renderer:t,scene:n,camera:s,count:()=>({people:ue,tris:t.info.render.triangles,calls:t.info.render.calls}),ballAt(){let x=Be.position.clone().project(s);return[(x.x+1)/2,(1-x.y)/2]},size(x,k,O=1,se){(x!==ot||k!==vt||O!==Ct)&&(t.setPixelRatio(O),t.setSize(x,k,!1),t.shadowMap.needsUpdate=!0),ot=x,vt=k,Ct=O,s.aspect=x/k;let Y=se||{y:0,h:k};Ke=[Y.left??0,Y.right??1],s.fov=Vt=gn(2*Math.atan(Math.tan(23.5*kt)*(k/x)*(x/k<1?1.35:1.16))/kt,24,100),gt=x/k<1,sn=Y.h/k,pn=(k/2-(Y.y+Y.h/2))*.92/k,Bt===null&&(Bt=pn),Nn(0)},play(x,k){if(Fe=x,it.forEach(xe=>{n.remove(xe),xe.geometry.dispose()}),it=[],ge.value=0,Zn=0,xi=0,$t=Sn=0,qt=null,m.value=1,ht.visible=!1,Mn.visible=!1,wn.fill(-9),en.fill(-999),_e.copy(Ae),Je.copy(ve),Be.visible=Ye.visible=ze.visible=!!x,at=!1,je.forEach(xe=>{xe.at=-1,xe.tip.rotation.x=0,xe.lit.emissiveIntensity=.32,xe.lit.emissive.set("#fff")}),F("CAGE NIGHT",k||"PLAY BALL"),!x||x.pts.length<3){Fe=null;return}let O=Math.max(1,Math.floor(x.pts.length/220)),se=x.pts.filter((xe,me)=>me%O===0||me===x.pts.length-1).map(xe=>Mt(xe[0],xe[1],Math.max(.35,xe[2]))),Y=xe=>{let me=new es(xe);return me.getPointAt=(Ne,$e)=>me.getPoint(Ne,$e),me.getTangentAt=(Ne,$e)=>me.getTangent(Ne,$e),me};yt=Y(se);let oe=[se[0]];mt=[0];for(let xe=1;xe<se.length;xe++)se[xe].distanceTo(oe.at(-1))>.02&&oe.push(se[xe]),mt.push(oe.length-1);tt=oe.length===se.length||oe.length<4?yt:Y(oe),tt===yt&&(mt=null),Rn(1)},again:x=>vi(x)&&!on.calm?x.secs+hs:1/0,length:x=>x.secs+(vi(x)&&!on.calm?hs+x.secs+yi:0),frame(x,k,O=k){let se=gn(O-Wi,0,.1);if(Wi=O,Ee.value=O%1e3,Fe&&k>=on.again(Fe)&&(k-=on.again(Fe),x=Math.min(1,k/Fe.secs),qt||(qt=An(),Rn(2.6),Mn.visible=!1,wn.fill(-9),Zn=99,m.value=.8,$t=Sn=0,gt||(xt=1.2))),Fe){let Y=gn(x,.004,1),oe=yt.getPoint(Y),xe=oe.distanceTo(s.position);it.forEach(qe=>qe.geometry.setDrawRange(0,Math.ceil((mt?mt[Math.round(Y*(mt.length-1))]/mt.at(-1):Y)*160)*42)),Be.position.copy(oe),Be.scale.setScalar(gn(xe*.0062,.5,qt?2.3:1.6)),Ye.position.copy(oe),Ye.scale.setScalar(gn(xe*.06,4,15));let me=Fe.cut<1/0&&Y*Fe.pts.length>Fe.cut;ze.visible=!me&&oe.y>.5,ze.position.set(oe.x,.12,oe.z),ze.scale.setScalar(1+oe.y*.012);for(let qe of qt?[]:Fe.marks||[])if(Y*Fe.pts.length>qe.i){let Le=je.find(rt=>rt.id===qe.id);if(!Le)continue;Le.at<0&&(Le.at=k,ge.value=Math.max(ge.value,.7));let Ve=k-Le.at;Le.lit.emissive.set("#ffc24a"),Le.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(Ve*14))*Math.exp(-Ve*1.2),Le.ramp||(Le.tip.rotation.x=-.85*(1-Math.exp(-Ve*5)*Math.cos(Ve*9)))}let Ne=Rs(Math.min(1,Y*1.25)),$e=Fe.call==="over"?1:.8;if(ft.copy(Ae).lerp(Mt(oe.x*.3,-oe.z*.24-40,20+oe.y*.07),Ne*$e),nt.copy(ve).lerp(oe,(gt?.3:.42)*Ne),nt.x=oe.x*(gt?.28:.72)*Ne,Fe.call==="over"&&x>=1){let qe=Rs(gn((k-Fe.secs)/1.6,0,1));ft.lerp(Mt(oe.x*.16,-57,24),qe),nt.lerp(Mt(oe.x*(gt?.55:.62),130,gt?24:36),qe)}if(x>=1){let qe=Fe.call==="over"?0:Rs(gn((k-Fe.secs)/3,0,1));ft.lerp(Mt(oe.x*.12,-52,26),qe*.7),nt.lerp(ve,qe*.55),ht.visible=Fe.call!=="over"||oe.y<1,ht.position.set(oe.x,Math.max(.2,oe.y-.3),oe.z),ht.scale.setScalar(1+.25*Math.sin(k*5))}if(Fe.ump&&!qt){let qe=Rs(gn((k-Fe.ump.at+1.5)/1.1,0,1))*(1-Rs(gn((k-Fe.ump.at-1.9)/1.2,0,1))),[Le,Ve]=nn(G,45);ft.lerp(Mt(Le*(gt?.7:.52),Ve*.2-26,15),qe),nt.lerp(Mt(Le,Ve,4),qe)}qt?(_e.copy(qt.E).lerp(qt.mid,.05*Rs(gn(k/(Fe.secs+2),0,1))),_e.y=qt.E.y,Je.copy(qt.A)):(_e.lerp(ft,1-Math.exp(-se*3.2)),Je.lerp(nt,1-Math.exp(-se*4)));let Ft=Fe.call==="over",pt=x>=1;Yt=!!qt||!pt&&!on.calm&&k>0,Ft&&pt&&!on.calm&&!qt&&(m.value=Math.max(.28,m.value-se*.9)),ge.value=Ft&&me&&!on.calm?Math.min(1,ge.value+se*1.6):Math.max(0,ge.value-se*.2),Ft&&me&&!at&&(at=!0,F("WAY BACK","GONE!")),Ft&&pt&&!on.calm&&!qt&&(Mn.visible=!0,(k>xi||!Zn)&&(Zn<18&&ne(k),Zn++,xi=k+(Zn<5?.1:.22)+Math.random()*.18))}else Re.length?(Yt=!1,_e.set(Math.sin(O*.12)*7,(l||c?47:a?54:37)+Math.sin(O*.09)*2,l||c?106:a?124:76),Je.copy(Mt(0,a?66:70,5))):(Yt=!1,_e.set(Math.sin(O*.12)*16,31+Math.sin(O*.09)*3,62),Je.copy(ve));if(Mn.visible){for(let Y=0;Y<wt;Y++){let oe=k-wn[Y];if(oe>2.2||oe<-.05){en[Y*3+1]=-999;continue}let xe=Math.exp(-se*1.5);for(let Ne=0;Ne<3;Ne++)Dn[Y*3+Ne]*=xe,en[Y*3+Ne]+=Dn[Y*3+Ne]*se;Dn[Y*3+1]-=9*se;let me=Math.exp(-se*(oe>1.2?2.6:.35));hn[Y*3]*=me,hn[Y*3+1]*=me,hn[Y*3+2]*=me}ln.attributes.position.needsUpdate=ln.attributes.color.needsUpdate=!0}Re.length&&ee(Fe?Math.min(k,Fe.secs):0,O),Nn(se);for(let Y of lt[1].m)Y.visible=!!qt;un();{let Y=Ve=>Math.hypot(Ve.x-_e.x,Ve.z-_e.z),oe=Ve=>Math.atan2(Ve.y-_e.y,Y(Ve)),xe=Ve=>Math.atan2(Ve.x-_e.x,_e.z-Ve.z),me=s.fov*kt/2,Ne=Math.atan(Math.tan(me)*ot/vt),$e=0,Ft=0;if(Fe){let Ve=Be.position,rt=oe(Ve)-oe(Je),It=xe(Ve)-xe(Je),Pe=me*sn*(qt?.86:.7),At=Ne*(qt?.9:gt?.6:.72);$e=gn(0,rt-Pe,rt+Pe),Ft=It>At?It-At:It<-At?It+At:0}let pt=(Ve,rt)=>Ve+(rt-Ve)*(1-Math.exp(-se*(Math.abs(rt)>Math.abs(Ve)?14:Yt?.5:2)));if($t=pt($t,$e),Fe){let Ve=oe(Be.position)-oe(Je),rt=me*sn*.74;$t=gn($t,Ve-rt,Ve+rt)}Sn=pt(Sn,Ft);let qe=oe(Je)+$t,Le=xe(Je)+Sn;_t.set(_e.x+Math.sin(Le)*Math.cos(qe)*100,_e.y+Math.sin(qe)*100,_e.z-Math.cos(Le)*Math.cos(qe)*100)}s.position.copy(_e),s.lookAt(_t),s.updateMatrixWorld();{let Y=me=>(ft.set(me,0,0).applyMatrix4(Oe.matrixWorld).project(s).x+1)/2,oe=Y(-26)>Ke[0]&&Y(26)<Ke[1]||a,xe=Oe.material.color;xe.setScalar(gn(xe.r+(oe?1:-1)*Math.max(se,.016)*5,0,1))}t.render(n,s)},stop(){it.forEach(x=>x.geometry.dispose()),n.traverse(x=>{x.geometry?.dispose();for(let k of[].concat(x.material||[])){for(let O in k)k[O]?.isTexture&&k[O].dispose();k.dispose()}}),t.dispose()}};return on}return bf(F_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
