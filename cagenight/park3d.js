var Park3D=(()=>{var Ll=Object.defineProperty;var xf=Object.getOwnPropertyDescriptor;var yf=Object.getOwnPropertyNames;var vf=Object.prototype.hasOwnProperty;var Mf=(i,e)=>{for(var t in e)Ll(i,t,{get:e[t],enumerable:!0})},Sf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of yf(e))!vf.call(i,s)&&s!==t&&Ll(i,s,{get:()=>e[s],enumerable:!(n=xf(e,s))||n.enumerable});return i};var bf=i=>Sf(Ll({},"__esModule",{value:!0}),i);var F_={};Mf(F_,{stadium:()=>U_});var Wh=0,xc=1,Xh=2;var ao=1,qh=2,fr=3,rs=0,Rn=1,Lt=2,bs=0,os=1,mi=2,yc=3,vc=4,Yh=5;var Ts=100,Zh=101,Jh=102,$h=103,Kh=104,Qh=200,jh=201,eu=202,tu=203,Mc=204,Sc=205,nu=206,iu=207,su=208,ru=209,ou=210,au=211,lu=212,cu=213,hu=214,na=0,ia=1,sa=2,Js=3,ra=4,oa=5,aa=6,la=7,bc=0,uu=1,fu=2,Pi=0,Tc=1,wc=2,Ac=3,lo=4,Ec=5,Rc=6,Cc=7;var Ic=300,qi=301,as=302,co=303,ho=304,Gn=1e3,Ti=1001,ca=1002,An=1003,Fa=1004;var Pc=1005;var Zn=1006,du=1007;var ws=1008;var jn=1009,Lc=1010,Dc=1011,dr=1012,Oa=1013,gi=1014,$n=1015,_i=1016,Ba=1017,za=1018,As=1020,Nc=35902,Uc=35899,Fc=1021,Oc=1022,xi=1023,Ei=1026,Li=1027,Ga=1028,ka=1029,ls=1030,Va=1031;var Ha=1033,uo=33776,fo=33777,po=33778,mo=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,Za=36196,Ja=37492,$a=37496,Ka=37488,Qa=37489,go=37490,ja=37491,el=37808,tl=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,ll=37816,cl=37817,hl=37818,ul=37819,fl=37820,dl=37821,pl=36492,ml=36494,gl=36495,_l=36283,xl=36284,_o=36285,yl=36286;var Cr=2300,ha=2301,ea=2302,ac=2303,lc=2400,cc=2401,hc=2402;var pu=3200;var vl=0,mu=1,yi="",kn="srgb",Ir="srgb-linear",Pr="linear",dn="srgb";var ta=7680;var gu=519,_u=512,xu=513,yu=514,Bc=515,vu=516,Mu=517,zc=518,Gc=519,kc=35044;var Vc="300 es",li=2e3,$s=2001;function Tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var wf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wf.Float16Array=Float16Array);function Af(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Su(){let i=Lr("canvas");return i.style.display="block",i}var rh={},Ks=null;function Dr(...i){let e="THREE."+i.shift();Ks?Ks("log",e,...i):console.log(e,...i)}function bu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=bu(i);let e="THREE."+i.shift();if(Ks)Ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Bt(...i){i=bu(i);let e="THREE."+i.shift();if(Ks)Ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wi(...i){let e=i.join(" ");e in rh||(rh[e]=!0,Vt(...i))}function Tu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wu={[na]:na,[sa]:aa,[ra]:ra,[Js]:oa,[ia]:ia,[aa]:sa,[la]:la,[oa]:Js},Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,ua=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function en(i,e,t){return Math.max(e,Math.min(t,i))}function Ef(i,e){return(i%e+e)%e}function Nl(i,e,t){return(1-t)*i+t*e}function Ml(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Au(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Eu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],S=r[o+3];if(u!==S||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*S;m<0&&(f=-f,d=-d,g=-g,S=-S,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);p=Math.sin(p*y)/E,a=Math.sin(a*y)/E,l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+S*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+S*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new X,oh=new Vn,Xt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],S=s[0],m=s[3],p=s[6],y=s[1],E=s[4],v=s[7],I=s[2],w=s[5],_=s[8];return r[0]=o*S+a*y+l*I,r[3]=o*m+a*E+l*w,r[6]=o*p+a*v+l*_,r[1]=c*S+h*y+u*I,r[4]=c*m+h*E+u*w,r[7]=c*p+h*v+u*_,r[2]=f*S+d*y+g*I,r[5]=f*m+d*E+g*w,r[8]=f*p+d*v+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=u*S,e[1]=(s*c-h*n)*S,e[2]=(a*n-s*o)*S,e[3]=f*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-a*t)*S,e[6]=d*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new Xt,ah=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dn&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dn&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:ah,fromXYZ:lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:n,transfer:dn,toXYZ:ah,fromXYZ:lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),i}var rn=Rf();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=Lr("canvas")),Is.width=e.width,Is.height=e.height;let s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cf=0,Qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ol(s[o].image)):r.push(Ol(s[o]))}else r=Ol(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var If=0,Bl=new X,Jn=class i extends Ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=Zn,o=ws,a=xi,l=jn,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=cs(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Vt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Ic;Jn.DEFAULT_ANISOTROPY=1;var xn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=en(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,v=(d+1)/2,I=(p+1)/2,w=(h+f)/4,_=(u+S)/4,A=(g+m)/4;return E>v&&E>I?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=_/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=A/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=_/r,s=A/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-S)*(u-S)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-S)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this.w=en(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this.w=en(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends Ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xn(0,0,e,t),this.scissorTest=!1,this.viewport=new xn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends Jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends Jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $t=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,S,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,S,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,S=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-S*c,t[9]=-a*l,t[2]=S-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,S=c*u;t[0]=f+S*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=S+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,S=c*u;t[0]=f-S*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=S-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,S=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+S,t[1]=l*u,t[5]=S*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,S=a*c;t[0]=l*h,t[4]=S-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-S*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,S=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+S,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=S*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pf,e,Lf)}lookAt(e,t,n){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Yi.crossVectors(n,ei),Yi.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Yi.crossVectors(n,ei)),Yi.normalize(),Mo.crossVectors(ei,Yi),s[0]=Yi.x,s[4]=Mo.x,s[8]=ei.x,s[1]=Yi.y,s[5]=Mo.y,s[9]=ei.y,s[2]=Yi.z,s[6]=Mo.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],S=n[6],m=n[10],p=n[14],y=n[3],E=n[7],v=n[11],I=n[15],w=s[0],_=s[4],A=s[8],z=s[12],P=s[1],Q=s[5],ne=s[9],te=s[13],de=s[2],Se=s[6],Te=s[10],xe=s[14],Re=s[3],R=s[7],k=s[11],ce=s[15];return r[0]=o*w+a*P+l*de+c*Re,r[4]=o*_+a*Q+l*Se+c*R,r[8]=o*A+a*ne+l*Te+c*k,r[12]=o*z+a*te+l*xe+c*ce,r[1]=h*w+u*P+f*de+d*Re,r[5]=h*_+u*Q+f*Se+d*R,r[9]=h*A+u*ne+f*Te+d*k,r[13]=h*z+u*te+f*xe+d*ce,r[2]=g*w+S*P+m*de+p*Re,r[6]=g*_+S*Q+m*Se+p*R,r[10]=g*A+S*ne+m*Te+p*k,r[14]=g*z+S*te+m*xe+p*ce,r[3]=y*w+E*P+v*de+I*Re,r[7]=y*_+E*Q+v*Se+I*R,r[11]=y*A+E*ne+v*Te+I*k,r[15]=y*z+E*te+v*xe+I*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],S=e[7],m=e[11],p=e[15],y=l*d-c*f,E=a*d-c*u,v=a*f-l*u,I=o*d-c*h,w=o*f-l*h,_=o*u-a*h;return t*(S*y-m*E+p*v)-n*(g*y-m*I+p*w)+s*(g*E-S*I+p*_)-r*(g*v-S*w+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],S=e[13],m=e[14],p=e[15],y=t*a-n*o,E=t*l-s*o,v=t*c-r*o,I=n*l-s*a,w=n*c-r*a,_=s*c-r*l,A=h*S-u*g,z=h*m-f*g,P=h*p-d*g,Q=u*m-f*S,ne=u*p-d*S,te=f*p-d*m,de=y*te-E*ne+v*Q+I*P-w*z+_*A;if(de===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Se=1/de;return e[0]=(a*te-l*ne+c*Q)*Se,e[1]=(s*ne-n*te-r*Q)*Se,e[2]=(S*_-m*w+p*I)*Se,e[3]=(f*w-u*_-d*I)*Se,e[4]=(l*P-o*te-c*z)*Se,e[5]=(t*te-s*P+r*z)*Se,e[6]=(m*v-g*_-p*E)*Se,e[7]=(h*_-f*v+d*E)*Se,e[8]=(o*ne-a*P+c*A)*Se,e[9]=(n*P-t*ne-r*A)*Se,e[10]=(g*w-S*v+p*y)*Se,e[11]=(u*v-h*w-d*y)*Se,e[12]=(a*z-o*Q-l*A)*Se,e[13]=(t*Q-n*z+s*A)*Se,e[14]=(S*E-g*I-m*y)*Se,e[15]=(h*I-u*E+f*y)*Se,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,S=o*h,m=o*u,p=a*u,y=l*c,E=l*h,v=l*u,I=n.x,w=n.y,_=n.z;return s[0]=(1-(S+p))*I,s[1]=(d+v)*I,s[2]=(g-E)*I,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+E)*_,s[9]=(m-y)*_,s[10]=(1-(f+S))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ps.set(s[0],s[1],s[2]).length(),a=Ps.set(s[4],s[5],s[6]).length(),l=Ps.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);let c=1/o,h=1/a,u=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=li,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===li)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===$s)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=li,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===li)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===$s)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new X,hi=new $t,Pf=new X(0,0,0),Lf=new X(1,1,1),Yi=new X,Mo=new X,ei=new X,ch=new $t,hh=new Vn,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ch,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hh.setFromEuler(this),this.setFromQuaternion(hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Df=0,uh=new X,Ls=new Vn,Fi=new $t,So=new X,_r=new X,Nf=new X,Uf=new Vn,fh=new X(1,0,0),dh=new X(0,1,0),ph=new X(0,0,1),mh={type:"added"},Ff={type:"removed"},Ds={type:"childadded",child:null},zl={type:"childremoved",child:null},Gl=!0,kl=!0,Dn=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new pi,n=new Vn,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Xt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Gl,this.matrixWorldAutoUpdate=kl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(dh,e)}rotateZ(e){return this.rotateOnAxis(ph,e)}translateOnAxis(e,t){return uh.copy(e).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(dh,e)}translateZ(e){return this.translateOnAxis(ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(_r,So,this.up):Fi.lookAt(So,_r,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mh),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ff),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mh),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl=e}};Dn.DEFAULT_UP=new X(0,1,0);var Cn=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},us={h:0,s:0,l:0};function Vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ut=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rn.workingColorSpace){return this.r=e,this.g=t,this.b=n,rn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rn.workingColorSpace){if(e=Ef(e,1),t=en(t,0,1),n=en(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vl(o,r,e+1/3),this.g=Vl(o,r,e),this.b=Vl(o,r,e-1/3)}return rn.colorSpaceToWorking(this,s),this}setStyle(e,t=kn){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Vt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){let n=Ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return rn.workingToColorSpace(Wn.copy(this),e),Math.round(en(Wn.r*255,0,255))*65536+Math.round(en(Wn.g*255,0,255))*256+Math.round(en(Wn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rn.workingColorSpace){rn.workingToColorSpace(Wn.copy(this),t);let n=Wn.r,s=Wn.g,r=Wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rn.workingColorSpace){return rn.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=kn){rn.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,s=Wn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(us),ui.s===0&&(ui.h=us.h),us.s===0&&(us.h=ui.h);let n=Nl(ui.h,us.h,t),s=Nl(ui.s,us.s,t),r=Nl(ui.l,us.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Ut;Ut.NAMES=Ru;var er=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fr=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new X,Oi=new X,Hl=new X,Bi=new X,Ns=new X,Us=new X,gh=new X,Wl=new X,Xl=new X,ql=new X,Yl=new xn,Zl=new xn,Jl=new xn,tr=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),Oi.subVectors(n,t),Hl.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(Oi),l=fi.dot(Hl),c=Oi.dot(Oi),h=Oi.dot(Hl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Yl.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),Yl.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yl,r.x),o.addScaledVector(Zl,r.y),o.addScaledVector(Jl,r.z),o}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),Oi.subVectors(e,t),fi.cross(Oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),fi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,n),Us.subVectors(r,n),Wl.subVectors(e,n);let l=Ns.dot(Wl),c=Us.dot(Wl);if(l<=0&&c<=0)return t.copy(n);Xl.subVectors(e,s);let h=Ns.dot(Xl),u=Us.dot(Xl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ns,o);ql.subVectors(e,r);let d=Ns.dot(ql),g=Us.dot(ql);if(g>=0&&d<=g)return t.copy(r);let S=d*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Us,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return gh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(gh,a);let p=1/(m+S+f);return o=S*p,a=f*p,t.copy(n).addScaledVector(Ns,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ci=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xr),To.subVectors(this.max,xr),Fs.subVectors(e.a,xr),Os.subVectors(e.b,xr),Bs.subVectors(e.c,xr),!$l(Bf,Fs,Os,Bs,To)))return!1;Zi.subVectors(Os,Fs),Ji.subVectors(Bs,Os),fs.subVectors(Fs,Bs);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-fs.z,fs.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,fs.z,0,-fs.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-fs.y,fs.x,0];return $l(t,Fs,Os,Bs,To)?(wo.crossVectors(Zi,Ji),t=[wo.x,wo.y,wo.z],$l(t,Fs,Os,Bs,To)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new X,new X,new X,new X,new X,new X,new X,new X],di=new X,bo=new Ci,Fs=new X,Os=new X,Bs=new X,Zi=new X,Ji=new X,fs=new X,xr=new X,To=new X,wo=new X,ds=new X,Bf=[1,0,0,0,1,0,0,0,1];function $l(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pn=new X,Ao=new Je,zf=0,zn=class extends Ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Au(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Eu(e,this.array)}};var nr=class extends zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ir=class extends zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var kt=class extends zn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gf=new Ci,yr=new X,Kl=new X,Vi=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(Kl)),this.expandByPoint(yr.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kf=0,ai=new $t,Ql=new Dn,zs=new X,ti=new Ci,vr=new Ci,Si=new X,Eo=new X,Ro=new X,mn=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tf(e)?ir:nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,ti.min),Ro.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Eo),this.boundingBox.expandByPoint(Ro)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Eo.addVectors(ti.min,vr.min),Ro.addVectors(ti.max,vr.max),ti.expandByPoint(Eo),ti.expandByPoint(Ro)):(ti.expandByPoint(vr.min),ti.expandByPoint(vr.max))}ti.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Si.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Si));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Si.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(e,c),Si.add(zs)),s=Math.max(s,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)a[z]=new X,l[z]=new X;let h=new X,u=new X,f=new X,d=new Je,g=new Je,S=new Je,m=new X,p=new X;function y(z,P,Q){c[z]=c[P]=c[Q]=1,h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,Q),d.fromBufferAttribute(r,z),g.fromBufferAttribute(r,P),S.fromBufferAttribute(r,Q),u.sub(h),f.sub(h),g.sub(d),S.sub(d);let ne=1/(g.x*S.y-S.x*g.y);isFinite(ne)&&(m.copy(u).multiplyScalar(S.y).addScaledVector(f,-g.y).multiplyScalar(ne),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-S.x).multiplyScalar(ne),a[z].add(m),a[P].add(m),a[Q].add(m),l[z].add(p),l[P].add(p),l[Q].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let z=0,P=E.length;z<P;++z){let Q=E[z],ne=Q.start,te=Q.count;for(let de=ne,Se=Math.min(e.count,ne+te);de<Se;de+=3)y(e.getX(de+0),e.getX(de+1),e.getX(de+2))}let v=new X,I=new X,w=new X,_=new X;function A(z){w.fromBufferAttribute(s,z),_.copy(w);let P=a[z];v.copy(P),v.sub(w.multiplyScalar(w.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),I.crossVectors(_,P);let ne=I.dot(l[z])<0?-1:1;o.setXYZW(z,v.x,v.y,v.z,ne)}for(let z=0,P=n.count;z<P;++z)c[z]&&A(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,u=new X;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),S=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Si.fromBufferAttribute(e,t),Si.normalize(),e.setXYZ(t,Si.x,Si.y,Si.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?d=l[S]*a.data.stride+a.offset:d=l[S]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new zn(f,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_h(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_h(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _h(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new X,sr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Sl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Dr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Dr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Au(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Eu(e,this.data.array)}},jl=new X,Vf=new X,Hf=new Xt,ni=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jl.subVectors(n,t).cross(Vf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hf.getNormalMatrix(e),s=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wf=0,Ii=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=os,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Sc,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ta,this.stencilZFail=ta,this.stencilZPass=ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Vt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ki=class extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gs,Mr=new X,ks=new X,Vs=new X,Hs=new Je,Sr=new Je,Cu=new $t,Co=new X,br=new X,Io=new X,xh=new Je,ec=new Je,yh=new Je,gs=class extends Dn{constructor(e=new Ki){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new mn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Or(t,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new sr(n,3,0,!1)),Gs.setAttribute("uv",new sr(n,2,3,!1))}this.geometry=Gs,this.material=e,this.center=new Je(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),Cu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Po(Co.set(-.5,-.5,0),Vs,o,ks,s,r),Po(br.set(.5,-.5,0),Vs,o,ks,s,r),Po(Io.set(.5,.5,0),Vs,o,ks,s,r),xh.set(0,0),ec.set(1,0),yh.set(1,1);let a=e.ray.intersectTriangle(Co,br,Io,!1,Mr);if(a===null&&(Po(br.set(-.5,.5,0),Vs,o,ks,s,r),ec.set(0,1),a=e.ray.intersectTriangle(Co,Io,br,!1,Mr),a===null))return;let l=e.ray.origin.distanceTo(Mr);l<e.near||l>e.far||t.push({distance:l,point:Mr.clone(),uv:tr.getInterpolation(Mr,Co,br,Io,xh,ec,yh,new Je),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Po(i,e,t,n,s,r){Hs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*Hs.x-s*Hs.y,Sr.y=s*Hs.x+r*Hs.y):Sr.copy(Hs),i.copy(e),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(Cu)}var Gi=new X,tc=new X,Lo=new X,Do=new X,Br=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tc.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(tc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),a=Do.dot(this.direction),l=-Do.dot(Lo),c=Do.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let S=1/h;u*=S,f*=S,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tc).addScaledVector(Lo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,S=t.y-o.y,m=t.z-o.z,p=n.x-o.x,y=n.y-o.y,E=n.z-o.z,v=Math.abs(l),I=Math.abs(c),w=Math.abs(h),_,A,z,P,Q,ne,te,de,Se,Te,xe,Re;if(v>=I&&v>=w?(z=l,ne=u,Se=g,Re=p,l>=0?(_=c,A=h,P=f,Q=d,te=S,de=m,Te=y,xe=E):(_=h,A=c,P=d,Q=f,te=m,de=S,Te=E,xe=y)):I>=w?(z=c,ne=f,Se=S,Re=y,c>=0?(_=h,A=l,P=d,Q=u,te=m,de=g,Te=E,xe=p):(_=l,A=h,P=u,Q=d,te=g,de=m,Te=p,xe=E)):(z=h,ne=d,Se=m,Re=E,h>=0?(_=l,A=c,P=u,Q=f,te=g,de=S,Te=p,xe=y):(_=c,A=l,P=f,Q=u,te=S,de=g,Te=y,xe=p)),z===0)return null;let R=_/z,k=A/z,ce=1/z,ee=P-R*ne,we=Q-k*ne,O=te-R*Se,C=de-k*Se,T=Te-R*Re,L=xe-k*Re,F=T*C-L*O,K=ee*L-we*T,ie=O*we-C*ee;if(s){if(F<0||K<0||ie<0)return null}else if((F<0||K<0||ie<0)&&(F>0||K>0||ie>0))return null;let ye=F+K+ie;if(ye===0)return null;let se=ce*(F*ne+K*Se+ie*Re);return(ye>0?se<0:se>0)?null:this.at(se/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vh=new $t,ps=new Br,No=new Vi,Mh=new X,Uo=new X,Fo=new X,Oo=new X,Sh=new X,bh=new X,Th=new X,Bo=new Je,zo=new Je,Go=new Je,nc=new xn,ko=new xn,wh=new X,Vo=new X,It=class extends Dn{constructor(e=new mn,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ko.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(nc.fromBufferAttribute(o[c],t),a?ko.addScaledVector(nc,u):ko.addScaledVector(nc.sub(n),u))}n.add(ko)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(No.containsPoint(ps.origin)===!1&&(ps.intersectSphere(No,Mh)===null||ps.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(vh.copy(r).invert(),ps.copy(e.ray).applyMatrix4(vh),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=f.length;g<S;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,I=E;v<I;v+=3){let w=a.getX(v),_=a.getX(v+1),A=a.getX(v+2);s=Ho(this,p,e,n,c,h,u,w,_,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(a.count,d.start+d.count);for(let m=g,p=S;m<p;m+=3){let y=a.getX(m),E=a.getX(m+1),v=a.getX(m+2);s=Ho(this,o,e,n,c,h,u,y,E,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=f.length;g<S;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,I=E;v<I;v+=3){let w=v,_=v+1,A=v+2;s=Ho(this,p,e,n,c,h,u,w,_,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let m=g,p=S;m<p;m+=3){let y=m,E=m+1,v=m+2;s=Ho(this,o,e,n,c,h,u,y,E,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xf(i,e,t,n,s,r,o,a){let l;if(e.side===Rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===rs,a),l===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:i}}function Ho(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Uo),i.getVertexAttribute("position",l,Fo),i.getVertexAttribute("position",c,Oo);let h=Xf(i,e,t,n,Uo,Fo,Oo,wh);if(h){let u=new X;tr.getBarycoord(wh,Uo,Fo,Oo,u),s&&(i.getVertexAttribute("uv",a,Bo),i.getVertexAttribute("uv",l,zo),i.getVertexAttribute("uv",c,Go),h.uv=new Je().addScaledVector(Bo,u.x).addScaledVector(zo,u.y).addScaledVector(Go,u.z)),r&&(i.getVertexAttribute("uv1",a,Bo),i.getVertexAttribute("uv1",l,zo),i.getVertexAttribute("uv1",c,Go),h.uv1=new Je().addScaledVector(Bo,u.x).addScaledVector(zo,u.y).addScaledVector(Go,u.z)),o&&(i.getVertexAttribute("normal",a,Sh),i.getVertexAttribute("normal",l,bh),i.getVertexAttribute("normal",c,Th),h.normal=new X().addScaledVector(Sh,u.x).addScaledVector(bh,u.y).addScaledVector(Th,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new X,materialIndex:0};tr.getNormal(Uo,Fo,Oo,f.normal),h.face=f,h.barycoord=u}return h}var zr=class extends Jn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=An,h=An,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends zn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ws=new $t,Ah=new $t,Wo=[],Eh=new Ci,qf=new $t,Tr=new It,wr=new Vi,Qn=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Eh.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),wr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),e.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),Ah.multiplyMatrices(n,Ws),Tr.matrixWorld=Ah,Tr.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){let l=Wo[o];l.instanceId=r,l.object=this,t.push(l)}Wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(s*this.count),s,this.count,Ga,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ms=new Vi,Yf=new Je(.5,.5),Xo=new X,Qi=class{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],S=r[9],m=r[10],p=r[11],y=r[12],E=r[13],v=r[14],I=r[15];if(s[0].setComponents(c-o,d-h,p-g,I-y).normalize(),s[1].setComponents(c+o,d+h,p+g,I+y).normalize(),s[2].setComponents(c+a,d+u,p+S,I+E).normalize(),s[3].setComponents(c-a,d-u,p-S,I-E).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,I-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,I-v).normalize(),t===li)s[5].setComponents(c+l,d+f,p+m,I+v).normalize();else if(t===$s)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=Yf.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rh=new $t,ma=class i{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(Rh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ji=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ch=new $t,uc=new Br,qo=new Vi,Yo=new X,_s=class extends Dn{constructor(e=new mn,t=new ji){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;Ch.copy(s).invert(),uc.copy(e.ray).applyMatrix4(Ch);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,S=d;g<S;g++){let m=c.getX(g);Yo.fromBufferAttribute(u,m),Ih(Yo,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,S=d;g<S;g++)Yo.fromBufferAttribute(u,g),Ih(Yo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ih(i,e,t,n,s,r,o){let a=uc.distanceSqToPoint(i);if(a<t){let l=new X;uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Gr=class extends Jn{constructor(e=[],t=qi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},or=class extends Jn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Jn{constructor(e,t,n=gi,s,r,o,a=An,l=An,c,h=Ei,u=1){if(h!==Ei&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},kr=class extends Hi{constructor(e,t=gi,n=qi,s,r,o=An,a=An,l,c=Ei){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vr=class extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cn=class i extends mn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function g(S,m,p,y,E,v,I,w,_,A,z){let P=v/_,Q=I/A,ne=v/2,te=I/2,de=w/2,Se=_+1,Te=A+1,xe=0,Re=0,R=new X;for(let k=0;k<Te;k++){let ce=k*Q-te;for(let ee=0;ee<Se;ee++){let we=ee*P-ne;R[S]=we*y,R[m]=ce*E,R[p]=de,c.push(R.x,R.y,R.z),R[S]=0,R[m]=0,R[p]=w>0?1:-1,h.push(R.x,R.y,R.z),u.push(ee/_),u.push(1-k/A),xe+=1}}for(let k=0;k<A;k++)for(let ce=0;ce<_;ce++){let ee=f+ce+Se*k,we=f+ce+Se*(k+1),O=f+(ce+1)+Se*(k+1),C=f+(ce+1)+Se*k;l.push(ee,we,C),l.push(we,O,C),Re+=6}a.addGroup(d,Re,z),d+=Re,f+=xe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},es=class i extends mn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,S=s+1,m=new X,p=new X;for(let y=0;y<=g;y++){let E=0,v=0,I=0,w=0;if(y<=n){let z=y/n,P=z*Math.PI/2;v=-h-e*Math.cos(P),I=e*Math.sin(P),w=-e*Math.cos(P),E=z*u}else if(y<=n+r){let z=(y-n)/r;v=-h+z*t,I=e,w=0,E=u+z*f}else{let z=(y-n-r)/n,P=z*Math.PI/2;v=h+e*Math.sin(P),I=e*Math.cos(P),w=e*Math.sin(P),E=u+f+z*u}let _=Math.max(0,Math.min(1,E/d)),A=0;y===0?A=-.5/s:y===g&&(A=.5/s);for(let z=0;z<=s;z++){let P=z/s,Q=P*Math.PI*2,ne=Math.sin(Q),te=Math.cos(Q);p.x=-I*te,p.y=v,p.z=I*ne,a.push(p.x,p.y,p.z),m.set(-I*te,w,I*ne),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+A,_)}if(y>0){let z=(y-1)*S;for(let P=0;P<s;P++){let Q=z+P,ne=z+P+1,te=y*S+P,de=y*S+P+1;o.push(Q,ne,te),o.push(ne,de,te)}}}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},xs=class i extends mn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new X,h=new Je;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tn=class i extends mn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,S=[],m=n/2,p=0;y(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function y(){let v=new X,I=new X,w=0,_=(t-e)/n;for(let A=0;A<=r;A++){let z=[],P=A/r,Q=P*(t-e)+e;for(let ne=0;ne<=s;ne++){let te=ne/s,de=te*l+a,Se=Math.sin(de),Te=Math.cos(de);I.x=Q*Se,I.y=-P*n+m,I.z=Q*Te,u.push(I.x,I.y,I.z),v.set(Se,_,Te).normalize(),f.push(v.x,v.y,v.z),d.push(te,1-P),z.push(g++)}S.push(z)}for(let A=0;A<s;A++)for(let z=0;z<r;z++){let P=S[z][A],Q=S[z+1][A],ne=S[z+1][A+1],te=S[z][A+1];(e>0||z!==0)&&(h.push(P,Q,te),w+=3),(t>0||z!==r-1)&&(h.push(Q,ne,te),w+=3)}c.addGroup(p,w,0),p+=w}function E(v){let I=g,w=new Je,_=new X,A=0,z=v===!0?e:t,P=v===!0?1:-1;for(let ne=1;ne<=s;ne++)u.push(0,m*P,0),f.push(0,P,0),d.push(.5,.5),g++;let Q=g;for(let ne=0;ne<=s;ne++){let de=ne/s*l+a,Se=Math.cos(de),Te=Math.sin(de);_.x=z*Te,_.y=m*P,_.z=z*Se,u.push(_.x,_.y,_.z),f.push(0,P,0),w.x=Se*.5+.5,w.y=Te*.5*P+.5,d.push(w.x,w.y),g++}for(let ne=0;ne<s;ne++){let te=I+ne,de=Q+ne;v===!0?h.push(de,de+1,te):h.push(de+1,de,te),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ys=class i extends tn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hr=class i extends mn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let E=new X,v=new X,I=new X;for(let w=0;w<t.length;w+=3)d(t[w+0],E),d(t[w+1],v),d(t[w+2],I),l(E,v,I,y)}function l(y,E,v,I){let w=I+1,_=[];for(let A=0;A<=w;A++){_[A]=[];let z=y.clone().lerp(v,A/w),P=E.clone().lerp(v,A/w),Q=w-A;for(let ne=0;ne<=Q;ne++)ne===0&&A===w?_[A][ne]=z:_[A][ne]=z.clone().lerp(P,ne/Q)}for(let A=0;A<w;A++)for(let z=0;z<2*(w-A)-1;z++){let P=Math.floor(z/2);z%2===0?(f(_[A][P+1]),f(_[A+1][P]),f(_[A][P])):(f(_[A][P+1]),f(_[A+1][P+1]),f(_[A+1][P]))}}function c(y){let E=new X;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(y),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let y=new X;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let v=m(y)/2/Math.PI+.5,I=p(y)/Math.PI+.5;o.push(v,1-I)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let E=o[y+0],v=o[y+2],I=o[y+4],w=Math.max(E,v,I),_=Math.min(E,v,I);w>.9&&_<.1&&(E<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,E){let v=y*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function g(){let y=new X,E=new X,v=new X,I=new X,w=new Je,_=new Je,A=new Je;for(let z=0,P=0;z<r.length;z+=9,P+=6){y.set(r[z+0],r[z+1],r[z+2]),E.set(r[z+3],r[z+4],r[z+5]),v.set(r[z+6],r[z+7],r[z+8]),w.set(o[P+0],o[P+1]),_.set(o[P+2],o[P+3]),A.set(o[P+4],o[P+5]),I.copy(y).add(E).add(v).divideScalar(3);let Q=m(I);S(w,P+0,y,Q),S(_,P+2,E,Q),S(A,P+4,v,Q)}}function S(y,E,v,I){I<0&&y.x===1&&(o[E]=y.x-1),v.x===0&&v.z===0&&(o[E]=I/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Wi=class i extends Hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Je:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,s=[],r=[],o=[],a=new X,l=new $t;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(en(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(en(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ar=class extends si{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Je){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ga=class extends ar{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ph=new X,Lh=new X,ic=new Hc,sc=new Hc,rc=new Hc,Xi=class extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Lh.subVectors(s[0],s[1]).add(s[0]),c=Lh);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ph),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),S=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),ic.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,S,m),sc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,S,m),rc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),sc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),rc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ic.calc(l),sc.calc(l),rc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Zf(i,e){let t=1-i;return t*t*e}function Jf(i,e){return 2*(1-i)*i*e}function $f(i,e){return i*i*e}function Er(i,e,t,n){return Zf(i,e)+Jf(i,t)+$f(i,n)}function Kf(i,e){let t=1-i;return t*t*t*e}function Qf(i,e){let t=1-i;return 3*t*t*i*e}function jf(i,e){return 3*(1-i)*i*i*e}function ed(i,e){return i*i*i*e}function Rr(i,e,t,n,s){return Kf(i,e)+Qf(i,t)+jf(i,n)+ed(i,s)}var Wr=class extends si{constructor(e=new Je,t=new Je,n=new Je,s=new Je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Je){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends si{constructor(e=new X,t=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y),Rr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xr=class extends si{constructor(e=new Je,t=new Je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Je){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Je){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends si{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends si{constructor(e=new Je,t=new Je,n=new Je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Je){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends si{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y),Er(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Je){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Dh(a,l.x,c.x,h.x,u.x),Dh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Je().fromArray(s))}return this}},ya=Object.freeze({__proto__:null,ArcCurve:ga,CatmullRomCurve3:Xi,CubicBezierCurve:Wr,CubicBezierCurve3:_a,EllipseCurve:ar,LineCurve:Xr,LineCurve3:xa,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Yr,SplineCurve:Zr}),va=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Jr=class extends va{constructor(e){super(),this.type="Path",this.currentPoint=new Je,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xr(this.currentPoint.clone(),new Je(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new qr(this.currentPoint.clone(),new Je(e,t),new Je(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Wr(this.currentPoint.clone(),new Je(e,t),new Je(n,s),new Je(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ar(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ts=class extends Jr{constructor(e){super(e),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Jr().fromJSON(s))}return this}};function td(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Iu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=od(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return $r(r,o,t,a,l,c,0),o}function Iu(i,e,t,n,s){let r;if(s===_d(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Nh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Nh(o/n|0,i[o],i[o+1],r);return r&&lr(r,r.next)&&(Qr(r),r=r.next),r}function vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lr(t,t.next)||wn(t.prev,t,t.next)===0)){if(Qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $r(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ud(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?id(i,n,s,r):nd(i)){e.push(l.i,i.i,c.i),Qr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=sd(vs(i),e),$r(i,e,t,n,s,r,2)):o===2&&rd(i,e,t,n,s,r):$r(vs(i),e,t,n,s,r,1);break}}}function nd(i){let e=i.prev,t=i,n=i.next;if(wn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ar(s,a,r,l,o,c,g.x,g.y)&&wn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function id(i,e,t,n){let s=i.prev,r=i,o=i.next;if(wn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),S=Math.max(a,l,c),m=Math.max(h,u,f),p=fc(d,g,e,t,n),y=fc(S,m,e,t,n),E=i.prevZ,v=i.nextZ;for(;E&&E.z>=p&&v&&v.z<=y;){if(E.x>=d&&E.x<=S&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ar(a,h,l,u,c,f,E.x,E.y)&&wn(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=d&&v.x<=S&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ar(a,h,l,u,c,f,v.x,v.y)&&wn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=S&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ar(a,h,l,u,c,f,E.x,E.y)&&wn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=S&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ar(a,h,l,u,c,f,v.x,v.y)&&wn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function sd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!lr(n,s)&&Lu(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),Qr(t),Qr(t.next),t=i=s),t=t.next}while(t!==i);return vs(t)}function rd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pd(o,a)){let l=Du(o,a);o=vs(o,o.next),l=vs(l,l.next),$r(o,e,t,n,s,r,0),$r(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function od(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Iu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(dd(c))}s.sort(ad);for(let r=0;r<s.length;r++)t=ld(s[r],t);return t}function ad(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ld(i,e){let t=cd(i,e);if(!t)return e;let n=Du(t,i);return vs(n,n.next),vs(t,t.next)}function cd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(lr(i,t))return t;do{if(lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&hd(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function hd(i,e){return wn(i.prev,i,e.prev)<0&&wn(e.next,i,i.next)<0}function ud(i,e,t,n){let s=i;do s.z===0&&(s.z=fc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fd(s)}function fd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function fc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function dd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ar(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Pu(i,e,t,n,s,r,o,a)}function pd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!md(i,e)&&(Kr(i,e)&&Kr(e,i)&&gd(i,e)&&(wn(i.prev,i,e.prev)||wn(i,e.prev,e))||lr(i,e)&&wn(i.prev,i,i.next)>0&&wn(e.prev,e,e.next)>0)}function wn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lr(i,e){return i.x===e.x&&i.y===e.y}function Lu(i,e,t,n){let s=Jo(wn(i,e,t)),r=Jo(wn(i,e,n)),o=Jo(wn(t,n,i)),a=Jo(wn(t,n,e));return!!(s!==r&&o!==a||s===0&&Zo(i,t,e)||r===0&&Zo(i,n,e)||o===0&&Zo(t,i,n)||a===0&&Zo(t,e,n))}function Zo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jo(i){return i>0?1:i<0?-1:0}function md(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return wn(i.prev,i,i.next)<0?wn(i,e,i.next)>=0&&wn(i,i.prev,e)>=0:wn(i,e,i.prev)<0||wn(i,i.next,e)<0}function gd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Du(i,e){let t=dc(i.i,i.x,i.y),n=dc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nh(i,e,t,n){let s=dc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _d(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var pc=class{static triangulate(e,t,n=2){return td(e,t,n)}},Ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Uh(e),Fh(n,e);let o=e.length;t.forEach(Uh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Fh(n,t[l]);let a=pc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Uh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var jr=class i extends mn{constructor(e=new ts([new Je(.5,.5),new Je(-.5,.5),new Je(-.5,-.5),new Je(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new kt(s,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:xd,E,v=!1,I,w,_,A;if(p){E=p.getSpacedPoints(h),v=!0,f=!1;let j=p.isCatmullRomCurve3?p.closed:!1;I=p.computeFrenetFrames(h,j),w=new X,_=new X,A=new X}f||(m=0,d=0,g=0,S=0);let z=a.extractPoints(c),P=z.shape,Q=z.holes;!Ai.isClockWise(P)&&(P=P.reverse());for(let j=0,ae=Q.length;j<ae;j++){let Y=Q[j];Ai.isClockWise(Y)&&(Q[j]=Y.reverse())}function te(j){let Y=10000000000000001e-36,pe=j[0];for(let fe=1;fe<=j.length;fe++){let Oe=fe%j.length,Ae=j[Oe],$e=Ae.x-pe.x,lt=Ae.y-pe.y,xt=$e*$e+lt*lt,Z=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(pe.x),Math.abs(pe.y)),Dt=Y*Z*Z;if(xt<=Dt){j.splice(Oe,1),fe--;continue}pe=Ae}}te(P),Q.forEach(te);let de=Q.length,Se=P;for(let j=0;j<de;j++){let ae=Q[j];P=P.concat(ae)}function Te(j,ae,Y){return ae||Bt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ae,Y)}let xe=P.length;function Re(j,ae,Y){let pe,fe,Oe,Ae=j.x-ae.x,$e=j.y-ae.y,lt=Y.x-j.x,xt=Y.y-j.y,Z=Ae*Ae+$e*$e,Dt=Ae*xt-$e*lt;if(Math.abs(Dt)>Number.EPSILON){let At=Math.sqrt(Z),Zt=Math.sqrt(lt*lt+xt*xt),Qe=ae.x-$e/At,Jt=ae.y+Ae/At,Tt=Y.x-xt/Zt,Rt=Y.y+lt/Zt,D=((Tt-Qe)*xt-(Rt-Jt)*lt)/(Ae*xt-$e*lt);pe=Qe+Ae*D-j.x,fe=Jt+$e*D-j.y;let b=pe*pe+fe*fe;if(b<=2)return new Je(pe,fe);Oe=Math.sqrt(b/2)}else{let At=!1;Ae>Number.EPSILON?lt>Number.EPSILON&&(At=!0):Ae<-Number.EPSILON?lt<-Number.EPSILON&&(At=!0):Math.sign($e)===Math.sign(xt)&&(At=!0),At?(pe=-$e,fe=Ae,Oe=Math.sqrt(Z)):(pe=Ae,fe=$e,Oe=Math.sqrt(Z/2))}return new Je(pe/Oe,fe/Oe)}let R=[];for(let j=0,ae=Se.length,Y=ae-1,pe=j+1;j<ae;j++,Y++,pe++)Y===ae&&(Y=0),pe===ae&&(pe=0),R[j]=Re(Se[j],Se[Y],Se[pe]);let k=[],ce,ee=R.concat();for(let j=0,ae=de;j<ae;j++){let Y=Q[j];ce=[];for(let pe=0,fe=Y.length,Oe=fe-1,Ae=pe+1;pe<fe;pe++,Oe++,Ae++)Oe===fe&&(Oe=0),Ae===fe&&(Ae=0),ce[pe]=Re(Y[pe],Y[Oe],Y[Ae]);k.push(ce),ee=ee.concat(ce)}let we;if(m===0)we=Ai.triangulateShape(Se,Q);else{let j=[],ae=[];for(let Y=0;Y<m;Y++){let pe=Y/m,fe=d*Math.cos(pe*Math.PI/2),Oe=g*Math.sin(pe*Math.PI/2)+S;for(let Ae=0,$e=Se.length;Ae<$e;Ae++){let lt=Te(Se[Ae],R[Ae],Oe);K(lt.x,lt.y,-fe),pe===0&&j.push(lt)}for(let Ae=0,$e=de;Ae<$e;Ae++){let lt=Q[Ae];ce=k[Ae];let xt=[];for(let Z=0,Dt=lt.length;Z<Dt;Z++){let At=Te(lt[Z],ce[Z],Oe);K(At.x,At.y,-fe),pe===0&&xt.push(At)}pe===0&&ae.push(xt)}}we=Ai.triangulateShape(j,ae)}let O=we.length,C=g+S;for(let j=0;j<xe;j++){let ae=f?Te(P[j],ee[j],C):P[j];v?(_.copy(I.normals[0]).multiplyScalar(ae.x),w.copy(I.binormals[0]).multiplyScalar(ae.y),A.copy(E[0]).add(_).add(w),K(A.x,A.y,A.z)):K(ae.x,ae.y,0)}for(let j=1;j<=h;j++)for(let ae=0;ae<xe;ae++){let Y=f?Te(P[ae],ee[ae],C):P[ae];v?(_.copy(I.normals[j]).multiplyScalar(Y.x),w.copy(I.binormals[j]).multiplyScalar(Y.y),A.copy(E[j]).add(_).add(w),K(A.x,A.y,A.z)):K(Y.x,Y.y,u/h*j)}for(let j=m-1;j>=0;j--){let ae=j/m,Y=d*Math.cos(ae*Math.PI/2),pe=g*Math.sin(ae*Math.PI/2)+S;for(let fe=0,Oe=Se.length;fe<Oe;fe++){let Ae=Te(Se[fe],R[fe],pe);K(Ae.x,Ae.y,u+Y)}for(let fe=0,Oe=Q.length;fe<Oe;fe++){let Ae=Q[fe];ce=k[fe];for(let $e=0,lt=Ae.length;$e<lt;$e++){let xt=Te(Ae[$e],ce[$e],pe);v?K(xt.x,xt.y+E[h-1].y,E[h-1].x+Y):K(xt.x,xt.y,u+Y)}}}T(),L();function T(){let j=s.length/3;if(f){let ae=0,Y=xe*ae;for(let pe=0;pe<O;pe++){let fe=we[pe];ie(fe[2]+Y,fe[1]+Y,fe[0]+Y)}ae=h+m*2,Y=xe*ae;for(let pe=0;pe<O;pe++){let fe=we[pe];ie(fe[0]+Y,fe[1]+Y,fe[2]+Y)}}else{for(let ae=0;ae<O;ae++){let Y=we[ae];ie(Y[2],Y[1],Y[0])}for(let ae=0;ae<O;ae++){let Y=we[ae];ie(Y[0]+xe*h,Y[1]+xe*h,Y[2]+xe*h)}}n.addGroup(j,s.length/3-j,0)}function L(){let j=s.length/3,ae=0;F(Se,ae),ae+=Se.length;for(let Y=0,pe=Q.length;Y<pe;Y++){let fe=Q[Y];F(fe,ae),ae+=fe.length}n.addGroup(j,s.length/3-j,1)}function F(j,ae){let Y=j.length;for(;--Y>=0;){let pe=Y,fe=Y-1;fe<0&&(fe=j.length-1);for(let Oe=0,Ae=h+m*2;Oe<Ae;Oe++){let $e=xe*Oe,lt=xe*(Oe+1),xt=ae+pe+$e,Z=ae+fe+$e,Dt=ae+fe+lt,At=ae+pe+lt;ye(xt,Z,Dt,At)}}}function K(j,ae,Y){l.push(j),l.push(ae),l.push(Y)}function ie(j,ae,Y){se(j),se(ae),se(Y);let pe=s.length/3,fe=y.generateTopUV(n,s,pe-3,pe-2,pe-1);ve(fe[0]),ve(fe[1]),ve(fe[2])}function ye(j,ae,Y,pe){se(j),se(ae),se(pe),se(ae),se(Y),se(pe);let fe=s.length/3,Oe=y.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);ve(Oe[0]),ve(Oe[1]),ve(Oe[3]),ve(Oe[1]),ve(Oe[2]),ve(Oe[3])}function se(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function ve(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ya[s.type]().fromJSON(s)),new i(n,e.options)}},xd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Je(r,o),new Je(a,l),new Je(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],S=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Je(o,1-l),new Je(c,1-u),new Je(f,1-g),new Je(S,1-p)]:[new Je(a,1-l),new Je(h,1-u),new Je(d,1-g),new Je(m,1-p)]}};function yd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cr=class i extends Hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},eo=class i extends mn{constructor(e=[new Je(0,-.5),new Je(.5,0),new Je(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=en(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new X,f=new Je,d=new X,g=new X,S=new X,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,S.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=S.x,d.y+=S.y,d.z+=S.z,d.normalize(),l.push(d.x,d.y,d.z),S.copy(g)}for(let y=0;y<=t;y++){let E=n+y*h*s,v=Math.sin(E),I=Math.cos(E);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*I,o.push(u.x,u.y,u.z),f.x=y/t,f.y=w/(e.length-1),a.push(f.x,f.y);let _=l[3*w+0]*v,A=l[3*w+1],z=l[3*w+0]*I;c.push(_,A,z)}}for(let y=0;y<t;y++)for(let E=0;E<e.length-1;E++){let v=E+y*e.length,I=v,w=v+e.length,_=v+e.length+1,A=v+1;r.push(I,w,A),r.push(_,A,w)}this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("uv",new kt(a,2)),this.setAttribute("normal",new kt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Nn=class i extends mn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],S=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let E=0;E<c;E++){let v=E*u-r;g.push(v,-y,0),S.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let E=y+c*p,v=y+c*(p+1),I=y+1+c*(p+1),w=y+1+c*p;d.push(E,v,w),d.push(v,I,w)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(S,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},to=class i extends mn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new X,g=new Je;for(let S=0;S<=s;S++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let S=0;S<s;S++){let m=S*(n+1);for(let p=0;p<n;p++){let y=p+m,E=y,v=y+n+1,I=y+n+2,w=y+1;a.push(E,v,w),a.push(v,I,w)}}this.setIndex(a),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},no=class i extends mn{constructor(e=new ts([new Je(0,.5),new Je(-.5,-.5),new Je(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(r,3)),this.setAttribute("uv",new kt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;Ai.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];Ai.isClockWise(y)===!0&&(g[m]=y.reverse())}let S=Ai.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=S.length;m<p;m++){let y=S[m],E=y[0]+u,v=y[1]+u,I=y[2]+u;n.push(E,v,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return vd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function vd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Sn=class i extends mn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new X,f=new X,d=[],g=[],S=[],m=[];for(let p=0;p<=n;p++){let y=[],E=p/n,v=o+E*a,I=e*Math.cos(v),w=Math.sqrt(e*e-I*I),_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let z=A/t,P=s+z*r;u.x=-w*Math.cos(P),u.y=I,u.z=w*Math.sin(P),g.push(u.x,u.y,u.z),f.copy(u).normalize(),S.push(f.x,f.y,f.z),m.push(z+_,1-E),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let E=h[p][y+1],v=h[p][y],I=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(E,v,w),(p!==n-1||l<Math.PI)&&d.push(v,I,w)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(S,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ms=class i extends mn{constructor(e=new Yr(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,l=new X,c=new Je,h=new X,u=[],f=[],d=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function S(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),y(),p()}function m(E){h=e.getPointAt(E/t,h);let v=o.normals[E],I=o.binormals[E];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,A=Math.sin(_),z=-Math.cos(_);l.x=z*v.x+A*I.x,l.y=z*v.y+A*I.y,l.z=z*v.z+A*I.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=t;E++)for(let v=1;v<=s;v++){let I=(s+1)*(E-1)+(v-1),w=(s+1)*E+(v-1),_=(s+1)*E+v,A=(s+1)*(E-1)+v;g.push(I,w,A),g.push(w,_,A)}}function y(){for(let E=0;E<=t;E++)for(let v=0;v<=s;v++)c.x=E/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ya[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Oh(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Oh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function Oh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Md(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rn.workingColorSpace}var Nu={clone:Es,merge:Xn},Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Md(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ma=class extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hn=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sa=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ba=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cc:r=e,a=2*t-n;break;case hc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cc:o=e,l=2*n-t;break;case hc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),S=g*g,m=S*g,p=-f*m+2*f*S-f*g,y=(1+f)*m+(-1.5-2*f)*S+(-.5+f)*g+1,E=(-1-d)*m+(1.5+d)*S+.5*g,v=d*m-d*S;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+y*o[c+I]+E*o[l+I]+v*o[u+I];return r}},wa=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Aa=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ea=class extends ns{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),S=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*S+o[l+m]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let S=o[c+g],m=o[l+g],p=d*f+g*2,y=u[p],E=u[p+1],v=e*f+g*2,I=h[v],w=h[v+1],_=wd(n,t,y,I,s);r[g]=Uu(_,S,E,w,m)}return r}};function Uu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Td(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wd(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Uu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Td(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xs(t,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xs(e.times,Array),values:Xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),$o(e.settings)&&(n.settings={inTangents:Xs(e.settings.inTangents,Array),outTangents:Xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ea(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cr:t=this.InterpolantFactoryMethodDiscrete;break;case ha:t=this.InterpolantFactoryMethodLinear;break;case ea:t=this.InterpolantFactoryMethodSmooth;break;case ac:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return ea;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;$o(this.settings)&&(Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;$o(this.settings)&&(zh(this.settings.inTangents,e),zh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Bt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Af(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let S=t[u+g];if(S!==t[f+g]||S!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,$o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=ha;var is=class extends ri{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Cr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Ra.prototype.ValueTypeName="color";var Ca=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="number";var Ia=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},io=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends ri{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Cr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="vector";var La=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new La,Da=class{constructor(e){this.manager=e!==void 0?e:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends Dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hr=class extends so{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},oc=new $t,Gh=new X,kh=new X,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new xn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gh),kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(oc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ko=new X,Qo=new Vn,bi=new X,ro=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ko,Qo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ko,Qo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$i=new X,Vh=new Je,Hh=new Je,Yn=class extends ro{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,Hh),t.subVectors(Hh,Vh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var oo=class extends ro{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends Na{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends so{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qs=-90,Ys=1,ur=class extends Dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yn(qs,Ys,e,t);s.layers=this.layers,this.add(s);let r=new Yn(qs,Ys,e,t);r.layers=this.layers,this.add(r);let o=new Yn(qs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new Yn(qs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new Yn(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new Yn(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ua=class extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xc="\\[\\]\\.:\\/",Ad=new RegExp("["+Xc+"]","g"),qc="[^"+Xc+"]",Ed="[^"+Xc.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",qc),Cd=/(WCOD+)?/.source.replace("WCOD",Ed),Id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),Pd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),Ld=new RegExp("^"+Rd+Cd+Id+Pd+"$"),Dd=["material","materials","bones","map"],jo=["__proto__","constructor","prototype"],gc=class{constructor(e,t,n){let s=n||Mn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ad,"")}static parseTrackName(e){let t=Ld.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(jo.includes(n)||jo.includes(t.objectIndex)||jo.includes(s)||jo.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mn.Composite=gc;Mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mn.prototype.GetterByBindingType=[Mn.prototype._getValue_direct,Mn.prototype._getValue_array,Mn.prototype._getValue_arrayElement,Mn.prototype._getValue_toArray];Mn.prototype.SetterByBindingTypeAndVersioning=[[Mn.prototype._setValue_direct,Mn.prototype._setValue_direct_setNeedsUpdate,Mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_array,Mn.prototype._setValue_array_setNeedsUpdate,Mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_arrayElement,Mn.prototype._setValue_arrayElement_setNeedsUpdate,Mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_fromArray,Mn.prototype._setValue_fromArray_setNeedsUpdate,Mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var _c=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Yc(i,e,t,n){let s=Nd(n);switch(t){case Fc:return i*e;case Ga:return i*e/s.components*s.byteLength;case ka:return i*e/s.components*s.byteLength;case ls:return i*e*2/s.components*s.byteLength;case Va:return i*e*2/s.components*s.byteLength;case Oc:return i*e*3/s.components*s.byteLength;case xi:return i*e*4/s.components*s.byteLength;case Ha:return i*e*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:case Ya:return Math.max(i,16)*Math.max(e,8)/4;case Wa:case qa:return Math.max(i,8)*Math.max(e,8)/2;case Za:case Ja:case Ka:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case go:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _l:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _o:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nd(i){switch(i){case jn:case Lc:return{byteLength:1,components:1};case dr:case Dc:case _i:return{byteLength:2,components:1};case Ba:case za:return{byteLength:2,components:4};case gi:case Oa:case $n:return{byteLength:4,components:1};case Nc:case Uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gd(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let S=f[d],m=f[g];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,S=f.length;g<S;g++){let m=f[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var kd=`#ifdef USE_ALPHAHASH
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
}`,jt={alphahash_fragment:kd,alphahash_pars_fragment:Vd,alphamap_fragment:Hd,alphamap_pars_fragment:Wd,alphatest_fragment:Xd,alphatest_pars_fragment:qd,aomap_fragment:Yd,aomap_pars_fragment:Zd,batching_pars_vertex:Jd,batching_vertex:$d,begin_vertex:Kd,beginnormal_vertex:Qd,bsdfs:jd,iridescence_fragment:ep,bumpmap_pars_fragment:tp,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:sp,clipping_planes_vertex:rp,color_fragment:op,color_pars_fragment:ap,color_pars_vertex:lp,color_vertex:cp,common:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:fp,displacementmap_vertex:dp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:_p,envmap_fragment:xp,envmap_common_pars_fragment:yp,envmap_pars_fragment:vp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Lp,envmap_vertex:Sp,fog_vertex:bp,fog_pars_vertex:Tp,fog_fragment:wp,fog_pars_fragment:Ap,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Rp,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Pp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Np,lights_phong_fragment:Up,lights_phong_pars_fragment:Fp,lights_physical_fragment:Op,lights_physical_pars_fragment:Bp,lights_fragment_begin:zp,lights_fragment_maps:Gp,lights_fragment_end:kp,lightprobes_pars_fragment:Vp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:qp,map_fragment:Yp,map_pars_fragment:Zp,map_particle_fragment:Jp,map_particle_pars_fragment:$p,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:jp,morphcolor_vertex:em,morphnormal_vertex:tm,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:om,normal_pars_vertex:am,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:fm,iridescence_pars_fragment:dm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:_m,dithering_fragment:xm,dithering_pars_fragment:ym,roughnessmap_fragment:vm,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:bm,shadowmap_vertex:Tm,shadowmask_pars_fragment:wm,skinbase_vertex:Am,skinning_pars_vertex:Em,skinning_vertex:Rm,skinnormal_vertex:Cm,specularmap_fragment:Im,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Nm,transmission_pars_fragment:Um,uv_pars_fragment:Fm,uv_pars_vertex:Om,uv_vertex:Bm,worldpos_vertex:zm,background_vert:Gm,background_frag:km,backgroundCube_vert:Vm,backgroundCube_frag:Hm,cube_vert:Wm,cube_frag:Xm,depth_vert:qm,depth_frag:Ym,distance_vert:Zm,distance_frag:Jm,equirect_vert:$m,equirect_frag:Km,linedashed_vert:Qm,linedashed_frag:jm,meshbasic_vert:e0,meshbasic_frag:t0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:o0,meshnormal_frag:a0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:h0,meshphysical_frag:u0,meshtoon_vert:f0,meshtoon_frag:d0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:_0,sprite_vert:x0,sprite_frag:y0},vo=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:bs});r.uniforms.tEquirect.value=t;let o=new It(s,r),a=t.minFilter;return t.minFilter===ws&&(t.minFilter=Zn),new ur(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},wl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ur(1,10,null),this._boxMesh=new It(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===qi||e.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Al(i,e,t){return new vo(i,{minFilter:ws,generateMipmaps:e,type:_i,colorSpace:Ir,depthBuffer:t})}function mr(i,e,t){return new ci({name:i,uniforms:e,vertexShader:jt.cube_vert,fragmentShader:t,side:Rn,blending:bs,depthTest:!1,depthWrite:!1})}function Ou(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var v0=256,zu=256,M0=512,$c=class{constructor(e){this._cubeMapGenerator=new wl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ml(6/r),16),v0),a=Math.min(2*o,zu),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Al(o,!1,!1),n.texture.minFilter=Zn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=S0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===qi||e.mapping===as?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ml(s),zu),M0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Al(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function S0(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var gt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Ni={basic:{uniforms:Xn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Xn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Xn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Xn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Xn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Xn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Xn([gt.points,gt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Xn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Xn([gt.common,gt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Xn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Xn([gt.sprite,gt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Xn([gt.common,gt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Xn([gt.lights,gt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Ni.physical={uniforms:Xn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var bl={r:0,b:0,g:0},b0=new $t,of=new Xt;of.set(-1,0,0,0,1,0,0,0,1);function T0(i,e,t,n,s,r){let o=new Ut(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function S(I){let w=I.isScene===!0?I.background:null;if(w&&w.isTexture){let _=w.mapping;(_===qi||_===as||_===co||_===ho)&&I.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(I):w=e.get(w)}return w}function m(I){let w=I.background,_=d.get(I);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(I,_));let A=I.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==A){let z=w.image;if(!(z&&(w.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;g===null&&(g=new $c(i)),_.renderTarget=g.fromTexture(w,A,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function p(I){let w=!1,_=S(I);_===null?E(o,a):_&&_.isColor&&(E(_,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(I,w){let _=S(w);_&&_.isCubeTexture?(c===void 0&&(c=new It(new cn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Es(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,z,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(of),c.material.toneMapped=rn.getTransfer(_.colorSpace)!==dn,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new It(new Nn(2,2),new ci({name:"BackgroundMaterial",uniforms:Es(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=rn.getTransfer(_.colorSpace)!==dn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function E(I,w){I.getRGB(bl,Wc(i)),t.buffers.color.setClear(bl.r,bl.g,bl.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(I,w=1){o.set(I),a=w,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,E(o,a)},render:p,addToRenderList:y,dispose:v}}function w0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(Q,ne,te,de,Se){let Te=!1,xe=u(Q,de,te,ne);r!==xe&&(r=xe,c(r.object)),Te=d(Q,de,te,Se),Te&&g(Q,de,te,Se),Se!==null&&e.update(Se,i.ELEMENT_ARRAY_BUFFER),(Te||o)&&(o=!1,v(Q,ne,te,de),Se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Se).buffer))}function l(){return i.createVertexArray()}function c(Q){return i.bindVertexArray(Q)}function h(Q){return i.deleteVertexArray(Q)}function u(Q,ne,te,de){let Se=de.wireframe===!0,Te=n[ne.id];Te===void 0&&(Te={},n[ne.id]=Te);let xe=Q.isInstancedMesh===!0?Q.id:0,Re=Te[xe];Re===void 0&&(Re={},Te[xe]=Re);let R=Re[te.id];R===void 0&&(R={},Re[te.id]=R);let k=R[Se];return k===void 0&&(k=f(l()),R[Se]=k),k}function f(Q){let ne=[],te=[],de=[];for(let Se=0;Se<t;Se++)ne[Se]=0,te[Se]=0,de[Se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ne,enabledAttributes:te,attributeDivisors:de,object:Q,attributes:{},index:null}}function d(Q,ne,te,de){let Se=r.attributes,Te=ne.attributes,xe=0,Re=te.getAttributes();for(let R in Re)if(Re[R].location>=0){let ce=Se[R],ee=Te[R];if(ee===void 0&&(R==="instanceMatrix"&&Q.instanceMatrix&&(ee=Q.instanceMatrix),R==="instanceColor"&&Q.instanceColor&&(ee=Q.instanceColor)),ce===void 0||ce.attribute!==ee||ee&&ce.data!==ee.data)return!0;xe++}return r.attributesNum!==xe||r.index!==de}function g(Q,ne,te,de){let Se={},Te=ne.attributes,xe=0,Re=te.getAttributes();for(let R in Re)if(Re[R].location>=0){let ce=Te[R];ce===void 0&&(R==="instanceMatrix"&&Q.instanceMatrix&&(ce=Q.instanceMatrix),R==="instanceColor"&&Q.instanceColor&&(ce=Q.instanceColor));let ee={};ee.attribute=ce,ce&&ce.data&&(ee.data=ce.data),Se[R]=ee,xe++}r.attributes=Se,r.attributesNum=xe,r.index=de}function S(){let Q=r.newAttributes;for(let ne=0,te=Q.length;ne<te;ne++)Q[ne]=0}function m(Q){p(Q,0)}function p(Q,ne){let te=r.newAttributes,de=r.enabledAttributes,Se=r.attributeDivisors;te[Q]=1,de[Q]===0&&(i.enableVertexAttribArray(Q),de[Q]=1),Se[Q]!==ne&&(i.vertexAttribDivisor(Q,ne),Se[Q]=ne)}function y(){let Q=r.newAttributes,ne=r.enabledAttributes;for(let te=0,de=ne.length;te<de;te++)ne[te]!==Q[te]&&(i.disableVertexAttribArray(te),ne[te]=0)}function E(Q,ne,te,de,Se,Te,xe){xe===!0?i.vertexAttribIPointer(Q,ne,te,Se,Te):i.vertexAttribPointer(Q,ne,te,de,Se,Te)}function v(Q,ne,te,de){S();let Se=de.attributes,Te=te.getAttributes(),xe=ne.defaultAttributeValues;for(let Re in Te){let R=Te[Re];if(R.location>=0){let k=Se[Re];if(k===void 0&&(Re==="instanceMatrix"&&Q.instanceMatrix&&(k=Q.instanceMatrix),Re==="instanceColor"&&Q.instanceColor&&(k=Q.instanceColor)),k!==void 0){let ce=k.normalized,ee=k.itemSize,we=e.get(k);if(we===void 0)continue;let O=we.buffer,C=we.type,T=we.bytesPerElement,L=C===i.INT||C===i.UNSIGNED_INT||k.gpuType===Oa;if(k.isInterleavedBufferAttribute){let F=k.data,K=F.isInterleavedBuffer===!0?F.stride:F.itemSize,ie=k.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let ye=0;ye<R.locationSize;ye++)p(R.location+ye,F.meshPerAttribute);Q.isInstancedMesh!==!0&&de._maxInstanceCount===void 0&&(de._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ye=0;ye<R.locationSize;ye++)m(R.location+ye);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ye=0;ye<R.locationSize;ye++)E(R.location+ye,ee/R.locationSize,C,ce,K*T,(ie+ee/R.locationSize*ye)*T,L)}else{if(k.isInstancedBufferAttribute){for(let F=0;F<R.locationSize;F++)p(R.location+F,k.meshPerAttribute);Q.isInstancedMesh!==!0&&de._maxInstanceCount===void 0&&(de._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let F=0;F<R.locationSize;F++)m(R.location+F);i.bindBuffer(i.ARRAY_BUFFER,O);for(let F=0;F<R.locationSize;F++)E(R.location+F,ee/R.locationSize,C,ce,ee*T,ee/R.locationSize*F*T,L)}}else if(xe!==void 0){let ce=xe[Re];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(R.location,ce);break;case 3:i.vertexAttrib3fv(R.location,ce);break;case 4:i.vertexAttrib4fv(R.location,ce);break;default:i.vertexAttrib1fv(R.location,ce)}}}}y()}function I(){z();for(let Q in n){let ne=n[Q];for(let te in ne){let de=ne[te];for(let Se in de){let Te=de[Se];for(let xe in Te)h(Te[xe].object),delete Te[xe];delete de[Se]}}delete n[Q]}}function w(Q){if(n[Q.id]===void 0)return;let ne=n[Q.id];for(let te in ne){let de=ne[te];for(let Se in de){let Te=de[Se];for(let xe in Te)h(Te[xe].object),delete Te[xe];delete de[Se]}}delete n[Q.id]}function _(Q){for(let ne in n){let te=n[ne];for(let de in te){let Se=te[de];if(Se[Q.id]===void 0)continue;let Te=Se[Q.id];for(let xe in Te)h(Te[xe].object),delete Te[xe];delete Se[Q.id]}}}function A(Q){for(let ne in n){let te=n[ne],de=Q.isInstancedMesh===!0?Q.id:0,Se=te[de];if(Se!==void 0){for(let Te in Se){let xe=Se[Te];for(let Re in xe)h(xe[Re].object),delete xe[Re];delete Se[Te]}delete te[de],Object.keys(te).length===0&&delete n[ne]}}}function z(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:P,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:m,disableUnusedAttributes:y}}function A0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function E0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==xi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let A=_===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==jn&&_!==$n&&!A&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:v,maxSamples:I,samples:w}}function R0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ni,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,S=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,E=y*4,v=p.clippingState||null;l.value=v,v=h(g,f,E,d);for(let I=0;I!==E;++I)v[I]=t[I];p.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let S=u!==null?u.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let p=d+S*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,v=d;E!==S;++E,v+=4)o.copy(u[E]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var Gu=256,C0=3,I0=20,af=256,lf=16,P0=3,L0=new X,D0=new Ut,El=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=L0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(D0));let m=new ur(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gu,Ml(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===as?this._setSize(e.image.length===0?Gu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Al(e,!1,!1),n=Math.log2(e)-C0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Al(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=N0(),this._integrationMaterial=U0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-P0)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(af*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=F0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function N0(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function O0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===co||d===ho)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let S=new vo(g.height);return S.fromEquirectangularTexture(i,f),e.set(f,S),f.addEventListener("dispose",c),a(S.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===co||d===ho,S=d===qi||d===as;if(g||S){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new El(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return g&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new El(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===co?f.mapping=qi:d===ho&&(f.mapping=as),f}function l(f){let d=0,g=6;for(let S=0;S<g;S++)f[S]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function B0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wi("WebGLRenderer: "+n+" extension not supported."),s}}}function z0(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function h(g){let S=g.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function u(g){let S=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=S!==null?S.count:m.count-1,E=m.count>=65535?ir:nr,v=new E(Math.ceil(y/3)*6,1),I=v.array;if(S!==null){let _=S.array;p=S.version;for(let A=0,z=0;A<y;A+=3){let P=_[A+0],Q=_[A+1],ne=_[A+2];I[z++]=P,I[z++]=Q,I[z++]=Q,I[z++]=ne,I[z++]=ne,I[z++]=P}}else{p=m.version;for(let _=0,A=0;_<y;_+=3){let z=_+0,P=_+1,Q=_+2;I[A++]=z,I[A++]=P,I[A++]=P,I[A++]=Q,I[A++]=Q,I[A++]=z}}v.version=p;let w=r.get(g);w&&e.remove(w),r.set(g,v)}function f(g){let S=r.get(g);if(S){let m=g.index;m!==null&&S.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function G0(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let S=0;for(let m=0;m<d;m++)S+=f[m];t.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function k0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function V0(i,e,t){let n=new WeakMap,s=new xn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let z=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),S===!0&&(E=3);let v=a.attributes.position.count*E,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*I*4*u),_=new Nr(w,v,I,u);_.type=$n,_.needsUpdate=!0;let A=E*4;for(let P=0;P<u;P++){let Q=m[P],ne=p[P],te=y[P],de=v*I*4*P;for(let Se=0;Se<Q.count;Se++){let Te=Se*A;d===!0&&(s.fromBufferAttribute(Q,Se),w[de+Te+0]=s.x,w[de+Te+1]=s.y,w[de+Te+2]=s.z,w[de+Te+3]=0),g===!0&&(s.fromBufferAttribute(ne,Se),w[de+Te+4]=s.x,w[de+Te+5]=s.y,w[de+Te+6]=s.z,w[de+Te+7]=0),S===!0&&(s.fromBufferAttribute(te,Se),w[de+Te+8]=s.x,w[de+Te+9]=s.y,w[de+Te+10]=s.z,w[de+Te+11]=te.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new Je(v,I)},n.set(a,f),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function H0(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var W0={[Tc]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[lo]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Cc]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function X0(i,e,t,n,s,r){let o=new ii(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new mn;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let u=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new It(h,u),d=new oo(-1,1,1,-1,0,1),g=null,S=null,m=!1,p,y=null,E=[],v=!1,I=performance.now();this.setSize=function(w,_){o.setSize(w,_),a!==null&&a.setSize(w,_),l!==null&&l.setSize(w,_);for(let A=0;A<E.length;A++){let z=E[A];z.setSize&&z.setSize(w,_)}},this.setEffects=function(w){E=w,v=E.length>0&&E[0].isRenderPass===!0;let _=o.width,A=o.height;E.length>0&&a===null&&(a=new ii(_,A,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new ii(_,A,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&E.some(P=>P.needsDepthTexture===!0);z!==(o.depthTexture!==null)&&(z===!0&&c===null&&(c=new Hi(_,A),r===!0&&(c.format=Li,c.type=As)),o.dispose(),o.depthTexture=z?c:null,o.resolveDepthBuffer=z,o.storeMultisampledDepthBuffer=z);for(let P=0;P<E.length;P++){let Q=E[P];Q.setSize&&Q.setSize(_,A),z&&Q.needsDepthTexture===!0&&Q.setDepthTexture&&Q.setDepthTexture(c)}},this.begin=function(w,_){if(m||w.toneMapping===Pi&&E.length===0)return!1;if(y=_,_!==null){let A=_.width,z=_.height;(o.width!==A||o.height!==z)&&this.setSize(A,z)}return v===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=Pi,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=p,m=!0;let _=performance.now(),A=(_-I)/1e3;I=_;let z=o,P=a;for(let Q=0;Q<E.length;Q++){let ne=E[Q];ne.enabled!==!1&&(ne.render(w,P,z,A),ne.needsSwap!==!1&&(z=P,P=P===a?l:a))}if(g!==w.outputColorSpace||S!==w.toneMapping){g=w.outputColorSpace,S=w.toneMapping,u.defines={},rn.getTransfer(g)===dn&&(u.defines.SRGB_TRANSFER="");let Q=W0[S];Q&&(u.defines[Q]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=z.texture,w.setRenderTarget(y),w.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var cf=new Jn,hf=new Hi(1,1),uf=new kr(1),ff=new Nr,df=new pa,pf=new Gr,ku=[],Vu=[],Hu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cl(i,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function q0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2fv(this.addr,e),Fn(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;i.uniform3fv(this.addr,e),Fn(t,e)}}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4fv(this.addr,e),Fn(t,e)}}function $0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;Xu.set(n),i.uniformMatrix2fv(this.addr,!1,Xu),Fn(t,n)}}function K0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;Wu.set(n),i.uniformMatrix3fv(this.addr,!1,Wu),Fn(t,n)}}function Q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;Hu.set(n),i.uniformMatrix4fv(this.addr,!1,Hu),Fn(t,n)}}function j0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2iv(this.addr,e),Fn(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;i.uniform3iv(this.addr,e),Fn(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4iv(this.addr,e),Fn(t,e)}}function ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2uiv(this.addr,e),Fn(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;i.uniform3uiv(this.addr,e),Fn(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4uiv(this.addr,e),Fn(t,e)}}function Il(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Il(hf):r=cf,t.setTexture2D(e||r,s)}function lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||df,s)}function cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Il(uf):r=pf,t.setTextureCube(e||r,s)}function hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ff,s)}function ug(i){switch(i){case 5126:return q0;case 35664:return Y0;case 35665:return Z0;case 35666:return J0;case 35674:return $0;case 35675:return K0;case 35676:return Q0;case 5124:case 35670:return j0;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}function fg(i,e){i.uniform1fv(this.addr,e)}function dg(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function pg(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function mg(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function gg(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _g(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xg(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yg(i,e){i.uniform1iv(this.addr,e)}function vg(i,e){i.uniform2iv(this.addr,e)}function Mg(i,e){i.uniform3iv(this.addr,e)}function Sg(i,e){i.uniform4iv(this.addr,e)}function bg(i,e){i.uniform1uiv(this.addr,e)}function Tg(i,e){i.uniform2uiv(this.addr,e)}function wg(i,e){i.uniform3uiv(this.addr,e)}function Ag(i,e){i.uniform4uiv(this.addr,e)}function Eg(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Il(hf):o=cf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Rg(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||df,r[o])}function Cg(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Il(uf):o=pf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Ig(i,e,t){let n=this.cache,s=e.length,r=Cl(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ff,r[o])}function Pg(i){switch(i){case 5126:return fg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return _g;case 35676:return xg;case 5124:case 35670:return yg;case 35667:case 35671:return vg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return Tg;case 36295:return wg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Ig}}var Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ug(t.type)}},Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pg(t.type)}},jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function qu(i,e){i.seq.push(e),i.map[e.id]=e}function Lg(i,e,t){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),o=Zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qu(t,c===void 0?new Kc(a,i,e):new Qc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new jc(a),qu(t,u)),t=u}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Lg(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Yu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dg=37297,Ng=0;function Ug(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Zu=new Xt;function Fg(i){rn._getMatrix(Zu,rn.workingColorSpace,i);let e=`mat3( ${Zu.elements.map(t=>t.toFixed(4))} )`;switch(rn.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case dn:return[e,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ug(i.getShaderSource(e),a)}else return r}function Og(i,e){let t=Fg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bg={[Tc]:"Linear",[wc]:"Reinhard",[Ac]:"Cineon",[lo]:"ACESFilmic",[Rc]:"AgX",[Cc]:"Neutral",[Ec]:"Custom"};function zg(i,e){let t=Bg[e];return t===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tl=new X;function Gg(){rn.getLuminanceCoefficients(Tl);let i=Tl.x.toFixed(4),e=Tl.y.toFixed(4),t=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function Vg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function yo(i){return i!==""}function $u(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ku(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(i){return i.replace(Wg,Xg)}function Xg(i,e){let t=jt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return eh(t)}var qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(i){return i.replace(qg,Yg)}function Yg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Zg={[ao]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Jg(i){return Zg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $g={[as]:"ENVMAP_MODE_REFRACTION"};function Kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$g[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qg={[bc]:"ENVMAP_BLENDING_MULTIPLY",[uu]:"ENVMAP_BLENDING_MIX",[fu]:"ENVMAP_BLENDING_ADD"};function jg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qg[i.combine]||"ENVMAP_BLENDING_NONE"}function e_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Jg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Kg(t),u=jg(t),f=kg(t),d=Vg(r),g=s.createProgram(),S,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(S=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?jt.tonemapping_pars_fragment:"",t.toneMapping!==Pi?zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Og("linearToOutputTexel",t.outputColorSpace),Gg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),o=eh(o),o=$u(o,t),o=Ku(o,t),a=eh(a),a=$u(a,t),a=Ku(a,t),o=Qu(o),a=Qu(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+S+o,E=p+m+a,v=Yu(s,s.VERTEX_SHADER,y),I=Yu(s,s.FRAGMENT_SHADER,E);s.attachShader(g,v),s.attachShader(g,I),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(P){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(g)||"",ne=s.getShaderInfoLog(v)||"",te=s.getShaderInfoLog(I)||"",de=Q.trim(),Se=ne.trim(),Te=te.trim(),xe=!0,Re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(xe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,I);else{let R=Ju(s,v,"vertex"),k=Ju(s,I,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+de+`
`+R+`
`+k)}else de!==""?Vt("WebGLProgram: Program Info Log:",de):(Se===""||Te==="")&&(Re=!1);Re&&(P.diagnostics={runnable:xe,programLog:de,vertexShader:{log:Se,prefix:S},fragmentShader:{log:Te,prefix:m}})}s.deleteShader(v),s.deleteShader(I),_=new pr(s,g),A=Hg(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(g,Dg)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ng++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=I,this}var t_=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nh(e),t.set(e,n)),n}},nh=class{constructor(e){this.id=t_++,this.code=e,this.usedTimes=0}};function n_(i){return i===ls||i===go||i===_o}function i_(i,e,t,n,s,r){let o=new Ur,a=new th,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,A,z,P,Q,ne){let te=P.fog,de=Q.geometry,Se=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,Te=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,xe=e.get(_.envMap||Se,Te),Re=f[_.type],R=n.precision;_.precision!==null&&(R=n.getMaxPrecision(_.precision),R!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",R,"instead."));let k=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,ce=k!==void 0?k.length:0,ee=0;de.morphAttributes.position!==void 0&&(ee=1),de.morphAttributes.normal!==void 0&&(ee=2),de.morphAttributes.color!==void 0&&(ee=3);let we,O,C,T;if(Re){let ft=Ni[Re];we=ft.vertexShader,O=ft.fragmentShader}else{we=_.vertexShader,O=_.fragmentShader;let ft=a.getVertexShaderStage(_),Nt=a.getFragmentShaderStage(_);a.update(_,ft,Nt),C=ft.id,T=Nt.id}let L=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),K=Q.isInstancedMesh===!0,ie=Q.isBatchedMesh===!0,ye=!!_.map,se=!!_.matcap,ve=!!xe,j=ve&&xe.isPMREMTexture===!0,ae=!!_.aoMap,Y=!!_.lightMap,pe=!!_.bumpMap&&_.wireframe===!1,fe=!!_.normalMap,Oe=!!_.displacementMap,Ae=!!_.emissiveMap,$e=!!_.metalnessMap,lt=!!_.roughnessMap,xt=_.anisotropy>0,Z=_.clearcoat>0,Dt=_.diffuseRoughness>0,At=_.dispersion>0,Zt=_.retroreflectivity>0,Qe=_.iridescence>0,Jt=_.sheen>0,Tt=_.transmission>0,Rt=xt&&!!_.anisotropyMap,D=Z&&!!_.clearcoatMap,b=Z&&!!_.clearcoatNormalMap,Me=Z&&!!_.clearcoatRoughnessMap,qe=Dt&&!!_.diffuseRoughnessMap,De=Qe&&!!_.iridescenceMap,st=Qe&&!!_.iridescenceThicknessMap,rt=Jt&&!!_.sheenColorMap,Be=Jt&&!!_.sheenRoughnessMap,Ie=!!_.specularMap,Ke=!!_.specularColorMap,yt=!!_.specularIntensityMap,H=Tt&&!!_.transmissionMap,Ne=Tt&&!!_.thicknessMap,We=!!_.gradientMap,tt=!!_.alphaMap,ct=_.alphaTest>0,ht=!!_.alphaHash,Ct=!!_.extensions,Xe=Pi;_.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let Ht=j?xe.isCompressedCubeTexture?xe.image[0].mipmaps:xe.mipmaps:null,St={shaderID:Re,shaderType:_.type,shaderName:_.name,vertexShader:we,fragmentShader:O,defines:_.defines,customVertexShaderID:C,customFragmentShaderID:T,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:R,batching:ie,batchingColor:ie&&Q._colorsTexture!==null,instancing:K,instancingColor:K&&Q.instanceColor!==null,instancingMorph:K&&Q.morphTexture!==null,outputColorSpace:L===null?i.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:rn.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ye,matcap:se,envMap:ve,envMapMode:ve&&xe.mapping,envMapPMREM:j,envMapMaxLod:j?Ht.length-1:null,envMapSize:j?Ht[0].width:null,aoMap:ae,lightMap:Y,bumpMap:pe,normalMap:fe,displacementMap:Oe,emissiveMap:Ae,normalMapObjectSpace:fe&&_.normalMapType===mu,normalMapTangentSpace:fe&&_.normalMapType===vl,packedNormalMap:fe&&_.normalMapType===vl&&n_(_.normalMap.format),metalnessMap:$e,roughnessMap:lt,anisotropy:xt,anisotropyMap:Rt,clearcoat:Z,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:Me,diffuseRoughness:Dt,diffuseRoughnessMap:qe,dispersion:At,retroreflection:Zt,iridescence:Qe,iridescenceMap:De,iridescenceThicknessMap:st,sheen:Jt,sheenColorMap:rt,sheenRoughnessMap:Be,specularMap:Ie,specularColorMap:Ke,specularIntensityMap:yt,transmission:Tt,transmissionMap:H,thicknessMap:Ne,gradientMap:We,opaque:_.transparent===!1&&_.blending===os&&_.alphaToCoverage===!1,alphaMap:tt,alphaTest:ct,alphaHash:ht,combine:_.combine,mapUv:ye&&d(_.map.channel),aoMapUv:ae&&d(_.aoMap.channel),lightMapUv:Y&&d(_.lightMap.channel),bumpMapUv:pe&&d(_.bumpMap.channel),normalMapUv:fe&&d(_.normalMap.channel),displacementMapUv:Oe&&d(_.displacementMap.channel),emissiveMapUv:Ae&&d(_.emissiveMap.channel),metalnessMapUv:$e&&d(_.metalnessMap.channel),roughnessMapUv:lt&&d(_.roughnessMap.channel),anisotropyMapUv:Rt&&d(_.anisotropyMap.channel),clearcoatMapUv:D&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:qe&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:De&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Be&&d(_.sheenRoughnessMap.channel),specularMapUv:Ie&&d(_.specularMap.channel),specularColorMapUv:Ke&&d(_.specularColorMap.channel),specularIntensityMapUv:yt&&d(_.specularIntensityMap.channel),transmissionMapUv:H&&d(_.transmissionMap.channel),thicknessMapUv:Ne&&d(_.thicknessMap.channel),alphaMapUv:tt&&d(_.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(fe||xt),vertexNormals:!!de.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!de.attributes.uv&&(ye||tt),fog:!!te,useFog:_.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||de.attributes.normal===void 0&&fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:F,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:de.attributes.position!==void 0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ee,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:ne.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:ye&&_.map.isVideoTexture===!0&&rn.getTransfer(_.map.colorSpace)===dn,decodeVideoTextureEmissive:Ae&&_.emissiveMap.isVideoTexture===!0&&rn.getTransfer(_.emissiveMap.colorSpace)===dn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Lt,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ct&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&_.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function S(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let z in _.defines)A.push(z),A.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(m(A,_),p(A,_)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function p(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let A=f[_.type],z;if(A){let P=Ni[A];z=Nu.clone(P.uniforms)}else z=_.uniforms;return z}function E(_,A){let z=h.get(A);return z!==void 0?++z.usedTimes:(z=new e_(i,A,_,s),c.push(z),h.set(A,z)),z}function v(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function I(_){a.remove(_)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:y,acquireProgram:E,releaseProgram:v,releaseShaderCache:I,programs:c,dispose:w}}function s_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function r_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,S,m,p){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:S,renderOrder:f.renderOrder,z:m,group:p},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=o(f),y.groupOrder=S,y.renderOrder=f.renderOrder,y.z=m,y.group=p),e++,y}function l(f,d,g,S,m,p,y){y.reversedDepth===!0&&(m=-m);let E=a(f,d,g,S,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(f,d,g,S,m,p){let y=a(f,d,g,S,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||r_),n.length>1&&n.sort(d||ef),s.length>1&&s.sort(d||ef)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function o_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new tf,i.set(n,[o])):s>=r.length?(o=new tf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function a_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Ut};break;case"SpotLight":t={position:new X,direction:new X,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":t={color:new Ut,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function l_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var c_=0;function h_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function u_(i){let e=new a_,t=l_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new $t,o=new $t;function a(c){let h=0,u=0,f=0,d=0,g=0,S=0,m=0,p=0,y=0,E=0,v=0,I=0,w=0,_=0,A=0,z=0;c.sort(h_);for(let Q=0,ne=c.length;Q<ne;Q++){let te=c[Q],de=te.color,Se=te.intensity,Te=te.distance,xe=null;if(te.shadow&&te.shadow.map&&(te.shadow.map.texture.format===ls?xe=te.shadow.map.texture:xe=te.shadow.map.depthTexture||te.shadow.map.texture),te.isAmbientLight)h+=de.r*Se,u+=de.g*Se,f+=de.b*Se;else if(te.isSunLight){let Re=e.get(te);if(Re.color.copy(te.color).multiplyScalar(te.intensity),te.castShadow){let R=te.shadow,k=t.get(te);k.shadowIntensity=R.intensity,k.shadowBias=R.bias,k.shadowNormalBias=R.normalBias,k.shadowRadius=R.radius,k.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),n.sunShadow[g]=k,n.sunShadowMap[g]=xe;let ce=R.getViewportCount();for(let ee=0;ee<ce;ee++)n.sunShadowMatrix[S+ee]=R.getMatrix(ee),n.sunShadowCascade[S+ee]=R._cascadeData[ee];S+=ce,g++}n.sun[d]=Re,d++}else if(te.isDirectionalLight){let Re=e.get(te);if(Re.color.copy(te.color).multiplyScalar(te.intensity),te.castShadow){let R=te.shadow,k=t.get(te);k.shadowIntensity=R.intensity,k.shadowBias=R.bias,k.shadowNormalBias=R.normalBias,k.shadowRadius=R.radius,k.shadowMapSize=R.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=xe,n.directionalShadowMatrix[m]=te.shadow.matrix,I++}n.directional[m]=Re,m++}else if(te.isSpotLight){let Re=e.get(te);Re.position.setFromMatrixPosition(te.matrixWorld),Re.color.copy(de).multiplyScalar(Se),Re.distance=Te,Re.coneCos=Math.cos(te.angle),Re.penumbraCos=Math.cos(te.angle*(1-te.penumbra)),Re.decay=te.decay,n.spot[y]=Re;let R=te.shadow;if(te.map&&(n.spotLightMap[A]=te.map,A++,R.updateMatrices(te),te.castShadow&&z++),n.spotLightMatrix[y]=R.matrix,te.castShadow){let k=t.get(te);k.shadowIntensity=R.intensity,k.shadowBias=R.bias,k.shadowNormalBias=R.normalBias,k.shadowRadius=R.radius,k.shadowMapSize=R.mapSize,n.spotShadow[y]=k,n.spotShadowMap[y]=xe,_++}y++}else if(te.isRectAreaLight){let Re=e.get(te);Re.color.copy(de).multiplyScalar(Se),Re.halfWidth.set(te.width*.5,0,0),Re.halfHeight.set(0,te.height*.5,0),n.rectArea[E]=Re,E++}else if(te.isPointLight){let Re=e.get(te);if(Re.color.copy(te.color).multiplyScalar(te.intensity),Re.distance=te.distance,Re.decay=te.decay,te.castShadow){let R=te.shadow,k=t.get(te);k.shadowIntensity=R.intensity,k.shadowBias=R.bias,k.shadowNormalBias=R.normalBias,k.shadowRadius=R.radius,k.shadowMapSize=R.mapSize,k.shadowCameraNear=R.camera.near,k.shadowCameraFar=R.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=xe,n.pointShadowMatrix[p]=te.shadow.matrix,w++}n.point[p]=Re,p++}else if(te.isHemisphereLight){let Re=e.get(te);Re.skyColor.copy(te.color).multiplyScalar(Se),Re.groundColor.copy(te.groundColor).multiplyScalar(Se),n.hemi[v]=Re,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==y||P.rectAreaLength!==E||P.hemiLength!==v||P.numSunShadows!==g||P.numDirectionalShadows!==I||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=E,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-z,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=z,P.sunLength=d,P.directionalLength=m,P.pointLength=p,P.spotLength=y,P.rectAreaLength=E,P.hemiLength=v,P.numSunShadows=g,P.numDirectionalShadows=I,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=A,n.version=c_++)}function l(c,h){let u=0,f=0,d=0,g=0,S=0,m=0,p=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let v=c[y];if(v.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),f++}else if(v.isSpotLight){let I=n.spot[g];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let I=n.rectArea[S];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),I.halfWidth.set(v.width*.5,0,0),I.halfHeight.set(0,v.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),S++}else if(v.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function nf(i){let e=new u_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function f_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nf(i),e.set(s,[a])):r>=o.length?(a=new nf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var d_=`void main() {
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
}`,m_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],g_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],sf=new $t,xo=new X,Jc=new X;function __(i,e,t){let n=new Qi,s=new Je,r=new Je,o=new xn,a=new Sa,l=new ba,c={},h=t.maxTextureSize,u={[rs]:Rn,[Rn]:rs,[Lt]:Lt},f=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:d_,fragmentShader:p_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new mn;g.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new It(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let p=this.type;this.render=function(w,_,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===qh&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let z=i.getRenderTarget(),P=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),ne=i.state;ne.setBlending(bs),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);let te=p!==this.type;te&&_.traverse(function(de){de.material&&(Array.isArray(de.material)?de.material.forEach(Se=>Se.needsUpdate=!0):de.material.needsUpdate=!0)});for(let de=0,Se=w.length;de<Se;de++){let Te=w[de],xe=Te.shadow;if(xe===void 0){Vt("WebGLShadowMap:",Te,"has no shadow.");continue}if(xe.autoUpdate===!1&&xe.needsUpdate===!1)continue;s.copy(xe.mapSize);let Re=xe.getFrameExtents();s.multiply(Re),r.copy(xe.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Re.x),s.x=r.x*Re.x,xe.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Re.y),s.y=r.y*Re.y,xe.mapSize.y=r.y));let R=i.state.buffers.depth.getReversed();if(xe.camera._reversedDepth=R,xe.map===null||te===!0){if(xe.map!==null&&(xe.map.depthTexture!==null&&(xe.map.depthTexture.dispose(),xe.map.depthTexture=null),xe.map.dispose()),this.type===fr){if(Te.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}xe.map=new ii(s.x,s.y,{format:ls,type:_i,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),xe.map.texture.name=Te.name+".shadowMap",xe.map.depthTexture=new Hi(s.x,s.y,$n),xe.map.depthTexture.name=Te.name+".shadowMapDepth",xe.map.depthTexture.format=Ei,xe.map.depthTexture.compareFunction=null,xe.map.depthTexture.minFilter=An,xe.map.depthTexture.magFilter=An}else Te.isPointLight?(xe.map=new vo(s.x),xe.map.depthTexture=new kr(s.x,gi)):(xe.map=new ii(s.x,s.y),xe.map.depthTexture=new Hi(s.x,s.y,gi)),xe.map.depthTexture.name=Te.name+".shadowMap",xe.map.depthTexture.format=Ei,this.type===ao?(xe.map.depthTexture.compareFunction=R?zc:Bc,xe.map.depthTexture.minFilter=Zn,xe.map.depthTexture.magFilter=Zn):(xe.map.depthTexture.compareFunction=null,xe.map.depthTexture.minFilter=An,xe.map.depthTexture.magFilter=An);xe.camera.updateProjectionMatrix()}xe.map.isWebGLCubeRenderTarget!==!0&&(xe.map.width!==s.x||xe.map.height!==s.y)&&xe.map.setSize(s.x,s.y);let k=xe.map.isWebGLCubeRenderTarget?6:xe.getViewportCount();Te.isPointLight!==!0&&xe.updateMatrices(Te,A);let ce=(xe.camera.layers.mask&4294967294)!==0?xe.camera.layers:A.layers;for(let ee=0;ee<k;ee++){let we=xe.getCamera(ee);if(Te.isPointLight){let O=xe.camera,C=xe.matrix,T=Te.distance||O.far;T!==O.far&&(O.far=T,O.updateProjectionMatrix()),xo.setFromMatrixPosition(Te.matrixWorld),O.position.copy(xo),Jc.copy(O.position),Jc.add(m_[ee]),O.up.copy(g_[ee]),O.lookAt(Jc),O.updateMatrixWorld(),C.makeTranslation(-xo.x,-xo.y,-xo.z),sf.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),xe._frustum.setFromProjectionMatrix(sf,O.coordinateSystem,O.reversedDepth)}if(xe.map.isWebGLCubeRenderTarget)i.setRenderTarget(xe.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(xe.map),i.clear());let O=xe.getViewport(ee);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),ne.viewport(o)}n=xe.getFrustum(ee),v(_,A,we,Te,ce,this.type)}xe.isPointLightShadow!==!0&&this.type===fr&&y(xe,A),xe.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(z,P,Q)};function y(w,_){let A=e.update(S);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new ii(s.x,s.y,{format:ls,type:_i}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,A,f,S,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,A,d,S,null)}function E(w,_,A,z){let P=null,Q=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(Q!==void 0)P=Q;else if(P=A.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let ne=P.uuid,te=_.uuid,de=c[ne];de===void 0&&(de={},c[ne]=de);let Se=de[te];Se===void 0&&(Se=P.clone(),de[te]=Se,_.addEventListener("dispose",I)),P=Se}if(P.visible=_.visible,P.wireframe=_.wireframe,z===fr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let ne=i.properties.get(P);ne.light=A}return P}function v(w,_,A,z,P,Q){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&Q===fr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let de=e.update(w),Se=w.material;if(Array.isArray(Se)){let Te=de.groups;for(let xe=0,Re=Te.length;xe<Re;xe++){let R=Te[xe],k=Se[R.materialIndex];if(k&&k.visible){let ce=E(w,k,z,Q);w.onBeforeShadow(i,w,_,A,de,ce,R),i.renderBufferDirect(A,null,de,ce,w,R),w.onAfterShadow(i,w,_,A,de,ce,R)}}}else if(Se.visible){let Te=E(w,Se,z,Q);w.onBeforeShadow(i,w,_,A,de,Te,null),i.renderBufferDirect(A,null,de,Te,w,null),w.onAfterShadow(i,w,_,A,de,Te,null)}}let te=w.children;for(let de=0,Se=te.length;de<Se;de++)v(te[de],_,A,z,P,Q)}function I(w){w.target.removeEventListener("dispose",I);for(let A in c){let z=c[A],P=w.target.uuid;P in z&&(z[P].dispose(),delete z[P])}}}function x_(i,e){function t(){let H=!1,Ne=new xn,We=null,tt=new xn(0,0,0,0);return{setMask:function(ct){We!==ct&&!H&&(i.colorMask(ct,ct,ct,ct),We=ct)},setLocked:function(ct){H=ct},setClear:function(ct,ht,Ct,Xe,Ht){Ht===!0&&(ct*=Xe,ht*=Xe,Ct*=Xe),Ne.set(ct,ht,Ct,Xe),tt.equals(Ne)===!1&&(i.clearColor(ct,ht,Ct,Xe),tt.copy(Ne))},reset:function(){H=!1,We=null,tt.set(-1,0,0,0)}}}function n(){let H=!1,Ne=!1,We=null,tt=null,ct=null;return{setReversed:function(ht){if(Ne!==ht){let Ct=e.get("EXT_clip_control");ht?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),Ne=ht;let Xe=ct;ct=null,this.setClear(Xe)}},getReversed:function(){return Ne},setTest:function(ht){ht?F(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(ht){We!==ht&&!H&&(i.depthMask(ht),We=ht)},setFunc:function(ht){if(Ne&&(ht=wu[ht]),tt!==ht){switch(ht){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case oa:i.depthFunc(i.GEQUAL);break;case aa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=ht}},setLocked:function(ht){H=ht},setClear:function(ht){ct!==ht&&(ct=ht,Ne&&(ht=1-ht),i.clearDepth(ht))},reset:function(){H=!1,We=null,tt=null,ct=null,Ne=!1}}}function s(){let H=!1,Ne=null,We=null,tt=null,ct=null,ht=null,Ct=null,Xe=null,Ht=null;return{setTest:function(St){H||(St?F(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(St){Ne!==St&&!H&&(i.stencilMask(St),Ne=St)},setFunc:function(St,ft,Nt){(We!==St||tt!==ft||ct!==Nt)&&(i.stencilFunc(St,ft,Nt),We=St,tt=ft,ct=Nt)},setOp:function(St,ft,Nt){(ht!==St||Ct!==ft||Xe!==Nt)&&(i.stencilOp(St,ft,Nt),ht=St,Ct=ft,Xe=Nt)},setLocked:function(St){H=St},setClear:function(St){Ht!==St&&(i.clearStencil(St),Ht=St)},reset:function(){H=!1,Ne=null,We=null,tt=null,ct=null,ht=null,Ct=null,Xe=null,Ht=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],S=null,m=!1,p=null,y=null,E=null,v=null,I=null,w=null,_=null,A=new Ut(0,0,0),z=0,P=!1,Q=null,ne=null,te=null,de=null,Se=null,Te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),xe=!1,Re=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(Re=parseFloat(/^WebGL (\d)/.exec(R)[1]),xe=Re>=1):R.indexOf("OpenGL ES")!==-1&&(Re=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),xe=Re>=2);let k=null,ce={},ee=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),O=new xn().fromArray(ee),C=new xn().fromArray(we);function T(H,Ne,We,tt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(H,ht),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<We;Ct++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ne,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(Ne+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let L={};L[i.TEXTURE_2D]=T(i.TEXTURE_2D,i.TEXTURE_2D,1),L[i.TEXTURE_CUBE_MAP]=T(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[i.TEXTURE_2D_ARRAY]=T(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),L[i.TEXTURE_3D]=T(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(Js),fe(!1),Oe(xc),F(i.CULL_FACE),Y(bs);function F(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function K(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function ie(H,Ne){return H===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Ne&&f[i.READ_FRAMEBUFFER]===Ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ne),f[i.DRAW_FRAMEBUFFER]=Ne,f[i.READ_FRAMEBUFFER]=Ne,!0):f[H]===Ne?!1:(i.bindFramebuffer(H,Ne),f[H]=Ne,!0)}function ye(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),f[H]||null}function se(H,Ne){let We=g,tt=!1;if(H){We=d.get(Ne),We===void 0&&(We=[],d.set(Ne,We));let ct=H.textures;if(We.length!==ct.length||We[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Ct=ct.length;ht<Ct;ht++)We[ht]=i.COLOR_ATTACHMENT0+ht;We.length=ct.length,tt=!0}}else We[0]!==i.BACK&&(We[0]=i.BACK,tt=!0);tt&&i.drawBuffers(We)}function ve(H){return S!==H?(i.useProgram(H),S=H,!0):!1}let j={[Ts]:i.FUNC_ADD,[Zh]:i.FUNC_SUBTRACT,[Jh]:i.FUNC_REVERSE_SUBTRACT};j[$h]=i.MIN,j[Kh]=i.MAX;let ae={[Qh]:i.ZERO,[jh]:i.ONE,[eu]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[ou]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[nu]:i.DST_ALPHA,[tu]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[ru]:i.ONE_MINUS_DST_COLOR,[iu]:i.ONE_MINUS_DST_ALPHA,[au]:i.CONSTANT_COLOR,[lu]:i.ONE_MINUS_CONSTANT_COLOR,[cu]:i.CONSTANT_ALPHA,[hu]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(H,Ne,We,tt,ct,ht,Ct,Xe,Ht,St){if(H===bs){m===!0&&(K(i.BLEND),m=!1);return}if(m===!1&&(F(i.BLEND),m=!0),H!==Yh){if(H!==p||St!==P){if((y!==Ts||I!==Ts)&&(i.blendEquation(i.FUNC_ADD),y=Ts,I=Ts),St)switch(H){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Bt("WebGLState: Invalid blending: ",H);break}else switch(H){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",H);break}E=null,v=null,w=null,_=null,A.set(0,0,0),z=0,p=H,P=St}return}ct=ct||Ne,ht=ht||We,Ct=Ct||tt,(Ne!==y||ct!==I)&&(i.blendEquationSeparate(j[Ne],j[ct]),y=Ne,I=ct),(We!==E||tt!==v||ht!==w||Ct!==_)&&(i.blendFuncSeparate(ae[We],ae[tt],ae[ht],ae[Ct]),E=We,v=tt,w=ht,_=Ct),(Xe.equals(A)===!1||Ht!==z)&&(i.blendColor(Xe.r,Xe.g,Xe.b,Ht),A.copy(Xe),z=Ht),p=H,P=!1}function pe(H,Ne){H.side===Lt?K(i.CULL_FACE):F(i.CULL_FACE);let We=H.side===Rn;Ne&&(We=!We),fe(We),H.blending===os&&H.transparent===!1?Y(bs):Y(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let tt=H.stencilWrite;a.setTest(tt),tt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),$e(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(H){Q!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),Q=H)}function Oe(H){H!==Wh?(F(i.CULL_FACE),H!==ne&&(H===xc?i.cullFace(i.BACK):H===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),ne=H}function Ae(H){H!==te&&(xe&&i.lineWidth(H),te=H)}function $e(H,Ne,We){H?(F(i.POLYGON_OFFSET_FILL),(de!==Ne||Se!==We)&&(de=Ne,Se=We,o.getReversed()&&(Ne=-Ne,We=-We),i.polygonOffset(Ne,We))):K(i.POLYGON_OFFSET_FILL)}function lt(H){H?F(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function xt(H){H===void 0&&(H=i.TEXTURE0+Te-1),k!==H&&(i.activeTexture(H),k=H)}function Z(H,Ne,We){We===void 0&&(k===null?We=i.TEXTURE0+Te-1:We=k);let tt=ce[We];tt===void 0&&(tt={type:void 0,texture:void 0},ce[We]=tt),(tt.type!==H||tt.texture!==Ne)&&(k!==We&&(i.activeTexture(We),k=We),i.bindTexture(H,Ne||L[H]),tt.type=H,tt.texture=Ne)}function Dt(){let H=ce[k];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(H){Bt("WebGLState:",H)}}function Zt(){try{i.compressedTexImage3D(...arguments)}catch(H){Bt("WebGLState:",H)}}function Qe(){try{i.texSubImage2D(...arguments)}catch(H){Bt("WebGLState:",H)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(H){Bt("WebGLState:",H)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Bt("WebGLState:",H)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Bt("WebGLState:",H)}}function D(){try{i.texStorage2D(...arguments)}catch(H){Bt("WebGLState:",H)}}function b(){try{i.texStorage3D(...arguments)}catch(H){Bt("WebGLState:",H)}}function Me(){try{i.texImage2D(...arguments)}catch(H){Bt("WebGLState:",H)}}function qe(){try{i.texImage3D(...arguments)}catch(H){Bt("WebGLState:",H)}}function De(H){return u[H]!==void 0?u[H]:i.getParameter(H)}function st(H,Ne){u[H]!==Ne&&(i.pixelStorei(H,Ne),u[H]=Ne)}function rt(H){O.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),O.copy(H))}function Be(H){C.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),C.copy(H))}function Ie(H,Ne){let We=c.get(Ne);We===void 0&&(We=new WeakMap,c.set(Ne,We));let tt=We.get(H);tt===void 0&&(tt=i.getUniformBlockIndex(Ne,H.name),i.uniformBlockBinding(Ne,tt,tt),We.set(H,tt))}function Ke(H,Ne,We){let ct=c.get(Ne).get(H);l[ct]!==We&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,We),l[ct]=We)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,ce={},f={},l={},d=new WeakMap,g=[],S=null,m=!1,p=null,y=null,E=null,v=null,I=null,w=null,_=null,A=new Ut(0,0,0),z=0,P=!1,Q=null,ne=null,te=null,de=null,Se=null,O.set(0,0,i.canvas.width,i.canvas.height),C.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:K,bindFramebuffer:ie,getBoundFramebuffer:ye,drawBuffers:se,useProgram:ve,setBlending:Y,setMaterial:pe,setFlipSided:fe,setCullFace:Oe,setLineWidth:Ae,setPolygonOffset:$e,setScissorTest:lt,activeTexture:xt,bindTexture:Z,unbindTexture:Dt,compressedTexImage2D:At,compressedTexImage3D:Zt,texImage2D:Me,texImage3D:qe,pixelStorei:st,getParameter:De,updateUBOMapping:Ie,uniformBlockBinding:Ke,texStorage2D:D,texStorage3D:b,texSubImage2D:Qe,texSubImage3D:Jt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Rt,scissor:rt,viewport:Be,reset:yt}}function y_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,S=new FinalizationRegistry(D=>g.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,b){return m?new OffscreenCanvas(D,b):Lr("canvas")}function y(D,b,Me){let qe=1,De=Rt(D);if((De.width>Me||De.height>Me)&&(qe=Me/Math.max(De.width,De.height)),qe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let st=Math.floor(qe*De.width),rt=Math.floor(qe*De.height);f===void 0&&(f=p(st,rt));let Be=b?p(st,rt):f;return Be.width=st,Be.height=rt,Be.getContext("2d").drawImage(D,0,0,st,rt),Vt("WebGLRenderer: Texture has been resized from ("+De.width+"x"+De.height+") to ("+st+"x"+rt+")."),Be}else return"data"in D&&Vt("WebGLRenderer: Image in DataTexture is too big ("+De.width+"x"+De.height+")."),D;return D}function E(D){return D.type===$n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function v(D){i.generateMipmap(D)}function I(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,b,Me,qe,De,st=!1){if(D!==null){if(i[D]!==void 0)return i[D];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let rt;qe&&(rt=e.get("EXT_texture_norm16"),rt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Be=b;if(b===i.RED&&(Me===i.FLOAT&&(Be=i.R32F),Me===i.HALF_FLOAT&&(Be=i.R16F),Me===i.UNSIGNED_BYTE&&(Be=i.R8),Me===i.UNSIGNED_SHORT&&rt&&(Be=rt.R16_EXT),Me===i.SHORT&&rt&&(Be=rt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Be=i.R8UI),Me===i.UNSIGNED_SHORT&&(Be=i.R16UI),Me===i.UNSIGNED_INT&&(Be=i.R32UI),Me===i.BYTE&&(Be=i.R8I),Me===i.SHORT&&(Be=i.R16I),Me===i.INT&&(Be=i.R32I)),b===i.RG&&(Me===i.FLOAT&&(Be=i.RG32F),Me===i.HALF_FLOAT&&(Be=i.RG16F),Me===i.UNSIGNED_BYTE&&(Be=i.RG8),Me===i.UNSIGNED_SHORT&&rt&&(Be=rt.RG16_EXT),Me===i.SHORT&&rt&&(Be=rt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Be=i.RG8UI),Me===i.UNSIGNED_SHORT&&(Be=i.RG16UI),Me===i.UNSIGNED_INT&&(Be=i.RG32UI),Me===i.BYTE&&(Be=i.RG8I),Me===i.SHORT&&(Be=i.RG16I),Me===i.INT&&(Be=i.RG32I)),b===i.RGB_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Be=i.RGB8UI),Me===i.UNSIGNED_SHORT&&(Be=i.RGB16UI),Me===i.UNSIGNED_INT&&(Be=i.RGB32UI),Me===i.BYTE&&(Be=i.RGB8I),Me===i.SHORT&&(Be=i.RGB16I),Me===i.INT&&(Be=i.RGB32I)),b===i.RGBA_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Be=i.RGBA8UI),Me===i.UNSIGNED_SHORT&&(Be=i.RGBA16UI),Me===i.UNSIGNED_INT&&(Be=i.RGBA32UI),Me===i.BYTE&&(Be=i.RGBA8I),Me===i.SHORT&&(Be=i.RGBA16I),Me===i.INT&&(Be=i.RGBA32I)),b===i.RGB&&(Me===i.UNSIGNED_SHORT&&rt&&(Be=rt.RGB16_EXT),Me===i.SHORT&&rt&&(Be=rt.RGB16_SNORM_EXT),Me===i.UNSIGNED_INT_5_9_9_9_REV&&(Be=i.RGB9_E5),Me===i.UNSIGNED_INT_10F_11F_11F_REV&&(Be=i.R11F_G11F_B10F)),b===i.RGBA){let Ie=st?Pr:rn.getTransfer(De);Me===i.FLOAT&&(Be=i.RGBA32F),Me===i.HALF_FLOAT&&(Be=i.RGBA16F),Me===i.UNSIGNED_BYTE&&(Be=Ie===dn?i.SRGB8_ALPHA8:i.RGBA8),Me===i.UNSIGNED_SHORT&&rt&&(Be=rt.RGBA16_EXT),Me===i.SHORT&&rt&&(Be=rt.RGBA16_SNORM_EXT),Me===i.UNSIGNED_SHORT_4_4_4_4&&(Be=i.RGBA4),Me===i.UNSIGNED_SHORT_5_5_5_1&&(Be=i.RGB5_A1)}return(Be===i.R16F||Be===i.R32F||Be===i.RG16F||Be===i.RG32F||Be===i.RGBA16F||Be===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Be}function _(D,b){let Me;return D?b===null||b===gi||b===As?Me=i.DEPTH24_STENCIL8:b===$n?Me=i.DEPTH32F_STENCIL8:b===dr&&(Me=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===gi||b===As?Me=i.DEPTH_COMPONENT24:b===$n?Me=i.DEPTH_COMPONENT32F:b===dr&&(Me=i.DEPTH_COMPONENT16),Me}function A(D,b){return E(D)===!0||D.isFramebufferTexture&&D.minFilter!==An&&D.minFilter!==Zn?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function z(D){let b=new WeakRef(D);n.get(D).__ref=b,g.add(b),S.register(D,b,b)}function P(D){let b=n.get(D).__ref;b!==void 0&&(g.delete(b),S.unregister(b))}function Q(D){te(D.target)}function ne(D){de(D.target)}function te(D){D.removeEventListener("dispose",Q),P(D),Te(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function de(D){D.removeEventListener("dispose",ne),P(D),Re(D)}function Se(){for(let D of g){let b=D.deref();b!==void 0&&(b.isRenderTarget===!0?de(b):te(b))}g.clear(),u.clear()}function Te(D){let b=n.get(D);if(b.__webglInit===void 0)return;let Me=D.source,qe=d.get(Me);if(qe){let De=qe[b.__cacheKey];De.usedTimes--,De.usedTimes===0&&xe(D),Object.keys(qe).length===0&&d.delete(Me)}n.remove(D)}function xe(D){let b=n.get(D);i.deleteTexture(b.__webglTexture);let Me=D.source,qe=d.get(Me);delete qe[b.__cacheKey],o.memory.textures--}function Re(D){let b=n.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Me=D.depthTexture;if(Me&&Me.renderTarget===D&&te(Me),D.isWebGLCubeRenderTarget)for(let De=0;De<6;De++){if(Array.isArray(b.__webglFramebuffer[De]))for(let st=0;st<b.__webglFramebuffer[De].length;st++)i.deleteFramebuffer(b.__webglFramebuffer[De][st]);else i.deleteFramebuffer(b.__webglFramebuffer[De]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[De])}else{if(Array.isArray(b.__webglFramebuffer))for(let De=0;De<b.__webglFramebuffer.length;De++)i.deleteFramebuffer(b.__webglFramebuffer[De]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let De=0;De<b.__webglColorRenderbuffer.length;De++)b.__webglColorRenderbuffer[De]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[De]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let qe=D.textures;for(let De=0,st=qe.length;De<st;De++){let rt=n.get(qe[De]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(qe[De])}n.remove(D)}let R=0;function k(){R=0}function ce(){return R}function ee(D){R=D}function we(){let D=R;return D>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,D}function O(D){let b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function C(D,b){let Me=n.get(D);if(D.isVideoTexture&&Jt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Me.__version!==D.version){let qe=D.image;if(qe===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(qe.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(Me,D,b);return}}else D.isExternalTexture&&(Me.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture,i.TEXTURE0+b)}function T(D,b){let Me=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Me.__version!==D.version){Y(Me,D,b);return}else D.isExternalTexture&&(Me.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Me.__webglTexture,i.TEXTURE0+b)}function L(D,b){let Me=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Me.__version!==D.version){Y(Me,D,b);return}t.bindTexture(i.TEXTURE_3D,Me.__webglTexture,i.TEXTURE0+b)}function F(D,b){let Me=n.get(D);if(D.version>0&&Me.__version!==D.version){pe(Me,D,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture,i.TEXTURE0+b)}let K={[Gn]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},ie={[An]:i.NEAREST,[Fa]:i.NEAREST_MIPMAP_NEAREST,[Pc]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[du]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},ye={[_u]:i.NEVER,[Gc]:i.ALWAYS,[xu]:i.LESS,[Bc]:i.LEQUAL,[yu]:i.EQUAL,[zc]:i.GEQUAL,[vu]:i.GREATER,[Mu]:i.NOTEQUAL};function se(D,b){let Me=b.magFilter,qe=b.minFilter;if(b.type===$n&&b.format!==Ei&&b.format!==Li&&e.has("OES_texture_float_linear")===!1&&((Me!==An||qe!==An&&qe!==Fa)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Me=An,qe=qe!==An&&qe!==Zn&&b.mipmaps.length>0?Fa:An),i.texParameteri(D,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,K[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ie[Me]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ie[qe]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===An||b.minFilter!==Pc&&b.minFilter!==ws||b.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let De=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,De.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ve(D,b){let Me=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",Q),z(b));let qe=b.source,De=d.get(qe);De===void 0&&(De={},d.set(qe,De));let st=O(b);if(st!==D.__cacheKey){De[st]===void 0&&(De[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Me=!0),De[st].usedTimes++;let rt=De[D.__cacheKey];rt!==void 0&&(De[D.__cacheKey].usedTimes--,rt.usedTimes===0&&xe(b)),D.__cacheKey=st,D.__webglTexture=De[st].texture}return Me}function j(D,b,Me){return Math.floor(Math.floor(D/Me)/b)}function ae(D,b,Me,qe){let st=D.updateRanges;if(st.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Me,qe,b.data);else{st.sort((yt,H)=>yt.start-H.start);let rt=0;for(let yt=1;yt<st.length;yt++){let H=st[rt],Ne=st[yt],We=H.start+H.count,tt=j(Ne.start,b.width,4),ct=j(H.start,b.width,4);Ne.start<=We+1&&tt===ct&&j(Ne.start+Ne.count-1,b.width,4)===tt?H.count=Math.max(H.count,Ne.start+Ne.count-H.start):(++rt,st[rt]=Ne)}st.length=rt+1;let Be=t.getParameter(i.UNPACK_ROW_LENGTH),Ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Ke=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let yt=0,H=st.length;yt<H;yt++){let Ne=st[yt],We=Math.floor(Ne.start/4),tt=Math.ceil(Ne.count/4),ct=We%b.width,ht=Math.floor(We/b.width),Ct=tt,Xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),t.pixelStorei(i.UNPACK_SKIP_ROWS,ht),t.texSubImage2D(i.TEXTURE_2D,0,ct,ht,Ct,Xe,Me,qe,b.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Be),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ke)}}function Y(D,b,Me){let qe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(qe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(qe=i.TEXTURE_3D);let De=ve(D,b),st=b.source;t.bindTexture(qe,D.__webglTexture,i.TEXTURE0+Me);let rt=n.get(st);if(st.version!==rt.__version||De===!0){if(t.activeTexture(i.TEXTURE0+Me),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Xe=rn.getPrimaries(rn.workingColorSpace),Ht=b.colorSpace===yi?null:rn.getPrimaries(b.colorSpace),St=b.colorSpace===yi||Xe===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Ie=y(b.image,!1,s.maxTextureSize);Ie=Tt(b,Ie);let Ke=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),H=w(b.internalFormat,Ke,yt,b.normalized,b.colorSpace,b.isVideoTexture);se(qe,b);let Ne,We=b.mipmaps,tt=b.isVideoTexture!==!0,ct=rt.__version===void 0||De===!0,ht=st.dataReady,Ct=A(b,Ie);if(b.isDepthTexture)H=_(b.format===Li,b.type),ct&&(tt?t.texStorage2D(i.TEXTURE_2D,1,H,Ie.width,Ie.height):t.texImage2D(i.TEXTURE_2D,0,H,Ie.width,Ie.height,0,Ke,yt,null));else if(b.isDataTexture)if(We.length>0){tt&&ct&&t.texStorage2D(i.TEXTURE_2D,Ct,H,We[0].width,We[0].height);for(let Xe=0,Ht=We.length;Xe<Ht;Xe++)Ne=We[Xe],tt?ht&&t.texSubImage2D(i.TEXTURE_2D,Xe,0,0,Ne.width,Ne.height,Ke,yt,Ne.data):t.texImage2D(i.TEXTURE_2D,Xe,H,Ne.width,Ne.height,0,Ke,yt,Ne.data);b.generateMipmaps=!1}else tt?(ct&&t.texStorage2D(i.TEXTURE_2D,Ct,H,Ie.width,Ie.height),ht&&ae(b,Ie,Ke,yt)):t.texImage2D(i.TEXTURE_2D,0,H,Ie.width,Ie.height,0,Ke,yt,Ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){tt&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,H,We[0].width,We[0].height,Ie.depth);for(let Xe=0,Ht=We.length;Xe<Ht;Xe++)if(Ne=We[Xe],b.format!==xi)if(Ke!==null)if(tt){if(ht)if(b.layerUpdates.size>0){let St=Yc(Ne.width,Ne.height,b.format,b.type);for(let ft of b.layerUpdates){let Nt=Ne.data.subarray(ft*St/Ne.data.BYTES_PER_ELEMENT,(ft+1)*St/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Xe,0,0,ft,Ne.width,Ne.height,1,Ke,Nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Xe,0,0,0,Ne.width,Ne.height,Ie.depth,Ke,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Xe,H,Ne.width,Ne.height,Ie.depth,0,Ne.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?ht&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Xe,0,0,0,Ne.width,Ne.height,Ie.depth,Ke,yt,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Xe,H,Ne.width,Ne.height,Ie.depth,0,Ke,yt,Ne.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{tt&&ct&&t.texStorage2D(i.TEXTURE_2D,Ct,H,We[0].width,We[0].height);for(let Xe=0,Ht=We.length;Xe<Ht;Xe++)Ne=We[Xe],b.format!==xi?Ke!==null?tt?ht&&t.compressedTexSubImage2D(i.TEXTURE_2D,Xe,0,0,Ne.width,Ne.height,Ke,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,Xe,H,Ne.width,Ne.height,0,Ne.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?ht&&t.texSubImage2D(i.TEXTURE_2D,Xe,0,0,Ne.width,Ne.height,Ke,yt,Ne.data):t.texImage2D(i.TEXTURE_2D,Xe,H,Ne.width,Ne.height,0,Ke,yt,Ne.data)}else if(b.isDataArrayTexture)if(tt){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,H,Ie.width,Ie.height,Ie.depth),ht)if(b.layerUpdates.size>0){let Xe=Yc(Ie.width,Ie.height,b.format,b.type);for(let Ht of b.layerUpdates){let St=Ie.data.subarray(Ht*Xe/Ie.data.BYTES_PER_ELEMENT,(Ht+1)*Xe/Ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,Ie.width,Ie.height,1,Ke,yt,St)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ie.width,Ie.height,Ie.depth,Ke,yt,Ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,H,Ie.width,Ie.height,Ie.depth,0,Ke,yt,Ie.data);else if(b.isData3DTexture)tt?(ct&&t.texStorage3D(i.TEXTURE_3D,Ct,H,Ie.width,Ie.height,Ie.depth),ht&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ie.width,Ie.height,Ie.depth,Ke,yt,Ie.data)):t.texImage3D(i.TEXTURE_3D,0,H,Ie.width,Ie.height,Ie.depth,0,Ke,yt,Ie.data);else if(b.isFramebufferTexture){if(ct)if(tt)t.texStorage2D(i.TEXTURE_2D,Ct,H,Ie.width,Ie.height);else{let Xe=Ie.width,Ht=Ie.height;for(let St=0;St<Ct;St++)t.texImage2D(i.TEXTURE_2D,St,H,Xe,Ht,0,Ke,yt,null),Xe>>=1,Ht>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Xe=i.canvas;if(Xe.getAttribute("content")!=="drawable"&&Xe.setAttribute("content","drawable"),Ie.hasAttribute("drawable")||Ie.setAttribute("drawable",""),Ie.parentNode!==Xe){Xe.appendChild(Ie),u.add(b),Xe.onpaint=Nt=>{let N=Nt.changedElements;for(let B of u)N.includes(B.image)&&(B.needsUpdate=!0)},Xe.requestPaint();return}let Ht;try{Ht=Xe.getElementImageDefaultSize(Ie)}catch(Nt){if(Nt.name!=="InvalidStateError")throw Nt;Xe.requestPaint();return}let St=Math.ceil(Ht.width),ft=Math.ceil(Ht.height);if(St===0||ft===0)return;(ct||D.__width!==St||D.__height!==ft)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,St,ft,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=St,D.__height=ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ie,{width:St,height:ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(We.length>0){if(tt&&ct){let Xe=Rt(We[0]);t.texStorage2D(i.TEXTURE_2D,Ct,H,Xe.width,Xe.height)}for(let Xe=0,Ht=We.length;Xe<Ht;Xe++)Ne=We[Xe],tt?ht&&t.texSubImage2D(i.TEXTURE_2D,Xe,0,0,Ke,yt,Ne):t.texImage2D(i.TEXTURE_2D,Xe,H,Ke,yt,Ne);b.generateMipmaps=!1}else if(tt){if(ct){let Xe=Rt(Ie);t.texStorage2D(i.TEXTURE_2D,Ct,H,Xe.width,Xe.height)}ht&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ke,yt,Ie)}else t.texImage2D(i.TEXTURE_2D,0,H,Ke,yt,Ie);E(b)&&b.mipmapsAutoUpdate===!0&&v(qe),rt.__version=st.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function pe(D,b,Me){if(b.image.length!==6)return;let qe=ve(D,b),De=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Me);let st=n.get(De);if(De.version!==st.__version||qe===!0){t.activeTexture(i.TEXTURE0+Me);let rt=rn.getPrimaries(rn.workingColorSpace),Be=b.colorSpace===yi?null:rn.getPrimaries(b.colorSpace),Ie=b.colorSpace===yi||rt===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Ke=b.isCompressedTexture||b.image[0].isCompressedTexture,yt=b.image[0]&&b.image[0].isDataTexture,H=[];for(let ft=0;ft<6;ft++)!Ke&&!yt?H[ft]=y(b.image[ft],!0,s.maxCubemapSize):H[ft]=yt?b.image[ft].image:b.image[ft],H[ft]=Tt(b,H[ft]);let Ne=H[0],We=r.convert(b.format,b.colorSpace),tt=r.convert(b.type),ct=w(b.internalFormat,We,tt,b.normalized,b.colorSpace),ht=b.isVideoTexture!==!0,Ct=st.__version===void 0||qe===!0,Xe=De.dataReady,Ht=A(b,Ne);se(i.TEXTURE_CUBE_MAP,b);let St;if(b.isDepthTexture){if(ct=_(b.format===Li,b.type),Ct)if(ht)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,Ne.width,Ne.height);else for(let ft=0;ft<6;ft++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ct,Ne.width,Ne.height,0,We,tt,null)}else if(Ke){ht&&Ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ct,Ne.width,Ne.height);for(let ft=0;ft<6;ft++){St=H[ft].mipmaps;for(let Nt=0;Nt<St.length;Nt++){let N=St[Nt];b.format!==xi?We!==null?ht?Xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Nt,0,0,N.width,N.height,We,N.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Nt,ct,N.width,N.height,0,N.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Nt,0,0,N.width,N.height,We,tt,N.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Nt,ct,N.width,N.height,0,We,tt,N.data)}}}else{if(St=b.mipmaps,ht&&Ct){St.length>0&&Ht++;let ft=Rt(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ct,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(yt){ht?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,H[ft].width,H[ft].height,We,tt,H[ft].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ct,H[ft].width,H[ft].height,0,We,tt,H[ft].data);for(let Nt=0;Nt<St.length;Nt++){let B=St[Nt].image[ft].image;ht?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Nt+1,0,0,B.width,B.height,We,tt,B.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Nt+1,ct,B.width,B.height,0,We,tt,B.data)}}else{ht?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,We,tt,H[ft]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ct,We,tt,H[ft]);for(let Nt=0;Nt<St.length;Nt++){let N=St[Nt];ht?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Nt+1,0,0,We,tt,N.image[ft]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Nt+1,ct,We,tt,N.image[ft])}}}E(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),st.__version=De.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function fe(D,b,Me,qe,De,st){let rt=r.convert(Me.format,Me.colorSpace),Be=r.convert(Me.type),Ie=w(Me.internalFormat,rt,Be,Me.normalized,Me.colorSpace),Ke=n.get(b),yt=n.get(Me);if(yt.__renderTarget=b,!Ke.__hasExternalTextures){let H=Math.max(1,b.width>>st),Ne=Math.max(1,b.height>>st);De===i.TEXTURE_3D||De===i.TEXTURE_2D_ARRAY?t.texImage3D(De,st,Ie,H,Ne,b.depth,0,rt,Be,null):t.texImage2D(De,st,Ie,H,Ne,0,rt,Be,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Qe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qe,De,yt.__webglTexture,0,Zt(b)):(De===i.TEXTURE_2D||De>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&De<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,qe,De,yt.__webglTexture,st),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(D,b,Me){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){let qe=b.depthTexture,De=qe&&qe.isDepthTexture?qe.type:null,st=_(b.stencilBuffer,De),rt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Qe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(b),st,b.width,b.height):Me?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(b),st,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,st,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,D)}else{let qe=b.textures;for(let De=0;De<qe.length;De++){let st=qe[De],rt=r.convert(st.format,st.colorSpace),Be=r.convert(st.type),Ie=w(st.internalFormat,rt,Be,st.normalized,st.colorSpace);Qe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt(b),Ie,b.width,b.height):Me?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt(b),Ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(D,b,Me){let qe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let De=n.get(b.depthTexture);De.__renderTarget=b;let st=qe?b.depthTexture.image[0]:b.depthTexture.image;(!De.__webglTexture||st.width!==b.width||st.height!==b.height)&&(st.width=b.width,st.height=b.height,b.depthTexture.needsUpdate=!0),qe?F(b.depthTexture,0):C(b.depthTexture,0);let rt=De.__webglTexture,Be=Zt(b),Ie=qe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Me:i.TEXTURE_2D,Ke=b.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ei)Qe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ke,Ie,rt,0,Be):i.framebufferTexture2D(i.FRAMEBUFFER,Ke,Ie,rt,0);else if(b.depthTexture.format===Li)Qe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ke,Ie,rt,0,Be):i.framebufferTexture2D(i.FRAMEBUFFER,Ke,Ie,rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(D){let b=n.get(D),Me=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){let qe=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),qe){let De=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,qe.removeEventListener("dispose",De)};qe.addEventListener("dispose",De),b.__depthDisposeCallback=De}b.__boundDepthTexture=qe}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(Me)for(let qe=0;qe<6;qe++)Ae(b.__webglFramebuffer[qe],D,qe);else D.texture.mipmaps.length>0?Ae(b.__webglFramebuffer[0],D,0):Ae(b.__webglFramebuffer,D,0);else if(Me){b.__webglDepthbuffer=[];for(let qe=0;qe<6;qe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[qe]),b.__webglDepthbuffer[qe]===void 0)b.__webglDepthbuffer[qe]=i.createRenderbuffer(),Oe(b.__webglDepthbuffer[qe],D,!1);else{let De=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer[qe];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,st)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Oe(b.__webglDepthbuffer,D,!1);else{let De=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,st)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(D,b,Me){let qe=n.get(D);b!==void 0&&fe(qe.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Me!==void 0&&$e(D)}function xt(D){let b=D.texture,Me=n.get(D),qe=n.get(b);D.addEventListener("dispose",ne),z(D);let De=D.textures,st=D.isWebGLCubeRenderTarget===!0,rt=De.length>1;if(rt||(qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture()),qe.__version=b.version,o.memory.textures++),st){Me.__webglFramebuffer=[];for(let Be=0;Be<6;Be++)if(b.mipmaps.length>0){Me.__webglFramebuffer[Be]=[];for(let Ie=0;Ie<b.mipmaps.length;Ie++)Me.__webglFramebuffer[Be][Ie]=i.createFramebuffer()}else Me.__webglFramebuffer[Be]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Me.__webglFramebuffer=[];for(let Be=0;Be<b.mipmaps.length;Be++)Me.__webglFramebuffer[Be]=i.createFramebuffer()}else Me.__webglFramebuffer=i.createFramebuffer();if(rt)for(let Be=0,Ie=De.length;Be<Ie;Be++){let Ke=n.get(De[Be]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Qe(D)===!1){Me.__webglMultisampledFramebuffer=i.createFramebuffer(),Me.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer);for(let Be=0;Be<De.length;Be++){let Ie=De[Be];Me.__webglColorRenderbuffer[Be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Me.__webglColorRenderbuffer[Be]);let Ke=r.convert(Ie.format,Ie.colorSpace),yt=r.convert(Ie.type),H=w(Ie.internalFormat,Ke,yt,Ie.normalized,Ie.colorSpace,D.isXRRenderTarget===!0),Ne=Zt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,H,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Be])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Me.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(Me.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){t.bindTexture(i.TEXTURE_CUBE_MAP,qe.__webglTexture),se(i.TEXTURE_CUBE_MAP,b);for(let Be=0;Be<6;Be++)if(b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)fe(Me.__webglFramebuffer[Be][Ie],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ie);else fe(Me.__webglFramebuffer[Be],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0);E(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(rt){for(let Be=0,Ie=De.length;Be<Ie;Be++){let Ke=De[Be],yt=n.get(Ke),H=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(H=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,yt.__webglTexture),se(H,Ke),fe(Me.__webglFramebuffer,D,Ke,i.COLOR_ATTACHMENT0+Be,H,0),E(Ke)&&v(H)}t.unbindTexture()}else{let Be=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Be=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Be,qe.__webglTexture),se(Be,b),b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)fe(Me.__webglFramebuffer[Ie],D,b,i.COLOR_ATTACHMENT0,Be,Ie);else fe(Me.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,Be,0);E(b)?v(Be):b.mipmaps.length>0&&i.texParameteri(Be,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&$e(D)}function Z(D){let b=D.textures;for(let Me=0,qe=b.length;Me<qe;Me++){let De=b[Me];if(E(De)&&De.mipmapsAutoUpdate===!0){let st=I(D),rt=n.get(De).__webglTexture;t.bindTexture(st,rt),v(st),t.unbindTexture()}}}let Dt=[];function At(D){if(D.samples>0){if(Qe(D)===!1){let b=D.textures,Me=D.width,qe=D.height,De=i.COLOR_BUFFER_BIT,st=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(D),Be=b.length>1;if(Be)for(let Ke=0;Ke<b.length;Ke++)t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let Ke=0;Ke<b.length;Ke++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(De|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(De|=i.STENCIL_BUFFER_BIT)),Be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Ke]);let yt=n.get(b[Ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,Me,qe,0,0,Me,qe,De,i.NEAREST),l===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+Ke),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Dt.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Be)for(let Ke=0;Ke<b.length;Ke++){t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Ke]);let yt=n.get(b[Ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.TEXTURE_2D,yt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Zt(D){return Math.min(s.maxSamples,D.samples)}function Qe(D){let b=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Jt(D){let b=o.render.frame;h.get(D)!==b&&(h.set(D,b),D.update())}function Tt(D,b){let Me=D.colorSpace,qe=D.format,De=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Me!==Ir&&Me!==yi&&(rn.getTransfer(Me)===dn?(qe!==xi||De!==jn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",Me)),b}function Rt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=we,this.resetTextureUnits=k,this.getTextureUnits=ce,this.setTextureUnits=ee,this.setTexture2D=C,this.setTexture2DArray=T,this.setTexture3D=L,this.setTextureCube=F,this.rebindTextures=lt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Qe,this.dispose=Se}function v_(i,e){function t(n,s=yi){let r,o=rn.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lc)return i.BYTE;if(n===Dc)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Oa)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===Fc)return i.ALPHA;if(n===Oc)return i.RGB;if(n===xi)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===Ga)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===Ha)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===dn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===Ya)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===go||n===ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===Ja)return o===dn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ka)return r.COMPRESSED_R11_EAC;if(n===Qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return o===dn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===xl||n===_o||n===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var M_=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ci({vertexShader:M_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends Ri{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,S=typeof XRWebGLBinding<"u",m=new ih,p={},y=t.getContextAttributes(),E=null,v=null,I=[],w=[],_=new Je,A=null,z=null,P=new Yn;P.viewport=new xn;let Q=new Yn;Q.viewport=new xn;let ne=[P,Q],te=new Ua,de=null,Se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let C=I[O];return C===void 0&&(C=new js,I[O]=C),C.getTargetRaySpace()},this.getControllerGrip=function(O){let C=I[O];return C===void 0&&(C=new js,I[O]=C),C.getGripSpace()},this.getHand=function(O){let C=I[O];return C===void 0&&(C=new js,I[O]=C),C.getHandSpace()};function Te(O){let C=w.indexOf(O.inputSource);if(C===-1)return;let T=I[C];T!==void 0&&(T.update(O.inputSource,O.frame,c||o),T.dispatchEvent({type:O.type,data:O.inputSource}))}function xe(){s.removeEventListener("select",Te),s.removeEventListener("selectstart",Te),s.removeEventListener("selectend",Te),s.removeEventListener("squeeze",Te),s.removeEventListener("squeezestart",Te),s.removeEventListener("squeezeend",Te),s.removeEventListener("end",xe),s.removeEventListener("inputsourceschange",Re);for(let O=0;O<I.length;O++){let C=w[O];C!==null&&(w[O]=null,I[O].disconnect(C))}de=null,Se=null,m.reset();for(let O in p)delete p[O];if(e.setRenderTarget(E),d=null,f=null,u=null,s=null,v=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(_.width,_.height,!1),z!==null){let O=z.camera;O.fov=z.fov,O.zoom=z.zoom,O.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Te),s.addEventListener("selectstart",Te),s.addEventListener("selectend",Te),s.addEventListener("squeeze",Te),s.addEventListener("squeezestart",Te),s.addEventListener("squeezeend",Te),s.addEventListener("end",xe),s.addEventListener("inputsourceschange",Re),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let T=null,L=null,F=null;y.depth&&(F=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,T=y.stencil?Li:Ei,L=y.stencil?As:gi);let K={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(K),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ii(f.textureWidth,f.textureHeight,{format:xi,type:jn,depthTexture:new Hi(f.textureWidth,f.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,T),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let T={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,T),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ii(d.framebufferWidth,d.framebufferHeight,{format:xi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Re(O){for(let C=0;C<O.removed.length;C++){let T=O.removed[C],L=w.indexOf(T);L>=0&&(w[L]=null,I[L].disconnect(T))}for(let C=0;C<O.added.length;C++){let T=O.added[C],L=w.indexOf(T);if(L===-1){for(let K=0;K<I.length;K++)if(K>=w.length){w.push(T),L=K;break}else if(w[K]===null){w[K]=T,L=K;break}if(L===-1)break}let F=I[L];F&&F.connect(T)}}function R(O,C){C===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(C.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let C=O.near,T=O.far;m.texture!==null&&(m.depthNear>0&&(C=m.depthNear),m.depthFar>0&&(T=m.depthFar)),te.near=Q.near=P.near=C,te.far=Q.far=P.far=T,(de!==te.near||Se!==te.far)&&(s.updateRenderState({depthNear:te.near,depthFar:te.far}),de=te.near,Se=te.far),te.layers.mask=O.layers.mask|6,P.layers.mask=te.layers.mask&-5,Q.layers.mask=te.layers.mask&-3;let L=O.parent,F=te.cameras;R(te,L);for(let K=0;K<F.length;K++)R(F[K],L);te.projectionMatrix.copy(P.projectionMatrix),te.projectionMatrixInverse.copy(P.projectionMatrixInverse),z===null&&O.isPerspectiveCamera&&(z={camera:O,fov:O.fov,zoom:O.zoom}),k(O,te,L)};function k(O,C,T){T===null?O.matrix.copy(C.matrixWorld):(O.matrix.copy(T.matrixWorld),O.matrix.invert(),O.matrix.multiply(C.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ua*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(te)},this.getCameraTexture=function(O){return p[O]};let ce=null;function ee(O,C){if(h=C.getViewerPose(c||o),g=C,h!==null){let T=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let L=!1;T.length!==te.cameras.length&&(te.cameras.length=0,L=!0);for(let ye=0;ye<T.length;ye++){let se=T[ye],ve=null;if(d!==null)ve=d.getViewport(se);else{let ae=u.getViewSubImage(f,se);ve=ae.viewport,ye===0&&(e.setRenderTargetTextures(v,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(v))}let j=ne[ye];j===void 0&&(j=new Yn,j.layers.enable(ye),j.viewport=new xn,ne[ye]=j),j.matrix.fromArray(se.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(se.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ve.x,ve.y,ve.width,ve.height),ye===0&&(te.matrix.copy(j.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),L===!0&&te.cameras.push(j)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let ye=u.getDepthInformation(T[0]);ye&&ye.isValid&&ye.texture&&m.init(ye,s.renderState)}if(F&&F.includes("camera-access")&&S){e.state.unbindTexture(),u=n.getBinding();for(let ye=0;ye<T.length;ye++){let se=T[ye].camera;if(se){let ve=p[se];ve||(ve=new Vr,p[se]=ve);let j=u.getCameraImage(se);ve.sourceTexture=j}}}}for(let T=0;T<I.length;T++){let L=w[T],F=I[T];L!==null&&F!==void 0&&F.update(L,C,c||o)}ce&&ce(O,C),C.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:C}),g=null}let we=new rf;we.setAnimationLoop(ee),this.setAnimationLoop=function(O){ce=O},this.dispose=function(){}}},b_=new $t,mf=new Xt;mf.set(-1,0,0,0,1,0,0,0,1);function T_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,E,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),S(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),E=y.envMap,v=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w_(i,e,t,n){let s={},r={};function o(y,E){let v=E.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,E){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let I=E.program;n.updateUBOMapping(y,I);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let E=i.createBuffer(),v=y.__size,I=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,I),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],v=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,_=v.length;w<_;w++){let A=v[w];if(Array.isArray(A))for(let z=0,P=A.length;z<P;z++)h(A[z],w,z,I);else h(A,w,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,v,I){if(f(y,E,v,I)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let A=0;for(let z=0;z<_.length;z++){let P=_[z],Q=S(P,!0);u(P,y.__data,A),A+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,E,v){typeof y=="number"||typeof y=="boolean"?E[v]=y:y.isMatrix3?(E[v]=y.elements[0],E[v+1]=y.elements[1],E[v+2]=y.elements[2],E[v+3]=0,E[v+4]=y.elements[3],E[v+5]=y.elements[4],E[v+6]=y.elements[5],E[v+7]=0,E[v+8]=y.elements[6],E[v+9]=y.elements[7],E[v+10]=y.elements[8],E[v+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-v),v):y.toArray(E,v)}function f(y,E,v,I){let w=y.value,_=E+"_"+v;if(Array.isArray(w)){I[_]===void 0&&(I[_]=[]);let A=I[_],z=!1;for(let P=0;P<w.length;P++)d(w[P],A,P)===!0&&(z=!0);return z}return d(w,I,_)}function d(y,E,v){if(E[v]===void 0)return typeof y=="number"||typeof y=="boolean"?E[v]=y:ArrayBuffer.isView(y)?E[v]=y.slice():E[v]=y.clone(),!0;{let I=E[v];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return E[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function g(y){let E=y.uniforms,v=0,I=16;for(let _=0,A=E.length;_<A;_++){let z=Array.isArray(E[_])?E[_]:[E[_]];for(let P=0,Q=z.length;P<Q;P++){let ne=z[P],te=Array.isArray(ne.value)?ne.value:[ne.value],de=Array.isArray(E[_])||Array.isArray(ne.value),Se=v;for(let xe=0,Re=te.length;xe<Re;xe++){let R=te[xe],k=S(R,de),ce=v%I,ee=ce%k.boundary,we=ce+ee;v+=ee,we!==0&&I-we<k.storage&&(v+=I-we),xe===0&&(Se=v),v+=k.storage}let Te=ne.type==="int"?Int32Array:ne.type==="uint"?Uint32Array:Float32Array;ne.__data=new Te((v-Se)/Float32Array.BYTES_PER_ELEMENT),ne.__offset=Se}}let w=v%I;return w>0&&(v+=I-w),y.__size=v,y.__cache={},this}function S(y,E){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let E=y.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function E_(){return Di===null&&(Di=new zr(A_,16,16,ls,_i),Di.name="DFG_LUT",Di.minFilter=Zn,Di.magFilter=Zn,Di.wrapS=Ti,Di.wrapT=Ti,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Rl=class{constructor(e={}){let{canvas:t=Su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=jn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let S=d,m=new Set([Ha,Va,ka]),p=new Set([jn,gi,dr,As,Ba,za]),y=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,w=null,_=[],A=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,Q=!1,ne=null,te=null,de=null,Se=null;this._outputColorSpace=kn;let Te=0,xe=0,Re=null,R=-1,k=null,ce=new xn,ee=new xn,we=null,O=new Ut(0),C=0,T=t.width,L=t.height,F=1,K=null,ie=null,ye=new xn(0,0,T,L),se=new xn(0,0,T,L),ve=!1,j=new Qi,ae=new ma,Y=!1,pe=!1,fe=new $t,Oe=new X,Ae=new xn,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function xt(){return Re===null?F:1}let Z=n;function Dt(M,q){return t.getContext(M,q)}let At,Zt,Qe,Jt,Tt,Rt,D,b,Me,qe,De,st,rt,Be,Ie,Ke,yt,H,Ne,We,tt,ct,ht;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ht,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",ft,!1),Z===null){let q="webgl2";if(Z=Dt(q,M),Z===null)throw Dt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(M){throw t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",ft,!1),Bt("WebGLRenderer: "+M.message),M}function Ct(){At=new B0(Z),At.init(),tt=new v_(Z,At),Zt=new E0(Z,At,e,tt),Qe=new x_(Z,At),Zt.reversedDepthBuffer&&f&&Qe.buffers.depth.setReversed(!0),te=Z.createFramebuffer(),de=Z.createFramebuffer(),Se=Z.createFramebuffer(),Jt=new k0(Z),Tt=new s_,Rt=new y_(Z,At,Qe,Tt,Zt,tt,Jt),D=new O0(P),b=new Gd(Z),ct=new w0(Z,b),Me=new z0(Z,b,Jt,ct),qe=new H0(Z,Me,b,ct,Jt),H=new V0(Z,Zt,Rt),Ie=new R0(Tt),De=new i_(P,D,At,Zt,ct,Ie),st=new T_(P,Tt),rt=new o_,Be=new f_(At),yt=new T0(P,D,Qe,qe,g,l),Ke=new __(P,qe,Zt),ht=new w_(Z,Jt,Zt,Qe),Ne=new A0(Z,At,Jt),We=new G0(Z,At,Jt),Jt.programs=De.programs,P.capabilities=Zt,P.extensions=At,P.properties=Tt,P.renderLists=rt,P.shadowMap=Ke,P.state=Qe,P.info=Jt}S!==jn&&(z=new X0(S,t.width,t.height,a,s,r));let Xe=new sh(P,Z);this.xr=Xe,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let M=At.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=At.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(M){M===void 0||M===F||(F=M,this.setSize(T,L,!1))},this.getSize=function(M){return M.set(T,L)},this.setSize=function(M,q,_e=!0){if(Xe.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}T=M,L=q,t.width=Math.floor(M*F),t.height=Math.floor(q*F),_e===!0&&(t.style.width=M+"px",t.style.height=q+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,M,q)},this.getDrawingBufferSize=function(M){return M.set(T*F,L*F).floor()},this.setDrawingBufferSize=function(M,q,_e){T=M,L=q,F=_e,t.width=Math.floor(M*_e),t.height=Math.floor(q*_e),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,M,q)},this.setEffects=function(M){if(S===jn){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let q=0;q<M.length;q++)if(M[q].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ce)},this.getViewport=function(M){return M.copy(ye)},this.setViewport=function(M,q,_e,he){M.isVector4?ye.set(M.x,M.y,M.z,M.w):ye.set(M,q,_e,he),Qe.viewport(ce.copy(ye).multiplyScalar(xt()).round())},this.getScissor=function(M){return M.copy(se)},this.setScissor=function(M,q,_e,he){M.isVector4?se.set(M.x,M.y,M.z,M.w):se.set(M,q,_e,he),Qe.scissor(ee.copy(se).multiplyScalar(xt()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(M){Qe.setScissorTest(ve=M)},this.setOpaqueSort=function(M){K=M},this.setTransparentSort=function(M){ie=M},this.getClearColor=function(M){return M.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(M=!0,q=!0,_e=!0){let he=0;if(M){let ue=!1;if(Re!==null){let je=Re.texture.format;ue=m.has(je)}if(ue){let je=Re.texture.type,_t=p.has(je),ot=yt.getClearColor(),dt=yt.getClearAlpha(),wt=ot.r,Ft=ot.g,Qt=ot.b;_t?(y[0]=wt,y[1]=Ft,y[2]=Qt,y[3]=dt,Z.clearBufferuiv(Z.COLOR,0,y)):(E[0]=wt,E[1]=Ft,E[2]=Qt,E[3]=dt,Z.clearBufferiv(Z.COLOR,0,E))}else he|=Z.COLOR_BUFFER_BIT}q&&(he|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_e&&(he|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&Z.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),ne=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",ft,!1),z!==null&&z.dispose(),yt.dispose(),rt.dispose(),Be.dispose(),Rt.dispose(),Tt.dispose(),D.dispose(),qe.dispose(),Me.dispose(),ct.dispose(),ht.dispose(),De.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",be),Xe.removeEventListener("sessionend",Ee),le.stop()};function Ht(M){M.preventDefault(),Dr("WebGLRenderer: Context Lost."),Q=!0}function St(){Dr("WebGLRenderer: Context Restored."),Q=!1;let M=Jt.autoReset,q=Ke.enabled,_e=Ke.autoUpdate,he=Ke.needsUpdate,ue=Ke.type;Ct(),Jt.autoReset=M,Ke.enabled=q,Ke.autoUpdate=_e,Ke.needsUpdate=he,Ke.type=ue}function ft(M){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Nt(M){let q=M.target;q.removeEventListener("dispose",Nt),N(q)}function N(M){B(M),Tt.remove(M)}function B(M){let q=Tt.get(M).programs;q!==void 0&&(q.forEach(function(_e){De.releaseProgram(_e)}),(M.isShaderMaterial||M.isNodeMaterial)&&De.releaseShaderCache(M))}this.renderBufferDirect=function(M,q,_e,he,ue,je){q===null&&(q=$e);let _t=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,ot=qt(M,q,_e,he,ue);Qe.setMaterial(he,_t);let dt=_e.index,wt=1;if(he.wireframe===!0){if(dt=Me.getWireframeAttribute(_e),dt===void 0)return;wt=2}let Ft=_e.drawRange,Qt=_e.attributes.position,bt=Ft.start*wt,Yt=(Ft.start+Ft.count)*wt;je!==null&&(bt=Math.max(bt,je.start*wt),Yt=Math.min(Yt,(je.start+je.count)*wt)),dt!==null?(bt=Math.max(bt,0),Yt=Math.min(Yt,dt.count)):Qt!=null&&(bt=Math.max(bt,0),Yt=Math.min(Yt,Qt.count));let vn=Yt-bt;if(vn<0||vn===1/0)return;ct.setup(ue,he,ot,_e,dt);let fn,on=Ne;if(dt!==null&&(fn=b.get(dt),on=We,on.setIndex(fn)),ue.isMesh)he.wireframe===!0?(Qe.setLineWidth(he.wireframeLinewidth*xt()),on.setMode(Z.LINES)):on.setMode(Z.TRIANGLES);else if(ue.isLine){let En=he.linewidth;En===void 0&&(En=1),Qe.setLineWidth(En*xt()),ue.isLineSegments?on.setMode(Z.LINES):ue.isLineLoop?on.setMode(Z.LINE_LOOP):on.setMode(Z.LINE_STRIP)}else ue.isPoints?on.setMode(Z.POINTS):ue.isSprite&&on.setMode(Z.TRIANGLES);if(ue.isBatchedMesh)if(At.get("WEBGL_multi_draw"))on.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let En=ue._multiDrawStarts,Mt=ue._multiDrawCounts,On=ue._multiDrawCount,sn=dt?b.get(dt).bytesPerElement:1,nn=Tt.get(he).currentProgram.getUniforms();for(let Ln=0;Ln<On;Ln++)nn.setValue(Z,"_gl_DrawID",Ln),on.render(En[Ln]/sn,Mt[Ln])}else if(ue.isInstancedMesh)on.renderInstances(bt,vn,ue.count);else if(_e.isInstancedBufferGeometry){let En=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,Mt=Math.min(_e.instanceCount,En);on.renderInstances(bt,vn,Mt)}else on.render(bt,vn)};function J(M,q,_e,he){ne!==null&&M.isNodeMaterial&&ne.setObject(he,M),Y===!0&&Ie.setState(M,_e,!1),M.transparent===!0&&M.side===Lt&&M.forceSinglePass===!1?(M.side=Rn,M.needsUpdate=!0,ze(M,q,he),M.side=rs,M.needsUpdate=!0,ze(M,q,he),M.side=Lt):ze(M,q,he)}this.compile=function(M,q,_e=null){_e===null&&(_e=M),ne!==null&&ne.renderStart(M,q,_e),w=Be.get(_e),w.init(q),A.push(w),_e.traverseVisible(function(ue){ue.isLight&&ue.layers.test(q.layers)&&(w.pushLight(ue),ue.castShadow&&w.pushShadow(ue))}),M!==_e&&M.traverseVisible(function(ue){ue.isLight&&ue.layers.test(q.layers)&&(w.pushLight(ue),ue.castShadow&&w.pushShadow(ue))}),w.setupLights(),ne!==null&&ne.updateLights(w.state.lightsArray),pe=this.localClippingEnabled,Y=Ie.init(this.clippingPlanes,pe),Y===!0&&Ie.setGlobalState(this.clippingPlanes,q),ne!==null&&Ke.render(w.state.shadowsArray,_e,q);let he=new Set;return M.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let je=ue.material;if(je)if(Array.isArray(je))for(let _t=0;_t<je.length;_t++){let ot=je[_t];J(ot,_e,q,ue),he.add(ot)}else J(je,_e,q,ue),he.add(je)}),w=A.pop(),ne!==null&&ne.renderEnd(),he},this.compileAsync=function(M,q,_e=null){let he=this.compile(M,q,_e);return new Promise(ue=>{function je(){if(he.forEach(function(_t){let dt=Tt.get(_t).currentProgram;(dt===void 0||dt.isReady())&&he.delete(_t)}),he.size===0){ue(M);return}setTimeout(je,10)}At.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)})};let V=null;function W(M){V&&V(M)}function be(){le.stop()}function Ee(){le.start()}let le=new rf;le.setAnimationLoop(W),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(M){V=M,Xe.setAnimationLoop(M),M===null?le.stop():le.start()},Xe.addEventListener("sessionstart",be),Xe.addEventListener("sessionend",Ee),this.render=function(M,q){if(q!==void 0&&q.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;ne!==null&&ne.renderStart(M,q);let _e=Xe.enabled===!0&&Xe.isPresenting===!0,he=z!==null&&(Re===null||_e)&&z.begin(P,Re);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(q),q=Xe.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,q,Re),w=Be.get(M,A.length),w.init(q),w.state.textureUnits=Rt.getTextureUnits(),A.push(w),fe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?ae.setFromArrayCamera(q):j.setFromProjectionMatrix(fe,li,q.reversedDepth),pe=this.localClippingEnabled,Y=Ie.init(this.clippingPlanes,pe),I=rt.get(M,_.length),I.init(),_.push(I),this.info.render.frame++,Xe.enabled===!0&&Xe.isPresenting===!0){let _t=P.xr.getDepthSensingMesh();_t!==null&&nt(_t,q,-1/0,P.sortObjects)}nt(M,q,0,P.sortObjects),I.finish(),ne!==null&&ne.updateLights(w.state.lightsArray),P.sortObjects===!0&&I.sort(K,ie),lt=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,lt&&yt.addToRenderList(I,M),this.info.autoReset===!0&&this.info.reset(),Y===!0&&Ie.beginShadows();let ue=w.state.shadowsArray;if(Ke.render(ue,M,q),Y===!0&&Ie.endShadows(),(he&&z.hasRenderPass())===!1){let _t=I.opaque,ot=I.transmissive;if(w.setupLights(),q.isArrayCamera){let dt=q.cameras;if(ot.length>0)for(let wt=0,Ft=dt.length;wt<Ft;wt++){let Qt=dt[wt];Ce(_t,ot,M,Qt)}lt&&yt.render(M);for(let wt=0,Ft=dt.length;wt<Ft;wt++){let Qt=dt[wt];Pe(I,M,Qt,Qt.viewport)}}else ot.length>0&&Ce(_t,ot,M,q),lt&&yt.render(M),Pe(I,M,q)}Re!==null&&xe===0&&(Rt.updateMultisampleRenderTarget(Re),Rt.updateRenderTargetMipmap(Re)),he&&z.end(P),M.isScene===!0&&M.onAfterRender(P,M,q),ct.resetDefaultState(),R=-1,k=null,A.pop(),A.length>0?(w=A[A.length-1],Rt.setTextureUnits(w.state.textureUnits),Y===!0&&Ie.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?I=_[_.length-1]:I=null,ne!==null&&ne.renderEnd()};function nt(M,q,_e,he){if(M.visible===!1)return;if(M.layers.test(q.layers)){if(M.isGroup)_e=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(q);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let _t=q.isArrayCamera?ae:j;if(!M.frustumCulled||M.intersectsFrustum(_t)){he&&Ae.setFromMatrixPosition(M.matrixWorld).applyMatrix4(fe);let ot=qe.update(M),dt=M.material;dt.visible&&I.push(M,ot,dt,_e,Ae.z,null,q)}}else if(M.isMesh||M.isLine||M.isPoints){let _t=q.isArrayCamera?ae:j;if(!M.frustumCulled||M.intersectsFrustum(_t)){let ot=qe.update(M),dt=M.material;if(he&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ae.copy(M.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Ae.copy(ot.boundingSphere.center)),Ae.applyMatrix4(M.matrixWorld).applyMatrix4(fe)),Array.isArray(dt)){let wt=ot.groups;for(let Ft=0,Qt=wt.length;Ft<Qt;Ft++){let bt=wt[Ft],Yt=dt[bt.materialIndex];Yt&&Yt.visible&&I.push(M,ot,Yt,_e,Ae.z,bt,q)}}else dt.visible&&I.push(M,ot,dt,_e,Ae.z,null,q)}}}let je=M.children;for(let _t=0,ot=je.length;_t<ot;_t++)nt(je[_t],q,_e,he)}function Pe(M,q,_e,he){let{opaque:ue,transmissive:je,transparent:_t}=M;w.setupLightsView(_e),Y===!0&&Ie.setGlobalState(P.clippingPlanes,_e),he&&Qe.viewport(ce.copy(he)),ue.length>0&&Ye(ue,q,_e),je.length>0&&Ye(je,q,_e),_t.length>0&&Ye(_t,q,_e),Qe.buffers.depth.setTest(!0),Qe.buffers.depth.setMask(!0),Qe.buffers.color.setMask(!0),Qe.setPolygonOffset(!1)}function Ce(M,q,_e,he){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[he.id]===void 0){let bt=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[he.id]=new ii(1,1,{generateMipmaps:!0,type:bt?_i:jn,minFilter:ws,samples:Math.max(4,Zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rn.workingColorSpace})}let je=w.state.transmissionRenderTarget[he.id],_t=he.viewport||ce;je.setSize(_t.z*P.transmissionResolutionScale,_t.w*P.transmissionResolutionScale);let ot=P.getRenderTarget(),dt=P.getActiveCubeFace(),wt=P.getActiveMipmapLevel();P.setRenderTarget(je),P.getClearColor(O),C=P.getClearAlpha(),C<1&&P.setClearColor(16777215,.5),P.clear(),lt&&yt.render(_e);let Ft=P.toneMapping;P.toneMapping=Pi;let Qt=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),w.setupLightsView(he),Y===!0&&Ie.setGlobalState(P.clippingPlanes,he),Ye(M,_e,he),Rt.updateMultisampleRenderTarget(je),Rt.updateRenderTargetMipmap(je),At.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Yt=0,vn=q.length;Yt<vn;Yt++){let fn=q[Yt],{object:on,geometry:En,material:Mt,group:On}=fn;if(Mt.side===Lt&&on.layers.test(he.layers)){let sn=Mt.side;Mt.side=Rn,Mt.needsUpdate=!0,He(on,_e,he,En,Mt,On),Mt.side=sn,Mt.needsUpdate=!0,bt=!0}}bt===!0&&(Rt.updateMultisampleRenderTarget(je),Rt.updateRenderTargetMipmap(je))}P.setRenderTarget(ot,dt,wt),P.setClearColor(O,C),Qt!==void 0&&(he.viewport=Qt),P.toneMapping=Ft}function Ye(M,q,_e){let he=q.isScene===!0?q.overrideMaterial:null;for(let ue=0,je=M.length;ue<je;ue++){let _t=M[ue],{object:ot,geometry:dt,group:wt}=_t,Ft=_t.material;Ft.allowOverride===!0&&he!==null&&(Ft=he),ot.layers.test(_e.layers)&&He(ot,q,_e,dt,Ft,wt)}}function He(M,q,_e,he,ue,je){ne!==null&&ue.isNodeMaterial&&ne.setObject(M,ue),M.onBeforeRender(P,q,_e,he,ue,je),M.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),ue.onBeforeRender(P,q,_e,he,M,je),ue.transparent===!0&&ue.side===Lt&&ue.forceSinglePass===!1?(ue.side=Rn,ue.needsUpdate=!0,P.renderBufferDirect(_e,q,he,ue,M,je),ue.side=rs,ue.needsUpdate=!0,P.renderBufferDirect(_e,q,he,ue,M,je),ue.side=Lt):P.renderBufferDirect(_e,q,he,ue,M,je),M.onAfterRender(P,q,_e,he,ue,je)}function Ge(M){let q=0;for(let _e of M)_e.texture!==null&&q++;return q}function ze(M,q,_e){q.isScene!==!0&&(q=$e);let he=Tt.get(M),ue=w.state.lights,je=w.state.shadowsArray,_t=ue.state.version,ot=De.getParameters(M,ue.state,je,q,_e,w.state.lightProbeGridArray),dt=De.getProgramCacheKey(ot),wt=he.programs;he.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?q.environment:null,he.fog=q.fog;let Ft=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;he.envMap=D.get(M.envMap||he.environment,Ft),he.envMapRotation=he.environment!==null&&M.envMap===null?q.environmentRotation:M.envMapRotation,wt===void 0&&(M.addEventListener("dispose",Nt),wt=new Map,he.programs=wt,he.programVariants=new Map);let Qt=wt.get(dt);if(Qt!==void 0){if(he.currentProgram===Qt&&he.lightsStateVersion===_t)return pt(M,ot),Qt}else ot.uniforms=De.getUniforms(M),ne!==null&&M.isNodeMaterial&&ne.build(M,_e,ot),M.onBeforeCompile(ot,P),Qt=De.acquireProgram(ot,dt),wt.set(dt,Qt),he.uniforms=ot.uniforms;let bt=he.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(bt.clippingPlanes=Ie.uniform),pt(M,ot),he.needsLights=mt(M),he.lightsStateVersion=_t,he.needsLights&&(bt.ambientLightColor.value=ue.state.ambient,bt.sunLights.value=ue.state.sun,bt.sunLightShadows.value=ue.state.sunShadow,bt.directionalLights.value=ue.state.directional,bt.directionalLightShadows.value=ue.state.directionalShadow,bt.spotLights.value=ue.state.spot,bt.spotLightShadows.value=ue.state.spotShadow,bt.rectAreaLights.value=ue.state.rectArea,bt.ltc_1.value=ue.state.rectAreaLTC1,bt.ltc_2.value=ue.state.rectAreaLTC2,bt.pointLights.value=ue.state.point,bt.pointLightShadows.value=ue.state.pointShadow,bt.hemisphereLights.value=ue.state.hemi,bt.sunShadowMatrix.value=ue.state.sunShadowMatrix,bt.sunShadowCascade.value=ue.state.sunShadowCascade,bt.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,bt.spotLightMatrix.value=ue.state.spotLightMatrix,bt.spotLightMap.value=ue.state.spotLightMap,bt.pointShadowMatrix.value=ue.state.pointShadowMatrix),he.numLightProbeGrids=Ge(w.state.lightProbeGridArray),he.currentProgram=Qt,he.uniformsList=null,Qt}function at(M,q,_e,he,ue){let je=Tt.get(M),_t=je.currentProgram.id+","+he+","+ue,ot=je.programVariants.get(_t);return ot===void 0?(ot=ze(M,q,_e),je.programVariants.set(_t,ot)):(je.currentProgram=ot,je.uniformsList=null,je.outputColorSpace=he,je.toneMapping=ue),ot}function ke(M){if(M.uniformsList===null){let q=M.currentProgram.getUniforms();M.uniformsList=pr.seqWithValue(q.seq,M.uniforms)}return M.uniformsList}function pt(M,q){let _e=Tt.get(M);_e.outputColorSpace=q.outputColorSpace,_e.batching=q.batching,_e.batchingColor=q.batchingColor,_e.instancing=q.instancing,_e.instancingColor=q.instancingColor,_e.instancingMorph=q.instancingMorph,_e.skinning=q.skinning,_e.morphTargets=q.morphTargets,_e.morphNormals=q.morphNormals,_e.morphColors=q.morphColors,_e.morphTargetsCount=q.morphTargetsCount,_e.numClippingPlanes=q.numClippingPlanes,_e.numIntersection=q.numClipIntersection,_e.vertexAlphas=q.vertexAlphas,_e.vertexTangents=q.vertexTangents,_e.toneMapping=q.toneMapping}function qt(M,q,_e,he,ue){q.isScene!==!0&&(q=$e),Rt.resetTextureUnits();let je=q.fog,_t=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?q.environment:null,ot=Re===null?P.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:rn.workingColorSpace,dt=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,wt=D.get(he.envMap||_t,dt),Ft=he.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,Qt=!!_e.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),bt=!!_e.morphAttributes.position,Yt=!!_e.morphAttributes.normal,vn=!!_e.morphAttributes.color,fn=Pi;he.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(fn=P.toneMapping);let on=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,En=on!==void 0?on.length:0,Mt=Tt.get(he),On=w.state.lights;if(Y===!0&&(pe===!0||M!==k)){let _n=M===k&&he.id===R;Ie.setState(he,M,_n)}let sn=!1,nn=!1;he.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==On.state.version||ue.isBatchedMesh&&Mt.batching===!1||!ue.isBatchedMesh&&Mt.batching===!0||ue.isBatchedMesh&&Mt.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&Mt.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&Mt.instancing===!1||!ue.isInstancedMesh&&Mt.instancing===!0||ue.isSkinnedMesh&&Mt.skinning===!1||!ue.isSkinnedMesh&&Mt.skinning===!0||ue.isInstancedMesh&&Mt.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&Mt.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&Mt.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&Mt.instancingMorph===!1&&ue.morphTexture!==null||Mt.envMap!==wt||he.fog===!0&&Mt.fog!==je||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Ie.numPlanes||Mt.numIntersection!==Ie.numIntersection)||Mt.vertexAlphas!==Ft||Mt.vertexTangents!==Qt||Mt.morphTargets!==bt||Mt.morphNormals!==Yt||Mt.morphColors!==vn||Mt.morphTargetsCount!==En||Mt.numLightProbeGrids!==Ge(w.state.lightProbeGridArray)?sn=!0:(Mt.outputColorSpace!==ot||Mt.toneMapping!==fn)&&(nn=!0):(sn=!0,Mt.__version=he.version);let Ln=Mt.currentProgram;(sn===!0||nn===!0)&&(Ln=nn===!0?at(he,q,ue,ot,fn):ze(he,q,ue),ne&&he.isNodeMaterial&&ne.onUpdateProgram(he,Ln,Mt));let hs=!1,vi=!1,Mi=!1,an=Ln.getUniforms(),In=Mt.uniforms;if(Qe.useProgram(Ln.program)&&(hs=!0,vi=!0,Mi=!0),he.id!==R&&(R=he.id,vi=!0),hs||k!==M){Qe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),an.setValue(Z,"projectionMatrix",M.projectionMatrix),an.setValue(Z,"viewMatrix",M.matrixWorldInverse);let pn=an.map.cameraPosition;pn!==void 0&&pn.setValue(Z,Oe.setFromMatrixPosition(M.matrixWorld)),Zt.logarithmicDepthBuffer&&an.setValue(Z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&an.setValue(Z,"isOrthographic",M.isOrthographicCamera===!0),k!==M&&(k=M,vi=!0,Mi=!0)}if(Mt.needsLights&&(On.state.sunShadowMap.length>0&&an.setValue(Z,"sunShadowMap",On.state.sunShadowMap,Rt),On.state.directionalShadowMap.length>0&&an.setValue(Z,"directionalShadowMap",On.state.directionalShadowMap,Rt),On.state.spotShadowMap.length>0&&an.setValue(Z,"spotShadowMap",On.state.spotShadowMap,Rt),On.state.pointShadowMap.length>0&&an.setValue(Z,"pointShadowMap",On.state.pointShadowMap,Rt)),ue.isSkinnedMesh){an.setOptional(Z,ue,"bindMatrix"),an.setOptional(Z,ue,"bindMatrixInverse");let _n=ue.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),an.setValue(Z,"boneTexture",_n.boneTexture,Rt))}ue.isBatchedMesh&&(an.setOptional(Z,ue,"batchingTexture"),an.setValue(Z,"batchingTexture",ue._matricesTexture,Rt),an.setOptional(Z,ue,"batchingIdTexture"),an.setValue(Z,"batchingIdTexture",ue._indirectTexture,Rt),an.setOptional(Z,ue,"batchingColorTexture"),ue._colorsTexture!==null&&an.setValue(Z,"batchingColorTexture",ue._colorsTexture,Rt));let Kn=_e.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&H.update(ue,_e,Ln),(vi||Mt.receiveShadow!==ue.receiveShadow)&&(Mt.receiveShadow=ue.receiveShadow,an.setValue(Z,"receiveShadow",ue.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&q.environment!==null&&(In.envMapIntensity.value=q.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=E_()),vi){if(an.setValue(Z,"toneMappingExposure",P.toneMappingExposure),Mt.needsLights&&Ve(In,Mi),je&&he.fog===!0&&st.refreshFogUniforms(In,je),st.refreshMaterialUniforms(In,he,F,L,w.state.transmissionRenderTarget[M.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let _n=v,pn=0;for(let x of w.state.lightProbeGridArray)x.texture!==null&&(_n.textures[pn]=x.texture,_n.min[pn]=x.boundingBox.min,_n.max[pn]=x.boundingBox.max,_n.resolution[pn]=x.resolution,_n.intensity[pn]=x.intensity,pn++);for(let x in _n)_n[x].length=pn;In.probesSH.value=_n.textures,In.probesMin.value=_n.min,In.probesMax.value=_n.max,In.probesResolution.value=_n.resolution,In.probesIntensity.value=_n.intensity}pr.upload(Z,ke(Mt),In,Rt)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(pr.upload(Z,ke(Mt),In,Rt),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&an.setValue(Z,"center",ue.center),an.setValue(Z,"modelViewMatrix",ue.modelViewMatrix),an.setValue(Z,"normalMatrix",ue.normalMatrix),an.setValue(Z,"modelMatrix",ue.matrixWorld),he.uniformsGroups!==void 0){let _n=he.uniformsGroups;for(let pn=0,x=_n.length;pn<x;pn++){let G=_n[pn];ht.update(G,Ln),ht.bind(G,Ln)}}return Ln}function Ve(M,q){M.ambientLightColor.needsUpdate=q,M.sunLights.needsUpdate=q,M.sunLightShadows.needsUpdate=q,M.directionalLights.needsUpdate=q,M.directionalLightShadows.needsUpdate=q,M.pointLights.needsUpdate=q,M.pointLightShadows.needsUpdate=q,M.spotLights.needsUpdate=q,M.spotLightShadows.needsUpdate=q,M.rectAreaLights.needsUpdate=q,M.hemisphereLights.needsUpdate=q}function mt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Te},this.getActiveMipmapLevel=function(){return xe},this.getRenderTarget=function(){return Re},this.setRenderTargetTextures=function(M,q,_e){let he=Tt.get(M);he.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),Tt.get(M.texture).__webglTexture=q,Tt.get(M.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:_e,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,q){let _e=Tt.get(M);_e.__webglFramebuffer=q,_e.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(M,q=0,_e=0){Re=M,Te=q,xe=_e;let he=null,ue=!1,je=!1;if(M){let ot=Tt.get(M);if(ot.__useDefaultFramebuffer!==void 0){Qe.bindFramebuffer(Z.FRAMEBUFFER,ot.__webglFramebuffer),ce.copy(M.viewport),ee.copy(M.scissor),we=M.scissorTest,Qe.viewport(ce),Qe.scissor(ee),Qe.setScissorTest(we),R=-1;return}else if(ot.__webglFramebuffer===void 0)Rt.setupRenderTarget(M);else if(ot.__hasExternalTextures)Rt.rebindTextures(M,Tt.get(M.texture).__webglTexture,Tt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ft=M.depthTexture;if(ot.__boundDepthTexture!==Ft){if(Ft!==null&&Tt.has(Ft)&&(M.width!==Ft.image.width||M.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(M)}}let dt=M.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(je=!0);let wt=Tt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(wt[q])?he=wt[q][_e]:he=wt[q],ue=!0):M.samples>0&&Rt.useMultisampledRTT(M)===!1?he=Tt.get(M).__webglMultisampledFramebuffer:Array.isArray(wt)?he=wt[_e]:he=wt,ce.copy(M.viewport),ee.copy(M.scissor),we=M.scissorTest}else ce.copy(ye).multiplyScalar(F).round(),ee.copy(se).multiplyScalar(F).round(),we=ve;if(_e!==0&&(he=te),Qe.bindFramebuffer(Z.FRAMEBUFFER,he)&&Qe.drawBuffers(M,he),Qe.viewport(ce),Qe.scissor(ee),Qe.setScissorTest(we),ue){let ot=Tt.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+q,ot.__webglTexture,_e)}else if(je){let ot=q;for(let dt=0;dt<M.textures.length;dt++){let wt=Tt.get(M.textures[dt]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+dt,wt.__webglTexture,_e,ot)}}else if(M!==null&&_e!==0){let ot=Tt.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ot.__webglTexture,_e)}R=-1};function zt(M){let q=Tt.get(M);return(q.__readFormat!==M.format||q.__readType!==M.type)&&(q.__readFormat=M.format,q.__readType=M.type,q.__formatReadable=Zt.textureFormatReadable(M.format),q.__typeReadable=Zt.textureTypeReadable(M.type)),q}this.readRenderTargetPixels=function(M,q,_e,he,ue,je,_t,ot=0){if(!(M&&M.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Tt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_t!==void 0&&(dt=dt[_t]),Array.isArray(dt)&&(dt=dt[0]),dt){let wt=Qe.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Qe.bindFramebuffer(Z.READ_FRAMEBUFFER,dt);try{let Ft=M.textures[ot],Qt=Ft.format,bt=Ft.type;M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ot);let Yt=zt(Ft);if(Yt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=M.width-he&&_e>=0&&_e<=M.height-ue&&Z.readPixels(q,_e,he,ue,tt.convert(Qt),tt.convert(bt),je)}finally{Qe.bindFramebuffer(Z.READ_FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(M,q,_e,he,ue,je,_t,ot=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Tt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_t!==void 0&&(dt=dt[_t]),Array.isArray(dt)&&(dt=dt[0]),dt)if(q>=0&&q<=M.width-he&&_e>=0&&_e<=M.height-ue){let wt=Qe.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Qe.bindFramebuffer(Z.READ_FRAMEBUFFER,dt);let Ft=M.textures[ot],Qt=Ft.format,bt=Ft.type;M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ot);let Yt=zt(Ft);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vn=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,vn),Z.bufferData(Z.PIXEL_PACK_BUFFER,je.byteLength,Z.STREAM_READ),Z.readPixels(q,_e,he,ue,tt.convert(Qt),tt.convert(bt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Qe.bindFramebuffer(Z.READ_FRAMEBUFFER,wt);let fn=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Tu(Z,fn,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,vn),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,je),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(vn),Z.deleteSync(fn),je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,q=null,_e=0){let he=Math.pow(2,-_e),ue=Math.floor(M.image.width*he),je=Math.floor(M.image.height*he),_t=q!==null?q.x:0,ot=q!==null?q.y:0;Rt.setTexture2D(M,0),Qe.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,_e,0,0,_t,ot,ue,je),Qe.unbindTexture()},this.copyTextureToTexture=function(M,q,_e=null,he=null,ue=0,je=0){let _t,ot,dt,wt,Ft,Qt,bt,Yt,vn,fn=M.isCompressedTexture?M.mipmaps[je]:M.image;if(_e!==null)_t=_e.max.x-_e.min.x,ot=_e.max.y-_e.min.y,dt=_e.isBox3?_e.max.z-_e.min.z:1,wt=_e.min.x,Ft=_e.min.y,Qt=_e.isBox3?_e.min.z:0;else{let an=Math.pow(2,-ue);_t=Math.floor(M.width*an),ot=Math.floor(M.height*an),M.isDataArrayTexture?dt=fn.depth:M.isData3DTexture?dt=Math.floor(fn.depth*an):dt=1,wt=0,Ft=0,Qt=0}he!==null?(bt=he.x,Yt=he.y,vn=he.z):(bt=0,Yt=0,vn=0);let on=tt.convert(q.format),En=tt.convert(q.type),Mt;q.isData3DTexture?(Rt.setTexture3D(q,0),Mt=Z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Rt.setTexture2DArray(q,0),Mt=Z.TEXTURE_2D_ARRAY):(Rt.setTexture2D(q,0),Mt=Z.TEXTURE_2D),Qe.activeTexture(Z.TEXTURE0),Qe.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,q.flipY),Qe.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Qe.pixelStorei(Z.UNPACK_ALIGNMENT,q.unpackAlignment);let On=Qe.getParameter(Z.UNPACK_ROW_LENGTH),sn=Qe.getParameter(Z.UNPACK_IMAGE_HEIGHT),nn=Qe.getParameter(Z.UNPACK_SKIP_PIXELS),Ln=Qe.getParameter(Z.UNPACK_SKIP_ROWS),hs=Qe.getParameter(Z.UNPACK_SKIP_IMAGES);Qe.pixelStorei(Z.UNPACK_ROW_LENGTH,fn.width),Qe.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,fn.height),Qe.pixelStorei(Z.UNPACK_SKIP_PIXELS,wt),Qe.pixelStorei(Z.UNPACK_SKIP_ROWS,Ft),Qe.pixelStorei(Z.UNPACK_SKIP_IMAGES,Qt);let vi=M.isDataArrayTexture||M.isData3DTexture,Mi=q.isDataArrayTexture||q.isData3DTexture;if(M.isDepthTexture){let an=Tt.get(M),In=Tt.get(q),Kn=Tt.get(an.__renderTarget),_n=Tt.get(In.__renderTarget);Qe.bindFramebuffer(Z.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Qe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,_n.__webglFramebuffer);for(let pn=0;pn<dt;pn++)vi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Tt.get(M).__webglTexture,ue,Qt+pn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Tt.get(q).__webglTexture,je,vn+pn)),Z.blitFramebuffer(wt,Ft,wt+_t,Ft+ot,bt,Yt,bt+_t,Yt+ot,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Qe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ue!==0||M.isRenderTargetTexture||Tt.has(M)){let an=Tt.get(M),In=Tt.get(q);Qe.bindFramebuffer(Z.READ_FRAMEBUFFER,de),Qe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Se);for(let Kn=0;Kn<dt;Kn++)vi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,an.__webglTexture,ue,Qt+Kn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,an.__webglTexture,ue),Mi?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,In.__webglTexture,je,vn+Kn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,In.__webglTexture,je),ue!==0?Z.blitFramebuffer(wt,Ft,wt+_t,Ft+ot,bt,Yt,bt+_t,Yt+ot,Z.COLOR_BUFFER_BIT,Z.NEAREST):Mi?Z.copyTexSubImage3D(Mt,je,bt,Yt,vn+Kn,wt,Ft,_t,ot):Z.copyTexSubImage2D(Mt,je,bt,Yt,wt,Ft,_t,ot);Qe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Mi?M.isDataTexture||M.isData3DTexture?Z.texSubImage3D(Mt,je,bt,Yt,vn,_t,ot,dt,on,En,fn.data):q.isCompressedArrayTexture?Z.compressedTexSubImage3D(Mt,je,bt,Yt,vn,fn.width,fn.height,dt,on,fn.data):Z.texSubImage3D(Mt,je,bt,Yt,vn,_t,ot,dt,on,En,fn):M.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,je,bt,Yt,_t,ot,on,En,fn.data):M.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,je,bt,Yt,fn.width,fn.height,on,fn.data):Z.texSubImage2D(Z.TEXTURE_2D,je,bt,Yt,_t,ot,on,En,fn);Qe.pixelStorei(Z.UNPACK_ROW_LENGTH,On),Qe.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,sn),Qe.pixelStorei(Z.UNPACK_SKIP_PIXELS,nn),Qe.pixelStorei(Z.UNPACK_SKIP_ROWS,Ln),Qe.pixelStorei(Z.UNPACK_SKIP_IMAGES,hs),je===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Z.generateMipmap(Mt),Qe.unbindTexture()},this.initRenderTarget=function(M){Tt.get(M).__webglFramebuffer===void 0&&Rt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Rt.setTextureCube(M,0):M.isData3DTexture?Rt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Rt.setTexture2DArray(M,0):Rt.setTexture2D(M,0),Qe.unbindTexture()},this.resetState=function(){Te=0,xe=0,Re=null,Qe.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rn._getDrawingBufferColorSpace(e),t.unpackColorSpace=rn._getUnpackColorSpace()}};function Pl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new mn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=gf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let S=0;S<o[h].length;++S)d.push(o[h][S][f]);let g=gf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function gf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?$n:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new zn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let S=h.getComponent(f,g);a.setComponent(f+u,g,S)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var C_=new Float64Array(1),Fv=new Int32Array(C_.buffer);var Kt=Math.PI/180,Et=(i,e,t=0)=>new X(i,t,-e),un=(i,e)=>[Math.sin(e*Kt)*i,Math.cos(e*Kt)*i],_f=i=>()=>(i=i*16807%2147483647)/2147483647,yn=(i,e,t)=>i+(e-i)*t,Rs=i=>i*i*(3-2*i),bn=(i,e,t)=>Math.max(e,Math.min(t,i));function oi(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new or(n);return s.colorSpace=kn,s.anisotropy=8,s}function I_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:u,bricks:f,steel:d,glow:g,clock:S,mix:m}){let p=R=>{let k=0;for(;k<l.length-2&&R>l[k+1].d;)k++;return k},y=R=>!c.seats[p(R)],E=R=>h(R)+(y(R)?12:u(R,c.berm)?50:56),v=new $t,I=new Vn,w=new X(0,1,0),_=(R,k,ce)=>{let ee=new Qn(R,k,ce.length);return ce.forEach(([we,O,C,T,L=0],F)=>ee.setMatrixAt(F,v.compose(we,I.setFromAxisAngle(w,L),new X(O,C,T)))),ee.castShadow=!1,i.add(ee),ee},A=(R,k,ce,ee)=>{let we=Math.max(1,Math.round((k-R)*Kt*240/ce));for(let O=0;O<=we;O++)ee(m(R,k,O/we),O)},z=(R,k,ce)=>n(new Ms(new Xi(R),Math.max(12,R.length*3),k,6),ce,!1,!1),P=(R,k=.22)=>s(R,{emissive:R,emissiveIntensity:k}),Q=(R,k,ce,ee,we,O=30)=>{let C=Math.max(3,Math.round(ce/9)),T=Math.max(2,Math.round(ee/11)),L=(ae,Y,pe,fe)=>{for(let Oe=0;Oe<C;Oe++)for(let Ae=0;Ae<T;Ae++){let $e=(Oe+.3)*Y/C,lt=(Ae+.28)*pe/T,xt=Y/C*.4,Z=pe/T*.5;fe($e,lt,xt,Z,(Oe*7+Ae*13+Math.round(ce))%5<3)}},F=o(512,256,(ae,Y,pe)=>{f(ae,Y,pe,we,7),L(ae,Y,pe,(fe,Oe,Ae,$e,lt)=>{ae.fillStyle="#d8cdb8",ae.fillRect(fe-3,Oe-3,Ae+6,$e+6),ae.fillStyle=lt?"#ffd99a":"#1c2430",ae.fillRect(fe,Oe,Ae,$e)}),ae.fillStyle="rgba(0,0,0,.35)",ae.fillRect(0,0,Y,6)}),K=o(512,256,(ae,Y,pe)=>{ae.fillStyle="#150c08",ae.fillRect(0,0,Y,pe),L(ae,Y,pe,(fe,Oe,Ae,$e,lt)=>{lt&&(ae.fillStyle="#ffcf86",ae.fillRect(fe,Oe,Ae,$e))})}),ie=new hn({map:F,roughness:.9,emissive:"#fff",emissiveMap:K,emissiveIntensity:.75}),ye=s("#2b2320"),se=new It(new cn(ce,ee,O),[ie,ie,ye,ye,ie,ie]),[ve,j]=t(k+O/2,R);return se.position.copy(e(ve,j,ee/2-.5)),se.rotation.y=-R*Kt,i.add(se),se},ne=(R,k,ce,ee,we=-.2)=>{let O=[];for(let T=R;T<k;T+=3){let L=Math.min(k,T+3),F=(K,ie)=>e(...t(K===null?h(Math.max(-45,Math.min(45,ie)))+12:K,ie),we);O.push([F(ce,T),F(ce,L),F(ee,L),F(ee,T)])}let C=o(256,256,(T,L)=>{T.fillStyle="#16344f",T.fillRect(0,0,L,L);for(let F=0;F<420;F++)T.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][F%3],T.fillRect(a()*L,a()*L,8+a()*34,1.5)});C.wrapS=C.wrapT=Gn,n(r(O,T=>[T,0,T+1,6]),new hn({map:C,emissive:"#fff",emissiveMap:C,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Lt}),!1,!1)},te=(R,k,ce,ee,we,O,C)=>{let T=new mn,L=[],F=[],K=360,ie=new Ut(ce),ye=new Ut("#c9d3ea"),se=null;for(let j=0;j<=K;j++){let ae=m(ee,we,j/K),Y=j/K*15,pe=k*(.45+.3*Math.sin(Y*1.7+1)*Math.sin(Y*.9)+O*(.24*Math.abs(Math.sin(Y*4.3))+.13*Math.abs(Math.sin(Y*9.1+2))+.1*a())),fe=[ae,Math.max(4,pe)];if(se){let Oe=e(...t(R,se[0]),-5),Ae=e(...t(R,ae),-5),$e=e(...t(R,se[0]),se[1]),lt=e(...t(R,ae),fe[1]),xt=k*.52,Z=C?[Math.max(-4,Math.min(se[1],xt+a()*k*.1)),Math.max(-4,Math.min(fe[1],xt+a()*k*.1))]:[se[1],fe[1]],Dt=e(...t(R,se[0]),Z[0]),At=e(...t(R,ae),Z[1]);for(let[Zt,Qe]of[[[Oe,Ae,At,Oe,At,Dt],ie],[[Dt,At,lt,Dt,lt,$e],ye]])for(let Jt of Zt)L.push(Jt.x,Jt.y,Jt.z),F.push(Qe.r,Qe.g,Qe.b)}se=fe}T.setAttribute("position",new kt(L,3)),T.setAttribute("color",new kt(F,3));let ve=new It(T,new ln({vertexColors:!0,side:Lt,fog:!1}));ve.renderOrder=-1,i.add(ve)},de=(R,k,ce)=>{let ee=[],we=[];if(A(R,k,ce==="palm"?11:ce==="pine"?7:11,(C,T)=>{let L=E(C)+3+a()*9,F=C+(a()-.5)*1.2,[K,ie]=t(L,F),ye=(y(C),0),se=!y(C),ve=ce==="palm"?(se?52:30)+a()*9:ce==="pine"?(se?46:26)+a()*10:(se?42:20)+a()*5;if(ce==="pine"){ee.push([e(K,ie,ve*.1),.8,ve*.2,.8]);for(let[j,ae,Y]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])we.push([e(K,ie,ve*j),ve*ae,ve*Y,ve*ae,a()*6])}else if(ce==="palm"){ee.push([e(K,ie,ve/2),.7,ve,.7]);for(let j=0;j<9;j++)we.push([e(K,ie,ve),1,1,1,j*.7+a()*.3])}else{ee.push([e(K,ie,ve*.3),.9,ve*.6,.9]);for(let j=0;j<9;j++)we.push([e(K+(a()-.5)*13,ie+(a()-.5)*9,ve*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),_(new tn(.8,1,1,6),s(ce==="palm"?"#7a6248":"#4b3626"),ee),ce==="pine")_(new ys(1,1,8),P("#1f4a2a",.28),we);else if(ce==="palm"){let C=[];for(let T=0;T<5;T++){let L=T/5,F=(T+1)/5,K=(ie,ye)=>new X(ie*9.5,1.6*Math.sin(ie*2.6)-ie*ie*5,ye*1.25*Math.sin(Math.PI*Math.min(.97,ie+.08)));C.push([K(L,-1),K(F,-1),K(F,1),K(L,1)])}_(r(C),s("#3d7a35",{side:Lt,emissive:"#3d7a35",emissiveIntensity:.3}),we)}else _(new cr(1,1),P("#e9a3bd",.3),we)},Se=(R,k)=>{let ce=P(k,.35),ee=420,we=(ie,ye)=>{let[se,ve]=t(ee,R),j=R*Kt;return e(se+ie*Math.cos(j),ve-ie*Math.sin(j),ye)},O=150;for(let ie of[-60,60])n(new cn(7,92,7),ce,!1,!1).position.copy(we(ie,46));let C=ie=>{let ye=Math.abs(ie);return ye<=60?30+60*(ye/60)**2:90-62*((ye-60)/90)},T=[];for(let ie=-O;ie<=O;ie+=10)T.push(we(ie,C(ie)));z(T,1.5,ce);let L=n(new cn(O*2,4,9),ce,!1,!1);L.position.copy(we(0,26)),L.rotation.y=-R*Kt;let F=[],K=[];for(let ie=-O+8;ie<O;ie+=8){let ye=C(ie)-26;ye>2&&F.push([we(ie,26+ye/2),.5,ye,.5]),K.push([we(ie,C(ie)+1),1,1,1])}_(new cn(1,1,1),ce,F),_(new Sn(1,6,5),new ln({color:"#ffe2a8",fog:!1}),K)},Te=[],xe={hills:R=>te(1250,R*1.5,"#33304a",-178,178,.25),mountains:(R,k="#3a3f63",ce=1)=>{te(1500,R*1.7,k,-178,178,1,ce),te(1300,R*.62,"#2b2d49",-178,178,.5)},brick:(R,k,ce,ee,we)=>Q(R,Math.max(k,h(Math.max(-45,Math.min(45,R)))+(y(R)?14:58)),ce,ee,we),flats:(R,k)=>{let ce=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],ee=0;A(R,k,40,we=>{let O=48+a()*10,C=h(we)+62;Q(we,C,36,O,ce[ee++%5],26);let T=[];for(let L=0;L<4;L++){let F=(K,ie,ye)=>{let[se,ve]=t(C+6+ie*4,we),j=we*Kt;return e(se+K*Math.cos(j),ve-K*Math.sin(j),O-.5+ye)};T.push([F(-14,L,L*2.2),F(14,L,L*2.2),F(14,L+1,L*2.2),F(-14,L+1,L*2.2)],[F(-14,L+1,L*2.2),F(14,L+1,L*2.2),F(14,L+1,L*2.2+2.2),F(-14,L+1,L*2.2+2.2)])}n(r(T),s(c.colors.seat,{side:Lt}),!1,!1)})},palms:(R,k)=>de(R,k,"palm"),pines:(R,k)=>de(R,k,"pine"),blossoms:(R,k)=>de(R,k,"blossom"),rocks:R=>{let k=[];for(let ee=0;ee<46;ee++){let we=a(),O=R+(a()-.5)*13,C=E(O)-(y(O)?6:0)+a()*16,T=(y(O)?3:34)+(1-Math.abs(O-R)/6.5)*17*we,L=4+a()*5;k.push([e(...t(C,O),T),L,L*.8,L,a()*6])}_(new Wi(1,0),s("#7d6a58",{flatShading:!0}),k),n(new ys(23,y(R)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(e(...t(E(R)+15,R),y(R)?9:24)),xe.jet(R,3,y(R)?24:58,0,E(R)-(y(R)?4:2))},jet:(R,k,ce,ee,we)=>{for(let O=0;O<k;O++){let C=R+(k>1?(O/(k-1)-.5)*(ee||3.4):0);Te.push([e(...t(we??E(C)+4,C),0),ce])}},fountain:(R,k)=>{let ce=[];for(let O=R;O<k;O+=2){let C=Math.min(k,O+2),T=3;ce.push([e(...t(h(O)+3,O),T),e(...t(h(C)+3,C),T),e(...t(h(C)+34,C),T+2),e(...t(h(O)+34,O),T+2)])}n(r(ce),new hn({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Lt,roughness:.2}),!1,!1);let ee=(k-R)*Kt*200,we=Math.max(3,Math.round(ee/9));for(let O=0;O<we;O++){let C=m(R+1,k-1,O/(we-1));Te.push([e(...t(h(C)+14,C),3),17+9*Math.sin(O*1.4)**2])}},water:(R,k)=>ne(R,k,null,900),pool:R=>{let k=h(R),ce=Re(R)+.3,ee=(C,T,L=ce)=>e(...t(k+T,R+C),L),we=[[ee(-4.4,1.5),ee(4.4,1.5),ee(4.4,30),ee(-4.4,30)]];n(r(we),s("#c9b79a",{side:Lt}),!1),n(r([[ee(-3,5,ce+.3),ee(3,5,ce+.3),ee(3,17,ce+.3),ee(-3,17,ce+.3)]]),new ln({color:"#39c3ee",side:Lt}),!1,!1),n(r([[ee(-4.4,30,0),ee(4.4,30,0),ee(4.4,30,16),ee(-4.4,30,16)]]),s("#8d6a4c",{side:Lt}),!1);let O=[];for(let C=0;C<7;C++)O.push([ee(-4+C*1.3,22,ce+4),2.6,1.3,2.6]);_(new ys(1,1,10),P("#e8ddc4",.3),O)},stacks:R=>{for(let we of[-3,3]){let O=E(R)+16,[C,T]=t(O,R+we);n(new tn(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(e(C,T,31));for(let F of[50,62])n(new tn(4,3.1,4,16),P("#c8423a",.3),!1).position.copy(e(C,T,F))}let[k,ce]=t(E(R)+16,R),ee=n(new cn(44,13,12),P("#d9d3c4",.25),!0);ee.position.copy(e(k,ce,7.5)),ee.rotation.y=-R*Kt},truss:()=>{let R=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),k=(O,C,T)=>{let L=[];for(let F=0;F<=24;F++){let K=F/24*2-1;L.push(e(K*250,O-60*K*K,46+C*(1-K*K)))}return z(L,T,R),L},ce=[];for(let O=0;O<4;O++)ce.push([k(272+O*22,34+O*9,1.3),k(272+O*22,26+O*9,.8)]);let ee=[];for(let[O,C]of ce)for(let T=1;T<24;T++){let L=O[T],F=C[T+(T%2?0:-1)],K=L.distanceTo(F),ie=new It(new tn(.5,.5,K,5),R);ie.position.copy(L).add(F).multiplyScalar(.5),ie.quaternion.setFromUnitVectors(w,L.clone().sub(F).normalize()),i.add(ie)}let we=[];for(let O=0;O<3;O++)for(let C=0;C<24;C++)we.push([ce[O][0][C],ce[O][0][C+1],ce[O+1][0][C+1],ce[O+1][0][C]]);n(r(we),s("#3a4658",{side:Lt,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let O of[-1,1])n(new cn(16,58,60),s("#4b5566"),!1,!1).position.copy(e(O*252,240,28))},fan:()=>{let R=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),k=330,ce=170,ee=[];for(let O=0;O<=30;O++){let C=Math.PI*O/30;ee.push(e(Math.cos(C)*ce*1.25,k,34+Math.sin(C)*ce*.72))}z(ee,3,R);let we=[];for(let O=0;O<30;O++)we.push([e(0,k+1,34),ee[O],ee[O+1],e(0,k+1,34)]);n(r(we),new ln({color:"#2b3f5c",side:Lt,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let O=0;O<=30;O+=2.5){let C=ee[Math.round(O)];z([e(0,k-1,34),e(0,k-1,34).lerp(C,.5),C],1.1,R)}for(let O of[.4,.7])z(ee.map(C=>e(0,k-1,34).lerp(C,O)),.8,R)},dome:()=>{let R=new It(new Sn(330,36,14,0,6.284,0,1.5),new ln({color:"#8e97a6",side:Rn,fog:!1}));R.scale.y=.58,R.position.copy(e(0,100,0)),i.add(R);let k=new It(new Sn(327,36,14,0,6.284,0,1.5),new ln({color:"#5c6675",wireframe:!0,fog:!1}));k.scale.y=.58,k.position.copy(R.position),i.add(k);let ce=new It(new tn(322,322,72,48,1,!0),new ln({color:"#39424f",side:Rn,fog:!1}));ce.position.copy(e(0,100,20)),i.add(ce);for(let[ee,we]of[[205,118],[150,138]]){let O=[];for(let C=0;C<=48;C++)O.push(e(Math.cos(C/24*Math.PI)*ee,100+Math.sin(C/24*Math.PI)*ee,we));z(O,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let R=o(256,128,(ee,we,O)=>{ee.clearRect(0,0,we,O),ee.fillStyle="#f4f6fa",ee.fillRect(0,0,we,26),ee.beginPath(),ee.moveTo(0,26),ee.lineTo(0,120),ee.quadraticCurveTo(we*.06,60,we*.25,52),ee.quadraticCurveTo(we*.45,46,we*.5,70),ee.quadraticCurveTo(we*.55,46,we*.75,52),ee.quadraticCurveTo(we*.94,60,we,120),ee.lineTo(we,26),ee.fill(),ee.globalCompositeOperation="destination-out";for(let C=0;C<8;C++)ee.fillRect(10+C*31,31,17,13);ee.globalCompositeOperation="source-over"});R.wrapS=Gn;let k=[],ce=[];for(let ee=-45;ee<45;ee+=3){let we=(C,T)=>e(...t(h(C)+49,C),T),O=(c.hiTop||34)+21;k.push([we(ee,O-12),we(ee+3,O-12),we(ee+3,O),we(ee,O)]),ce.push([we(ee,O/2),.6,O,.6])}n(r(k,ee=>[ee*.5,0,ee*.5+.5,1]),new hn({map:R,transparent:!0,alphaTest:.4,side:Lt,emissive:"#fff",emissiveMap:R,emissiveIntensity:.38}),!1,!1),_(new cn(1,1,1),s("#d9dfe8"),ce)},zigzag:(R,k)=>{let ce=[],ee=Math.round((k-R)/2.6),we=[];for(let O=0;O<ee;O++){let C=m(R,k,O/ee),T=m(R,k,(O+1)/ee),L=K=>40+(K%2?6:0),F=(K,ie,ye)=>e(...t(h(K)+ie,K),L(ye)+(ie-22)*.1);ce.push([F(C,22,O),F(T,22,O+1),F(T,52,O+1),F(C,52,O)]),O%2===0&&we.push([e(...t(h(C)+47,C),21),.7,42,.7])}n(r(ce),s("#e6e9ee",{side:Lt,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),_(new tn(1,1,1,6),s("#c9d0da"),we)},span:Se,arch:R=>{let[k,ce]=t(640,R),ee=[];for(let we=0;we<=40;we++){let O=we/40*2-1,C=150*(1-(Math.cosh(O*2.1)-1)/(Math.cosh(2.1)-1));ee.push(e(k+O*78,ce,C))}n(new Ms(new Xi(ee),90,4.2,3),new hn({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:R=>{let[k,ce]=t(620,R),ee=P("#b9c0ca",.35),we=(O,C,T,L,F=ee)=>{n(new tn(O,C,T,18),F,!1,!1).position.copy(e(k,ce,L))};we(2.6,7,116,58),we(11,7,7,117),we(11,11,4,122,new ln({color:"#ff6a5a",fog:!1})),we(6,10,5,127),we(1.8,2.6,24,141),we(.4,1.2,28,166)},pins:R=>{let k=c.board[1],ce=(c.board[2]||47)+12,ee=R*Kt,we=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let O=0;O<7;O++){let C=(O-3)*8.4,[T,L]=t(k,R),F=e(T+C*Math.cos(ee),L-C*Math.sin(ee),ce+8);n(new tn(.3,.3,8,6),d,!1,!1).position.copy(F).setY(ce+4);let ie=new ts;for(let se=0;se<16;se++){let ve=se/16*6.283,j=se%2?1.5:3.7;ie[se?"lineTo":"moveTo"](Math.cos(ve)*j,Math.sin(ve)*j)}let ye=n(new no(ie),new ln({color:we[O],side:Lt,fog:!1}),!1,!1);ye.position.copy(F),ye.rotation.y=-ee}}};Object.assign(xe,{flag:R=>{let[k,ce]=t(h(R)+74,R);n(new tn(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(e(k,ce,34));let we=o(190,100,(L,F,K)=>{for(let ie=0;ie<13;ie++)L.fillStyle=ie%2?"#f2f2f0":"#b0273a",L.fillRect(0,ie*K/13,F,K/13+1);L.fillStyle="#1f2f63",L.fillRect(0,0,F*.4,K*7/13),L.fillStyle="#fff";for(let ie=0;ie<9;ie++)for(let ye=ie%2;ye<11;ye+=2)L.fillRect(4+ye*6.4,3.5+ie*5.4,2.6,2.6)}),O=new Nn(19,10,14,1),C=O.attributes.position;for(let L=0;L<C.count;L++)C.setZ(L,Math.sin((C.getX(L)+9.5)*.6)*.7);O.computeVertexNormals(),n(O,new hn({map:we,side:Lt,emissive:"#fff",emissiveMap:we,emissiveIntensity:.28}),!1,!1).position.copy(e(k+9.8,ce,62))},pens:(R,k)=>{let ce=(c.seats[p((R+k)/2)]?.[0]||11)-.6,ee=(F,K,ie)=>e(...t(h(F)+1.2+(ce-1.2)*K,F),ie),we=(F,K,ie)=>{let ye=[];for(let se=R;se<k-.01;se+=1.5){let ve=Math.min(k,se+1.5);ye.push([ee(se,F,ie),ee(ve,F,ie),ee(ve,K,ie),ee(se,K,ie)])}return ye};n(r(we(0,1,.1)),s("#7d5236",{side:Lt}),!1),n(r(we(.3,.72,.18)),s("#356b26",{side:Lt}),!1);let O=(R+k)/2,C=n(r([[ee(O,0,0),ee(O,1,0),ee(O,1,5),ee(O,0,2.6)]]),s("#1f5a40",{side:Lt}),!1),T=[];for(let F of[-1,1])for(let K=0;K<6;K++)T.push([ee(O+F*(3+K*.8),.86,.9),1.1,1.8,1]);_(new tn(.42,.5,1,8),s("#e4e8ee"),T);let L=T.map(([F])=>[F.clone().setY(2.1),1,1,1]);_(new Sn(.36,8,6),s("#c98f68"),L);for(let F of[-1,1]){let K=n(new Sn(3,16,6,0,7,0,1.2),s("#96633f"),!1);K.scale.set(1,.12,.8),K.position.copy(ee(O+F*5.4,.5,0))}},ladder:()=>{let R=l[0],k=l[1],ce=.085,[ee,we]=t(R.r,R.d),[O,C]=t(k.r,k.d),T=Math.hypot(O-ee,C-we),L=(O-ee)/T,F=(C-we)/T,K=F,ie=-L,ye=K*-ee+ie*-we>0?1:-1,se=(pe,fe)=>e(ee+L*(T*ce+pe)+K*ye*.35,we+F*(T*ce+pe)+ie*ye*.35,fe),ve=R.h1,j=[];for(let pe of[-.7,.7])j.push([se(pe,ve*.66),.16,ve*.68,.16]);_(new cn(1,1,1),s("#dfe8e2"),j);let ae=Math.atan2(F,L),Y=[];for(let pe=ve*.34;pe<ve;pe+=.95)Y.push([se(0,pe),1.4,.11,.11,ae]);_(new cn(1,1,1),s("#dfe8e2"),Y)},backwall:(R,k)=>{let ce=[],ee=[],we=[],O=T=>{let L=c.seats[p(T)];return[h(T)+L[1]+.4,L[3]]};for(let T=R;T<k-.01;T+=1.5){let L=Math.min(k,T+1.5),[F,K]=O(T),[ie,ye]=O(L-.01),se=(ve,j,ae)=>e(...t(j,ve),ae);ce.push([se(T,F,0),se(L,ie,0),se(L,ie,ye+6),se(T,F,K+6)]),ee.push([se(T,F-.5,K+6.05),se(L,ie-.5,ye+6.05),se(L,ie+.7,ye+6.05),se(T,F+.7,K+6.05)]),we.push([se(T,F-.15,K+3),.35,6,.35,T*Kt])}n(r(ce),s("#35705a",{side:Lt,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(ee),s("#5d9a80",{side:Lt}),!1),_(new cn(1,1,1),s("#2b5a48"),we);let C=(T,L,F,K,ie,ye=512)=>{let[se,ve]=O(T),j=o(ye,Math.round(ye*F/L),ie),ae=new Cn,Y=new It(new cn(L+.8,F+.8,1),s("#1b3a2e")),pe=new It(new Nn(L,F),new ln({map:j,fog:!1}));pe.position.z=.56,ae.add(Y,pe),ae.position.copy(e(...t(se+3,T),ve+6+K+F/2)),ae.lookAt(e(0,0,30)),i.add(ae);for(let fe of[-L*.36,L*.36]){let[Oe,Ae]=t(se+3.6,T),$e=T*Kt;n(new tn(.4,.5,ve+6+K,8),d,!1,!1).position.copy(e(Oe+fe*Math.cos($e),Ae-fe*Math.sin($e),(ve+6+K)/2))}};C(-4.6,22,11,3.5,(T,L,F)=>{T.fillStyle="#071224",T.fillRect(0,0,L,F),T.textBaseline="middle",T.fillStyle="#f5a623",T.font=`400 ${F*.2}px 'Bebas Neue',Impact,sans-serif`,T.textAlign="center",T.fillText("LINE SCORE",L/2,F*.15),T.fillStyle="#fff",["GUEST","HOME"].forEach((K,ie)=>{let ye=F*(.46+ie*.3);T.font=`400 ${F*.22}px 'Bebas Neue',Impact,sans-serif`,T.textAlign="left",T.fillText(K,L*.06,ye),T.textAlign="center",["3 7 0","4 8 1"][ie].split(" ").forEach((se,ve)=>{T.fillStyle=ve?"#fff":"#f5a623",T.fillText(se,L*(.62+ve*.14),ye),T.fillStyle="#fff"})})}),C(20.5,17,7,1.2,(T,L,F)=>{T.fillStyle="#0d1f3c",T.fillRect(0,0,L,F),T.strokeStyle="#f5a623",T.lineWidth=9,T.strokeRect(9,9,L-18,F-18),T.textAlign="center",T.textBaseline="middle",T.font=`400 ${F*.58}px 'Bebas Neue',Impact,sans-serif`,T.fillStyle="#fff",T.fillText("CAGE NIGHT",L/2,F*.54)}),C(29.5,17,7,1.2,(T,L,F)=>{T.fillStyle="#f2efe2",T.fillRect(0,0,L,F),T.fillStyle="#b0273a",T.textAlign="center",T.textBaseline="middle",T.font=`400 ${F*.58}px 'Bebas Neue',Impact,sans-serif`,T.fillText("HIT IT HERE",L/2,F*.54)})},redseat:R=>{let k=c.seats[p(R)];if(!k)return;let ce=.62,ee=n(new cn(1.7,1.9,1.5),new ln({color:"#e0202c"}),!1,!1);ee.position.copy(e(...t(h(R)+m(k[0],k[1],ce),R),m(k[2],k[3],ce)+1.1)),ee.rotation.y=-R*Kt}});let Re=R=>{let k=p(R);return Math.max(l[k].h1,l[k+1].h0)};for(let[R,...k]of c.props)xe[R]?.(...k);if(Te.length){let R=new ln({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:mi});R.onBeforeCompile=ee=>{ee.uniforms.clock=S,ee.vertexShader=`uniform float clock;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let k=new tn(.35,1,1,8,6,!0);k.translate(0,.5,0),_(k,R,Te.map(([ee,we])=>[ee,1.1,we,1.1]));let ce=Te.map(([ee,we])=>{let O=new gs(new Ki({map:g,color:"#9fd4ff",transparent:!0,opacity:.32,blending:mi,depthWrite:!1}));return O.scale.set(11,we*.9,1),O.position.copy(ee),O.position.y+=we*.55,O});i.add(...ce)}}function P_({S:i,V:e,pol:t,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(se=>se[0]==="dome"))return h;let u=_f((a.seed||11)+77),f=a.city??.7,d=(a.props||[]).filter(se=>se[0]==="water"),g=(a.props||[]).filter(se=>se[0]==="brick"||se[0]==="flats"),S=(a.props||[]).filter(se=>se[0]==="span"),m=(a.props||[]).filter(se=>se[0]==="arch"||se[0]==="needle"),p=.32,y=Math.cos(p),E=Math.sin(p),v=132,I=88,w=24,_={clippingPlanes:[c]},A=[[o[0],-45],[o.at(-1),45]].map(([se,ve])=>t(se.r*1.12,ve)),z=(se,ve,[j,ae])=>{let Y=bn((se*j+ve*ae)/(j*j+ae*ae),0,1);return Math.hypot(se-j*Y,ve-ae*Y)},P=(se,ve,j=0)=>{let ae=Math.hypot(se,ve),Y=Math.atan2(se,ve)/Kt,pe=Math.abs(Y),fe=a.boston&&Y>-37&&Y<-9;return ae>1130||!fe&&A.some(Oe=>z(se,ve,Oe)<150+j)||pe<=50&&ae<l(bn(Y,-45,45))+(fe?34:80)+j||fe&&[[-128,158],[-62,232]].some(([Oe,Ae])=>Math.hypot(se-Oe,ve-Ae)<19)||d.some(([,Oe,Ae])=>Y>Oe-1&&Y<Ae+1&&ae<915)||g.some(([Oe,Ae,$e])=>Oe==="flats"?Y>Ae-4&&Y<$e+4&&ae<l(bn(Y,-45,45))+116:pe<=60&&Math.abs(Y-Ae)<22&&ae<370)||m.some(Oe=>{let[Ae,$e]=t(Oe[0]==="arch"?640:620,Oe[1]);return Math.hypot(se-Ae,ve-$e)<(Oe[0]==="arch"?96:34)})?!1:!S.some(Oe=>Math.abs(Y-Oe[1])<24&&Math.abs(ae-420)<34)},Q=new $t,ne=new Vn,te=new X(0,1,0),de=new Ut,Se=(se,ve)=>[se*y-ve*E,se*E+ve*y],Te=(se,ve,j,ae)=>{if(!j.length)return;let Y=new Qn(se,ve,j.length);j.forEach(([pe,fe,Oe,Ae,$e,lt,xt,Z],Dt)=>{Y.setMatrixAt(Dt,Q.compose(e(pe,fe,Oe),ne.setFromAxisAngle(te,xt),new X(Ae,$e,lt))),ae&&Y.setColorAt(Dt,de.set(Z))}),i.add(Y),j.close&&h.push(Y)},xe=[],Re=[],R=[],k=[],ce=[],ee=9,we=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],O=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let se=-ee;se<=ee;se++)for(let ve=-13;ve<=13;ve++){let j=u()<.05+.1*(1-f),ae=4,Y=2,pe=(v-w)/ae,fe=(I-w)/Y;for(let Oe=0;Oe<ae;Oe++)for(let Ae=0;Ae<Y;Ae++){let[$e,lt]=Se(se*v+(Oe+.5)*pe-(v-w)/2,ve*I+(Ae+.5)*fe-(I-w)/2),xt=Math.hypot($e,lt);if(!P($e,lt)){u();continue}if(j||u()<.1*(1.4-f)){for(let Jt=0;Jt<3;Jt++){let Tt=5+u()*4;k.push([$e+(u()-.5)*pe,lt+(u()-.5)*fe,Tt*.95+2,Tt,Tt*1.05,Tt,u()*6,["#24482b","#2c5530","#1d3d28"][Jt]])}continue}let Z=bn((xt-420)/560,0,1),Dt=u()<.1+Z*(.25+.6*f),At=Dt?30+u()**1.8*(26+74*Z*(.35+f)):15+u()*13,Zt=pe-1.5-u()*3,Qe=fe-3-u()*5;(Dt?Re:xe).push([$e,lt,At/2-.5,Zt,At,Qe,p,(Dt?O:we)[Math.floor(u()*(Dt?5:7))]]),!Dt&&u()<.62&&R.push([$e,lt,At-.5,Zt+1.4,5+u()*4,Qe+1.4,p,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(u()*4)]])}for(let[Oe,Ae]of[[-v/2,-I/2],[0,-I/2],[-v/2,0],[v/4,-I/2],[-v/4,-I/2]]){let[$e,lt]=Se(se*v+Oe,ve*I+Ae);if(P($e,lt,6)&&(ce.push(e($e,lt,11)),u()<.75)){let xt=4.2+u()*3,[Z,Dt]=Se(se*v+Oe+9,ve*I+Ae+9);k.push([Z,Dt,xt+2.5,xt,xt*1.1,xt,0,"#28502e"])}}}let C=(se,ve,j)=>r(256,256,(ae,Y)=>{ae.fillStyle="#000",ae.fillRect(0,0,Y,Y);for(let pe=0;pe<ve;pe++)for(let fe=0;fe<se;fe++)u()<j&&(ae.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(u()**1.5*4)],ae.globalAlpha=.35+u()*.65,ae.fillRect((fe+.28)*Y/se,(pe+.26)*Y/ve,Y/se*.44,Y/ve*.5));ae.globalAlpha=1}),T=(se,ve,j,ae)=>new hn({roughness:.9,emissive:"#fff",emissiveMap:C(se,ve,j),emissiveIntensity:ae,..._}),L=new hn({color:"#8b8794",roughness:1,..._}),F=new cn(1,1,1),K=se=>[se,se,L,L,se,se],ie=([se,ve])=>{let j=Math.atan2(se,ve)/Kt;return!!a.boston&&j>-40&&j<-6&&Math.hypot(se,ve)<l(j)+96},ye=(se,ve,j)=>{Te(se,ve,j.filter(Y=>!ie(Y)),!0);let ae=j.filter(ie);ae.close=!0,Te(se,ve,ae,!0)};ye(F,K(T(4,3,.5,.8)),xe),ye(F,K(T(7,11,.34,.6)),Re);{let se=new mn,ve=[-.5,0,.5],j=[.5,0,.5],ae=[.5,0,-.5],Y=[-.5,0,-.5],pe=[-.5,1,0],fe=[.5,1,0];se.setAttribute("position",new kt([ve,j,fe,ve,fe,pe,ae,Y,pe,ae,pe,fe,j,ae,fe,Y,ve,pe].flat(),3)),se.computeVertexNormals(),ye(se,new hn({roughness:.95,..._}),R)}ye(new cr(1,1),new hn({roughness:1,emissive:"#16301c",emissiveIntensity:.5,..._}),k),ce.length&&i.add(new _s(new mn().setFromPoints(ce),new ji({color:"#ffc67a",size:7,map:L_(r),transparent:!0,depthWrite:!1,blending:mi,..._})));{let se=r(528,352,(Y,pe,fe)=>{let Oe=pe/v;Y.fillStyle="#262a36",Y.fillRect(0,0,pe,fe),Y.fillStyle="#39403c",Y.fillRect(w/2*Oe,w/2*Oe,pe-w*Oe,fe-w*Oe),Y.strokeStyle="#5a5d68",Y.lineWidth=6,Y.strokeRect(w/2*Oe,w/2*Oe,pe-w*Oe,fe-w*Oe),Y.fillStyle="rgba(240,205,130,.5)";for(let Ae=0;Ae<12;Ae++)Y.fillRect(Ae*pe/12,-1,pe/26,3),Y.fillRect(-1,Ae*fe/12,3,fe/26);for(let[Ae,$e]of[[0,0],[pe/2,0],[pe/4,0],[pe*.75,0],[0,fe/2]])for(let[lt,xt]of[[0,0],[pe,0],[0,fe],[pe,fe]]){let Z=Y.createRadialGradient(Ae+lt,$e+xt,0,Ae+lt,$e+xt,70);Z.addColorStop(0,"rgba(255,196,120,.55)"),Z.addColorStop(1,"rgba(255,196,120,0)"),Y.fillStyle=Z,Y.fillRect(0,0,pe,fe)}});se.wrapS=se.wrapT=Gn;let ve=new Nn(2640,2640),j=ve.attributes.uv;for(let Y=0;Y<j.count;Y++)j.setXY(Y,j.getX(Y)*2640/v+.5,j.getY(Y)*2640/I+.5);ve.rotateX(-Math.PI/2);let ae=n(ve,new hn({map:se,emissive:"#fff",emissiveMap:se,emissiveIntensity:.35,roughness:1}),!1,!1);ae.rotation.y=p,ae.position.y=-.4}{let se=r(4096,256,(j,ae,Y)=>{j.clearRect(0,0,ae,Y);for(let[pe,fe,Oe]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let Ae=0;Ae<ae;){let $e=Oe*(.4+u()),lt=Y*fe*(.22+u()**2.2*.7*(.35+.65*f)+.08);j.fillStyle=pe,j.fillRect(Ae,Y-lt,$e+1,lt),j.fillStyle="#ffd9a0";for(let xt=0;xt<$e*lt/260;xt++)j.globalAlpha=.25+u()*.6,j.fillRect(Ae+2+u()*($e-4),Y-lt+4+u()*(lt-6),2,2);j.globalAlpha=1,Ae+=$e}}),ve=new It(new tn(1190,1190,150,96,1,!0),new ln({map:se,side:Rn,transparent:!0,alphaTest:.5,fog:!1}));se.wrapS=Gn,se.repeat.x=2,ve.position.y=70,i.add(ve)}return h}var L_=i=>i(64,64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)});function D_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h}){let u=new $t,f=new Vn,d=new X(0,1,0),g=[],S=[],m=200,p=new cn(1,1,1),y=(N,B,J,V=0)=>{let[W,be]=t(B,45*N);return e(W+N*J*Math.SQRT1_2,be-J*Math.SQRT1_2,V)},E=(N,B,J)=>{if(!J.length)return;let V=new Qn(N,B,J.length);return J.forEach(([W,be,Ee,le,nt=0],Pe)=>V.setMatrixAt(Pe,u.compose(W,f.setFromAxisAngle(d,nt),new X(be,Ee,le)))),i.add(V),V},v=(N,B,J,V,W,be,Ee=!0)=>{let le=n(p,be,Ee);return le.scale.set(B,J,V),le.position.copy(N),le.rotation.y=W,le},I=(N,B,J)=>Rs(bn((N-B)/(J-B),0,1)),w=(N,B,J)=>(N*B-J)*Math.SQRT1_2,_=(N,B,J)=>(N*B+J)*Math.SQRT1_2,A=o(256,256,(N,B)=>{N.clearRect(0,0,B,B),N.strokeStyle="rgba(196,203,206,.85)",N.lineWidth=5;for(let J=-8;J<=8;J++)N.beginPath(),N.moveTo(J*32,0),N.lineTo(J*32+B,B),N.stroke(),N.beginPath(),N.moveTo(J*32+B,0),N.lineTo(J*32,B),N.stroke()});A.wrapS=A.wrapT=Gn;let z=new hn({map:A,transparent:!0,side:Lt,depthWrite:!1,roughness:.6,metalness:.2}),P=s("#aeb6ba",{metalness:.5,roughness:.45}),Q=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),ne=(N,B,J,V=.3)=>{let W=[],be=[],Ee=[],le=[];N.slice(0,-1).forEach((Pe,Ce)=>{let Ye=N[Ce+1],He=Pe.distanceTo(Ye),Ge=Math.max(1,Math.round(He/9)),ze=-Math.atan2(Ye.z-Pe.z,Ye.x-Pe.x);W.push([Pe,Ye,Ye.clone().setY(Ye.y+B),Pe.clone().setY(Pe.y+B)]),be.push(He);for(let ke=0;ke<=Ge;ke++)Ee.push([Pe.clone().lerp(Ye,ke/Ge).add(new X(0,B/2,0)),.17,B,.17]);let at=Pe.clone().lerp(Ye,.5);at.y+=B,le.push(new $t().compose(at,new Vn().setFromEuler(new pi(0,ze,Math.atan2(Ye.y-Pe.y,Math.hypot(Ye.x-Pe.x,Ye.z-Pe.z)),"YXZ")),new X(He+.1,V,V)))});let nt=new Qn(p,J,le.length);le.forEach((Pe,Ce)=>nt.setMatrixAt(Ce,Pe)),i.add(nt),n(r(W,Pe=>[0,0,be[Pe]/3,B/3]),z,!1,!1),E(new tn(1,1,1,6),P,Ee)},te=new $t().makeScale(0,0,0),de=N=>{g.forEach(J=>{J.visible=!!N});let B=N&&N.A.clone().sub(N.E).setY(0).normalize();for(let J of S){let V=J.hide?.(N);J.at.forEach((W,be)=>J.m.setMatrixAt(be,(V?V[be]:B&&W.clone().sub(N.E).dot(B)<215)?te:J.was[be])),J.m.instanceMatrix.needsUpdate=!0}},Se=N=>o(256,512,(B,J,V)=>{if(B.clearRect(0,0,J,V),N==="pine"){B.fillStyle="#4b3a2c",B.fillRect(J/2-4,V*.1,8,V*.9);for(let le=V*.04,nt=0;le<V*.86;le+=V*.033,nt++){let Pe=(8+le/V*118)*(.72+a()*.42);for(let Ce of[-1,1])for(let Ye=0;Ye<26;Ye++){let He=a(),Ge=J/2+Ce*He*Pe,ze=le+He*12+(a()-.5)*17;B.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],B.globalAlpha=.9,B.beginPath(),B.ellipse(Ge,ze,5+a()*9,2+a()*3,Ce*.35,0,7),B.fill()}}B.globalAlpha=1;return}let W=N==="birch",be=W?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],Ee=(le,nt,Pe,Ce,Ye,He)=>{let Ge=le+Math.sin(Pe)*Ce,ze=nt-Math.cos(Pe)*Ce;if(B.strokeStyle=be[He>3?0:1],B.lineWidth=Math.max(1.1,Ye),B.lineCap="round",B.beginPath(),B.moveTo(le,nt),B.quadraticCurveTo((le+Ge)/2+(a()-.5)*Ce*.16,(nt+ze)/2,Ge,ze),B.stroke(),!He){if(N==="oak")for(let ke=0;ke<2;ke++)a()<.5&&(B.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],B.fillRect(Ge+a()*6-3,ze+a()*6-3,4,3));return}let at=He>4?2:2+(a()<.55?1:0);for(let ke=0;ke<at;ke++)Ee(Ge,ze,Pe*.82+(ke-(at-1)/2)*(.52+a()*.28)+(a()-.5)*.16,Ce*(.68+a()*.16),Ye*.64,He-1);He>2&&Ee(yn(le,Ge,.6),yn(nt,ze,.6),Pe+(a()<.5?-1:1)*(.6+a()*.35),Ce*.6,Ye*.45,He-2)};Ee(J/2,V,(a()-.5)*.1,V*(W?.3:.27),W?9:15,6)}),Te=(()=>{let N=new Nn(1,1),B=N.clone().rotateY(Math.PI/2),J=Pl([N,B]);return J.translate(0,.5,0),J})(),xe=(N,B,J,V=0)=>{n(new tn(.16,.3,J,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(e(N,B,V+J/2)),n(new Sn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(e(N,B,V+J+.2));let Ee=o(190,100,(Pe,Ce,Ye)=>{for(let He=0;He<13;He++)Pe.fillStyle=He%2?"#f2f2f0":"#b0273a",Pe.fillRect(0,He*Ye/13,Ce,Ye/13+1);Pe.fillStyle="#1f2f63",Pe.fillRect(0,0,Ce*.4,Ye*7/13),Pe.fillStyle="#fff";for(let He=0;He<9;He++)for(let Ge=He%2;Ge<11;Ge+=2)Pe.fillRect(4+Ge*6.4,3.5+He*5.4,2.6,2.6)}),le=new Nn(9.5,5.4,12,1),nt=le.attributes.position;for(let Pe=0;Pe<nt.count;Pe++)nt.setZ(Pe,Math.sin((nt.getX(Pe)+4.7)*1.1)*.4);le.computeVertexNormals(),n(le,new hn({map:Ee,side:Lt,emissive:"#fff",emissiveMap:Ee,emissiveIntensity:.2}),!1,!1).position.copy(e(N+4.95,B,V+J-3.4))};if(l.own===2)return N_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:y,many:E,put:v,run:ne,link:z,pipe:P,yellow:Q,box:p,offOf:w,alongOf:_,later:g,woods:S,paintTree:Se,cross:Te,flagpole:xe}),de;let Re=l.own===3,R=Math.SQRT1_2,k=(N,B={})=>s(N,{side:Lt,...B}),ce=11,ee=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],we=N=>{let B=0;for(;B<ee.length-2&&N>ee[B+1][0];)B++;let[J,V,W]=ee[B],[be,Ee,le]=ee[B+1],nt=I(N,J,be);return[yn(V,Ee,nt),yn(W,le,nt)]},O=(N,B)=>Math.max(ce*I(-B,...we(N)),8*I(-(N+B)*R,31,58)*(1-I((B-N)*R,45,120)))*(1-.72*I(-N,74,126)*I(-B,-40,20)),C=(N,B)=>11*I(Math.max(-N-17,Math.hypot(N,B)-m-7),0,50)*I(B,118,165)*(1-I(N,50,130)),T=(N,B,J=0)=>{let V=O(N,B)-C(N,B)+J-(Re?ce:0),W=-100-B,be=N+12;return Re?e((W-be)*R,(W+be)*R,V):e((N-B)*R,(N+B)*R,V)},L=(N,B)=>Re?[(B-N)*R-12,-100-(N+B)*R]:[(N+B)*R,(B-N)*R],F=(N,B)=>({P:N,turn:B,by:(J,V,W,be=0)=>{let[Ee,le]=t(V,45*J);return N(Ee+J*W*R,le-W*R,be)}}),K=F((N,B,J=0)=>T((N+B)*R,(B-N)*R,J),Re?Math.PI/2:0),ie=F((N,B,J=0)=>T((B-N)*R-12,-100-(N+B)*R,J),Re?0:-Math.PI/2),ye=Re?Math.PI*.75:Math.PI/4,se=(N,B,J)=>{let V=!1;for(let W=0,be=N.length-1;W<N.length;be=W++){let[Ee,le]=N[W],[nt,Pe]=N[be];le>J!=Pe>J&&B<(nt-Ee)*(J-le)/(Pe-le)+Ee&&(V=!V)}return V},ve=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],j=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],ae=(N,B)=>{let J=new Xi(N.map(([be,Ee])=>new X(be,0,Ee))).getPoints(28),V=[],W=[];return J.forEach((be,Ee)=>{let le=J[Math.max(0,Ee-1)],nt=J[Math.min(J.length-1,Ee+1)],Pe=Math.hypot(nt.x-le.x,nt.z-le.z),Ce=-(nt.z-le.z)/Pe*B/2,Ye=(nt.x-le.x)/Pe*B/2;V.push([be.x+Ce,be.z+Ye]),W.unshift([be.x-Ce,be.z-Ye])}),[...V,...W]},Y=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],pe=Y.map((N,B)=>ae(N,B>1?26:21)),fe=Y.map((N,B)=>ae(N,B>1?33:28)),Oe=[271,-36],Ae=(N,B)=>[Oe[0]+N*Math.cos(B*Kt),Oe[1]+N*Math.sin(B*Kt)],$e=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(N,B)=>Ae(86,48-B*8))],lt=[[196,-27],[230,-27],[230,28],[196,28]],xt=[[256,-174],[256,-136],[314,-146],[316,-180]],Z=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],Dt=(N,B)=>{let[J,V]=t(N,B);return[(J+V)*R,(V-J)*R]},At=(N,B)=>{let[J,V]=t(N,B);return[(V-J)*R-12,-100-(J+V)*R]},Zt=(N,B,J=-45,V=45)=>Array.from({length:31},(W,be)=>N(B,yn(J,V,be/30))),Qe=(N,B,J)=>N>0?[B,-J]:[-J,B],Jt=(N,B,J)=>N>0?[J-12,-100-B].map((V,W)=>W?V:-J-12):[B-12,-100+J];{let B=o(2048,2048,(le,nt)=>{let Pe=nt/1040,Ce=(ke,pt)=>{le.beginPath(),ke.forEach((qt,Ve)=>le[Ve?"lineTo":"moveTo"](...qt)),le.closePath(),le.fillStyle=pt,le.fill()},Ye=(ke,pt,qt,Ve,mt,zt,M,q=1.6,_e)=>{for(let he=0;he<ke;he++){let ue=yn(Ve,zt,a()),je=yn(mt,M,a());_e&&!_e(ue,je)||(le.globalAlpha=qt*(.4+a()*.6),le.fillStyle=pt[Math.floor(a()*pt.length)],le.fillRect(ue,je,.5+a()*q,.5+a()*q*.7))}le.globalAlpha=1};le.setTransform(Pe,0,0,Pe,460*Pe,520*Pe),le.fillStyle="#6a5037",le.fillRect(-460,-520,1040,1040),Ye(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),Ce(Z,"#526f30"),Ye(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(ke,pt)=>se(Z,ke,pt));{let[ke,pt]=[-398,-161],qt="#97846f",Ve=(zt,M)=>[ke+(zt+M)*R,pt+(zt-M)*R],mt=(zt,M,q,_e)=>{le.beginPath(),le.arc(zt,M,q,0,6.2832),le.fillStyle=_e,le.fill()};le.save(),Ce([Ve(-6,-6),Ve(240,-6),Ve(240,240),Ve(-6,240)],"rgba(0,0,0,0)"),le.clip(),mt(ke+60,pt,95,qt),le.restore(),Ce([Ve(7,7),Ve(84,7),Ve(84,84),Ve(7,84)],"#526f30"),mt(ke,pt,14,qt),mt(ke+60,pt,9,qt),le.strokeStyle="#efece2",le.lineWidth=.6;for(let zt of[Ve(300,0),Ve(0,300)])le.beginPath(),le.moveTo(ke,pt),le.lineTo(...zt),le.stroke()}Ce([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),Ce([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let ke of[-16,-21.5])Ce([[92,ke],[92,ke-1.6],[199,ke-5.6],[199,ke-3.6]],"rgba(118,104,76,.55)");Ce([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[ke,pt]of[[118,6.5],[165,6]])le.beginPath(),le.arc(ke,-36,pt,0,6.2832),le.fillStyle="#96765f",le.fill();Ye(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),Ye(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),Ce([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),Ye(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),Ce([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let ke of fe)Ce(ke,"#857d6c");for(let[ke,pt]of[...pe.map(qt=>[qt,"#737477"]),[ve,"#77787b"],[j,"#7e7d7b"],[lt,"#85837e"],[$e,"#8f8e8a"],[xt,"#a08a68"]]){Ce(ke,pt);let qt=ke.map(mt=>mt[0]),Ve=ke.map(mt=>mt[1]);Ye(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...qt),Math.min(...Ve),Math.max(...qt),Math.max(...Ve),1,(mt,zt)=>se(ke,mt,zt))}{let ke=(pt,qt,Ve)=>{le.beginPath(),le.arc(...pt,qt,0,6.2832),le.fillStyle=Ve,le.fill()};le.save(),Ce([Ae(-4,0),Ae(86,-45),Ae(110,0),Ae(86,45)],"rgba(0,0,0,0)"),le.clip(),ke(Ae(30,0),40,"#9b8f7d"),le.restore(),ke(Ae(0,0),7,"#9b8f7d"),ke(Ae(32,0),3,"#b3a893"),le.strokeStyle="#f2efe6",le.lineWidth=.7;for(let pt of[-45,45])le.beginPath(),le.moveTo(...Ae(1,pt)),le.lineTo(...Ae(85,pt)),le.stroke()}le.strokeStyle="rgba(240,240,236,.5)",le.lineWidth=.5;for(let ke=-280;ke<-186;ke+=10)le.beginPath(),le.moveTo(253,ke),le.lineTo(235,ke),le.stroke();for(let ke=92;ke<250;ke+=10)le.beginPath(),le.moveTo(ke,-317),le.lineTo(ke,-299),le.stroke();{let ke=le.createLinearGradient(-97,0,-46,0);ke.addColorStop(0,"rgba(106,80,55,1)"),ke.addColorStop(.25,"rgba(106,80,55,1)"),ke.addColorStop(1,"rgba(106,80,55,0)"),le.fillStyle=ke,le.fillRect(-97,-81,52,56),Ye(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let He=ke=>{le.save(),le.beginPath(),[ke(0,0),...Zt(ke,200)].forEach((pt,qt)=>le[qt?"lineTo":"moveTo"](...pt)),le.clip();for(let pt=-45;pt<60;pt++)le.fillStyle=pt&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",le.fillRect(-440,pt*9.5,880,9.5),le.fillRect(pt*9.5,-440,9.5,880);le.restore()},Ge="#4b6b2c",ze="#96765f",at="#6d6e69";Ce([...Zt(Dt,201),Qe(1,200,7),Qe(1,80,14),Qe(1,40,24),Qe(1,0,24),[-24,-14],[-24,0],Qe(-1,40,24),Qe(-1,80,14),Qe(-1,200,7)],Ge),He(Dt),Ce([[-20,-20],[58,-19],...Zt((ke,pt)=>{let[qt,Ve]=t(ke,pt);return[(qt+Ve+50)*R,(Ve+50-qt)*R]},59,-78,78).reverse(),[-19,58]],ze),Ce([[6,6],[64,4],[66,66],[4,64]],Ge);{let[ke,pt]=Dt(50,0);le.beginPath(),le.arc(ke,pt,5.6,0,6.2832),le.fillStyle=ze,le.fill()}Ce([...Zt(At,201),Jt(1,200,24),Jt(1,0,24),Jt(-1,0,20),Jt(-1,60,15),Jt(-1,200,5)],Ge),He(At);{let[ke,pt]=At(43,0);le.beginPath(),le.arc(ke,pt,58,0,6.2832),le.fillStyle=at,le.fill(),Ce([Jt(1,46,24),Jt(1,-8,24),Jt(-1,-8,20),Jt(-1,50,14),[ke,pt]],at)}le.strokeStyle="#efece2",le.lineWidth=.5;for(let[ke,pt]of[[Dt,45],[Dt,-45],[At,45],[At,-45]])le.beginPath(),le.moveTo(...ke(2,pt)),le.lineTo(...ke(200,pt)),le.stroke()});B.anisotropy=8;let J=188,V=1130,W=new Nn(V,V,J,J);W.rotateX(-Math.PI/2);let be=W.attributes.position,Ee=W.attributes.uv;for(let le=0;le<be.count;le++){let nt=be.getX(le)+45,Pe=-be.getZ(le)-12,Ce=T(nt,Pe,-.25);be.setXYZ(le,Ce.x,Ce.y,Ce.z),Ee.setXY(le,bn((nt+460)/1040,.004,.996),bn(1-(Pe+520)/1040,.004,.996))}W.computeVertexNormals(),n(W,new hn({map:B,roughness:1}),!1)}let Tt=k("#1b5a3f",{roughness:.85}),Rt=k("#17181b",{roughness:1}),D=N=>{let B=[];for(let J=-45;J<=45;J+=3)B.push(N.P(...t(m+.3,J)));return B},b=(N,B,J)=>{let V=[],W=(be,Ee)=>N.P(...t(m-.1,be),Ee);for(let be=0;be<6;be++){let Ee=yn(B,J,be/6),le=yn(B,J,(be+1)/6);V.push([W(Ee,.15),W(le,.15),W(le,3.7),W(Ee,3.7)])}n(r(V),Tt,!0)};ne(D(K),4,Q,.4),ne(D(ie),4,Q,.4),b(K,-9,4),b(ie,-10,-.8),b(ie,.4,9),ne([K.by(1,68,19),K.by(1,130,12),K.by(1,m,7),K.P(...t(m+.3,45))],4,Q,.3),ne([K.by(-1,75,19),K.by(-1,140,12),K.by(-1,m,7),K.P(...t(m+.3,-45))],4,P,.22);for(let N of[-1,1])ne([K.by(N,6,25),K.by(N,42,20)],5,P,.2);ne([ie.P(...t(m+.3,45)),ie.by(1,m,25),ie.by(1,60,29)],4,Q,.3),ne([ie.by(1,60,29),ie.by(1,46,24)],5,P,.2),ne([ie.by(1,20,24),ie.by(1,-2,27)],5,P,.2),ne([ie.P(...t(m+.3,-45)),ie.by(-1,m,5),ie.by(-1,76,17)],4,Q,.3),ne([ie.by(-1,76,17),ie.by(-1,49,15)],5,P,.2),ne([ie.by(-1,23,15),ie.by(-1,4,26)],5,P,.2);for(let N of[K,ie])E(new tn(1,1,1,8),s("#f2c81e"),[-1,1].map(B=>[N.P(...t(m+.6,45*B),6),.3,12,.3]));let Me=(N,B,J,V,W)=>{ne([N.by(-1,4,26),N.P(-B,J),N.P(B,J),N.by(1,4,26)],V,P,.2),n(r([[N.P(-B,J,V),N.P(B,J,V),N.P(B,J+4,V+3.5),N.P(-B,J+4,V+3.5)]],()=>[0,0,9,2]),z,!1,!1),n(r([[N.P(-W,J+.3,.1),N.P(W,J+.3,.1),N.P(W,J+.3,4.6),N.P(-W,J+.3,4.6)]]),Rt,!0)};Me(K,14,-25,13,11),Me(ie,17,-24,14,17);{let N=K,B=(W,be,Ee,le,nt,Pe,Ce)=>{let Ye=N.P(W,be,0);return Ye.y=N.P(W,-45,0).y+Ee,v(Ye,le,nt,Pe,N.turn,Ce)};B(2,-45,4.6,10,9.6,8,s("#23914c")),B(2,-45,9.7,11.4,.6,9.6,s("#17633a")),B(2,-40.9,6.4,5,3,.25,s("#1a743c")),B(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let J=[],V=[N.by(-1,46,28),N.by(-1,8,32),N.P(-15,-30),N.P(15,-30),N.by(1,8,32),N.by(1,40,28)];V.slice(0,-1).forEach((W,be)=>{let Ee=V[be+1],le=W.distanceTo(Ee),nt=Math.atan2(-(Ee.z-W.z),Ee.x-W.x);for(let Pe=0;Pe<le;Pe+=1.75)for(let Ce=0;Ce<3;Ce++)J.push([W.clone().lerp(Ee,(Pe+Ce%2*.8)/le).setY(Re?-ce+.5+Ce*.95:.5+Ce*.95),1.9+a()*.8,1.1,1.5,nt+a()*.25])}),E(new Wi(.62,0),s("#74757a",{flatShading:!0}),J)}let qe=(()=>{let N=o(256,256,(B,J,V)=>{B.fillStyle="#27315c",B.fillRect(0,0,J,V);for(let W=0;W<V;W+=16)B.fillStyle="rgba(0,0,12,.4)",B.fillRect(0,W,J,2.6),B.fillStyle="rgba(255,255,255,.05)",B.fillRect(0,W+3,J,3)});return new hn({map:N,roughness:.75,side:Lt})})(),De=k("#f1f1ec",{roughness:.6}),st=s("#8b8a86");{let N=ie,B=-2,J=-36,V=9.6,W=5.2,be=Ce=>(Ce&&g.push(Ce),Ce),Ee=(Ce,Ye,He,Ge,ze,at,ke)=>be(v(N.P(Ce,Ye,He),Ge,ze,at,N.turn,ke)),le=s("#4f6fae",{roughness:.8}),nt=s("#8a7660"),Pe=(Ce,Ye,He)=>N.P(B+Ce,J+Ye,He);Ee(B,J,.5,20,1,11,st),Ee(B,J,4.4,19,7.4,10.2,le);for(let Ce of[-1,1])Ee(B+Ce*6.4,J+W+.1,4.6,5.4,6.4,.3,s("#456099"));Ee(B,J+W+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),Ee(B,J,8.2,19.5,.4,10.7,s("#1c2446"));{let Ge=[[Pe(-V,W,8.3),Pe(V,W,8.3),Pe(V,W,19),Pe(-V,W,19)],[Pe(V,-W,8.3),Pe(-V,-W,8.3),Pe(-V,-W,17.4),Pe(V,-W,17.4)],...[-1,1].map(at=>[Pe(at*V,-W,8.3),Pe(at*V,W,8.3),Pe(at*V,W,19),Pe(at*V,-W,17.4)])];be(n(r(Ge,at=>at<2?[0,0,1.4,1]:[0,0,.8,1]),qe,!0));let ze=(at,ke,pt)=>Pe(at,ke,pt+(ke+W)/(2*W)*(19-17.4)+17.4);be(n(r([[ze(-V-.9,W+1.4,.95),ze(V+.9,W+1.4,.95),ze(V+.9,-W-3.4,.95),ze(-V-.9,-W-3.4,.95)]]),k("#4a4d50"),!0)),be(n(r([[ze(-V-.9,W+1.4,-.35),ze(V+.9,W+1.4,-.35),ze(V+.9,W+1.4,.95),ze(-V-.9,W+1.4,.95)],[ze(-V-.9,-W-3.4,-.1),ze(V+.9,-W-3.4,-.1),ze(V+.9,-W-3.4,.95),ze(-V-.9,-W-3.4,.95)],...[-1,1].map(at=>[ze(at*(V+.9),-W-3.4,-.1),ze(at*(V+.9),W+1.4,-.35),ze(at*(V+.9),W+1.4,.95),ze(at*(V+.9),-W-3.4,.95)]),[ze(-V-.9,W+1.4,-.1),ze(V+.9,W+1.4,-.1),ze(V+.9,-W-3.4,-.1),ze(-V-.9,-W-3.4,-.1)]]),De,!0))}for(let Ce of[-1,1])Ee(B+Ce*3.75,J+W+.15,15.6,6.6,4.4,.25,s("#1f2850")),Ee(B+Ce*7.15,J+W+.2,15.6,.25,4.5,.3,De),Ee(B+Ce*9.45,J+W+.1,13.6,.3,10.4,.3,De),Ee(B+Ce*3.75,J+W+.22,13.3,6.8,.2,.3,De);Ee(B,J+W+.22,15.6,.55,4.8,.35,s("#e9e4c9")),Ee(B,J+W+.2,11.2,9.4,2.4,.25,De);{let qt=function(Ve){be(E(p,nt,Ve))},Ce=-V-2.7,Ye=[],He=(Ve,mt,zt,M,q,_e)=>Ye.push([Pe(Ve,mt,zt),M,q,_e,N.turn]);He(Ce,2.2,8.4,5.2,.35,6.2);for(let Ve of[Ce-2.4,Ce+2.4])for(let mt of[5,-.7])He(Ve,mt,4.2,.4,8.4,.4);for(let[Ve,mt,zt,M]of[[Ce,5.1,5.2,.25],[Ce-2.5,2.2,.25,6]]){He(Ve,mt,11.7,zt,.3,M),He(Ve,mt,9.2,zt,.2,M);let q=8;for(let _e=0;_e<=q;_e++)He(Ve+(zt>1?(_e/q-.5)*zt:0),mt+(M>1?(_e/q-.5)*M:0),10.2,.16,3,.16)}let Ge=11,ze=-1,at=.98,ke=8.4/Ge;for(let Ve=0;Ve<Ge;Ve++){let mt=ze-Ve*at,zt=8.4-(Ve+1)*ke;He(Ce,mt,zt+.1,4.2,.2,1.1),He(Ce-2.2,mt,zt+1.75,.16,3.4,.16),He(Ce+2.2,mt,zt+1.75,.16,3.4,.16)}qt(Ye);let pt=[];for(let Ve of[Ce-2.2,Ce+2.2])for(let[mt,zt]of[[3.45,.3],[.1,.7]])pt.push([Pe(Ve,ze+.5,8.4+mt-.4),Pe(Ve,ze-Ge*at+.4,mt),Pe(Ve,ze-Ge*at+.4,mt+zt),Pe(Ve,ze+.5,8.4+mt+zt-.4)]);be(n(r(pt),k("#8a7660"),!0)),Ee(B-V-.1,J+1.6,11.9,.25,6.6,3,De)}}let rt=o(512,128,(N,B,J)=>{N.fillStyle="#d3ad77",N.fillRect(0,0,B,J);for(let V=0;V<170;V++){N.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,N.lineWidth=1+a()*2;let W=a()*J;N.beginPath(),N.moveTo(0,W),N.bezierCurveTo(B*.3,W+a()*14-7,B*.6,W+a()*14-7,B,W),N.stroke()}N.fillStyle="rgba(70,40,15,.45)";for(let V=0;V<8;V++)N.fillRect(V*64,0,1.8,J)}),Be=new hn({map:rt,roughness:.85,side:Lt}),Ie=k("#4b372b"),Ke=k("#4a4d50"),yt=s("#c59d64"),H=(N,B,J,V,W,be,Ee,le,nt)=>{let Pe=W+be,Ce=Math.PI/2-B*Math.PI/4+N.turn,Ye=(Ve,mt,zt)=>N.by(B,Ve,mt,zt),He=(Ve,mt,zt,M,q,_e,he=_e)=>[Ye(Ve,zt,q),Ye(mt,M,q),Ye(mt,M,he),Ye(Ve,zt,_e)],Ge=qe,ze=Ee?1:0,at=(J+V)/2,ke=V-J;n(r([He(J,V,Pe,Pe,ze,7.9),He(J,J,W,Pe,ze,9,7.9),He(V,V,W,Pe,ze,9,7.9)],Ve=>Ve?[0,0,.5,1]:[0,0,3,1]),Ge,!0),n(r([He(J+.2,V-.2,Pe-.15,Pe-.15,ze,7.8),He(J+.15,J+.15,W+.5,Pe,ze,8.8,7.8),He(V-.15,V-.15,W+.5,Pe,ze,8.8,7.8)],Ve=>Ve?[0,0,.5,1]:[0,0,1,1]),Ee?Ie:Be,!1),Ee&&v(Ye(at,(W+Pe)/2,.5),ke,1,be,Ce,st),n(r([[Ye(J-1,W-1.8,9.9),Ye(V+1,W-1.8,9.9),Ye(V+1,Pe+1,8.1),Ye(J-1,Pe+1,8.1)]]),Ke,!0),n(r([He(J-1,V+1,W-1.85,W-1.85,8.8,9.95),He(J-1.05,J-1.05,W-1.8,Pe+1,9.1,9.95,8.15).map((Ve,mt)=>mt===1?Ye(J-1.05,Pe+1,7.3):Ve),He(V+1.05,V+1.05,W-1.8,Pe+1,9.1,9.95,8.15).map((Ve,mt)=>mt===1?Ye(V+1.05,Pe+1,7.3):Ve),He(J-1,V+1,Pe+1.05,Pe+1.05,7.4,8.15)]),De,!1);let pt=[],qt=s("#24272b");for(let Ve=0;Ve<5;Ve++)pt.push([Ye(yn(J+.3,V-.3,Ve/4),W,4.5),Ve%4?.35:.8,9,Ve%4?.35:.8,Ce]);if(E(p,De,pt.filter((Ve,mt)=>!(mt%4)||!Ee)),Ee&&E(p,qt,pt.filter((Ve,mt)=>mt%4)),Ee||E(p,De,[J,V].map(Ve=>[Ye(Ve,Pe,4),.8,8,.8,Ce])),v(Ye(at,Pe-1.6,ze+1.6),ke-2,.3,1.5,Ce,Ee?s("#4a608c"):yt),v(Ye(at,Pe-.5,ze+2.9),ke-2,1.2,.3,Ce,Ee?s("#4a608c"):yt),nt&&(n(r([He(V-5,V,W-.1,W-.1,0,9)],()=>[0,0,.5,1]),qe,!0),n(r([He(V-4.9,V-.1,W+.1,W+.1,0,8.9)],()=>[0,0,.3,1]),Be,!1),E(p,De,[[Ye(V-5,W-.1,4.5),.5,9,.5,Ce]])),n(r([He(J,V-(nt?9:5),W,W,0,Ee?6:nt?8.6:3.8)],()=>[0,0,ke/3,1.6]),z,!1,!1),Ee){let Ve=[],mt=[];for(let he of[-.3,0,.3])for(let ue of[Pe+.1,Pe-.3])Ve.push([Ye(at+he*ke,ue,6.2),2.9,1.7,.25,Ce]),mt.push([Ye(at+he*ke,ue+(ue>Pe?.1:-.1),6.2),2.3,1.1,.3,Ce]);E(p,De,Ve),E(p,s("#2b3440"),mt),n(new tn(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(Ye(B<0?V-2.4:J+2.4,W+3,2.5));let M=o(512,64,(he,ue,je)=>{he.fillStyle="#f4f5f2",he.fillRect(0,0,ue,je),he.fillStyle="#27407c",he.font="bold 50px Arial",he.textAlign="center",he.textBaseline="middle",[...le].forEach((_t,ot)=>he.fillText(_t,ue/2+(ot-(le.length-1)/2)*50,je/2+3))}),q=W-2,_e=(he,ue)=>Ye(at-B*he,q,ue);n(r([[_e(-4.4,8.75),_e(4.4,8.75),_e(4.4,9.95),_e(-4.4,9.95)]],()=>[0,0,1,1]),new hn({map:M,side:Lt}),!1,!1)}};H(K,1,42,68,18,10,!1,"",!0),H(K,-1,46,74,18,10,!1),H(ie,1,21,45,24,10,!0,"VISITORS"),H(ie,-1,24,48,15,10,!0,"HOME");let Ne=(N,B)=>E(p,B,N.flatMap(([J,V])=>{let W=(be,Ee,le)=>J.clone().add(new X(be*Math.cos(V)+le*Math.sin(V),Ee,-be*Math.sin(V)+le*Math.cos(V)));return[[W(0,2.5,0),6.4,.25,2.6,V],[W(0,1.5,2.4),6.4,.2,.9,V],[W(0,1.5,-2.4),6.4,.2,.9,V],[W(-2,1.2,0),.3,2.4,3.6,V],[W(2,1.2,0),.3,2.4,3.6,V]]}));Ne([[ie.by(-1,14,27),ye],[ie.by(1,10,35),ye+.8],[T(133,-25.5),ye],[T(144,-26),ye]],s("#2b56a8")),Ne([[ie.by(-1,58,24),ye],[T(155,-26.5),ye],[T(214,-20),ye],[T(214,23),ye]],s("#6b5a49"));{let J=Math.cos(ye+Math.PI/2),V=Math.sin(ye+Math.PI/2),W=T(140,-76),be=(Ve,mt,zt)=>new X(W.x+Ve*J+zt*V,W.y+mt,W.z-Ve*V+zt*J),Ee=[],le=["#77736c","#8a857b","#625f5a","#7f7566"].map(Ve=>s(Ve,{flatShading:!0})),nt=[[],[],[],[]],Pe=ye+Math.PI/2;v(be(0,1.35,0),6,2.9,3.5,Pe,s("#4a4742"));for(let Ve=0;Ve<5;Ve++){let mt=.28+Ve*.6,zt=Ve%2*.55;for(let M of[-1,1]){for(let q=-3.2+zt;q<3.3;q+=1.08)nt[Math.floor(a()*4)].push([be(q+a()*.2,mt,M*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,Pe+a()*.2-.1]);for(let q=-1.5+zt;q<1.6;q+=1.05)nt[Math.floor(a()*4)].push([be(M*(3.12+a()*.22),mt,q),.7,.56+a()*.1,.95+a()*.25,Pe+a()*.2-.1])}}nt.forEach((Ve,mt)=>E(new Wi(.62,0),le[mt],Ve.map(([zt,M,q,_e,he])=>[zt,M,q,_e,he])));let Ce=13,Ye=Array.from({length:Ce},(Ve,mt)=>{let zt=mt/Ce*6.2832,M=.9+a()*.2;return[Math.cos(zt)*5.3*M,Math.sin(zt)*3.2*M]}),He=[],Ge=(Ve,mt,zt)=>Ye.map(([M,q],_e)=>be(M*Ve,mt+Math.sin(_e*2.3+zt)*.08,q*Ve)),ze=Ge(.9,2.85,0),at=Ge(1,3.3,1),ke=Ge(.97,3.85,2),pt=Ge(.6,4.02,3),qt=be(0,4.05,0);for(let Ve=0;Ve<Ce;Ve++){let mt=(Ve+1)%Ce;He.push([ze[mt],ze[Ve],at[Ve],at[mt]],[at[mt],at[Ve],ke[Ve],ke[mt]],[ke[mt],ke[Ve],pt[Ve],pt[mt]],[pt[mt],pt[Ve],qt,qt],[ze[Ve],ze[mt],be(0,2.85,0),be(0,2.85,0)])}n(r(He),k("#8b8a84",{flatShading:!0}),!0)}v(T(272,58,2.8),9,4.6,6,ye-.3,s("#b3282a")),v(T(272,58,5.3),9.4,.4,6.4,ye-.3,s("#2a2c30"));{let N=[];for(let W=-48;W<106;W+=6)N.push([T(W,-60.5,.3),5.8,1.5,1.6,ye]);E(p,s("#86857f"),N);let[B,J]=[177,-51];v(T(B,J,4),20,8.4,8,ye,s("#d9d8cd"));let V=[];for(let W=-9;W<=9;W++)for(let be of[-4.05,4.05])V.push([T(B+W,J+be,4),.25,7.8,.2,ye]);E(p,s("#bfbeb2"),V)}ne([[198,-44],[150,-44],[104,-43],[103,-25]].map(([N,B])=>T(N,B)),8,P,.2);{let N=n(new Sn(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);N.scale.set(1,.13,1),N.position.copy(T(118,-36,-.15)),E(p,s("#f2efe6"),[[T(118,-36,.5),.45,.16,1.9,ye],[T(165,-36,.06),1.4,.2,1.4,ye+Math.PI/4]])}{let N=new Cn,B=s("#1f5a3a",{roughness:.8}),J=s("#eef0ea",{roughness:.6}),V=o(256,128,(Ce,Ye,He)=>{Ce.fillStyle="#6f7376",Ce.fillRect(0,0,Ye,He);for(let Ge=0;Ge<12;Ge++)for(let ze=-1;ze<18;ze++)Ce.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,Ce.fillRect(ze*16+Ge%2*8,Ge*He/12,15,He/12-1)}),W=new hn({map:V,roughness:.95,side:Lt});N.position.copy(T(213,4)),N.rotation.y=(Re?Math.PI/2:0)-Math.PI/4,i.add(N);let be=(Ce,Ye,He,Ge,ze,at,ke)=>{let pt=new It(p,ke);return pt.scale.set(Ce,Ye,He),pt.position.set(Ge,ze,at),pt.castShadow=pt.receiveShadow=!0,N.add(pt),pt};be(22,9,11,0,4.5,-1,B);for(let Ce of[-10.8,10.8])be(.9,9,.9,Ce,4.5,7.2,J),be(.7,9,.7,Ce,4.5,4.5,J);be(10.5,4.6,.3,.6,5.6,4.6,J),be(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let Ce=1;Ce<6;Ce++)be(9.7,.08,.35,.6,3.7+Ce*.63,4.75,s("#b9bab3"));be(11.4,.35,1.6,.6,3.3,5.2,J),be(2.2,2.6,.3,-7.8,5.6,4.6,J),be(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let Ce=0;Ce<4;Ce++)be(2.2,.6,.2,8.6,7.2-Ce*.85,4.6,J);let Ee=(Ce,Ye,He)=>new X(Ce,Ye,He),le=new It(r([[Ee(-12.2,9.1,8.6),Ee(12.2,9.1,8.6),Ee(12.2,13,-1),Ee(-12.2,13,-1)],[Ee(-12.2,13,-1),Ee(12.2,13,-1),Ee(12.2,9.1,-8),Ee(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),W);le.castShadow=!0,N.add(le),be(24.6,.8,.4,0,8.9,8.6,J);for(let Ce of[-11.05,11.05]){let Ye=new It(r([[Ee(Ce,9,7.6),Ee(Ce,9,-7),Ee(Ce,12.8,-1),Ee(Ce,12.8,-.9)]]),k("#1f5a3a"));N.add(Ye)}for(let Ce of[13,21.4]){let Ye=new It(new tn(1,1,3,10),s("#191b1e"));Ye.position.set(Ce,1.5,2.6),N.add(Ye)}let nt=[],Pe=(Ce,Ye,He,Ge,ze)=>{for(let at=0;at<ze;at++)nt.push([T(yn(Ce,He,at/(ze-1)),yn(Ye,Ge,at/(ze-1)),.7),3.4,1.7,1.8,ye+a()*.3])};Pe(203,-28,228,-28,5),Pe(230,-22,230,24,7),Pe(203,29,228,29,5),E(p,s("#5d5e60"),nt)}xe(...(N=>[N.x,-N.z])(K.P(...t(m+4,-3.7))),34,K.P(...t(m+4,-3.7)).y),n(new tn(.14,.22,30,7),P,!1).position.copy(ie.P(...t(m+7,1),15));{let N=[],B=[];for(let[Ge,ze]of[[-17,24],[-26,14]]){let at=ke=>-ke*Kt+ie.turn;for(let ke=0;ke<5;ke++){let pt=qt=>{let[Ve,mt]=t(m+9+ke*2.3,Ge);return ie.P(Ve+qt*Math.cos(Ge*Kt),mt-qt*Math.sin(Ge*Kt),1.2+ke*1.2)};N.push([pt(0),ze,.28,1.4,at(Ge)]);for(let qt of[-ze/2+.2,0,ze/2-.2]){let Ve=pt(qt),mt=1.2+ke*1.2;Ve.y-=mt/2,B.push([Ve,.2,mt,.2,at(Ge)])}}}E(p,s("#b9bec2",{metalness:.4,roughness:.4}),N),E(p,s("#6f767b"),B);let[J,V]=t(m+15,4),W=[];for(let Ge=0;Ge<16;Ge++){let ze=Ge/16*6.283;W.push([ie.P(J+Math.cos(ze)*9,V+Math.sin(ze)*7,.5),2.6,1.8,2,a()*3])}E(new Wi(.6,0),s("#8b8984",{flatShading:!0}),W),E(new Sn(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([Ge,ze,at])=>[ie.P(J+Ge,V+ze,at*.6),at,at,at]));let be=(Ge,ze,at)=>ie.by(1,Ge,ze,at),Ee=[],le=[],nt=Math.PI/4+ie.turn;for(let[Ge,ze,at,ke]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])Ee.push([be(Ge,at,0),be(ze,ke,0),be(ze,ke,11),be(Ge,at,11)]);Ee.push([be(100,45,11),be(168,45,11),be(168,59,11),be(100,59,11)]),n(r(Ee,Ge=>Ge===2||Ge===3?[0,0,5,4]:[0,0,22,Ge===4?5:4]),z,!1,!1);for(let Ge of[100,117,134,151,168]){for(let ze of[45,59])le.push([be(Ge,ze,5.5),.3,11,.3,nt]);le.push([be(Ge,52,11),.3,.3,14,nt])}for(let Ge of[45,59])le.push([be(134,Ge,11),68,.3,.3,nt]);E(p,P,le);let Pe=s("#e0a92a"),Ce=s("#2f62b5"),Ye=s("#b8402f"),He=(Ge,ze,at,ke,pt,qt,Ve,mt=0)=>v(T(Ge,ze,at),ke,pt,qt,ye+mt,Ve);for(let Ge of[268,288]){He(Ge,-154,5,.6,10,.6,Ce);for(let ze of[-1,1]){let at=He(Ge,-154+ze*2,5,.45,10.6,.45,Ce);at.rotation.order="YXZ",at.rotation.x=ze*.38}}He(278,-154,10,21,.5,.5,Ce);for(let Ge of[274,282])He(Ge,-154,2,2,.3,1,s("#22252a")),He(Ge,-154,6,.1,8,.1,P);He(302,-157,5,8,.5,8,Pe);for(let[Ge,ze]of[[298,-161],[306,-161],[298,-153],[306,-153]])He(Ge,ze,5.5,.6,11,.6,Ce);He(302,-157,11.2,9.4,.6,9.4,Ye);{let Ge=He(293,-157,2.7,12,.3,3,Pe);Ge.rotation.order="YXZ",Ge.rotation.z=.46;for(let ze of[-1.5,1.5]){let at=He(293,-157+ze,3,12,.9,.2,Ye);at.rotation.order="YXZ",at.rotation.z=.46}He(308,-157,2.8,.3,5.6,2.6,Ce)}for(let[Ge,ze]of[[259,-214],[259,-206],[279,-6]])v(T(Ge,ze,4),4,8,4,ye,s("#2f7a4b")),v(T(Ge,ze,8.2),4.4,.5,4.4,ye,s("#e9ecea"));ne([Ae(26,72),...Array.from({length:13},(Ge,ze)=>Ae(85,48-ze*8)),Ae(26,-72)].map(([Ge,ze])=>T(Ge,ze)),3.4,Q,.35),ne([Ae(18,84),Ae(-9,40),Ae(-9,-40),Ae(18,-84)].map(([Ge,ze])=>T(Ge,ze)),8,P,.2),E(p,s("#fff"),[Ae(50,-45),Ae(70.7,0),Ae(50,45)].map(([Ge,ze])=>[T(Ge,ze,.15),1.3,.25,1.3,ye]))}{let[N,B]=[-398,-161],J=s("#3d4348"),V=s("#b9ad97"),W=Re?0:-Math.PI/2;for(let be of[-1,1])v(T(N+14,B+be*62,3.6),30,7.2,9,W+be*Math.PI/4*-1+Math.PI/4*1,V),v(T(N+14,B+be*62,7.6),33,.8,12,W+be*Math.PI/4*-1+Math.PI/4,J);ne([T(N+6,B-40),T(N-22,B-14),T(N-22,B+14),T(N+6,B+40)],16,P,.3),E(p,s("#fff"),[[N+127,B],[N+64,B-64],[N+64,B+64]].map(([be,Ee])=>[T(be,Ee,.2),1.4,.3,1.4,ye]))}{let N=Re?K:ie,B=o(512,Re?300:256,(He,Ge,ze)=>{He.fillStyle="#f4f5f2",He.fillRect(0,0,Ge,ze);let at=Re?74:8;He.fillStyle="#2446a4",He.fillRect(8,at,Ge-16,ze-at-8),He.textAlign="center",He.font="bold 40px Arial",He.fillStyle="#f4f5f2",He.fillText("HOME",92,at+46),He.fillText("GUEST",Ge-96,at+46),He.font="bold 30px Arial",He.fillText("INN",256,at+140);for(let[ke,pt]of[["BALL",96],["STRIKE",256],["OUT",Ge-96]])He.fillText(ke,pt,ze-44);He.fillStyle="#15181c",He.fillRect(48,at+58,88,66),He.fillRect(Ge-140,at+58,88,66),He.fillRect(232,at+24,48,78)}),[J,V,W,be,Ee]=Re?[123,20,15,8.8,12]:[168,22,14,7,17],le=N.by(-1,J,V,Ee),nt=new Cn,Pe=s(Re?"#6a5a48":"#3b3a3c");nt.position.copy(le),nt.lookAt(N.P(0,30,Ee-3));let Ce=new It(p,s("#83898d")),Ye=new It(new Nn(W,be),new ln({map:B,color:"#c9c9c9"}));Ce.scale.set(W+.4,be+.4,.8),Ce.castShadow=!0,Ye.position.z=.45,nt.add(Ce,Ye);for(let He of[-W*.25,W*.25]){let Ge=new It(p,Pe);Ge.scale.set(1.1,Ee,.9),Ge.position.set(He,-Ee/2-1,-.7),nt.add(Ge)}i.add(nt)}let We=["oak","oak","bare","bare","bare","birch","pine","pine"].map(N=>({k:N,l:[],m:new ln({map:Se(N),alphaTest:.32,side:Lt,color:N==="pine"?"#b9c5b2":"#cfcdca"})})),tt=(N,B,J,V)=>[[0,0],[V,0],[-V,0],[0,V],[0,-V]].some(([W,be])=>se(N,B+W,J+be)),ct=(N,B,J,V)=>{let W=Math.hypot(N,B),be=Math.atan2(N,B)/Kt,Ee=w(1,N,B),le=w(-1,N,B),nt=_(1,N,B),Pe=_(-1,N,B);return Math.abs(be)<=47&&W<m+9||nt>-34&&nt<m+12&&Ee>-2&&Ee<J(nt)||Pe>-34&&Pe<m+12&&le>-2&&le<V(Pe)||W<52},ht=(N,B)=>{if([ve,lt].some(W=>tt(W,N,B,5))||tt(j,N,B,12)||fe.some(W=>tt(W,N,B,6))||[$e,xt,Z].some(W=>tt(W,N,B,4))||N>150&&N<200&&B<-24&&B>-96||N>-64&&N<200&&B<-20&&B>-104||ct((N-B)*R,(N+B)*R,()=>30,W=>W<78?36:W<130?27:12))return!0;let J=-100-B,V=N+12;return!!ct((J-V)*R,(J+V)*R,W=>W>88&&W<176?66:40,()=>30)},Ct=T(45,-12),Xe=(N,B,J,V,W)=>{let be=W??(V?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),Ee=be>5?.48:.7;We[be].l.push([T(N,B,-.5),J*Ee,J,J*Ee,a()*6])};for(let N=-500;N<560;N+=10)for(let B=-520;B<460;B+=10){let J=N+a()*9,V=B+a()*9,W=T(J,V),be=C(J,V);if(be>.1&&be<7.5||Math.hypot(W.x-Ct.x,W.z-Ct.z)>432||ht(J,V))continue;let Ee=[[34,0],[-34,0],[0,34],[0,-34]].some(([nt,Pe])=>ht(J+nt,V+Pe));if(a()>(Ee?.97:.46))continue;let le=a()<(V<-230&&J<40&&J>-110?.75:V<-100?.3:.24);Xe(J,V,(le?50:43)*(.72+a()*.5),le)}for(let[N,B,J,V]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])Xe(N,B,J,V>5,V);let Ht=[[0,0]];for(let N of[70,130,196])for(let B=-45;B<=45;B+=7.5)Ht.push(t(N,B));for(let N of[-1,1])Ht.push([N*62,26],[N*40,6]);let St=(N,B,J)=>{let V=N.x,W=-N.z,be=Math.atan2(B.x-V,-B.z-W),Ee=Ht.map(([nt,Pe])=>[Math.atan2(nt-V,Pe-W),Math.hypot(nt-V,Pe-W)]),le=(nt,Pe)=>Math.abs(((nt-Pe)/Kt+540)%360-180);return J.map(([nt,Pe,Ce])=>{let Ye=nt.x-V,He=-nt.z-W,Ge=Math.hypot(Ye,He),ze=Math.atan2(Ye,He);if(Ge<120&&le(ze,be)<85||Ge<Pe*.9)return!0;let at=Math.atan(Pe*.5/Ge)/Kt+1.5;return Ee.some(([ke,pt])=>Ge<pt&&le(ze,ke)<at&&N.y*(1-Ge/pt)<nt.y+Ce*.97)})},ft=[[e(0,Re?-106:-124,Re?47:54),e(0,66)],[e(0,-62,31),e(0,105)]];for(let N of We)N.l.sort((B,J)=>B[0].lengthSq()-J[0].lengthSq());for(let N of We){let B=E(Te,N.m,N.l);B&&(B.renderOrder=1,B.frustumCulled=!1,S.push({m:B,hide:(J=>V=>V?St(V.E,V.A,N.l):J??=ft.map(([W,be])=>St(W,be,N.l)).reduce((W,be)=>W.map((Ee,le)=>Ee||be[le])))(null),at:N.l.map(J=>J[0]),was:N.l.map((J,V)=>{let W=new $t;return B.getMatrixAt(V,W),W})}))}{let N=o(4096,256,(J,V,W)=>{J.clearRect(0,0,V,W);for(let[be,Ee,le]of[[100,.92,.5],[160,.74,.22]]){for(let nt=0;nt<be;nt++){let Pe=W*Ee*(.72+a()*.28),Ce=a()*V;J.drawImage(We[a()<.3?6:Math.floor(a()*5)].m.map.image,Ce-Pe*.36,W-Pe,Pe*.72,Pe)}J.globalCompositeOperation="source-atop",J.fillStyle=`rgba(170,162,158,${le})`,J.fillRect(0,0,V,W),J.globalCompositeOperation="source-over"}});N.wrapS=Gn;let B=new It(new tn(465,465,86,72,1,!0),new ln({map:N,side:Rn,transparent:!0,alphaTest:.3}));N.repeat.x=2,B.position.set(Ct.x,Re?31:40,Ct.z),i.add(B)}{let N=o(256,128,(J,V,W)=>{J.clearRect(0,0,V,W);for(let be=0;be<230;be++){let Ee=V*(.5+(a()-.5)*.5),le=(Ee-V/2)/V*2.4+(a()-.5)*.8,nt=W*(.35+a()*.6);J.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],J.lineWidth=1+a()*1.8,J.beginPath(),J.moveTo(Ee,W),J.quadraticCurveTo(Ee+le*nt*.3,W-nt*.6,Ee+le*nt*.8,W-nt),J.stroke(),a()<.5&&(J.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],J.fillRect(Ee+le*nt*.7,W-nt*.9,5,4))}}),B=[];for(let J=-330;J<420;J+=8)for(let V=-400;V<340;V+=8){let W=J+a()*7,be=V+a()*7,Ee=Math.hypot(W-(Re?0:60),be-(Re?-190:60));if(Ee>330||ht(W,be)||a()>(Ee<210?.85:.3))continue;let le=4+a()*5;B.push([T(W,be,-.3),le*1.9,le,le*1.9,a()*6])}E(Te,new ln({map:N,alphaTest:.4,side:Lt,color:"#c9bda9"}),B)}{let N=o(512,128,(V,W,be)=>{V.clearRect(0,0,W,be);for(let Ee=0;Ee<900;Ee++){let le=a()*W,nt=be*(.25+a()*.6);V.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],V.lineWidth=1+a()*1.6,V.beginPath(),V.moveTo(le,be),V.quadraticCurveTo(le+a()*14-7,be-nt*.6,le+a()*34-17,be-nt),V.stroke()}}),B=[],J=(V,W)=>V.slice(0,-1).forEach((be,Ee)=>{let le=V[Ee+1];B.push([be,le,le.clone().setY(le.y+W),be.clone().setY(be.y+W)])});N.wrapS=Gn;for(let V of[5,12,20]){let W=[];for(let be=-45;be<=9;be+=3)W.push(K.P(...t(m+V+a()*2,be)));J(W,5+V*.2)}for(let V of[13,21,30]){let W=[];for(let be=80;be<=206;be+=9)W.push(K.by(-1,be,(be<130?8:0)+V+a()*3));J(W,5+V*.14)}for(let V of[5,12]){let W=[];for(let be=26;be<=45;be+=3)W.push(ie.P(...t(m+V,be)));J(W,5+V*.2)}n(r(B,V=>[V*.31,0,V*.31+.31,1]),new ln({map:N,alphaTest:.35,side:Lt,color:"#ded3c0"}),!1,!1)}let Nt=Re?ie:K;for(let N of Re?[-1,1]:[1])for(let B=78;B<(Re?170:104);B+=7+a()*12)h.push(Nt.by(N,B,(Re&&N>0?34:24)+a()*4));for(let N=0;N<7;N++)h.push(T(201-a()*1.5,-12+N*4+a()*2));for(let N=0;N<9;N++)h.push(T(66+N*4.4+a()*3,Re?-66-a()*6:-46-a()*10));return de.thin=N=>{for(let B of S)B.m.count=Math.ceil(B.at.length*(.25+.75*N))},de}function N_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:u,put:f,run:d,link:g,pipe:S,yellow:m,box:p,offOf:y,alongOf:E,later:v,woods:I,paintTree:w,cross:_,flagpole:A}){let z=[21.8,230.5],P=74/99.6,Q=-66.6/99.6,ne=(C,T,L=0)=>e(z[0]+P*C-Q*T,z[1]+Q*C+P*T,L),te=(C,T)=>(C-z[0])*-Q+(T-z[1])*P,de=Math.atan2(-Q,P)*-1,Se=(C,T)=>{let L=Math.atan2(C,T)/Kt,F=Math.hypot(C,T);return L>-46&&L<-9&&F>207+Math.max(0,L+20)*1.6&&F<330&&te(C,T)<-13},Te=(C,T={})=>s(C,{side:Lt,...T});{let L=new Nn(1300,1300,170,170);L.rotateX(-Math.PI/2),L.translate(0,0,-60);let F=L.attributes.position,K=[],ie=new Ut,ye=new Ut("#5f7236"),se=new Ut("#7d7a45"),ve=new Ut("#97928b"),j=new Ut("#6b5239");for(let Y=0;Y<F.count;Y++){let pe=F.getX(Y),fe=-F.getZ(Y),Oe=Math.hypot(pe,fe),Ae=Math.atan2(pe,fe)/Kt,$e=Oe<212&&Math.abs(Ae)<70||Math.max(Math.abs(pe),Math.abs(fe))<60;F.setY(Y,$e?-.8:-.25),ie.copy(ye).lerp(se,a()*.9),(y(1,pe,fe)>38&&E(1,pe,fe)<175&&(fe>-60||pe>40)||Oe>345&&Ae<0&&Ae>-75)&&ie.lerp(j,.55+a()*.4),Se(pe,fe)&&ie.copy(ve).multiplyScalar(.9+a()*.16),K.push(ie.r,ie.g,ie.b)}L.setAttribute("color",new kt(K,3)),L.computeVertexNormals();let ae=o(512,512,(Y,pe)=>{Y.fillStyle="#fff",Y.fillRect(0,0,pe,pe);for(let fe=0;fe<9e3;fe++)Y.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],Y.globalAlpha=.2+a()*.4,Y.fillRect(a()*pe,a()*pe,1+a()*3,1+a()*3)});ae.wrapS=ae.wrapT=Gn,ae.repeat.set(30,30),n(L,new hn({vertexColors:!0,map:ae,roughness:1}),!1).receiveShadow=!1}n(r([[ne(-420,-11,.06),ne(520,-11,.06),ne(520,11,.06),ne(-420,11,.06)]]),Te("#6e6e73"),!1);{let C=[];for(let T=-300;T<420;T+=26)C.push([ne(T,-.25,.12),ne(T+12,-.25,.12),ne(T+12,.25,.12),ne(T,.25,.12)]);n(r(C),Te("#cfc27a"),!1)}{let C=[],T=[];for(let L of[-250,-150,-58,34,200])C.push([ne(L,14,16),.9,32,.9,0]),T.push([ne(L,14,29),7,.5,.5,de+Math.PI/2]);u(new tn(.42,.55,1,7),s("#6d5a48"),C),u(p,s("#5d4c3d"),T)}{let C=[];for(let F=-45;F<=45;F+=3)C.push(e(...t(l(F)+.3,F)));d(C,4,m,.34);let T=[],L=(F,K)=>e(...t(l(F)-.1,F),K);for(let[F,K]of[[-12,-4],[-2.4,14.6]])for(let ie=0,ye=6;ie<ye;ie++){let se=yn(F,K,ie/ye),ve=yn(F,K,(ie+1)/ye);T.push([L(se,.25),L(ve,.25),L(ve,3.75),L(se,3.75)])}n(r(T),Te("#1d5f45",{roughness:.85}),!0),u(new tn(1,1,1,7),S,[-4,-3.2,-2.4].map(F=>[L(F,2.3),.24,4.6,.24]))}d([e(...t(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,S,.22),d([e(...t(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,S,.22);{let C=[h(-1,14,27),e(-15,-20),e(12,-20),h(1,14,24)],T=s("#8a7862");d(C,14,S,.22),d(C,7,S,.16),v.push(n(r([[e(-15,-20,14),e(12,-20,14),e(12,-15.5,18),e(-15,-15.5,18)]],()=>[0,0,9,2]),g,!1,!1));for(let L=0;L<3;L++){let F=C[L].clone().lerp(C[L+1],.5),K=C[L+1].clone().sub(C[L]);F.y=.5,f(F,K.length(),1,.5,-Math.atan2(K.z,K.x),T)}n(r([[e(-13,-20.3,1.4),e(9.5,-20.3,1.4),e(9.5,-20.3,6.2),e(-13,-20.3,6.2)]]),Te("#174f3a",{roughness:1}),!0)}v.push(f(e(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[C,T,L,F]of[[-1,17,39,24],[1,14,34,20]]){let K=(Y,pe,fe)=>h(C,Y,pe,fe),ie=F+9,ye=s("#1f3a2c"),se=(Y,pe,fe,Oe,Ae,$e)=>[K(Y,fe,Ae),K(pe,Oe,Ae),K(pe,Oe,$e),K(Y,fe,$e)],ve=Math.PI/2-C*Math.PI/4;C<0?n(r([se(T,L,ie,ie,.6,6.6),se(T,T,F,ie,.6,6.8),se(L,L,F+3,ie,.6,6.8)]),Te("#1f7152",{roughness:.9}),!0):n(r([se(T,T,F,ie,0,7),se(L,L,F,ie,0,7)],()=>[0,0,3,2.3]),g,!1,!1),n(r([[K(T-1.4,F-2,8.8),K(L+1.4,F-2,8.8),K(L+1.4,ie+1,7.3),K(T-1.4,ie+1,7.3)]]),Te("#33423b"),!0),n(r([se(T-1.4,L+1.4,F-2,F-2,7.7,8.7),se(T-1.4,L+1.4,ie+1,ie+1,6.4,7.25)]),Te("#1a2f24"),!1),n(r([se(T-1.4,L+1.4,F-2.05,F-2.05,8.68,8.92)]),Te("#c9d2cf"),!1),f(K((T+L)/2,ie-1.6,1.7),L-T-2,.25,1.4,ve,s("#b9bdb8")),f(K((T+L)/2,ie-.3,3),L-T,.5,.3,ve,ye),f(K((T+L)/2,F,.5),L-T,1,.4,ve,ye);let j=[],ae=4;for(let Y=0;Y<=ae;Y++)for(let pe of[F,ie])j.push([K(yn(T+.3,L-.3,Y/ae),pe,pe===F?3.8:3.4),.5,pe===F?7.6:6.8,.5,ve]);u(p,ye,j);for(let Y=0;Y<=ae;Y++)for(let pe of[-1,1]){let fe=yn(T+.3,L-.3,Y/ae),Oe=K(fe,F,5.6),Ae=K(bn(fe+pe*2.3,T,L),F,7.7),$e=Oe.distanceTo(Ae);if($e<2.4)continue;let lt=n(new tn(.2,.2,$e,5),ye,!1);lt.position.copy(Oe).lerp(Ae,.5),lt.quaternion.setFromUnitVectors(new X(0,1,0),Ae.clone().sub(Oe).normalize())}if(n(r([se(T,L-3.5,F,F,1,6.6)],()=>[0,0,6,1.9]),g,!1,!1),n(new tn(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(K(L-2,F+3,1.5)),C<0){let Y=o(256,64,(Oe,Ae,$e)=>{Oe.fillStyle="#e9ebe6",Oe.fillRect(0,0,Ae,$e),Oe.fillStyle="#2a62b8",Oe.font="bold 50px Arial",Oe.textAlign="center",Oe.textBaseline="middle",[..."HOME"].forEach((lt,xt)=>Oe.fillText(lt,Ae*(.16+xt*.227),$e/2+3))}),pe=F-2.15,fe=(T+L)/2;n(r([[K(fe+3,pe,7.5),K(fe-3,pe,7.5),K(fe-3,pe,8.65),K(fe+3,pe,8.65)]],()=>[1,0,0,1]),new ln({map:Y,side:Lt}),!1,!1)}}let xe=(C,T,L,F,K)=>{let ie=[],ye=[];for(let se=0;se<5;se++)ie.push([C(0,se*2.3,1.2+se*1.25-(F==="#f0f2f0"?.3:0)),L,F==="#f0f2f0"?.9:.28,1.5,T]),ye.push([C(0,se*2.3-1.1,.5+se*1.2),L,.2,.9,T]);u(p,s(F,{roughness:.5}),ie);for(let se of[-L/2+.2,L/2-.2])for(let ve=0;ve<5;ve++)ye.push([C(se,ve*2.3,(4+ve*1.25)/2),.18,4+ve*1.25,.18,T]);ye.push([C(0,10.4,9.2),L,.2,.2,T],[C(0,10.4,7.6),L,.2,.2,T]),u(p,s(F==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),ye);for(let se=0;se<5;se++)for(let ve=1.5-L/2;ve<L/2;ve+=2.4)a()<K&&c.push(C(ve,se*2.3,1.2+se*1.25))};for(let[C,T,L]of[[-1,66,33],[1,52,30]])xe((F,K,ie)=>h(C,T+F,L+K,ie),Math.PI/2-C*Math.PI/4,17,"#2b63c9",.45);{let C=16.3*Kt;xe((T,L,F)=>{let[K,ie]=t(l(-16.3)+5+L,-16.3);return e(K+T*Math.cos(C),ie+T*Math.sin(C),F)},C,22,"#f0f2f0",.3)}A(...t(214,-8.3),27);{let[C,T]=t(200,-2.2),L=2.2*Kt,F=s("#e6e9e4");f(e(C,T,4.4),17,8.8,11,L,s("#23402f")),f(e(C,T,9),19,.5,13,L,F),f(e(C+4,T-5.6,5.4),4.6,3,.3,L,s("#141a17")),f(e(C-4.6,T-5.6,3.6),3,6.8,.3,L,F)}{let C=[];for(let L=-40;L<-20;L+=1.9+a()*2.4){let F=1.5+a()*1.7;C.push([e(...t(l(L)+11+a()*5,L),F*.35),F*1.3,F*.85,F,a()*3])}u(new Wi(1,0),s("#96938c",{flatShading:!0}),C);let T=s("#6b5a49");for(let L of[-35.5,-27]){let F=e(...t(l(L)+23,L)),K=-L*Kt,ie=Math.cos(K),ye=Math.sin(K),se=(ve,j)=>F.clone().add(new X(ve*ye,j,ve*ie));f(se(0,2.5),6,.25,2.5,K,T),f(se(2.3,1.5),6,.2,.9,K,T),f(se(-2.3,1.5),6,.2,.9,K,T),f(se(0,1.2),4.4,2.3,.3,K,T)}}{let[C,T]=t(187,-48.5);f(e(C,T,4),4.2,8,4.2,.6,s("#e9ecea")),f(e(C,T,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let Re=(C,T,L,F,K,ie,ye,se=.32)=>{let ve=new Cn;ve.position.copy(C),ve.rotation.y=K;let j=new It(p,ie);j.scale.set(T,F,L),j.position.y=F/2,j.castShadow=!0,ve.add(j);let ae=($e,lt,xt)=>new X($e,lt,xt),Y=T/2+1,pe=L/2+1,fe=F+T*se,Oe=new It(r([[ae(-Y,F,pe),ae(-Y,F,-pe),ae(0,fe,-pe),ae(0,fe,pe)],[ae(Y,F,-pe),ae(Y,F,pe),ae(0,fe,pe),ae(0,fe,-pe)]]),ye);Oe.castShadow=!0;let Ae=new It(r([[ae(-T/2,F,L/2),ae(T/2,F,L/2),ae(0,fe-.4,L/2),ae(0,fe-.4,L/2)],[ae(-T/2,F,-L/2),ae(T/2,F,-L/2),ae(0,fe-.4,-L/2),ae(0,fe-.4,-L/2)]]),ie);return ve.add(Oe,Ae),i.add(ve),ve},R=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],k=new ln({color:"#39434d"}),ce=s("#f7f7f3"),ee=[[],[]];R.forEach(([C,T,L,F,K,ie,ye],se)=>{let ve=Re(ne(C,T),K,ie,ye,de+(se%2?0:Math.PI/2),Te(L),Te(F),.3);for(let j of[-1,1])for(let ae of[-1,0,1])for(let Y of["z","x"]){let pe=ae*(Y==="z"?K:ie)*.31;for(let[fe,Oe,Ae]of[[ee[0],1,.16],[ee[1],.74,.26]]){let $e=new Dn;$e.scale.set(Y==="z"?3.4*Oe:Ae,4.6*(Oe+.06),Y==="z"?Ae:3.4*Oe),$e.position.set(Y==="z"?pe:j*(K/2+.05),ye*.55,Y==="z"?j*(ie/2+.05):pe),ve.add($e),fe.push($e)}}}),[ce,k].forEach((C,T)=>{i.updateMatrixWorld(!0);let L=ee[T],F=new Qn(p,C,L.length);L.forEach((K,ie)=>F.setMatrixAt(ie,K.matrixWorld)),i.add(F)});{let C=Re(ne(122,32),22,44,9,de+Math.PI/2,Te("#d9d8cf"),Te("#8a938f"),.2),T=(L,F,K,ie,ye,se,ve)=>{let j=new It(p,ve);j.scale.set(L,F,K),j.position.set(ie,ye,se),C.add(j)};for(let L of[-1,1])T(.3,7,11,L*11.1,3.6,-14,ce),T(.3,7.4,24,L*11.1,3.8,7,s("#2a2d30"))}{let C=(T,L,F,K,ie)=>{let ye=new Cn;ye.position.copy(e(T,L)),ye.rotation.y=ie;let se=o(1024,256,(Ae,$e,lt)=>{Ae.fillStyle="#cbbd9f",Ae.fillRect(0,0,$e,lt),Ae.fillStyle="rgba(90,75,50,.12)";for(let xt=0;xt<lt;xt+=7)Ae.fillRect(0,xt,$e,1.5);for(let xt=0;xt<14;xt++)for(let Z=0;Z<3;Z++){let Dt=(xt+.32)*$e/14,At=(Z+.24)*lt/3;Ae.fillStyle="#f3f0e6",Ae.fillRect(Dt-3,At-3,32,46),Ae.fillStyle=(xt*5+Z*3)%7<2?"#ffdf9e":"#3a4650",Ae.fillRect(Dt,At,26,40)}}),ve=new hn({map:se,roughness:.9}),j=Te("#3f444c"),ae=new It(p,ve);ae.scale.set(F,30,K),ae.position.y=15,ye.add(ae);let Y=(Ae,$e,lt)=>new X(Ae,$e,lt),pe=F/2+2,fe=K/2+2,Oe=F/2-K*.42;ye.add(new It(r([[Y(-pe,30,fe),Y(pe,30,fe),Y(Oe,46,0),Y(-Oe,46,0)],[Y(pe,30,-fe),Y(-pe,30,-fe),Y(-Oe,46,0),Y(Oe,46,0)],[Y(pe,30,fe),Y(pe,30,-fe),Y(Oe,46,0),Y(Oe,46,0)],[Y(-pe,30,-fe),Y(-pe,30,fe),Y(-Oe,46,0),Y(-Oe,46,0)]]),j)),i.add(ye)};C(-12,-185,118,56,.16),C(-205,-330,118,56,-.3)}let we=["oak","bare","bare","bare","pine","pine"].map(C=>({k:C,l:[],m:new ln({map:w(C),alphaTest:.32,side:Lt,color:C==="pine"?"#aebba9":"#c4c2c0"})})),O=(C,T,L,F,K)=>{let ie=Math.atan2(C,T)/Kt,ye=Math.hypot(C,T);if(!K){if(Se(C,T)||Math.abs(te(C,T))<20||Math.abs(ie)<=46&&ye<l(bn(ie,-45,45))+34||T>-150&&ye<190&&Math.abs(C)<(T+126)*.6+26||C<0&&y(-1,C,T)<90&&E(-1,C,T)>-20&&E(-1,C,T)<235)return;for(let[Y,pe]of[...R,[122,32]]){let fe=ne(Y,pe);if(Math.hypot(fe.x-C,-fe.z-T)<34)return}if(ye<62||Math.abs(C+12)<92&&T<-128&&T>-260||Math.hypot(C+205,T+330)<90||C<-40&&T<-20&&T>-300&&a()<.85)return;let j=y(1,C,T),ae=E(1,C,T);if(ae>10&&ae<160&&j>-5&&j<45)return}let se=F?4+(a()<.5?0:1):Math.floor(a()*4),ve=F?.5:.72;we[se].l.push([e(C,T,-.5),L*ve,L,L*ve,a()*6])};for(let[C,T,L,F]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])O(...t(C,T),L,F,!0);for(let C=140;C>-60;C-=13)for(let T of[47,66,90,118]){let L=h(1,C+a()*9,T+a()*9);O(L.x,-L.z,46+a()*24,a()<.55)}for(let C=-62;C<-13;C+=1.5)for(let T of[348,372,398])O(...t(T+a()*14,C+a()),44+a()*18,a()<.55);for(let C=0;C<480;C++){let T=a()*360-180,L=80+a()**.7*330;T<-52&&T>-118&&L<300||T>-52&&T<3&&L<335||T>=3&&T<62&&a()<.35||O(...t(L,T),36+a()*20,a()<(T>60?.4:.12))}for(let C of we){let T=u(_,C.m,C.l);T&&(T.renderOrder=1,T.frustumCulled=!1,I.push({m:T,at:C.l.map(L=>L[0]),was:C.l.map((L,F)=>{let K=new $t;return T.getMatrixAt(F,K),K})}))}{let C=o(4096,256,(L,F,K)=>{L.clearRect(0,0,F,K);for(let[ie,ye,se]of[[110,.9,.5],[170,.72,.22]]){for(let ve=0;ve<ie;ve++){let j=K*ye*(.72+a()*.28),ae=a()*F;L.drawImage(we[a()<.28?4:Math.floor(a()*4)].m.map.image,ae-j*.36,K-j,j*.72,j)}L.globalCompositeOperation="source-atop",L.fillStyle=`rgba(166,162,164,${se})`,L.fillRect(0,0,F,K),L.globalCompositeOperation="source-over"}});C.wrapS=Gn;let T=new It(new tn(455,455,72,72,1,!0),new ln({map:C,side:Rn,transparent:!0,alphaTest:.3}));C.repeat.x=2,T.position.y=33,i.add(T)}for(let C=84;C<170;C+=6+a()*11)c.push(h(-1,C,(C>98?38:31)+a()*4));for(let C=66;C<108;C+=7+a()*9)c.push(h(1,C,28+a()*4));for(let[C,T]of[[-25,197],[-31,195],[-5.5,193]])c.push(e(...t(T,C)))}function U_(i,e){let t=new Rl({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=kn,t.toneMapping=lo,t.toneMappingExposure=1.12,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1;let n=new Fr,s=new Yn(40,1.78,.5,2600),r=_f(e.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:e.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},e.colors),a=!!e.own,l=e.own===2,c=e.own===3,h=l?46:c?40:a?50:e.base*.67;n.fog=a?new er("#c9b9a8",260,1300):new er("#6a5577",300,1500);let u=e.wall,f=x=>{let G=bn(x,-45,45),U=0;for(;U<u.length-2&&G>u[U+1].d;)U++;let re=u[U],$=u[U+1],[oe,ge]=un(re.r,re.d),[me,Fe]=un($.r,$.d),[it,Wt]=un(1,G);return(oe*(Fe-ge)-ge*(me-oe))/(it*(Fe-ge)-Wt*(me-oe))},d=(x,G,U,re=!0)=>{let $=new It(x,G);return $.castShadow=!!U,$.receiveShadow=re,n.add($),$},g=(x,G={})=>new hn({color:x,roughness:.85,...G}),S=(x,G)=>{let U=[],re=[];x.forEach((oe,ge)=>{let me=G?G(ge):[0,0,1,1],Fe=[[me[0],me[1]],[me[2],me[1]],[me[2],me[3]],[me[0],me[3]]];for(let it of[0,1,2,0,2,3])U.push(oe[it].x,oe[it].y,oe[it].z),re.push(...Fe[it])});let $=new mn;return $.setAttribute("position",new kt(U,3)),$.setAttribute("uv",new kt(re,2)),$.computeVertexNormals(),$},m={value:1};if(n.add(new It(new Sn(1900,32,20),new ci({uniforms:{dusk:m},side:Rn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(a?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!a){let x=[];for(let U=0;U<420;U++){let re=r()*6.283,$=.32+r()*1.1;x.push(Math.cos(re)*Math.cos($)*1700,Math.sin($)*1700,Math.sin(re)*Math.cos($)*1700)}let G=new mn;G.setAttribute("position",new kt(x,3)),n.add(new _s(G,new ji({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!a){let x=Math.round(130*(e.city??1)),G=Math.round(x*1.6),U=oi(256,512,(oe,ge,me)=>{oe.fillStyle="#000",oe.fillRect(0,0,ge,me);for(let Fe=6;Fe<me;Fe+=9)for(let it=4;it<ge;it+=11)r()<.27&&(oe.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],oe.globalAlpha=.15+r()**2*.85,oe.fillRect(it,Fe,5,4))}),re=new Qn(new cn(1,1,1),new hn({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:U,emissiveIntensity:.7}),Math.max(1,G)),$=new $t;for(let oe=0;oe<G;oe++){let ge=oe<x?-85+r()*170:95+r()*170,me=620+r()*420,Fe=22+r()**2.4*(e.city==null?105:40+100*e.city),[it,Wt]=un(me,ge);$.compose(Et(it,Wt,Fe/2-4),new Vn().setFromAxisAngle(new X(0,1,0),r()*.5),new X(28+r()*42,Fe,28+r()*42)),re.setMatrixAt(oe,$)}G&&n.add(re)}n.add(a?new hr("#bcd2ff","#6b5a3c",1.05):new hr("#8fa8ee","#2b3a22",.62));let p=new Ss(a?"#ffe2b4":"#fff4dc",a?3:2.7);p.position.copy(a?Et(-190,-40,190):Et(70,-70,260)),p.target.position.copy(Et(0,105)),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.bias=-4e-4,p.shadow.normalBias=.35,Object.assign(p.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(p,p.target);let y=new Ss("#dfeaff",.9);y.position.copy(Et(-150,40,120)),n.add(y);let E=new Ss("#cfe0ff",.8);E.position.copy(Et(30,330,120)),n.add(E);let v=(x,G)=>{let[U,re]=un((x<0?u[0]:u.at(-1)).r*G,45*x),$=1-Math.min(1,G*G);return{x:U,y:re,nx:x*Math.SQRT1_2,ny:-Math.SQRT1_2,u:$,o:9+17*$,b:x>0?135:225}},I=[];{let x=(G,U)=>({...v(G,1.02),nx:Math.sin(U*Kt),ny:Math.cos(U*Kt),b:U,corner:!0});for(let G of[54,70,86,102,118])I.push(x(1,G));for(let G=1.02;G>.03;G-=.11)I.push(v(1,G));for(let G=135;G<=225;G+=7.5)I.push({x:0,y:0,nx:Math.sin(G*Kt),ny:Math.cos(G*Kt),u:1,o:26,b:G});for(let G=.03;G<1.03;G+=.11)I.push(v(-1,G));for(let G of[242,258,274,290,306])I.push(x(-1,G))}let w=-150,_=-50,A=300,z=e.base,P=oi(2048,2048,(x,G)=>{let U=G/A,re=(Ue,Ze)=>[(Ue-w)*U,G-(Ze-_)*U],$=(Ue,Ze)=>{x.beginPath(),Ue.forEach((ut,Ot)=>x[Ot?"lineTo":"moveTo"](...re(...ut))),x.closePath(),Ze&&(x.fillStyle=Ze,x.fill())},oe=(Ue,Ze,ut,Ot)=>{x.beginPath(),x.arc(...re(Ue,Ze),ut*U,0,6.2832),x.fillStyle=Ot,x.fill()},ge=l?"#77777b":c?"#6d6e69":a?"#96765f":"#8f5d3a",me=Ue=>{let Ze=[];for(let ut=-45;ut<=45;ut+=.5)Ze.push(un(f(ut)-Ue,ut));return Ze};x.fillStyle=l?"#62743a":a?"#6f573b":"#23401f",x.fillRect(0,0,G,G),a&&!l&&x.clearRect(0,0,G,G);let Fe=Ue=>I.filter(Ze=>!Ze.corner).map(Ze=>{let ut=Math.max(0,Ze.o-Ue);return[Ze.x+Ze.nx*ut,Ze.y+Ze.ny*ut]});if(l){$([...Array.from({length:23},(Ze,ut)=>un(212+Math.max(0,ut*2-34)*1.2,ut*1.6-46)),un(330,-10),un(360,-46)],"#97928b");let Ue=(Ze,ut,Ot)=>[(Ze*ut+Ze*Ot)*Math.SQRT1_2,(ut-Ot)*Math.SQRT1_2];$([[0,0],...me(0)],"#5d7a33"),$([[0,0],Ue(-1,0,4),Ue(-1,42,17),Ue(-1,44,24),[-22,-16],[-14,-19],[12,-19],Ue(1,16,20),Ue(1,36,20),Ue(1,32,14),Ue(1,8,9)],ge),x.strokeStyle=ge,x.lineJoin="round",x.lineWidth=4*U,x.stroke()}else if(a){let Ue=(Le,Pt,Gt)=>[(Le*Pt+Le*Gt)*Math.SQRT1_2,(Pt-Gt)*Math.SQRT1_2],Ze=c?{[-1]:[[200,5],[76,17],[49,15],[4,26]],1:[[200,25],[60,29],[46,24],[4,26]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},ut=c?17:14,Ot=c?-24:-25;$([...me(-1),...Ze[1].map(Le=>Ue(1,...Le)),[ut,Ot],[-ut,Ot],...Ze[-1].reverse().map(Le=>Ue(-1,...Le))],"#4b6b2c"),$(c?[Ue(1,47,23.8),Ue(1,4,25.8),[ut,Ot],[-ut,Ot],Ue(-1,4,25.8),Ue(-1,50,14.8),[0,60]]:[Ue(1,68,17.8),Ue(1,4,25.8),[ut,Ot],[-ut,Ot],Ue(-1,4,25.8),Ue(-1,75,17.8),[0,60]],ge),c&&oe(0,43,58,ge)}else $([...me(-1),...Fe(-3)],ge),$([[0,0],...Fe(7).filter((Ue,Ze,ut)=>Ze&&Ze<ut.length-1)],"#356b26"),$([[0,0],...me(8)],"#356b26");x.save(),$([[0,0],...me(a?0:8)]),x.clip(),a&&(x.globalAlpha=.28),x.translate(...re(0,0)),x.rotate(-Math.PI/4);for(let Ue=-40;Ue<40;Ue++)for(let Ze of[0,1]){x.fillStyle=Ue&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let ut=9.5*U;Ze?x.fillRect(Ue*ut,-400*U,ut,800*U):x.fillRect(-400*U,Ue*ut,800*U,ut)}x.restore(),x.save();{let Ue=1.7*Math.SQRT1_2,[Ze,ut]=un(z*2.4,45);$([[0,-1.7/Math.SQRT1_2],[-Ze-Ue,ut-Ue],[0,z*3.6],[Ze+Ue,ut-Ue]])}x.clip(),l?oe(0,46,50,ge):c?oe(0,43,58,ge):a?oe(0,50,59,ge):oe(0,z*.67,z*1.055,ge),x.restore();let it=4.4;c||$([[0,it*1.5],un(z-it*.6,41.6),[0,z*1.414-it*1.1],un(z-it*.6,-41.6)],l?"#4f7d2e":a?"#4f702f":"#3a7229"),oe(0,0,l||c?12:a?10:8.2,ge),x.strokeStyle=ge,x.lineWidth=3.4*U;for(let Ue of[-1,1])x.beginPath(),x.moveTo(...re(0,0)),x.lineTo(...re(...un(z,45*Ue))),x.stroke(),oe(Ue*14,-10,1.8,ge);l&&$([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),c?(x.strokeStyle="rgba(240,238,230,.55)",x.lineWidth=.3*U,x.beginPath(),x.arc(...re(0,h),8*U,0,6.2832),x.stroke()):oe(0,h,a?5.6:4.4,l?"#8e8e93":a?"#9d7d66":"#96633f"),x.lineWidth=Math.max(2.4,.28*U),x.strokeStyle="#f4f1e8";for(let Ue of[-1,1])x.beginPath(),x.moveTo(...re(Ue*1.6,1.6)),x.lineTo(...re(...un(f(45*Ue),45*Ue))),x.stroke(),x.lineWidth=1.7,x.strokeRect(...re(Ue>0?.7:-2.7,1.6),2*U,3.1*U),x.lineWidth=Math.max(2.4,.28*U);let Wt=x.getImageData(0,0,G,G),vt=Wt.data,et=5;for(let Ue=0;Ue<vt.length;Ue+=4){et=et*16807%2147483647;let Ze=et%100/100-.5,ut=vt[Ue]>vt[Ue+1]?17:26;vt[Ue]+=Ze*ut,vt[Ue+1]+=Ze*ut,vt[Ue+2]+=Ze*ut*.7}x.putImageData(Wt,0,0);for(let Ue=0;Ue<260;Ue++){let[Ze,ut]=[w+r()*A,_+r()*A],Ot=(4+r()*16)*U,[Le,Pt]=re(Ze,ut),Gt=x.createRadialGradient(Le,Pt,0,Le,Pt,Ot);Gt.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Gt.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=Gt,x.fillRect(Le-Ot,Pt-Ot,2*Ot,2*Ot)}}),Q=oi(256,256,(x,G)=>{let U=x.createImageData(G,G);for(let re=0;re<U.data.length;re+=4){let $=90+r()*165;U.data[re]=U.data[re+1]=U.data[re+2]=$,U.data[re+3]=255}x.putImageData(U,0,0)});Q.wrapS=Q.wrapT=Gn,Q.repeat.set(70,70),Q.colorSpace=yi;{let x=new Nn(A,A);x.rotateX(-Math.PI/2);let G=d(x,new hn({map:P,bumpMap:Q,bumpScale:1.1,roughness:.96}));G.position.copy(Et(w+A/2,_+A/2)),a&&(G.material.transparent=!0,G.material.alphaTest=.5);let U=new xs(1500,40);U.rotateX(-Math.PI/2),d(U,g(l?"#4b6a2c":a?"#6d5238":"#161d29",{roughness:1})).position.y=c?-23:l?-1.4:a?-12:-.6}{let x=d(new Sn(4.4,28,10,0,7,0,1.2),g(l?"#8e8e93":a?"#9d7d66":"#96633f",{bumpMap:Q,bumpScale:1}),!1);x.scale.set(1,.09,1),x.position.copy(Et(0,h,c?-1:-.1)),d(new cn(1,.12,.3),g("#fff"),!1).position.copy(Et(0,h,c?.07:.42));for(let[U,re]of[un(z,45),[0,z*1.414],un(z,-45)]){let $=d(new cn(.9,.22,.9),g("#fff",{roughness:.5}),!0);$.position.copy(Et(U,re,.12)),$.rotation.y=Math.PI/4}d(new tn(.62,.62,.06,5),g("#fff"),!1).position.copy(Et(0,.2,.06))}let ne=oi(2048,512,(x,G,U)=>{x.fillStyle=o.wall,x.fillRect(0,0,G,U);for(let me=0;me<26;me++)for(let Fe=0;Fe<4;Fe++)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,x.fillRect(me*G/26,Fe*U/4,G/26,U/4),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=2,x.strokeRect(me*G/26,Fe*U/4,G/26,U/4);for(let me=0;me<500;me++){let Fe=r()*G,it=U*.35+r()*U*.6;x.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,x.beginPath(),x.arc(Fe,it,1.5+r()*3,0,6.2832),x.fill()}let re=G*.26,$=G*.48,oe=U*.56,ge=U*.38;x.fillStyle="#123524",x.fillRect(re,oe,$,ge),x.strokeStyle="#d9e3da",x.lineWidth=3,x.strokeRect(re,oe,$,ge),x.font="bold 40px Arial",x.textAlign="center",x.textBaseline="middle";for(let me=0;me<3;me++){x.fillStyle="#e8eee6",x.textAlign="left",x.fillText(["INNING","GUEST","HOME"][me],re+24,oe+ge*(me+.5)/3+2),x.textAlign="center";for(let Fe=0;Fe<12;Fe++){let it=re+254+Fe*58+(Fe>8?22:0),Wt=oe+ge*(me+.5)/3;x.fillStyle="#0b2417",x.fillRect(it-25,Wt-25,50,50),x.fillStyle=me?"#f4f6f0":"#f7c948",x.fillText(me?Fe<6?String([0,1,0,2,0,0,0,3,0,0,1,0][Fe+me*6-6]):Fe>8?String([[3,7,0],[4,8,1]][me-1][Fe-9]):"":Fe<9?String(Fe+1):"RHE"[Fe-9],it,Wt+2)}}x.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([me,Fe,it,Wt],vt)=>{let et=oe+ge*(vt+.5)/3;x.fillStyle="#e8eee6",x.textAlign="right",x.fillText(me,re-122,et+2);for(let Ue=0;Ue<Fe;Ue++)x.fillStyle=Ue<Wt?it:"#0b2417",x.beginPath(),x.arc(re-98+Ue*32,et,11,0,6.2832),x.fill()})}),te=oi(512,128,(x,G,U)=>{x.fillStyle=o.wall,x.fillRect(0,0,G,U);for(let re=0;re<8;re++){let $=x.createLinearGradient(re*64,0,re*64+64,0);$.addColorStop(0,"rgba(0,0,0,.4)"),$.addColorStop(.12,"rgba(255,255,255,.09)"),$.addColorStop(.88,"rgba(0,0,0,.02)"),$.addColorStop(1,"rgba(0,0,0,.4)"),x.fillStyle=$,x.fillRect(re*64,0,64,U)}x.fillStyle=o.line,x.fillRect(0,0,G,9)});te.wrapS=Gn;let de=e.boston?oi(2048,256,(x,G,U)=>{x.fillStyle=o.wall,x.fillRect(0,0,G,U);for(let $=0;$<9;$++)x.fillStyle=`rgba(${$&1?"0,0,0":"255,255,255"},.03)`,x.fillRect($*G/9,0,G/9,U),x.fillStyle="rgba(0,0,0,.28)",x.fillRect($*G/9,0,2,U);x.fillStyle="rgba(255,255,255,.10)",x.fillRect(0,0,G,10),x.fillStyle="rgba(0,0,0,.18)",x.fillRect(0,10,G,4),x.fillRect(0,U-14,G,14);let re=($,oe,ge,me,Fe)=>{x.fillStyle="#16382b",x.fillRect($-6,oe-6,ge+12,me+12),x.fillStyle=Fe,x.fillRect($,oe,ge,me)};re(G*.47,U*.3,190,U*.7,"#24483a"),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=3;for(let $=1;$<6;$++)x.beginPath(),x.moveTo(G*.47,U*(.3+$*.7/6)),x.lineTo(G*.47+190,U*(.3+$*.7/6)),x.stroke();re(G*.78,U*.24,150,U*.76,"#2b5a48"),x.fillStyle="rgba(0,0,0,.4)",x.fillRect(G*.78+74,U*.24,3,U*.76),x.fillStyle="#f2efe2",x.font="bold 74px Arial",x.textAlign="center",x.textBaseline="middle",x.fillText(String(Math.round(u[1].r)),G*.045,U*.62),x.fillText(String(Math.round(u[2].r)),G*.945,U*.62);for(let $=0;$<260;$++)x.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,x.beginPath(),x.arc(r()*G,U*(.35+r()*.6),1.5+r()*2.5,0,6.2832),x.fill()}):null,Se=(x,G,U,re,$=8)=>{x.fillStyle=re,x.fillRect(0,0,G,U);for(let oe=0,ge=0;oe<U;oe+=$,ge++)for(let me=ge%2?-$*1.3:0;me<G;me+=$*2.6)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,x.fillRect(me+1,oe+1,$*2.6-2,$-2),x.fillStyle="rgba(30,20,15,.35)",x.fillRect(me,oe,$*2.6,1),x.fillRect(me,oe,1,$)},Te=e.tex?oi(512,256,(x,G,U)=>{if(Se(x,G,U,"#8a4b38",14),e.tex==="ivy")for(let re=0;re<5200;re++){let $=r()*G,oe=r()**1.25*U;x.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],x.globalAlpha=.85,x.beginPath(),x.ellipse($,oe,3+r()*6,2+r()*4,r()*3,0,7),x.fill()}x.globalAlpha=1}):null;Te&&(Te.wrapS=Gn);let xe=x=>Te&&(e.tex==="ivy"||u[x].d>=17);a||u.slice(0,-1).forEach((x,G)=>{let U=u[G+1],[re,$]=un(x.r,x.d),[oe,ge]=un(U.r,U.d),[me,Fe]=un(x.r+1.1,x.d),[it,Wt]=un(U.r+1.1,U.d),vt=Math.hypot(oe-re,ge-$),et=G===e.tall,Ue=e.boston&&(G===1||G===2)?G:0;if(d(S([[Et(re,$,0),Et(oe,ge,0),Et(oe,ge,U.h0),Et(re,$,x.h1)]],()=>Ue===2?[.12,0,.42,1]:[0,0,et||Ue?1:vt/24,1]),new hn({map:et?ne:Ue?de:xe(G)?Te:te,roughness:xe(G)?.95:.72}),!0),d(S([[Et(re,$,x.h1),Et(oe,ge,U.h0),Et(it,Wt,U.h0),Et(me,Fe,x.h1)]]),g(et?"#a33428":Ue?"#5d9a80":o.line,{roughness:.6}),!1),Ue){let Ze=(ut,Ot)=>{let[Le,Pt]=un(ut.r+1.1,ut.d);return Et(Le,Pt,Ot)};d(S([[Ze(x,x.h1),Ze(U,U.h0),Ze(U,U.h0+1),Ze(x,x.h1+1)]]),g("#3f8067",{side:Lt}),!1)}});for(let[x,G]of[[u[0],-1],[u.at(-1),1]]){let[U,re]=un(x.r,x.d),$=a?16:Math.max(24,x.h1+12);d(new tn(.28,.28,$,10),g("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(Et(U,re,$/2)),d(new Nn(1.4,$-9),new hn({color:"#ffcf33",transparent:!0,opacity:.45,side:Lt}),!1).position.copy(Et(U-G*.9,re,$/2+4))}let Re=[],R=[],k=[],ce=Re,ee=[],we=[],O=0;function C(x,G,U=.86,re=ce){for(let $=0;$<x.length-1;$++){let oe=x[$],ge=x[$+1],me=(vt,et,Ue)=>Et(yn(vt[0],vt[2],et),yn(vt[1],vt[3],et),Ue),Fe=(vt,et)=>yn(vt[4],vt[5],et/G);k.push([me(oe,0,oe[6]||0),me(ge,0,ge[6]||0),me(ge,0,ge[4]),me(oe,0,oe[4])]);for(let vt=0;vt<G;vt++){let et=vt/G,Ue=(vt+1)/G,Ze=Fe(oe,vt),ut=Fe(ge,vt),Ot=Fe(oe,vt+1),Le=Fe(ge,vt+1);re.push([me(oe,et,Ze),me(ge,et,ut),me(ge,Ue,ut),me(oe,Ue,Ze)],[me(oe,Ue,Ze),me(ge,Ue,ut),me(ge,Ue,Le+O),me(oe,Ue,Ot+O)]);let Pt=me(oe,et+.45/G,Ze),Gt=me(ge,et+.45/G,ut),gn=Math.floor(Pt.distanceTo(Gt)/.98);for(let Bn=0;Bn<gn;Bn++){let Tn=(Bn+.5)/gn;r()<U&&(Bn+$*7)%21>1&&R.push(Pt.clone().lerp(Gt,Tn))}}for(let[vt,et]of[[oe,!$],[ge,$===x.length-2]])if(et){let Ue=vt[4]>25?vt[4]-3:0;k.push([me(vt,0,Ue),me(vt,1,Ue),me(vt,1,vt[5]+1.5),me(vt,0,vt[4]+1.5)])}let it=Et(ge[2],ge[3],ge[5]),Wt=Et(oe[2],oe[3],oe[5]);oe[7]!==0&&k.push([Et(oe[2],oe[3],0),Wt,it,Et(ge[2],ge[3],0)])}}let T=[],L=(x,G)=>(G||[]).some(([U,re])=>x>U&&x<re);if(u.slice(0,-1).forEach((x,G)=>{let U=u[G+1],re=e.seats[G];if(!re)return;if(L((x.d+U.d)/2,e.berm)){let ge=Math.max(x.h1,U.h0)-.6,me=(it,Wt,vt)=>{let[et,Ue]=un(it.r+Wt,it.d);return Et(et,Ue,vt)};T.push([me(x,1,ge),me(U,1,ge),me(U,42,ge+13),me(x,42,ge+13)],[me(x,42,ge+13),me(U,42,ge+13),me(U,70,-1),me(x,70,-1)]);let Fe=Math.round(me(x,20,0).distanceTo(me(U,20,0))*1.1);for(let it=0;it<Fe;it++){let Wt=r(),vt=4+r()*34,et=me(x,vt,0).lerp(me(U,vt,0),Wt);et.y=ge-.5+vt/42*13,R.push(et)}return}let $=Math.max(1,Math.round((U.d-x.d)/9)),oe=[];for(let ge=0;ge<=$;ge++){let me=ge/$,[Fe,it]=un(x.r,x.d),[Wt,vt]=un(U.r,U.d),et=yn(Fe,Wt,me),Ue=yn(it,vt,me),Ze=Math.hypot(et,Ue);oe.push([et*(1+re[0]/Ze),Ue*(1+re[0]/Ze),et*(1+re[1]/Ze),Ue*(1+re[1]/Ze),re[2],re[3]])}C(oe,Math.max(3,Math.round((re[1]-re[0])/3)))}),O=.65,!a){let x=!!e.boston,G=(Le,Pt)=>I.map(Gt=>[Gt.x+Gt.nx*Le(Gt),Gt.y+Gt.ny*Le(Gt),Gt.x+Gt.nx*(Le(Gt)+Pt),Gt.y+Gt.ny*(Le(Gt)+Pt)]),U=I.filter(Le=>!Le.corner),re=(Le,Pt,Gt)=>Et(Le.x+Le.nx*Pt,Le.y+Le.ny*Pt,Gt),$=(Le,Pt,Gt,gn,Bn)=>Le.slice(0,-1).map((Tn,Cs)=>{let Ui=Le[Cs+1];return[re(Tn,Tn.o+Pt(Tn),Gt),re(Ui,Ui.o+Pt(Ui),Gt),re(Ui,Ui.o+gn(Ui),Bn),re(Tn,Tn.o+gn(Tn),Bn)]}),oe=Le=>36+10*Le.u,ge=Le=>()=>Le,me=(Le,Pt)=>G(Gt=>Gt.o+44*Le,44*(Pt-Le)).map(Gt=>[...Gt,yn(2.4,23,Le),yn(2.4,23,Pt),Le?yn(2.4,23,Le)-.4:0]);x?(C(me(0,11/15),11,.88,ee),C(me(11/15,1),4,.86,we)):C(me(0,1),15,.86),C(U.map(Le=>{let Pt=Le.o+oe(Le);return[Le.x+Le.nx*Pt,Le.y+Le.ny*Pt,Le.x+Le.nx*(Pt+30),Le.y+Le.ny*(Pt+30),31,48,26]}),9,.74,x?ee:ce);let Fe=g(x?"#1c4a36":o.roof,{side:Lt,roughness:.7}),it=oi(1024,64,(Le,Pt,Gt)=>{Le.fillStyle=x?"#16392b":"#1b2636",Le.fillRect(0,0,Pt,Gt);for(let gn=0;gn<16;gn++){let Bn=Le.createLinearGradient(0,0,0,Gt),Tn=r()<.8;if(Bn.addColorStop(0,Tn?"#e9b566":"#33475a"),Bn.addColorStop(1,Tn?"#6d4a26":"#1b2836"),Le.fillStyle=Bn,Le.globalAlpha=.6+r()*.4,Le.fillRect(gn*64+4,8,56,Gt-16),Tn){Le.fillStyle="#1a1410",Le.globalAlpha=.7;for(let Cs=0;Cs<3;Cs++)if(r()<.6){let Ui=gn*64+12+r()*40;Le.beginPath(),Le.arc(Ui,34,4,0,6.2832),Le.fill(),Le.fillRect(Ui-6,38,12,22)}}}Le.globalAlpha=1});it.wrapS=Gn;let Wt=new hn({map:it,side:Lt,roughness:.3,emissive:"#fff",emissiveMap:it,emissiveIntensity:.45}),vt=Le=>oe(Le)-.25;d(S($(U,vt,25.6,vt,32.4)),Fe,!1),d(S($(U,Le=>oe(Le)-.4,26.7,Le=>oe(Le)-.4,30),Le=>[Le/4,0,(Le+1)/4,1]),Wt,!1),d(S($(I,ge(44.1),22,ge(44.1),26)),Fe,!1);let et=Le=>oe(Le)+9,Ue=Le=>oe(Le)+33;d(S($(U,et,62,Ue,59)),Fe,!1),d(S($(U,et,62,et,64.4)),Fe,!1),d(S($(U,et,64.4,Ue,60.5)),Fe,!1),d(S($(U,Le=>oe(Le)+30.4,47,Le=>oe(Le)+30.4,54)),Fe,!1);let Ze=[];U.forEach((Le,Pt)=>{if(!(Pt%2))for(let[Gt,gn,Bn]of[[oe(Le)+24,44,60.4],[40,0,27]])Ze.push([re(Le,Le.o+Gt,(gn+Bn)/2),.9,Bn-gn,.9])});{let Le=new Qn(new cn(1,1,1),Fe,Ze.length),Pt=new $t;Ze.forEach(([Gt,gn,Bn,Tn],Cs)=>Le.setMatrixAt(Cs,Pt.compose(Gt,new Vn,new X(gn,Bn,Tn)))),n.add(Le)}let ut=U.filter(Le=>Le.b>146&&Le.b<214),Ot=Le=>oe(Le)+13;d(S($(ut,Ot,41.5,Ot,45)),Fe,!1),d(S($(ut,Ot,45,Le=>Ot(Le)-1.6,54),Le=>[Le/8,0,(Le+1)/8,1]),Wt,!1),d(S($(ut,Le=>Ot(Le)-1.7,54,Le=>Ot(Le)-1.7,62.2)),Fe,!1);for(let Le of[ut[0],ut.at(-1)])d(S([[re(Le,Le.o+Ot(Le),41),re(Le,Le.o+Ot(Le)+18,41),re(Le,Le.o+Ot(Le)+18,62),re(Le,Le.o+Ot(Le)-1.6,62)]]),Fe,!1);for(let Le of[-1,1]){let Pt=(Le<0?u[0]:u.at(-1)).r,Gt=[.2,.27,.34,.41].map(gn=>v(Le,gn));d(S($(Gt,ge(-3),0,ge(-3),3.1)),g("#0a0f14",{side:Lt}),!1),d(S([...$(Gt,ge(-3.4),3.1,ge(2),3.9),...$(Gt,ge(-3.4),2.5,ge(-3.4),3.15)]),g(x?"#1f5a40":o.wall,{side:Lt,roughness:.6}),!0);for(let gn of[Gt[0],Gt[3]])d(S([[re(gn,gn.o-3.2,0),re(gn,gn.o+1,0),re(gn,gn.o+1,3.6),re(gn,gn.o-3.2,3.1)]]),Fe,!1)}}T.length&&d(S(T),g("#33601f",{side:Lt,bumpMap:Q,bumpScale:.6}),!1);for(let[x,G]of[[ee,"#8e2430"],[we,"#23406b"]])x.length&&d(S(x),g(G,{side:Lt,roughness:.8}),!0);Re.length&&d(S(Re),g(o.seat,{side:Lt,roughness:.8}),!0),k.length&&d(S(k),g(e.boston?"#1f5a42":"#2b3a47",{side:Lt}),!0);let F=new ni(new X(0,1,0),1e5),K=a?D_({S:n,V:Et,pol:un,add:d,std:g,sheet:S,paper:oi,rnd:r,spec:e,fence:f,people:R}):null,ie={value:0},ye={value:0},se=x=>(x.onBeforeCompile=G=>{G.uniforms.hype=ie,G.uniforms.clock=ye,G.vertexShader=`uniform float hype;uniform float clock;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},x);for(let x=R.length-1;x>0;x--){let G=Math.floor(r()*(x+1));[R[x],R[G]]=[R[G],R[x]]}let ve=R.length,j=new eo([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(x=>new Je(...x)),7),ae=new Sn(.24,7,5),Y=new $t,pe=new Ut,fe=e.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],Oe=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],Ae=se(g("#fff")),$e=se(g("#fff",{roughness:.7})),lt=x=>{let G=new Qn(j,Ae,x.length),U=new Qn(ae,$e,x.length);return x.forEach((re,$)=>{let oe=.88+r()*.26,ge=a?1.5:1,me=a?2.5:1,Fe=re.x+(r()-.5)*.3;Y.makeScale(oe*ge,oe*me,oe*ge).setPosition(Fe,re.y+(a?1.5:.85)*oe,re.z),G.setMatrixAt($,Y),G.setColorAt($,pe.set(fe[Math.floor(r()*fe.length)]).multiplyScalar(.75+r()*.4)),Y.makeScale(oe*ge,oe*ge,oe*ge).setPosition(Fe,re.y+(a?3.15:1.62)*oe,re.z),U.setMatrixAt($,Y),U.setColorAt($,pe.set(Oe[Math.floor(r()*5)]))}),G.receiveShadow=U.receiveShadow=!0,G.frustumCulled=U.frustumCulled=!1,n.add(G,U),{n:x.length,m:[G,U]}},xt=[lt(R.filter(x=>x.z<=60)),lt(R.filter(x=>x.z>60))],Z=oi(128,128,(x,G)=>{let U=x.createRadialGradient(64,64,0,64,64,64);U.addColorStop(0,"rgba(255,250,230,1)"),U.addColorStop(.18,"rgba(255,244,214,.5)"),U.addColorStop(.5,"rgba(255,236,200,.12)"),U.addColorStop(1,"rgba(255,230,190,0)"),x.fillStyle=U,x.fillRect(0,0,G,G)}),Dt=[],At=[],Zt=g("#3b4756",{metalness:.5,roughness:.5});for(let[x,G,U]of a?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!e.boston){let ge=Math.atan2(x,G)/Kt;Math.abs(ge)<45&&([x,G]=un(f(ge)+56,ge))}for(let ge of[-2.4,2.4]){let me=d(new tn(.6,1,U,8),Zt,!1);me.position.copy(Et(x+ge,G,U/2)),Dt.push([me,x,G])}let re=new Cn;Dt.push([re,x,G]),re.position.copy(Et(x,G,U)),re.lookAt(Et(0,70,0));let $=new It(new cn(17,9.6,1),Zt);re.add($);for(let ge=0;ge<4;ge++)for(let me=0;me<7;me++){let Fe=new Dn;Fe.position.set(-7.2+me*2.4,-3.4+ge*2.27,.7),re.add(Fe),At.push(Fe)}n.add(re),re.updateMatrixWorld(!0);let oe=new gs(new Ki({map:Z,blending:mi,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));oe.scale.set(64,50,1),oe.position.copy(Et(x*.985,G*.985,U)),n.add(oe),Dt.push([oe,x,G])}{let x=new Qn(new Sn(.82,10,8),new ln({color:new Ut(6,5.6,4.8),fog:!1}),Math.max(1,At.length));x.visible=At.length>0,At.forEach((G,U)=>x.setMatrixAt(U,G.matrixWorld)),n.add(x),Dt.bulbs=x}let Qe=n.children.length;e.props&&I_({S:n,V:Et,pol:un,add:d,std:g,sheet:S,paper:oi,rnd:r,W:u,spec:e,fence:f,within:L,bricks:Se,steel:Zt,glow:Z,clock:ye,mix:yn}),n.children.slice(Qe).forEach(x=>x.traverse(G=>{if(!G.material||G===p)return;let U=G.isInstancedMesh?(G.computeBoundingBox(),G.boundingBox):G.geometry?.boundingBox||(G.geometry?.computeBoundingBox?.(),G.geometry?.boundingBox);U&&U.max.y+G.position.y>24&&[].concat(G.material).forEach(re=>{re.clippingPlanes=[F]})})),t.localClippingEnabled=!0;let Jt=a?[]:P_({S:n,V:Et,pol:un,add:d,std:g,paper:oi,W:u,spec:e,fence:f,veil:F}),Tt=document.createElement("canvas");Tt.width=768,Tt.height=l?548:320;let Rt=new or(Tt);Rt.colorSpace=kn;function D(x,G){let U=Tt.getContext("2d");if(l)return qe(U);if(c)return Me(U);if(a)return b(U,G);U.fillStyle="#050b18",U.fillRect(0,0,768,320),U.textAlign="center",U.fillStyle="#f5a623",U.font="400 92px 'Bebas Neue',Impact,sans-serif",U.fillText(x,384,112,700),U.fillStyle="#fff",U.font="400 170px 'Bebas Neue',Impact,sans-serif",U.fillText(G,384,280,700),U.fillStyle="rgba(0,0,0,.28)";for(let re=0;re<320;re+=4)U.fillRect(0,re,768,1.4);Rt.needsUpdate=!0}function b(x,G){x.fillStyle="#f4f5f2",x.fillRect(0,0,768,320),x.fillStyle="#1c3fa0",x.fillRect(12,84,744,224),x.textAlign="center",x.fillStyle="#1c3fa0",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText(e.name||"HOME FIELD",384,70,720),x.fillStyle="#0a1330",x.fillRect(150,100,468,130),x.fillStyle="#ffb52e",x.font="400 132px 'Bebas Neue',Impact,sans-serif",x.fillText(G,384,214,440),x.fillStyle="#fff",x.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[U,re,$]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])x.fillText(U,re,$);x.fillStyle="#0a1330",x.fillRect(48,142,68,84),x.fillRect(652,142,68,84),x.fillStyle="#ff5a3a",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText("0",82,212),x.fillText("0",686,212),Rt.needsUpdate=!0}function Me(x){let re=(oe,ge,me,Fe)=>{x.fillStyle="#12151a",x.fillRect(oe,ge,me,Fe)},$=(oe,ge,me,Fe)=>{x.fillStyle="#f4f6f8",x.font=`bold ${Fe}px Arial,sans-serif`,x.fillText(oe,ge,me)};x.fillStyle="#e9ecef",x.fillRect(0,0,768,320),x.fillStyle="#2446a4",x.fillRect(8,8,752,304),x.textAlign="center",x.textBaseline="alphabetic",$("HOME",150,66,58),$("GUEST",618,66,58),re(92,82,116,100),re(560,82,116,100),re(352,26,64,104),$("INN",384,178,46),$("BALL",150,244,40),$("STRIKE",384,244,40),$("OUT",618,244,40),re(96,260,108,32),re(346,260,76,32),re(580,260,76,32),Rt.needsUpdate=!0}function qe(x){let U=($,oe,ge,me)=>{x.fillStyle="#23282c",x.fillRect($,oe,ge,me),x.fillStyle="#1a0d10",x.fillRect($+6,oe+6,ge-12,me-12)},re=($,oe,ge,me)=>{x.fillStyle="#f3f5f6",x.font=`bold ${me}px Georgia,'Times New Roman',serif`,x.fillText($,oe,ge)};x.fillStyle="#f3f5f6",x.fillRect(0,0,768,548),x.fillStyle="#2c5bb0",x.fillRect(9,9,750,530),x.fillStyle="#f3f5f6",x.fillRect(9,262,750,9),x.fillRect(9,376,750,9),x.fillRect(272,270,7,108),x.fillRect(508,270,7,108),x.textAlign="center",x.textBaseline="alphabetic",re("HOME",134,62,58),re("INN",384,62,58),re("GUEST",634,62,58),U(24,74,220,168),U(328,74,112,168),U(524,74,220,168),re("BALL",141,318,46),re("STRIKE",393,318,46),re("OUT",634,318,46),U(42,326,198,44),U(326,326,134,44),U(566,326,136,44),U(26,428,66,60),re("HIT",154,476,46),re("ERROR",582,476,46),U(676,428,66,60),Rt.needsUpdate=!0}let De,st=[0,1];if(l){let x=new Cn,G=(me,Fe)=>[(me+Fe)*Math.SQRT1_2,(me-Fe)*Math.SQRT1_2],[U,re]=G(128,25),$=-133*Kt,oe=De=new It(new Nn(12.4,8.85),new ln({map:Rt,fog:!1})),ge=new It(new cn(12.7,9.1,.7),g("#26479a"));x.position.copy(Et(U,re,11.4)),x.rotation.y=$,oe.position.z=.4,ge.castShadow=!0,x.add(ge,oe);for(let me of[-3.4,3.4]){let Fe=new It(new cn(1.1,11.4,.8),g("#b9ab93"));Fe.position.set(me,-5.7,-.5),Fe.castShadow=!0,x.add(Fe)}n.add(x),x.updateMatrixWorld(!0)}else if(a){let x=new Cn,[G,U]=c?[-134.4,103.2]:[-101,73],re=c?.28:.3,$=c?17:12;x.position.copy(Et(G,U,$)),x.lookAt(c?Et(0,30,13):Et(8,6,9));let oe=new It(new cn(52*re,22.3*re,.8),g("#83898d")),ge=De=new It(new Nn(51,21.3),new ln({map:Rt,fog:!1}));ge.scale.setScalar(re),ge.position.z=.45,oe.castShadow=!0,x.add(oe,ge),n.add(x),x.updateMatrixWorld(!0);for(let me of[-3.8,3.8]){let Fe=new It(new cn(1.1,$+1,.9),g(c?"#3b3a3c":"#6a5a48"));Fe.position.set(me,-$/2-(c?4:1),-.8),Fe.castShadow=!0,x.add(Fe)}}else{let[x,G]=un(e.board?.[1]||262,e.board?.[0]??4),U=new Cn,re=e.board?.[2]||47;U.position.copy(Et(x,G,re)),U.lookAt(Et(0,0,32));let $=new It(new cn(54,24,2),g("#1a2433",{metalness:.3})),oe=De=new It(new Nn(51,21.3),new ln({map:Rt,toneMapped:!1,fog:!1}));oe.position.z=1.1,U.add($,oe),n.add(U),U.updateMatrixWorld(!0);for(let ge of[-18,18])d(new tn(.8,.8,re-11,8),Zt,!1).position.copy(Et(x+ge,G+1,(re-11)/2-.5))}D("CAGE NIGHT","PLAY BALL");let rt=[];function Be(x){let G=JSON.stringify(x)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(G!==rt.key){rt.forEach(U=>{n.remove(U.g),U.g.traverse(re=>{re.geometry?.dispose();for(let $ of[].concat(re.material||[]))$.map?.dispose(),$.dispose()})}),rt=[],rt.key=G;for(let U of x){let re=U.id==="ramp",$=256,oe=Math.round($*U.w/(re?16:U.tall)),ge=oi(Math.min(1024,oe),$,(et,Ue,Ze)=>{et.fillStyle=re?"#b45309":"#1740a8",et.fillRect(0,0,Ue,Ze);let ut=et.createLinearGradient(0,0,0,Ze);if(ut.addColorStop(0,"rgba(255,255,255,.16)"),ut.addColorStop(1,"rgba(0,0,0,.25)"),et.fillStyle=ut,et.fillRect(0,0,Ue,Ze),et.strokeStyle="#fff",et.lineWidth=14,et.strokeRect(7,7,Ue-14,Ze-14),re){et.fillStyle="rgba(255,255,255,.9)";for(let Le of[.62,.74,.86])et.beginPath(),et.moveTo(Ue*.3,Ze*(Le+.06)),et.lineTo(Ue*.5,Ze*(Le-.03)),et.lineTo(Ue*.7,Ze*(Le+.06)),et.lineTo(Ue*.7,Ze*(Le+.02)),et.lineTo(Ue*.5,Ze*(Le-.07)),et.lineTo(Ue*.3,Ze*(Le+.02)),et.fill()}let Ot=Math.min(Ze*(re?.5:.84),Ue*.52);et.fillStyle="#fff",et.font=`400 ${Ot}px 'Bebas Neue',Impact,sans-serif`,et.textAlign="center",et.textBaseline="middle",et.fillText(U.pts,Ue/2,Ze*(re?.3:.5)+Ot*.06,Ue-40)}),me=new Cn;me.position.copy(Et(U.x,U.y,0)),me.rotation.y=-U.deg*Kt;let Fe=new hn({map:ge,roughness:.6,emissive:"#fff",emissiveMap:ge,emissiveIntensity:.32}),it=g("#1a2433"),Wt=new Cn;me.add(Wt);let vt=(et,Ue,Ze,ut,Ot,Le=Wt)=>{let Pt=new It(et,Ue);return Pt.position.set(Ze,ut,Ot),Pt.castShadow=Pt.receiveShadow=!0,Le.add(Pt),Pt};if(re){let et=Math.atan2(U.tall,16),Ue=vt(new cn(U.w,.4,16/Math.cos(et)),[it,it,Fe,it,it,it],0,U.tall/2,0);Ue.rotation.x=et;let Ze=new ts([new Je(-8,0),new Je(8,0),new Je(8,U.tall)]),ut=new It(new jr(Ze,{depth:U.w-.4,bevelEnabled:!1}),it);ut.rotation.y=Math.PI/2,ut.position.set(-U.w/2+.2,-.15,0),ut.castShadow=!0,Wt.add(ut)}else{Wt.position.y=U.up,vt(new cn(U.w,U.tall,.5),[it,it,it,it,Fe,it],0,U.tall/2,0);for(let et of[-.36,.36])U.up&&vt(new tn(.28,.28,U.up,8),Zt,et*U.w,U.up/2,-.1,me)}n.add(me),rt.push({id:U.id,g:me,tip:Wt,lit:Fe,ramp:re,at:-1})}t.shadowMap.needsUpdate=!0}}let Ie=[],Ke=(x,G,U,re,$)=>{let oe=x.index?x.toNonIndexed():x;oe.translate(U,re,$),oe.deleteAttribute("uv");let ge=new Ut(G),me=oe.attributes.position.count,Fe=new Float32Array(me*3);for(let it=0;it<me;it++)Fe.set([ge.r,ge.g,ge.b],it*3);return oe.setAttribute("color",new zn(Fe,3)),oe},yt=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],H=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],Ne={},We=()=>Ne.m||=new hn({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),tt=()=>Ne.d||=new ln({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),ct=new xs(1,16).rotateX(-Math.PI/2);function ht({shirt:x,hat:G,skin:U,hair:re,long:$,glove:oe,helmet:ge,pants:me="#dfe4ec"}){let Fe=(Le,Pt)=>Ke(new es(.17,1.3,3,6).rotateZ(Le>0?.55:-.55).rotateX(-.5),Pt?U:x,Le,3.35,.3),it=[Ke(new tn(.62,.52,1.9,10),x,0,3.35,0),Ke(new Sn(.42,10,8),U,0,4.72,0),Ke(new tn(.54,.54,.16,10),G,0,2.42,0),Fe(.82),Fe(-.82),Ke(new Sn(.2,7,5),U,1.2,2.72,.66)];ge?it.push(Ke(new Sn(.52,12,8,0,7,0,1.75),G,0,4.78,0),Ke(new tn(.44,.44,.08,10),G,0,4.86,.34)):it.push(Ke(new Sn(.45,10,6,0,7,0,1.5),G,0,4.8,0),Ke(new tn(.42,.42,.07,10),G,0,4.86,.3)),re&&it.push(Ke(new Sn(.4,8,6),re,0,4.6,-.12)),$&&it.push(Ke(new es(.17,.7,3,6),re,0,4.05,-.45)),oe?it.push(Ke(new Sn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):it.push(Ke(new Sn(.2,7,5),U,-1.2,2.72,.66));let Wt=Pl([Ke(new es(.24,1.6,3,7),me,0,-1.05,0),Ke(new es(.2,.5,3,6),G,0,-1.6,.02),Ke(new cn(.4,.26,.8),"#14181f",0,-2.2,.14)]),vt=Pl(it),et=new Cn,Ue=new Cn,Ze=new It(vt,We()),ut=[-.3,.3].map(Le=>{let Pt=new It(Wt,We());return Pt.position.set(Le,2.35,0),Pt}),Ot=new It(ct,tt());return Ot.position.y=.1,Ot.scale.setScalar(1.1),Ue.add(Ze,...ut),et.add(Ue,Ot),n.add(et),{g:et,up:Ue,l:ut,own:[vt,Wt]}}let Ct=x=>{n.remove(x.g),x.own.forEach(G=>G.dispose())},Xe=1.45;function Ht(x,G){let U=x.map(oe=>[oe.tall,oe.look].join()).join("/")+G;if(Ie.key===U&&Ie.length===x.length){Ie.forEach((oe,ge)=>{oe.home=x[ge]});return}Ie.forEach(Ct),Ie=[],Ie.key=U;let[re,$]=G||["#e9edf4","#17305e"];for(let oe of x){let ge=oe.look>=0,me=ht({shirt:re,hat:$,skin:ge?yt[oe.look%9]:"#c98f68",hair:ge?H[oe.look%9]:null,long:ge&&[3,6,8].includes(oe.look),glove:!0,pants:G?"#eceff4":"#dfe4ec"}),Fe=Xe*(oe.tall||58)/58,it=oe.wide||1;me.g.scale.set(Fe*it,Fe,Fe*it),oe.name==="the catcher"&&me.g.scale.set(1.2*it,.8*Fe/Xe,1.2*it),me.home=oe,Ie.push(me)}}let St=(x,G,U,re,$,oe,ge,me)=>{x.g.position.copy(Et(G,U,0));let Fe=Math.atan2(Math.sin($-x.g.rotation.y),Math.cos($-x.g.rotation.y));x.g.rotation.y+=Fe*.25;let it=Math.sin(oe*15+ge);x.l[0].rotation.x=re?it*.85:-.22,x.l[1].rotation.x=re?-it*.85:.1,x.up.position.y=re?Math.abs(it)*.16:0,x.up.rotation.x=re?me:.1};function ft(x,G){Ie.forEach((U,re)=>{let $=Ee?.men?.[re];$?.b&&x>$.b.t0&&($={x0:$.x1,y0:$.y1,...$.b});let oe=$?bn((x-$.t0)/Math.max(.01,$.t1-$.t0),0,1):0,ge=$?yn($.x0,$.x1,oe):U.home.x,me=$?yn($.y0,$.y1,oe):U.home.y,Fe=!!$&&oe>0&&oe<1&&Math.hypot($.x1-$.x0,$.y1-$.y0)>2,it=B.visible?B.position:null;St(U,ge,me,Fe,Fe?Math.atan2($.x1-$.x0,-($.y1-$.y0)):it?Math.atan2(it.x-ge,it.z+me):Math.atan2(-ge,me),G,re,.2)})}let Nt=[];function N(x,G=zt){x.forEach((U,re)=>{let $=U.kit.join();if(Nt[re]?.kit!==$){Nt[re]&&Ct(Nt[re]);let oe=ht({shirt:U.kit[0],hat:U.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});oe.kit=$,oe.g.scale.setScalar(Xe),oe.g.position.copy(Et(U.x,U.y)),oe.g.rotation.y=Math.atan2(U.dx||0,-(U.dy||1)),Nt[re]=oe}Nt[re].g.visible=!0,St(Nt[re],U.x,U.y,U.go,U.go?Math.atan2(U.dx,-U.dy):Math.atan2(-U.x,U.y),G,re*2,.28)});for(let U=x.length;U<Nt.length;U++)Nt[U]&&(Nt[U].g.visible=!1)}let B=new It(new Sn(1,20,14),new hn({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),J=new gs(new Ki({map:Z,blending:mi,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),V=new It(new xs(1,20).rotateX(-Math.PI/2),new ln({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),W=new It(new to(1.6,2.2,36).rotateX(-Math.PI/2),new ln({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Lt}));n.add(B,J,V,W),B.visible=J.visible=V.visible=W.visible=!1;let be=!1,Ee=null,le=[],nt=null,Pe=null,Ce=null,Ye=!1,He=3200,Ge=new Float32Array(He*3),ze=new Float32Array(He*3),at=new Float32Array(He*3),ke=new Float32Array(He).fill(-9),pt=new mn;pt.setAttribute("position",new zn(Ge,3)),pt.setAttribute("color",new zn(ze,3));let qt=new _s(pt,new ji({size:9.5,map:Z,vertexColors:!0,transparent:!0,blending:mi,depthWrite:!1,toneMapped:!1,fog:!1}));qt.frustumCulled=!1,qt.visible=!1,n.add(qt);let Ve=0,mt=0,zt=0,M=0;function q(x){let U=Math.atan2(je.x,-je.z)/Kt,[re,$]=un(250+Math.random()*40,U+(Math.random()-.5)*30),oe=62+Math.random()*44,ge=pe.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),me=Et(re,$,oe);for(let Fe=0;Fe<190;Fe++){let it=M++%He,Wt=Math.random()*6.283,vt=Math.random()*2-1,et=(26+(Fe%3===0?9:0))*(.8+Math.random()*.3),Ue=Math.sqrt(1-vt*vt);Ge.set([me.x,me.y,me.z],it*3),at.set([Math.cos(Wt)*Ue*et,vt*et,Math.sin(Wt)*Ue*et],it*3),ze.set([ge.r*1.5+.08,ge.g*1.5+.08,ge.b*1.5+.08],it*3),ke[it]=x}}let _e=Et(0,-62,31),he=Et(0,105,15),ue=_e.clone(),je=he.clone(),_t=new X,ot=new X,dt=0,wt=0,Ft=0,Qt=40,bt=1,Yt=null,vn=0,fn=1,on=0,En=0,Mt=new X;function On(x){let G=1-Math.exp(-x*2.6);bt+=((Ee&&sn?Ye?1.04:nn?1.2:1.24:!Ee&&a&&!Ye?Ie.length?1.2:1.3:!Ee&&Ie.length&&!Ye?1.16:1)-bt)*G,Yt+=(vn-Yt)*G,s.fov=Math.min(104,Qt*bt),s.setViewOffset(dt,wt,0,Yt*wt,dt,wt),s.updateProjectionMatrix(),qt.material.size=3.9/Math.tan(s.fov*Kt/2)}let sn=!1,nn=null;function Ln(x){le.forEach(G=>{n.remove(G),G.geometry.dispose()}),le=[];for(let[G,U,re]of[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]]){let $=G*x,oe=new It(new Ms(Pe,160,$,7),new ln({color:re,transparent:U<1,opacity:U,depthWrite:U===1,blending:U<1?mi:os,toneMapped:!1,fog:!1}));oe.geometry.setDrawRange(0,0),le.push(oe),n.add(oe)}}let hs=4.4,vi=2.6,Mi=x=>!!x&&x.call==="over"&&x.pts.length>20,an=Math.max(0,...e.seats.map(x=>x?(x[3]-29.6)*1.9:0));function In(){let x=Ee.pts.filter((et,Ue)=>Ue%8===0||Ue===Ee.pts.length-1).map(et=>Et(...et)),G=x.at(-1),U=G.x<=0?1:-1,[re,$]=un((U<0?u[0]:u.at(-1)).r,45*U),oe=Et(re,$),ge=Et(G.x/2,-G.z/2),me=oe.clone().sub(ge).setY(0).normalize().multiplyScalar(.45).addScaledVector(oe.clone().normalize(),.55).normalize(),Fe=new X,it=Qt*(Ye?1.04:1.2)*Kt/2,Wt=Math.atan(Math.tan(it)*dt/wt),vt=null;for(let et=26;et<=170;et+=8){Fe.copy(oe).addScaledVector(me,et),Fe.y=33+et*.235+an;let Ue=[...x,...Ye?[]:[Et(0,-40)]].map(Tn=>Math.atan2((Tn.x-Fe.x)*me.z-(Tn.z-Fe.z)*me.x,-(Tn.x-Fe.x)*me.x-(Tn.z-Fe.z)*me.z)),Ze=x.map(Tn=>Math.atan2(Tn.y-Fe.y,Math.hypot(Tn.x-Fe.x,Tn.z-Fe.z))),ut=Math.min(...Ue),Ot=Math.max(...Ue),Le=Math.min(...Ze),Pt=Math.max(...Ze),Gt=(ut+Ot)/2,gn=(Le+Pt)/2,Bn=new X(-me.x*Math.cos(Gt)+me.z*Math.sin(Gt),0,-me.z*Math.cos(Gt)-me.x*Math.sin(Gt));if(vt={E:Fe.clone(),A:Fe.clone().addScaledVector(Bn,150).setY(Fe.y+Math.tan(gn)*150),mid:ge},(Ot-ut)/2<Wt*.88&&(Pt-Le)/2<it*.74)break}return vt}let Kn=a?0:null;function _n(){if(Kn===nn)return;Kn=nn,K&&K(nn);for(let U of Jt)U.visible=!(nn&&nn.E.x<0);if(nn){let U=nn.A.clone().sub(nn.E).setY(0).normalize();F.setFromNormalAndCoplanarPoint(U,nn.E.clone().addScaledVector(U,125))}else F.set(new X(0,1,0),1e5);let x=Dt.map(([U,re,$])=>{let oe=!!nn&&Math.hypot(re-nn.E.x,-$-nn.E.z)<105;return U.visible=!oe,oe}),G=new $t().makeScale(0,0,0);At.forEach((U,re)=>Dt.bulbs.setMatrixAt(re,x[Dt.findIndex($=>$[0]===U.parent)]?G:U.matrixWorld)),Dt.bulbs.instanceMatrix.needsUpdate=!0}let pn={targets:Be,men:Ht,runners:N,crowd(x){for(let G of xt)for(let U of G.m)U.count=Math.round(G.n*x);K?.thin?.(x)},renderer:t,scene:n,camera:s,count:()=>({people:ve,tris:t.info.render.triangles,calls:t.info.render.calls}),ballAt(){let x=B.position.clone().project(s);return[(x.x+1)/2,(1-x.y)/2]},size(x,G,U=1,re){(x!==dt||G!==wt||U!==Ft)&&(t.setPixelRatio(U),t.setSize(x,G,!1),t.shadowMap.needsUpdate=!0),dt=x,wt=G,Ft=U,s.aspect=x/G;let $=re||{y:0,h:G};st=[$.left??0,$.right??1],s.fov=Qt=bn(2*Math.atan(Math.tan(23.5*Kt)*(G/x)*(x/G<1?1.35:1.16))/Kt,24,100),Ye=x/G<1,fn=$.h/G,vn=(G/2-($.y+$.h/2))*.92/G,Yt===null&&(Yt=vn),On(0)},play(x,G){if(Ee=x,le.forEach(ge=>{n.remove(ge),ge.geometry.dispose()}),le=[],ie.value=0,Ve=0,mt=0,on=En=0,nn=null,m.value=1,W.visible=!1,qt.visible=!1,ke.fill(-9),Ge.fill(-999),ue.copy(_e),je.copy(he),B.visible=J.visible=V.visible=!!x,be=!1,rt.forEach(ge=>{ge.at=-1,ge.tip.rotation.x=0,ge.lit.emissiveIntensity=.32,ge.lit.emissive.set("#fff")}),D("CAGE NIGHT",G||"PLAY BALL"),!x||x.pts.length<3){Ee=null;return}let U=Math.max(1,Math.floor(x.pts.length/220)),re=x.pts.filter((ge,me)=>me%U===0||me===x.pts.length-1).map(ge=>Et(ge[0],ge[1],Math.max(.35,ge[2]))),$=ge=>{let me=new Xi(ge);return me.getPointAt=(Fe,it)=>me.getPoint(Fe,it),me.getTangentAt=(Fe,it)=>me.getTangent(Fe,it),me};nt=$(re);let oe=[re[0]];Ce=[0];for(let ge=1;ge<re.length;ge++)re[ge].distanceTo(oe.at(-1))>.02&&oe.push(re[ge]),Ce.push(oe.length-1);Pe=oe.length===re.length||oe.length<4?nt:$(oe),Pe===nt&&(Ce=null),Ln(1)},again:x=>Mi(x)&&!pn.calm?x.secs+hs:1/0,length:x=>x.secs+(Mi(x)&&!pn.calm?hs+x.secs+vi:0),frame(x,G,U=G){let re=bn(U-zt,0,.1);if(zt=U,ye.value=U%1e3,Ee&&G>=pn.again(Ee)&&(G-=pn.again(Ee),x=Math.min(1,G/Ee.secs),nn||(nn=In(),Ln(2.6),qt.visible=!1,ke.fill(-9),Ve=99,m.value=.8,on=En=0,Ye||(bt=1.2))),Ee){let $=bn(x,.004,1),oe=nt.getPoint($),ge=oe.distanceTo(s.position);le.forEach(et=>et.geometry.setDrawRange(0,Math.ceil((Ce?Ce[Math.round($*(Ce.length-1))]/Ce.at(-1):$)*160)*42)),B.position.copy(oe),B.scale.setScalar(bn(ge*.0062,.5,nn?2.3:1.6)),J.position.copy(oe),J.scale.setScalar(bn(ge*.06,4,15));let me=Ee.cut<1/0&&$*Ee.pts.length>Ee.cut;V.visible=!me&&oe.y>.5,V.position.set(oe.x,.12,oe.z),V.scale.setScalar(1+oe.y*.012);for(let et of nn?[]:Ee.marks||[])if($*Ee.pts.length>et.i){let Ue=rt.find(ut=>ut.id===et.id);if(!Ue)continue;Ue.at<0&&(Ue.at=G,ie.value=Math.max(ie.value,.7));let Ze=G-Ue.at;Ue.lit.emissive.set("#ffc24a"),Ue.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(Ze*14))*Math.exp(-Ze*1.2),Ue.ramp||(Ue.tip.rotation.x=-.85*(1-Math.exp(-Ze*5)*Math.cos(Ze*9)))}let Fe=Rs(Math.min(1,$*1.25)),it=Ee.call==="over"?1:.8;if(_t.copy(_e).lerp(Et(oe.x*.3,-oe.z*.24-40,20+oe.y*.07),Fe*it),ot.copy(he).lerp(oe,(Ye?.3:.42)*Fe),ot.x=oe.x*(Ye?.28:.72)*Fe,Ee.call==="over"&&x>=1){let et=Rs(bn((G-Ee.secs)/1.6,0,1));_t.lerp(Et(oe.x*.16,-57,24),et),ot.lerp(Et(oe.x*(Ye?.55:.62),130,Ye?24:36),et)}if(x>=1){let et=Ee.call==="over"?0:Rs(bn((G-Ee.secs)/3,0,1));_t.lerp(Et(oe.x*.12,-52,26),et*.7),ot.lerp(he,et*.55),W.visible=Ee.call!=="over"||oe.y<1,W.position.set(oe.x,Math.max(.2,oe.y-.3),oe.z),W.scale.setScalar(1+.25*Math.sin(G*5))}if(Ee.ump&&!nn){let et=Rs(bn((G-Ee.ump.at+1.5)/1.1,0,1))*(1-Rs(bn((G-Ee.ump.at-1.9)/1.2,0,1))),[Ue,Ze]=un(z,45);_t.lerp(Et(Ue*(Ye?.7:.52),Ze*.2-26,15),et),ot.lerp(Et(Ue,Ze,4),et)}nn?(ue.copy(nn.E).lerp(nn.mid,.05*Rs(bn(G/(Ee.secs+2),0,1))),ue.y=nn.E.y,je.copy(nn.A)):(ue.lerp(_t,1-Math.exp(-re*3.2)),je.lerp(ot,1-Math.exp(-re*4)));let Wt=Ee.call==="over",vt=x>=1;sn=!!nn||!vt&&!pn.calm&&G>0,Wt&&vt&&!pn.calm&&!nn&&(m.value=Math.max(.28,m.value-re*.9)),ie.value=Wt&&me&&!pn.calm?Math.min(1,ie.value+re*1.6):Math.max(0,ie.value-re*.2),Wt&&me&&!be&&(be=!0,D("WAY BACK","GONE!")),Wt&&vt&&!pn.calm&&!nn&&(qt.visible=!0,(G>mt||!Ve)&&(Ve<18&&q(G),Ve++,mt=G+(Ve<5?.1:.22)+Math.random()*.18))}else Ie.length?(sn=!1,ue.set(Math.sin(U*.12)*7,(l||c?47:a?54:37)+Math.sin(U*.09)*2,l||c?106:a?124:76),je.copy(Et(0,a?66:70,5))):(sn=!1,ue.set(Math.sin(U*.12)*16,31+Math.sin(U*.09)*3,62),je.copy(he));if(qt.visible){for(let $=0;$<He;$++){let oe=G-ke[$];if(oe>2.2||oe<-.05){Ge[$*3+1]=-999;continue}let ge=Math.exp(-re*1.5);for(let Fe=0;Fe<3;Fe++)at[$*3+Fe]*=ge,Ge[$*3+Fe]+=at[$*3+Fe]*re;at[$*3+1]-=9*re;let me=Math.exp(-re*(oe>1.2?2.6:.35));ze[$*3]*=me,ze[$*3+1]*=me,ze[$*3+2]*=me}pt.attributes.position.needsUpdate=pt.attributes.color.needsUpdate=!0}Ie.length&&ft(Ee?Math.min(G,Ee.secs):0,U),On(re);for(let $ of xt[1].m)$.visible=!!nn;_n();{let $=Ze=>Math.hypot(Ze.x-ue.x,Ze.z-ue.z),oe=Ze=>Math.atan2(Ze.y-ue.y,$(Ze)),ge=Ze=>Math.atan2(Ze.x-ue.x,ue.z-Ze.z),me=s.fov*Kt/2,Fe=Math.atan(Math.tan(me)*dt/wt),it=0,Wt=0;if(Ee){let Ze=B.position,ut=oe(Ze)-oe(je),Ot=ge(Ze)-ge(je),Le=me*fn*(nn?.86:.7),Pt=Fe*(nn?.9:Ye?.6:.72);it=bn(0,ut-Le,ut+Le),Wt=Ot>Pt?Ot-Pt:Ot<-Pt?Ot+Pt:0}let vt=(Ze,ut)=>Ze+(ut-Ze)*(1-Math.exp(-re*(Math.abs(ut)>Math.abs(Ze)?14:sn?.5:2)));if(on=vt(on,it),Ee){let Ze=oe(B.position)-oe(je),ut=me*fn*.74;on=bn(on,Ze-ut,Ze+ut)}En=vt(En,Wt);let et=oe(je)+on,Ue=ge(je)+En;Mt.set(ue.x+Math.sin(Ue)*Math.cos(et)*100,ue.y+Math.sin(et)*100,ue.z-Math.cos(Ue)*Math.cos(et)*100)}s.position.copy(ue),s.lookAt(Mt),s.updateMatrixWorld();{let $=me=>(_t.set(me,0,0).applyMatrix4(De.matrixWorld).project(s).x+1)/2,oe=$(-26)>st[0]&&$(26)<st[1]||a,ge=De.material.color;ge.setScalar(bn(ge.r+(oe?1:-1)*Math.max(re,.016)*5,0,1))}t.render(n,s)},stop(){le.forEach(x=>x.geometry.dispose()),n.traverse(x=>{x.geometry?.dispose();for(let G of[].concat(x.material||[])){for(let U in G)G[U]?.isTexture&&G[U].dispose();G.dispose()}}),t.dispose()}};return pn}return bf(F_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
