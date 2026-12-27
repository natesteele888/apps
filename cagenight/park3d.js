var Park3D=(()=>{var Rl=Object.defineProperty;var pf=Object.getOwnPropertyDescriptor;var mf=Object.getOwnPropertyNames;var gf=Object.prototype.hasOwnProperty;var _f=(i,e)=>{for(var t in e)Rl(i,t,{get:e[t],enumerable:!0})},xf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of mf(e))!gf.call(i,s)&&s!==t&&Rl(i,s,{get:()=>e[s],enumerable:!(n=pf(e,s))||n.enumerable});return i};var yf=i=>xf(Rl({},"__esModule",{value:!0}),i);var P_={};_f(P_,{stadium:()=>I_});var Gh=0,pc=1,kh=2;var ta=1,Vh=2,rr=3,qi=0,sn=1,ht=2,hs=0,Yi=1,Zn=2,mc=3,gc=4,Hh=5;var us=100,Wh=101,Xh=102,qh=103,Yh=104,Zh=200,Jh=201,$h=202,Kh=203,_c=204,xc=205,Qh=206,jh=207,eu=208,tu=209,nu=210,iu=211,su=212,ru=213,au=214,Ja=0,$a=1,Ka=2,ks=3,Qa=4,ja=5,eo=6,to=7,yc=0,ou=1,lu=2,ui=0,vc=1,Mc=2,Sc=3,na=4,bc=5,Tc=6,wc=7;var Ac=300,Ei=301,Zi=302,ia=303,sa=304,gn=1e3,si=1001,no=1002,en=1003,Io=1004;var Ec=1005;var wn=1006,cu=1007;var fs=1008;var In=1009,Rc=1010,Cc=1011,ar=1012,Po=1013,Jn=1014,En=1015,$n=1016,Lo=1017,Do=1018,ds=1020,Ic=35902,Pc=35899,Lc=1021,Dc=1022,Kn=1023,oi=1026,fi=1027,No=1028,Uo=1029,Ji=1030,Fo=1031;var Oo=1033,ra=33776,aa=33777,oa=33778,la=33779,Bo=35840,zo=35841,Go=35842,ko=35843,Vo=36196,Ho=37492,Wo=37496,Xo=37488,qo=37489,ca=37490,Yo=37491,Zo=37808,Jo=37809,$o=37810,Ko=37811,Qo=37812,jo=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,al=37820,ol=37821,ll=36492,cl=36494,hl=36495,ul=36283,fl=36284,ha=36285,dl=36286;var br=2300,io=2301,Ya=2302,ic=2303,sc=2400,rc=2401,ac=2402;var hu=3200;var pl=0,uu=1,Qn="",pn="srgb",Tr="srgb-linear",wr="linear",kt="srgb";var Za=7680;var fu=519,du=512,pu=513,mu=514,Nc=515,gu=516,_u=517,Uc=518,Fc=519,Oc=35044;var Bc="300 es",zn=2e3,Vs=2001;function vf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Mf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mf.Float16Array=Float16Array);function Sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xu(){let i=Ar("canvas");return i.style.display="block",i}var th={},Hs=null;function Er(...i){let e="THREE."+i.shift();Hs?Hs("log",e,...i):console.log(e,...i)}function yu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function mt(...i){i=yu(i);let e="THREE."+i.shift();if(Hs)Hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ft(...i){i=yu(i);let e="THREE."+i.shift();if(Hs)Hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ri(...i){let e=i.join(" ");e in th||(th[e]=!0,mt(...i))}function vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Mu={[Ja]:Ja,[Ka]:eo,[Qa]:Qa,[ks]:ja,[$a]:$a,[eo]:Ka,[to]:to,[ja]:ks},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cl=Math.PI/180,so=180/Math.PI;function $i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function bf(i,e){return(i%e+e)%e}function Il(i,e,t){return(1-t)*i+t*e}function ml(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Su(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],T=r[a+3];if(u!==T||l!==f||c!==d||h!==_){let m=l*f+c*d+h*_+u*T;m<0&&(f=-f,d=-d,_=-_,T=-T,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),A=Math.sin(x);g=Math.sin(g*x)/A,o=Math.sin(o*x)/A,l=l*g+f*o,c=c*g+d*o,h=h*g+_*o,u=u*g+T*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+_*o,u=u*g+T*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*d-c*f,e[t+1]=l*_+h*f+c*u-o*d,e[t+2]=c*_+h*d+o*f-l*u,e[t+3]=h*_-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"YZX":this._x=f*h*u+c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u-f*d*_;break;case"XZY":this._x=f*h*u-c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u+f*d*_;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new H,nh=new yn,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],T=s[0],m=s[3],g=s[6],x=s[1],A=s[4],v=s[7],R=s[2],b=s[5],p=s[8];return r[0]=a*T+o*x+l*R,r[3]=a*m+o*A+l*b,r[6]=a*g+o*v+l*p,r[1]=c*T+h*x+u*R,r[4]=c*m+h*A+u*b,r[7]=c*g+h*v+u*p,r[2]=f*T+d*x+_*R,r[5]=f*m+d*A+_*b,r[8]=f*g+d*v+_*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,_=t*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=u*T,e[1]=(s*c-h*n)*T,e[2]=(o*n-s*a)*T,e[3]=f*T,e[4]=(h*t-s*l)*T,e[5]=(s*r-o*t)*T,e[6]=d*T,e[7]=(n*l-c*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new Mt,ih=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tf(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:e,whitePoint:n,transfer:wr,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var Ut=Tf();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ss===void 0&&(Ss=Ar("canvas")),Ss.width=e.width,Ss.height=e.height;let s=Ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wf=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dl(s[a].image)):r.push(Dl(s[a]))}else r=Dl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var Af=0,Nl=new H,An=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=wn,a=fs,o=Kn,l=In,c=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=$i(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Ac;An.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],_=l[9],T=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-T)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+T)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,v=(d+1)/2,R=(g+1)/2,b=(h+f)/4,p=(u+T)/4,w=(_+m)/4;return A>v&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=p/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=p/r,s=w/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-_)*(m-_)+(u-T)*(u-T)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(u-T)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rr=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var It=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,_,T,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,_,T,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,_,T,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=_,g[11]=T,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,_=o*h,T=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+_*c,t[5]=f-T*c,t[9]=-o*l,t[2]=T-f*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,_=c*h,T=c*u;t[0]=f+T*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-_,t[6]=T+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,_=c*h,T=c*u;t[0]=f-T*o,t[4]=-a*u,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*h,t[9]=T-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,_=o*h,T=o*u;t[0]=l*h,t[4]=_*c-d,t[8]=f*c+T,t[1]=l*u,t[5]=T*c+f,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,_=o*l,T=o*c;t[0]=l*h,t[4]=T-f*u,t[8]=_*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+_,t[10]=f-T*u}else if(e.order==="XZY"){let f=a*l,d=a*c,_=o*l,T=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+T,t[5]=a*h,t[9]=d*u-_,t[2]=_*u-d,t[6]=o*h,t[10]=T*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ef,e,Rf)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Di.crossVectors(n,Pn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Di.crossVectors(n,Pn)),Di.normalize(),pa.crossVectors(Pn,Di),s[0]=Di.x,s[4]=pa.x,s[8]=Pn.x,s[1]=Di.y,s[5]=pa.y,s[9]=Pn.y,s[2]=Di.z,s[6]=pa.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],T=n[6],m=n[10],g=n[14],x=n[3],A=n[7],v=n[11],R=n[15],b=s[0],p=s[4],w=s[8],B=s[12],P=s[1],K=s[5],re=s[9],Z=s[13],ae=s[2],fe=s[6],pe=s[10],Q=s[14],Ee=s[3],U=s[7],z=s[11],ie=s[15];return r[0]=a*b+o*P+l*ae+c*Ee,r[4]=a*p+o*K+l*fe+c*U,r[8]=a*w+o*re+l*pe+c*z,r[12]=a*B+o*Z+l*Q+c*ie,r[1]=h*b+u*P+f*ae+d*Ee,r[5]=h*p+u*K+f*fe+d*U,r[9]=h*w+u*re+f*pe+d*z,r[13]=h*B+u*Z+f*Q+d*ie,r[2]=_*b+T*P+m*ae+g*Ee,r[6]=_*p+T*K+m*fe+g*U,r[10]=_*w+T*re+m*pe+g*z,r[14]=_*B+T*Z+m*Q+g*ie,r[3]=x*b+A*P+v*ae+R*Ee,r[7]=x*p+A*K+v*fe+R*U,r[11]=x*w+A*re+v*pe+R*z,r[15]=x*B+A*Z+v*Q+R*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],_=e[3],T=e[7],m=e[11],g=e[15],x=l*d-c*f,A=o*d-c*u,v=o*f-l*u,R=a*d-c*h,b=a*f-l*h,p=a*u-o*h;return t*(T*x-m*A+g*v)-n*(_*x-m*R+g*b)+s*(_*A-T*R+g*p)-r*(_*v-T*b+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],_=e[12],T=e[13],m=e[14],g=e[15],x=t*o-n*a,A=t*l-s*a,v=t*c-r*a,R=n*l-s*o,b=n*c-r*o,p=s*c-r*l,w=h*T-u*_,B=h*m-f*_,P=h*g-d*_,K=u*m-f*T,re=u*g-d*T,Z=f*g-d*m,ae=x*Z-A*re+v*K+R*P-b*B+p*w;if(ae===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let fe=1/ae;return e[0]=(o*Z-l*re+c*K)*fe,e[1]=(s*re-n*Z-r*K)*fe,e[2]=(T*p-m*b+g*R)*fe,e[3]=(f*b-u*p-d*R)*fe,e[4]=(l*P-a*Z-c*B)*fe,e[5]=(t*Z-s*P+r*B)*fe,e[6]=(m*v-_*p-g*A)*fe,e[7]=(h*p-f*v+d*A)*fe,e[8]=(a*re-o*P+c*w)*fe,e[9]=(n*P-t*re-r*w)*fe,e[10]=(_*b-T*v+g*x)*fe,e[11]=(u*v-h*b-d*x)*fe,e[12]=(o*B-a*K-l*w)*fe,e[13]=(t*K-n*B+s*w)*fe,e[14]=(T*A-_*R-m*x)*fe,e[15]=(h*R-u*A+f*x)*fe,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,_=r*u,T=a*h,m=a*u,g=o*u,x=l*c,A=l*h,v=l*u,R=n.x,b=n.y,p=n.z;return s[0]=(1-(T+g))*R,s[1]=(d+v)*R,s[2]=(_-A)*R,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+g))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(_+A)*p,s[9]=(m-x)*p,s[10]=(1-(f+T))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wn.copy(this);let c=1/a,h=1/o,u=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=zn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),_,T;if(l)_=r/(a-r),T=a*r/(a-r);else if(o===zn)_=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===Vs)_=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),_,T;if(l)_=1/(a-r),T=a/(a-r);else if(o===zn)_=-2/(a-r),T=-(a+r)/(a-r);else if(o===Vs)_=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new H,Wn=new It,Ef=new H(0,0,0),Rf=new H(1,1,1),Di=new H,pa=new H,Pn=new H,rh=new It,ah=new yn,Ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ah.setFromEuler(this),this.setFromQuaternion(ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cf=0,oh=new H,Ts=new yn,xi=new It,ma=new H,ur=new H,If=new H,Pf=new yn,lh=new H(1,0,0),ch=new H(0,1,0),hh=new H(0,0,1),uh={type:"added"},Lf={type:"removed"},ws={type:"childadded",child:null},Ul={type:"childremoved",child:null},Fl=!0,Ol=!0,dn=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Ti,n=new yn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new Mt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=Fl,this.matrixWorldAutoUpdate=Ol,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(hh,e)}translateOnAxis(e,t){return oh.copy(e).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(ur,ma,this.up):xi.lookAt(ma,ur,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(xi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uh),ws.child=e,this.dispatchEvent(ws),ws.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lf),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uh),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,If),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol=e}};dn.DEFAULT_UP=new H(0,1,0);var mn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Df={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let T of e.hand.values()){let m=t.getJointPose(T,n),g=this._getHandJoint(c,T);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Df)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function Bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ut.workingColorSpace){if(e=bf(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bl(a,r,e+1/3),this.g=Bl(a,r,e),this.b=Bl(a,r,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=Tu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return Ut.workingToColorSpace(xn.copy(this),e),Math.round(Lt(xn.r*255,0,255))*65536+Math.round(Lt(xn.g*255,0,255))*256+Math.round(Lt(xn.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=pn){Ut.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Qi),Xn.s===0&&(Xn.h=Qi.h),Qi.s===0&&(Qi.h=Xn.h);let n=Il(Xn.h,Qi.h,t),s=Il(Xn.s,Qi.s,t),r=Il(Xn.l,Qi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new ot;ot.NAMES=Tu;var qs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ot(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new H,yi=new H,zl=new H,vi=new H,As=new H,Es=new H,fh=new H,Gl=new H,kl=new H,Vl=new H,Hl=new Jt,Wl=new Jt,Xl=new Jt,Ys=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),yi.subVectors(n,t),zl.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(yi),l=qn.dot(zl),c=yi.dot(yi),h=yi.dot(zl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Hl.setScalar(0),Wl.setScalar(0),Xl.setScalar(0),Hl.fromBufferAttribute(e,t),Wl.fromBufferAttribute(e,n),Xl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Wl,r.y),a.addScaledVector(Xl,r.z),a}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),yi.subVectors(e,t),qn.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),qn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;As.subVectors(s,n),Es.subVectors(r,n),Gl.subVectors(e,n);let l=As.dot(Gl),c=Es.dot(Gl);if(l<=0&&c<=0)return t.copy(n);kl.subVectors(e,s);let h=As.dot(kl),u=Es.dot(kl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(As,a);Vl.subVectors(e,r);let d=As.dot(Vl),_=Es.dot(Vl);if(_>=0&&d<=_)return t.copy(r);let T=d*c-l*_;if(T<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Es,o);let m=h*_-d*u;if(m<=0&&u-h>=0&&d-_>=0)return fh.subVectors(r,s),o=(u-h)/(u-h+(d-_)),t.copy(s).addScaledVector(fh,o);let g=1/(m+T+f);return a=T*g,o=f*g,t.copy(n).addScaledVector(As,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ci=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fr),_a.subVectors(this.max,fr),Rs.subVectors(e.a,fr),Cs.subVectors(e.b,fr),Is.subVectors(e.c,fr),!ql(Nf,Rs,Cs,Is,_a)))return!1;Ni.subVectors(Cs,Rs),Ui.subVectors(Is,Cs),ji.subVectors(Rs,Is);let t=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-ji.z,ji.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,ji.z,0,-ji.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-ji.y,ji.x,0];return ql(t,Rs,Cs,Is,_a)?(xa.crossVectors(Ni,Ui),t=[xa.x,xa.y,xa.z],ql(t,Rs,Cs,Is,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new H,new H,new H,new H,new H,new H,new H,new H],Yn=new H,ga=new ci,Rs=new H,Cs=new H,Is=new H,Ni=new H,Ui=new H,ji=new H,fr=new H,_a=new H,xa=new H,es=new H,Nf=[1,0,0,0,1,0,0,0,1];function ql(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var an=new H,ya=new Pe,Uf=0,fn=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?gl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bu(e,this.array)}};var Zs=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Js=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ff=new ci,dr=new H,Yl=new H,wi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ff.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(Yl)),this.expandByPoint(dr.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Of=0,Bn=new It,Zl=new dn,Ps=new H,Ln=new ci,pr=new ci,ni=new H,va=new H,Ma=new H,Xt=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vf(e)?Js:Zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(va.addVectors(this.boundingBox.min,Ln.min),Ma.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(va),this.boundingBox.expandByPoint(Ma)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(va.addVectors(Ln.min,pr.min),Ma.addVectors(Ln.max,pr.max),Ln.expandByPoint(va),Ln.expandByPoint(Ma)):(Ln.expandByPoint(pr.min),Ln.expandByPoint(pr.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ni.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ni.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(e,c),ni.add(Ps)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new H,l[B]=new H;let h=new H,u=new H,f=new H,d=new Pe,_=new Pe,T=new Pe,m=new H,g=new H;function x(B,P,K){c[B]=c[P]=c[K]=1,h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,K),d.fromBufferAttribute(r,B),_.fromBufferAttribute(r,P),T.fromBufferAttribute(r,K),u.sub(h),f.sub(h),_.sub(d),T.sub(d);let re=1/(_.x*T.y-T.x*_.y);isFinite(re)&&(m.copy(u).multiplyScalar(T.y).addScaledVector(f,-_.y).multiplyScalar(re),g.copy(f).multiplyScalar(_.x).addScaledVector(u,-T.x).multiplyScalar(re),o[B].add(m),o[P].add(m),o[K].add(m),l[B].add(g),l[P].add(g),l[K].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let B=0,P=A.length;B<P;++B){let K=A[B],re=K.start,Z=K.count;for(let ae=re,fe=Math.min(e.count,re+Z);ae<fe;ae+=3)x(e.getX(ae+0),e.getX(ae+1),e.getX(ae+2))}let v=new H,R=new H,b=new H,p=new H;function w(B){b.fromBufferAttribute(s,B),p.copy(b);let P=o[B];v.copy(P),v.sub(b.multiplyScalar(b.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(p.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(p,v).normalize()),R.crossVectors(p,P);let re=R.dot(l[B])<0?-1:1;a.setXYZW(B,v.x,v.y,v.z,re)}for(let B=0,P=n.count;B<P;++B)c[B]&&w(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),T=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,_=0;for(let T=0,m=l.length;T<m;T++){o.isInterleavedBufferAttribute?d=l[T]*o.data.stride+o.offset:d=l[T]*h;for(let g=0;g<h;g++)f[_++]=c[d++]}return new fn(f,h,u)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$i()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new H,$s=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?gl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bu(e,this.data.array)}},Jl=new H,Bf=new H,zf=new Mt,Dn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Jl.subVectors(n,t).cross(Bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zf.getNormalMatrix(e),s=this.coplanarPoint(Jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gf=0,hi=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Yi,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=xc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oi=class extends hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ls,mr=new H,Ds=new H,Ns=new H,Us=new Pe,gr=new Pe,wu=new It,Sa=new H,_r=new H,ba=new H,ph=new Pe,$l=new Pe,mh=new Pe,is=class extends dn{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new Xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pr(t,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new $s(n,3,0,!1)),Ls.setAttribute("uv",new $s(n,2,3,!1))}this.geometry=Ls,this.material=e,this.center=new Pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),wu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ns.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ta(Sa.set(-.5,-.5,0),Ns,a,Ds,s,r),Ta(_r.set(.5,-.5,0),Ns,a,Ds,s,r),Ta(ba.set(.5,.5,0),Ns,a,Ds,s,r),ph.set(0,0),$l.set(1,0),mh.set(1,1);let o=e.ray.intersectTriangle(Sa,_r,ba,!1,mr);if(o===null&&(Ta(_r.set(-.5,.5,0),Ns,a,Ds,s,r),$l.set(0,1),o=e.ray.intersectTriangle(Sa,ba,_r,!1,mr),o===null))return;let l=e.ray.origin.distanceTo(mr);l<e.near||l>e.far||t.push({distance:l,point:mr.clone(),uv:Ys.getInterpolation(mr,Sa,_r,ba,ph,$l,mh,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ta(i,e,t,n,s,r){Us.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(gr.x=r*Us.x-s*Us.y,gr.y=s*Us.x+r*Us.y):gr.copy(Us),i.copy(e),i.x+=gr.x,i.y+=gr.y,i.applyMatrix4(wu)}var Si=new H,Kl=new H,wa=new H,Aa=new H,Lr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Kl.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),Aa.copy(this.origin).sub(Kl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wa),o=Aa.dot(this.direction),l=-Aa.dot(wa),c=Aa.lengthSq(),h=Math.abs(1-a*a),u,f,d,_;if(h>0)if(u=a*l-o,f=a*o-l,_=r*h,u>=0)if(f>=-_)if(f<=_){let T=1/h;u*=T,f*=T,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kl).addScaledVector(wa,f),d}intersectSphere(e,t){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,_=t.x-a.x,T=t.y-a.y,m=t.z-a.z,g=n.x-a.x,x=n.y-a.y,A=n.z-a.z,v=Math.abs(l),R=Math.abs(c),b=Math.abs(h),p,w,B,P,K,re,Z,ae,fe,pe,Q,Ee;if(v>=R&&v>=b?(B=l,re=u,fe=_,Ee=g,l>=0?(p=c,w=h,P=f,K=d,Z=T,ae=m,pe=x,Q=A):(p=h,w=c,P=d,K=f,Z=m,ae=T,pe=A,Q=x)):R>=b?(B=c,re=f,fe=T,Ee=x,c>=0?(p=h,w=l,P=d,K=u,Z=m,ae=_,pe=A,Q=g):(p=l,w=h,P=u,K=d,Z=_,ae=m,pe=g,Q=A)):(B=h,re=d,fe=m,Ee=A,h>=0?(p=l,w=c,P=u,K=f,Z=_,ae=T,pe=g,Q=x):(p=c,w=l,P=f,K=u,Z=T,ae=_,pe=x,Q=g)),B===0)return null;let U=p/B,z=w/B,ie=1/B,J=P-U*re,ge=K-z*re,N=Z-U*fe,te=ae-z*fe,E=pe-U*Ee,I=Q-z*Ee,D=E*te-I*N,j=J*I-ge*E,se=N*ge-te*J;if(s){if(D<0||j<0||se<0)return null}else if((D<0||j<0||se<0)&&(D>0||j>0||se>0))return null;let oe=D+j+se;if(oe===0)return null;let X=ie*(D*re+j*fe+se*Ee);return(oe>0?X<0:X>0)?null:this.at(X/oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gh=new It,ts=new Lr,Ea=new wi,_h=new H,Ra=new H,Ca=new H,Ia=new H,xh=new H,yh=new H,vh=new H,Pa=new Pe,La=new Pe,Da=new Pe,Ql=new Jt,Na=new Jt,Mh=new H,Ua=new H,wt=class extends dn{constructor(e=new Xt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Na.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ql.fromBufferAttribute(a[c],t),o?Na.addScaledVector(Ql,u):Na.addScaledVector(Ql.sub(n),u))}n.add(Na)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(Ea.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ea,_h)===null||ts.origin.distanceToSquared(_h)>(e.far-e.near)**2))&&(gh.copy(r).invert(),ts.copy(e.ray).applyMatrix4(gh),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,T=f.length;_<T;_++){let m=f[_],g=a[m.materialIndex],x=Math.max(m.start,d.start),A=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,R=A;v<R;v+=3){let b=o.getX(v),p=o.getX(v+1),w=o.getX(v+2);s=Fa(this,g,e,n,c,h,u,b,p,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),T=Math.min(o.count,d.start+d.count);for(let m=_,g=T;m<g;m+=3){let x=o.getX(m),A=o.getX(m+1),v=o.getX(m+2);s=Fa(this,a,e,n,c,h,u,x,A,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,T=f.length;_<T;_++){let m=f[_],g=a[m.materialIndex],x=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,R=A;v<R;v+=3){let b=v,p=v+1,w=v+2;s=Fa(this,g,e,n,c,h,u,b,p,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),T=Math.min(l.count,d.start+d.count);for(let m=_,g=T;m<g;m+=3){let x=m,A=m+1,v=m+2;s=Fa(this,a,e,n,c,h,u,x,A,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function kf(i,e,t,n,s,r,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===qi,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ra),i.getVertexAttribute("position",l,Ca),i.getVertexAttribute("position",c,Ia);let h=kf(i,e,t,n,Ra,Ca,Ia,Mh);if(h){let u=new H;Ys.getBarycoord(Mh,Ra,Ca,Ia,u),s&&(i.getVertexAttribute("uv",o,Pa),i.getVertexAttribute("uv",l,La),i.getVertexAttribute("uv",c,Da),h.uv=new Pe().addScaledVector(Pa,u.x).addScaledVector(La,u.y).addScaledVector(Da,u.z)),r&&(i.getVertexAttribute("uv1",o,Pa),i.getVertexAttribute("uv1",l,La),i.getVertexAttribute("uv1",c,Da),h.uv1=new Pe().addScaledVector(Pa,u.x).addScaledVector(La,u.y).addScaledVector(Da,u.z)),a&&(i.getVertexAttribute("normal",o,xh),i.getVertexAttribute("normal",l,yh),i.getVertexAttribute("normal",c,vh),h.normal=new H().addScaledVector(xh,u.x).addScaledVector(yh,u.y).addScaledVector(vh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new H,materialIndex:0};Ys.getNormal(Ra,Ca,Ia,f.normal),h.face=f,h.barycoord=u}return h}var Dr=class extends An{constructor(e=null,t=1,n=1,s,r,a,o,l,c=en,h=en,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new It,Sh=new It,Oa=[],bh=new ci,Vf=new It,xr=new wt,yr=new wi,Gn=class extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),bh.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(bh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),yr.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Sh.multiplyMatrices(n,Fs),xr.matrixWorld=Sh,xr.raycast(e,Oa);for(let a=0,o=Oa.length;a<o;a++){let l=Oa[a];l.instanceId=r,l.object=this,t.push(l)}Oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(s*this.count),s,this.count,No,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new wi,Hf=new Pe(.5,.5),Ba=new H,Bi=class{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],_=r[8],T=r[9],m=r[10],g=r[11],x=r[12],A=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,g-_,R-x).normalize(),s[1].setComponents(c+a,d+h,g+_,R+x).normalize(),s[2].setComponents(c+o,d+u,g+T,R+A).normalize(),s[3].setComponents(c-o,d-u,g-T,R-A).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,g-m,R-v).normalize();else if(s[4].setComponents(c-l,d-f,g-m,R-v).normalize(),t===zn)s[5].setComponents(c+l,d+f,g+m,R+v).normalize();else if(t===Vs)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=Hf.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Th=new It,lo=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(Th,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var zi=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wh=new It,oc=new Lr,za=new wi,Ga=new H,ss=class extends dn{constructor(e=new Xt,t=new zi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;wh.copy(s).invert(),oc.copy(e.ray).applyMatrix4(wh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=f,T=d;_<T;_++){let m=c.getX(_);Ga.fromBufferAttribute(u,m),Ah(Ga,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let _=f,T=d;_<T;_++)Ga.fromBufferAttribute(u,_),Ah(Ga,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ah(i,e,t,n,s,r,a){let o=oc.distanceSqToPoint(i);if(o<t){let l=new H;oc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Nr=class extends An{constructor(e=[],t=Ei,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qs=class extends An{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends An{constructor(e,t,n=Jn,s,r,a,o=en,l=en,c,h=oi,u=1){if(h!==oi&&h!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ur=class extends Ai{constructor(e,t=Jn,n=Ei,s,r,a=en,o=en,l,c=oi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fr=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gt=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function _(T,m,g,x,A,v,R,b,p,w,B){let P=v/p,K=R/w,re=v/2,Z=R/2,ae=b/2,fe=p+1,pe=w+1,Q=0,Ee=0,U=new H;for(let z=0;z<pe;z++){let ie=z*K-Z;for(let J=0;J<fe;J++){let ge=J*P-re;U[T]=ge*x,U[m]=ie*A,U[g]=ae,c.push(U.x,U.y,U.z),U[T]=0,U[m]=0,U[g]=b>0?1:-1,h.push(U.x,U.y,U.z),u.push(J/p),u.push(1-z/w),Q+=1}}for(let z=0;z<w;z++)for(let ie=0;ie<p;ie++){let J=f+ie+fe*z,ge=f+ie+fe*(z+1),N=f+(ie+1)+fe*(z+1),te=f+(ie+1)+fe*z;l.push(J,ge,te),l.push(ge,N,te),Ee+=6}o.addGroup(d,Ee,B),d+=Ee,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Gi=class i extends Xt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,_=n*2+r,T=s+1,m=new H,g=new H;for(let x=0;x<=_;x++){let A=0,v=0,R=0,b=0;if(x<=n){let B=x/n,P=B*Math.PI/2;v=-h-e*Math.cos(P),R=e*Math.sin(P),b=-e*Math.cos(P),A=B*u}else if(x<=n+r){let B=(x-n)/r;v=-h+B*t,R=e,b=0,A=u+B*f}else{let B=(x-n-r)/n,P=B*Math.PI/2;v=h+e*Math.sin(P),R=e*Math.cos(P),b=e*Math.sin(P),A=u+f+B*u}let p=Math.max(0,Math.min(1,A/d)),w=0;x===0?w=-.5/s:x===_&&(w=.5/s);for(let B=0;B<=s;B++){let P=B/s,K=P*Math.PI*2,re=Math.sin(K),Z=Math.cos(K);g.x=-R*Z,g.y=v,g.z=R*re,o.push(g.x,g.y,g.z),m.set(-R*Z,b,R*re),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+w,p)}if(x>0){let B=(x-1)*T;for(let P=0;P<s;P++){let K=B+P,re=B+P+1,Z=x*T+P,ae=x*T+P+1;a.push(K,re,Z),a.push(re,ae,Z)}}}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},rs=class i extends Xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new H,h=new Pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ht=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],_=0,T=[],m=n/2,g=0;x(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(d,2));function x(){let v=new H,R=new H,b=0,p=(t-e)/n;for(let w=0;w<=r;w++){let B=[],P=w/r,K=P*(t-e)+e;for(let re=0;re<=s;re++){let Z=re/s,ae=Z*l+o,fe=Math.sin(ae),pe=Math.cos(ae);R.x=K*fe,R.y=-P*n+m,R.z=K*pe,u.push(R.x,R.y,R.z),v.set(fe,p,pe).normalize(),f.push(v.x,v.y,v.z),d.push(Z,1-P),B.push(_++)}T.push(B)}for(let w=0;w<s;w++)for(let B=0;B<r;B++){let P=T[B][w],K=T[B+1][w],re=T[B+1][w+1],Z=T[B][w+1];(e>0||B!==0)&&(h.push(P,K,Z),b+=3),(t>0||B!==r-1)&&(h.push(K,re,Z),b+=3)}c.addGroup(g,b,0),g+=b}function A(v){let R=_,b=new Pe,p=new H,w=0,B=v===!0?e:t,P=v===!0?1:-1;for(let re=1;re<=s;re++)u.push(0,m*P,0),f.push(0,P,0),d.push(.5,.5),_++;let K=_;for(let re=0;re<=s;re++){let ae=re/s*l+o,fe=Math.cos(ae),pe=Math.sin(ae);p.x=B*pe,p.y=m*P,p.z=B*fe,u.push(p.x,p.y,p.z),f.push(0,P,0),b.x=fe*.5+.5,b.y=pe*.5*P+.5,d.push(b.x,b.y),_++}for(let re=0;re<s;re++){let Z=R+re,ae=K+re;v===!0?h.push(ae,ae+1,Z):h.push(ae+1,ae,Z),w+=3}c.addGroup(g,w,v===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},as=class i extends Ht{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Or=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let A=new H,v=new H,R=new H;for(let b=0;b<t.length;b+=3)d(t[b+0],A),d(t[b+1],v),d(t[b+2],R),l(A,v,R,x)}function l(x,A,v,R){let b=R+1,p=[];for(let w=0;w<=b;w++){p[w]=[];let B=x.clone().lerp(v,w/b),P=A.clone().lerp(v,w/b),K=b-w;for(let re=0;re<=K;re++)re===0&&w===b?p[w][re]=B:p[w][re]=B.clone().lerp(P,re/K)}for(let w=0;w<b;w++)for(let B=0;B<2*(b-w)-1;B++){let P=Math.floor(B/2);B%2===0?(f(p[w][P+1]),f(p[w+1][P]),f(p[w][P])):(f(p[w][P+1]),f(p[w+1][P+1]),f(p[w+1][P]))}}function c(x){let A=new H;for(let v=0;v<r.length;v+=3)A.x=r[v+0],A.y=r[v+1],A.z=r[v+2],A.normalize().multiplyScalar(x),r[v+0]=A.x,r[v+1]=A.y,r[v+2]=A.z}function h(){let x=new H;for(let A=0;A<r.length;A+=3){x.x=r[A+0],x.y=r[A+1],x.z=r[A+2];let v=m(x)/2/Math.PI+.5,R=g(x)/Math.PI+.5;a.push(v,1-R)}_(),u()}function u(){for(let x=0;x<a.length;x+=6){let A=a[x+0],v=a[x+2],R=a[x+4],b=Math.max(A,v,R),p=Math.min(A,v,R);b>.9&&p<.1&&(A<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),R<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,A){let v=x*3;A.x=e[v+0],A.y=e[v+1],A.z=e[v+2]}function _(){let x=new H,A=new H,v=new H,R=new H,b=new Pe,p=new Pe,w=new Pe;for(let B=0,P=0;B<r.length;B+=9,P+=6){x.set(r[B+0],r[B+1],r[B+2]),A.set(r[B+3],r[B+4],r[B+5]),v.set(r[B+6],r[B+7],r[B+8]),b.set(a[P+0],a[P+1]),p.set(a[P+2],a[P+3]),w.set(a[P+4],a[P+5]),R.copy(x).add(A).add(v).divideScalar(3);let K=m(R);T(b,P+0,x,K),T(p,P+2,A,K),T(w,P+4,v,K)}}function T(x,A,v,R){R<0&&x.x===1&&(a[A]=x.x-1),v.x===0&&v.z===0&&(a[A]=R/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},js=class i extends Or{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Pe:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new It;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},er=class extends Un{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},co=class extends er{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Eh=new H,Rh=new H,jl=new zc,ec=new zc,tc=new zc,ki=class extends Un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Rh.subVectors(s[0],s[1]).add(s[0]),c=Rh);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Eh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),d),T=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);T<1e-4&&(T=1),_<1e-4&&(_=T),m<1e-4&&(m=T),jl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,T,m),ec.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,T,m),tc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,T,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ec.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),tc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(jl.calc(l),ec.calc(l),tc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ch(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Wf(i,e){let t=1-i;return t*t*e}function Xf(i,e){return 2*(1-i)*i*e}function qf(i,e){return i*i*e}function Mr(i,e,t,n){return Wf(i,e)+Xf(i,t)+qf(i,n)}function Yf(i,e){let t=1-i;return t*t*t*e}function Zf(i,e){let t=1-i;return 3*t*t*i*e}function Jf(i,e){return 3*(1-i)*i*i*e}function $f(i,e){return i*i*i*e}function Sr(i,e,t,n,s){return Yf(i,e)+Zf(i,t)+Jf(i,n)+$f(i,s)}var Br=class extends Un{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sr(e,s.x,r.x,a.x,o.x),Sr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends Un{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sr(e,s.x,r.x,a.x,o.x),Sr(e,s.y,r.y,a.y,o.y),Sr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zr=class extends Un{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Un{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends Un{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(e,s.x,r.x,a.x),Mr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends Un{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(e,s.x,r.x,a.x),Mr(e,s.y,r.y,a.y),Mr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ch(o,l.x,c.x,h.x,u.x),Ch(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},fo=Object.freeze({__proto__:null,ArcCurve:co,CatmullRomCurve3:ki,CubicBezierCurve:Br,CubicBezierCurve3:ho,EllipseCurve:er,LineCurve:zr,LineCurve3:uo,QuadraticBezierCurve:Gr,QuadraticBezierCurve3:kr,SplineCurve:Vr}),po=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hr=class extends po{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new zr(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Gr(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Br(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Vr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new er(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vi=class extends Hr{constructor(e){super(e),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Hr().fromJSON(s))}return this}};function Kf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Au(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=nd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],_=i[f+1];d<o&&(o=d),_<l&&(l=_),d>h&&(h=d),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Wr(r,a,t,o,l,c,0),a}function Au(i,e,t,n,s){let r;if(s===dd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ih(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ih(a/n|0,i[a],i[a+1],r);return r&&tr(r,r.next)&&(qr(r),r=r.next),r}function os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(tr(t,t.next)||jt(t.prev,t,t.next)===0)){if(qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&od(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?jf(i,n,s,r):Qf(i)){e.push(l.i,i.i,c.i),qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ed(os(i),e),Wr(i,e,t,n,s,r,2)):a===2&&td(i,e,t,n,s,r):Wr(os(i),e,t,n,s,r,1);break}}}function Qf(i){let e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=d&&vr(s,o,r,l,a,c,_.x,_.y)&&jt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function jf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(jt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),_=Math.min(h,u,f),T=Math.max(o,l,c),m=Math.max(h,u,f),g=lc(d,_,e,t,n),x=lc(T,m,e,t,n),A=i.prevZ,v=i.nextZ;for(;A&&A.z>=g&&v&&v.z<=x;){if(A.x>=d&&A.x<=T&&A.y>=_&&A.y<=m&&A!==s&&A!==a&&vr(o,h,l,u,c,f,A.x,A.y)&&jt(A.prev,A,A.next)>=0||(A=A.prevZ,v.x>=d&&v.x<=T&&v.y>=_&&v.y<=m&&v!==s&&v!==a&&vr(o,h,l,u,c,f,v.x,v.y)&&jt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;A&&A.z>=g;){if(A.x>=d&&A.x<=T&&A.y>=_&&A.y<=m&&A!==s&&A!==a&&vr(o,h,l,u,c,f,A.x,A.y)&&jt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=T&&v.y>=_&&v.y<=m&&v!==s&&v!==a&&vr(o,h,l,u,c,f,v.x,v.y)&&jt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ed(i,e){let t=i;do{let n=t.prev,s=t.next.next;!tr(n,s)&&Ru(n,t,t.next,s)&&Xr(n,s)&&Xr(s,n)&&(e.push(n.i,t.i,s.i),qr(t),qr(t.next),t=i=s),t=t.next}while(t!==i);return os(t)}function td(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hd(a,o)){let l=Cu(a,o);a=os(a,a.next),l=os(l,l.next),Wr(a,e,t,n,s,r,0),Wr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function nd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Au(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(cd(c))}s.sort(id);for(let r=0;r<s.length;r++)t=sd(s[r],t);return t}function id(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function sd(i,e){let t=rd(i,e);if(!t)return e;let n=Cu(t,i);return os(n,n.next),os(t,t.next)}function rd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(tr(i,t))return t;do{if(tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Eu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Xr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&ad(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function ad(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function od(i,e,t,n){let s=i;do s.z===0&&(s.z=lc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ld(s)}function ld(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function lc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Eu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function vr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Eu(i,e,t,n,s,r,a,o)}function hd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ud(i,e)&&(Xr(i,e)&&Xr(e,i)&&fd(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||tr(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tr(i,e){return i.x===e.x&&i.y===e.y}function Ru(i,e,t,n){let s=Va(jt(i,e,t)),r=Va(jt(i,e,n)),a=Va(jt(t,n,i)),o=Va(jt(t,n,e));return!!(s!==r&&a!==o||s===0&&ka(i,t,e)||r===0&&ka(i,n,e)||a===0&&ka(t,i,n)||o===0&&ka(t,e,n))}function ka(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Va(i){return i>0?1:i<0?-1:0}function ud(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ru(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xr(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function fd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cu(i,e){let t=cc(i.i,i.x,i.y),n=cc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ih(i,e,t,n){let s=cc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var hc=class{static triangulate(e,t,n=2){return Kf(e,t,n)}},ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ph(e),Lh(n,e);let a=e.length;t.forEach(Ph);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Lh(n,t[l]);let o=hc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ph(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Yr=class i extends Xt{constructor(e=new Vi([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:d-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:pd,A,v=!1,R,b,p,w;if(g){A=g.getSpacedPoints(h),v=!0,f=!1;let O=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,O),b=new H,p=new H,w=new H}f||(m=0,d=0,_=0,T=0);let B=o.extractPoints(c),P=B.shape,K=B.holes;!ai.isClockWise(P)&&(P=P.reverse());for(let O=0,V=K.length;O<V;O++){let W=K[O];ai.isClockWise(W)&&(K[O]=W.reverse())}function Z(O){let W=10000000000000001e-36,ce=O[0];for(let le=1;le<=O.length;le++){let ve=le%O.length,ye=O[ve],Fe=ye.x-ce.x,Ge=ye.y-ce.y,$e=Fe*Fe+Ge*Ge,k=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(ce.x),Math.abs(ce.y)),At=W*k*k;if($e<=At){O.splice(ve,1),le--;continue}ce=ye}}Z(P),K.forEach(Z);let ae=K.length,fe=P;for(let O=0;O<ae;O++){let V=K[O];P=P.concat(V)}function pe(O,V,W){return V||ft("ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(V,W)}let Q=P.length;function Ee(O,V,W){let ce,le,ve,ye=O.x-V.x,Fe=O.y-V.y,Ge=W.x-O.x,$e=W.y-O.y,k=ye*ye+Fe*Fe,At=ye*$e-Fe*Ge;if(Math.abs(At)>Number.EPSILON){let gt=Math.sqrt(k),Ft=Math.sqrt(Ge*Ge+$e*$e),Oe=V.x-Fe/gt,Dt=V.y+ye/gt,st=W.x-$e/Ft,pt=W.y+Ge/Ft,L=((st-Oe)*$e-(pt-Dt)*Ge)/(ye*$e-Fe*Ge);ce=Oe+ye*L-O.x,le=Dt+Fe*L-O.y;let S=ce*ce+le*le;if(S<=2)return new Pe(ce,le);ve=Math.sqrt(S/2)}else{let gt=!1;ye>Number.EPSILON?Ge>Number.EPSILON&&(gt=!0):ye<-Number.EPSILON?Ge<-Number.EPSILON&&(gt=!0):Math.sign(Fe)===Math.sign($e)&&(gt=!0),gt?(ce=-Fe,le=ye,ve=Math.sqrt(k)):(ce=ye,le=Fe,ve=Math.sqrt(k/2))}return new Pe(ce/ve,le/ve)}let U=[];for(let O=0,V=fe.length,W=V-1,ce=O+1;O<V;O++,W++,ce++)W===V&&(W=0),ce===V&&(ce=0),U[O]=Ee(fe[O],fe[W],fe[ce]);let z=[],ie,J=U.concat();for(let O=0,V=ae;O<V;O++){let W=K[O];ie=[];for(let ce=0,le=W.length,ve=le-1,ye=ce+1;ce<le;ce++,ve++,ye++)ve===le&&(ve=0),ye===le&&(ye=0),ie[ce]=Ee(W[ce],W[ve],W[ye]);z.push(ie),J=J.concat(ie)}let ge;if(m===0)ge=ai.triangulateShape(fe,K);else{let O=[],V=[];for(let W=0;W<m;W++){let ce=W/m,le=d*Math.cos(ce*Math.PI/2),ve=_*Math.sin(ce*Math.PI/2)+T;for(let ye=0,Fe=fe.length;ye<Fe;ye++){let Ge=pe(fe[ye],U[ye],ve);j(Ge.x,Ge.y,-le),ce===0&&O.push(Ge)}for(let ye=0,Fe=ae;ye<Fe;ye++){let Ge=K[ye];ie=z[ye];let $e=[];for(let k=0,At=Ge.length;k<At;k++){let gt=pe(Ge[k],ie[k],ve);j(gt.x,gt.y,-le),ce===0&&$e.push(gt)}ce===0&&V.push($e)}}ge=ai.triangulateShape(O,V)}let N=ge.length,te=_+T;for(let O=0;O<Q;O++){let V=f?pe(P[O],J[O],te):P[O];v?(p.copy(R.normals[0]).multiplyScalar(V.x),b.copy(R.binormals[0]).multiplyScalar(V.y),w.copy(A[0]).add(p).add(b),j(w.x,w.y,w.z)):j(V.x,V.y,0)}for(let O=1;O<=h;O++)for(let V=0;V<Q;V++){let W=f?pe(P[V],J[V],te):P[V];v?(p.copy(R.normals[O]).multiplyScalar(W.x),b.copy(R.binormals[O]).multiplyScalar(W.y),w.copy(A[O]).add(p).add(b),j(w.x,w.y,w.z)):j(W.x,W.y,u/h*O)}for(let O=m-1;O>=0;O--){let V=O/m,W=d*Math.cos(V*Math.PI/2),ce=_*Math.sin(V*Math.PI/2)+T;for(let le=0,ve=fe.length;le<ve;le++){let ye=pe(fe[le],U[le],ce);j(ye.x,ye.y,u+W)}for(let le=0,ve=K.length;le<ve;le++){let ye=K[le];ie=z[le];for(let Fe=0,Ge=ye.length;Fe<Ge;Fe++){let $e=pe(ye[Fe],ie[Fe],ce);v?j($e.x,$e.y+A[h-1].y,A[h-1].x+W):j($e.x,$e.y,u+W)}}}E(),I();function E(){let O=s.length/3;if(f){let V=0,W=Q*V;for(let ce=0;ce<N;ce++){let le=ge[ce];se(le[2]+W,le[1]+W,le[0]+W)}V=h+m*2,W=Q*V;for(let ce=0;ce<N;ce++){let le=ge[ce];se(le[0]+W,le[1]+W,le[2]+W)}}else{for(let V=0;V<N;V++){let W=ge[V];se(W[2],W[1],W[0])}for(let V=0;V<N;V++){let W=ge[V];se(W[0]+Q*h,W[1]+Q*h,W[2]+Q*h)}}n.addGroup(O,s.length/3-O,0)}function I(){let O=s.length/3,V=0;D(fe,V),V+=fe.length;for(let W=0,ce=K.length;W<ce;W++){let le=K[W];D(le,V),V+=le.length}n.addGroup(O,s.length/3-O,1)}function D(O,V){let W=O.length;for(;--W>=0;){let ce=W,le=W-1;le<0&&(le=O.length-1);for(let ve=0,ye=h+m*2;ve<ye;ve++){let Fe=Q*ve,Ge=Q*(ve+1),$e=V+ce+Fe,k=V+le+Fe,At=V+le+Ge,gt=V+ce+Ge;oe($e,k,At,gt)}}}function j(O,V,W){l.push(O),l.push(V),l.push(W)}function se(O,V,W){X(O),X(V),X(W);let ce=s.length/3,le=x.generateTopUV(n,s,ce-3,ce-2,ce-1);ne(le[0]),ne(le[1]),ne(le[2])}function oe(O,V,W,ce){X(O),X(V),X(ce),X(V),X(W),X(ce);let le=s.length/3,ve=x.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);ne(ve[0]),ne(ve[1]),ne(ve[3]),ne(ve[1]),ne(ve[2]),ne(ve[3])}function X(O){s.push(l[O*3+0]),s.push(l[O*3+1]),s.push(l[O*3+2])}function ne(O){r.push(O.x),r.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return md(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fo[s.type]().fromJSON(s)),new i(n,e.options)}},pd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Pe(r,a),new Pe(o,l),new Pe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],_=e[s*3+2],T=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Pe(a,1-l),new Pe(c,1-u),new Pe(f,1-_),new Pe(T,1-g)]:[new Pe(o,1-l),new Pe(h,1-u),new Pe(d,1-_),new Pe(m,1-g)]}};function md(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nr=class i extends Or{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Zr=class i extends Xt{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Lt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new H,f=new Pe,d=new H,_=new H,T=new H,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,T.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:T.normalize(),l.push(T.x,T.y,T.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.x+=T.x,d.y+=T.y,d.z+=T.z,d.normalize(),l.push(d.x,d.y,d.z),T.copy(_)}for(let x=0;x<=t;x++){let A=n+x*h*s,v=Math.sin(A),R=Math.cos(A);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*R,a.push(u.x,u.y,u.z),f.x=x/t,f.y=b/(e.length-1),o.push(f.x,f.y);let p=l[3*b+0]*v,w=l[3*b+1],B=l[3*b+0]*R;c.push(p,w,B)}}for(let x=0;x<t;x++)for(let A=0;A<e.length-1;A++){let v=A+x*e.length,R=v,b=v+e.length,p=v+e.length+1,w=v+1;r.push(R,b,w),r.push(p,w,b)}this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var vn=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],_=[],T=[],m=[];for(let g=0;g<h;g++){let x=g*f-a;for(let A=0;A<c;A++){let v=A*u-r;_.push(v,-x,0),T.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let A=x+c*g,v=x+c*(g+1),R=x+1+c*(g+1),b=x+1+c*g;d.push(A,v,b),d.push(v,R,b)}this.setIndex(d),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(T,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Jr=class i extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new H,_=new Pe;for(let T=0;T<=s;T++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/t+1)/2,_.y=(d.y/t+1)/2,h.push(_.x,_.y)}u+=f}for(let T=0;T<s;T++){let m=T*(n+1);for(let g=0;g<n;g++){let x=g+m,A=x,v=x+n+1,R=x+n+2,b=x+1;o.push(A,v,b),o.push(v,R,b)}}this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},$r=class i extends Xt{constructor(e=new Vi([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(r,3)),this.setAttribute("uv",new dt(a,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,_=f.holes;ai.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=_.length;m<g;m++){let x=_[m];ai.isClockWise(x)===!0&&(_[m]=x.reverse())}let T=ai.triangulateShape(d,_);for(let m=0,g=_.length;m<g;m++){let x=_[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=T.length;m<g;m++){let x=T[m],A=x[0]+u,v=x[1]+u,R=x[2]+u;n.push(A,v,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return gd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function gd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var tn=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new H,f=new H,d=[],_=[],T=[],m=[];for(let g=0;g<=n;g++){let x=[],A=g/n,v=a+A*o,R=e*Math.cos(v),b=Math.sqrt(e*e-R*R),p=0;g===0&&a===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let w=0;w<=t;w++){let B=w/t,P=s+B*r;u.x=-b*Math.cos(P),u.y=R,u.z=b*Math.sin(P),_.push(u.x,u.y,u.z),f.copy(u).normalize(),T.push(f.x,f.y,f.z),m.push(B+p,1-A),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let A=h[g][x+1],v=h[g][x],R=h[g+1][x],b=h[g+1][x+1];(g!==0||a>0)&&d.push(A,v,b),(g!==n-1||l<Math.PI)&&d.push(v,R,b)}this.setIndex(d),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(T,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ls=class i extends Xt{constructor(e=new kr(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,l=new H,c=new Pe,h=new H,u=[],f=[],d=[],_=[];T(),this.setIndex(_),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(d,2));function T(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),x(),g()}function m(A){h=e.getPointAt(A/t,h);let v=a.normals[A],R=a.binormals[A];for(let b=0;b<=s;b++){let p=b/s*Math.PI*2,w=Math.sin(p),B=-Math.cos(p);l.x=B*v.x+w*R.x,l.y=B*v.y+w*R.y,l.z=B*v.z+w*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let A=1;A<=t;A++)for(let v=1;v<=s;v++){let R=(s+1)*(A-1)+(v-1),b=(s+1)*A+(v-1),p=(s+1)*A+v,w=(s+1)*(A-1)+v;_.push(R,b,w),_.push(b,p,w)}}function x(){for(let A=0;A<=t;A++)for(let v=0;v<=s;v++)c.x=A/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new fo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Dh(s))s.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _d(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var Iu={clone:ps,merge:Mn},xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=_d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mo=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var go=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xo=class extends Hi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rc:r=e,o=2*t-n;break;case ac:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:a=e,l=2*n-t;break;case ac:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),T=_*_,m=T*_,g=-f*m+2*f*T-f*_,x=(1+f)*m+(-1.5-2*f)*T+(-.5+f)*_+1,A=(-1-d)*m+(1.5+d)*T+.5*_,v=d*m-d*T;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+x*a[c+R]+A*a[l+R]+v*a[u+R];return r}},yo=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},vo=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mo=class extends Hi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-t)/(s-t),T=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*T+a[l+m]*_;return r}let f=o*2,d=e-1;for(let _=0;_!==o;++_){let T=a[c+_],m=a[l+_],g=d*f+_*2,x=u[g],A=u[g+1],v=e*f+_*2,R=h[v],b=h[v+1],p=Md(n,t,x,R,s);r[_]=Pu(p,T,A,b,m)}return r}};function Pu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function vd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Md(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Pu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=vd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ha(e.settings)&&(n.settings={inTangents:Os(e.settings.inTangents,Array),outTangents:Os(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case io:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break;case ic:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ha(this.settings)&&(Nh(this.settings.inTangents,e),Nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ha(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ft("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Sf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let _=0;_!==n;++_){let T=t[u+_];if(T!==t[f+_]||T!==t[d+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=io;var Wi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=br;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="color";var bo=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="number";var To=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kr=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=br;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};wo.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],_=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lu=new Ao,Eo=class{constructor(e){this.manager=e!==void 0?e:Lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ir=class extends Qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nc=new It,Fh=new H,Oh=new H,Ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fh),Oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Vs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wa=new H,Xa=new yn,ii=new H,jr=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wa,Xa,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Wa,Xa,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new H,Bh=new Pe,zh=new Pe,Tn=class extends jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=so*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return so*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,Bh,zh),t.subVectors(zh,Bh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ea=class extends jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uc=class extends Ro{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends Qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new uc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bs=-90,zs=1,sr=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Bs,zs,e,t);s.layers=this.layers,this.add(s);let r=new Tn(Bs,zs,e,t);r.layers=this.layers,this.add(r);let a=new Tn(Bs,zs,e,t);a.layers=this.layers,this.add(a);let o=new Tn(Bs,zs,e,t);o.layers=this.layers,this.add(o);let l=new Tn(Bs,zs,e,t);l.layers=this.layers,this.add(l);let c=new Tn(Bs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Co=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var kc="\\[\\]\\.:\\/",Sd=new RegExp("["+kc+"]","g"),Vc="[^"+kc+"]",bd="[^"+kc.replace("\\.","")+"]",Td=/((?:WC+[\/:])*)/.source.replace("WC",Vc),wd=/(WCOD+)?/.source.replace("WCOD",bd),Ad=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),Ed=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),Rd=new RegExp("^"+Td+wd+Ad+Ed+"$"),Cd=["material","materials","bones","map"],qa=["__proto__","constructor","prototype"],fc=class{constructor(e,t,n){let s=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sd,"")}static parseTrackName(e){let t=Rd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(qa.includes(n)||qa.includes(t.objectIndex)||qa.includes(s)||qa.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=fc;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D_=new Float32Array(1);var dc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Hc(i,e,t,n){let s=Id(n);switch(t){case Lc:return i*e;case No:return i*e/s.components*s.byteLength;case Uo:return i*e/s.components*s.byteLength;case Ji:return i*e*2/s.components*s.byteLength;case Fo:return i*e*2/s.components*s.byteLength;case Dc:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case Oo:return i*e*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:case ko:return Math.max(i,16)*Math.max(e,8)/4;case Bo:case Go:return Math.max(i,8)*Math.max(e,8)/2;case Vo:case Ho:case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:case ca:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ll:case cl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ul:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ha:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Id(i){switch(i){case In:case Rc:return{byteLength:1,components:1};case ar:case Cc:case $n:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case Jn:case Po:case En:return{byteLength:4,components:1};case Ic:case Pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ef(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fd(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let _=1;_<f.length;_++){let T=f[d],m=f[_];m.start<=T.start+T.count+1?T.count=Math.max(T.count,m.start+m.count-T.start):(++d,f[d]=m)}f.length=d+1;for(let _=0,T=f.length;_<T;_++){let m=f[_];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bd=`#ifdef USE_ALPHAHASH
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
#endif`,zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hd=`#ifdef USE_AOMAP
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
#endif`,Wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xd=`#ifdef USE_BATCHING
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
#endif`,qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$d=`#ifdef USE_IRIDESCENCE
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
#endif`,Kd=`#ifdef USE_BUMPMAP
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ap=`#define PI 3.141592653589793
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
} // validated`,op=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bp=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rp=`#ifdef USE_ANISOTROPY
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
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
}`,Up=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform float backgroundBlurriness;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Km=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:Od,alphahash_pars_fragment:Bd,alphamap_fragment:zd,alphamap_pars_fragment:Gd,alphatest_fragment:kd,alphatest_pars_fragment:Vd,aomap_fragment:Hd,aomap_pars_fragment:Wd,batching_pars_vertex:Xd,batching_vertex:qd,begin_vertex:Yd,beginnormal_vertex:Zd,bsdfs:Jd,iridescence_fragment:$d,bumpmap_pars_fragment:Kd,clipping_planes_fragment:Qd,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:ep,clipping_planes_vertex:tp,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:sp,color_vertex:rp,common:ap,defaultnormal_vertex:op,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:fp,colorspace_pars_fragment:dp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Rp,envmap_vertex:xp,fog_vertex:yp,fog_pars_vertex:vp,fog_fragment:Mp,fog_pars_fragment:Sp,gradientmap_pars_fragment:bp,lightmap_pars_fragment:Tp,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Ap,lights_pars_begin:Ep,lights_toon_fragment:Cp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Pp,lights_phong_pars_fragment:Lp,lights_physical_fragment:Dp,lights_physical_pars_fragment:Np,lights_fragment_begin:Up,lights_fragment_maps:Fp,lights_fragment_end:Op,lightprobes_pars_fragment:Bp,logdepthbuf_fragment:zp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:Vp,map_fragment:Hp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:qp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:Zp,morphinstance_vertex:Jp,morphcolor_vertex:$p,morphnormal_vertex:Kp,morphtarget_pars_vertex:Qp,morphtarget_vertex:jp,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:hm,packing:um,premultiplied_alpha_fragment:fm,project_vertex:dm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:ym,shadowmap_vertex:vm,shadowmask_pars_fragment:Mm,skinbase_vertex:Sm,skinning_pars_vertex:bm,skinning_vertex:Tm,skinnormal_vertex:wm,specularmap_fragment:Am,specularmap_pars_fragment:Em,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Im,transmission_pars_fragment:Pm,uv_pars_fragment:Lm,uv_pars_vertex:Dm,uv_vertex:Nm,worldpos_vertex:Um,background_vert:Fm,background_frag:Om,backgroundCube_vert:Bm,backgroundCube_frag:zm,cube_vert:Gm,cube_frag:km,depth_vert:Vm,depth_frag:Hm,distance_vert:Wm,distance_frag:Xm,equirect_vert:qm,equirect_frag:Ym,linedashed_vert:Zm,linedashed_frag:Jm,meshbasic_vert:$m,meshbasic_frag:Km,meshlambert_vert:Qm,meshlambert_frag:jm,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:fg,shadow_frag:dg,sprite_vert:pg,sprite_frag:mg},da=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gt(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:hs});r.uniforms.tEquirect.value=t;let a=new wt(s,r),o=t.minFilter;return t.minFilter===fs&&(t.minFilter=wn),new sr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},yl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sr(1,10,null),this._boxMesh=new wt(new Gt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ei||e.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Du(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vl(i,e,t){return new da(i,{minFilter:fs,generateMipmaps:e,type:$n,colorSpace:Tr,depthBuffer:t})}function lr(i,e,t){return new kn({name:i,uniforms:e,vertexShader:Pt.cube_vert,fragmentShader:t,side:sn,blending:hs,depthTest:!1,depthWrite:!1})}function Du(i){return lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nu(i){return lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gg=256,Uu=256,_g=512,qc=class{constructor(e){this._cubeMapGenerator=new yl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ml(6/r),16),gg),o=Math.min(2*a,Uu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vl(a,!1,!1),n.texture.minFilter=wn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ei||e.mapping===Zi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ml(s),Uu),_g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function xg(){return lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Je={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},pi={basic:{uniforms:Mn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Mn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Mn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Mn([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Mn([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new ot(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Mn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Mn([Je.points,Je.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Mn([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Mn([Je.common,Je.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Mn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Mn([Je.sprite,Je.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distance:{uniforms:Mn([Je.common,Je.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distance_vert,fragmentShader:Pt.distance_frag},shadow:{uniforms:Mn([Je.lights,Je.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};pi.physical={uniforms:Mn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var _l={r:0,b:0,g:0},yg=new It,tf=new Mt;tf.set(-1,0,0,0,1,0,0,0,1);function vg(i,e,t,n,s,r){let a=new ot(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,_=null;function T(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let p=b.mapping;(p===Ei||p===Zi||p===ia||p===sa)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(R):b=e.get(b)}return b}function m(R){let b=R.background,p=d.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(R,p));let w=R.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==w){let B=b.image;if(!(B&&(b.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;_===null&&(_=new qc(i)),p.renderTarget=_.fromTexture(b,w,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function g(R){let b=!1,p=T(R);p===null?A(a,o):p&&p.isColor&&(A(p,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(R,b){let p=T(b);p&&p.isCubeTexture?(c===void 0&&(c=new wt(new Gt(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:ps(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,B,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tf),c.material.toneMapped=Ut.getTransfer(p.colorSpace)!==kt,(h!==p||u!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new wt(new vn(2,2),new kn({name:"BackgroundMaterial",uniforms:ps(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(p.colorSpace)!==kt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,b){R.getRGB(_l,Gc(i)),t.buffers.color.setClear(_l.r,_l.g,_l.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:g,addToRenderList:x,dispose:v}}function Mg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(K,re,Z,ae,fe){let pe=!1,Q=u(K,ae,Z,re);r!==Q&&(r=Q,c(r.object)),pe=d(K,ae,Z,fe),pe&&_(K,ae,Z,fe),fe!==null&&e.update(fe,i.ELEMENT_ARRAY_BUFFER),(pe||a)&&(a=!1,v(K,re,Z,ae),fe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(fe).buffer))}function l(){return i.createVertexArray()}function c(K){return i.bindVertexArray(K)}function h(K){return i.deleteVertexArray(K)}function u(K,re,Z,ae){let fe=ae.wireframe===!0,pe=n[re.id];pe===void 0&&(pe={},n[re.id]=pe);let Q=K.isInstancedMesh===!0?K.id:0,Ee=pe[Q];Ee===void 0&&(Ee={},pe[Q]=Ee);let U=Ee[Z.id];U===void 0&&(U={},Ee[Z.id]=U);let z=U[fe];return z===void 0&&(z=f(l()),U[fe]=z),z}function f(K){let re=[],Z=[],ae=[];for(let fe=0;fe<t;fe++)re[fe]=0,Z[fe]=0,ae[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:re,enabledAttributes:Z,attributeDivisors:ae,object:K,attributes:{},index:null}}function d(K,re,Z,ae){let fe=r.attributes,pe=re.attributes,Q=0,Ee=Z.getAttributes();for(let U in Ee)if(Ee[U].location>=0){let ie=fe[U],J=pe[U];if(J===void 0&&(U==="instanceMatrix"&&K.instanceMatrix&&(J=K.instanceMatrix),U==="instanceColor"&&K.instanceColor&&(J=K.instanceColor)),ie===void 0||ie.attribute!==J||J&&ie.data!==J.data)return!0;Q++}return r.attributesNum!==Q||r.index!==ae}function _(K,re,Z,ae){let fe={},pe=re.attributes,Q=0,Ee=Z.getAttributes();for(let U in Ee)if(Ee[U].location>=0){let ie=pe[U];ie===void 0&&(U==="instanceMatrix"&&K.instanceMatrix&&(ie=K.instanceMatrix),U==="instanceColor"&&K.instanceColor&&(ie=K.instanceColor));let J={};J.attribute=ie,ie&&ie.data&&(J.data=ie.data),fe[U]=J,Q++}r.attributes=fe,r.attributesNum=Q,r.index=ae}function T(){let K=r.newAttributes;for(let re=0,Z=K.length;re<Z;re++)K[re]=0}function m(K){g(K,0)}function g(K,re){let Z=r.newAttributes,ae=r.enabledAttributes,fe=r.attributeDivisors;Z[K]=1,ae[K]===0&&(i.enableVertexAttribArray(K),ae[K]=1),fe[K]!==re&&(i.vertexAttribDivisor(K,re),fe[K]=re)}function x(){let K=r.newAttributes,re=r.enabledAttributes;for(let Z=0,ae=re.length;Z<ae;Z++)re[Z]!==K[Z]&&(i.disableVertexAttribArray(Z),re[Z]=0)}function A(K,re,Z,ae,fe,pe,Q){Q===!0?i.vertexAttribIPointer(K,re,Z,fe,pe):i.vertexAttribPointer(K,re,Z,ae,fe,pe)}function v(K,re,Z,ae){T();let fe=ae.attributes,pe=Z.getAttributes(),Q=re.defaultAttributeValues;for(let Ee in pe){let U=pe[Ee];if(U.location>=0){let z=fe[Ee];if(z===void 0&&(Ee==="instanceMatrix"&&K.instanceMatrix&&(z=K.instanceMatrix),Ee==="instanceColor"&&K.instanceColor&&(z=K.instanceColor)),z!==void 0){let ie=z.normalized,J=z.itemSize,ge=e.get(z);if(ge===void 0)continue;let N=ge.buffer,te=ge.type,E=ge.bytesPerElement,I=te===i.INT||te===i.UNSIGNED_INT||z.gpuType===Po;if(z.isInterleavedBufferAttribute){let D=z.data,j=D.isInterleavedBuffer===!0?D.stride:D.itemSize,se=z.offset;if(D.isInstancedInterleavedBuffer||D.isInstancedBufferAttribute){for(let oe=0;oe<U.locationSize;oe++)g(U.location+oe,D.meshPerAttribute);K.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let oe=0;oe<U.locationSize;oe++)m(U.location+oe);i.bindBuffer(i.ARRAY_BUFFER,N);for(let oe=0;oe<U.locationSize;oe++)A(U.location+oe,J/U.locationSize,te,ie,j*E,(se+J/U.locationSize*oe)*E,I)}else{if(z.isInstancedBufferAttribute){for(let D=0;D<U.locationSize;D++)g(U.location+D,z.meshPerAttribute);K.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let D=0;D<U.locationSize;D++)m(U.location+D);i.bindBuffer(i.ARRAY_BUFFER,N);for(let D=0;D<U.locationSize;D++)A(U.location+D,J/U.locationSize,te,ie,J*E,J/U.locationSize*D*E,I)}}else if(Q!==void 0){let ie=Q[Ee];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(U.location,ie);break;case 3:i.vertexAttrib3fv(U.location,ie);break;case 4:i.vertexAttrib4fv(U.location,ie);break;default:i.vertexAttrib1fv(U.location,ie)}}}}x()}function R(){B();for(let K in n){let re=n[K];for(let Z in re){let ae=re[Z];for(let fe in ae){let pe=ae[fe];for(let Q in pe)h(pe[Q].object),delete pe[Q];delete ae[fe]}}delete n[K]}}function b(K){if(n[K.id]===void 0)return;let re=n[K.id];for(let Z in re){let ae=re[Z];for(let fe in ae){let pe=ae[fe];for(let Q in pe)h(pe[Q].object),delete pe[Q];delete ae[fe]}}delete n[K.id]}function p(K){for(let re in n){let Z=n[re];for(let ae in Z){let fe=Z[ae];if(fe[K.id]===void 0)continue;let pe=fe[K.id];for(let Q in pe)h(pe[Q].object),delete pe[Q];delete fe[K.id]}}}function w(K){for(let re in n){let Z=n[re],ae=K.isInstancedMesh===!0?K.id:0,fe=Z[ae];if(fe!==void 0){for(let pe in fe){let Q=fe[pe];for(let Ee in Q)h(Q[Ee].object),delete Q[Ee];delete fe[pe]}delete Z[ae],Object.keys(Z).length===0&&delete n[re]}}}function B(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:T,enableAttribute:m,disableUnusedAttributes:x}}function Sg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Kn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==In&&p!==En&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(mt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:v,maxSamples:R,samples:b}}function Tg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Dn,o=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let _=u.clippingPlanes,T=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,A=x*4,v=g.clippingState||null;l.value=v,v=h(_,f,A,d);for(let R=0;R!==A;++R)v[R]=t[R];g.clippingState=v,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,_){let T=u!==null?u.length:0,m=null;if(T!==0){if(m=l.value,_!==!0||m===null){let g=d+T*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,v=d;A!==T;++A,v+=4)a.copy(u[A]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,m}}var Fu=256,wg=3,Ag=20,nf=256,sf=16,Eg=3,Rg=new H,Cg=new ot,Ml=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Rg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(Cg));let m=new sr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,e.background=T,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fu,ml(e))}_fromTexture(e,t){e.mapping===Ei||e.mapping===Zi?this._setSize(e.image.length===0?Fu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vl(e,!1,!1),n=Math.log2(e)-wg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ig(),this._integrationMaterial=Pg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Eg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(nf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Lg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ig(){return lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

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
	`)}function Pg(){return lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sf}},`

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
	`)}function Lg(){return lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ag}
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
	`)}function Dg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ia||d===sa)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let T=new da(_.height);return T.fromEquirectangularTexture(i,f),e.set(f,T),f.addEventListener("dispose",c),o(T.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,_=d===ia||d===sa,T=d===Ei||d===Zi;if(_||T){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ml(i)),m=_?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return _&&x&&x.height>0||T&&x&&l(x)?(n===null&&(n=new Ml(i)),m=_?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===ia?f.mapping=Ei:d===sa&&(f.mapping=Zi),f}function l(f){let d=0,_=6;for(let T=0;T<_;T++)f[T]!==void 0&&d++;return d===_}function c(f){let d=f.target;d.removeEventListener("dispose",c);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Ng(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function Ug(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let T=r.get(_);T&&(e.remove(T),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function h(_){let T=_.attributes;for(let m in T)e.update(T[m],i.ARRAY_BUFFER)}function u(_){let T=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let x=T!==null?T.count:m.count-1,A=m.count>=65535?Js:Zs,v=new A(Math.ceil(x/3)*6,1),R=v.array;if(T!==null){let p=T.array;g=T.version;for(let w=0,B=0;w<x;w+=3){let P=p[w+0],K=p[w+1],re=p[w+2];R[B++]=P,R[B++]=K,R[B++]=K,R[B++]=re,R[B++]=re,R[B++]=P}}else{g=m.version;for(let p=0,w=0;p<x;p+=3){let B=p+0,P=p+1,K=p+2;R[w++]=B,R[w++]=P,R[w++]=P,R[w++]=K,R[w++]=K,R[w++]=B}}v.version=g;let b=r.get(_);b&&e.remove(b),r.set(_,v)}function f(_){let T=r.get(_);if(T){let m=_.index;m!==null&&T.version<m.version&&u(_)}else u(_);return r.get(_)}function d(){for(let _ in s){let T=s[_].deref();T!==void 0&&l(T)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Fg(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let T=0;for(let m=0;m<d;m++)T+=f[m];t.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Og(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Bg(i,e,t){let n=new WeakMap,s=new Jt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let B=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],A=0;d===!0&&(A=1),_===!0&&(A=2),T===!0&&(A=3);let v=o.attributes.position.count*A,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*R*4*u),p=new Rr(b,v,R,u);p.type=En,p.needsUpdate=!0;let w=A*4;for(let P=0;P<u;P++){let K=m[P],re=g[P],Z=x[P],ae=v*R*4*P;for(let fe=0;fe<K.count;fe++){let pe=fe*w;d===!0&&(s.fromBufferAttribute(K,fe),b[ae+pe+0]=s.x,b[ae+pe+1]=s.y,b[ae+pe+2]=s.z,b[ae+pe+3]=0),_===!0&&(s.fromBufferAttribute(re,fe),b[ae+pe+4]=s.x,b[ae+pe+5]=s.y,b[ae+pe+6]=s.z,b[ae+pe+7]=0),T===!0&&(s.fromBufferAttribute(Z,fe),b[ae+pe+8]=s.x,b[ae+pe+9]=s.y,b[ae+pe+10]=s.z,b[ae+pe+11]=Z.itemSize===4?s.w:1)}}f={count:u,texture:p,size:new Pe(v,R)},n.set(o,f),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let T=0;T<c.length;T++)d+=c[T];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function zg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Gg={[vc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[na]:"ACES_FILMIC_TONE_MAPPING",[Tc]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[bc]:"CUSTOM_TONE_MAPPING"};function kg(i,e,t,n,s,r){let a=new Nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xt;h.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dt([0,2,0,0,2,0],2));let u=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new wt(h,u),d=new ea(-1,1,1,-1,0,1),_=null,T=null,m=!1,g,x=null,A=[],v=!1,R=performance.now();this.setSize=function(b,p){a.setSize(b,p),o!==null&&o.setSize(b,p),l!==null&&l.setSize(b,p);for(let w=0;w<A.length;w++){let B=A[w];B.setSize&&B.setSize(b,p)}},this.setEffects=function(b){A=b,v=A.length>0&&A[0].isRenderPass===!0;let p=a.width,w=a.height;A.length>0&&o===null&&(o=new Nn(p,w,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(p,w,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&A.some(P=>P.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new Ai(p,w),r===!0&&(c.format=fi,c.type=ds)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let P=0;P<A.length;P++){let K=A[P];K.setSize&&K.setSize(p,w),B&&K.needsDepthTexture===!0&&K.setDepthTexture&&K.setDepthTexture(c)}},this.begin=function(b,p){if(m||b.toneMapping===ui&&A.length===0)return!1;if(x=p,p!==null){let w=p.width,B=p.height;(a.width!==w||a.height!==B)&&this.setSize(w,B)}return v===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=ui,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=g,m=!0;let p=performance.now(),w=(p-R)/1e3;R=p;let B=a,P=o;for(let K=0;K<A.length;K++){let re=A[K];re.enabled!==!1&&(re.render(b,P,B,w),re.needsSwap!==!1&&(B=P,P=P===o?l:o))}if(_!==b.outputColorSpace||T!==b.toneMapping){_=b.outputColorSpace,T=b.toneMapping,u.defines={},Ut.getTransfer(_)===kt&&(u.defines.SRGB_TRANSFER="");let K=Gg[T];K&&(u.defines[K]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=B.texture,b.setRenderTarget(x),b.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var rf=new An,af=new Ai(1,1),of=new Ur(1),lf=new Rr,cf=new oo,hf=new Nr,Ou=[],Bu=[],zu=new Float32Array(16),Gu=new Float32Array(9),ku=new Float32Array(4);function cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ou[s];if(r===void 0&&(r=new Float32Array(s),Ou[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bl(i,e){let t=Bu[e];t===void 0&&(t=new Int32Array(e),Bu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),ln(t,n)}}function Yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Gu.set(n),i.uniformMatrix3fv(this.addr,!1,Gu),ln(t,n)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;zu.set(n),i.uniformMatrix4fv(this.addr,!1,zu),ln(t,n)}}function Jg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Tl(i){return i.version===0&&(i.compareFunction=Fc,i.needsUpdate=!0),i}function i0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tl(af):r=rf,t.setTexture2D(e||r,s)}function s0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cf,s)}function r0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tl(of):r=hf,t.setTextureCube(e||r,s)}function a0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lf,s)}function o0(i){switch(i){case 5126:return Vg;case 35664:return Hg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return Qg;case 5125:return jg;case 36294:return e0;case 36295:return t0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return i0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return a0}}function l0(i,e){i.uniform1fv(this.addr,e)}function c0(i,e){let t=cr(e,this.size,2);i.uniform2fv(this.addr,t)}function h0(i,e){let t=cr(e,this.size,3);i.uniform3fv(this.addr,t)}function u0(i,e){let t=cr(e,this.size,4);i.uniform4fv(this.addr,t)}function f0(i,e){let t=cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function d0(i,e){let t=cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function p0(i,e){let t=cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function m0(i,e){i.uniform1iv(this.addr,e)}function g0(i,e){i.uniform2iv(this.addr,e)}function _0(i,e){i.uniform3iv(this.addr,e)}function x0(i,e){i.uniform4iv(this.addr,e)}function y0(i,e){i.uniform1uiv(this.addr,e)}function v0(i,e){i.uniform2uiv(this.addr,e)}function M0(i,e){i.uniform3uiv(this.addr,e)}function S0(i,e){i.uniform4uiv(this.addr,e)}function b0(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Tl(af):a=rf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function T0(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cf,r[a])}function w0(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Tl(of):a=hf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function A0(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lf,r[a])}function E0(i){switch(i){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return f0;case 35675:return d0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return _0;case 35669:case 35673:return x0;case 5125:return y0;case 36294:return v0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return A0}}var Yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o0(t.type)}},Zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E0(t.type)}},Jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function Vu(i,e){i.seq.push(e),i.map[e.id]=e}function R0(i,e,t){let n=i.name,s=n.length;for(Wc.lastIndex=0;;){let r=Wc.exec(n),a=Wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vu(t,c===void 0?new Yc(o,i,e):new Zc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Jc(o),Vu(t,u)),t=u}}}var or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);R0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Hu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var C0=37297,I0=0;function P0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Wu=new Mt;function L0(i){Ut._getMatrix(Wu,Ut.workingColorSpace,i);let e=`mat3( ${Wu.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case wr:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+P0(i.getShaderSource(e),o)}else return r}function D0(i,e){let t=L0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var N0={[vc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[na]:"ACESFilmic",[Tc]:"AgX",[wc]:"Neutral",[bc]:"Custom"};function U0(i,e){let t=N0[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new H;function F0(){Ut.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function B0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function z0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fa(i){return i!==""}function qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G0=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(G0,k0)}function k0(i,e){let t=Pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $c(t)}var V0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(V0,H0)}function H0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var W0={[ta]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function X0(i){return W0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q0={[Zi]:"ENVMAP_MODE_REFRACTION"};function Y0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":q0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Z0={[yc]:"ENVMAP_BLENDING_MULTIPLY",[ou]:"ENVMAP_BLENDING_MIX",[lu]:"ENVMAP_BLENDING_ADD"};function J0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Z0[i.combine]||"ENVMAP_BLENDING_NONE"}function $0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=X0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Y0(t),u=J0(t),f=O0(t),d=B0(r),_=s.createProgram(),T,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fa).join(`
`),T.length>0&&(T+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(T=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?Pt.tonemapping_pars_fragment:"",t.toneMapping!==ui?U0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,D0("linearToOutputTexel",t.outputColorSpace),F0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),a=$c(a),a=qu(a,t),a=Yu(a,t),o=$c(o),o=qu(o,t),o=Yu(o,t),a=Zu(a),o=Zu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,m=["#define varying in",t.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+T+a,A=g+m+o,v=Hu(s,s.VERTEX_SHADER,x),R=Hu(s,s.FRAGMENT_SHADER,A);s.attachShader(_,v),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(P){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(_)||"",re=s.getShaderInfoLog(v)||"",Z=s.getShaderInfoLog(R)||"",ae=K.trim(),fe=re.trim(),pe=Z.trim(),Q=!0,Ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,v,R);else{let U=Xu(s,v,"vertex"),z=Xu(s,R,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+ae+`
`+U+`
`+z)}else ae!==""?mt("WebGLProgram: Program Info Log:",ae):(fe===""||pe==="")&&(Ee=!1);Ee&&(P.diagnostics={runnable:Q,programLog:ae,vertexShader:{log:fe,prefix:T},fragmentShader:{log:pe,prefix:m}})}s.deleteShader(v),s.deleteShader(R),p=new or(s,_),w=z0(s,_)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(_,C0)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=R,this}var K0=0,Kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qc(e),t.set(e,n)),n}},Qc=class{constructor(e){this.id=K0++,this.code=e,this.usedTimes=0}};function Q0(i){return i===Ji||i===ca||i===ha}function j0(i,e,t,n,s,r){let a=new Cr,o=new Kc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,w,B,P,K,re){let Z=P.fog,ae=K.geometry,fe=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?P.environment:null,pe=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,Q=e.get(p.envMap||fe,pe),Ee=f[p.type],U=n.precision;p.precision!==null&&(U=n.getMaxPrecision(p.precision),U!==p.precision&&mt("WebGLProgram.getParameters:",p.precision,"not supported, using",U,"instead."));let z=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,ie=z!==void 0?z.length:0,J=0;ae.morphAttributes.position!==void 0&&(J=1),ae.morphAttributes.normal!==void 0&&(J=2),ae.morphAttributes.color!==void 0&&(J=3);let ge,N,te,E;if(Ee){let Xe=pi[Ee];ge=Xe.vertexShader,N=Xe.fragmentShader}else{ge=p.vertexShader,N=p.fragmentShader;let Xe=o.getVertexShaderStage(p),_t=o.getFragmentShaderStage(p);o.update(p,Xe,_t),te=Xe.id,E=_t.id}let I=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),j=K.isInstancedMesh===!0,se=K.isBatchedMesh===!0,oe=!!p.map,X=!!p.matcap,ne=!!Q,O=ne&&Q.isPMREMTexture===!0,V=!!p.aoMap,W=!!p.lightMap,ce=!!p.bumpMap&&p.wireframe===!1,le=!!p.normalMap,ve=!!p.displacementMap,ye=!!p.emissiveMap,Fe=!!p.metalnessMap,Ge=!!p.roughnessMap,$e=p.anisotropy>0,k=p.clearcoat>0,At=p.diffuseRoughness>0,gt=p.dispersion>0,Ft=p.retroreflectivity>0,Oe=p.iridescence>0,Dt=p.sheen>0,st=p.transmission>0,pt=$e&&!!p.anisotropyMap,L=k&&!!p.clearcoatMap,S=k&&!!p.clearcoatNormalMap,he=k&&!!p.clearcoatRoughnessMap,Le=At&&!!p.diffuseRoughnessMap,Se=Oe&&!!p.iridescenceMap,De=Oe&&!!p.iridescenceThicknessMap,We=Dt&&!!p.sheenColorMap,Te=Dt&&!!p.sheenRoughnessMap,we=!!p.specularMap,Ve=!!p.specularColorMap,tt=!!p.specularIntensityMap,G=st&&!!p.transmissionMap,Me=st&&!!p.thicknessMap,Ie=!!p.gradientMap,ze=!!p.alphaMap,qe=p.alphaTest>0,Ye=!!p.alphaHash,ut=!!p.extensions,Ce=ui;p.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let bt=O?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Ke={shaderID:Ee,shaderType:p.type,shaderName:p.name,vertexShader:ge,fragmentShader:N,defines:p.defines,customVertexShaderID:te,customFragmentShaderID:E,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:U,batching:se,batchingColor:se&&K._colorsTexture!==null,instancing:j,instancingColor:j&&K.instanceColor!==null,instancingMorph:j&&K.morphTexture!==null,outputColorSpace:I===null?i.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:oe,matcap:X,envMap:ne,envMapMode:ne&&Q.mapping,envMapPMREM:O,envMapMaxLod:O?bt.length-1:null,envMapSize:O?bt[0].width:null,aoMap:V,lightMap:W,bumpMap:ce,normalMap:le,displacementMap:ve,emissiveMap:ye,normalMapObjectSpace:le&&p.normalMapType===uu,normalMapTangentSpace:le&&p.normalMapType===pl,packedNormalMap:le&&p.normalMapType===pl&&Q0(p.normalMap.format),metalnessMap:Fe,roughnessMap:Ge,anisotropy:$e,anisotropyMap:pt,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:he,diffuseRoughness:At,diffuseRoughnessMap:Le,dispersion:gt,retroreflection:Ft,iridescence:Oe,iridescenceMap:Se,iridescenceThicknessMap:De,sheen:Dt,sheenColorMap:We,sheenRoughnessMap:Te,specularMap:we,specularColorMap:Ve,specularIntensityMap:tt,transmission:st,transmissionMap:G,thicknessMap:Me,gradientMap:Ie,opaque:p.transparent===!1&&p.blending===Yi&&p.alphaToCoverage===!1,alphaMap:ze,alphaTest:qe,alphaHash:Ye,combine:p.combine,mapUv:oe&&d(p.map.channel),aoMapUv:V&&d(p.aoMap.channel),lightMapUv:W&&d(p.lightMap.channel),bumpMapUv:ce&&d(p.bumpMap.channel),normalMapUv:le&&d(p.normalMap.channel),displacementMapUv:ve&&d(p.displacementMap.channel),emissiveMapUv:ye&&d(p.emissiveMap.channel),metalnessMapUv:Fe&&d(p.metalnessMap.channel),roughnessMapUv:Ge&&d(p.roughnessMap.channel),anisotropyMapUv:pt&&d(p.anisotropyMap.channel),clearcoatMapUv:L&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Le&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:De&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:We&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:Te&&d(p.sheenRoughnessMap.channel),specularMapUv:we&&d(p.specularMap.channel),specularColorMapUv:Ve&&d(p.specularColorMap.channel),specularIntensityMapUv:tt&&d(p.specularIntensityMap.channel),transmissionMapUv:G&&d(p.transmissionMap.channel),thicknessMapUv:Me&&d(p.thicknessMap.channel),alphaMapUv:ze&&d(p.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(le||$e),vertexNormals:!!ae.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ae.attributes.uv&&(oe||ze),fog:!!Z,useFog:p.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||ae.attributes.normal===void 0&&le===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:D,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:ae.attributes.position!==void 0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:J,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:re.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:oe&&p.map.isVideoTexture===!0&&Ut.getTransfer(p.map.colorSpace)===kt,decodeVideoTextureEmissive:ye&&p.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(p.emissiveMap.colorSpace)===kt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ht,flipSided:p.side===sn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ut&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&p.extensions.multiDraw===!0||se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function T(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let B in p.defines)w.push(B),w.push(p.defines[B]);return p.isRawShaderMaterial===!1&&(m(w,p),g(w,p)),w.push(p.customProgramCacheKey),w.join()}function m(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function g(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function x(p){let w=f[p.type],B;if(w){let P=pi[w];B=Iu.clone(P.uniforms)}else B=p.uniforms;return B}function A(p,w){let B=h.get(w);return B!==void 0?++B.usedTimes:(B=new $0(i,w,p,s),c.push(B),h.set(w,B)),B}function v(p){if(--p.usedTimes===0){let w=c.indexOf(p);c[w]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:x,acquireProgram:A,releaseProgram:v,releaseShaderCache:R,programs:c,dispose:b}}function e_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function t_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ku(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,T,m,g){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:T,renderOrder:f.renderOrder,z:m,group:g},i[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=_,x.materialVariant=a(f),x.groupOrder=T,x.renderOrder=f.renderOrder,x.z=m,x.group=g),e++,x}function l(f,d,_,T,m,g,x){x.reversedDepth===!0&&(m=-m);let A=o(f,d,_,T,m,g);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):t.push(A)}function c(f,d,_,T,m,g){let x=o(f,d,_,T,m,g);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||t_),n.length>1&&n.sort(d||$u),s.length>1&&s.sort(d||$u)}function u(){for(let f=e,d=i.length;f<d;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function n_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ku,i.set(n,[a])):s>=r.length?(a=new Ku,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function i_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new ot};break;case"SpotLight":t={position:new H,direction:new H,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function s_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var r_=0;function a_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function o_(i){let e=new i_,t=s_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new It,a=new It;function o(c){let h=0,u=0,f=0,d=0,_=0,T=0,m=0,g=0,x=0,A=0,v=0,R=0,b=0,p=0,w=0,B=0;c.sort(a_);for(let K=0,re=c.length;K<re;K++){let Z=c[K],ae=Z.color,fe=Z.intensity,pe=Z.distance,Q=null;if(Z.shadow&&Z.shadow.map&&(Z.shadow.map.texture.format===Ji?Q=Z.shadow.map.texture:Q=Z.shadow.map.depthTexture||Z.shadow.map.texture),Z.isAmbientLight)h+=ae.r*fe,u+=ae.g*fe,f+=ae.b*fe;else if(Z.isSunLight){let Ee=e.get(Z);if(Ee.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){let U=Z.shadow,z=t.get(Z);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[_]=z,n.sunShadowMap[_]=Q;let ie=U.getViewportCount();for(let J=0;J<ie;J++)n.sunShadowMatrix[T+J]=U.getMatrix(J),n.sunShadowCascade[T+J]=U._cascadeData[J];T+=ie,_++}n.sun[d]=Ee,d++}else if(Z.isDirectionalLight){let Ee=e.get(Z);if(Ee.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){let U=Z.shadow,z=t.get(Z);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=Z.shadow.matrix,R++}n.directional[m]=Ee,m++}else if(Z.isSpotLight){let Ee=e.get(Z);Ee.position.setFromMatrixPosition(Z.matrixWorld),Ee.color.copy(ae).multiplyScalar(fe),Ee.distance=pe,Ee.coneCos=Math.cos(Z.angle),Ee.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),Ee.decay=Z.decay,n.spot[x]=Ee;let U=Z.shadow;if(Z.map&&(n.spotLightMap[w]=Z.map,w++,U.updateMatrices(Z),Z.castShadow&&B++),n.spotLightMatrix[x]=U.matrix,Z.castShadow){let z=t.get(Z);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=Q,p++}x++}else if(Z.isRectAreaLight){let Ee=e.get(Z);Ee.color.copy(ae).multiplyScalar(fe),Ee.halfWidth.set(Z.width*.5,0,0),Ee.halfHeight.set(0,Z.height*.5,0),n.rectArea[A]=Ee,A++}else if(Z.isPointLight){let Ee=e.get(Z);if(Ee.color.copy(Z.color).multiplyScalar(Z.intensity),Ee.distance=Z.distance,Ee.decay=Z.decay,Z.castShadow){let U=Z.shadow,z=t.get(Z);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,z.shadowCameraNear=U.camera.near,z.shadowCameraFar=U.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=Z.shadow.matrix,b++}n.point[g]=Ee,g++}else if(Z.isHemisphereLight){let Ee=e.get(Z);Ee.skyColor.copy(Z.color).multiplyScalar(fe),Ee.groundColor.copy(Z.groundColor).multiplyScalar(fe),n.hemi[v]=Ee,v++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==A||P.hemiLength!==v||P.numSunShadows!==_||P.numDirectionalShadows!==R||P.numPointShadows!==b||P.numSpotShadows!==p||P.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=A,n.point.length=g,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-B,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=B,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=x,P.rectAreaLength=A,P.hemiLength=v,P.numSunShadows=_,P.numDirectionalShadows=R,P.numPointShadows=b,P.numSpotShadows=p,P.numSpotMaps=w,n.version=r_++)}function l(c,h){let u=0,f=0,d=0,_=0,T=0,m=0,g=h.matrixWorldInverse;for(let x=0,A=c.length;x<A;x++){let v=c[x];if(v.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(v.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),_++}else if(v.isRectAreaLight){let R=n.rectArea[T];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),T++}else if(v.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Qu(i){let e=new o_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function l_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Qu(i),e.set(s,[o])):r>=a.length?(o=new Qu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var c_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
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
}`,u_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],f_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],ju=new It,ua=new H,Xc=new H;function d_(i,e,t){let n=new Bi,s=new Pe,r=new Pe,a=new Jt,o=new go,l=new _o,c={},h=t.maxTextureSize,u={[qi]:sn,[sn]:qi,[ht]:ht},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:c_,fragmentShader:h_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new Xt;_.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new wt(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let g=this.type;this.render=function(b,p,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Vh&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);let B=i.getRenderTarget(),P=i.getActiveCubeFace(),K=i.getActiveMipmapLevel(),re=i.state;re.setBlending(hs),re.buffers.depth.getReversed()===!0?re.buffers.color.setClear(0,0,0,0):re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);let Z=g!==this.type;Z&&p.traverse(function(ae){ae.material&&(Array.isArray(ae.material)?ae.material.forEach(fe=>fe.needsUpdate=!0):ae.material.needsUpdate=!0)});for(let ae=0,fe=b.length;ae<fe;ae++){let pe=b[ae],Q=pe.shadow;if(Q===void 0){mt("WebGLShadowMap:",pe,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let Ee=Q.getFrameExtents();s.multiply(Ee),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ee.x),s.x=r.x*Ee.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ee.y),s.y=r.y*Ee.y,Q.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=U,Q.map===null||Z===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===rr){if(pe.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Nn(s.x,s.y,{format:Ji,type:$n,minFilter:wn,magFilter:wn,generateMipmaps:!1}),Q.map.texture.name=pe.name+".shadowMap",Q.map.depthTexture=new Ai(s.x,s.y,En),Q.map.depthTexture.name=pe.name+".shadowMapDepth",Q.map.depthTexture.format=oi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=en,Q.map.depthTexture.magFilter=en}else pe.isPointLight?(Q.map=new da(s.x),Q.map.depthTexture=new Ur(s.x,Jn)):(Q.map=new Nn(s.x,s.y),Q.map.depthTexture=new Ai(s.x,s.y,Jn)),Q.map.depthTexture.name=pe.name+".shadowMap",Q.map.depthTexture.format=oi,this.type===ta?(Q.map.depthTexture.compareFunction=U?Uc:Nc,Q.map.depthTexture.minFilter=wn,Q.map.depthTexture.magFilter=wn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=en,Q.map.depthTexture.magFilter=en);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let z=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();pe.isPointLight!==!0&&Q.updateMatrices(pe,w);let ie=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:w.layers;for(let J=0;J<z;J++){let ge=Q.getCamera(J);if(pe.isPointLight){let N=Q.camera,te=Q.matrix,E=pe.distance||N.far;E!==N.far&&(N.far=E,N.updateProjectionMatrix()),ua.setFromMatrixPosition(pe.matrixWorld),N.position.copy(ua),Xc.copy(N.position),Xc.add(u_[J]),N.up.copy(f_[J]),N.lookAt(Xc),N.updateMatrixWorld(),te.makeTranslation(-ua.x,-ua.y,-ua.z),ju.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(ju,N.coordinateSystem,N.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,J),i.clear();else{J===0&&(i.setRenderTarget(Q.map),i.clear());let N=Q.getViewport(J);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),re.viewport(a)}n=Q.getFrustum(J),v(p,w,ge,pe,ie,this.type)}Q.isPointLightShadow!==!0&&this.type===rr&&x(Q,w),Q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(B,P,K)};function x(b,p){let w=e.update(T);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Nn(s.x,s.y,{format:Ji,type:$n}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,w,f,T,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,w,d,T,null)}function A(b,p,w,B){let P=null,K=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(K!==void 0)P=K;else if(P=w.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let re=P.uuid,Z=p.uuid,ae=c[re];ae===void 0&&(ae={},c[re]=ae);let fe=ae[Z];fe===void 0&&(fe=P.clone(),ae[Z]=fe,p.addEventListener("dispose",R)),P=fe}if(P.visible=p.visible,P.wireframe=p.wireframe,B===rr?P.side=p.shadowSide!==null?p.shadowSide:p.side:P.side=p.shadowSide!==null?p.shadowSide:u[p.side],P.alphaMap=p.alphaMap,P.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,P.map=p.map,P.clipShadows=p.clipShadows,P.clippingPlanes=p.clippingPlanes,P.clipIntersection=p.clipIntersection,P.displacementMap=p.displacementMap,P.displacementScale=p.displacementScale,P.displacementBias=p.displacementBias,P.wireframeLinewidth=p.wireframeLinewidth,P.linewidth=p.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let re=i.properties.get(P);re.light=w}return P}function v(b,p,w,B,P,K){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&K===rr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let ae=e.update(b),fe=b.material;if(Array.isArray(fe)){let pe=ae.groups;for(let Q=0,Ee=pe.length;Q<Ee;Q++){let U=pe[Q],z=fe[U.materialIndex];if(z&&z.visible){let ie=A(b,z,B,K);b.onBeforeShadow(i,b,p,w,ae,ie,U),i.renderBufferDirect(w,null,ae,ie,b,U),b.onAfterShadow(i,b,p,w,ae,ie,U)}}}else if(fe.visible){let pe=A(b,fe,B,K);b.onBeforeShadow(i,b,p,w,ae,pe,null),i.renderBufferDirect(w,null,ae,pe,b,null),b.onAfterShadow(i,b,p,w,ae,pe,null)}}let Z=b.children;for(let ae=0,fe=Z.length;ae<fe;ae++)v(Z[ae],p,w,B,P,K)}function R(b){b.target.removeEventListener("dispose",R);for(let w in c){let B=c[w],P=b.target.uuid;P in B&&(B[P].dispose(),delete B[P])}}}function p_(i,e){function t(){let G=!1,Me=new Jt,Ie=null,ze=new Jt(0,0,0,0);return{setMask:function(qe){Ie!==qe&&!G&&(i.colorMask(qe,qe,qe,qe),Ie=qe)},setLocked:function(qe){G=qe},setClear:function(qe,Ye,ut,Ce,bt){bt===!0&&(qe*=Ce,Ye*=Ce,ut*=Ce),Me.set(qe,Ye,ut,Ce),ze.equals(Me)===!1&&(i.clearColor(qe,Ye,ut,Ce),ze.copy(Me))},reset:function(){G=!1,Ie=null,ze.set(-1,0,0,0)}}}function n(){let G=!1,Me=!1,Ie=null,ze=null,qe=null;return{setReversed:function(Ye){if(Me!==Ye){let ut=e.get("EXT_clip_control");Ye?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),Me=Ye;let Ce=qe;qe=null,this.setClear(Ce)}},getReversed:function(){return Me},setTest:function(Ye){Ye?D(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(Ye){Ie!==Ye&&!G&&(i.depthMask(Ye),Ie=Ye)},setFunc:function(Ye){if(Me&&(Ye=Mu[Ye]),ze!==Ye){switch(Ye){case Ja:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case eo:i.depthFunc(i.GREATER);break;case to:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ze=Ye}},setLocked:function(Ye){G=Ye},setClear:function(Ye){qe!==Ye&&(qe=Ye,Me&&(Ye=1-Ye),i.clearDepth(Ye))},reset:function(){G=!1,Ie=null,ze=null,qe=null,Me=!1}}}function s(){let G=!1,Me=null,Ie=null,ze=null,qe=null,Ye=null,ut=null,Ce=null,bt=null;return{setTest:function(Ke){G||(Ke?D(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(Ke){Me!==Ke&&!G&&(i.stencilMask(Ke),Me=Ke)},setFunc:function(Ke,Xe,_t){(Ie!==Ke||ze!==Xe||qe!==_t)&&(i.stencilFunc(Ke,Xe,_t),Ie=Ke,ze=Xe,qe=_t)},setOp:function(Ke,Xe,_t){(Ye!==Ke||ut!==Xe||Ce!==_t)&&(i.stencilOp(Ke,Xe,_t),Ye=Ke,ut=Xe,Ce=_t)},setLocked:function(Ke){G=Ke},setClear:function(Ke){bt!==Ke&&(i.clearStencil(Ke),bt=Ke)},reset:function(){G=!1,Me=null,Ie=null,ze=null,qe=null,Ye=null,ut=null,Ce=null,bt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,_=[],T=null,m=!1,g=null,x=null,A=null,v=null,R=null,b=null,p=null,w=new ot(0,0,0),B=0,P=!1,K=null,re=null,Z=null,ae=null,fe=null,pe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,Ee=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(Ee=parseFloat(/^WebGL (\d)/.exec(U)[1]),Q=Ee>=1):U.indexOf("OpenGL ES")!==-1&&(Ee=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),Q=Ee>=2);let z=null,ie={},J=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),N=new Jt().fromArray(J),te=new Jt().fromArray(ge);function E(G,Me,Ie,ze){let qe=new Uint8Array(4),Ye=i.createTexture();i.bindTexture(G,Ye),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ut=0;ut<Ie;ut++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,ze,0,i.RGBA,i.UNSIGNED_BYTE,qe):i.texImage2D(Me+ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qe);return Ye}let I={};I[i.TEXTURE_2D]=E(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=E(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=E(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=E(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),D(i.DEPTH_TEST),a.setFunc(ks),le(!1),ve(pc),D(i.CULL_FACE),W(hs);function D(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function j(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function se(G,Me){return G===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Me&&f[i.READ_FRAMEBUFFER]===Me?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Me),f[i.DRAW_FRAMEBUFFER]=Me,f[i.READ_FRAMEBUFFER]=Me,!0):f[G]===Me?!1:(i.bindFramebuffer(G,Me),f[G]=Me,!0)}function oe(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),f[G]||null}function X(G,Me){let Ie=_,ze=!1;if(G){Ie=d.get(Me),Ie===void 0&&(Ie=[],d.set(Me,Ie));let qe=G.textures;if(Ie.length!==qe.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let Ye=0,ut=qe.length;Ye<ut;Ye++)Ie[Ye]=i.COLOR_ATTACHMENT0+Ye;Ie.length=qe.length,ze=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,ze=!0);ze&&i.drawBuffers(Ie)}function ne(G){return T!==G?(i.useProgram(G),T=G,!0):!1}let O={[us]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};O[qh]=i.MIN,O[Yh]=i.MAX;let V={[Zh]:i.ZERO,[Jh]:i.ONE,[$h]:i.SRC_COLOR,[_c]:i.SRC_ALPHA,[nu]:i.SRC_ALPHA_SATURATE,[eu]:i.DST_COLOR,[Qh]:i.DST_ALPHA,[Kh]:i.ONE_MINUS_SRC_COLOR,[xc]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[jh]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[su]:i.ONE_MINUS_CONSTANT_COLOR,[ru]:i.CONSTANT_ALPHA,[au]:i.ONE_MINUS_CONSTANT_ALPHA};function W(G,Me,Ie,ze,qe,Ye,ut,Ce,bt,Ke){if(G===hs){m===!0&&(j(i.BLEND),m=!1);return}if(m===!1&&(D(i.BLEND),m=!0),G!==Hh){if(G!==g||Ke!==P){if((x!==us||R!==us)&&(i.blendEquation(i.FUNC_ADD),x=us,R=us),Ke)switch(G){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",G);break}else switch(G){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",G);break}A=null,v=null,b=null,p=null,w.set(0,0,0),B=0,g=G,P=Ke}return}qe=qe||Me,Ye=Ye||Ie,ut=ut||ze,(Me!==x||qe!==R)&&(i.blendEquationSeparate(O[Me],O[qe]),x=Me,R=qe),(Ie!==A||ze!==v||Ye!==b||ut!==p)&&(i.blendFuncSeparate(V[Ie],V[ze],V[Ye],V[ut]),A=Ie,v=ze,b=Ye,p=ut),(Ce.equals(w)===!1||bt!==B)&&(i.blendColor(Ce.r,Ce.g,Ce.b,bt),w.copy(Ce),B=bt),g=G,P=!1}function ce(G,Me){G.side===ht?j(i.CULL_FACE):D(i.CULL_FACE);let Ie=G.side===sn;Me&&(Ie=!Ie),le(Ie),G.blending===Yi&&G.transparent===!1?W(hs):W(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let ze=G.stencilWrite;o.setTest(ze),ze&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Fe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(G){K!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),K=G)}function ve(G){G!==Gh?(D(i.CULL_FACE),G!==re&&(G===pc?i.cullFace(i.BACK):G===kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),re=G}function ye(G){G!==Z&&(Q&&i.lineWidth(G),Z=G)}function Fe(G,Me,Ie){G?(D(i.POLYGON_OFFSET_FILL),(ae!==Me||fe!==Ie)&&(ae=Me,fe=Ie,a.getReversed()&&(Me=-Me,Ie=-Ie),i.polygonOffset(Me,Ie))):j(i.POLYGON_OFFSET_FILL)}function Ge(G){G?D(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function $e(G){G===void 0&&(G=i.TEXTURE0+pe-1),z!==G&&(i.activeTexture(G),z=G)}function k(G,Me,Ie){Ie===void 0&&(z===null?Ie=i.TEXTURE0+pe-1:Ie=z);let ze=ie[Ie];ze===void 0&&(ze={type:void 0,texture:void 0},ie[Ie]=ze),(ze.type!==G||ze.texture!==Me)&&(z!==Ie&&(i.activeTexture(Ie),z=Ie),i.bindTexture(G,Me||I[G]),ze.type=G,ze.texture=Me)}function At(){let G=ie[z];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(G){ft("WebGLState:",G)}}function Ft(){try{i.compressedTexImage3D(...arguments)}catch(G){ft("WebGLState:",G)}}function Oe(){try{i.texSubImage2D(...arguments)}catch(G){ft("WebGLState:",G)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(G){ft("WebGLState:",G)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ft("WebGLState:",G)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ft("WebGLState:",G)}}function L(){try{i.texStorage2D(...arguments)}catch(G){ft("WebGLState:",G)}}function S(){try{i.texStorage3D(...arguments)}catch(G){ft("WebGLState:",G)}}function he(){try{i.texImage2D(...arguments)}catch(G){ft("WebGLState:",G)}}function Le(){try{i.texImage3D(...arguments)}catch(G){ft("WebGLState:",G)}}function Se(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function De(G,Me){u[G]!==Me&&(i.pixelStorei(G,Me),u[G]=Me)}function We(G){N.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),N.copy(G))}function Te(G){te.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),te.copy(G))}function we(G,Me){let Ie=c.get(Me);Ie===void 0&&(Ie=new WeakMap,c.set(Me,Ie));let ze=Ie.get(G);ze===void 0&&(ze=i.getUniformBlockIndex(Me,G.name),i.uniformBlockBinding(Me,ze,ze),Ie.set(G,ze))}function Ve(G,Me,Ie){let qe=c.get(Me).get(G);l[qe]!==Ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,qe,Ie),l[qe]=Ie)}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,ie={},f={},l={},d=new WeakMap,_=[],T=null,m=!1,g=null,x=null,A=null,v=null,R=null,b=null,p=null,w=new ot(0,0,0),B=0,P=!1,K=null,re=null,Z=null,ae=null,fe=null,N.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:D,disable:j,bindFramebuffer:se,getBoundFramebuffer:oe,drawBuffers:X,useProgram:ne,setBlending:W,setMaterial:ce,setFlipSided:le,setCullFace:ve,setLineWidth:ye,setPolygonOffset:Fe,setScissorTest:Ge,activeTexture:$e,bindTexture:k,unbindTexture:At,compressedTexImage2D:gt,compressedTexImage3D:Ft,texImage2D:he,texImage3D:Le,pixelStorei:De,getParameter:Se,updateUBOMapping:we,uniformBlockBinding:Ve,texStorage2D:L,texStorage3D:S,texSubImage2D:Oe,texSubImage3D:Dt,compressedTexSubImage2D:st,compressedTexSubImage3D:pt,scissor:We,viewport:Te,reset:tt}}function m_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,u=new Set,f,d=new WeakMap,_=new Set,T=new FinalizationRegistry(L=>_.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return m?new OffscreenCanvas(L,S):Ar("canvas")}function x(L,S,he){let Le=1,Se=pt(L);if((Se.width>he||Se.height>he)&&(Le=he/Math.max(Se.width,Se.height)),Le<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let De=Math.floor(Le*Se.width),We=Math.floor(Le*Se.height);f===void 0&&(f=g(De,We));let Te=S?g(De,We):f;return Te.width=De,Te.height=We,Te.getContext("2d").drawImage(L,0,0,De,We),mt("WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+De+"x"+We+")."),Te}else return"data"in L&&mt("WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),L;return L}function A(L){return L.type===En&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function v(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,S,he,Le,Se,De=!1){if(L!==null){if(i[L]!==void 0)return i[L];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let We;Le&&(We=e.get("EXT_texture_norm16"),We||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Te=S;if(S===i.RED&&(he===i.FLOAT&&(Te=i.R32F),he===i.HALF_FLOAT&&(Te=i.R16F),he===i.UNSIGNED_BYTE&&(Te=i.R8),he===i.UNSIGNED_SHORT&&We&&(Te=We.R16_EXT),he===i.SHORT&&We&&(Te=We.R16_SNORM_EXT)),S===i.RED_INTEGER&&(he===i.UNSIGNED_BYTE&&(Te=i.R8UI),he===i.UNSIGNED_SHORT&&(Te=i.R16UI),he===i.UNSIGNED_INT&&(Te=i.R32UI),he===i.BYTE&&(Te=i.R8I),he===i.SHORT&&(Te=i.R16I),he===i.INT&&(Te=i.R32I)),S===i.RG&&(he===i.FLOAT&&(Te=i.RG32F),he===i.HALF_FLOAT&&(Te=i.RG16F),he===i.UNSIGNED_BYTE&&(Te=i.RG8),he===i.UNSIGNED_SHORT&&We&&(Te=We.RG16_EXT),he===i.SHORT&&We&&(Te=We.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(he===i.UNSIGNED_BYTE&&(Te=i.RG8UI),he===i.UNSIGNED_SHORT&&(Te=i.RG16UI),he===i.UNSIGNED_INT&&(Te=i.RG32UI),he===i.BYTE&&(Te=i.RG8I),he===i.SHORT&&(Te=i.RG16I),he===i.INT&&(Te=i.RG32I)),S===i.RGB_INTEGER&&(he===i.UNSIGNED_BYTE&&(Te=i.RGB8UI),he===i.UNSIGNED_SHORT&&(Te=i.RGB16UI),he===i.UNSIGNED_INT&&(Te=i.RGB32UI),he===i.BYTE&&(Te=i.RGB8I),he===i.SHORT&&(Te=i.RGB16I),he===i.INT&&(Te=i.RGB32I)),S===i.RGBA_INTEGER&&(he===i.UNSIGNED_BYTE&&(Te=i.RGBA8UI),he===i.UNSIGNED_SHORT&&(Te=i.RGBA16UI),he===i.UNSIGNED_INT&&(Te=i.RGBA32UI),he===i.BYTE&&(Te=i.RGBA8I),he===i.SHORT&&(Te=i.RGBA16I),he===i.INT&&(Te=i.RGBA32I)),S===i.RGB&&(he===i.UNSIGNED_SHORT&&We&&(Te=We.RGB16_EXT),he===i.SHORT&&We&&(Te=We.RGB16_SNORM_EXT),he===i.UNSIGNED_INT_5_9_9_9_REV&&(Te=i.RGB9_E5),he===i.UNSIGNED_INT_10F_11F_11F_REV&&(Te=i.R11F_G11F_B10F)),S===i.RGBA){let we=De?wr:Ut.getTransfer(Se);he===i.FLOAT&&(Te=i.RGBA32F),he===i.HALF_FLOAT&&(Te=i.RGBA16F),he===i.UNSIGNED_BYTE&&(Te=we===kt?i.SRGB8_ALPHA8:i.RGBA8),he===i.UNSIGNED_SHORT&&We&&(Te=We.RGBA16_EXT),he===i.SHORT&&We&&(Te=We.RGBA16_SNORM_EXT),he===i.UNSIGNED_SHORT_4_4_4_4&&(Te=i.RGBA4),he===i.UNSIGNED_SHORT_5_5_5_1&&(Te=i.RGB5_A1)}return(Te===i.R16F||Te===i.R32F||Te===i.RG16F||Te===i.RG32F||Te===i.RGBA16F||Te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Te}function p(L,S){let he;return L?S===null||S===Jn||S===ds?he=i.DEPTH24_STENCIL8:S===En?he=i.DEPTH32F_STENCIL8:S===ar&&(he=i.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Jn||S===ds?he=i.DEPTH_COMPONENT24:S===En?he=i.DEPTH_COMPONENT32F:S===ar&&(he=i.DEPTH_COMPONENT16),he}function w(L,S){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==en&&L.minFilter!==wn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function B(L){let S=new WeakRef(L);n.get(L).__ref=S,_.add(S),T.register(L,S,S)}function P(L){let S=n.get(L).__ref;S!==void 0&&(_.delete(S),T.unregister(S))}function K(L){Z(L.target)}function re(L){ae(L.target)}function Z(L){L.removeEventListener("dispose",K),P(L),pe(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function ae(L){L.removeEventListener("dispose",re),P(L),Ee(L)}function fe(){for(let L of _){let S=L.deref();S!==void 0&&(S.isRenderTarget===!0?ae(S):Z(S))}_.clear(),u.clear()}function pe(L){let S=n.get(L);if(S.__webglInit===void 0)return;let he=L.source,Le=d.get(he);if(Le){let Se=Le[S.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&Q(L),Object.keys(Le).length===0&&d.delete(he)}n.remove(L)}function Q(L){let S=n.get(L);i.deleteTexture(S.__webglTexture);let he=L.source,Le=d.get(he);delete Le[S.__cacheKey],a.memory.textures--}function Ee(L){let S=n.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();let he=L.depthTexture;if(he&&he.renderTarget===L&&Z(he),L.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(S.__webglFramebuffer[Se]))for(let De=0;De<S.__webglFramebuffer[Se].length;De++)i.deleteFramebuffer(S.__webglFramebuffer[Se][De]);else i.deleteFramebuffer(S.__webglFramebuffer[Se]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Se])}else{if(Array.isArray(S.__webglFramebuffer))for(let Se=0;Se<S.__webglFramebuffer.length;Se++)i.deleteFramebuffer(S.__webglFramebuffer[Se]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Se=0;Se<S.__webglColorRenderbuffer.length;Se++)S.__webglColorRenderbuffer[Se]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Se]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Le=L.textures;for(let Se=0,De=Le.length;Se<De;Se++){let We=n.get(Le[Se]);We.__webglTexture&&(i.deleteTexture(We.__webglTexture),a.memory.textures--),n.remove(Le[Se])}n.remove(L)}let U=0;function z(){U=0}function ie(){return U}function J(L){U=L}function ge(){let L=U;return L>=s.maxTextures&&mt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}function N(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function te(L,S){let he=n.get(L);if(L.isVideoTexture&&Dt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&he.__version!==L.version){let Le=L.image;if(Le===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Le.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{W(he,L,S);return}}else L.isExternalTexture&&(he.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,he.__webglTexture,i.TEXTURE0+S)}function E(L,S){let he=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&he.__version!==L.version){W(he,L,S);return}else L.isExternalTexture&&(he.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,he.__webglTexture,i.TEXTURE0+S)}function I(L,S){let he=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&he.__version!==L.version){W(he,L,S);return}t.bindTexture(i.TEXTURE_3D,he.__webglTexture,i.TEXTURE0+S)}function D(L,S){let he=n.get(L);if(L.version>0&&he.__version!==L.version){ce(he,L,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture,i.TEXTURE0+S)}let j={[gn]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[no]:i.MIRRORED_REPEAT},se={[en]:i.NEAREST,[Io]:i.NEAREST_MIPMAP_NEAREST,[Ec]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[cu]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},oe={[du]:i.NEVER,[Fc]:i.ALWAYS,[pu]:i.LESS,[Nc]:i.LEQUAL,[mu]:i.EQUAL,[Uc]:i.GEQUAL,[gu]:i.GREATER,[_u]:i.NOTEQUAL};function X(L,S){let he=S.magFilter,Le=S.minFilter;if(S.type===En&&S.format!==oi&&S.format!==fi&&e.has("OES_texture_float_linear")===!1&&((he!==en||Le!==en&&Le!==Io)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),he=en,Le=Le!==en&&Le!==wn&&S.mipmaps.length>0?Io:en),i.texParameteri(L,i.TEXTURE_WRAP_S,j[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,j[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,j[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,se[he]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,se[Le]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,oe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==Ec&&S.minFilter!==fs||S.type===En&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ne(L,S){let he=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",K),B(S));let Le=S.source,Se=d.get(Le);Se===void 0&&(Se={},d.set(Le,Se));let De=N(S);if(De!==L.__cacheKey){Se[De]===void 0&&(Se[De]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,he=!0),Se[De].usedTimes++;let We=Se[L.__cacheKey];We!==void 0&&(Se[L.__cacheKey].usedTimes--,We.usedTimes===0&&Q(S)),L.__cacheKey=De,L.__webglTexture=Se[De].texture}return he}function O(L,S,he){return Math.floor(Math.floor(L/he)/S)}function V(L,S,he,Le){let De=L.updateRanges;if(De.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,he,Le,S.data);else{De.sort((tt,G)=>tt.start-G.start);let We=0;for(let tt=1;tt<De.length;tt++){let G=De[We],Me=De[tt],Ie=G.start+G.count,ze=O(Me.start,S.width,4),qe=O(G.start,S.width,4);Me.start<=Ie+1&&ze===qe&&O(Me.start+Me.count-1,S.width,4)===ze?G.count=Math.max(G.count,Me.start+Me.count-G.start):(++We,De[We]=Me)}De.length=We+1;let Te=t.getParameter(i.UNPACK_ROW_LENGTH),we=t.getParameter(i.UNPACK_SKIP_PIXELS),Ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let tt=0,G=De.length;tt<G;tt++){let Me=De[tt],Ie=Math.floor(Me.start/4),ze=Math.ceil(Me.count/4),qe=Ie%S.width,Ye=Math.floor(Ie/S.width),ut=ze,Ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,qe,Ye,ut,Ce,he,Le,S.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function W(L,S,he){let Le=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Le=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Le=i.TEXTURE_3D);let Se=ne(L,S),De=S.source;t.bindTexture(Le,L.__webglTexture,i.TEXTURE0+he);let We=n.get(De);if(De.version!==We.__version||Se===!0){if(t.activeTexture(i.TEXTURE0+he),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Ce=Ut.getPrimaries(Ut.workingColorSpace),bt=S.colorSpace===Qn?null:Ut.getPrimaries(S.colorSpace),Ke=S.colorSpace===Qn||Ce===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let we=x(S.image,!1,s.maxTextureSize);we=st(S,we);let Ve=r.convert(S.format,S.colorSpace),tt=r.convert(S.type),G=b(S.internalFormat,Ve,tt,S.normalized,S.colorSpace,S.isVideoTexture);X(Le,S);let Me,Ie=S.mipmaps,ze=S.isVideoTexture!==!0,qe=We.__version===void 0||Se===!0,Ye=De.dataReady,ut=w(S,we);if(S.isDepthTexture)G=p(S.format===fi,S.type),qe&&(ze?t.texStorage2D(i.TEXTURE_2D,1,G,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,G,we.width,we.height,0,Ve,tt,null));else if(S.isDataTexture)if(Ie.length>0){ze&&qe&&t.texStorage2D(i.TEXTURE_2D,ut,G,Ie[0].width,Ie[0].height);for(let Ce=0,bt=Ie.length;Ce<bt;Ce++)Me=Ie[Ce],ze?Ye&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Me.width,Me.height,Ve,tt,Me.data):t.texImage2D(i.TEXTURE_2D,Ce,G,Me.width,Me.height,0,Ve,tt,Me.data);S.generateMipmaps=!1}else ze?(qe&&t.texStorage2D(i.TEXTURE_2D,ut,G,we.width,we.height),Ye&&V(S,we,Ve,tt)):t.texImage2D(i.TEXTURE_2D,0,G,we.width,we.height,0,Ve,tt,we.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ze&&qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,G,Ie[0].width,Ie[0].height,we.depth);for(let Ce=0,bt=Ie.length;Ce<bt;Ce++)if(Me=Ie[Ce],S.format!==Kn)if(Ve!==null)if(ze){if(Ye)if(S.layerUpdates.size>0){let Ke=Hc(Me.width,Me.height,S.format,S.type);for(let Xe of S.layerUpdates){let _t=Me.data.subarray(Xe*Ke/Me.data.BYTES_PER_ELEMENT,(Xe+1)*Ke/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,Xe,Me.width,Me.height,1,Ve,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Me.width,Me.height,we.depth,Ve,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,G,Me.width,Me.height,we.depth,0,Me.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Me.width,Me.height,we.depth,Ve,tt,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,G,Me.width,Me.height,we.depth,0,Ve,tt,Me.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ze&&qe&&t.texStorage2D(i.TEXTURE_2D,ut,G,Ie[0].width,Ie[0].height);for(let Ce=0,bt=Ie.length;Ce<bt;Ce++)Me=Ie[Ce],S.format!==Kn?Ve!==null?ze?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,Me.width,Me.height,Ve,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,G,Me.width,Me.height,0,Me.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?Ye&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Me.width,Me.height,Ve,tt,Me.data):t.texImage2D(i.TEXTURE_2D,Ce,G,Me.width,Me.height,0,Ve,tt,Me.data)}else if(S.isDataArrayTexture)if(ze){if(qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,G,we.width,we.height,we.depth),Ye)if(S.layerUpdates.size>0){let Ce=Hc(we.width,we.height,S.format,S.type);for(let bt of S.layerUpdates){let Ke=we.data.subarray(bt*Ce/we.data.BYTES_PER_ELEMENT,(bt+1)*Ce/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,we.width,we.height,1,Ve,tt,Ke)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ve,tt,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,G,we.width,we.height,we.depth,0,Ve,tt,we.data);else if(S.isData3DTexture)ze?(qe&&t.texStorage3D(i.TEXTURE_3D,ut,G,we.width,we.height,we.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ve,tt,we.data)):t.texImage3D(i.TEXTURE_3D,0,G,we.width,we.height,we.depth,0,Ve,tt,we.data);else if(S.isFramebufferTexture){if(qe)if(ze)t.texStorage2D(i.TEXTURE_2D,ut,G,we.width,we.height);else{let Ce=we.width,bt=we.height;for(let Ke=0;Ke<ut;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,G,Ce,bt,0,Ve,tt,null),Ce>>=1,bt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ce=i.canvas;if(Ce.getAttribute("content")!=="drawable"&&Ce.setAttribute("content","drawable"),we.hasAttribute("drawable")||we.setAttribute("drawable",""),we.parentNode!==Ce){Ce.appendChild(we),u.add(S),Ce.onpaint=_t=>{let Zt=_t.changedElements;for(let Sn of u)Zt.includes(Sn.image)&&(Sn.needsUpdate=!0)},Ce.requestPaint();return}let bt;try{bt=Ce.getElementImageDefaultSize(we)}catch(_t){if(_t.name!=="InvalidStateError")throw _t;Ce.requestPaint();return}let Ke=Math.ceil(bt.width),Xe=Math.ceil(bt.height);if(Ke===0||Xe===0)return;(qe||L.__width!==Ke||L.__height!==Xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ke,Xe,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Ke,L.__height=Xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,we,{width:Ke,height:Xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(ze&&qe){let Ce=pt(Ie[0]);t.texStorage2D(i.TEXTURE_2D,ut,G,Ce.width,Ce.height)}for(let Ce=0,bt=Ie.length;Ce<bt;Ce++)Me=Ie[Ce],ze?Ye&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Ve,tt,Me):t.texImage2D(i.TEXTURE_2D,Ce,G,Ve,tt,Me);S.generateMipmaps=!1}else if(ze){if(qe){let Ce=pt(we);t.texStorage2D(i.TEXTURE_2D,ut,G,Ce.width,Ce.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ve,tt,we)}else t.texImage2D(i.TEXTURE_2D,0,G,Ve,tt,we);A(S)&&S.mipmapsAutoUpdate===!0&&v(Le),We.__version=De.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ce(L,S,he){if(S.image.length!==6)return;let Le=ne(L,S),Se=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+he);let De=n.get(Se);if(Se.version!==De.__version||Le===!0){t.activeTexture(i.TEXTURE0+he);let We=Ut.getPrimaries(Ut.workingColorSpace),Te=S.colorSpace===Qn?null:Ut.getPrimaries(S.colorSpace),we=S.colorSpace===Qn||We===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ve=S.isCompressedTexture||S.image[0].isCompressedTexture,tt=S.image[0]&&S.image[0].isDataTexture,G=[];for(let Xe=0;Xe<6;Xe++)!Ve&&!tt?G[Xe]=x(S.image[Xe],!0,s.maxCubemapSize):G[Xe]=tt?S.image[Xe].image:S.image[Xe],G[Xe]=st(S,G[Xe]);let Me=G[0],Ie=r.convert(S.format,S.colorSpace),ze=r.convert(S.type),qe=b(S.internalFormat,Ie,ze,S.normalized,S.colorSpace),Ye=S.isVideoTexture!==!0,ut=De.__version===void 0||Le===!0,Ce=Se.dataReady,bt=w(S,Me);X(i.TEXTURE_CUBE_MAP,S);let Ke;if(S.isDepthTexture){if(qe=p(S.format===fi,S.type),ut)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,qe,Me.width,Me.height);else for(let Xe=0;Xe<6;Xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,qe,Me.width,Me.height,0,Ie,ze,null)}else if(Ve){Ye&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,bt,qe,Me.width,Me.height);for(let Xe=0;Xe<6;Xe++){Ke=G[Xe].mipmaps;for(let _t=0;_t<Ke.length;_t++){let Zt=Ke[_t];S.format!==Kn?Ie!==null?Ye?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,_t,0,0,Zt.width,Zt.height,Ie,Zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,_t,qe,Zt.width,Zt.height,0,Zt.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,_t,0,0,Zt.width,Zt.height,Ie,ze,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,_t,qe,Zt.width,Zt.height,0,Ie,ze,Zt.data)}}}else{if(Ke=S.mipmaps,Ye&&ut){Ke.length>0&&bt++;let Xe=pt(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,bt,qe,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(tt){Ye?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,G[Xe].width,G[Xe].height,Ie,ze,G[Xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,qe,G[Xe].width,G[Xe].height,0,Ie,ze,G[Xe].data);for(let _t=0;_t<Ke.length;_t++){let Sn=Ke[_t].image[Xe].image;Ye?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,_t+1,0,0,Sn.width,Sn.height,Ie,ze,Sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,_t+1,qe,Sn.width,Sn.height,0,Ie,ze,Sn.data)}}else{Ye?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Ie,ze,G[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,qe,Ie,ze,G[Xe]);for(let _t=0;_t<Ke.length;_t++){let Zt=Ke[_t];Ye?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,_t+1,0,0,Ie,ze,Zt.image[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,_t+1,qe,Ie,ze,Zt.image[Xe])}}}A(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),De.__version=Se.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function le(L,S,he,Le,Se,De){let We=r.convert(he.format,he.colorSpace),Te=r.convert(he.type),we=b(he.internalFormat,We,Te,he.normalized,he.colorSpace),Ve=n.get(S),tt=n.get(he);if(tt.__renderTarget=S,!Ve.__hasExternalTextures){let G=Math.max(1,S.width>>De),Me=Math.max(1,S.height>>De);Se===i.TEXTURE_3D||Se===i.TEXTURE_2D_ARRAY?t.texImage3D(Se,De,we,G,Me,S.depth,0,We,Te,null):t.texImage2D(Se,De,we,G,Me,0,We,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Oe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,Se,tt.__webglTexture,0,Ft(S)):(Se===i.TEXTURE_2D||Se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Le,Se,tt.__webglTexture,De),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(L,S,he){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){let Le=S.depthTexture,Se=Le&&Le.isDepthTexture?Le.type:null,De=p(S.stencilBuffer,Se),We=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Oe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(S),De,S.width,S.height):he?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(S),De,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,De,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,We,i.RENDERBUFFER,L)}else{let Le=S.textures;for(let Se=0;Se<Le.length;Se++){let De=Le[Se],We=r.convert(De.format,De.colorSpace),Te=r.convert(De.type),we=b(De.internalFormat,We,Te,De.normalized,De.colorSpace);Oe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(S),we,S.width,S.height):he?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(S),we,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,we,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(L,S,he){let Le=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Se=n.get(S.depthTexture);Se.__renderTarget=S;let De=Le?S.depthTexture.image[0]:S.depthTexture.image;(!Se.__webglTexture||De.width!==S.width||De.height!==S.height)&&(De.width=S.width,De.height=S.height,S.depthTexture.needsUpdate=!0),Le?D(S.depthTexture,0):te(S.depthTexture,0);let We=Se.__webglTexture,Te=Ft(S),we=Le?i.TEXTURE_CUBE_MAP_POSITIVE_X+he:i.TEXTURE_2D,Ve=S.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===oi)Oe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ve,we,We,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,Ve,we,We,0);else if(S.depthTexture.format===fi)Oe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ve,we,We,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,Ve,we,We,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(L){let S=n.get(L),he=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let Le=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Le){let Se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Le.removeEventListener("dispose",Se)};Le.addEventListener("dispose",Se),S.__depthDisposeCallback=Se}S.__boundDepthTexture=Le}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(he)for(let Le=0;Le<6;Le++)ye(S.__webglFramebuffer[Le],L,Le);else L.texture.mipmaps.length>0?ye(S.__webglFramebuffer[0],L,0):ye(S.__webglFramebuffer,L,0);else if(he){S.__webglDepthbuffer=[];for(let Le=0;Le<6;Le++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Le]),S.__webglDepthbuffer[Le]===void 0)S.__webglDepthbuffer[Le]=i.createRenderbuffer(),ve(S.__webglDepthbuffer[Le],L,!1);else{let Se=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=S.__webglDepthbuffer[Le];i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,De)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ve(S.__webglDepthbuffer,L,!1);else{let Se=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,De)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(L,S,he){let Le=n.get(L);S!==void 0&&le(Le.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),he!==void 0&&Fe(L)}function $e(L){let S=L.texture,he=n.get(L),Le=n.get(S);L.addEventListener("dispose",re),B(L);let Se=L.textures,De=L.isWebGLCubeRenderTarget===!0,We=Se.length>1;if(We||(Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture()),Le.__version=S.version,a.memory.textures++),De){he.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(S.mipmaps.length>0){he.__webglFramebuffer[Te]=[];for(let we=0;we<S.mipmaps.length;we++)he.__webglFramebuffer[Te][we]=i.createFramebuffer()}else he.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(S.mipmaps.length>0){he.__webglFramebuffer=[];for(let Te=0;Te<S.mipmaps.length;Te++)he.__webglFramebuffer[Te]=i.createFramebuffer()}else he.__webglFramebuffer=i.createFramebuffer();if(We)for(let Te=0,we=Se.length;Te<we;Te++){let Ve=n.get(Se[Te]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Oe(L)===!1){he.__webglMultisampledFramebuffer=i.createFramebuffer(),he.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer);for(let Te=0;Te<Se.length;Te++){let we=Se[Te];he.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,he.__webglColorRenderbuffer[Te]);let Ve=r.convert(we.format,we.colorSpace),tt=r.convert(we.type),G=b(we.internalFormat,Ve,tt,we.normalized,we.colorSpace,L.isXRRenderTarget===!0),Me=Ft(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,G,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,he.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(he.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(he.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(De){t.bindTexture(i.TEXTURE_CUBE_MAP,Le.__webglTexture),X(i.TEXTURE_CUBE_MAP,S);for(let Te=0;Te<6;Te++)if(S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)le(he.__webglFramebuffer[Te][we],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,we);else le(he.__webglFramebuffer[Te],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);A(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(We){for(let Te=0,we=Se.length;Te<we;Te++){let Ve=Se[Te],tt=n.get(Ve),G=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(G=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,tt.__webglTexture),X(G,Ve),le(he.__webglFramebuffer,L,Ve,i.COLOR_ATTACHMENT0+Te,G,0),A(Ve)&&v(G)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,Le.__webglTexture),X(Te,S),S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)le(he.__webglFramebuffer[we],L,S,i.COLOR_ATTACHMENT0,Te,we);else le(he.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,Te,0);A(S)?v(Te):S.mipmaps.length>0&&i.texParameteri(Te,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Fe(L)}function k(L){let S=L.textures;for(let he=0,Le=S.length;he<Le;he++){let Se=S[he];if(A(Se)&&Se.mipmapsAutoUpdate===!0){let De=R(L),We=n.get(Se).__webglTexture;t.bindTexture(De,We),v(De),t.unbindTexture()}}}let At=[];function gt(L){if(L.samples>0){if(Oe(L)===!1){let S=L.textures,he=L.width,Le=L.height,Se=i.COLOR_BUFFER_BIT,De=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,We=n.get(L),Te=S.length>1;if(Te)for(let Ve=0;Ve<S.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Ve=0;Ve<S.length;Ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Se|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Se|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,We.__webglColorRenderbuffer[Ve]);let tt=n.get(S[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,he,Le,0,0,he,Le,Se,i.NEAREST),l===!0&&(At.length=0,At.push(i.COLOR_ATTACHMENT0+Ve),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&At.push(De),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let Ve=0;Ve<S.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,We.__webglColorRenderbuffer[Ve]);let tt=n.get(S[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ft(L){return Math.min(s.maxSamples,L.samples)}function Oe(L){let S=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Dt(L){let S=a.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function st(L,S){let he=L.colorSpace,Le=L.format,Se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||he!==Tr&&he!==Qn&&(Ut.getTransfer(he)===kt?(Le!==Kn||Se!==In)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",he)),S}function pt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ge,this.resetTextureUnits=z,this.getTextureUnits=ie,this.setTextureUnits=J,this.setTexture2D=te,this.setTexture2DArray=E,this.setTexture3D=I,this.setTextureCube=D,this.rebindTextures=Ge,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Oe,this.dispose=fe}function g_(i,e){function t(n,s=Qn){let r,a=Ut.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===Po)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===Dc)return i.RGB;if(n===Kn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===No)return i.RED;if(n===Uo)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===Fo)return i.RG_INTEGER;if(n===Oo)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===la)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===zo||n===Go||n===ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Ho||n===Wo||n===Xo||n===qo||n===ca||n===Yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Ho)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xo)return r.COMPRESSED_R11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===Yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zo||n===Jo||n===$o||n===Ko||n===Qo||n===jo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===fl||n===ha||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:__,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,_=null,T=typeof XRWebGLBinding<"u",m=new jc,g={},x=t.getContextAttributes(),A=null,v=null,R=[],b=[],p=new Pe,w=null,B=null,P=new Tn;P.viewport=new Jt;let K=new Tn;K.viewport=new Jt;let re=[P,K],Z=new Co,ae=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let te=R[N];return te===void 0&&(te=new Xs,R[N]=te),te.getTargetRaySpace()},this.getControllerGrip=function(N){let te=R[N];return te===void 0&&(te=new Xs,R[N]=te),te.getGripSpace()},this.getHand=function(N){let te=R[N];return te===void 0&&(te=new Xs,R[N]=te),te.getHandSpace()};function pe(N){let te=b.indexOf(N.inputSource);if(te===-1)return;let E=R[te];E!==void 0&&(E.update(N.inputSource,N.frame,c||a),E.dispatchEvent({type:N.type,data:N.inputSource}))}function Q(){s.removeEventListener("select",pe),s.removeEventListener("selectstart",pe),s.removeEventListener("selectend",pe),s.removeEventListener("squeeze",pe),s.removeEventListener("squeezestart",pe),s.removeEventListener("squeezeend",pe),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",Ee);for(let N=0;N<R.length;N++){let te=b[N];te!==null&&(b[N]=null,R[N].disconnect(te))}ae=null,fe=null,m.reset();for(let N in g)delete g[N];if(e.setRenderTarget(A),d=null,f=null,u=null,s=null,v=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(p.width,p.height,!1),B!==null){let N=B.camera;N.fov=B.fov,N.zoom=B.zoom,N.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&T&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",pe),s.addEventListener("selectstart",pe),s.addEventListener("selectend",pe),s.addEventListener("squeeze",pe),s.addEventListener("squeezestart",pe),s.addEventListener("squeezeend",pe),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",Ee),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(p),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let E=null,I=null,D=null;x.depth&&(D=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,E=x.stencil?fi:oi,I=x.stencil?ds:Jn);let j={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(j),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Nn(f.textureWidth,f.textureHeight,{format:Kn,type:In,depthTexture:new Ai(f.textureWidth,f.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,E),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let E={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,E),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Nn(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Ee(N){for(let te=0;te<N.removed.length;te++){let E=N.removed[te],I=b.indexOf(E);I>=0&&(b[I]=null,R[I].disconnect(E))}for(let te=0;te<N.added.length;te++){let E=N.added[te],I=b.indexOf(E);if(I===-1){for(let j=0;j<R.length;j++)if(j>=b.length){b.push(E),I=j;break}else if(b[j]===null){b[j]=E,I=j;break}if(I===-1)break}let D=R[I];D&&D.connect(E)}}function U(N,te){te===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(te.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let te=N.near,E=N.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(E=m.depthFar)),Z.near=K.near=P.near=te,Z.far=K.far=P.far=E,(ae!==Z.near||fe!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),ae=Z.near,fe=Z.far),Z.layers.mask=N.layers.mask|6,P.layers.mask=Z.layers.mask&-5,K.layers.mask=Z.layers.mask&-3;let I=N.parent,D=Z.cameras;U(Z,I);for(let j=0;j<D.length;j++)U(D[j],I);Z.projectionMatrix.copy(P.projectionMatrix),Z.projectionMatrixInverse.copy(P.projectionMatrixInverse),B===null&&N.isPerspectiveCamera&&(B={camera:N,fov:N.fov,zoom:N.zoom}),z(N,Z,I)};function z(N,te,E){E===null?N.matrix.copy(te.matrixWorld):(N.matrix.copy(E.matrixWorld),N.matrix.invert(),N.matrix.multiply(te.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(te.projectionMatrix),N.projectionMatrixInverse.copy(te.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=so*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(N){return g[N]};let ie=null;function J(N,te){if(h=te.getViewerPose(c||a),_=te,h!==null){let E=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let I=!1;E.length!==Z.cameras.length&&(Z.cameras.length=0,I=!0);for(let oe=0;oe<E.length;oe++){let X=E[oe],ne=null;if(d!==null)ne=d.getViewport(X);else{let V=u.getViewSubImage(f,X);ne=V.viewport,oe===0&&(e.setRenderTargetTextures(v,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(v))}let O=re[oe];O===void 0&&(O=new Tn,O.layers.enable(oe),O.viewport=new Jt,re[oe]=O),O.matrix.fromArray(X.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(X.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(ne.x,ne.y,ne.width,ne.height),oe===0&&(Z.matrix.copy(O.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),I===!0&&Z.cameras.push(O)}let D=s.enabledFeatures;if(D&&D.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){u=n.getBinding();let oe=u.getDepthInformation(E[0]);oe&&oe.isValid&&oe.texture&&m.init(oe,s.renderState)}if(D&&D.includes("camera-access")&&T){e.state.unbindTexture(),u=n.getBinding();for(let oe=0;oe<E.length;oe++){let X=E[oe].camera;if(X){let ne=g[X];ne||(ne=new Fr,g[X]=ne);let O=u.getCameraImage(X);ne.sourceTexture=O}}}}for(let E=0;E<R.length;E++){let I=b[E],D=R[E];I!==null&&D!==void 0&&D.update(I,te,c||a)}ie&&ie(N,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),_=null}let ge=new ef;ge.setAnimationLoop(J),this.setAnimationLoop=function(N){ie=N},this.dispose=function(){}}},y_=new It,uf=new Mt;uf.set(-1,0,0,0,1,0,0,0,1);function v_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Gc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,A,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),T(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),A=x.envMap,v=x.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(v)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(uf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function T(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M_(i,e,t,n){let s={},r={};function a(x,A){let v=A.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,A){let v=s[x.id];v===void 0&&(_(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(x,R);let b=e.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let A=i.createBuffer(),v=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,v,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(x){let A=s[x.id],v=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,p=v.length;b<p;b++){let w=v[b];if(Array.isArray(w))for(let B=0,P=w.length;B<P;B++)h(w[B],b,B,R);else h(w,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,A,v,R){if(f(x,A,v,R)===!0){let b=x.__offset,p=x.value;if(Array.isArray(p)){let w=0;for(let B=0;B<p.length;B++){let P=p[B],K=T(P,!0);u(P,x.__data,w),w+=K.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function u(x,A,v){typeof x=="number"||typeof x=="boolean"?A[v]=x:x.isMatrix3?(A[v]=x.elements[0],A[v+1]=x.elements[1],A[v+2]=x.elements[2],A[v+3]=0,A[v+4]=x.elements[3],A[v+5]=x.elements[4],A[v+6]=x.elements[5],A[v+7]=0,A[v+8]=x.elements[6],A[v+9]=x.elements[7],A[v+10]=x.elements[8],A[v+11]=0):ArrayBuffer.isView(x)?A.set(x.subarray(0,A.length-v),v):x.toArray(A,v)}function f(x,A,v,R){let b=x.value,p=A+"_"+v;if(Array.isArray(b)){R[p]===void 0&&(R[p]=[]);let w=R[p],B=!1;for(let P=0;P<b.length;P++)d(b[P],w,P)===!0&&(B=!0);return B}return d(b,R,p)}function d(x,A,v){if(A[v]===void 0)return typeof x=="number"||typeof x=="boolean"?A[v]=x:ArrayBuffer.isView(x)?A[v]=x.slice():A[v]=x.clone(),!0;{let R=A[v];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return A[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function _(x){let A=x.uniforms,v=0,R=16;for(let p=0,w=A.length;p<w;p++){let B=Array.isArray(A[p])?A[p]:[A[p]];for(let P=0,K=B.length;P<K;P++){let re=B[P],Z=Array.isArray(re.value)?re.value:[re.value],ae=Array.isArray(A[p])||Array.isArray(re.value),fe=v;for(let Q=0,Ee=Z.length;Q<Ee;Q++){let U=Z[Q],z=T(U,ae),ie=v%R,J=ie%z.boundary,ge=ie+J;v+=J,ge!==0&&R-ge<z.storage&&(v+=R-ge),Q===0&&(fe=v),v+=z.storage}let pe=re.type==="int"?Int32Array:re.type==="uint"?Uint32Array:Float32Array;re.__data=new pe((v-fe)/Float32Array.BYTES_PER_ELEMENT),re.__offset=fe}}let b=v%R;return b>0&&(v+=R-b),x.__size=v,x.__cache={},this}function T(x,A){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",x),A===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){let A=x.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var S_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function b_(){return di===null&&(di=new Dr(S_,16,16,Ji,$n),di.name="DFG_LUT",di.minFilter=wn,di.magFilter=wn,di.wrapS=si,di.wrapT=si,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Sl=class{constructor(e={}){let{canvas:t=xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=In}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let T=d,m=new Set([Oo,Fo,Uo]),g=new Set([In,Jn,ar,ds,Lo,Do]),x=new Uint32Array(4),A=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,p=[],w=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,K=!1,re=null,Z=null,ae=null,fe=null;this._outputColorSpace=pn;let pe=0,Q=0,Ee=null,U=-1,z=null,ie=new Jt,J=new Jt,ge=null,N=new ot(0),te=0,E=t.width,I=t.height,D=1,j=null,se=null,oe=new Jt(0,0,E,I),X=new Jt(0,0,E,I),ne=!1,O=new Bi,V=new lo,W=!1,ce=!1,le=new It,ve=new H,ye=new Jt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function $e(){return Ee===null?D:1}let k=n;function At(M,Y){return t.getContext(M,Y)}let gt,Ft,Oe,Dt,st,pt,L,S,he,Le,Se,De,We,Te,we,Ve,tt,G,Me,Ie,ze,qe,Ye;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",bt,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),k===null){let Y="webgl2";if(k=At(Y,M),k===null)throw At(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(M){throw t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),ft("WebGLRenderer: "+M.message),M}function ut(){gt=new Ng(k),gt.init(),ze=new g_(k,gt),Ft=new bg(k,gt,e,ze),Oe=new p_(k,gt),Ft.reversedDepthBuffer&&f&&Oe.buffers.depth.setReversed(!0),Z=k.createFramebuffer(),ae=k.createFramebuffer(),fe=k.createFramebuffer(),Dt=new Og(k),st=new e_,pt=new m_(k,gt,Oe,st,Ft,ze,Dt),L=new Dg(P),S=new Fd(k),qe=new Mg(k,S),he=new Ug(k,S,Dt,qe),Le=new zg(k,he,S,qe,Dt),G=new Bg(k,Ft,pt),we=new Tg(st),Se=new j0(P,L,gt,Ft,qe,we),De=new v_(P,st),We=new n_,Te=new l_(gt),tt=new vg(P,L,Oe,Le,_,l),Ve=new d_(P,Le,Ft),Ye=new M_(k,Dt,Ft,Oe),Me=new Sg(k,gt,Dt),Ie=new Fg(k,gt,Dt),Dt.programs=Se.programs,P.capabilities=Ft,P.extensions=gt,P.properties=st,P.renderLists=We,P.shadowMap=Ve,P.state=Oe,P.info=Dt}T!==In&&(B=new kg(T,t.width,t.height,o,s,r));let Ce=new eh(P,k);this.xr=Ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=gt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=gt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(M){M===void 0||M===D||(D=M,this.setSize(E,I,!1))},this.getSize=function(M){return M.set(E,I)},this.setSize=function(M,Y,xe=!0){if(Ce.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}E=M,I=Y,t.width=Math.floor(M*D),t.height=Math.floor(Y*D),xe===!0&&(t.style.width=M+"px",t.style.height=Y+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,M,Y)},this.getDrawingBufferSize=function(M){return M.set(E*D,I*D).floor()},this.setDrawingBufferSize=function(M,Y,xe){E=M,I=Y,D=xe,t.width=Math.floor(M*xe),t.height=Math.floor(Y*xe),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,M,Y)},this.setEffects=function(M){if(T===In){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let Y=0;Y<M.length;Y++)if(M[Y].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ie)},this.getViewport=function(M){return M.copy(oe)},this.setViewport=function(M,Y,xe,ue){M.isVector4?oe.set(M.x,M.y,M.z,M.w):oe.set(M,Y,xe,ue),Oe.viewport(ie.copy(oe).multiplyScalar($e()).round())},this.getScissor=function(M){return M.copy(X)},this.setScissor=function(M,Y,xe,ue){M.isVector4?X.set(M.x,M.y,M.z,M.w):X.set(M,Y,xe,ue),Oe.scissor(J.copy(X).multiplyScalar($e()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(M){Oe.setScissorTest(ne=M)},this.setOpaqueSort=function(M){j=M},this.setTransparentSort=function(M){se=M},this.getClearColor=function(M){return M.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(M=!0,Y=!0,xe=!0){let ue=0;if(M){let de=!1;if(Ee!==null){let ke=Ee.texture.format;de=m.has(ke)}if(de){let ke=Ee.texture.type,nt=g.has(ke),He=tt.getClearColor(),Ze=tt.getClearAlpha(),rt=He.r,lt=He.g,Ct=He.b;nt?(x[0]=rt,x[1]=lt,x[2]=Ct,x[3]=Ze,k.clearBufferuiv(k.COLOR,0,x)):(A[0]=rt,A[1]=lt,A[2]=Ct,A[3]=Ze,k.clearBufferiv(k.COLOR,0,A))}else ue|=k.COLOR_BUFFER_BIT}Y&&(ue|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xe&&(ue|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue!==0&&k.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),re=M},this.dispose=function(){t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),B!==null&&B.dispose(),tt.dispose(),We.dispose(),Te.dispose(),pt.dispose(),st.dispose(),L.dispose(),Le.dispose(),he.dispose(),qe.dispose(),Ye.dispose(),Se.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",_s),Ce.removeEventListener("sessionend",jn),nn.stop()};function bt(M){M.preventDefault(),Er("WebGLRenderer: Context Lost."),K=!0}function Ke(){Er("WebGLRenderer: Context Restored."),K=!1;let M=Dt.autoReset,Y=Ve.enabled,xe=Ve.autoUpdate,ue=Ve.needsUpdate,de=Ve.type;ut(),Dt.autoReset=M,Ve.enabled=Y,Ve.autoUpdate=xe,Ve.needsUpdate=ue,Ve.type=de}function Xe(M){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function _t(M){let Y=M.target;Y.removeEventListener("dispose",_t),Zt(Y)}function Zt(M){Sn(M),st.remove(M)}function Sn(M){let Y=st.get(M).programs;Y!==void 0&&(Y.forEach(function(xe){Se.releaseProgram(xe)}),(M.isShaderMaterial||M.isNodeMaterial)&&Se.releaseShaderCache(M))}this.renderBufferDirect=function(M,Y,xe,ue,de,ke){Y===null&&(Y=Fe);let nt=de.isMesh&&de.matrixWorld.determinantAffine()<0,He=Al(M,Y,xe,ue,de);Oe.setMaterial(ue,nt);let Ze=xe.index,rt=1;if(ue.wireframe===!0){if(Ze=he.getWireframeAttribute(xe),Ze===void 0)return;rt=2}let lt=xe.drawRange,Ct=xe.attributes.position,je=lt.start*rt,St=(lt.start+lt.count)*rt;ke!==null&&(je=Math.max(je,ke.start*rt),St=Math.min(St,(ke.start+ke.count)*rt)),Ze!==null?(je=Math.max(je,0),St=Math.min(St,Ze.count)):Ct!=null&&(je=Math.max(je,0),St=Math.min(St,Ct.count));let $t=St-je;if($t<0||$t===1/0)return;qe.setup(de,ue,He,xe,Ze);let Wt,Ot=Me;if(Ze!==null&&(Wt=S.get(Ze),Ot=Ie,Ot.setIndex(Wt)),de.isMesh)ue.wireframe===!0?(Oe.setLineWidth(ue.wireframeLinewidth*$e()),Ot.setMode(k.LINES)):Ot.setMode(k.TRIANGLES);else if(de.isLine){let xt=ue.linewidth;xt===void 0&&(xt=1),Oe.setLineWidth(xt*$e()),de.isLineSegments?Ot.setMode(k.LINES):de.isLineLoop?Ot.setMode(k.LINE_LOOP):Ot.setMode(k.LINE_STRIP)}else de.isPoints?Ot.setMode(k.POINTS):de.isSprite&&Ot.setMode(k.TRIANGLES);if(de.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let xt=de._multiDrawStarts,it=de._multiDrawCounts,cn=de._multiDrawCount,Bt=Ze?S.get(Ze).bytesPerElement:1,ti=st.get(ue).currentProgram.getUniforms();for(let hn=0;hn<cn;hn++)ti.setValue(k,"_gl_DrawID",hn),Ot.render(xt[hn]/Bt,it[hn])}else if(de.isInstancedMesh)Ot.renderInstances(je,$t,de.count);else if(xe.isInstancedBufferGeometry){let xt=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,it=Math.min(xe.instanceCount,xt);Ot.renderInstances(je,$t,it)}else Ot.render(je,$t)};function Nt(M,Y,xe,ue){re!==null&&M.isNodeMaterial&&re.setObject(ue,M),W===!0&&we.setState(M,xe,!1),M.transparent===!0&&M.side===ht&&M.forceSinglePass===!1?(M.side=sn,M.needsUpdate=!0,Cn(M,Y,ue),M.side=qi,M.needsUpdate=!0,Cn(M,Y,ue),M.side=ht):Cn(M,Y,ue)}this.compile=function(M,Y,xe=null){xe===null&&(xe=M),re!==null&&re.renderStart(M,Y,xe),b=Te.get(xe),b.init(Y),w.push(b),xe.traverseVisible(function(de){de.isLight&&de.layers.test(Y.layers)&&(b.pushLight(de),de.castShadow&&b.pushShadow(de))}),M!==xe&&M.traverseVisible(function(de){de.isLight&&de.layers.test(Y.layers)&&(b.pushLight(de),de.castShadow&&b.pushShadow(de))}),b.setupLights(),re!==null&&re.updateLights(b.state.lightsArray),ce=this.localClippingEnabled,W=we.init(this.clippingPlanes,ce),W===!0&&we.setGlobalState(this.clippingPlanes,Y),re!==null&&Ve.render(b.state.shadowsArray,xe,Y);let ue=new Set;return M.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let ke=de.material;if(ke)if(Array.isArray(ke))for(let nt=0;nt<ke.length;nt++){let He=ke[nt];Nt(He,xe,Y,de),ue.add(He)}else Nt(ke,xe,Y,de),ue.add(ke)}),b=w.pop(),re!==null&&re.renderEnd(),ue},this.compileAsync=function(M,Y,xe=null){let ue=this.compile(M,Y,xe);return new Promise(de=>{function ke(){if(ue.forEach(function(nt){let Ze=st.get(nt).currentProgram;(Ze===void 0||Ze.isReady())&&ue.delete(nt)}),ue.size===0){de(M);return}setTimeout(ke,10)}gt.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let Vn=null;function gs(M){Vn&&Vn(M)}function _s(){nn.stop()}function jn(){nn.start()}let nn=new ef;nn.setAnimationLoop(gs),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(M){Vn=M,Ce.setAnimationLoop(M),M===null?nn.stop():nn.start()},Ce.addEventListener("sessionstart",_s),Ce.addEventListener("sessionend",jn),this.render=function(M,Y){if(Y!==void 0&&Y.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;re!==null&&re.renderStart(M,Y);let xe=Ce.enabled===!0&&Ce.isPresenting===!0,ue=B!==null&&(Ee===null||xe)&&B.begin(P,Ee);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(Y),Y=Ce.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,Y,Ee),b=Te.get(M,w.length),b.init(Y),b.state.textureUnits=pt.getTextureUnits(),w.push(b),le.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?V.setFromArrayCamera(Y):O.setFromProjectionMatrix(le,zn,Y.reversedDepth),ce=this.localClippingEnabled,W=we.init(this.clippingPlanes,ce),R=We.get(M,p.length),R.init(),p.push(R),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let nt=P.xr.getDepthSensingMesh();nt!==null&&ei(nt,Y,-1/0,P.sortObjects)}ei(M,Y,0,P.sortObjects),R.finish(),re!==null&&re.updateLights(b.state.lightsArray),P.sortObjects===!0&&R.sort(j,se),Ge=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Ge&&tt.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),W===!0&&we.beginShadows();let de=b.state.shadowsArray;if(Ve.render(de,M,Y),W===!0&&we.endShadows(),(ue&&B.hasRenderPass())===!1){let nt=R.opaque,He=R.transmissive;if(b.setupLights(),Y.isArrayCamera){let Ze=Y.cameras;if(He.length>0)for(let rt=0,lt=Ze.length;rt<lt;rt++){let Ct=Ze[rt];Ci(nt,He,M,Ct)}Ge&&tt.render(M);for(let rt=0,lt=Ze.length;rt<lt;rt++){let Ct=Ze[rt];Ri(R,M,Ct,Ct.viewport)}}else He.length>0&&Ci(nt,He,M,Y),Ge&&tt.render(M),Ri(R,M,Y)}Ee!==null&&Q===0&&(pt.updateMultisampleRenderTarget(Ee),pt.updateRenderTargetMipmap(Ee)),ue&&B.end(P),M.isScene===!0&&M.onAfterRender(P,M,Y),qe.resetDefaultState(),U=-1,z=null,w.pop(),w.length>0?(b=w[w.length-1],pt.setTextureUnits(b.state.textureUnits),W===!0&&we.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,re!==null&&re.renderEnd()};function ei(M,Y,xe,ue){if(M.visible===!1)return;if(M.layers.test(Y.layers)){if(M.isGroup)xe=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(Y);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let nt=Y.isArrayCamera?V:O;if(!M.frustumCulled||M.intersectsFrustum(nt)){ue&&ye.setFromMatrixPosition(M.matrixWorld).applyMatrix4(le);let He=Le.update(M),Ze=M.material;Ze.visible&&R.push(M,He,Ze,xe,ye.z,null,Y)}}else if(M.isMesh||M.isLine||M.isPoints){let nt=Y.isArrayCamera?V:O;if(!M.frustumCulled||M.intersectsFrustum(nt)){let He=Le.update(M),Ze=M.material;if(ue&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ye.copy(M.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),ye.copy(He.boundingSphere.center)),ye.applyMatrix4(M.matrixWorld).applyMatrix4(le)),Array.isArray(Ze)){let rt=He.groups;for(let lt=0,Ct=rt.length;lt<Ct;lt++){let je=rt[lt],St=Ze[je.materialIndex];St&&St.visible&&R.push(M,He,St,xe,ye.z,je,Y)}}else Ze.visible&&R.push(M,He,Ze,xe,ye.z,null,Y)}}}let ke=M.children;for(let nt=0,He=ke.length;nt<He;nt++)ei(ke[nt],Y,xe,ue)}function Ri(M,Y,xe,ue){let{opaque:de,transmissive:ke,transparent:nt}=M;b.setupLightsView(xe),W===!0&&we.setGlobalState(P.clippingPlanes,xe),ue&&Oe.viewport(ie.copy(ue)),de.length>0&&mi(de,Y,xe),ke.length>0&&mi(ke,Y,xe),nt.length>0&&mi(nt,Y,xe),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function Ci(M,Y,xe,ue){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ue.id]===void 0){let je=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ue.id]=new Nn(1,1,{generateMipmaps:!0,type:je?$n:In,minFilter:fs,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let ke=b.state.transmissionRenderTarget[ue.id],nt=ue.viewport||ie;ke.setSize(nt.z*P.transmissionResolutionScale,nt.w*P.transmissionResolutionScale);let He=P.getRenderTarget(),Ze=P.getActiveCubeFace(),rt=P.getActiveMipmapLevel();P.setRenderTarget(ke),P.getClearColor(N),te=P.getClearAlpha(),te<1&&P.setClearColor(16777215,.5),P.clear(),Ge&&tt.render(xe);let lt=P.toneMapping;P.toneMapping=ui;let Ct=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),b.setupLightsView(ue),W===!0&&we.setGlobalState(P.clippingPlanes,ue),mi(M,xe,ue),pt.updateMultisampleRenderTarget(ke),pt.updateRenderTargetMipmap(ke),gt.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let St=0,$t=Y.length;St<$t;St++){let Wt=Y[St],{object:Ot,geometry:xt,material:it,group:cn}=Wt;if(it.side===ht&&Ot.layers.test(ue.layers)){let Bt=it.side;it.side=sn,it.needsUpdate=!0,Ki(Ot,xe,ue,xt,it,cn),it.side=Bt,it.needsUpdate=!0,je=!0}}je===!0&&(pt.updateMultisampleRenderTarget(ke),pt.updateRenderTargetMipmap(ke))}P.setRenderTarget(He,Ze,rt),P.setClearColor(N,te),Ct!==void 0&&(ue.viewport=Ct),P.toneMapping=lt}function mi(M,Y,xe){let ue=Y.isScene===!0?Y.overrideMaterial:null;for(let de=0,ke=M.length;de<ke;de++){let nt=M[de],{object:He,geometry:Ze,group:rt}=nt,lt=nt.material;lt.allowOverride===!0&&ue!==null&&(lt=ue),He.layers.test(xe.layers)&&Ki(He,Y,xe,Ze,lt,rt)}}function Ki(M,Y,xe,ue,de,ke){re!==null&&de.isNodeMaterial&&re.setObject(M,de),M.onBeforeRender(P,Y,xe,ue,de,ke),M.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),de.onBeforeRender(P,Y,xe,ue,M,ke),de.transparent===!0&&de.side===ht&&de.forceSinglePass===!1?(de.side=sn,de.needsUpdate=!0,P.renderBufferDirect(xe,Y,ue,de,M,ke),de.side=qi,de.needsUpdate=!0,P.renderBufferDirect(xe,Y,ue,de,M,ke),de.side=ht):P.renderBufferDirect(xe,Y,ue,de,M,ke),M.onAfterRender(P,Y,xe,ue,de,ke)}function Ii(M){let Y=0;for(let xe of M)xe.texture!==null&&Y++;return Y}function Cn(M,Y,xe){Y.isScene!==!0&&(Y=Fe);let ue=st.get(M),de=b.state.lights,ke=b.state.shadowsArray,nt=de.state.version,He=Se.getParameters(M,de.state,ke,Y,xe,b.state.lightProbeGridArray),Ze=Se.getProgramCacheKey(He),rt=ue.programs;ue.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?Y.environment:null,ue.fog=Y.fog;let lt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;ue.envMap=L.get(M.envMap||ue.environment,lt),ue.envMapRotation=ue.environment!==null&&M.envMap===null?Y.environmentRotation:M.envMapRotation,rt===void 0&&(M.addEventListener("dispose",_t),rt=new Map,ue.programs=rt,ue.programVariants=new Map);let Ct=rt.get(Ze);if(Ct!==void 0){if(ue.currentProgram===Ct&&ue.lightsStateVersion===nt)return ys(M,He),Ct}else He.uniforms=Se.getUniforms(M),re!==null&&M.isNodeMaterial&&re.build(M,xe,He),M.onBeforeCompile(He,P),Ct=Se.acquireProgram(He,Ze),rt.set(Ze,Ct),ue.uniforms=He.uniforms;let je=ue.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(je.clippingPlanes=we.uniform),ys(M,He),ue.needsLights=hr(M),ue.lightsStateVersion=nt,ue.needsLights&&(je.ambientLightColor.value=de.state.ambient,je.sunLights.value=de.state.sun,je.sunLightShadows.value=de.state.sunShadow,je.directionalLights.value=de.state.directional,je.directionalLightShadows.value=de.state.directionalShadow,je.spotLights.value=de.state.spot,je.spotLightShadows.value=de.state.spotShadow,je.rectAreaLights.value=de.state.rectArea,je.ltc_1.value=de.state.rectAreaLTC1,je.ltc_2.value=de.state.rectAreaLTC2,je.pointLights.value=de.state.point,je.pointLightShadows.value=de.state.pointShadow,je.hemisphereLights.value=de.state.hemi,je.sunShadowMatrix.value=de.state.sunShadowMatrix,je.sunShadowCascade.value=de.state.sunShadowCascade,je.directionalShadowMatrix.value=de.state.directionalShadowMatrix,je.spotLightMatrix.value=de.state.spotLightMatrix,je.spotLightMap.value=de.state.spotLightMap,je.pointShadowMatrix.value=de.state.pointShadowMatrix),ue.numLightProbeGrids=Ii(b.state.lightProbeGridArray),ue.currentProgram=Ct,ue.uniformsList=null,Ct}function Pi(M,Y,xe,ue,de){let ke=st.get(M),nt=ke.currentProgram.id+","+ue+","+de,He=ke.programVariants.get(nt);return He===void 0?(He=Cn(M,Y,xe),ke.programVariants.set(nt,He)):(ke.currentProgram=He,ke.uniformsList=null,ke.outputColorSpace=ue,ke.toneMapping=de),He}function xs(M){if(M.uniformsList===null){let Y=M.currentProgram.getUniforms();M.uniformsList=or.seqWithValue(Y.seq,M.uniforms)}return M.uniformsList}function ys(M,Y){let xe=st.get(M);xe.outputColorSpace=Y.outputColorSpace,xe.batching=Y.batching,xe.batchingColor=Y.batchingColor,xe.instancing=Y.instancing,xe.instancingColor=Y.instancingColor,xe.instancingMorph=Y.instancingMorph,xe.skinning=Y.skinning,xe.morphTargets=Y.morphTargets,xe.morphNormals=Y.morphNormals,xe.morphColors=Y.morphColors,xe.morphTargetsCount=Y.morphTargetsCount,xe.numClippingPlanes=Y.numClippingPlanes,xe.numIntersection=Y.numClipIntersection,xe.vertexAlphas=Y.vertexAlphas,xe.vertexTangents=Y.vertexTangents,xe.toneMapping=Y.toneMapping}function Al(M,Y,xe,ue,de){Y.isScene!==!0&&(Y=Fe),pt.resetTextureUnits();let ke=Y.fog,nt=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial?Y.environment:null,He=Ee===null?P.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Ut.workingColorSpace,Ze=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial&&!ue.envMap||ue.isMeshPhongMaterial&&!ue.envMap,rt=L.get(ue.envMap||nt,Ze),lt=ue.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,Ct=!!xe.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),je=!!xe.morphAttributes.position,St=!!xe.morphAttributes.normal,$t=!!xe.morphAttributes.color,Wt=ui;ue.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(Wt=P.toneMapping);let Ot=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,xt=Ot!==void 0?Ot.length:0,it=st.get(ue),cn=b.state.lights;if(W===!0&&(ce===!0||M!==z)){let C=M===z&&ue.id===U;we.setState(ue,M,C)}let Bt=!1,ti=!1;ue.version===it.__version?it.needsLights&&it.lightsStateVersion!==cn.state.version||de.isBatchedMesh&&it.batching===!1||!de.isBatchedMesh&&it.batching===!0||de.isBatchedMesh&&it.batchingColor===!0&&de._colorsTexture===null||de.isBatchedMesh&&it.batchingColor===!1&&de._colorsTexture!==null||de.isInstancedMesh&&it.instancing===!1||!de.isInstancedMesh&&it.instancing===!0||de.isSkinnedMesh&&it.skinning===!1||!de.isSkinnedMesh&&it.skinning===!0||de.isInstancedMesh&&it.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&it.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&it.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&it.instancingMorph===!1&&de.morphTexture!==null||it.envMap!==rt||ue.fog===!0&&it.fog!==ke||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==we.numPlanes||it.numIntersection!==we.numIntersection)||it.vertexAlphas!==lt||it.vertexTangents!==Ct||it.morphTargets!==je||it.morphNormals!==St||it.morphColors!==$t||it.morphTargetsCount!==xt||it.numLightProbeGrids!==Ii(b.state.lightProbeGridArray)?Bt=!0:(it.outputColorSpace!==He||it.toneMapping!==Wt)&&(ti=!0):(Bt=!0,it.__version=ue.version);let hn=it.currentProgram;(Bt===!0||ti===!0)&&(hn=ti===!0?Pi(ue,Y,de,He,Wt):Cn(ue,Y,de),re&&ue.isNodeMaterial&&re.onUpdateProgram(ue,hn,it));let vs=!1,Hn=!1,gi=!1,Tt=hn.getUniforms(),y=it.uniforms;if(Oe.useProgram(hn.program)&&(vs=!0,Hn=!0,gi=!0),ue.id!==U&&(U=ue.id,Hn=!0),vs||z!==M){Oe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Tt.setValue(k,"projectionMatrix",M.projectionMatrix),Tt.setValue(k,"viewMatrix",M.matrixWorldInverse);let $=Tt.map.cameraPosition;$!==void 0&&$.setValue(k,ve.setFromMatrixPosition(M.matrixWorld)),Ft.logarithmicDepthBuffer&&Tt.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Tt.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),z!==M&&(z=M,Hn=!0,gi=!0)}if(it.needsLights&&(cn.state.sunShadowMap.length>0&&Tt.setValue(k,"sunShadowMap",cn.state.sunShadowMap,pt),cn.state.directionalShadowMap.length>0&&Tt.setValue(k,"directionalShadowMap",cn.state.directionalShadowMap,pt),cn.state.spotShadowMap.length>0&&Tt.setValue(k,"spotShadowMap",cn.state.spotShadowMap,pt),cn.state.pointShadowMap.length>0&&Tt.setValue(k,"pointShadowMap",cn.state.pointShadowMap,pt)),de.isSkinnedMesh){Tt.setOptional(k,de,"bindMatrix"),Tt.setOptional(k,de,"bindMatrixInverse");let C=de.skeleton;C&&(C.boneTexture===null&&C.computeBoneTexture(),Tt.setValue(k,"boneTexture",C.boneTexture,pt))}de.isBatchedMesh&&(Tt.setOptional(k,de,"batchingTexture"),Tt.setValue(k,"batchingTexture",de._matricesTexture,pt),Tt.setOptional(k,de,"batchingIdTexture"),Tt.setValue(k,"batchingIdTexture",de._indirectTexture,pt),Tt.setOptional(k,de,"batchingColorTexture"),de._colorsTexture!==null&&Tt.setValue(k,"batchingColorTexture",de._colorsTexture,pt));let F=xe.morphAttributes;if((F.position!==void 0||F.normal!==void 0||F.color!==void 0)&&G.update(de,xe,hn),(Hn||it.receiveShadow!==de.receiveShadow)&&(it.receiveShadow=de.receiveShadow,Tt.setValue(k,"receiveShadow",de.receiveShadow)),(ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial)&&ue.envMap===null&&Y.environment!==null&&(y.envMapIntensity.value=Y.environmentIntensity),y.dfgLUT!==void 0&&(y.dfgLUT.value=b_()),Hn){if(Tt.setValue(k,"toneMappingExposure",P.toneMappingExposure),it.needsLights&&El(y,gi),ke&&ue.fog===!0&&De.refreshFogUniforms(y,ke),De.refreshMaterialUniforms(y,ue,D,I,b.state.transmissionRenderTarget[M.id]),it.needsLights&&it.numLightProbeGrids>0){let C=v,$=0;for(let q of b.state.lightProbeGridArray)q.texture!==null&&(C.textures[$]=q.texture,C.min[$]=q.boundingBox.min,C.max[$]=q.boundingBox.max,C.resolution[$]=q.resolution,C.intensity[$]=q.intensity,$++);for(let q in C)C[q].length=$;y.probesSH.value=C.textures,y.probesMin.value=C.min,y.probesMax.value=C.max,y.probesResolution.value=C.resolution,y.probesIntensity.value=C.intensity}or.upload(k,xs(it),y,pt)}if(ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(or.upload(k,xs(it),y,pt),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Tt.setValue(k,"center",de.center),Tt.setValue(k,"modelViewMatrix",de.modelViewMatrix),Tt.setValue(k,"normalMatrix",de.normalMatrix),Tt.setValue(k,"modelMatrix",de.matrixWorld),ue.uniformsGroups!==void 0){let C=ue.uniformsGroups;for(let $=0,q=C.length;$<q;$++){let ee=C[$];Ye.update(ee,hn),Ye.bind(ee,hn)}}return hn}function El(M,Y){M.ambientLightColor.needsUpdate=Y,M.sunLights.needsUpdate=Y,M.sunLightShadows.needsUpdate=Y,M.directionalLights.needsUpdate=Y,M.directionalLightShadows.needsUpdate=Y,M.pointLights.needsUpdate=Y,M.pointLightShadows.needsUpdate=Y,M.spotLights.needsUpdate=Y,M.spotLightShadows.needsUpdate=Y,M.rectAreaLights.needsUpdate=Y,M.hemisphereLights.needsUpdate=Y}function hr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return pe},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return Ee},this.setRenderTargetTextures=function(M,Y,xe){let ue=st.get(M);ue.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),st.get(M.texture).__webglTexture=Y,st.get(M.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:xe,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,Y){let xe=st.get(M);xe.__webglFramebuffer=Y,xe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(M,Y=0,xe=0){Ee=M,pe=Y,Q=xe;let ue=null,de=!1,ke=!1;if(M){let He=st.get(M);if(He.__useDefaultFramebuffer!==void 0){Oe.bindFramebuffer(k.FRAMEBUFFER,He.__webglFramebuffer),ie.copy(M.viewport),J.copy(M.scissor),ge=M.scissorTest,Oe.viewport(ie),Oe.scissor(J),Oe.setScissorTest(ge),U=-1;return}else if(He.__webglFramebuffer===void 0)pt.setupRenderTarget(M);else if(He.__hasExternalTextures)pt.rebindTextures(M,st.get(M.texture).__webglTexture,st.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let lt=M.depthTexture;if(He.__boundDepthTexture!==lt){if(lt!==null&&st.has(lt)&&(M.width!==lt.image.width||M.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(M)}}let Ze=M.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(ke=!0);let rt=st.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(rt[Y])?ue=rt[Y][xe]:ue=rt[Y],de=!0):M.samples>0&&pt.useMultisampledRTT(M)===!1?ue=st.get(M).__webglMultisampledFramebuffer:Array.isArray(rt)?ue=rt[xe]:ue=rt,ie.copy(M.viewport),J.copy(M.scissor),ge=M.scissorTest}else ie.copy(oe).multiplyScalar(D).round(),J.copy(X).multiplyScalar(D).round(),ge=ne;if(xe!==0&&(ue=Z),Oe.bindFramebuffer(k.FRAMEBUFFER,ue)&&Oe.drawBuffers(M,ue),Oe.viewport(ie),Oe.scissor(J),Oe.setScissorTest(ge),de){let He=st.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Y,He.__webglTexture,xe)}else if(ke){let He=Y;for(let Ze=0;Ze<M.textures.length;Ze++){let rt=st.get(M.textures[Ze]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ze,rt.__webglTexture,xe,He)}}else if(M!==null&&xe!==0){let He=st.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,He.__webglTexture,xe)}U=-1};function Li(M){let Y=st.get(M);return(Y.__readFormat!==M.format||Y.__readType!==M.type)&&(Y.__readFormat=M.format,Y.__readType=M.type,Y.__formatReadable=Ft.textureFormatReadable(M.format),Y.__typeReadable=Ft.textureTypeReadable(M.type)),Y}this.readRenderTargetPixels=function(M,Y,xe,ue,de,ke,nt,He=0){if(!(M&&M.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=st.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&nt!==void 0&&(Ze=Ze[nt]),Array.isArray(Ze)&&(Ze=Ze[0]),Ze){let rt=Oe.getBoundFramebuffer(k.READ_FRAMEBUFFER);Oe.bindFramebuffer(k.READ_FRAMEBUFFER,Ze);try{let lt=M.textures[He],Ct=lt.format,je=lt.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+He);let St=Li(lt);if(St.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=M.width-ue&&xe>=0&&xe<=M.height-de&&k.readPixels(Y,xe,ue,de,ze.convert(Ct),ze.convert(je),ke)}finally{Oe.bindFramebuffer(k.READ_FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(M,Y,xe,ue,de,ke,nt,He=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=st.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&nt!==void 0&&(Ze=Ze[nt]),Array.isArray(Ze)&&(Ze=Ze[0]),Ze)if(Y>=0&&Y<=M.width-ue&&xe>=0&&xe<=M.height-de){let rt=Oe.getBoundFramebuffer(k.READ_FRAMEBUFFER);Oe.bindFramebuffer(k.READ_FRAMEBUFFER,Ze);let lt=M.textures[He],Ct=lt.format,je=lt.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+He);let St=Li(lt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,$t),k.bufferData(k.PIXEL_PACK_BUFFER,ke.byteLength,k.STREAM_READ),k.readPixels(Y,xe,ue,de,ze.convert(Ct),ze.convert(je),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Oe.bindFramebuffer(k.READ_FRAMEBUFFER,rt);let Wt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await vu(k,Wt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,$t),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ke),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer($t),k.deleteSync(Wt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,Y=null,xe=0){let ue=Math.pow(2,-xe),de=Math.floor(M.image.width*ue),ke=Math.floor(M.image.height*ue),nt=Y!==null?Y.x:0,He=Y!==null?Y.y:0;pt.setTexture2D(M,0),Oe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,xe,0,0,nt,He,de,ke),Oe.unbindTexture()},this.copyTextureToTexture=function(M,Y,xe=null,ue=null,de=0,ke=0){let nt,He,Ze,rt,lt,Ct,je,St,$t,Wt=M.isCompressedTexture?M.mipmaps[ke]:M.image;if(xe!==null)nt=xe.max.x-xe.min.x,He=xe.max.y-xe.min.y,Ze=xe.isBox3?xe.max.z-xe.min.z:1,rt=xe.min.x,lt=xe.min.y,Ct=xe.isBox3?xe.min.z:0;else{let Tt=Math.pow(2,-de);nt=Math.floor(M.width*Tt),He=Math.floor(M.height*Tt),M.isDataArrayTexture?Ze=Wt.depth:M.isData3DTexture?Ze=Math.floor(Wt.depth*Tt):Ze=1,rt=0,lt=0,Ct=0}ue!==null?(je=ue.x,St=ue.y,$t=ue.z):(je=0,St=0,$t=0);let Ot=ze.convert(Y.format),xt=ze.convert(Y.type),it;Y.isData3DTexture?(pt.setTexture3D(Y,0),it=k.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(pt.setTexture2DArray(Y,0),it=k.TEXTURE_2D_ARRAY):(pt.setTexture2D(Y,0),it=k.TEXTURE_2D),Oe.activeTexture(k.TEXTURE0),Oe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Y.flipY),Oe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Oe.pixelStorei(k.UNPACK_ALIGNMENT,Y.unpackAlignment);let cn=Oe.getParameter(k.UNPACK_ROW_LENGTH),Bt=Oe.getParameter(k.UNPACK_IMAGE_HEIGHT),ti=Oe.getParameter(k.UNPACK_SKIP_PIXELS),hn=Oe.getParameter(k.UNPACK_SKIP_ROWS),vs=Oe.getParameter(k.UNPACK_SKIP_IMAGES);Oe.pixelStorei(k.UNPACK_ROW_LENGTH,Wt.width),Oe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Wt.height),Oe.pixelStorei(k.UNPACK_SKIP_PIXELS,rt),Oe.pixelStorei(k.UNPACK_SKIP_ROWS,lt),Oe.pixelStorei(k.UNPACK_SKIP_IMAGES,Ct);let Hn=M.isDataArrayTexture||M.isData3DTexture,gi=Y.isDataArrayTexture||Y.isData3DTexture;if(M.isDepthTexture){let Tt=st.get(M),y=st.get(Y),F=st.get(Tt.__renderTarget),C=st.get(y.__renderTarget);Oe.bindFramebuffer(k.READ_FRAMEBUFFER,F.__webglFramebuffer),Oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,C.__webglFramebuffer);for(let $=0;$<Ze;$++)Hn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,st.get(M).__webglTexture,de,Ct+$),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,st.get(Y).__webglTexture,ke,$t+$)),k.blitFramebuffer(rt,lt,rt+nt,lt+He,je,St,je+nt,St+He,k.DEPTH_BUFFER_BIT,k.NEAREST);Oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(de!==0||M.isRenderTargetTexture||st.has(M)){let Tt=st.get(M),y=st.get(Y);Oe.bindFramebuffer(k.READ_FRAMEBUFFER,ae),Oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,fe);for(let F=0;F<Ze;F++)Hn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tt.__webglTexture,de,Ct+F):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Tt.__webglTexture,de),gi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,y.__webglTexture,ke,$t+F):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,y.__webglTexture,ke),de!==0?k.blitFramebuffer(rt,lt,rt+nt,lt+He,je,St,je+nt,St+He,k.COLOR_BUFFER_BIT,k.NEAREST):gi?k.copyTexSubImage3D(it,ke,je,St,$t+F,rt,lt,nt,He):k.copyTexSubImage2D(it,ke,je,St,rt,lt,nt,He);Oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gi?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(it,ke,je,St,$t,nt,He,Ze,Ot,xt,Wt.data):Y.isCompressedArrayTexture?k.compressedTexSubImage3D(it,ke,je,St,$t,Wt.width,Wt.height,Ze,Ot,Wt.data):k.texSubImage3D(it,ke,je,St,$t,nt,He,Ze,Ot,xt,Wt):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ke,je,St,nt,He,Ot,xt,Wt.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ke,je,St,Wt.width,Wt.height,Ot,Wt.data):k.texSubImage2D(k.TEXTURE_2D,ke,je,St,nt,He,Ot,xt,Wt);Oe.pixelStorei(k.UNPACK_ROW_LENGTH,cn),Oe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Bt),Oe.pixelStorei(k.UNPACK_SKIP_PIXELS,ti),Oe.pixelStorei(k.UNPACK_SKIP_ROWS,hn),Oe.pixelStorei(k.UNPACK_SKIP_IMAGES,vs),ke===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&k.generateMipmap(it),Oe.unbindTexture()},this.initRenderTarget=function(M){st.get(M).__webglFramebuffer===void 0&&pt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?pt.setTextureCube(M,0):M.isData3DTexture?pt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?pt.setTexture2DArray(M,0):pt.setTexture2D(M,0),Oe.unbindTexture()},this.resetState=function(){pe=0,Q=0,Ee=null,Oe.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};function wl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Xt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in u.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(u.attributes[_]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in u.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(u.morphAttributes[_]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=u.index.count;else if(u.attributes.position!==void 0)_=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,h),c+=_}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let _=0;_<d.count;++_)u.push(d.getX(_)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ff(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let T=0;T<a[h].length;++T)d.push(a[h][T][f]);let _=ff(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}}return l}function ff(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?En:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new fn(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let _=0;_<t;_++){let T=h.getComponent(f,_);o.setComponent(f+u,_,T)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var w_=new Float64Array(1),Pv=new Int32Array(w_.buffer);var zt=Math.PI/180,at=(i,e,t=0)=>new H(i,t,-e),Rt=(i,e)=>[Math.sin(e*zt)*i,Math.cos(e*zt)*i],df=i=>()=>(i=i*16807%2147483647)/2147483647,Rn=(i,e,t)=>i+(e-i)*t,ms=i=>i*i*(3-2*i),rn=(i,e,t)=>Math.max(e,Math.min(t,i));function On(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Qs(n);return s.colorSpace=pn,s.anisotropy=8,s}function A_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:a,rnd:o,W:l,spec:c,fence:h,within:u,bricks:f,steel:d,glow:_,clock:T,mix:m}){let g=U=>{let z=0;for(;z<l.length-2&&U>l[z+1].d;)z++;return z},x=U=>!c.seats[g(U)],A=U=>h(U)+(x(U)?12:u(U,c.berm)?50:56),v=new It,R=new yn,b=new H(0,1,0),p=(U,z,ie)=>{let J=new Gn(U,z,ie.length);return ie.forEach(([ge,N,te,E,I=0],D)=>J.setMatrixAt(D,v.compose(ge,R.setFromAxisAngle(b,I),new H(N,te,E)))),J.castShadow=!1,i.add(J),J},w=(U,z,ie,J)=>{let ge=Math.max(1,Math.round((z-U)*zt*240/ie));for(let N=0;N<=ge;N++)J(m(U,z,N/ge),N)},B=(U,z,ie)=>n(new ls(new ki(U),Math.max(12,U.length*3),z,6),ie,!1,!1),P=(U,z=.22)=>s(U,{emissive:U,emissiveIntensity:z}),K=(U,z,ie,J,ge,N=30)=>{let te=Math.max(3,Math.round(ie/9)),E=Math.max(2,Math.round(J/11)),I=(V,W,ce,le)=>{for(let ve=0;ve<te;ve++)for(let ye=0;ye<E;ye++){let Fe=(ve+.3)*W/te,Ge=(ye+.28)*ce/E,$e=W/te*.4,k=ce/E*.5;le(Fe,Ge,$e,k,(ve*7+ye*13+Math.round(ie))%5<3)}},D=a(512,256,(V,W,ce)=>{f(V,W,ce,ge,7),I(V,W,ce,(le,ve,ye,Fe,Ge)=>{V.fillStyle="#d8cdb8",V.fillRect(le-3,ve-3,ye+6,Fe+6),V.fillStyle=Ge?"#ffd99a":"#1c2430",V.fillRect(le,ve,ye,Fe)}),V.fillStyle="rgba(0,0,0,.35)",V.fillRect(0,0,W,6)}),j=a(512,256,(V,W,ce)=>{V.fillStyle="#150c08",V.fillRect(0,0,W,ce),I(V,W,ce,(le,ve,ye,Fe,Ge)=>{Ge&&(V.fillStyle="#ffcf86",V.fillRect(le,ve,ye,Fe))})}),se=new qt({map:D,roughness:.9,emissive:"#fff",emissiveMap:j,emissiveIntensity:.75}),oe=s("#2b2320"),X=new wt(new Gt(ie,J,N),[se,se,oe,oe,se,se]),[ne,O]=t(z+N/2,U);return X.position.copy(e(ne,O,J/2-.5)),X.rotation.y=-U*zt,i.add(X),X},re=(U,z,ie,J,ge=-.2)=>{let N=[];for(let E=U;E<z;E+=3){let I=Math.min(z,E+3),D=(j,se)=>e(...t(j===null?h(Math.max(-45,Math.min(45,se)))+12:j,se),ge);N.push([D(ie,E),D(ie,I),D(J,I),D(J,E)])}let te=a(256,256,(E,I)=>{E.fillStyle="#16344f",E.fillRect(0,0,I,I);for(let D=0;D<420;D++)E.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][D%3],E.fillRect(o()*I,o()*I,8+o()*34,1.5)});te.wrapS=te.wrapT=gn,n(r(N,E=>[E,0,E+1,6]),new qt({map:te,emissive:"#fff",emissiveMap:te,emissiveIntensity:.45,roughness:.25,metalness:.2,side:ht}),!1,!1)},Z=(U,z,ie,J,ge,N,te)=>{let E=new Xt,I=[],D=[],j=360,se=new ot(ie),oe=new ot("#c9d3ea"),X=null;for(let O=0;O<=j;O++){let V=m(J,ge,O/j),W=O/j*15,ce=z*(.45+.3*Math.sin(W*1.7+1)*Math.sin(W*.9)+N*(.24*Math.abs(Math.sin(W*4.3))+.13*Math.abs(Math.sin(W*9.1+2))+.1*o())),le=[V,Math.max(4,ce)];if(X){let ve=e(...t(U,X[0]),-5),ye=e(...t(U,V),-5),Fe=e(...t(U,X[0]),X[1]),Ge=e(...t(U,V),le[1]),$e=z*.52,k=te?[Math.max(-4,Math.min(X[1],$e+o()*z*.1)),Math.max(-4,Math.min(le[1],$e+o()*z*.1))]:[X[1],le[1]],At=e(...t(U,X[0]),k[0]),gt=e(...t(U,V),k[1]);for(let[Ft,Oe]of[[[ve,ye,gt,ve,gt,At],se],[[At,gt,Ge,At,Ge,Fe],oe]])for(let Dt of Ft)I.push(Dt.x,Dt.y,Dt.z),D.push(Oe.r,Oe.g,Oe.b)}X=le}E.setAttribute("position",new dt(I,3)),E.setAttribute("color",new dt(D,3));let ne=new wt(E,new Vt({vertexColors:!0,side:ht,fog:!1}));ne.renderOrder=-1,i.add(ne)},ae=(U,z,ie)=>{let J=[],ge=[];if(w(U,z,ie==="palm"?11:ie==="pine"?7:11,(te,E)=>{let I=A(te)+3+o()*9,D=te+(o()-.5)*1.2,[j,se]=t(I,D),oe=(x(te),0),X=!x(te),ne=ie==="palm"?(X?52:30)+o()*9:ie==="pine"?(X?46:26)+o()*10:(X?42:20)+o()*5;if(ie==="pine"){J.push([e(j,se,ne*.1),.8,ne*.2,.8]);for(let[O,V,W]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])ge.push([e(j,se,ne*O),ne*V,ne*W,ne*V,o()*6])}else if(ie==="palm"){J.push([e(j,se,ne/2),.7,ne,.7]);for(let O=0;O<9;O++)ge.push([e(j,se,ne),1,1,1,O*.7+o()*.3])}else{J.push([e(j,se,ne*.3),.9,ne*.6,.9]);for(let O=0;O<9;O++)ge.push([e(j+(o()-.5)*13,se+(o()-.5)*9,ne*(.62+o()*.36)),4.6+o()*3,3.6+o()*2.4,4.6+o()*3,0])}}),p(new Ht(.8,1,1,6),s(ie==="palm"?"#7a6248":"#4b3626"),J),ie==="pine")p(new as(1,1,8),P("#1f4a2a",.28),ge);else if(ie==="palm"){let te=[];for(let E=0;E<5;E++){let I=E/5,D=(E+1)/5,j=(se,oe)=>new H(se*9.5,1.6*Math.sin(se*2.6)-se*se*5,oe*1.25*Math.sin(Math.PI*Math.min(.97,se+.08)));te.push([j(I,-1),j(D,-1),j(D,1),j(I,1)])}p(r(te),s("#3d7a35",{side:ht,emissive:"#3d7a35",emissiveIntensity:.3}),ge)}else p(new nr(1,1),P("#e9a3bd",.3),ge)},fe=(U,z)=>{let ie=P(z,.35),J=420,ge=(se,oe)=>{let[X,ne]=t(J,U),O=U*zt;return e(X+se*Math.cos(O),ne-se*Math.sin(O),oe)},N=150;for(let se of[-60,60])n(new Gt(7,92,7),ie,!1,!1).position.copy(ge(se,46));let te=se=>{let oe=Math.abs(se);return oe<=60?30+60*(oe/60)**2:90-62*((oe-60)/90)},E=[];for(let se=-N;se<=N;se+=10)E.push(ge(se,te(se)));B(E,1.5,ie);let I=n(new Gt(N*2,4,9),ie,!1,!1);I.position.copy(ge(0,26)),I.rotation.y=-U*zt;let D=[],j=[];for(let se=-N+8;se<N;se+=8){let oe=te(se)-26;oe>2&&D.push([ge(se,26+oe/2),.5,oe,.5]),j.push([ge(se,te(se)+1),1,1,1])}p(new Gt(1,1,1),ie,D),p(new tn(1,6,5),new Vt({color:"#ffe2a8",fog:!1}),j)},pe=[],Q={hills:U=>Z(1250,U*1.5,"#33304a",-178,178,.25),mountains:(U,z="#3a3f63",ie=1)=>{Z(1500,U*1.7,z,-178,178,1,ie),Z(1300,U*.62,"#2b2d49",-178,178,.5)},brick:(U,z,ie,J,ge)=>K(U,Math.max(z,h(Math.max(-45,Math.min(45,U)))+(x(U)?14:58)),ie,J,ge),flats:(U,z)=>{let ie=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],J=0;w(U,z,40,ge=>{let N=48+o()*10,te=h(ge)+62;K(ge,te,36,N,ie[J++%5],26);let E=[];for(let I=0;I<4;I++){let D=(j,se,oe)=>{let[X,ne]=t(te+6+se*4,ge),O=ge*zt;return e(X+j*Math.cos(O),ne-j*Math.sin(O),N-.5+oe)};E.push([D(-14,I,I*2.2),D(14,I,I*2.2),D(14,I+1,I*2.2),D(-14,I+1,I*2.2)],[D(-14,I+1,I*2.2),D(14,I+1,I*2.2),D(14,I+1,I*2.2+2.2),D(-14,I+1,I*2.2+2.2)])}n(r(E),s(c.colors.seat,{side:ht}),!1,!1)})},palms:(U,z)=>ae(U,z,"palm"),pines:(U,z)=>ae(U,z,"pine"),blossoms:(U,z)=>ae(U,z,"blossom"),rocks:U=>{let z=[];for(let J=0;J<46;J++){let ge=o(),N=U+(o()-.5)*13,te=A(N)-(x(N)?6:0)+o()*16,E=(x(N)?3:34)+(1-Math.abs(N-U)/6.5)*17*ge,I=4+o()*5;z.push([e(...t(te,N),E),I,I*.8,I,o()*6])}p(new js(1,0),s("#7d6a58",{flatShading:!0}),z),n(new as(23,x(U)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(e(...t(A(U)+15,U),x(U)?9:24)),Q.jet(U,3,x(U)?24:58,0,A(U)-(x(U)?4:2))},jet:(U,z,ie,J,ge)=>{for(let N=0;N<z;N++){let te=U+(z>1?(N/(z-1)-.5)*(J||3.4):0);pe.push([e(...t(ge??A(te)+4,te),0),ie])}},fountain:(U,z)=>{let ie=[];for(let N=U;N<z;N+=2){let te=Math.min(z,N+2),E=3;ie.push([e(...t(h(N)+3,N),E),e(...t(h(te)+3,te),E),e(...t(h(te)+34,te),E+2),e(...t(h(N)+34,N),E+2)])}n(r(ie),new qt({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:ht,roughness:.2}),!1,!1);let J=(z-U)*zt*200,ge=Math.max(3,Math.round(J/9));for(let N=0;N<ge;N++){let te=m(U+1,z-1,N/(ge-1));pe.push([e(...t(h(te)+14,te),3),17+9*Math.sin(N*1.4)**2])}},water:(U,z)=>re(U,z,null,900),pool:U=>{let z=h(U),ie=Ee(U)+.3,J=(te,E,I=ie)=>e(...t(z+E,U+te),I),ge=[[J(-4.4,1.5),J(4.4,1.5),J(4.4,30),J(-4.4,30)]];n(r(ge),s("#c9b79a",{side:ht}),!1),n(r([[J(-3,5,ie+.3),J(3,5,ie+.3),J(3,17,ie+.3),J(-3,17,ie+.3)]]),new Vt({color:"#39c3ee",side:ht}),!1,!1),n(r([[J(-4.4,30,0),J(4.4,30,0),J(4.4,30,16),J(-4.4,30,16)]]),s("#8d6a4c",{side:ht}),!1);let N=[];for(let te=0;te<7;te++)N.push([J(-4+te*1.3,22,ie+4),2.6,1.3,2.6]);p(new as(1,1,10),P("#e8ddc4",.3),N)},stacks:U=>{for(let ge of[-3,3]){let N=A(U)+16,[te,E]=t(N,U+ge);n(new Ht(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(e(te,E,31));for(let D of[50,62])n(new Ht(4,3.1,4,16),P("#c8423a",.3),!1).position.copy(e(te,E,D))}let[z,ie]=t(A(U)+16,U),J=n(new Gt(44,13,12),P("#d9d3c4",.25),!0);J.position.copy(e(z,ie,7.5)),J.rotation.y=-U*zt},truss:()=>{let U=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),z=(N,te,E)=>{let I=[];for(let D=0;D<=24;D++){let j=D/24*2-1;I.push(e(j*250,N-60*j*j,46+te*(1-j*j)))}return B(I,E,U),I},ie=[];for(let N=0;N<4;N++)ie.push([z(272+N*22,34+N*9,1.3),z(272+N*22,26+N*9,.8)]);let J=[];for(let[N,te]of ie)for(let E=1;E<24;E++){let I=N[E],D=te[E+(E%2?0:-1)],j=I.distanceTo(D),se=new wt(new Ht(.5,.5,j,5),U);se.position.copy(I).add(D).multiplyScalar(.5),se.quaternion.setFromUnitVectors(b,I.clone().sub(D).normalize()),i.add(se)}let ge=[];for(let N=0;N<3;N++)for(let te=0;te<24;te++)ge.push([ie[N][0][te],ie[N][0][te+1],ie[N+1][0][te+1],ie[N+1][0][te]]);n(r(ge),s("#3a4658",{side:ht,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let N of[-1,1])n(new Gt(16,58,60),s("#4b5566"),!1,!1).position.copy(e(N*252,240,28))},fan:()=>{let U=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),z=330,ie=170,J=[];for(let N=0;N<=30;N++){let te=Math.PI*N/30;J.push(e(Math.cos(te)*ie*1.25,z,34+Math.sin(te)*ie*.72))}B(J,3,U);let ge=[];for(let N=0;N<30;N++)ge.push([e(0,z+1,34),J[N],J[N+1],e(0,z+1,34)]);n(r(ge),new Vt({color:"#2b3f5c",side:ht,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let N=0;N<=30;N+=2.5){let te=J[Math.round(N)];B([e(0,z-1,34),e(0,z-1,34).lerp(te,.5),te],1.1,U)}for(let N of[.4,.7])B(J.map(te=>e(0,z-1,34).lerp(te,N)),.8,U)},dome:()=>{let U=new wt(new tn(330,36,14,0,6.284,0,1.5),new Vt({color:"#8e97a6",side:sn,fog:!1}));U.scale.y=.58,U.position.copy(e(0,100,0)),i.add(U);let z=new wt(new tn(327,36,14,0,6.284,0,1.5),new Vt({color:"#5c6675",wireframe:!0,fog:!1}));z.scale.y=.58,z.position.copy(U.position),i.add(z);let ie=new wt(new Ht(322,322,72,48,1,!0),new Vt({color:"#39424f",side:sn,fog:!1}));ie.position.copy(e(0,100,20)),i.add(ie);for(let[J,ge]of[[205,118],[150,138]]){let N=[];for(let te=0;te<=48;te++)N.push(e(Math.cos(te/24*Math.PI)*J,100+Math.sin(te/24*Math.PI)*J,ge));B(N,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let U=a(256,128,(J,ge,N)=>{J.clearRect(0,0,ge,N),J.fillStyle="#f4f6fa",J.fillRect(0,0,ge,26),J.beginPath(),J.moveTo(0,26),J.lineTo(0,120),J.quadraticCurveTo(ge*.06,60,ge*.25,52),J.quadraticCurveTo(ge*.45,46,ge*.5,70),J.quadraticCurveTo(ge*.55,46,ge*.75,52),J.quadraticCurveTo(ge*.94,60,ge,120),J.lineTo(ge,26),J.fill(),J.globalCompositeOperation="destination-out";for(let te=0;te<8;te++)J.fillRect(10+te*31,31,17,13);J.globalCompositeOperation="source-over"});U.wrapS=gn;let z=[],ie=[];for(let J=-45;J<45;J+=3){let ge=(te,E)=>e(...t(h(te)+49,te),E),N=(c.hiTop||34)+21;z.push([ge(J,N-12),ge(J+3,N-12),ge(J+3,N),ge(J,N)]),ie.push([ge(J,N/2),.6,N,.6])}n(r(z,J=>[J*.5,0,J*.5+.5,1]),new qt({map:U,transparent:!0,alphaTest:.4,side:ht,emissive:"#fff",emissiveMap:U,emissiveIntensity:.38}),!1,!1),p(new Gt(1,1,1),s("#d9dfe8"),ie)},zigzag:(U,z)=>{let ie=[],J=Math.round((z-U)/2.6),ge=[];for(let N=0;N<J;N++){let te=m(U,z,N/J),E=m(U,z,(N+1)/J),I=j=>40+(j%2?6:0),D=(j,se,oe)=>e(...t(h(j)+se,j),I(oe)+(se-22)*.1);ie.push([D(te,22,N),D(E,22,N+1),D(E,52,N+1),D(te,52,N)]),N%2===0&&ge.push([e(...t(h(te)+47,te),21),.7,42,.7])}n(r(ie),s("#e6e9ee",{side:ht,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),p(new Ht(1,1,1,6),s("#c9d0da"),ge)},span:fe,arch:U=>{let[z,ie]=t(640,U),J=[];for(let ge=0;ge<=40;ge++){let N=ge/40*2-1,te=150*(1-(Math.cosh(N*2.1)-1)/(Math.cosh(2.1)-1));J.push(e(z+N*78,ie,te))}n(new ls(new ki(J),90,4.2,3),new qt({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:U=>{let[z,ie]=t(620,U),J=P("#b9c0ca",.35),ge=(N,te,E,I,D=J)=>{n(new Ht(N,te,E,18),D,!1,!1).position.copy(e(z,ie,I))};ge(2.6,7,116,58),ge(11,7,7,117),ge(11,11,4,122,new Vt({color:"#ff6a5a",fog:!1})),ge(6,10,5,127),ge(1.8,2.6,24,141),ge(.4,1.2,28,166)},pins:U=>{let z=c.board[1],ie=(c.board[2]||47)+12,J=U*zt,ge=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let N=0;N<7;N++){let te=(N-3)*8.4,[E,I]=t(z,U),D=e(E+te*Math.cos(J),I-te*Math.sin(J),ie+8);n(new Ht(.3,.3,8,6),d,!1,!1).position.copy(D).setY(ie+4);let se=new Vi;for(let X=0;X<16;X++){let ne=X/16*6.283,O=X%2?1.5:3.7;se[X?"lineTo":"moveTo"](Math.cos(ne)*O,Math.sin(ne)*O)}let oe=n(new $r(se),new Vt({color:ge[N],side:ht,fog:!1}),!1,!1);oe.position.copy(D),oe.rotation.y=-J}}};Object.assign(Q,{flag:U=>{let[z,ie]=t(h(U)+74,U);n(new Ht(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(e(z,ie,34));let ge=a(190,100,(I,D,j)=>{for(let se=0;se<13;se++)I.fillStyle=se%2?"#f2f2f0":"#b0273a",I.fillRect(0,se*j/13,D,j/13+1);I.fillStyle="#1f2f63",I.fillRect(0,0,D*.4,j*7/13),I.fillStyle="#fff";for(let se=0;se<9;se++)for(let oe=se%2;oe<11;oe+=2)I.fillRect(4+oe*6.4,3.5+se*5.4,2.6,2.6)}),N=new vn(19,10,14,1),te=N.attributes.position;for(let I=0;I<te.count;I++)te.setZ(I,Math.sin((te.getX(I)+9.5)*.6)*.7);N.computeVertexNormals(),n(N,new qt({map:ge,side:ht,emissive:"#fff",emissiveMap:ge,emissiveIntensity:.28}),!1,!1).position.copy(e(z+9.8,ie,62))},pens:(U,z)=>{let ie=(c.seats[g((U+z)/2)]?.[0]||11)-.6,J=(D,j,se)=>e(...t(h(D)+1.2+(ie-1.2)*j,D),se),ge=(D,j,se)=>{let oe=[];for(let X=U;X<z-.01;X+=1.5){let ne=Math.min(z,X+1.5);oe.push([J(X,D,se),J(ne,D,se),J(ne,j,se),J(X,j,se)])}return oe};n(r(ge(0,1,.1)),s("#7d5236",{side:ht}),!1),n(r(ge(.3,.72,.18)),s("#356b26",{side:ht}),!1);let N=(U+z)/2,te=n(r([[J(N,0,0),J(N,1,0),J(N,1,5),J(N,0,2.6)]]),s("#1f5a40",{side:ht}),!1),E=[];for(let D of[-1,1])for(let j=0;j<6;j++)E.push([J(N+D*(3+j*.8),.86,.9),1.1,1.8,1]);p(new Ht(.42,.5,1,8),s("#e4e8ee"),E);let I=E.map(([D])=>[D.clone().setY(2.1),1,1,1]);p(new tn(.36,8,6),s("#c98f68"),I);for(let D of[-1,1]){let j=n(new tn(3,16,6,0,7,0,1.2),s("#96633f"),!1);j.scale.set(1,.12,.8),j.position.copy(J(N+D*5.4,.5,0))}},ladder:()=>{let U=l[0],z=l[1],ie=.085,[J,ge]=t(U.r,U.d),[N,te]=t(z.r,z.d),E=Math.hypot(N-J,te-ge),I=(N-J)/E,D=(te-ge)/E,j=D,se=-I,oe=j*-J+se*-ge>0?1:-1,X=(ce,le)=>e(J+I*(E*ie+ce)+j*oe*.35,ge+D*(E*ie+ce)+se*oe*.35,le),ne=U.h1,O=[];for(let ce of[-.7,.7])O.push([X(ce,ne*.66),.16,ne*.68,.16]);p(new Gt(1,1,1),s("#dfe8e2"),O);let V=Math.atan2(D,I),W=[];for(let ce=ne*.34;ce<ne;ce+=.95)W.push([X(0,ce),1.4,.11,.11,V]);p(new Gt(1,1,1),s("#dfe8e2"),W)},backwall:(U,z)=>{let ie=[],J=[],ge=[],N=E=>{let I=c.seats[g(E)];return[h(E)+I[1]+.4,I[3]]};for(let E=U;E<z-.01;E+=1.5){let I=Math.min(z,E+1.5),[D,j]=N(E),[se,oe]=N(I-.01),X=(ne,O,V)=>e(...t(O,ne),V);ie.push([X(E,D,0),X(I,se,0),X(I,se,oe+6),X(E,D,j+6)]),J.push([X(E,D-.5,j+6.05),X(I,se-.5,oe+6.05),X(I,se+.7,oe+6.05),X(E,D+.7,j+6.05)]),ge.push([X(E,D-.15,j+3),.35,6,.35,E*zt])}n(r(ie),s("#35705a",{side:ht,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(J),s("#5d9a80",{side:ht}),!1),p(new Gt(1,1,1),s("#2b5a48"),ge);let te=(E,I,D,j,se,oe=512)=>{let[X,ne]=N(E),O=a(oe,Math.round(oe*D/I),se),V=new mn,W=new wt(new Gt(I+.8,D+.8,1),s("#1b3a2e")),ce=new wt(new vn(I,D),new Vt({map:O,fog:!1}));ce.position.z=.56,V.add(W,ce),V.position.copy(e(...t(X+3,E),ne+6+j+D/2)),V.lookAt(e(0,0,30)),i.add(V);for(let le of[-I*.36,I*.36]){let[ve,ye]=t(X+3.6,E),Fe=E*zt;n(new Ht(.4,.5,ne+6+j,8),d,!1,!1).position.copy(e(ve+le*Math.cos(Fe),ye-le*Math.sin(Fe),(ne+6+j)/2))}};te(-4.6,22,11,3.5,(E,I,D)=>{E.fillStyle="#071224",E.fillRect(0,0,I,D),E.textBaseline="middle",E.fillStyle="#f5a623",E.font=`400 ${D*.2}px 'Bebas Neue',Impact,sans-serif`,E.textAlign="center",E.fillText("LINE SCORE",I/2,D*.15),E.fillStyle="#fff",["GUEST","HOME"].forEach((j,se)=>{let oe=D*(.46+se*.3);E.font=`400 ${D*.22}px 'Bebas Neue',Impact,sans-serif`,E.textAlign="left",E.fillText(j,I*.06,oe),E.textAlign="center",["3 7 0","4 8 1"][se].split(" ").forEach((X,ne)=>{E.fillStyle=ne?"#fff":"#f5a623",E.fillText(X,I*(.62+ne*.14),oe),E.fillStyle="#fff"})})}),te(20.5,17,7,1.2,(E,I,D)=>{E.fillStyle="#0d1f3c",E.fillRect(0,0,I,D),E.strokeStyle="#f5a623",E.lineWidth=9,E.strokeRect(9,9,I-18,D-18),E.textAlign="center",E.textBaseline="middle",E.font=`400 ${D*.58}px 'Bebas Neue',Impact,sans-serif`,E.fillStyle="#fff",E.fillText("CAGE NIGHT",I/2,D*.54)}),te(29.5,17,7,1.2,(E,I,D)=>{E.fillStyle="#f2efe2",E.fillRect(0,0,I,D),E.fillStyle="#b0273a",E.textAlign="center",E.textBaseline="middle",E.font=`400 ${D*.58}px 'Bebas Neue',Impact,sans-serif`,E.fillText("HIT IT HERE",I/2,D*.54)})},redseat:U=>{let z=c.seats[g(U)];if(!z)return;let ie=.62,J=n(new Gt(1.7,1.9,1.5),new Vt({color:"#e0202c"}),!1,!1);J.position.copy(e(...t(h(U)+m(z[0],z[1],ie),U),m(z[2],z[3],ie)+1.1)),J.rotation.y=-U*zt}});let Ee=U=>{let z=g(U);return Math.max(l[z].h1,l[z+1].h0)};for(let[U,...z]of c.props)Q[U]?.(...z);if(pe.length){let U=new Vt({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:Zn});U.onBeforeCompile=J=>{J.uniforms.clock=T,J.vertexShader=`uniform float clock;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let z=new Ht(.35,1,1,8,6,!0);z.translate(0,.5,0),p(z,U,pe.map(([J,ge])=>[J,1.1,ge,1.1]));let ie=pe.map(([J,ge])=>{let N=new is(new Oi({map:_,color:"#9fd4ff",transparent:!0,opacity:.32,blending:Zn,depthWrite:!1}));return N.scale.set(11,ge*.9,1),N.position.copy(J),N.position.y+=ge*.55,N});i.add(...ie)}}function E_({S:i,V:e,pol:t,add:n,std:s,paper:r,W:a,spec:o,fence:l,veil:c}){let h=[];if(o.props?.some(X=>X[0]==="dome"))return h;let u=df((o.seed||11)+77),f=o.city??.7,d=(o.props||[]).filter(X=>X[0]==="water"),_=(o.props||[]).filter(X=>X[0]==="brick"||X[0]==="flats"),T=(o.props||[]).filter(X=>X[0]==="span"),m=(o.props||[]).filter(X=>X[0]==="arch"||X[0]==="needle"),g=.32,x=Math.cos(g),A=Math.sin(g),v=132,R=88,b=24,p={clippingPlanes:[c]},w=[[a[0],-45],[a.at(-1),45]].map(([X,ne])=>t(X.r*1.12,ne)),B=(X,ne,[O,V])=>{let W=rn((X*O+ne*V)/(O*O+V*V),0,1);return Math.hypot(X-O*W,ne-V*W)},P=(X,ne,O=0)=>{let V=Math.hypot(X,ne),W=Math.atan2(X,ne)/zt,ce=Math.abs(W),le=o.boston&&W>-37&&W<-9;return V>1130||!le&&w.some(ve=>B(X,ne,ve)<150+O)||ce<=50&&V<l(rn(W,-45,45))+(le?34:80)+O||le&&[[-128,158],[-62,232]].some(([ve,ye])=>Math.hypot(X-ve,ne-ye)<19)||d.some(([,ve,ye])=>W>ve-1&&W<ye+1&&V<915)||_.some(([ve,ye,Fe])=>ve==="flats"?W>ye-4&&W<Fe+4&&V<l(rn(W,-45,45))+116:ce<=60&&Math.abs(W-ye)<22&&V<370)||m.some(ve=>{let[ye,Fe]=t(ve[0]==="arch"?640:620,ve[1]);return Math.hypot(X-ye,ne-Fe)<(ve[0]==="arch"?96:34)})?!1:!T.some(ve=>Math.abs(W-ve[1])<24&&Math.abs(V-420)<34)},K=new It,re=new yn,Z=new H(0,1,0),ae=new ot,fe=(X,ne)=>[X*x-ne*A,X*A+ne*x],pe=(X,ne,O,V)=>{if(!O.length)return;let W=new Gn(X,ne,O.length);O.forEach(([ce,le,ve,ye,Fe,Ge,$e,k],At)=>{W.setMatrixAt(At,K.compose(e(ce,le,ve),re.setFromAxisAngle(Z,$e),new H(ye,Fe,Ge))),V&&W.setColorAt(At,ae.set(k))}),i.add(W),O.close&&h.push(W)},Q=[],Ee=[],U=[],z=[],ie=[],J=9,ge=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],N=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let X=-J;X<=J;X++)for(let ne=-13;ne<=13;ne++){let O=u()<.05+.1*(1-f),V=4,W=2,ce=(v-b)/V,le=(R-b)/W;for(let ve=0;ve<V;ve++)for(let ye=0;ye<W;ye++){let[Fe,Ge]=fe(X*v+(ve+.5)*ce-(v-b)/2,ne*R+(ye+.5)*le-(R-b)/2),$e=Math.hypot(Fe,Ge);if(!P(Fe,Ge)){u();continue}if(O||u()<.1*(1.4-f)){for(let Dt=0;Dt<3;Dt++){let st=5+u()*4;z.push([Fe+(u()-.5)*ce,Ge+(u()-.5)*le,st*.95+2,st,st*1.05,st,u()*6,["#24482b","#2c5530","#1d3d28"][Dt]])}continue}let k=rn(($e-420)/560,0,1),At=u()<.1+k*(.25+.6*f),gt=At?30+u()**1.8*(26+74*k*(.35+f)):15+u()*13,Ft=ce-1.5-u()*3,Oe=le-3-u()*5;(At?Ee:Q).push([Fe,Ge,gt/2-.5,Ft,gt,Oe,g,(At?N:ge)[Math.floor(u()*(At?5:7))]]),!At&&u()<.62&&U.push([Fe,Ge,gt-.5,Ft+1.4,5+u()*4,Oe+1.4,g,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(u()*4)]])}for(let[ve,ye]of[[-v/2,-R/2],[0,-R/2],[-v/2,0],[v/4,-R/2],[-v/4,-R/2]]){let[Fe,Ge]=fe(X*v+ve,ne*R+ye);if(P(Fe,Ge,6)&&(ie.push(e(Fe,Ge,11)),u()<.75)){let $e=4.2+u()*3,[k,At]=fe(X*v+ve+9,ne*R+ye+9);z.push([k,At,$e+2.5,$e,$e*1.1,$e,0,"#28502e"])}}}let te=(X,ne,O)=>r(256,256,(V,W)=>{V.fillStyle="#000",V.fillRect(0,0,W,W);for(let ce=0;ce<ne;ce++)for(let le=0;le<X;le++)u()<O&&(V.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(u()**1.5*4)],V.globalAlpha=.35+u()*.65,V.fillRect((le+.28)*W/X,(ce+.26)*W/ne,W/X*.44,W/ne*.5));V.globalAlpha=1}),E=(X,ne,O,V)=>new qt({roughness:.9,emissive:"#fff",emissiveMap:te(X,ne,O),emissiveIntensity:V,...p}),I=new qt({color:"#8b8794",roughness:1,...p}),D=new Gt(1,1,1),j=X=>[X,X,I,I,X,X],se=([X,ne])=>{let O=Math.atan2(X,ne)/zt;return!!o.boston&&O>-40&&O<-6&&Math.hypot(X,ne)<l(O)+96},oe=(X,ne,O)=>{pe(X,ne,O.filter(W=>!se(W)),!0);let V=O.filter(se);V.close=!0,pe(X,ne,V,!0)};oe(D,j(E(4,3,.5,.8)),Q),oe(D,j(E(7,11,.34,.6)),Ee);{let X=new Xt,ne=[-.5,0,.5],O=[.5,0,.5],V=[.5,0,-.5],W=[-.5,0,-.5],ce=[-.5,1,0],le=[.5,1,0];X.setAttribute("position",new dt([ne,O,le,ne,le,ce,V,W,ce,V,ce,le,O,V,le,W,ne,ce].flat(),3)),X.computeVertexNormals(),oe(X,new qt({roughness:.95,...p}),U)}oe(new nr(1,1),new qt({roughness:1,emissive:"#16301c",emissiveIntensity:.5,...p}),z),ie.length&&i.add(new ss(new Xt().setFromPoints(ie),new zi({color:"#ffc67a",size:7,map:R_(r),transparent:!0,depthWrite:!1,blending:Zn,...p})));{let X=r(528,352,(W,ce,le)=>{let ve=ce/v;W.fillStyle="#262a36",W.fillRect(0,0,ce,le),W.fillStyle="#39403c",W.fillRect(b/2*ve,b/2*ve,ce-b*ve,le-b*ve),W.strokeStyle="#5a5d68",W.lineWidth=6,W.strokeRect(b/2*ve,b/2*ve,ce-b*ve,le-b*ve),W.fillStyle="rgba(240,205,130,.5)";for(let ye=0;ye<12;ye++)W.fillRect(ye*ce/12,-1,ce/26,3),W.fillRect(-1,ye*le/12,3,le/26);for(let[ye,Fe]of[[0,0],[ce/2,0],[ce/4,0],[ce*.75,0],[0,le/2]])for(let[Ge,$e]of[[0,0],[ce,0],[0,le],[ce,le]]){let k=W.createRadialGradient(ye+Ge,Fe+$e,0,ye+Ge,Fe+$e,70);k.addColorStop(0,"rgba(255,196,120,.55)"),k.addColorStop(1,"rgba(255,196,120,0)"),W.fillStyle=k,W.fillRect(0,0,ce,le)}});X.wrapS=X.wrapT=gn;let ne=new vn(2640,2640),O=ne.attributes.uv;for(let W=0;W<O.count;W++)O.setXY(W,O.getX(W)*2640/v+.5,O.getY(W)*2640/R+.5);ne.rotateX(-Math.PI/2);let V=n(ne,new qt({map:X,emissive:"#fff",emissiveMap:X,emissiveIntensity:.35,roughness:1}),!1,!1);V.rotation.y=g,V.position.y=-.4}{let X=r(4096,256,(O,V,W)=>{O.clearRect(0,0,V,W);for(let[ce,le,ve]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let ye=0;ye<V;){let Fe=ve*(.4+u()),Ge=W*le*(.22+u()**2.2*.7*(.35+.65*f)+.08);O.fillStyle=ce,O.fillRect(ye,W-Ge,Fe+1,Ge),O.fillStyle="#ffd9a0";for(let $e=0;$e<Fe*Ge/260;$e++)O.globalAlpha=.25+u()*.6,O.fillRect(ye+2+u()*(Fe-4),W-Ge+4+u()*(Ge-6),2,2);O.globalAlpha=1,ye+=Fe}}),ne=new wt(new Ht(1190,1190,150,96,1,!0),new Vt({map:X,side:sn,transparent:!0,alphaTest:.5,fog:!1}));X.wrapS=gn,X.repeat.x=2,ne.position.y=70,i.add(ne)}return h}var R_=i=>i(64,64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)});function C_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:a,rnd:o,spec:l,bounce:c,people:h}){let u=new It,f=new yn,d=new H(0,1,0),_=[],T=[],m=200,g=new Gt(1,1,1),x=(E,I,D,j=0)=>{let[se,oe]=t(I,45*E);return e(se+E*D*Math.SQRT1_2,oe-D*Math.SQRT1_2,j)},A=(E,I,D)=>{if(!D.length)return;let j=new Gn(E,I,D.length);return D.forEach(([se,oe,X,ne,O=0],V)=>j.setMatrixAt(V,u.compose(se,f.setFromAxisAngle(d,O),new H(oe,X,ne)))),i.add(j),j},v=(E,I,D,j,se,oe,X=!0)=>{let ne=n(g,oe,X);return ne.scale.set(I,D,j),ne.position.copy(E),ne.rotation.y=se,ne},R=(E,I,D)=>ms(rn((E-I)/(D-I),0,1)),b=(E,I,D)=>(E*I-D)*Math.SQRT1_2,p=(E,I,D)=>(E*I+D)*Math.SQRT1_2,w=(E,I)=>10*R(b(1,E,I),30,66)*R(p(1,E,I),-70,-20)*(1-R(p(1,E,I),135,190)),B=(E,I)=>{let D=Math.atan2(E,I)/zt,j=Math.hypot(E,I);return D>11&&D<60&&j>206&&j<345-Math.max(0,24-D)*6};{let D=new vn(1300,1300,150,150);D.rotateX(-Math.PI/2),D.translate(0,0,-60);let j=D.attributes.position,se=[],oe=new ot,X=new ot("#6d5238"),ne=new ot("#7d6242"),O=new ot("#5d6f37"),V=new ot("#8f8b84");for(let le=0;le<j.count;le++){let ve=j.getX(le),ye=-j.getZ(le),Fe=Math.hypot(ve,ye),Ge=Math.abs(Math.atan2(ve,ye)/zt),$e=w(ve,ye),k=Fe<215&&Ge<58||b(1,ve,ye)<32&&b(-1,ve,ye)<32&&ye>-44;j.setY(le,k?-.8:$e-.25),oe.copy(X).lerp(ne,o()),$e>1.5&&oe.lerp(O,.25+.4*o()),B(ve,ye)&&oe.copy(V).multiplyScalar(.92+o()*.14),se.push(oe.r,oe.g,oe.b)}D.setAttribute("color",new dt(se,3)),D.computeVertexNormals();let W=a(512,512,(le,ve)=>{le.fillStyle="#fff",le.fillRect(0,0,ve,ve);for(let ye=0;ye<9e3;ye++)le.fillStyle=["#b9a489","#8d7a66","#fff3dc","#d9b98a","#a98a6a"][Math.floor(o()*5)],le.globalAlpha=.25+o()*.45,le.fillRect(o()*ve,o()*ve,1+o()*5,1+o()*3)});W.wrapS=W.wrapT=gn,W.repeat.set(26,26);let ce=n(D,new qt({vertexColors:!0,map:W,roughness:1}),!1);ce.receiveShadow=!1}let P=a(256,256,(E,I)=>{E.clearRect(0,0,I,I),E.strokeStyle="rgba(196,203,206,.85)",E.lineWidth=5;for(let D=-8;D<=8;D++)E.beginPath(),E.moveTo(D*32,0),E.lineTo(D*32+I,I),E.stroke(),E.beginPath(),E.moveTo(D*32+I,0),E.lineTo(D*32,I),E.stroke()});P.wrapS=P.wrapT=gn;let K=new qt({map:P,transparent:!0,side:ht,depthWrite:!1,roughness:.6,metalness:.2}),re=s("#aeb6ba",{metalness:.5,roughness:.45}),Z=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),ae=(E,I,D,j=.3)=>{let se=[],oe=[],X=[],ne=[];E.slice(0,-1).forEach((O,V)=>{let W=E[V+1],ce=O.distanceTo(W),le=Math.max(1,Math.round(ce/9)),ve=-Math.atan2(W.z-O.z,W.x-O.x);se.push([O,W,W.clone().setY(W.y+I),O.clone().setY(O.y+I)]),oe.push(ce);for(let Ge=0;Ge<=le;Ge++)X.push([O.clone().lerp(W,Ge/le).add(new H(0,I/2,0)),.17,I,.17]);let ye=O.clone().lerp(W,.5);ye.y+=I;let Fe=new wt(g,D);Fe.scale.set(ce+.1,j,j),Fe.position.copy(ye),Fe.rotation.set(0,ve,Math.atan2(W.y-O.y,Math.hypot(W.x-O.x,W.z-O.z)),"YXZ"),i.add(Fe),ne.push(Fe)}),n(r(se,O=>[0,0,oe[O]/3,I/3]),K,!1,!1),A(new Ht(1,1,1,6),re,X)};{let E=[];for(let I=-45;I<=45;I+=3)E.push(e(...t(m+.3,I)));ae(E,4,Z,.42)}{let E=[],I=(D,j)=>e(...t(m-.1,D),j);for(let D=-9;D<4;D++)E.push([I(D,.1),I(D+1,.1),I(D+1,3.7),I(D,3.7)]);n(r(E),s("#17402c",{side:ht,roughness:.9}),!0)}let fe=E=>Rn(18,6,rn(E/m,0,1)),pe=53,Q=91;for(let E of[-1,1])ae([x(E,Q,fe(Q)),x(E,140,fe(140)),x(E,m,fe(m)),e(...t(m+.3,45*E))],4,E<0?re:Z,.28),ae([x(E,6,24),x(E,pe,fe(pe)+1)],5,re,.2);{let E=[x(-1,6,24),e(-15,-24),e(15,-24),x(1,6,24)];ae(E,13,re,.22),n(r([[e(-15,-23.8,.1),e(15,-23.8,.1),e(15,-23.8,4),e(-15,-23.8,4)]]),s("#15181c",{side:ht,roughness:1}),!0),_.push(v(e(3,-35,5),9,10,8,0,s("#1f8a45")),v(e(3,-35,10.2),10,.5,9,0,s("#14572c")));let I=[];for(let D=-52;D<52;D+=2.3)I.push([e(D+o(),-43-o()*1.4+Math.abs(D)*.12,.8),2+o()*1.4,1.5+o()*.9,1.6+o(),o()*.5]);A(new js(.62,0),s("#7b7a74",{flatShading:!0}),I)}{let E=a(512,128,(oe,X,ne)=>{oe.fillStyle="#cfa468",oe.fillRect(0,0,X,ne);for(let O=0;O<170;O++){oe.strokeStyle=`rgba(${o()<.5?"120,74,30":"240,205,150"},${.08+o()*.16})`,oe.lineWidth=1+o()*2;let V=o()*ne;oe.beginPath(),oe.moveTo(0,V),oe.bezierCurveTo(X*.3,V+o()*14-7,X*.6,V+o()*14-7,X,V),oe.stroke()}oe.fillStyle="rgba(70,40,15,.45)";for(let O=0;O<16;O++)oe.fillRect(O*32,0,1.6,ne)}),I=new qt({map:E,roughness:.85,side:ht}),D=s("#b88d52"),j=s("#f1f1ec",{roughness:.6}),se=s("#4a4d50",{side:ht});for(let oe of[-1,1]){let X=fe(71)-1,ne=X+9,O=oe*Math.PI/4*-1+Math.PI/2,V=(le,ve,ye)=>x(oe,le,ve,ye),W=(le,ve,ye,Fe,Ge,$e)=>[V(le,ye,Ge),V(ve,Fe,Ge),V(ve,Fe,$e),V(le,ye,$e)];n(r([W(pe,Q,ne,ne,0,8),[V(pe,X,0),V(pe,ne,0),V(pe,ne,8),V(pe,X,9)],[V(Q,X,0),V(Q,ne,0),V(Q,ne,8),V(Q,X,9)],W(oe>0?Q-6:pe,oe>0?Q:pe+6,X,X,0,9)]),I,!0),n(r([[V(pe-1,X-1.8,9.6),V(Q+1,X-1.8,9.6),V(Q+1,ne+1,8.1),V(pe-1,ne+1,8.1)]]),se,!0),n(r([W(pe-1,Q+1,X-1.8,X-1.8,8.9,9.7),[V(pe-1,X-1.8,8.9),V(pe-1,ne+1,7.4),V(pe-1,ne+1,8.2),V(pe-1,X-1.8,9.7)],[V(Q+1,X-1.8,8.9),V(Q+1,ne+1,7.4),V(Q+1,ne+1,8.2),V(Q+1,X-1.8,9.7)]]),s("#f1f1ec",{side:ht,roughness:.6}),!1);let ce=(pe+Q)/2;v(V(ce,X,8.6),Q-pe,.8,.5,-oe*Math.PI/4+(oe>0,Math.PI/2),D),v(V(ce,ne-1.6,1.6),Q-pe-1,.25,1.6,Math.PI/2-oe*Math.PI/4,D),A(g,D,[0,1,2,3,4].map(le=>[V(Rn(pe+(oe>0?.4:6),Q-(oe>0?6:.4),le/4),X,4.3),.45,8.6,.45,Math.PI/4])),n(r([W(pe,Q,X,X,0,3.6)],()=>[0,0,13,1.2]),K,!1,!1)}}{let E=new mn,I=40.2,[D,j]=t(m+9.6,I),se=s("#1c4a34",{roughness:.8}),oe=s("#eef0ea",{roughness:.6}),X=a(256,128,(ce,le,ve)=>{ce.fillStyle="#6f7376",ce.fillRect(0,0,le,ve);for(let ye=0;ye<12;ye++)for(let Fe=-1;Fe<18;Fe++)ce.fillStyle=`rgba(${o()<.5?"20,22,24":"210,214,216"},${o()*.28})`,ce.fillRect(Fe*16+ye%2*8,ye*ve/12,15,ve/12-1)}),ne=new qt({map:X,roughness:.95,side:ht});E.position.copy(e(D,j)),E.rotation.y=-I*zt,i.add(E);let O=(ce,le,ve,ye,Fe,Ge,$e)=>{let k=new wt(g,$e);return k.scale.set(ce,le,ve),k.position.set(ye,Fe,Ge),k.castShadow=k.receiveShadow=!0,E.add(k),k};O(22,9,11,0,4.5,-1,se);for(let ce of[-10.8,10.8])O(.9,9,.9,ce,4.5,7.2,oe),O(.7,9,.7,ce,4.5,4.5,oe);O(10.5,4.6,.3,0,5.6,4.6,oe),O(9.7,3.8,.3,0,5.6,4.75,new Vt({color:"#3a2a17"})),O(9.7,1.3,.3,0,6.8,4.8,new Vt({color:"#ffd98c"})),O(11.4,.35,2.2,0,3.4,5.4,oe),O(2.2,2.6,.3,-7.8,5.3,4.6,oe),O(1.6,2,.3,-7.8,5.3,4.75,s("#20272c"));for(let ce=0;ce<4;ce++)O(2.4,.55,.2,7.7,6.9-ce*.85,4.6,oe);let V=(ce,le,ve)=>new H(ce,le,ve),W=new wt(r([[V(-12.2,9.1,8.6),V(12.2,9.1,8.6),V(12.2,12.6,-1),V(-12.2,12.6,-1)],[V(-12.2,12.6,-1),V(12.2,12.6,-1),V(12.2,9.1,-8),V(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),ne);W.castShadow=!0,E.add(W),O(24.6,.8,.4,0,8.9,8.6,oe);for(let ce of[-11.05,11.05]){let le=new wt(r([[V(ce,9,7.6),V(ce,9,-7),V(ce,12.4,-1),V(ce,12.4,-.9)]]),s("#1c4a34",{side:ht}));E.add(le)}}{let[E,I]=t(m+4,-3.7);n(new Ht(.16,.3,34,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(e(E,I,17)),n(new tn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(e(E,I,34.2));let se=a(190,100,(ne,O,V)=>{for(let W=0;W<13;W++)ne.fillStyle=W%2?"#f2f2f0":"#b0273a",ne.fillRect(0,W*V/13,O,V/13+1);ne.fillStyle="#1f2f63",ne.fillRect(0,0,O*.4,V*7/13),ne.fillStyle="#fff";for(let W=0;W<9;W++)for(let ce=W%2;ce<11;ce+=2)ne.fillRect(4+ce*6.4,3.5+W*5.4,2.6,2.6)}),oe=new vn(9.5,5.4,12,1),X=oe.attributes.position;for(let ne=0;ne<X.count;ne++)X.setZ(ne,Math.sin((X.getX(ne)+4.7)*1.1)*.4);oe.computeVertexNormals(),n(oe,new qt({map:se,side:ht,emissive:"#fff",emissiveMap:se,emissiveIntensity:.2}),!1,!1).position.copy(e(E+4.95,I,30.6))}{let E=x(1,34,74,10),I=Math.PI/4,D=s("#1d2c55",{roughness:.7}),j=s("#f1f1ec");v(E.clone().setY(15),11,10,34,I,D),v(E.clone().setY(20.4),13,.8,36,I,j);let se=[],oe=x(1,34,68.3,17.6);for(let X of[-11,0,11])se.push([x(1,34+X,68.2,17.8),.4,1.9,5,I]);A(g,j,se),A(g,s("#161b22"),se.map(([X,,,,ne])=>[X.clone().add(x(-1,0,0)).add(new H(-.12,0,-.12)),.4,1.2,4.2,ne])),ae([x(1,66,66,10),x(1,100,68,10),x(1,134,72,9.6)],5,Z,.35)}{let E=["#8f1f24","#22384f","#d8dbde","#3c4043","#7f8a92","#1f4a3a","#e6e2d6","#51565c"],I=[],D=[],j=[];for(let[X,ne,O,V]of[[14,33,219,.3],[24,52,268,.35],[28,50,318,.45]])for(let W=X;W<ne;W+=620/O){if(o()<V)continue;let ce=-W*zt,[le,ve]=t(O+o()*2,W),ye=o()<.5,Fe=E[Math.floor(o()*E.length)];I.push([e(le,ve,2.2),6.2,2.5,15,ce,Fe]),D.push([e(...t(O+1.5,W),ye?4.5:4.1),5.4,ye?2.5:1.8,ye?9.5:7.4,ce,Fe]);for(let[Ge,$e]of[[-2.8,-4.6],[2.8,-4.6],[-2.8,4.6],[2.8,4.6]])j.push([e(le+Ge*Math.cos(ce)+$e*Math.sin(-ce),ve+Ge*Math.sin(ce)*1+$e*Math.cos(ce),1.1),.9,2.2,2.2,ce])}let se=new ot,oe=(X,ne,O)=>X&&ne.forEach((V,W)=>X.setColorAt(W,se.set(V[5]).multiplyScalar(O)));oe(A(g,s("#fff",{roughness:.35,metalness:.3}),I),I,1),oe(A(g,s("#fff",{roughness:.2,metalness:.3}),D),D,.42),A(g,s("#14161a"),j)}let Ee=E=>a(256,512,(I,D,j)=>{if(I.clearRect(0,0,D,j),E==="pine"){I.fillStyle="#4b3a2c",I.fillRect(D/2-4,j*.1,8,j*.9);for(let ne=j*.04,O=0;ne<j*.86;ne+=j*.033,O++){let V=(8+ne/j*118)*(.72+o()*.42);for(let W of[-1,1])for(let ce=0;ce<26;ce++){let le=o(),ve=D/2+W*le*V,ye=ne+le*12+(o()-.5)*17;I.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(o()*5)],I.globalAlpha=.9,I.beginPath(),I.ellipse(ve,ye,5+o()*9,2+o()*3,W*.35,0,7),I.fill()}}I.globalAlpha=1;return}let se=E==="birch",oe=se?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(o()*3)],X=(ne,O,V,W,ce,le)=>{let ve=ne+Math.sin(V)*W,ye=O-Math.cos(V)*W;if(I.strokeStyle=oe[le>3?0:1],I.lineWidth=Math.max(1.1,ce),I.lineCap="round",I.beginPath(),I.moveTo(ne,O),I.quadraticCurveTo((ne+ve)/2+(o()-.5)*W*.16,(O+ye)/2,ve,ye),I.stroke(),!le){if(E==="oak")for(let Ge=0;Ge<2;Ge++)o()<.5&&(I.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(o()*3)],I.fillRect(ve+o()*6-3,ye+o()*6-3,4,3));return}let Fe=le>4?2:2+(o()<.55?1:0);for(let Ge=0;Ge<Fe;Ge++)X(ve,ye,V*.82+(Ge-(Fe-1)/2)*(.52+o()*.28)+(o()-.5)*.16,W*(.68+o()*.16),ce*.64,le-1);le>2&&X(Rn(ne,ve,.6),Rn(O,ye,.6),V+(o()<.5?-1:1)*(.6+o()*.35),W*.6,ce*.45,le-2)};X(D/2,j,(o()-.5)*.1,j*(se?.3:.27),se?9:15,6)}),U=(()=>{let E=new vn(1,1),I=E.clone().rotateY(Math.PI/2),D=wl([E,I]);return D.translate(0,.5,0),D})(),z=["oak","bare","bare","bare","birch","pine","pine"].map(E=>({k:E,l:[],m:new Vt({map:Ee(E),alphaTest:.32,side:ht,color:E==="pine"?"#c9d2c2":"#d6d8d8"})})),ie=(E,I)=>{let D=Math.hypot(E,I),j=Math.atan2(E,I)/zt;if(B(E,I)||j>8&&j<62&&D>190&&D<352||Math.abs(j)<=47&&D<m+7||I>-138&&Math.abs(E)<(I+146)*.8+6&&D<m)return!1;for(let X of[-1,1]){let ne=b(X,E,I),O=p(X,E,I);if(O>-30&&O<m+12&&ne>-6&&ne<(O>46&&O<98?38:27))return!1}if(Math.hypot(E,I)<58)return!1;let se=b(1,E,I),oe=p(1,E,I);return!(se>58&&se<92&&oe>10&&oe<58)},J=0,ge=(E,I,D)=>{if(!ie(E,I)||Math.hypot(E-1,I-204)<17||Math.hypot(E+13,I-204)<17)return;let j=o()<D.pine,se=j?5+(o()<.5?0:1):o()<.07?4:Math.floor(o()*4),oe=(j?46:40)*(.72+o()*.5),X=w(E,I);z[se].l.push([e(E,I,X-.5),oe*(j?.46:.62),oe,oe*(j?.46:.62),o()*6]),J++};for(let E=m+7;E<400;E+=9+(E-m)*.05)for(let I=-62;I<62;I+=9.5/E/zt*(1+(E-m)/260))ge(...t(E+o()*7,I+o()*2),{pine:I<-30||I>40?.3:.13});for(let E=0;E<620;E++){let I=60+o()*240,D=70+o()**.7*290;ge(...t(D,I),{pine:.28})}for(let E of z){let I=A(U,E.m,E.l);I&&(I.renderOrder=1,I.frustumCulled=!1,T.push({m:I,at:E.l.map(D=>D[0]),was:E.l.map((D,j)=>{let se=new It;return I.getMatrixAt(j,se),se})}))}{let E=a(512,128,(se,oe,X)=>{se.clearRect(0,0,oe,X);for(let ne=0;ne<900;ne++){let O=o()*oe,V=X*(.25+o()*.6);se.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(o()*5)],se.lineWidth=1+o()*1.6,se.beginPath(),se.moveTo(O,X),se.quadraticCurveTo(O+o()*14-7,X-V*.6,O+o()*34-17,X-V),se.stroke()}}),I=[];E.wrapS=gn;for(let se=-58;se<11;se+=3)for(let oe of[5,13])I.push([e(...t(m+oe,se),0),e(...t(m+oe+1.5,se+3),0),e(...t(m+oe+1.5,se+3),6+oe*.25),e(...t(m+oe,se),6+oe*.25)]);n(r(I,se=>[se*.31,0,se*.31+.31,1]),new Vt({map:E,alphaTest:.35,side:ht,color:"#ded3c0"}),!1,!1);let D=a(4096,256,(se,oe,X)=>{se.clearRect(0,0,oe,X);for(let[ne,O,V]of[[95,.92,.5],[150,.74,.22]]){for(let W=0;W<ne;W++){let ce=z[o()<.2?5:Math.floor(o()*5)].m.map.image,le=X*O*(.72+o()*.28),ve=o()*oe;se.drawImage(ce,ve-le*.36,X-le,le*.72,le)}se.globalCompositeOperation="source-atop",se.fillStyle=`rgba(176,166,158,${V})`,se.fillRect(0,0,oe,X),se.globalCompositeOperation="source-over"}});D.wrapS=gn;let j=new wt(new Ht(455,455,74,72,1,!0),new Vt({map:D,side:sn,transparent:!0,alphaTest:.3}));D.repeat.x=2,j.position.y=34,i.add(j)}let N=(E,I,D)=>{for(let j=0;j<I;j++){let se=E.clone();se.x+=(o()-.5)*D,se.z+=(o()-.5)*D*.5,h.push(se)}};for(let E of[-1,1])for(let I=101;I<180;I+=5+o()*9)h.push(x(E,I,fe(I)+3+o()*3,0));for(let E=92;E<128;E+=4+o()*6)h.push(x(1,E,38+o()*12,3.5));{let[E,I]=t(m+4,36),D=e(E,I);N(D,5,7)}N(e(...t(m+6,33)),6,10),N(e(-26,-30),5,9);let te=new It().makeScale(0,0,0);return E=>{_.forEach(D=>{D.visible=!!E});let I=E&&E.A.clone().sub(E.E).setY(0).normalize();for(let D of T)D.at.forEach((j,se)=>D.m.setMatrixAt(se,I&&j.clone().sub(E.E).dot(I)<135?te:D.was[se])),D.m.instanceMatrix.needsUpdate=!0}}function I_(i,e){let t=new Sl({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=pn,t.toneMapping=na,t.toneMappingExposure=1.12,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1;let n=new Ir,s=new Tn(40,1.78,.5,2600),r=df(e.seed||11),a=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:e.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},e.colors),o=!!e.own,l=o?50:e.base*.67;n.fog=o?new qs("#c9b9a8",260,1300):new qs("#6a5577",300,1500);let c=e.wall,h=y=>{let F=rn(y,-45,45),C=0;for(;C<c.length-2&&F>c[C+1].d;)C++;let $=c[C],q=c[C+1],[ee,_e]=Rt($.r,$.d),[me,Re]=Rt(q.r,q.d),[Be,vt]=Rt(1,F);return(ee*(Re-_e)-_e*(me-ee))/(Be*(Re-_e)-vt*(me-ee))},u=(y,F,C,$=!0)=>{let q=new wt(y,F);return q.castShadow=!!C,q.receiveShadow=$,n.add(q),q},f=(y,F={})=>new qt({color:y,roughness:.85,...F}),d=(y,F)=>{let C=[],$=[];y.forEach((ee,_e)=>{let me=F?F(_e):[0,0,1,1],Re=[[me[0],me[1]],[me[2],me[1]],[me[2],me[3]],[me[0],me[3]]];for(let Be of[0,1,2,0,2,3])C.push(ee[Be].x,ee[Be].y,ee[Be].z),$.push(...Re[Be])});let q=new Xt;return q.setAttribute("position",new dt(C,3)),q.setAttribute("uv",new dt($,2)),q.computeVertexNormals(),q},_={value:1};if(n.add(new wt(new tn(1900,32,20),new kn({uniforms:{dusk:_},side:sn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(o?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!o){let y=[];for(let C=0;C<420;C++){let $=r()*6.283,q=.32+r()*1.1;y.push(Math.cos($)*Math.cos(q)*1700,Math.sin(q)*1700,Math.sin($)*Math.cos(q)*1700)}let F=new Xt;F.setAttribute("position",new dt(y,3)),n.add(new ss(F,new zi({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!o){let y=Math.round(130*(e.city??1)),F=Math.round(y*1.6),C=On(256,512,(ee,_e,me)=>{ee.fillStyle="#000",ee.fillRect(0,0,_e,me);for(let Re=6;Re<me;Re+=9)for(let Be=4;Be<_e;Be+=11)r()<.27&&(ee.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],ee.globalAlpha=.15+r()**2*.85,ee.fillRect(Be,Re,5,4))}),$=new Gn(new Gt(1,1,1),new qt({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:C,emissiveIntensity:.7}),Math.max(1,F)),q=new It;for(let ee=0;ee<F;ee++){let _e=ee<y?-85+r()*170:95+r()*170,me=620+r()*420,Re=22+r()**2.4*(e.city==null?105:40+100*e.city),[Be,vt]=Rt(me,_e);q.compose(at(Be,vt,Re/2-4),new yn().setFromAxisAngle(new H(0,1,0),r()*.5),new H(28+r()*42,Re,28+r()*42)),$.setMatrixAt(ee,q)}F&&n.add($)}n.add(o?new ir("#bcd2ff","#6b5a3c",1.05):new ir("#8fa8ee","#2b3a22",.62));let T=new cs(o?"#ffe2b4":"#fff4dc",o?3:2.7);T.position.copy(o?at(-190,-40,190):at(70,-70,260)),T.target.position.copy(at(0,105)),T.castShadow=!0,T.shadow.mapSize.set(2048,2048),T.shadow.bias=-4e-4,T.shadow.normalBias=.35,Object.assign(T.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(T,T.target);let m=new cs("#dfeaff",.9);m.position.copy(at(-150,40,120)),n.add(m);let g=new cs("#cfe0ff",.8);g.position.copy(at(30,330,120)),n.add(g);let x=(y,F)=>{let[C,$]=Rt((y<0?c[0]:c.at(-1)).r*F,45*y),q=1-Math.min(1,F*F);return{x:C,y:$,nx:y*Math.SQRT1_2,ny:-Math.SQRT1_2,u:q,o:9+17*q,b:y>0?135:225}},A=[];{let y=(F,C)=>({...x(F,1.02),nx:Math.sin(C*zt),ny:Math.cos(C*zt),b:C,corner:!0});for(let F of[54,70,86,102,118])A.push(y(1,F));for(let F=1.02;F>.03;F-=.11)A.push(x(1,F));for(let F=135;F<=225;F+=7.5)A.push({x:0,y:0,nx:Math.sin(F*zt),ny:Math.cos(F*zt),u:1,o:26,b:F});for(let F=.03;F<1.03;F+=.11)A.push(x(-1,F));for(let F of[242,258,274,290,306])A.push(y(-1,F))}let v=-150,R=-50,b=300,p=e.base,w=On(2048,2048,(y,F)=>{let C=F/b,$=(Ae,Ne)=>[(Ae-v)*C,F-(Ne-R)*C],q=(Ae,Ne)=>{y.beginPath(),Ae.forEach((Qe,Et)=>y[Et?"lineTo":"moveTo"](...$(...Qe))),y.closePath(),Ne&&(y.fillStyle=Ne,y.fill())},ee=(Ae,Ne,Qe,Et)=>{y.beginPath(),y.arc(...$(Ae,Ne),Qe*C,0,7),y.fillStyle=Et,y.fill()},_e=o?"#a97f58":"#8f5d3a",me=Ae=>{let Ne=[];for(let Qe=-45;Qe<=45;Qe+=.5)Ne.push(Rt(h(Qe)-Ae,Qe));return Ne};if(y.fillStyle=o?"#6f573b":"#23401f",y.fillRect(0,0,F,F),o){q([Rt(203,11),...Array.from({length:13},(Ae,Ne)=>Rt(203,11+Ne*4)),Rt(330,59),Rt(330,11)],"#8f8b84");for(let Ae=0;Ae<14e3;Ae++)y.fillStyle=["#8a6a45","#5c462f","#a07c4e","#7c7a45"][Ae&3],y.globalAlpha=.5,y.fillRect(r()*F,r()*F,2+r()*3,2+r()*3);y.globalAlpha=1;for(let Ae of[-1,1])q([[0,0],Rt(204,45*Ae),Rt(204,49*Ae),Rt(110,62*Ae),[Ae*62,-16],[Ae*24,-26]],"#527a30")}let Re=Ae=>A.filter(Ne=>!Ne.corner).map(Ne=>{let Qe=Math.max(0,Ne.o-Ae);return[Ne.x+Ne.nx*Qe,Ne.y+Ne.ny*Qe]});o?(q([[0,-22],Rt(103,61),Rt(112,45),[0,20],Rt(112,-45),Rt(103,-61)],_e),y.strokeStyle=_e,y.lineJoin="round",y.lineWidth=14*C,y.stroke(),q([[0,0],...me(0)],"#4a7a2a")):(q([...me(-1),...Re(-3)],_e),q([[0,0],...Re(7).filter((Ae,Ne,Qe)=>Ne&&Ne<Qe.length-1)],"#356b26"),q([[0,0],...me(8)],"#356b26")),y.save(),q([[0,0],...me(o?0:8)]),y.clip(),o&&(y.globalAlpha=.28),y.translate(...$(0,0)),y.rotate(-Math.PI/4);for(let Ae=-40;Ae<40;Ae++)for(let Ne of[0,1]){y.fillStyle=Ae&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let Qe=9.5*C;Ne?y.fillRect(Ae*Qe,-400*C,Qe,800*C):y.fillRect(-400*C,Ae*Qe,800*C,Qe)}y.restore(),y.save();{let Ae=1.7*Math.SQRT1_2,[Ne,Qe]=Rt(p*2.4,45);q([[0,-1.7/Math.SQRT1_2],[-Ne-Ae,Qe-Ae],[0,p*3.6],[Ne+Ae,Qe-Ae]])}y.clip(),o?ee(0,50,59,_e):ee(0,p*.67,p*1.055,_e),y.restore();let Be=4.4;q([[0,Be*1.5],Rt(p-Be*.6,41.6),[0,p*1.414-Be*1.1],Rt(p-Be*.6,-41.6)],o?"#4f7d2e":"#3a7229"),ee(0,0,o?10:8.2,_e),y.strokeStyle=_e,y.lineWidth=3.4*C;for(let Ae of[-1,1])y.beginPath(),y.moveTo(...$(0,0)),y.lineTo(...$(...Rt(p,45*Ae))),y.stroke(),ee(Ae*14,-10,1.8,_e);ee(0,l,o?5.6:4.4,o?"#b48a62":"#96633f"),y.lineWidth=Math.max(2.4,.28*C),y.strokeStyle="#f4f1e8";for(let Ae of[-1,1])y.beginPath(),y.moveTo(...$(Ae*1.6,1.6)),y.lineTo(...$(...Rt(h(45*Ae),45*Ae))),y.stroke(),y.lineWidth=1.7,y.strokeRect(...$(Ae>0?.7:-2.7,1.6),2*C,3.1*C),y.lineWidth=Math.max(2.4,.28*C);let vt=y.getImageData(0,0,F,F),et=vt.data,Ue=5;for(let Ae=0;Ae<et.length;Ae+=4){Ue=Ue*16807%2147483647;let Ne=Ue%100/100-.5,Qe=et[Ae]>et[Ae+1]?17:26;et[Ae]+=Ne*Qe,et[Ae+1]+=Ne*Qe,et[Ae+2]+=Ne*Qe*.7}y.putImageData(vt,0,0);for(let Ae=0;Ae<260;Ae++){let[Ne,Qe]=[v+r()*b,R+r()*b],Et=(4+r()*16)*C,[be,ct]=$(Ne,Qe),yt=y.createRadialGradient(be,ct,0,be,ct,Et);yt.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),yt.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=yt,y.fillRect(be-Et,ct-Et,2*Et,2*Et)}}),B=On(256,256,(y,F)=>{let C=y.createImageData(F,F);for(let $=0;$<C.data.length;$+=4){let q=90+r()*165;C.data[$]=C.data[$+1]=C.data[$+2]=q,C.data[$+3]=255}y.putImageData(C,0,0)});B.wrapS=B.wrapT=gn,B.repeat.set(70,70),B.colorSpace=Qn;{let y=new vn(b,b);y.rotateX(-Math.PI/2);let F=u(y,new qt({map:w,bumpMap:B,bumpScale:1.1,roughness:.96}));F.position.copy(at(v+b/2,R+b/2)),o&&(F.material.transparent=!0,F.material.alphaTest=.5);let C=new rs(1500,40);C.rotateX(-Math.PI/2),u(C,f(o?"#6d5238":"#161d29",{roughness:1})).position.y=o?-1.4:-.6}{let y=u(new tn(4.4,28,10,0,7,0,1.2),f(o?"#b48a62":"#96633f",{bumpMap:B,bumpScale:1}),!1);y.scale.set(1,.09,1),y.position.copy(at(0,l,-.1)),u(new Gt(1,.12,.3),f("#fff"),!1).position.copy(at(0,l,.42));for(let[C,$]of[Rt(p,45),[0,p*1.414],Rt(p,-45)]){let q=u(new Gt(.9,.22,.9),f("#fff",{roughness:.5}),!0);q.position.copy(at(C,$,.12)),q.rotation.y=Math.PI/4}u(new Ht(.62,.62,.06,5),f("#fff"),!1).position.copy(at(0,.2,.06))}let P=On(2048,512,(y,F,C)=>{y.fillStyle=a.wall,y.fillRect(0,0,F,C);for(let me=0;me<26;me++)for(let Re=0;Re<4;Re++)y.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,y.fillRect(me*F/26,Re*C/4,F/26,C/4),y.strokeStyle="rgba(0,0,0,.35)",y.lineWidth=2,y.strokeRect(me*F/26,Re*C/4,F/26,C/4);for(let me=0;me<500;me++){let Re=r()*F,Be=C*.35+r()*C*.6;y.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,y.beginPath(),y.arc(Re,Be,1.5+r()*3,0,7),y.fill()}let $=F*.26,q=F*.48,ee=C*.56,_e=C*.38;y.fillStyle="#123524",y.fillRect($,ee,q,_e),y.strokeStyle="#d9e3da",y.lineWidth=3,y.strokeRect($,ee,q,_e),y.font="bold 40px Arial",y.textAlign="center",y.textBaseline="middle";for(let me=0;me<3;me++){y.fillStyle="#e8eee6",y.textAlign="left",y.fillText(["INNING","GUEST","HOME"][me],$+24,ee+_e*(me+.5)/3+2),y.textAlign="center";for(let Re=0;Re<12;Re++){let Be=$+254+Re*58+(Re>8?22:0),vt=ee+_e*(me+.5)/3;y.fillStyle="#0b2417",y.fillRect(Be-25,vt-25,50,50),y.fillStyle=me?"#f4f6f0":"#f7c948",y.fillText(me?Re<6?String([0,1,0,2,0,0,0,3,0,0,1,0][Re+me*6-6]):Re>8?String([[3,7,0],[4,8,1]][me-1][Re-9]):"":Re<9?String(Re+1):"RHE"[Re-9],Be,vt+2)}}y.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([me,Re,Be,vt],et)=>{let Ue=ee+_e*(et+.5)/3;y.fillStyle="#e8eee6",y.textAlign="right",y.fillText(me,$-122,Ue+2);for(let Ae=0;Ae<Re;Ae++)y.fillStyle=Ae<vt?Be:"#0b2417",y.beginPath(),y.arc($-98+Ae*32,Ue,11,0,7),y.fill()})}),K=On(512,128,(y,F,C)=>{y.fillStyle=a.wall,y.fillRect(0,0,F,C);for(let $=0;$<8;$++){let q=y.createLinearGradient($*64,0,$*64+64,0);q.addColorStop(0,"rgba(0,0,0,.4)"),q.addColorStop(.12,"rgba(255,255,255,.09)"),q.addColorStop(.88,"rgba(0,0,0,.02)"),q.addColorStop(1,"rgba(0,0,0,.4)"),y.fillStyle=q,y.fillRect($*64,0,64,C)}y.fillStyle=a.line,y.fillRect(0,0,F,9)});K.wrapS=gn;let re=e.boston?On(2048,256,(y,F,C)=>{y.fillStyle=a.wall,y.fillRect(0,0,F,C);for(let q=0;q<9;q++)y.fillStyle=`rgba(${q&1?"0,0,0":"255,255,255"},.03)`,y.fillRect(q*F/9,0,F/9,C),y.fillStyle="rgba(0,0,0,.28)",y.fillRect(q*F/9,0,2,C);y.fillStyle="rgba(255,255,255,.10)",y.fillRect(0,0,F,10),y.fillStyle="rgba(0,0,0,.18)",y.fillRect(0,10,F,4),y.fillRect(0,C-14,F,14);let $=(q,ee,_e,me,Re)=>{y.fillStyle="#16382b",y.fillRect(q-6,ee-6,_e+12,me+12),y.fillStyle=Re,y.fillRect(q,ee,_e,me)};$(F*.47,C*.3,190,C*.7,"#24483a"),y.strokeStyle="rgba(0,0,0,.35)",y.lineWidth=3;for(let q=1;q<6;q++)y.beginPath(),y.moveTo(F*.47,C*(.3+q*.7/6)),y.lineTo(F*.47+190,C*(.3+q*.7/6)),y.stroke();$(F*.78,C*.24,150,C*.76,"#2b5a48"),y.fillStyle="rgba(0,0,0,.4)",y.fillRect(F*.78+74,C*.24,3,C*.76),y.fillStyle="#f2efe2",y.font="bold 74px Arial",y.textAlign="center",y.textBaseline="middle",y.fillText(String(Math.round(c[1].r)),F*.045,C*.62),y.fillText(String(Math.round(c[2].r)),F*.945,C*.62);for(let q=0;q<260;q++)y.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,y.beginPath(),y.arc(r()*F,C*(.35+r()*.6),1.5+r()*2.5,0,7),y.fill()}):null,Z=(y,F,C,$,q=8)=>{y.fillStyle=$,y.fillRect(0,0,F,C);for(let ee=0,_e=0;ee<C;ee+=q,_e++)for(let me=_e%2?-q*1.3:0;me<F;me+=q*2.6)y.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,y.fillRect(me+1,ee+1,q*2.6-2,q-2),y.fillStyle="rgba(30,20,15,.35)",y.fillRect(me,ee,q*2.6,1),y.fillRect(me,ee,1,q)},ae=e.tex?On(512,256,(y,F,C)=>{if(Z(y,F,C,"#8a4b38",14),e.tex==="ivy")for(let $=0;$<5200;$++){let q=r()*F,ee=r()**1.25*C;y.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],y.globalAlpha=.85,y.beginPath(),y.ellipse(q,ee,3+r()*6,2+r()*4,r()*3,0,7),y.fill()}y.globalAlpha=1}):null;ae&&(ae.wrapS=gn);let fe=y=>ae&&(e.tex==="ivy"||c[y].d>=17);o||c.slice(0,-1).forEach((y,F)=>{let C=c[F+1],[$,q]=Rt(y.r,y.d),[ee,_e]=Rt(C.r,C.d),[me,Re]=Rt(y.r+1.1,y.d),[Be,vt]=Rt(C.r+1.1,C.d),et=Math.hypot(ee-$,_e-q),Ue=F===e.tall,Ae=e.boston&&(F===1||F===2)?F:0;if(u(d([[at($,q,0),at(ee,_e,0),at(ee,_e,C.h0),at($,q,y.h1)]],()=>Ae===2?[.12,0,.42,1]:[0,0,Ue||Ae?1:et/24,1]),new qt({map:Ue?P:Ae?re:fe(F)?ae:K,roughness:fe(F)?.95:.72}),!0),u(d([[at($,q,y.h1),at(ee,_e,C.h0),at(Be,vt,C.h0),at(me,Re,y.h1)]]),f(Ue?"#a33428":Ae?"#5d9a80":a.line,{roughness:.6}),!1),Ae){let Ne=(Qe,Et)=>{let[be,ct]=Rt(Qe.r+1.1,Qe.d);return at(be,ct,Et)};u(d([[Ne(y,y.h1),Ne(C,C.h0),Ne(C,C.h0+1),Ne(y,y.h1+1)]]),f("#3f8067",{side:ht}),!1)}});for(let[y,F]of[[c[0],-1],[c.at(-1),1]]){let[C,$]=Rt(y.r,y.d),q=o?16:Math.max(24,y.h1+12);u(new Ht(.28,.28,q,10),f("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(at(C,$,q/2)),u(new vn(1.4,q-9),new qt({color:"#ffcf33",transparent:!0,opacity:.45,side:ht}),!1).position.copy(at(C-F*.9,$,q/2+4))}let pe=[],Q=[],Ee=[],U=pe,z=[],ie=[],J=0;function ge(y,F,C=.86,$=U){for(let q=0;q<y.length-1;q++){let ee=y[q],_e=y[q+1],me=(et,Ue,Ae)=>at(Rn(et[0],et[2],Ue),Rn(et[1],et[3],Ue),Ae),Re=(et,Ue)=>Rn(et[4],et[5],Ue/F);Ee.push([me(ee,0,ee[6]||0),me(_e,0,_e[6]||0),me(_e,0,_e[4]),me(ee,0,ee[4])]);for(let et=0;et<F;et++){let Ue=et/F,Ae=(et+1)/F,Ne=Re(ee,et),Qe=Re(_e,et),Et=Re(ee,et+1),be=Re(_e,et+1);$.push([me(ee,Ue,Ne),me(_e,Ue,Qe),me(_e,Ae,Qe),me(ee,Ae,Ne)],[me(ee,Ae,Ne),me(_e,Ae,Qe),me(_e,Ae,be+J),me(ee,Ae,Et+J)]);let ct=me(ee,Ue+.45/F,Ne),yt=me(_e,Ue+.45/F,Qe),Yt=Math.floor(ct.distanceTo(yt)/.98);for(let un=0;un<Yt;un++){let Qt=(un+.5)/Yt;r()<C&&(un+q*7)%21>1&&Q.push(ct.clone().lerp(yt,Qt))}}for(let[et,Ue]of[[ee,!q],[_e,q===y.length-2]])if(Ue){let Ae=et[4]>25?et[4]-3:0;Ee.push([me(et,0,Ae),me(et,1,Ae),me(et,1,et[5]+1.5),me(et,0,et[4]+1.5)])}let Be=at(_e[2],_e[3],_e[5]),vt=at(ee[2],ee[3],ee[5]);ee[7]!==0&&Ee.push([at(ee[2],ee[3],0),vt,Be,at(_e[2],_e[3],0)])}}let N=[],te=(y,F)=>(F||[]).some(([C,$])=>y>C&&y<$);if(c.slice(0,-1).forEach((y,F)=>{let C=c[F+1],$=e.seats[F];if(!$)return;if(te((y.d+C.d)/2,e.berm)){let _e=Math.max(y.h1,C.h0)-.6,me=(Be,vt,et)=>{let[Ue,Ae]=Rt(Be.r+vt,Be.d);return at(Ue,Ae,et)};N.push([me(y,1,_e),me(C,1,_e),me(C,42,_e+13),me(y,42,_e+13)],[me(y,42,_e+13),me(C,42,_e+13),me(C,70,-1),me(y,70,-1)]);let Re=Math.round(me(y,20,0).distanceTo(me(C,20,0))*1.1);for(let Be=0;Be<Re;Be++){let vt=r(),et=4+r()*34,Ue=me(y,et,0).lerp(me(C,et,0),vt);Ue.y=_e-.5+et/42*13,Q.push(Ue)}return}let q=Math.max(1,Math.round((C.d-y.d)/9)),ee=[];for(let _e=0;_e<=q;_e++){let me=_e/q,[Re,Be]=Rt(y.r,y.d),[vt,et]=Rt(C.r,C.d),Ue=Rn(Re,vt,me),Ae=Rn(Be,et,me),Ne=Math.hypot(Ue,Ae);ee.push([Ue*(1+$[0]/Ne),Ae*(1+$[0]/Ne),Ue*(1+$[1]/Ne),Ae*(1+$[1]/Ne),$[2],$[3]])}ge(ee,Math.max(3,Math.round(($[1]-$[0])/3)))}),J=.65,!o){let y=!!e.boston,F=(be,ct)=>A.map(yt=>[yt.x+yt.nx*be(yt),yt.y+yt.ny*be(yt),yt.x+yt.nx*(be(yt)+ct),yt.y+yt.ny*(be(yt)+ct)]),C=A.filter(be=>!be.corner),$=(be,ct,yt)=>at(be.x+be.nx*ct,be.y+be.ny*ct,yt),q=(be,ct,yt,Yt,un)=>be.slice(0,-1).map((Qt,Ms)=>{let _i=be[Ms+1];return[$(Qt,Qt.o+ct(Qt),yt),$(_i,_i.o+ct(_i),yt),$(_i,_i.o+Yt(_i),un),$(Qt,Qt.o+Yt(Qt),un)]}),ee=be=>36+10*be.u,_e=be=>()=>be,me=(be,ct)=>F(yt=>yt.o+44*be,44*(ct-be)).map(yt=>[...yt,Rn(2.4,23,be),Rn(2.4,23,ct),be?Rn(2.4,23,be)-.4:0]);y?(ge(me(0,11/15),11,.88,z),ge(me(11/15,1),4,.86,ie)):ge(me(0,1),15,.86),ge(C.map(be=>{let ct=be.o+ee(be);return[be.x+be.nx*ct,be.y+be.ny*ct,be.x+be.nx*(ct+30),be.y+be.ny*(ct+30),31,48,26]}),9,.74,y?z:U);let Re=f(y?"#1c4a36":a.roof,{side:ht,roughness:.7}),Be=On(1024,64,(be,ct,yt)=>{be.fillStyle=y?"#16392b":"#1b2636",be.fillRect(0,0,ct,yt);for(let Yt=0;Yt<16;Yt++){let un=be.createLinearGradient(0,0,0,yt),Qt=r()<.8;if(un.addColorStop(0,Qt?"#e9b566":"#33475a"),un.addColorStop(1,Qt?"#6d4a26":"#1b2836"),be.fillStyle=un,be.globalAlpha=.6+r()*.4,be.fillRect(Yt*64+4,8,56,yt-16),Qt){be.fillStyle="#1a1410",be.globalAlpha=.7;for(let Ms=0;Ms<3;Ms++)if(r()<.6){let _i=Yt*64+12+r()*40;be.beginPath(),be.arc(_i,34,4,0,7),be.fill(),be.fillRect(_i-6,38,12,22)}}}be.globalAlpha=1});Be.wrapS=gn;let vt=new qt({map:Be,side:ht,roughness:.3,emissive:"#fff",emissiveMap:Be,emissiveIntensity:.45}),et=be=>ee(be)-.25;u(d(q(C,et,25.6,et,32.4)),Re,!1),u(d(q(C,be=>ee(be)-.4,26.7,be=>ee(be)-.4,30),be=>[be/4,0,(be+1)/4,1]),vt,!1),u(d(q(A,_e(44.1),22,_e(44.1),26)),Re,!1);let Ue=be=>ee(be)+9,Ae=be=>ee(be)+33;u(d(q(C,Ue,62,Ae,59)),Re,!1),u(d(q(C,Ue,62,Ue,64.4)),Re,!1),u(d(q(C,Ue,64.4,Ae,60.5)),Re,!1),u(d(q(C,be=>ee(be)+30.4,47,be=>ee(be)+30.4,54)),Re,!1);let Ne=[];C.forEach((be,ct)=>{if(!(ct%2))for(let[yt,Yt,un]of[[ee(be)+24,44,60.4],[40,0,27]])Ne.push([$(be,be.o+yt,(Yt+un)/2),.9,un-Yt,.9])});{let be=new Gn(new Gt(1,1,1),Re,Ne.length),ct=new It;Ne.forEach(([yt,Yt,un,Qt],Ms)=>be.setMatrixAt(Ms,ct.compose(yt,new yn,new H(Yt,un,Qt)))),n.add(be)}let Qe=C.filter(be=>be.b>146&&be.b<214),Et=be=>ee(be)+13;u(d(q(Qe,Et,41.5,Et,45)),Re,!1),u(d(q(Qe,Et,45,be=>Et(be)-1.6,54),be=>[be/8,0,(be+1)/8,1]),vt,!1),u(d(q(Qe,be=>Et(be)-1.7,54,be=>Et(be)-1.7,62.2)),Re,!1);for(let be of[Qe[0],Qe.at(-1)])u(d([[$(be,be.o+Et(be),41),$(be,be.o+Et(be)+18,41),$(be,be.o+Et(be)+18,62),$(be,be.o+Et(be)-1.6,62)]]),Re,!1);for(let be of[-1,1]){let ct=(be<0?c[0]:c.at(-1)).r,yt=[.2,.27,.34,.41].map(Yt=>x(be,Yt));u(d(q(yt,_e(-3),0,_e(-3),3.1)),f("#0a0f14",{side:ht}),!1),u(d([...q(yt,_e(-3.4),3.1,_e(2),3.9),...q(yt,_e(-3.4),2.5,_e(-3.4),3.15)]),f(y?"#1f5a40":a.wall,{side:ht,roughness:.6}),!0);for(let Yt of[yt[0],yt[3]])u(d([[$(Yt,Yt.o-3.2,0),$(Yt,Yt.o+1,0),$(Yt,Yt.o+1,3.6),$(Yt,Yt.o-3.2,3.1)]]),Re,!1)}}N.length&&u(d(N),f("#33601f",{side:ht,bumpMap:B,bumpScale:.6}),!1);for(let[y,F]of[[z,"#8e2430"],[ie,"#23406b"]])y.length&&u(d(y),f(F,{side:ht,roughness:.8}),!0);pe.length&&u(d(pe),f(a.seat,{side:ht,roughness:.8}),!0),Ee.length&&u(d(Ee),f(e.boston?"#1f5a42":"#2b3a47",{side:ht}),!0);let E=new Dn(new H(0,1,0),1e5),I=o?C_({S:n,V:at,pol:Rt,add:u,std:f,sheet:d,paper:On,rnd:r,spec:e,people:Q}):null,D={value:0},j={value:0},se=y=>(y.onBeforeCompile=F=>{F.uniforms.hype=D,F.uniforms.clock=j,F.vertexShader=`uniform float hype;uniform float clock;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},y);for(let y=Q.length-1;y>0;y--){let F=Math.floor(r()*(y+1));[Q[y],Q[F]]=[Q[F],Q[y]]}let oe=Q.length,X=new Zr([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(y=>new Pe(...y)),7),ne=new tn(.24,7,5),O=new It,V=new ot,W=e.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],ce=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],le=se(f("#fff")),ve=se(f("#fff",{roughness:.7})),ye=y=>{let F=new Gn(X,le,y.length),C=new Gn(ne,ve,y.length);return y.forEach(($,q)=>{let ee=.88+r()*.26,_e=o?1.5:1,me=o?2.5:1,Re=$.x+(r()-.5)*.3;O.makeScale(ee*_e,ee*me,ee*_e).setPosition(Re,$.y+(o?1.5:.85)*ee,$.z),F.setMatrixAt(q,O),F.setColorAt(q,V.set(W[Math.floor(r()*W.length)]).multiplyScalar(.75+r()*.4)),O.makeScale(ee*_e,ee*_e,ee*_e).setPosition(Re,$.y+(o?3.15:1.62)*ee,$.z),C.setMatrixAt(q,O),C.setColorAt(q,V.set(ce[Math.floor(r()*5)]))}),F.receiveShadow=C.receiveShadow=!0,F.frustumCulled=C.frustumCulled=!1,n.add(F,C),{n:y.length,m:[F,C]}},Fe=[ye(Q.filter(y=>y.z<=60)),ye(Q.filter(y=>y.z>60))],Ge=On(128,128,(y,F)=>{let C=y.createRadialGradient(64,64,0,64,64,64);C.addColorStop(0,"rgba(255,250,230,1)"),C.addColorStop(.18,"rgba(255,244,214,.5)"),C.addColorStop(.5,"rgba(255,236,200,.12)"),C.addColorStop(1,"rgba(255,230,190,0)"),y.fillStyle=C,y.fillRect(0,0,F,F)}),$e=[],k=[],At=f("#3b4756",{metalness:.5,roughness:.5});for(let[y,F,C]of o?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!e.boston){let _e=Math.atan2(y,F)/zt;Math.abs(_e)<45&&([y,F]=Rt(h(_e)+56,_e))}for(let _e of[-2.4,2.4]){let me=u(new Ht(.6,1,C,8),At,!1);me.position.copy(at(y+_e,F,C/2)),$e.push([me,y,F])}let $=new mn;$e.push([$,y,F]),$.position.copy(at(y,F,C)),$.lookAt(at(0,70,0));let q=new wt(new Gt(17,9.6,1),At);$.add(q);for(let _e=0;_e<4;_e++)for(let me=0;me<7;me++){let Re=new dn;Re.position.set(-7.2+me*2.4,-3.4+_e*2.27,.7),$.add(Re),k.push(Re)}n.add($),$.updateMatrixWorld(!0);let ee=new is(new Oi({map:Ge,blending:Zn,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));ee.scale.set(64,50,1),ee.position.copy(at(y*.985,F*.985,C)),n.add(ee),$e.push([ee,y,F])}{let y=new Gn(new tn(.82,10,8),new Vt({color:new ot(6,5.6,4.8),fog:!1}),Math.max(1,k.length));y.visible=k.length>0,k.forEach((F,C)=>y.setMatrixAt(C,F.matrixWorld)),n.add(y),$e.bulbs=y}let gt=n.children.length;e.props&&A_({S:n,V:at,pol:Rt,add:u,std:f,sheet:d,paper:On,rnd:r,W:c,spec:e,fence:h,within:te,bricks:Z,steel:At,glow:Ge,clock:j,mix:Rn}),n.children.slice(gt).forEach(y=>y.traverse(F=>{if(!F.material||F===T)return;let C=F.isInstancedMesh?(F.computeBoundingBox(),F.boundingBox):F.geometry?.boundingBox||(F.geometry?.computeBoundingBox?.(),F.geometry?.boundingBox);C&&C.max.y+F.position.y>24&&[].concat(F.material).forEach($=>{$.clippingPlanes=[E]})})),t.localClippingEnabled=!0;let Ft=o?[]:E_({S:n,V:at,pol:Rt,add:u,std:f,paper:On,W:c,spec:e,fence:h,veil:E}),Oe=document.createElement("canvas");Oe.width=768,Oe.height=320;let Dt=new Qs(Oe);Dt.colorSpace=pn;function st(y,F){let C=Oe.getContext("2d");if(o)return pt(C,F);C.fillStyle="#050b18",C.fillRect(0,0,768,320),C.textAlign="center",C.fillStyle="#f5a623",C.font="400 92px 'Bebas Neue',Impact,sans-serif",C.fillText(y,384,112,700),C.fillStyle="#fff",C.font="400 170px 'Bebas Neue',Impact,sans-serif",C.fillText(F,384,280,700),C.fillStyle="rgba(0,0,0,.28)";for(let $=0;$<320;$+=4)C.fillRect(0,$,768,1.4);Dt.needsUpdate=!0}function pt(y,F){y.fillStyle="#f4f5f2",y.fillRect(0,0,768,320),y.fillStyle="#1c3fa0",y.fillRect(12,84,744,224),y.textAlign="center",y.fillStyle="#1c3fa0",y.font="400 78px 'Bebas Neue',Impact,sans-serif",y.fillText(e.name||"HOME FIELD",384,70,720),y.fillStyle="#0a1330",y.fillRect(150,100,468,130),y.fillStyle="#ffb52e",y.font="400 132px 'Bebas Neue',Impact,sans-serif",y.fillText(F,384,214,440),y.fillStyle="#fff",y.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[C,$,q]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])y.fillText(C,$,q);y.fillStyle="#0a1330",y.fillRect(48,142,68,84),y.fillRect(652,142,68,84),y.fillStyle="#ff5a3a",y.font="400 78px 'Bebas Neue',Impact,sans-serif",y.fillText("0",82,212),y.fillText("0",686,212),Dt.needsUpdate=!0}let L,S=[0,1];if(o){let y=new mn,[F,C]=[-101,73],$=.3;y.position.copy(at(F,C,12)),y.lookAt(at(8,6,9));let q=new wt(new Gt(52*$,22.3*$,.8),f("#dfe2e0")),ee=L=new wt(new vn(51,21.3),new Vt({map:Dt,fog:!1}));ee.scale.setScalar($),ee.position.z=.45,q.castShadow=!0,y.add(q,ee),n.add(y),y.updateMatrixWorld(!0),u(new Gt(1.1,10,1.1),f("#4a3a2c"),!0).position.copy(at(F-.4,C+.4,4.6))}else{let[y,F]=Rt(e.board?.[1]||262,e.board?.[0]??4),C=new mn,$=e.board?.[2]||47;C.position.copy(at(y,F,$)),C.lookAt(at(0,0,32));let q=new wt(new Gt(54,24,2),f("#1a2433",{metalness:.3})),ee=L=new wt(new vn(51,21.3),new Vt({map:Dt,toneMapped:!1,fog:!1}));ee.position.z=1.1,C.add(q,ee),n.add(C),C.updateMatrixWorld(!0);for(let _e of[-18,18])u(new Ht(.8,.8,$-11,8),At,!1).position.copy(at(y+_e,F+1,($-11)/2-.5))}st("CAGE NIGHT","PLAY BALL");let he=[];function Le(y){let F=JSON.stringify(y)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(F!==he.key){he.forEach(C=>{n.remove(C.g),C.g.traverse($=>{$.geometry?.dispose();for(let q of[].concat($.material||[]))q.map?.dispose(),q.dispose()})}),he=[],he.key=F;for(let C of y){let $=C.id==="ramp",q=256,ee=Math.round(q*C.w/($?16:C.tall)),_e=On(Math.min(1024,ee),q,(Ue,Ae,Ne)=>{Ue.fillStyle=$?"#b45309":"#1740a8",Ue.fillRect(0,0,Ae,Ne);let Qe=Ue.createLinearGradient(0,0,0,Ne);if(Qe.addColorStop(0,"rgba(255,255,255,.16)"),Qe.addColorStop(1,"rgba(0,0,0,.25)"),Ue.fillStyle=Qe,Ue.fillRect(0,0,Ae,Ne),Ue.strokeStyle="#fff",Ue.lineWidth=14,Ue.strokeRect(7,7,Ae-14,Ne-14),$){Ue.fillStyle="rgba(255,255,255,.9)";for(let be of[.62,.74,.86])Ue.beginPath(),Ue.moveTo(Ae*.3,Ne*(be+.06)),Ue.lineTo(Ae*.5,Ne*(be-.03)),Ue.lineTo(Ae*.7,Ne*(be+.06)),Ue.lineTo(Ae*.7,Ne*(be+.02)),Ue.lineTo(Ae*.5,Ne*(be-.07)),Ue.lineTo(Ae*.3,Ne*(be+.02)),Ue.fill()}let Et=Math.min(Ne*($?.5:.84),Ae*.52);Ue.fillStyle="#fff",Ue.font=`400 ${Et}px 'Bebas Neue',Impact,sans-serif`,Ue.textAlign="center",Ue.textBaseline="middle",Ue.fillText(C.pts,Ae/2,Ne*($?.3:.5)+Et*.06,Ae-40)}),me=new mn;me.position.copy(at(C.x,C.y,0)),me.rotation.y=-C.deg*zt;let Re=new qt({map:_e,roughness:.6,emissive:"#fff",emissiveMap:_e,emissiveIntensity:.32}),Be=f("#1a2433"),vt=new mn;me.add(vt);let et=(Ue,Ae,Ne,Qe,Et,be=vt)=>{let ct=new wt(Ue,Ae);return ct.position.set(Ne,Qe,Et),ct.castShadow=ct.receiveShadow=!0,be.add(ct),ct};if($){let Ue=Math.atan2(C.tall,16),Ae=et(new Gt(C.w,.4,16/Math.cos(Ue)),[Be,Be,Re,Be,Be,Be],0,C.tall/2,0);Ae.rotation.x=Ue;let Ne=new Vi([new Pe(-8,0),new Pe(8,0),new Pe(8,C.tall)]),Qe=new wt(new Yr(Ne,{depth:C.w-.4,bevelEnabled:!1}),Be);Qe.rotation.y=Math.PI/2,Qe.position.set(-C.w/2+.2,-.15,0),Qe.castShadow=!0,vt.add(Qe)}else{vt.position.y=C.up,et(new Gt(C.w,C.tall,.5),[Be,Be,Be,Be,Re,Be],0,C.tall/2,0);for(let Ue of[-.36,.36])C.up&&et(new Ht(.28,.28,C.up,8),At,Ue*C.w,C.up/2,-.1,me)}n.add(me),he.push({id:C.id,g:me,tip:vt,lit:Re,ramp:$,at:-1})}t.shadowMap.needsUpdate=!0}}let Se=[],De=(y,F,C,$,q)=>{let ee=y.index?y.toNonIndexed():y;ee.translate(C,$,q),ee.deleteAttribute("uv");let _e=new ot(F),me=ee.attributes.position.count,Re=new Float32Array(me*3);for(let Be=0;Be<me;Be++)Re.set([_e.r,_e.g,_e.b],Be*3);return ee.setAttribute("color",new fn(Re,3)),ee},We=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],Te=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],we={},Ve=()=>we.m||=new qt({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),tt=()=>we.d||=new Vt({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),G=new rs(1,16).rotateX(-Math.PI/2);function Me({shirt:y,hat:F,skin:C,hair:$,long:q,glove:ee,helmet:_e,pants:me="#dfe4ec"}){let Re=(be,ct)=>De(new Gi(.17,1.3,3,6).rotateZ(be>0?.55:-.55).rotateX(-.5),ct?C:y,be,3.35,.3),Be=[De(new Ht(.62,.52,1.9,10),y,0,3.35,0),De(new tn(.42,10,8),C,0,4.72,0),De(new Ht(.54,.54,.16,10),F,0,2.42,0),Re(.82),Re(-.82),De(new tn(.2,7,5),C,1.2,2.72,.66)];_e?Be.push(De(new tn(.52,12,8,0,7,0,1.75),F,0,4.78,0),De(new Ht(.44,.44,.08,10),F,0,4.86,.34)):Be.push(De(new tn(.45,10,6,0,7,0,1.5),F,0,4.8,0),De(new Ht(.42,.42,.07,10),F,0,4.86,.3)),$&&Be.push(De(new tn(.4,8,6),$,0,4.6,-.12)),q&&Be.push(De(new Gi(.17,.7,3,6),$,0,4.05,-.45)),ee?Be.push(De(new tn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):Be.push(De(new tn(.2,7,5),C,-1.2,2.72,.66));let vt=wl([De(new Gi(.24,1.6,3,7),me,0,-1.05,0),De(new Gi(.2,.5,3,6),F,0,-1.6,.02),De(new Gt(.4,.26,.8),"#14181f",0,-2.2,.14)]),et=wl(Be),Ue=new mn,Ae=new mn,Ne=new wt(et,Ve()),Qe=[-.3,.3].map(be=>{let ct=new wt(vt,Ve());return ct.position.set(be,2.35,0),ct}),Et=new wt(G,tt());return Et.position.y=.1,Et.scale.setScalar(1.1),Ae.add(Ne,...Qe),Ue.add(Ae,Et),n.add(Ue),{g:Ue,up:Ae,l:Qe,own:[et,vt]}}let Ie=y=>{n.remove(y.g),y.own.forEach(F=>F.dispose())},ze=1.45;function qe(y,F){let C=y.map(ee=>[ee.tall,ee.look].join()).join("/")+F;if(Se.key===C&&Se.length===y.length){Se.forEach((ee,_e)=>{ee.home=y[_e]});return}Se.forEach(Ie),Se=[],Se.key=C;let[$,q]=F||["#e9edf4","#17305e"];for(let ee of y){let _e=ee.look>=0,me=Me({shirt:$,hat:q,skin:_e?We[ee.look%9]:"#c98f68",hair:_e?Te[ee.look%9]:null,long:_e&&[3,6,8].includes(ee.look),glove:!0,pants:F?"#eceff4":"#dfe4ec"}),Re=ze*(ee.tall||58)/58,Be=ee.wide||1;me.g.scale.set(Re*Be,Re,Re*Be),ee.name==="the catcher"&&me.g.scale.set(1.2*Be,.8*Re/ze,1.2*Be),me.home=ee,Se.push(me)}}let Ye=(y,F,C,$,q,ee,_e,me)=>{y.g.position.copy(at(F,C,0));let Re=Math.atan2(Math.sin(q-y.g.rotation.y),Math.cos(q-y.g.rotation.y));y.g.rotation.y+=Re*.25;let Be=Math.sin(ee*15+_e);y.l[0].rotation.x=$?Be*.85:-.22,y.l[1].rotation.x=$?-Be*.85:.1,y.up.position.y=$?Math.abs(Be)*.16:0,y.up.rotation.x=$?me:.1};function ut(y,F){Se.forEach((C,$)=>{let q=Nt?.men?.[$];q?.b&&y>q.b.t0&&(q={x0:q.x1,y0:q.y1,...q.b});let ee=q?rn((y-q.t0)/Math.max(.01,q.t1-q.t0),0,1):0,_e=q?Rn(q.x0,q.x1,ee):C.home.x,me=q?Rn(q.y0,q.y1,ee):C.home.y,Re=!!q&&ee>0&&ee<1&&Math.hypot(q.x1-q.x0,q.y1-q.y0)>2,Be=Ke.visible?Ke.position:null;Ye(C,_e,me,Re,Re?Math.atan2(q.x1-q.x0,-(q.y1-q.y0)):Be?Math.atan2(Be.x-_e,Be.z+me):Math.atan2(-_e,me),F,$,.2)})}let Ce=[];function bt(y,F=ys){y.forEach((C,$)=>{let q=C.kit.join();if(Ce[$]?.kit!==q){Ce[$]&&Ie(Ce[$]);let ee=Me({shirt:C.kit[0],hat:C.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});ee.kit=q,ee.g.scale.setScalar(ze),ee.g.position.copy(at(C.x,C.y)),ee.g.rotation.y=Math.atan2(C.dx||0,-(C.dy||1)),Ce[$]=ee}Ce[$].g.visible=!0,Ye(Ce[$],C.x,C.y,C.go,C.go?Math.atan2(C.dx,-C.dy):Math.atan2(-C.x,C.y),F,$*2,.28)});for(let C=y.length;C<Ce.length;C++)Ce[C]&&(Ce[C].g.visible=!1)}let Ke=new wt(new tn(1,20,14),new qt({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),Xe=new is(new Oi({map:Ge,blending:Zn,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),_t=new wt(new rs(1,20).rotateX(-Math.PI/2),new Vt({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),Zt=new wt(new Jr(1.6,2.2,36).rotateX(-Math.PI/2),new Vt({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:ht}));n.add(Ke,Xe,_t,Zt),Ke.visible=Xe.visible=_t.visible=Zt.visible=!1;let Sn=!1,Nt=null,Vn=[],gs=null,_s=null,jn=null,nn=!1,ei=3200,Ri=new Float32Array(ei*3),Ci=new Float32Array(ei*3),mi=new Float32Array(ei*3),Ki=new Float32Array(ei).fill(-9),Ii=new Xt;Ii.setAttribute("position",new fn(Ri,3)),Ii.setAttribute("color",new fn(Ci,3));let Cn=new ss(Ii,new zi({size:9.5,map:Ge,vertexColors:!0,transparent:!0,blending:Zn,depthWrite:!1,toneMapped:!1,fog:!1}));Cn.frustumCulled=!1,Cn.visible=!1,n.add(Cn);let Pi=0,xs=0,ys=0,Al=0;function El(y){let C=Math.atan2(Y.x,-Y.z)/zt,[$,q]=Rt(250+Math.random()*40,C+(Math.random()-.5)*30),ee=62+Math.random()*44,_e=V.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),me=at($,q,ee);for(let Re=0;Re<190;Re++){let Be=Al++%ei,vt=Math.random()*6.283,et=Math.random()*2-1,Ue=(26+(Re%3===0?9:0))*(.8+Math.random()*.3),Ae=Math.sqrt(1-et*et);Ri.set([me.x,me.y,me.z],Be*3),mi.set([Math.cos(vt)*Ae*Ue,et*Ue,Math.sin(vt)*Ae*Ue],Be*3),Ci.set([_e.r*1.5+.08,_e.g*1.5+.08,_e.b*1.5+.08],Be*3),Ki[Be]=y}}let hr=at(0,-62,31),Li=at(0,105,15),M=hr.clone(),Y=Li.clone(),xe=new H,ue=new H,de=0,ke=0,nt=0,He=40,Ze=1,rt=null,lt=0,Ct=1,je=0,St=0,$t=new H;function Wt(y){let F=1-Math.exp(-y*2.6);Ze+=((Nt&&Ot?nn?1.04:xt?1.2:1.24:!Nt&&o&&!nn?Se.length?1.2:1.3:!Nt&&Se.length&&!nn?1.16:1)-Ze)*F,rt+=(lt-rt)*F,s.fov=Math.min(104,He*Ze),s.setViewOffset(de,ke,0,rt*ke,de,ke),s.updateProjectionMatrix(),Cn.material.size=3.9/Math.tan(s.fov*zt/2)}let Ot=!1,xt=null;function it(y){Vn.forEach(F=>{n.remove(F),F.geometry.dispose()}),Vn=[];for(let[F,C,$]of[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]]){let q=F*y,ee=new wt(new ls(_s,160,q,7),new Vt({color:$,transparent:C<1,opacity:C,depthWrite:C===1,blending:C<1?Zn:Yi,toneMapped:!1,fog:!1}));ee.geometry.setDrawRange(0,0),Vn.push(ee),n.add(ee)}}let cn=4.4,Bt=2.6,ti=y=>!!y&&y.call==="over"&&y.pts.length>20,hn=Math.max(0,...e.seats.map(y=>y?(y[3]-29.6)*1.9:0));function vs(){let y=Nt.pts.filter((Ue,Ae)=>Ae%8===0||Ae===Nt.pts.length-1).map(Ue=>at(...Ue)),F=y.at(-1),C=F.x<=0?1:-1,[$,q]=Rt((C<0?c[0]:c.at(-1)).r,45*C),ee=at($,q),_e=at(F.x/2,-F.z/2),me=ee.clone().sub(_e).setY(0).normalize().multiplyScalar(.45).addScaledVector(ee.clone().normalize(),.55).normalize(),Re=new H,Be=He*(nn?1.04:1.2)*zt/2,vt=Math.atan(Math.tan(Be)*de/ke),et=null;for(let Ue=26;Ue<=170;Ue+=8){Re.copy(ee).addScaledVector(me,Ue),Re.y=33+Ue*.235+hn;let Ae=[...y,...nn?[]:[at(0,-40)]].map(Qt=>Math.atan2((Qt.x-Re.x)*me.z-(Qt.z-Re.z)*me.x,-(Qt.x-Re.x)*me.x-(Qt.z-Re.z)*me.z)),Ne=y.map(Qt=>Math.atan2(Qt.y-Re.y,Math.hypot(Qt.x-Re.x,Qt.z-Re.z))),Qe=Math.min(...Ae),Et=Math.max(...Ae),be=Math.min(...Ne),ct=Math.max(...Ne),yt=(Qe+Et)/2,Yt=(be+ct)/2,un=new H(-me.x*Math.cos(yt)+me.z*Math.sin(yt),0,-me.z*Math.cos(yt)-me.x*Math.sin(yt));if(et={E:Re.clone(),A:Re.clone().addScaledVector(un,150).setY(Re.y+Math.tan(Yt)*150),mid:_e},(Et-Qe)/2<vt*.88&&(ct-be)/2<Be*.74)break}return et}let Hn=o?0:null;function gi(){if(Hn===xt)return;Hn=xt,I&&I(xt);for(let C of Ft)C.visible=!(xt&&xt.E.x<0);if(xt){let C=xt.A.clone().sub(xt.E).setY(0).normalize();E.setFromNormalAndCoplanarPoint(C,xt.E.clone().addScaledVector(C,125))}else E.set(new H(0,1,0),1e5);let y=$e.map(([C,$,q])=>{let ee=!!xt&&Math.hypot($-xt.E.x,-q-xt.E.z)<105;return C.visible=!ee,ee}),F=new It().makeScale(0,0,0);k.forEach((C,$)=>$e.bulbs.setMatrixAt($,y[$e.findIndex(q=>q[0]===C.parent)]?F:C.matrixWorld)),$e.bulbs.instanceMatrix.needsUpdate=!0}let Tt={targets:Le,men:qe,runners:bt,crowd(y){for(let F of Fe)for(let C of F.m)C.count=Math.round(F.n*y)},renderer:t,scene:n,camera:s,count:()=>({people:oe,tris:t.info.render.triangles,calls:t.info.render.calls}),ballAt(){let y=Ke.position.clone().project(s);return[(y.x+1)/2,(1-y.y)/2]},size(y,F,C=1,$){(y!==de||F!==ke||C!==nt)&&(t.setPixelRatio(C),t.setSize(y,F,!1),t.shadowMap.needsUpdate=!0),de=y,ke=F,nt=C,s.aspect=y/F;let q=$||{y:0,h:F};S=[q.left??0,q.right??1],s.fov=He=rn(2*Math.atan(Math.tan(23.5*zt)*(F/y)*(y/F<1?1.35:1.16))/zt,24,100),nn=y/F<1,Ct=q.h/F,lt=(F/2-(q.y+q.h/2))*.92/F,rt===null&&(rt=lt),Wt(0)},play(y,F){if(Nt=y,Vn.forEach(_e=>{n.remove(_e),_e.geometry.dispose()}),Vn=[],D.value=0,Pi=0,xs=0,je=St=0,xt=null,_.value=1,Zt.visible=!1,Cn.visible=!1,Ki.fill(-9),Ri.fill(-999),M.copy(hr),Y.copy(Li),Ke.visible=Xe.visible=_t.visible=!!y,Sn=!1,he.forEach(_e=>{_e.at=-1,_e.tip.rotation.x=0,_e.lit.emissiveIntensity=.32,_e.lit.emissive.set("#fff")}),st("CAGE NIGHT",F||"PLAY BALL"),!y||y.pts.length<3){Nt=null;return}let C=Math.max(1,Math.floor(y.pts.length/220)),$=y.pts.filter((_e,me)=>me%C===0||me===y.pts.length-1).map(_e=>at(_e[0],_e[1],Math.max(.35,_e[2]))),q=_e=>{let me=new ki(_e);return me.getPointAt=(Re,Be)=>me.getPoint(Re,Be),me.getTangentAt=(Re,Be)=>me.getTangent(Re,Be),me};gs=q($);let ee=[$[0]];jn=[0];for(let _e=1;_e<$.length;_e++)$[_e].distanceTo(ee.at(-1))>.02&&ee.push($[_e]),jn.push(ee.length-1);_s=ee.length===$.length||ee.length<4?gs:q(ee),_s===gs&&(jn=null),it(1)},again:y=>ti(y)&&!Tt.calm?y.secs+cn:1/0,length:y=>y.secs+(ti(y)&&!Tt.calm?cn+y.secs+Bt:0),frame(y,F,C=F){let $=rn(C-ys,0,.1);if(ys=C,j.value=C%1e3,Nt&&F>=Tt.again(Nt)&&(F-=Tt.again(Nt),y=Math.min(1,F/Nt.secs),xt||(xt=vs(),it(2.6),Cn.visible=!1,Ki.fill(-9),Pi=99,_.value=.8,je=St=0,nn||(Ze=1.2))),Nt){let q=rn(y,.004,1),ee=gs.getPoint(q),_e=ee.distanceTo(s.position);Vn.forEach(Ue=>Ue.geometry.setDrawRange(0,Math.ceil((jn?jn[Math.round(q*(jn.length-1))]/jn.at(-1):q)*160)*42)),Ke.position.copy(ee),Ke.scale.setScalar(rn(_e*.0062,.5,xt?2.3:1.6)),Xe.position.copy(ee),Xe.scale.setScalar(rn(_e*.06,4,15));let me=Nt.cut<1/0&&q*Nt.pts.length>Nt.cut;_t.visible=!me&&ee.y>.5,_t.position.set(ee.x,.12,ee.z),_t.scale.setScalar(1+ee.y*.012);for(let Ue of xt?[]:Nt.marks||[])if(q*Nt.pts.length>Ue.i){let Ae=he.find(Qe=>Qe.id===Ue.id);if(!Ae)continue;Ae.at<0&&(Ae.at=F,D.value=Math.max(D.value,.7));let Ne=F-Ae.at;Ae.lit.emissive.set("#ffc24a"),Ae.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(Ne*14))*Math.exp(-Ne*1.2),Ae.ramp||(Ae.tip.rotation.x=-.85*(1-Math.exp(-Ne*5)*Math.cos(Ne*9)))}let Re=ms(Math.min(1,q*1.25)),Be=Nt.call==="over"?1:.8;if(xe.copy(hr).lerp(at(ee.x*.3,-ee.z*.24-40,20+ee.y*.07),Re*Be),ue.copy(Li).lerp(ee,(nn?.3:.42)*Re),ue.x=ee.x*(nn?.28:.72)*Re,Nt.call==="over"&&y>=1){let Ue=ms(rn((F-Nt.secs)/1.6,0,1));xe.lerp(at(ee.x*.16,-57,24),Ue),ue.lerp(at(ee.x*(nn?.55:.62),130,nn?24:36),Ue)}if(y>=1){let Ue=Nt.call==="over"?0:ms(rn((F-Nt.secs)/3,0,1));xe.lerp(at(ee.x*.12,-52,26),Ue*.7),ue.lerp(Li,Ue*.55),Zt.visible=Nt.call!=="over"||ee.y<1,Zt.position.set(ee.x,Math.max(.2,ee.y-.3),ee.z),Zt.scale.setScalar(1+.25*Math.sin(F*5))}if(Nt.ump&&!xt){let Ue=ms(rn((F-Nt.ump.at+1.5)/1.1,0,1))*(1-ms(rn((F-Nt.ump.at-1.9)/1.2,0,1))),[Ae,Ne]=Rt(p,45);xe.lerp(at(Ae*(nn?.7:.52),Ne*.2-26,15),Ue),ue.lerp(at(Ae,Ne,4),Ue)}xt?(M.copy(xt.E).lerp(xt.mid,.05*ms(rn(F/(Nt.secs+2),0,1))),M.y=xt.E.y,Y.copy(xt.A)):(M.lerp(xe,1-Math.exp(-$*3.2)),Y.lerp(ue,1-Math.exp(-$*4)));let vt=Nt.call==="over",et=y>=1;Ot=!!xt||!et&&!Tt.calm&&F>0,vt&&et&&!Tt.calm&&!xt&&(_.value=Math.max(.28,_.value-$*.9)),D.value=vt&&me&&!Tt.calm?Math.min(1,D.value+$*1.6):Math.max(0,D.value-$*.2),vt&&me&&!Sn&&(Sn=!0,st("WAY BACK","GONE!")),vt&&et&&!Tt.calm&&!xt&&(Cn.visible=!0,(F>xs||!Pi)&&(Pi<18&&El(F),Pi++,xs=F+(Pi<5?.1:.22)+Math.random()*.18))}else Se.length?(Ot=!1,M.set(Math.sin(C*.12)*7,(o?54:37)+Math.sin(C*.09)*2,o?124:76),Y.copy(at(0,o?66:70,5))):(Ot=!1,M.set(Math.sin(C*.12)*16,31+Math.sin(C*.09)*3,62),Y.copy(Li));if(Cn.visible){for(let q=0;q<ei;q++){let ee=F-Ki[q];if(ee>2.2||ee<-.05){Ri[q*3+1]=-999;continue}let _e=Math.exp(-$*1.5);for(let Re=0;Re<3;Re++)mi[q*3+Re]*=_e,Ri[q*3+Re]+=mi[q*3+Re]*$;mi[q*3+1]-=9*$;let me=Math.exp(-$*(ee>1.2?2.6:.35));Ci[q*3]*=me,Ci[q*3+1]*=me,Ci[q*3+2]*=me}Ii.attributes.position.needsUpdate=Ii.attributes.color.needsUpdate=!0}Se.length&&ut(Nt?Math.min(F,Nt.secs):0,C),Wt($);for(let q of Fe[1].m)q.visible=!!xt;gi();{let q=Ne=>Math.hypot(Ne.x-M.x,Ne.z-M.z),ee=Ne=>Math.atan2(Ne.y-M.y,q(Ne)),_e=Ne=>Math.atan2(Ne.x-M.x,M.z-Ne.z),me=s.fov*zt/2,Re=Math.atan(Math.tan(me)*de/ke),Be=0,vt=0;if(Nt){let Ne=Ke.position,Qe=ee(Ne)-ee(Y),Et=_e(Ne)-_e(Y),be=me*Ct*(xt?.86:.7),ct=Re*(xt?.9:nn?.6:.72);Be=rn(0,Qe-be,Qe+be),vt=Et>ct?Et-ct:Et<-ct?Et+ct:0}let et=(Ne,Qe)=>Ne+(Qe-Ne)*(1-Math.exp(-$*(Math.abs(Qe)>Math.abs(Ne)?14:Ot?.5:2)));if(je=et(je,Be),Nt){let Ne=ee(Ke.position)-ee(Y),Qe=me*Ct*.74;je=rn(je,Ne-Qe,Ne+Qe)}St=et(St,vt);let Ue=ee(Y)+je,Ae=_e(Y)+St;$t.set(M.x+Math.sin(Ae)*Math.cos(Ue)*100,M.y+Math.sin(Ue)*100,M.z-Math.cos(Ae)*Math.cos(Ue)*100)}s.position.copy(M),s.lookAt($t),s.updateMatrixWorld();{let q=me=>(xe.set(me,0,0).applyMatrix4(L.matrixWorld).project(s).x+1)/2,ee=q(-26)>S[0]&&q(26)<S[1]||o,_e=L.material.color;_e.setScalar(rn(_e.r+(ee?1:-1)*Math.max($,.016)*5,0,1))}t.render(n,s)},stop(){Vn.forEach(y=>y.geometry.dispose()),n.traverse(y=>{y.geometry?.dispose();for(let F of[].concat(y.material||[])){for(let C in F)F[C]?.isTexture&&F[C].dispose();F.dispose()}}),t.dispose()}};return Tt}return yf(P_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
