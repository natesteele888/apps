var Park3D=(()=>{var Il=Object.defineProperty;var gf=Object.getOwnPropertyDescriptor;var _f=Object.getOwnPropertyNames;var xf=Object.prototype.hasOwnProperty;var yf=(i,e)=>{for(var t in e)Il(i,t,{get:e[t],enumerable:!0})},vf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of _f(e))!xf.call(i,s)&&s!==t&&Il(i,s,{get:()=>e[s],enumerable:!(n=gf(e,s))||n.enumerable});return i};var Mf=i=>vf(Il({},"__esModule",{value:!0}),i);var N_={};yf(N_,{stadium:()=>D_});var Vh=0,gc=1,Hh=2;var ia=1,Wh=2,ar=3,Zi=0,sn=1,ht=2,_s=0,Ji=1,$n=2,_c=3,xc=4,Xh=5;var xs=100,qh=101,Yh=102,Zh=103,Jh=104,$h=200,Kh=201,Qh=202,jh=203,yc=204,vc=205,eu=206,tu=207,nu=208,iu=209,su=210,ru=211,au=212,ou=213,lu=214,Qa=0,ja=1,eo=2,Hs=3,to=4,no=5,io=6,so=7,Mc=0,cu=1,hu=2,mi=0,Sc=1,bc=2,Tc=3,sa=4,wc=5,Ac=6,Ec=7;var Rc=300,Di=301,$i=302,ra=303,aa=304,hn=1e3,li=1001,ro=1002,en=1003,Do=1004;var Cc=1005;var Rn=1006,uu=1007;var ys=1008;var Pn=1009,Ic=1010,Pc=1011,or=1012,No=1013,Kn=1014,In=1015,Qn=1016,Uo=1017,Fo=1018,vs=1020,Lc=35902,Dc=35899,Nc=1021,Uc=1022,jn=1023,ui=1026,gi=1027,Oo=1028,Bo=1029,Ki=1030,zo=1031;var Go=1033,oa=33776,la=33777,ca=33778,ha=33779,ko=35840,Vo=35841,Ho=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,Zo=37488,Jo=37489,ua=37490,$o=37491,Ko=37808,Qo=37809,jo=37810,el=37811,tl=37812,nl=37813,il=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,ul=36492,fl=36494,dl=36495,pl=36283,ml=36284,fa=36285,gl=36286;var wr=2300,ao=2301,$a=2302,rc=2303,ac=2400,oc=2401,lc=2402;var fu=3200;var _l=0,du=1,ei="",vn="srgb",Ar="srgb-linear",Er="linear",qt="srgb";var Ka=7680;var pu=519,mu=512,gu=513,_u=514,Fc=515,xu=516,yu=517,Oc=518,Bc=519,zc=35044;var Gc="300 es",kn=2e3,Ws=2001;function Sf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var bf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bf.Float16Array=Float16Array);function Tf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vu(){let i=Rr("canvas");return i.style.display="block",i}var ih={},Xs=null;function Cr(...i){let e="THREE."+i.shift();Xs?Xs("log",e,...i):console.log(e,...i)}function Mu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function yt(...i){i=Mu(i);let e="THREE."+i.shift();if(Xs)Xs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=Mu(i);let e="THREE."+i.shift();if(Xs)Xs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ci(...i){let e=i.join(" ");e in ih||(ih[e]=!0,yt(...i))}function Su(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bu={[Qa]:Qa,[eo]:io,[to]:to,[Hs]:no,[ja]:ja,[io]:eo,[so]:so,[no]:Hs},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pl=Math.PI/180,oo=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function wf(i,e){return(i%e+e)%e}function Ll(i,e,t){return(1-t)*i+t*e}function xl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],A=r[a+3];if(f!==A||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*A;p<0&&(u=-u,d=-d,g=-g,A=-A,p=-p);let _=1-o;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);_=Math.sin(_*y)/E,o=Math.sin(o*y)/E,l=l*_+u*o,c=c*_+d*o,h=h*_+g*o,f=f*_+A*o}else{l=l*_+u*o,c=c*_+d*o,h=h*_+g*o,f=f*_+A*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-o*d,e[t+2]=c*g+h*d+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new $,sh=new Tn,bt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],A=s[0],p=s[3],_=s[6],y=s[1],E=s[4],M=s[7],D=s[2],T=s[5],m=s[8];return r[0]=a*A+o*y+l*D,r[3]=a*p+o*E+l*T,r[6]=a*_+o*M+l*m,r[1]=c*A+h*y+f*D,r[4]=c*p+h*E+f*T,r[7]=c*_+h*M+f*m,r[2]=u*A+d*y+g*D,r[5]=u*p+d*E+g*T,r[8]=u*_+d*M+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=f*A,e[1]=(s*c-h*n)*A,e[2]=(o*n-s*a)*A,e[3]=u*A,e[4]=(h*t-s*l)*A,e[5]=(s*r-o*t)*A,e[6]=d*A,e[7]=(n*l-c*t)*A,e[8]=(a*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new bt,rh=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){let i={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ar]:{primaries:e,whitePoint:n,transfer:Er,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var Nt=Af();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Rr("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ef=0,qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ul(s[a].image)):r.push(Ul(s[a]))}else r=Ul(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(yt("Texture: Unable to serialize Texture."),{})}var Rf=0,Fl=new $,Cn=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=Rn,a=ys,o=jn,l=Pn,c=i.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Qi(),this.name="",this.source=new qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){yt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){yt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Rc;Cn.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],A=l[2],p=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-A)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+A)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(d+1)/2,D=(_+1)/2,T=(h+u)/4,m=(f+A)/4,b=(g+p)/4;return E>M&&E>D?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=m/n):M>D?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=b/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=m/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(f-A)*(f-A)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-A)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},co=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ir=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ho=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ct=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,g,A,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,A,p)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,A,p){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=u,_[3]=d,_[7]=g,_[11]=A,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),a=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,g=o*h,A=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-A*c,t[9]=-o*l,t[2]=A-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,A=c*f;t[0]=u+A*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=A+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,A=c*f;t[0]=u-A*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=A-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,g=o*h,A=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+A,t[1]=l*f,t[5]=A*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,A=o*c;t[0]=l*h,t[4]=A-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-A*f}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,A=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+A,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=A*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cf,e,If)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ui.crossVectors(n,Ln),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ui.crossVectors(n,Ln)),Ui.normalize(),_a.crossVectors(Ln,Ui),s[0]=Ui.x,s[4]=_a.x,s[8]=Ln.x,s[1]=Ui.y,s[5]=_a.y,s[9]=Ln.y,s[2]=Ui.z,s[6]=_a.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],A=n[6],p=n[10],_=n[14],y=n[3],E=n[7],M=n[11],D=n[15],T=s[0],m=s[4],b=s[8],X=s[12],L=s[1],ee=s[5],ae=s[9],te=s[13],he=s[2],me=s[6],ve=s[10],fe=s[14],be=s[3],B=s[7],Y=s[11],ie=s[15];return r[0]=a*T+o*L+l*he+c*be,r[4]=a*m+o*ee+l*me+c*B,r[8]=a*b+o*ae+l*ve+c*Y,r[12]=a*X+o*te+l*fe+c*ie,r[1]=h*T+f*L+u*he+d*be,r[5]=h*m+f*ee+u*me+d*B,r[9]=h*b+f*ae+u*ve+d*Y,r[13]=h*X+f*te+u*fe+d*ie,r[2]=g*T+A*L+p*he+_*be,r[6]=g*m+A*ee+p*me+_*B,r[10]=g*b+A*ae+p*ve+_*Y,r[14]=g*X+A*te+p*fe+_*ie,r[3]=y*T+E*L+M*he+D*be,r[7]=y*m+E*ee+M*me+D*B,r[11]=y*b+E*ae+M*ve+D*Y,r[15]=y*X+E*te+M*fe+D*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],A=e[7],p=e[11],_=e[15],y=l*d-c*u,E=o*d-c*f,M=o*u-l*f,D=a*d-c*h,T=a*u-l*h,m=a*f-o*h;return t*(A*y-p*E+_*M)-n*(g*y-p*D+_*T)+s*(g*E-A*D+_*m)-r*(g*M-A*T+p*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],A=e[13],p=e[14],_=e[15],y=t*o-n*a,E=t*l-s*a,M=t*c-r*a,D=n*l-s*o,T=n*c-r*o,m=s*c-r*l,b=h*A-f*g,X=h*p-u*g,L=h*_-d*g,ee=f*p-u*A,ae=f*_-d*A,te=u*_-d*p,he=y*te-E*ae+M*ee+D*L-T*X+m*b;if(he===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let me=1/he;return e[0]=(o*te-l*ae+c*ee)*me,e[1]=(s*ae-n*te-r*ee)*me,e[2]=(A*m-p*T+_*D)*me,e[3]=(u*T-f*m-d*D)*me,e[4]=(l*L-a*te-c*X)*me,e[5]=(t*te-s*L+r*X)*me,e[6]=(p*M-g*m-_*E)*me,e[7]=(h*m-u*M+d*E)*me,e[8]=(a*ae-o*L+c*b)*me,e[9]=(n*L-t*ae-r*b)*me,e[10]=(g*T-A*M+_*y)*me,e[11]=(f*M-h*T-d*y)*me,e[12]=(o*X-a*ee-l*b)*me,e[13]=(t*ee-n*X+s*b)*me,e[14]=(A*E-g*D-p*y)*me,e[15]=(h*D-f*E+u*y)*me,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,A=a*h,p=a*f,_=o*f,y=l*c,E=l*h,M=l*f,D=n.x,T=n.y,m=n.z;return s[0]=(1-(A+_))*D,s[1]=(d+M)*D,s[2]=(g-E)*D,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(u+_))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(g+E)*m,s[9]=(p-y)*m,s[10]=(1-(u+A))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,f=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,t.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,A;if(l)g=r/(a-r),A=a*r/(a-r);else if(o===kn)g=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Ws)g=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,A;if(l)g=1/(a-r),A=a/(a-r);else if(o===kn)g=-2/(a-r),A=-(a+r)/(a-r);else if(o===Ws)g=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ws=new $,qn=new Ct,Cf=new $(0,0,0),If=new $(1,1,1),Ui=new $,_a=new $,Ln=new $,oh=new Ct,lh=new Tn,Ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lh.setFromEuler(this),this.setFromQuaternion(lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pf=0,ch=new $,As=new Tn,Ti=new Ct,xa=new $,dr=new $,Lf=new $,Df=new Tn,hh=new $(1,0,0),uh=new $(0,1,0),fh=new $(0,0,1),dh={type:"added"},Nf={type:"removed"},Es={type:"childadded",child:null},Ol={type:"childremoved",child:null},Bl=!0,zl=!0,un=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new Ii,n=new Tn,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new bt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=Bl,this.matrixWorldAutoUpdate=zl,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(hh,e)}rotateY(e){return this.rotateOnAxis(uh,e)}rotateZ(e){return this.rotateOnAxis(fh,e)}translateOnAxis(e,t){return ch.copy(e).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hh,e)}translateY(e){return this.translateOnAxis(uh,e)}translateZ(e){return this.translateOnAxis(fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(dr,xa,this.up):Ti.lookAt(xa,dr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),As.setFromRotationMatrix(Ti),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dh),Es.child=e,this.dispatchEvent(Es),Es.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nf),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dh),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,Lf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl=e}};un.DEFAULT_UP=new $(0,1,0);var ln=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uf={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let p=t.getJointPose(A,n),_=this._getHandJoint(c,A);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function Gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Nt.workingColorSpace){if(e=wf(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gl(a,r,e+1/3),this.g=Gl(a,r,e),this.b=Gl(a,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&yt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:yt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);yt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let n=Au[e.toLowerCase()];return n!==void 0?this.setHex(n,t):yt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return Nt.workingToColorSpace(bn.copy(this),e),Math.round(Lt(bn.r*255,0,255))*65536+Math.round(Lt(bn.g*255,0,255))*256+Math.round(Lt(bn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=vn){Nt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(ss),Yn.s===0&&(Yn.h=ss.h),ss.s===0&&(ss.h=Yn.h);let n=Ll(Yn.h,ss.h,t),s=Ll(Yn.s,ss.s,t),r=Ll(Yn.l,ss.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new lt;lt.NAMES=Au;var Zs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new lt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Lr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new $,wi=new $,kl=new $,Ai=new $,Rs=new $,Cs=new $,ph=new $,Vl=new $,Hl=new $,Wl=new $,Xl=new Jt,ql=new Jt,Yl=new Jt,Js=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),wi.subVectors(n,t),kl.subVectors(e,t);let a=Zn.dot(Zn),o=Zn.dot(wi),l=Zn.dot(kl),c=wi.dot(wi),h=wi.dot(kl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,n),Yl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xl,r.x),a.addScaledVector(ql,r.y),a.addScaledVector(Yl,r.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),wi.subVectors(e,t),Zn.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Zn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,n),Cs.subVectors(r,n),Vl.subVectors(e,n);let l=Rs.dot(Vl),c=Cs.dot(Vl);if(l<=0&&c<=0)return t.copy(n);Hl.subVectors(e,s);let h=Rs.dot(Hl),f=Cs.dot(Hl);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Rs,a);Wl.subVectors(e,r);let d=Rs.dot(Wl),g=Cs.dot(Wl);if(g>=0&&d<=g)return t.copy(r);let A=d*c-l*g;if(A<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Cs,o);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return ph.subVectors(r,s),o=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(ph,o);let _=1/(p+A+u);return a=A*_,o=u*_,t.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pr),va.subVectors(this.max,pr),Is.subVectors(e.a,pr),Ps.subVectors(e.b,pr),Ls.subVectors(e.c,pr),!Zl(Ff,Is,Ps,Ls,va)))return!1;Fi.subVectors(Ps,Is),Oi.subVectors(Ls,Ps),rs.subVectors(Is,Ls);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-rs.z,rs.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,rs.z,0,-rs.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-rs.y,rs.x,0];return Zl(t,Is,Ps,Ls,va)?(Ma.crossVectors(Fi,Oi),t=[Ma.x,Ma.y,Ma.z],Zl(t,Is,Ps,Ls,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new $,new $,new $,new $,new $,new $,new $,new $],Jn=new $,ya=new di,Is=new $,Ps=new $,Ls=new $,Fi=new $,Oi=new $,rs=new $,pr=new $,va=new $,Ma=new $,as=new $,Ff=[1,0,0,0,1,0,0,0,1];function Zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){as.fromArray(i,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=e.dot(as),c=t.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var on=new $,Sa=new Ne,Of=0,xn=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?yl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wu(e,this.array)}};var $s=class extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bf=new di,mr=new $,Jl=new $,Pi=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(Jl)),this.expandByPoint(mr.copy(e.center).sub(Jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zf=0,Gn=new Ct,$l=new un,Ds=new $,Dn=new di,gr=new di,ai=new $,ba=new $,Ta=new $,Yt=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sf(e)?Ks:$s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ba.addVectors(this.boundingBox.min,Dn.min),Ta.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(ba),this.boundingBox.expandByPoint(Ta)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(ba.addVectors(Dn.min,gr.min),Ta.addVectors(Dn.max,gr.max),Dn.expandByPoint(ba),Dn.expandByPoint(Ta)):(Dn.expandByPoint(gr.min),Dn.expandByPoint(gr.max))}Dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ai.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ai));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ai.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(e,c),ai.add(Ds)),s=Math.max(s,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let X=0;X<n.count;X++)o[X]=new $,l[X]=new $;let h=new $,f=new $,u=new $,d=new Ne,g=new Ne,A=new Ne,p=new $,_=new $;function y(X,L,ee){c[X]=c[L]=c[ee]=1,h.fromBufferAttribute(n,X),f.fromBufferAttribute(n,L),u.fromBufferAttribute(n,ee),d.fromBufferAttribute(r,X),g.fromBufferAttribute(r,L),A.fromBufferAttribute(r,ee),f.sub(h),u.sub(h),g.sub(d),A.sub(d);let ae=1/(g.x*A.y-A.x*g.y);isFinite(ae)&&(p.copy(f).multiplyScalar(A.y).addScaledVector(u,-g.y).multiplyScalar(ae),_.copy(u).multiplyScalar(g.x).addScaledVector(f,-A.x).multiplyScalar(ae),o[X].add(p),o[L].add(p),o[ee].add(p),l[X].add(_),l[L].add(_),l[ee].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let X=0,L=E.length;X<L;++X){let ee=E[X],ae=ee.start,te=ee.count;for(let he=ae,me=Math.min(e.count,ae+te);he<me;he+=3)y(e.getX(he+0),e.getX(he+1),e.getX(he+2))}let M=new $,D=new $,T=new $,m=new $;function b(X){T.fromBufferAttribute(s,X),m.copy(T);let L=o[X];M.copy(L),M.sub(T.multiplyScalar(T.dot(L))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),D.crossVectors(m,L);let ae=D.dot(l[X])<0?-1:1;a.setXYZW(X,M.x,M.y,M.z,ae)}for(let X=0,L=n.count;X<L;++X)c[X]&&b(X);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new $,r=new $,a=new $,o=new $,l=new $,c=new $,h=new $,f=new $;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),A=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ai.fromBufferAttribute(e,t),ai.normalize(),e.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let A=0,p=l.length;A<p;A++){o.isInterleavedBufferAttribute?d=l[A]*o.data.stride+o.offset:d=l[A]*h;for(let _=0;_<h;_++)u[g++]=c[d++]}return new xn(u,h,f)}if(this.index===null)return yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zc,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var An=new $,Qs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?yl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wu(e,this.data.array)}},Kl=new $,Gf=new $,kf=new bt,Nn=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kl.subVectors(n,t).cross(Gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kf.getNormalMatrix(e),s=this.coplanarPoint(Kl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vf=0,pi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Ji,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=vc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){yt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){yt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zi=class extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ns,_r=new $,Us=new $,Fs=new $,Os=new Ne,xr=new Ne,Eu=new Ct,wa=new $,yr=new $,Aa=new $,gh=new Ne,Ql=new Ne,_h=new Ne,cs=class extends un{constructor(e=new zi){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dr(t,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new Qs(n,3,0,!1)),Ns.setAttribute("uv",new Qs(n,2,3,!1))}this.geometry=Ns,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),Eu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ea(wa.set(-.5,-.5,0),Fs,a,Us,s,r),Ea(yr.set(.5,-.5,0),Fs,a,Us,s,r),Ea(Aa.set(.5,.5,0),Fs,a,Us,s,r),gh.set(0,0),Ql.set(1,0),_h.set(1,1);let o=e.ray.intersectTriangle(wa,yr,Aa,!1,_r);if(o===null&&(Ea(yr.set(-.5,.5,0),Fs,a,Us,s,r),Ql.set(0,1),o=e.ray.intersectTriangle(wa,Aa,yr,!1,_r),o===null))return;let l=e.ray.origin.distanceTo(_r);l<e.near||l>e.far||t.push({distance:l,point:_r.clone(),uv:Js.getInterpolation(_r,wa,yr,Aa,gh,Ql,_h,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ea(i,e,t,n,s,r){Os.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(xr.x=r*Os.x-s*Os.y,xr.y=s*Os.x+r*Os.y):xr.copy(Os),i.copy(e),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4(Eu)}var Ri=new $,jl=new $,Ra=new $,Ca=new $,Nr=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jl.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Ca.copy(this.origin).sub(jl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ra),o=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let A=1/h;f*=A,u*=A,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jl).addScaledVector(Ra,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,g=t.x-a.x,A=t.y-a.y,p=t.z-a.z,_=n.x-a.x,y=n.y-a.y,E=n.z-a.z,M=Math.abs(l),D=Math.abs(c),T=Math.abs(h),m,b,X,L,ee,ae,te,he,me,ve,fe,be;if(M>=D&&M>=T?(X=l,ae=f,me=g,be=_,l>=0?(m=c,b=h,L=u,ee=d,te=A,he=p,ve=y,fe=E):(m=h,b=c,L=d,ee=u,te=p,he=A,ve=E,fe=y)):D>=T?(X=c,ae=u,me=A,be=y,c>=0?(m=h,b=l,L=d,ee=f,te=p,he=g,ve=E,fe=_):(m=l,b=h,L=f,ee=d,te=g,he=p,ve=_,fe=E)):(X=h,ae=d,me=p,be=E,h>=0?(m=l,b=c,L=f,ee=u,te=g,he=A,ve=_,fe=y):(m=c,b=l,L=u,ee=f,te=A,he=g,ve=y,fe=_)),X===0)return null;let B=m/X,Y=b/X,ie=1/X,K=L-B*ae,xe=ee-Y*ae,z=te-B*me,I=he-Y*me,R=ve-B*be,N=fe-Y*be,v=R*I-N*z,C=K*N-xe*R,G=z*xe-I*K;if(s){if(v<0||C<0||G<0)return null}else if((v<0||C<0||G<0)&&(v>0||C>0||G>0))return null;let se=v+C+G;if(se===0)return null;let V=ie*(v*ae+C*me+G*be);return(se>0?V<0:V>0)?null:this.at(V/se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xh=new Ct,os=new Nr,Ia=new Pi,yh=new $,Pa=new $,La=new $,Da=new $,vh=new $,Mh=new $,Sh=new $,Na=new Ne,Ua=new Ne,Fa=new Ne,ec=new Jt,Oa=new Jt,bh=new $,Ba=new $,ft=class extends un{constructor(e=new Yt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Oa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(ec.fromBufferAttribute(a[c],t),o?Oa.addScaledVector(ec,f):Oa.addScaledVector(ec.sub(n),f))}n.add(Oa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(Ia.containsPoint(os.origin)===!1&&(os.intersectSphere(Ia,yh)===null||os.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(xh.copy(r).invert(),os.copy(e.ray).applyMatrix4(xh),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let p=u[g],_=a[p.materialIndex],y=Math.max(p.start,d.start),E=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,D=E;M<D;M+=3){let T=o.getX(M),m=o.getX(M+1),b=o.getX(M+2);s=za(this,_,e,n,c,h,f,T,m,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(o.count,d.start+d.count);for(let p=g,_=A;p<_;p+=3){let y=o.getX(p),E=o.getX(p+1),M=o.getX(p+2);s=za(this,a,e,n,c,h,f,y,E,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let p=u[g],_=a[p.materialIndex],y=Math.max(p.start,d.start),E=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,D=E;M<D;M+=3){let T=M,m=M+1,b=M+2;s=za(this,_,e,n,c,h,f,T,m,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(l.count,d.start+d.count);for(let p=g,_=A;p<_;p+=3){let y=p,E=p+1,M=p+2;s=za(this,a,e,n,c,h,f,y,E,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Hf(i,e,t,n,s,r,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Zi,o),l===null)return null;Ba.copy(o),Ba.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ba);return c<t.near||c>t.far?null:{distance:c,point:Ba.clone(),object:i}}function za(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Pa),i.getVertexAttribute("position",l,La),i.getVertexAttribute("position",c,Da);let h=Hf(i,e,t,n,Pa,La,Da,bh);if(h){let f=new $;Js.getBarycoord(bh,Pa,La,Da,f),s&&(i.getVertexAttribute("uv",o,Na),i.getVertexAttribute("uv",l,Ua),i.getVertexAttribute("uv",c,Fa),h.uv=new Ne().addScaledVector(Na,f.x).addScaledVector(Ua,f.y).addScaledVector(Fa,f.z)),r&&(i.getVertexAttribute("uv1",o,Na),i.getVertexAttribute("uv1",l,Ua),i.getVertexAttribute("uv1",c,Fa),h.uv1=new Ne().addScaledVector(Na,f.x).addScaledVector(Ua,f.y).addScaledVector(Fa,f.z)),a&&(i.getVertexAttribute("normal",o,vh),i.getVertexAttribute("normal",l,Mh),i.getVertexAttribute("normal",c,Sh),h.normal=new $().addScaledVector(vh,f.x).addScaledVector(Mh,f.y).addScaledVector(Sh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new $,materialIndex:0};Js.getNormal(Pa,La,Da,u.normal),h.face=u,h.barycoord=f}return h}var Ur=class extends Cn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=en,h=en,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var js=class extends xn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bs=new Ct,Th=new Ct,Ga=[],wh=new di,Wf=new Ct,vr=new ft,Mr=new Pi,Fn=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),wh.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),Mr.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),e.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),Th.multiplyMatrices(n,Bs),vr.matrixWorld=Th,vr.raycast(e,Ga);for(let a=0,o=Ga.length;a<o;a++){let l=Ga[a];l.instanceId=r,l.object=this,t.push(l)}Ga.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,Oo,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ls=new Pi,Xf=new Ne(.5,.5),ka=new $,Gi=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],A=r[9],p=r[10],_=r[11],y=r[12],E=r[13],M=r[14],D=r[15];if(s[0].setComponents(c-a,d-h,_-g,D-y).normalize(),s[1].setComponents(c+a,d+h,_+g,D+y).normalize(),s[2].setComponents(c+o,d+f,_+A,D+E).normalize(),s[3].setComponents(c-o,d-f,_-A,D-E).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,_-p,D-M).normalize();else if(s[4].setComponents(c-l,d-u,_-p,D-M).normalize(),t===kn)s[5].setComponents(c+l,d+u,_+p,D+M).normalize();else if(t===Ws)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=Xf.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ka.x=s.normal.x>0?e.max.x:e.min.x,ka.y=s.normal.y>0?e.max.y:e.min.y,ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ah=new Ct,uo=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ah.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(Ah,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Gi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ki=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eh=new Ct,cc=new Nr,Va=new Pi,Ha=new $,hs=class extends un{constructor(e=new Yt,t=new ki){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;Eh.copy(s).invert(),cc.copy(e.ray).applyMatrix4(Eh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,A=d;g<A;g++){let p=c.getX(g);Ha.fromBufferAttribute(f,p),Rh(Ha,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,A=d;g<A;g++)Ha.fromBufferAttribute(f,g),Rh(Ha,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rh(i,e,t,n,s,r,a){let o=cc.distanceSqToPoint(i);if(o<t){let l=new $;cc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Fr=class extends Cn{constructor(e=[],t=Di,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},er=class extends Cn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends Cn{constructor(e,t,n=Kn,s,r,a,o=en,l=en,c,h=ui,f=1){if(h!==ui&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Or=class extends Li{constructor(e,t=Kn,n=Di,s,r,a=en,o=en,l,c=ui){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Br=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},kt=class i extends Yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(f,2));function g(A,p,_,y,E,M,D,T,m,b,X){let L=M/m,ee=D/b,ae=M/2,te=D/2,he=T/2,me=m+1,ve=b+1,fe=0,be=0,B=new $;for(let Y=0;Y<ve;Y++){let ie=Y*ee-te;for(let K=0;K<me;K++){let xe=K*L-ae;B[A]=xe*y,B[p]=ie*E,B[_]=he,c.push(B.x,B.y,B.z),B[A]=0,B[p]=0,B[_]=T>0?1:-1,h.push(B.x,B.y,B.z),f.push(K/m),f.push(1-Y/b),fe+=1}}for(let Y=0;Y<b;Y++)for(let ie=0;ie<m;ie++){let K=u+ie+me*Y,xe=u+ie+me*(Y+1),z=u+(ie+1)+me*(Y+1),I=u+(ie+1)+me*Y;l.push(K,xe,I),l.push(xe,z,I),be+=6}o.addGroup(d,be,X),d+=be,u+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Vi=class i extends Yt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,g=n*2+r,A=s+1,p=new $,_=new $;for(let y=0;y<=g;y++){let E=0,M=0,D=0,T=0;if(y<=n){let X=y/n,L=X*Math.PI/2;M=-h-e*Math.cos(L),D=e*Math.sin(L),T=-e*Math.cos(L),E=X*f}else if(y<=n+r){let X=(y-n)/r;M=-h+X*t,D=e,T=0,E=f+X*u}else{let X=(y-n-r)/n,L=X*Math.PI/2;M=h+e*Math.sin(L),D=e*Math.cos(L),T=e*Math.sin(L),E=f+u+X*f}let m=Math.max(0,Math.min(1,E/d)),b=0;y===0?b=-.5/s:y===g&&(b=.5/s);for(let X=0;X<=s;X++){let L=X/s,ee=L*Math.PI*2,ae=Math.sin(ee),te=Math.cos(ee);_.x=-D*te,_.y=M,_.z=D*ae,o.push(_.x,_.y,_.z),p.set(-D*te,T,D*ae),p.normalize(),l.push(p.x,p.y,p.z),c.push(L+b,m)}if(y>0){let X=(y-1)*A;for(let L=0;L<s;L++){let ee=X+L,ae=X+L+1,te=y*A+L,he=y*A+L+1;a.push(ee,ae,te),a.push(ae,he,te)}}}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},us=class i extends Yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new $,h=new Ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bt=class i extends Yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,A=[],p=n/2,_=0;y(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2));function y(){let M=new $,D=new $,T=0,m=(t-e)/n;for(let b=0;b<=r;b++){let X=[],L=b/r,ee=L*(t-e)+e;for(let ae=0;ae<=s;ae++){let te=ae/s,he=te*l+o,me=Math.sin(he),ve=Math.cos(he);D.x=ee*me,D.y=-L*n+p,D.z=ee*ve,f.push(D.x,D.y,D.z),M.set(me,m,ve).normalize(),u.push(M.x,M.y,M.z),d.push(te,1-L),X.push(g++)}A.push(X)}for(let b=0;b<s;b++)for(let X=0;X<r;X++){let L=A[X][b],ee=A[X+1][b],ae=A[X+1][b+1],te=A[X][b+1];(e>0||X!==0)&&(h.push(L,ee,te),T+=3),(t>0||X!==r-1)&&(h.push(ee,ae,te),T+=3)}c.addGroup(_,T,0),_+=T}function E(M){let D=g,T=new Ne,m=new $,b=0,X=M===!0?e:t,L=M===!0?1:-1;for(let ae=1;ae<=s;ae++)f.push(0,p*L,0),u.push(0,L,0),d.push(.5,.5),g++;let ee=g;for(let ae=0;ae<=s;ae++){let he=ae/s*l+o,me=Math.cos(he),ve=Math.sin(he);m.x=X*ve,m.y=p*L,m.z=X*me,f.push(m.x,m.y,m.z),u.push(0,L,0),T.x=me*.5+.5,T.y=ve*.5*L+.5,d.push(T.x,T.y),g++}for(let ae=0;ae<s;ae++){let te=D+ae,he=ee+ae;M===!0?h.push(he,he+1,te):h.push(he+1,he,te),b+=3}c.addGroup(_,b,M===!0?1:2),_+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fs=class i extends Bt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zr=class i extends Yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new $,M=new $,D=new $;for(let T=0;T<t.length;T+=3)d(t[T+0],E),d(t[T+1],M),d(t[T+2],D),l(E,M,D,y)}function l(y,E,M,D){let T=D+1,m=[];for(let b=0;b<=T;b++){m[b]=[];let X=y.clone().lerp(M,b/T),L=E.clone().lerp(M,b/T),ee=T-b;for(let ae=0;ae<=ee;ae++)ae===0&&b===T?m[b][ae]=X:m[b][ae]=X.clone().lerp(L,ae/ee)}for(let b=0;b<T;b++)for(let X=0;X<2*(T-b)-1;X++){let L=Math.floor(X/2);X%2===0?(u(m[b][L+1]),u(m[b+1][L]),u(m[b][L])):(u(m[b][L+1]),u(m[b+1][L+1]),u(m[b+1][L]))}}function c(y){let E=new $;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(y),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let y=new $;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let M=p(y)/2/Math.PI+.5,D=_(y)/Math.PI+.5;a.push(M,1-D)}g(),f()}function f(){for(let y=0;y<a.length;y+=6){let E=a[y+0],M=a[y+2],D=a[y+4],T=Math.max(E,M,D),m=Math.min(E,M,D);T>.9&&m<.1&&(E<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),D<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,E){let M=y*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function g(){let y=new $,E=new $,M=new $,D=new $,T=new Ne,m=new Ne,b=new Ne;for(let X=0,L=0;X<r.length;X+=9,L+=6){y.set(r[X+0],r[X+1],r[X+2]),E.set(r[X+3],r[X+4],r[X+5]),M.set(r[X+6],r[X+7],r[X+8]),T.set(a[L+0],a[L+1]),m.set(a[L+2],a[L+3]),b.set(a[L+4],a[L+5]),D.copy(y).add(E).add(M).divideScalar(3);let ee=p(D);A(T,L+0,y,ee),A(m,L+2,E,ee),A(b,L+4,M,ee)}}function A(y,E,M,D){D<0&&y.x===1&&(a[E]=y.x-1),M.x===0&&M.z===0&&(a[E]=D/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},ds=class i extends zr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){yt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ne:new $);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new $,s=[],r=[],a=[],o=new $,l=new Ct;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new $)}r[0]=new $,a[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends On{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fo=class extends tr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function kc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ch=new $,Ih=new $,tc=new kc,nc=new kc,ic=new kc,Hi=class extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ih.subVectors(s[0],s[1]).add(s[0]),c=Ih);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ch.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ch),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),A=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);A<1e-4&&(A=1),g<1e-4&&(g=A),p<1e-4&&(p=A),tc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,A,p),nc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,A,p),ic.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,A,p)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),nc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ic.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(tc.calc(l),nc.calc(l),ic.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ph(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function qf(i,e){let t=1-i;return t*t*e}function Yf(i,e){return 2*(1-i)*i*e}function Zf(i,e){return i*i*e}function br(i,e,t,n){return qf(i,e)+Yf(i,t)+Zf(i,n)}function Jf(i,e){let t=1-i;return t*t*t*e}function $f(i,e){let t=1-i;return 3*t*t*i*e}function Kf(i,e){return 3*(1-i)*i*i*e}function Qf(i,e){return i*i*i*e}function Tr(i,e,t,n,s){return Jf(i,e)+$f(i,t)+Kf(i,n)+Qf(i,s)}var Gr=class extends On{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(e,s.x,r.x,a.x,o.x),Tr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},po=class extends On{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(e,s.x,r.x,a.x,o.x),Tr(e,s.y,r.y,a.y,o.y),Tr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kr=class extends On{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends On{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends On{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(br(e,s.x,r.x,a.x),br(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hr=class extends On{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(br(e,s.x,r.x,a.x),br(e,s.y,r.y,a.y),br(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ph(o,l.x,c.x,h.x,f.x),Ph(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},go=Object.freeze({__proto__:null,ArcCurve:fo,CatmullRomCurve3:Hi,CubicBezierCurve:Gr,CubicBezierCurve3:po,EllipseCurve:tr,LineCurve:kr,LineCurve3:mo,QuadraticBezierCurve:Vr,QuadraticBezierCurve3:Hr,SplineCurve:Wr}),_o=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new go[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xr=class extends _o{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new kr(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vr(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Gr(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s),new Ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new tr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wi=class extends Xr{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xr().fromJSON(s))}return this}};function jf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ru(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=sd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return qr(r,a,t,o,l,c,0),a}function Ru(i,e,t,n,s){let r;if(s===md(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Lh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Lh(a/n|0,i[a],i[a+1],r);return r&&nr(r,r.next)&&(Zr(r),r=r.next),r}function ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(nr(t,t.next)||jt(t.prev,t,t.next)===0)){if(Zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&cd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?td(i,n,s,r):ed(i)){e.push(l.i,i.i,c.i),Zr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=nd(ps(i),e),qr(i,e,t,n,s,r,2)):a===2&&id(i,e,t,n,s,r):qr(ps(i),e,t,n,s,r,1);break}}}function ed(i){let e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Sr(s,o,r,l,a,c,g.x,g.y)&&jt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function td(i,e,t,n){let s=i.prev,r=i,a=i.next;if(jt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),A=Math.max(o,l,c),p=Math.max(h,f,u),_=hc(d,g,e,t,n),y=hc(A,p,e,t,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=_&&M&&M.z<=y;){if(E.x>=d&&E.x<=A&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Sr(o,h,l,f,c,u,E.x,E.y)&&jt(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=A&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Sr(o,h,l,f,c,u,M.x,M.y)&&jt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=_;){if(E.x>=d&&E.x<=A&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Sr(o,h,l,f,c,u,E.x,E.y)&&jt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=A&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Sr(o,h,l,f,c,u,M.x,M.y)&&jt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function nd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!nr(n,s)&&Iu(n,t,t.next,s)&&Yr(n,s)&&Yr(s,n)&&(e.push(n.i,t.i,s.i),Zr(t),Zr(t.next),t=i=s),t=t.next}while(t!==i);return ps(t)}function id(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fd(a,o)){let l=Pu(a,o);a=ps(a,a.next),l=ps(l,l.next),qr(a,e,t,n,s,r,0),qr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function sd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ru(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ud(c))}s.sort(rd);for(let r=0;r<s.length;r++)t=ad(s[r],t);return t}function rd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ad(i,e){let t=od(i,e);if(!t)return e;let n=Pu(t,i);return ps(n,n.next),ps(t,t.next)}function od(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(nr(i,t))return t;do{if(nr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Cu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Yr(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&ld(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function ld(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function cd(i,e,t,n){let s=i;do s.z===0&&(s.z=hc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hd(s)}function hd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function hc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ud(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Cu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Sr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Cu(i,e,t,n,s,r,a,o)}function fd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dd(i,e)&&(Yr(i,e)&&Yr(e,i)&&pd(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||nr(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function nr(i,e){return i.x===e.x&&i.y===e.y}function Iu(i,e,t,n){let s=Xa(jt(i,e,t)),r=Xa(jt(i,e,n)),a=Xa(jt(t,n,i)),o=Xa(jt(t,n,e));return!!(s!==r&&a!==o||s===0&&Wa(i,t,e)||r===0&&Wa(i,n,e)||a===0&&Wa(t,i,n)||o===0&&Wa(t,e,n))}function Wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xa(i){return i>0?1:i<0?-1:0}function dd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Iu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yr(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function pd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pu(i,e){let t=uc(i.i,i.x,i.y),n=uc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Lh(i,e,t,n){let s=uc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function md(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var fc=class{static triangulate(e,t,n=2){return jf(e,t,n)}},hi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Dh(e),Nh(n,e);let a=e.length;t.forEach(Dh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Nh(n,t[l]);let o=fc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Dh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jr=class i extends Yt{constructor(e=new Wi([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:gd,E,M=!1,D,T,m,b;if(_){E=_.getSpacedPoints(h),M=!0,u=!1;let O=_.isCatmullRomCurve3?_.closed:!1;D=_.computeFrenetFrames(h,O),T=new $,m=new $,b=new $}u||(p=0,d=0,g=0,A=0);let X=o.extractPoints(c),L=X.shape,ee=X.holes;!hi.isClockWise(L)&&(L=L.reverse());for(let O=0,H=ee.length;O<H;O++){let P=ee[O];hi.isClockWise(P)&&(ee[O]=P.reverse())}function te(O){let P=10000000000000001e-36,q=O[0];for(let Q=1;Q<=O.length;Q++){let le=Q%O.length,ce=O[le],Se=ce.x-q.x,Ie=ce.y-q.y,ze=Se*Se+Ie*Ie,W=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(q.x),Math.abs(q.y)),ct=P*W*W;if(ze<=ct){O.splice(le,1),Q--;continue}q=ce}}te(L),ee.forEach(te);let he=ee.length,me=L;for(let O=0;O<he;O++){let H=ee[O];L=L.concat(H)}function ve(O,H,P){return H||_t("ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(H,P)}let fe=L.length;function be(O,H,P){let q,Q,le,ce=O.x-H.x,Se=O.y-H.y,Ie=P.x-O.x,ze=P.y-O.y,W=ce*ce+Se*Se,ct=ce*ze-Se*Ie;if(Math.abs(ct)>Number.EPSILON){let it=Math.sqrt(W),zt=Math.sqrt(Ie*Ie+ze*ze),Ge=H.x-Se/it,Ut=H.y+ce/it,st=P.x-ze/zt,pt=P.y+Ie/zt,F=((st-Ge)*ze-(pt-Ut)*Ie)/(ce*ze-Se*Ie);q=Ge+ce*F-O.x,Q=Ut+Se*F-O.y;let S=q*q+Q*Q;if(S<=2)return new Ne(q,Q);le=Math.sqrt(S/2)}else{let it=!1;ce>Number.EPSILON?Ie>Number.EPSILON&&(it=!0):ce<-Number.EPSILON?Ie<-Number.EPSILON&&(it=!0):Math.sign(Se)===Math.sign(ze)&&(it=!0),it?(q=-Se,Q=ce,le=Math.sqrt(W)):(q=ce,Q=Se,le=Math.sqrt(W/2))}return new Ne(q/le,Q/le)}let B=[];for(let O=0,H=me.length,P=H-1,q=O+1;O<H;O++,P++,q++)P===H&&(P=0),q===H&&(q=0),B[O]=be(me[O],me[P],me[q]);let Y=[],ie,K=B.concat();for(let O=0,H=he;O<H;O++){let P=ee[O];ie=[];for(let q=0,Q=P.length,le=Q-1,ce=q+1;q<Q;q++,le++,ce++)le===Q&&(le=0),ce===Q&&(ce=0),ie[q]=be(P[q],P[le],P[ce]);Y.push(ie),K=K.concat(ie)}let xe;if(p===0)xe=hi.triangulateShape(me,ee);else{let O=[],H=[];for(let P=0;P<p;P++){let q=P/p,Q=d*Math.cos(q*Math.PI/2),le=g*Math.sin(q*Math.PI/2)+A;for(let ce=0,Se=me.length;ce<Se;ce++){let Ie=ve(me[ce],B[ce],le);C(Ie.x,Ie.y,-Q),q===0&&O.push(Ie)}for(let ce=0,Se=he;ce<Se;ce++){let Ie=ee[ce];ie=Y[ce];let ze=[];for(let W=0,ct=Ie.length;W<ct;W++){let it=ve(Ie[W],ie[W],le);C(it.x,it.y,-Q),q===0&&ze.push(it)}q===0&&H.push(ze)}}xe=hi.triangulateShape(O,H)}let z=xe.length,I=g+A;for(let O=0;O<fe;O++){let H=u?ve(L[O],K[O],I):L[O];M?(m.copy(D.normals[0]).multiplyScalar(H.x),T.copy(D.binormals[0]).multiplyScalar(H.y),b.copy(E[0]).add(m).add(T),C(b.x,b.y,b.z)):C(H.x,H.y,0)}for(let O=1;O<=h;O++)for(let H=0;H<fe;H++){let P=u?ve(L[H],K[H],I):L[H];M?(m.copy(D.normals[O]).multiplyScalar(P.x),T.copy(D.binormals[O]).multiplyScalar(P.y),b.copy(E[O]).add(m).add(T),C(b.x,b.y,b.z)):C(P.x,P.y,f/h*O)}for(let O=p-1;O>=0;O--){let H=O/p,P=d*Math.cos(H*Math.PI/2),q=g*Math.sin(H*Math.PI/2)+A;for(let Q=0,le=me.length;Q<le;Q++){let ce=ve(me[Q],B[Q],q);C(ce.x,ce.y,f+P)}for(let Q=0,le=ee.length;Q<le;Q++){let ce=ee[Q];ie=Y[Q];for(let Se=0,Ie=ce.length;Se<Ie;Se++){let ze=ve(ce[Se],ie[Se],q);M?C(ze.x,ze.y+E[h-1].y,E[h-1].x+P):C(ze.x,ze.y,f+P)}}}R(),N();function R(){let O=s.length/3;if(u){let H=0,P=fe*H;for(let q=0;q<z;q++){let Q=xe[q];G(Q[2]+P,Q[1]+P,Q[0]+P)}H=h+p*2,P=fe*H;for(let q=0;q<z;q++){let Q=xe[q];G(Q[0]+P,Q[1]+P,Q[2]+P)}}else{for(let H=0;H<z;H++){let P=xe[H];G(P[2],P[1],P[0])}for(let H=0;H<z;H++){let P=xe[H];G(P[0]+fe*h,P[1]+fe*h,P[2]+fe*h)}}n.addGroup(O,s.length/3-O,0)}function N(){let O=s.length/3,H=0;v(me,H),H+=me.length;for(let P=0,q=ee.length;P<q;P++){let Q=ee[P];v(Q,H),H+=Q.length}n.addGroup(O,s.length/3-O,1)}function v(O,H){let P=O.length;for(;--P>=0;){let q=P,Q=P-1;Q<0&&(Q=O.length-1);for(let le=0,ce=h+p*2;le<ce;le++){let Se=fe*le,Ie=fe*(le+1),ze=H+q+Se,W=H+Q+Se,ct=H+Q+Ie,it=H+q+Ie;se(ze,W,ct,it)}}}function C(O,H,P){l.push(O),l.push(H),l.push(P)}function G(O,H,P){V(O),V(H),V(P);let q=s.length/3,Q=y.generateTopUV(n,s,q-3,q-2,q-1);Z(Q[0]),Z(Q[1]),Z(Q[2])}function se(O,H,P,q){V(O),V(H),V(q),V(H),V(P),V(q);let Q=s.length/3,le=y.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Z(le[0]),Z(le[1]),Z(le[3]),Z(le[1]),Z(le[2]),Z(le[3])}function V(O){s.push(l[O*3+0]),s.push(l[O*3+1]),s.push(l[O*3+2])}function Z(O){r.push(O.x),r.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _d(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new go[s.type]().fromJSON(s)),new i(n,e.options)}},gd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ne(r,a),new Ne(o,l),new Ne(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],A=e[r*3],p=e[r*3+1],_=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ne(a,1-l),new Ne(c,1-f),new Ne(u,1-g),new Ne(A,1-_)]:[new Ne(o,1-l),new Ne(h,1-f),new Ne(d,1-g),new Ne(p,1-_)]}};function _d(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ir=class i extends zr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$r=class i extends Yt{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Lt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new $,u=new Ne,d=new $,g=new $,A=new $,p=0,_=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,d.x=_*1,d.y=-p,d.z=_*0,A.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:A.normalize(),l.push(A.x,A.y,A.z);break;default:p=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,d.x=_*1,d.y=-p,d.z=_*0,g.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),l.push(d.x,d.y,d.z),A.copy(g)}for(let y=0;y<=t;y++){let E=n+y*h*s,M=Math.sin(E),D=Math.cos(E);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*M,f.y=e[T].y,f.z=e[T].x*D,a.push(f.x,f.y,f.z),u.x=y/t,u.y=T/(e.length-1),o.push(u.x,u.y);let m=l[3*T+0]*M,b=l[3*T+1],X=l[3*T+0]*D;c.push(m,b,X)}}for(let y=0;y<t;y++)for(let E=0;E<e.length-1;E++){let M=E+y*e.length,D=M,T=M+e.length,m=M+e.length+1,b=M+1;r.push(D,T,b),r.push(m,b,T)}this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var yn=class i extends Yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],g=[],A=[],p=[];for(let _=0;_<h;_++){let y=_*u-a;for(let E=0;E<c;E++){let M=E*f-r;g.push(M,-y,0),A.push(0,0,1),p.push(E/o),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let E=y+c*_,M=y+c*(_+1),D=y+1+c*(_+1),T=y+1+c*_;d.push(E,M,T),d.push(M,D,T)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(A,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Kr=class i extends Yt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new $,g=new Ne;for(let A=0;A<=s;A++){for(let p=0;p<=n;p++){let _=r+p/n*a;d.x=f*Math.cos(_),d.y=f*Math.sin(_),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let A=0;A<s;A++){let p=A*(n+1);for(let _=0;_<n;_++){let y=_+p,E=y,M=y+n+1,D=y+n+2,T=y+1;o.push(E,M,T),o.push(M,D,T)}}this.setIndex(o),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Qr=class i extends Yt{constructor(e=new Wi([new Ne(0,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(r,3)),this.setAttribute("uv",new xt(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,g=u.holes;hi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,_=g.length;p<_;p++){let y=g[p];hi.isClockWise(y)===!0&&(g[p]=y.reverse())}let A=hi.triangulateShape(d,g);for(let p=0,_=g.length;p<_;p++){let y=g[p];d=d.concat(y)}for(let p=0,_=d.length;p<_;p++){let y=d[p];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let p=0,_=A.length;p<_;p++){let y=A[p],E=y[0]+f,M=y[1]+f,D=y[2]+f;n.push(E,M,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return xd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function xd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var nn=class i extends Yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new $,u=new $,d=[],g=[],A=[],p=[];for(let _=0;_<=n;_++){let y=[],E=_/n,M=a+E*o,D=e*Math.cos(M),T=Math.sqrt(e*e-D*D),m=0;_===0&&a===0?m=.5/t:_===n&&l===Math.PI&&(m=-.5/t);for(let b=0;b<=t;b++){let X=b/t,L=s+X*r;f.x=-T*Math.cos(L),f.y=D,f.z=T*Math.sin(L),g.push(f.x,f.y,f.z),u.copy(f).normalize(),A.push(u.x,u.y,u.z),p.push(X+m,1-E),y.push(c++)}h.push(y)}for(let _=0;_<n;_++)for(let y=0;y<t;y++){let E=h[_][y+1],M=h[_][y],D=h[_+1][y],T=h[_+1][y+1];(_!==0||a>0)&&d.push(E,M,T),(_!==n-1||l<Math.PI)&&d.push(M,D,T)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(A,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ms=class i extends Yt{constructor(e=new Hr(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new $,l=new $,c=new Ne,h=new $,f=[],u=[],d=[],g=[];A(),this.setIndex(g),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2));function A(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),y(),_()}function p(E){h=e.getPointAt(E/t,h);let M=a.normals[E],D=a.binormals[E];for(let T=0;T<=s;T++){let m=T/s*Math.PI*2,b=Math.sin(m),X=-Math.cos(m);l.x=X*M.x+b*D.x,l.y=X*M.y+b*D.y,l.z=X*M.z+b*D.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function _(){for(let E=1;E<=t;E++)for(let M=1;M<=s;M++){let D=(s+1)*(E-1)+(M-1),T=(s+1)*E+(M-1),m=(s+1)*E+M,b=(s+1)*(E-1)+M;g.push(D,T,b),g.push(T,m,b)}}function y(){for(let E=0;E<=t;E++)for(let M=0;M<=s;M++)c.x=E/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new go[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Uh(s))s.isRenderTargetTexture?(yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Uh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let s in n)e[s]=n[s]}return e}function Uh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var Lu={clone:Ms,merge:wn},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xo=class extends Vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ht=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var yo=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mo=class extends Xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oc:r=e,o=2*t-n;break;case lc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oc:a=e,l=2*n-t;break;case lc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),A=g*g,p=A*g,_=-u*p+2*u*A-u*g,y=(1+u)*p+(-1.5-2*u)*A+(-.5+u)*g+1,E=(-1-d)*p+(1.5+d)*A+.5*g,M=d*p-d*A;for(let D=0;D!==o;++D)r[D]=_*a[h+D]+y*a[c+D]+E*a[l+D]+M*a[f+D];return r}},So=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},bo=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},To=class extends Xi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),A=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*A+a[l+p]*g;return r}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let A=a[c+g],p=a[l+g],_=d*u+g*2,y=f[_],E=f[_+1],M=e*u+g*2,D=h[M],T=h[M+1],m=bd(n,t,y,D,s);r[g]=Du(m,A,E,T,p)}return r}};function Du(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Du(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Sd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),qa(e.settings)&&(n.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new To(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth;break;case rc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return yt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;qa(this.settings)&&(Fh(this.settings.inTangents,e),Fh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;qa(this.settings)&&(Oh(this.settings.inTangents,e),Oh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){_t("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Tf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let A=t[f+g];if(A!==t[u+g]||A!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Oh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ao;var qi=class extends Bn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=wr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};wo.prototype.ValueTypeName="color";var Ao=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Ao.prototype.ValueTypeName="number";var Eo=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},jr=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Bn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=wr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Ro.prototype.ValueTypeName="vector";var Co=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nu=new Co,Io=class{constructor(e){this.manager=e!==void 0?e:Nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sr=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sc=new Ct,Bh=new $,zh=new $,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bh),zh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ya=new $,Za=new Tn,oi=new $,ta=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ya,Za,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ya,Za,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bi=new $,Gh=new Ne,kh=new Ne,En=class extends ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(Pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Gh,kh),t.subVectors(kh,Gh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var na=class extends ta{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dc=class extends Po{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new dc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Gs=-90,ks=1,rr=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Gs,ks,e,t);s.layers=this.layers,this.add(s);let r=new En(Gs,ks,e,t);r.layers=this.layers,this.add(r);let a=new En(Gs,ks,e,t);a.layers=this.layers,this.add(a);let o=new En(Gs,ks,e,t);o.layers=this.layers,this.add(o);let l=new En(Gs,ks,e,t);l.layers=this.layers,this.add(l);let c=new En(Gs,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Lo=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hc="\\[\\]\\.:\\/",Td=new RegExp("["+Hc+"]","g"),Wc="[^"+Hc+"]",wd="[^"+Hc.replace("\\.","")+"]",Ad=/((?:WC+[\/:])*)/.source.replace("WC",Wc),Ed=/(WCOD+)?/.source.replace("WCOD",wd),Rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),Cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),Id=new RegExp("^"+Ad+Ed+Rd+Cd+"$"),Pd=["material","materials","bones","map"],Ja=["__proto__","constructor","prototype"],pc=class{constructor(e,t,n){let s=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Td,"")}static parseTrackName(e){let t=Id.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ja.includes(n)||Ja.includes(t.objectIndex)||Ja.includes(s)||Ja.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=pc;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var mc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Xc(i,e,t,n){let s=Ld(n);switch(t){case Nc:return i*e;case Oo:return i*e/s.components*s.byteLength;case Bo:return i*e/s.components*s.byteLength;case Ki:return i*e*2/s.components*s.byteLength;case zo:return i*e*2/s.components*s.byteLength;case Uc:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case Go:return i*e*4/s.components*s.byteLength;case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Wo:return Math.max(i,16)*Math.max(e,8)/4;case ko:case Ho:return Math.max(i,8)*Math.max(e,8)/2;case Xo:case qo:case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case ua:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ul:case fl:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fa:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ld(i){switch(i){case Pn:case Ic:return{byteLength:1,components:1};case or:case Pc:case Qn:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case Kn:case No:case In:return{byteLength:4,components:1};case Lc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bd(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let A=u[d],p=u[g];p.start<=A.start+A.count+1?A.count=Math.max(A.count,p.start+p.count-A.start):(++d,u[d]=p)}u.length=d+1;for(let g=0,A=u.length;g<A;g++){let p=u[g];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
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
#endif`,Zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,jd=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ip=`#ifdef USE_ANISOTROPY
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
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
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
}`,Op=`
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform float backgroundBlurriness;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`#include <common>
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
}`,Xm=`#if DEPTH_PACKING == 3200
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
}`,qm=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,t0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,i0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,r0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,o0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,c0=`#define STANDARD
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
}`,h0=`#define TOON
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
}`,u0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,d0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,g0=`uniform float rotation;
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
}`,_0=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:zd,alphahash_pars_fragment:Gd,alphamap_fragment:kd,alphamap_pars_fragment:Vd,alphatest_fragment:Hd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:qd,batching_pars_vertex:Yd,batching_vertex:Zd,begin_vertex:Jd,beginnormal_vertex:$d,bsdfs:Kd,iridescence_fragment:Qd,bumpmap_pars_fragment:jd,clipping_planes_fragment:ep,clipping_planes_pars_fragment:tp,clipping_planes_pars_vertex:np,clipping_planes_vertex:ip,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:ap,color_vertex:op,common:lp,defaultnormal_vertex:cp,displacementmap_pars_vertex:hp,displacementmap_vertex:up,emissivemap_fragment:fp,emissivemap_pars_fragment:dp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:_p,envmap_pars_fragment:xp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Ip,envmap_vertex:vp,fog_vertex:Mp,fog_pars_vertex:Sp,fog_fragment:bp,fog_pars_fragment:Tp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Ap,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:Rp,lights_pars_begin:Cp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Lp,lights_phong_fragment:Dp,lights_phong_pars_fragment:Np,lights_physical_fragment:Up,lights_physical_pars_fragment:Fp,lights_fragment_begin:Op,lights_fragment_maps:Bp,lights_fragment_end:zp,lightprobes_pars_fragment:Gp,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Wp,map_fragment:Xp,map_pars_fragment:qp,map_particle_fragment:Yp,map_particle_pars_fragment:Zp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:$p,morphinstance_vertex:Kp,morphcolor_vertex:Qp,morphnormal_vertex:jp,morphtarget_pars_vertex:em,morphtarget_vertex:tm,normal_fragment_begin:nm,normal_fragment_maps:im,normal_pars_fragment:sm,normal_pars_vertex:rm,normal_vertex:am,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:hm,iridescence_pars_fragment:um,opaque_fragment:fm,packing:dm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:_m,roughnessmap_fragment:xm,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:Mm,shadowmap_vertex:Sm,shadowmask_pars_fragment:bm,skinbase_vertex:Tm,skinning_pars_vertex:wm,skinning_vertex:Am,skinnormal_vertex:Em,specularmap_fragment:Rm,specularmap_pars_fragment:Cm,tonemapping_fragment:Im,tonemapping_pars_fragment:Pm,transmission_fragment:Lm,transmission_pars_fragment:Dm,uv_pars_fragment:Nm,uv_pars_vertex:Um,uv_vertex:Fm,worldpos_vertex:Om,background_vert:Bm,background_frag:zm,backgroundCube_vert:Gm,backgroundCube_frag:km,cube_vert:Vm,cube_frag:Hm,depth_vert:Wm,depth_frag:Xm,distance_vert:qm,distance_frag:Ym,equirect_vert:Zm,equirect_frag:Jm,linedashed_vert:$m,linedashed_frag:Km,meshbasic_vert:Qm,meshbasic_frag:jm,meshlambert_vert:e0,meshlambert_frag:t0,meshmatcap_vert:n0,meshmatcap_frag:i0,meshnormal_vert:s0,meshnormal_frag:r0,meshphong_vert:a0,meshphong_frag:o0,meshphysical_vert:l0,meshphysical_frag:c0,meshtoon_vert:h0,meshtoon_frag:u0,points_vert:f0,points_frag:d0,shadow_vert:p0,shadow_frag:m0,sprite_vert:g0,sprite_frag:_0},ma=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kt(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:_s});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===ys&&(t.minFilter=Rn),new rr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Sl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rr(1,10,null),this._boxMesh=new ft(new kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Di||e.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bl(i,e,t){return new ma(i,{minFilter:ys,generateMipmaps:e,type:Qn,colorSpace:Ar,depthBuffer:t})}function cr(i,e,t){return new Vn({name:i,uniforms:e,vertexShader:It.cube_vert,fragmentShader:t,side:sn,blending:_s,depthTest:!1,depthWrite:!1})}function Uu(i){return cr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fu(i){return cr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var x0=256,Ou=256,y0=512,Zc=class{constructor(e){this._cubeMapGenerator=new Sl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(xl(6/r),16),x0),o=Math.min(2*a,Ou),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bl(a,!1,!1),n.texture.minFilter=Rn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=v0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Di||e.mapping===$i?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xl(s),Ou),y0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function v0(){return cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ke={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},xi={basic:{uniforms:wn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:wn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:wn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:wn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:wn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new lt(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:wn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:wn([Ke.points,Ke.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:wn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:wn([Ke.common,Ke.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:wn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:wn([Ke.sprite,Ke.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:wn([Ke.common,Ke.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:wn([Ke.lights,Ke.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};xi.physical={uniforms:wn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var vl={r:0,b:0,g:0},M0=new Ct,sf=new bt;sf.set(-1,0,0,0,1,0,0,0,1);function S0(i,e,t,n,s,r){let a=new lt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,g=null;function A(D){let T=D.isScene===!0?D.background:null;if(T&&T.isTexture){let m=T.mapping;(m===Di||m===$i||m===ra||m===aa)&&D.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(D):T=e.get(T)}return T}function p(D){let T=D.background,m=d.get(D);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(D,m));let b=D.backgroundBlurriness;if(m.texture!==T||m.version!==T.pmremVersion||m.blurriness!==b){let X=T.image;if(!(X&&(T.isCubeTexture===!0?X.length===6&&X.includes(void 0)===!1:X.height>0)))return null;g===null&&(g=new Zc(i)),m.renderTarget=g.fromTexture(T,b,m.renderTarget),m.texture!==T&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),T.addEventListener("dispose",m.onTextureDispose),m.texture=T),m.version=T.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function _(D){let T=!1,m=A(D);m===null?E(a,o):m&&m.isColor&&(E(m,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(D,T){let m=A(T);m&&m.isCubeTexture?(c===void 0&&(c=new ft(new kt(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Ms(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,X,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M0.makeRotationFromEuler(T.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sf),c.material.toneMapped=Nt.getTransfer(m.colorSpace)!==qt,(h!==m||f!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ft(new yn(2,2),new Vn({name:"BackgroundMaterial",uniforms:Ms(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(m.colorSpace)!==qt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function E(D,T){D.getRGB(vl,Vc(i)),t.buffers.color.setClear(vl.r,vl.g,vl.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(D,T=1){a.set(D),o=T,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,E(a,o)},render:_,addToRenderList:y,dispose:M}}function b0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(ee,ae,te,he,me){let ve=!1,fe=f(ee,he,te,ae);r!==fe&&(r=fe,c(r.object)),ve=d(ee,he,te,me),ve&&g(ee,he,te,me),me!==null&&e.update(me,i.ELEMENT_ARRAY_BUFFER),(ve||a)&&(a=!1,M(ee,ae,te,he),me!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(me).buffer))}function l(){return i.createVertexArray()}function c(ee){return i.bindVertexArray(ee)}function h(ee){return i.deleteVertexArray(ee)}function f(ee,ae,te,he){let me=he.wireframe===!0,ve=n[ae.id];ve===void 0&&(ve={},n[ae.id]=ve);let fe=ee.isInstancedMesh===!0?ee.id:0,be=ve[fe];be===void 0&&(be={},ve[fe]=be);let B=be[te.id];B===void 0&&(B={},be[te.id]=B);let Y=B[me];return Y===void 0&&(Y=u(l()),B[me]=Y),Y}function u(ee){let ae=[],te=[],he=[];for(let me=0;me<t;me++)ae[me]=0,te[me]=0,he[me]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ae,enabledAttributes:te,attributeDivisors:he,object:ee,attributes:{},index:null}}function d(ee,ae,te,he){let me=r.attributes,ve=ae.attributes,fe=0,be=te.getAttributes();for(let B in be)if(be[B].location>=0){let ie=me[B],K=ve[B];if(K===void 0&&(B==="instanceMatrix"&&ee.instanceMatrix&&(K=ee.instanceMatrix),B==="instanceColor"&&ee.instanceColor&&(K=ee.instanceColor)),ie===void 0||ie.attribute!==K||K&&ie.data!==K.data)return!0;fe++}return r.attributesNum!==fe||r.index!==he}function g(ee,ae,te,he){let me={},ve=ae.attributes,fe=0,be=te.getAttributes();for(let B in be)if(be[B].location>=0){let ie=ve[B];ie===void 0&&(B==="instanceMatrix"&&ee.instanceMatrix&&(ie=ee.instanceMatrix),B==="instanceColor"&&ee.instanceColor&&(ie=ee.instanceColor));let K={};K.attribute=ie,ie&&ie.data&&(K.data=ie.data),me[B]=K,fe++}r.attributes=me,r.attributesNum=fe,r.index=he}function A(){let ee=r.newAttributes;for(let ae=0,te=ee.length;ae<te;ae++)ee[ae]=0}function p(ee){_(ee,0)}function _(ee,ae){let te=r.newAttributes,he=r.enabledAttributes,me=r.attributeDivisors;te[ee]=1,he[ee]===0&&(i.enableVertexAttribArray(ee),he[ee]=1),me[ee]!==ae&&(i.vertexAttribDivisor(ee,ae),me[ee]=ae)}function y(){let ee=r.newAttributes,ae=r.enabledAttributes;for(let te=0,he=ae.length;te<he;te++)ae[te]!==ee[te]&&(i.disableVertexAttribArray(te),ae[te]=0)}function E(ee,ae,te,he,me,ve,fe){fe===!0?i.vertexAttribIPointer(ee,ae,te,me,ve):i.vertexAttribPointer(ee,ae,te,he,me,ve)}function M(ee,ae,te,he){A();let me=he.attributes,ve=te.getAttributes(),fe=ae.defaultAttributeValues;for(let be in ve){let B=ve[be];if(B.location>=0){let Y=me[be];if(Y===void 0&&(be==="instanceMatrix"&&ee.instanceMatrix&&(Y=ee.instanceMatrix),be==="instanceColor"&&ee.instanceColor&&(Y=ee.instanceColor)),Y!==void 0){let ie=Y.normalized,K=Y.itemSize,xe=e.get(Y);if(xe===void 0)continue;let z=xe.buffer,I=xe.type,R=xe.bytesPerElement,N=I===i.INT||I===i.UNSIGNED_INT||Y.gpuType===No;if(Y.isInterleavedBufferAttribute){let v=Y.data,C=v.isInterleavedBuffer===!0?v.stride:v.itemSize,G=Y.offset;if(v.isInstancedInterleavedBuffer||v.isInstancedBufferAttribute){for(let se=0;se<B.locationSize;se++)_(B.location+se,v.meshPerAttribute);ee.isInstancedMesh!==!0&&he._maxInstanceCount===void 0&&(he._maxInstanceCount=v.meshPerAttribute*v.count)}else for(let se=0;se<B.locationSize;se++)p(B.location+se);i.bindBuffer(i.ARRAY_BUFFER,z);for(let se=0;se<B.locationSize;se++)E(B.location+se,K/B.locationSize,I,ie,C*R,(G+K/B.locationSize*se)*R,N)}else{if(Y.isInstancedBufferAttribute){for(let v=0;v<B.locationSize;v++)_(B.location+v,Y.meshPerAttribute);ee.isInstancedMesh!==!0&&he._maxInstanceCount===void 0&&(he._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let v=0;v<B.locationSize;v++)p(B.location+v);i.bindBuffer(i.ARRAY_BUFFER,z);for(let v=0;v<B.locationSize;v++)E(B.location+v,K/B.locationSize,I,ie,K*R,K/B.locationSize*v*R,N)}}else if(fe!==void 0){let ie=fe[be];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(B.location,ie);break;case 3:i.vertexAttrib3fv(B.location,ie);break;case 4:i.vertexAttrib4fv(B.location,ie);break;default:i.vertexAttrib1fv(B.location,ie)}}}}y()}function D(){X();for(let ee in n){let ae=n[ee];for(let te in ae){let he=ae[te];for(let me in he){let ve=he[me];for(let fe in ve)h(ve[fe].object),delete ve[fe];delete he[me]}}delete n[ee]}}function T(ee){if(n[ee.id]===void 0)return;let ae=n[ee.id];for(let te in ae){let he=ae[te];for(let me in he){let ve=he[me];for(let fe in ve)h(ve[fe].object),delete ve[fe];delete he[me]}}delete n[ee.id]}function m(ee){for(let ae in n){let te=n[ae];for(let he in te){let me=te[he];if(me[ee.id]===void 0)continue;let ve=me[ee.id];for(let fe in ve)h(ve[fe].object),delete ve[fe];delete me[ee.id]}}}function b(ee){for(let ae in n){let te=n[ae],he=ee.isInstancedMesh===!0?ee.id:0,me=te[he];if(me!==void 0){for(let ve in me){let fe=me[ve];for(let be in fe)h(fe[be].object),delete fe[be];delete me[ve]}delete te[he],Object.keys(te).length===0&&delete n[ae]}}}function X(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:X,resetDefaultState:L,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:A,enableAttribute:p,disableUnusedAttributes:y}}function T0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function w0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==jn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let b=m===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Pn&&m!==In&&!b&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:D,samples:T}}function A0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,A=f.clipIntersection,p=f.clipShadows,_=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,E=y*4,M=_.clippingState||null;l.value=M,M=h(g,u,E,d);for(let D=0;D!==E;++D)M[D]=t[D];_.clippingState=M,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let A=f!==null?f.length:0,p=null;if(A!==0){if(p=l.value,g!==!0||p===null){let _=d+A*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<_)&&(p=new Float32Array(_));for(let E=0,M=d;E!==A;++E,M+=4)a.copy(f[E]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,p}}var Bu=256,E0=3,R0=20,rf=256,af=16,C0=3,I0=new $,P0=new lt,Tl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=I0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,A=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(e.background=l.getClearColor(P0));let p=new rr(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=A,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bu,xl(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===$i?this._setSize(e.image.length===0?Bu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bl(e,!1,!1),n=Math.log2(e)-E0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=L0(),this._integrationMaterial=D0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/af);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-C0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(rf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=N0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function L0(){return cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rf}u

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
	`)}function D0(){return cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:af}},`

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
	`)}function N0(){return cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R0}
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
	`)}function U0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ra||d===aa)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let A=new ma(g.height);return A.fromEquirectangularTexture(i,u),e.set(u,A),u.addEventListener("dispose",c),o(A.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===ra||d===aa,A=d===Di||d===$i;if(g||A){let p=t.get(u),_=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new Tl(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return g&&y&&y.height>0||A&&y&&l(y)?(n===null&&(n=new Tl(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===ra?u.mapping=Di:d===aa&&(u.mapping=$i),u}function l(u){let d=0,g=6;for(let A=0;A<g;A++)u[A]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function F0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function O0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let A=r.get(g);A&&(e.remove(A),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function h(g){let A=g.attributes;for(let p in A)e.update(A[p],i.ARRAY_BUFFER)}function f(g){let A=g.index,p=g.attributes.position,_=0;if(p===void 0)return;let y=A!==null?A.count:p.count-1,E=p.count>=65535?Ks:$s,M=new E(Math.ceil(y/3)*6,1),D=M.array;if(A!==null){let m=A.array;_=A.version;for(let b=0,X=0;b<y;b+=3){let L=m[b+0],ee=m[b+1],ae=m[b+2];D[X++]=L,D[X++]=ee,D[X++]=ee,D[X++]=ae,D[X++]=ae,D[X++]=L}}else{_=p.version;for(let m=0,b=0;m<y;m+=3){let X=m+0,L=m+1,ee=m+2;D[b++]=X,D[b++]=L,D[b++]=L,D[b++]=ee,D[b++]=ee,D[b++]=X}}M.version=_;let T=r.get(g);T&&e.remove(T),r.set(g,M)}function u(g){let A=r.get(g);if(A){let p=g.index;p!==null&&A.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let A=s[g].deref();A!==void 0&&l(A)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function B0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let A=0;for(let p=0;p<d;p++)A+=u[p];t.update(A,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function G0(i,e,t){let n=new WeakMap,s=new Jt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let X=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",X)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),A===!0&&(E=3);let M=o.attributes.position.count*E,D=1;M>e.maxTextureSize&&(D=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*D*4*f),m=new Ir(T,M,D,f);m.type=In,m.needsUpdate=!0;let b=E*4;for(let L=0;L<f;L++){let ee=p[L],ae=_[L],te=y[L],he=M*D*4*L;for(let me=0;me<ee.count;me++){let ve=me*b;d===!0&&(s.fromBufferAttribute(ee,me),T[he+ve+0]=s.x,T[he+ve+1]=s.y,T[he+ve+2]=s.z,T[he+ve+3]=0),g===!0&&(s.fromBufferAttribute(ae,me),T[he+ve+4]=s.x,T[he+ve+5]=s.y,T[he+ve+6]=s.z,T[he+ve+7]=0),A===!0&&(s.fromBufferAttribute(te,me),T[he+ve+8]=s.x,T[he+ve+9]=s.y,T[he+ve+10]=s.z,T[he+ve+11]=te.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new Ne(M,D)},n.set(o,u),o.addEventListener("dispose",X)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let A=0;A<c.length;A++)d+=c[A];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function k0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var V0={[Sc]:"LINEAR_TONE_MAPPING",[bc]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[sa]:"ACES_FILMIC_TONE_MAPPING",[Ac]:"AGX_TONE_MAPPING",[Ec]:"NEUTRAL_TONE_MAPPING",[wc]:"CUSTOM_TONE_MAPPING"};function H0(i,e,t,n,s,r){let a=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Yt;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let f=new xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ft(h,f),d=new na(-1,1,1,-1,0,1),g=null,A=null,p=!1,_,y=null,E=[],M=!1,D=performance.now();this.setSize=function(T,m){a.setSize(T,m),o!==null&&o.setSize(T,m),l!==null&&l.setSize(T,m);for(let b=0;b<E.length;b++){let X=E[b];X.setSize&&X.setSize(T,m)}},this.setEffects=function(T){E=T,M=E.length>0&&E[0].isRenderPass===!0;let m=a.width,b=a.height;E.length>0&&o===null&&(o=new Un(m,b,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new Un(m,b,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let X=s===!0&&E.some(L=>L.needsDepthTexture===!0);X!==(a.depthTexture!==null)&&(X===!0&&c===null&&(c=new Li(m,b),r===!0&&(c.format=gi,c.type=vs)),a.dispose(),a.depthTexture=X?c:null,a.resolveDepthBuffer=X,a.storeMultisampledDepthBuffer=X);for(let L=0;L<E.length;L++){let ee=E[L];ee.setSize&&ee.setSize(m,b),X&&ee.needsDepthTexture===!0&&ee.setDepthTexture&&ee.setDepthTexture(c)}},this.begin=function(T,m){if(p||T.toneMapping===mi&&E.length===0)return!1;if(y=m,m!==null){let b=m.width,X=m.height;(a.width!==b||a.height!==X)&&this.setSize(b,X)}return M===!1&&T.setRenderTarget(a),_=T.toneMapping,T.toneMapping=mi,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=_,p=!0;let m=performance.now(),b=(m-D)/1e3;D=m;let X=a,L=o;for(let ee=0;ee<E.length;ee++){let ae=E[ee];ae.enabled!==!1&&(ae.render(T,L,X,b),ae.needsSwap!==!1&&(X=L,L=L===o?l:o))}if(g!==T.outputColorSpace||A!==T.toneMapping){g=T.outputColorSpace,A=T.toneMapping,f.defines={},Nt.getTransfer(g)===qt&&(f.defines.SRGB_TRANSFER="");let ee=V0[A];ee&&(f.defines[ee]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=X.texture,T.setRenderTarget(y),T.render(u,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var of=new Cn,lf=new Li(1,1),cf=new Or(1),hf=new Ir,uf=new ho,ff=new Fr,zu=[],Gu=[],ku=new Float32Array(16),Vu=new Float32Array(9),Hu=new Float32Array(4);function hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zu[s];if(r===void 0&&(r=new Float32Array(s),zu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Al(i,e){let t=Gu[e];t===void 0&&(t=new Int32Array(e),Gu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function W0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function Z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;Hu.set(n),i.uniformMatrix2fv(this.addr,!1,Hu),dn(t,n)}}function J0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;Vu.set(n),i.uniformMatrix3fv(this.addr,!1,Vu),dn(t,n)}}function $0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;ku.set(n),i.uniformMatrix4fv(this.addr,!1,ku),dn(t,n)}}function K0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function El(i){return i.version===0&&(i.compareFunction=Bc,i.needsUpdate=!0),i}function rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=El(lf):r=of,t.setTexture2D(e||r,s)}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||uf,s)}function og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=El(cf):r=ff,t.setTextureCube(e||r,s)}function lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hf,s)}function cg(i){switch(i){case 5126:return W0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return Z0;case 35675:return J0;case 35676:return $0;case 5124:case 35670:return K0;case 35667:case 35671:return Q0;case 35668:case 35672:return j0;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}function hg(i,e){i.uniform1fv(this.addr,e)}function ug(i,e){let t=hr(e,this.size,2);i.uniform2fv(this.addr,t)}function fg(i,e){let t=hr(e,this.size,3);i.uniform3fv(this.addr,t)}function dg(i,e){let t=hr(e,this.size,4);i.uniform4fv(this.addr,t)}function pg(i,e){let t=hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mg(i,e){let t=hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gg(i,e){let t=hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _g(i,e){i.uniform1iv(this.addr,e)}function xg(i,e){i.uniform2iv(this.addr,e)}function yg(i,e){i.uniform3iv(this.addr,e)}function vg(i,e){i.uniform4iv(this.addr,e)}function Mg(i,e){i.uniform1uiv(this.addr,e)}function Sg(i,e){i.uniform2uiv(this.addr,e)}function bg(i,e){i.uniform3uiv(this.addr,e)}function Tg(i,e){i.uniform4uiv(this.addr,e)}function wg(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=El(lf):a=of;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ag(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||uf,r[a])}function Eg(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=El(cf):a=ff;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Rg(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hf,r[a])}function Cg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return fg;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return xg;case 35668:case 35672:return yg;case 35669:case 35673:return vg;case 5125:return Mg;case 36294:return Sg;case 36295:return bg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Rg}}var Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cg(t.type)}},$c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cg(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function Wu(i,e){i.seq.push(e),i.map[e.id]=e}function Ig(i,e,t){let n=i.name,s=n.length;for(qc.lastIndex=0;;){let r=qc.exec(n),a=qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wu(t,c===void 0?new Jc(o,i,e):new $c(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Kc(o),Wu(t,f)),t=f}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ig(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Xu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Pg=37297,Lg=0;function Dg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var qu=new bt;function Ng(i){Nt._getMatrix(qu,Nt.workingColorSpace,i);let e=`mat3( ${qu.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(i)){case Er:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return yt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dg(i.getShaderSource(e),o)}else return r}function Ug(i,e){let t=Ng(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fg={[Sc]:"Linear",[bc]:"Reinhard",[Tc]:"Cineon",[sa]:"ACESFilmic",[Ac]:"AgX",[Ec]:"Neutral",[wc]:"Custom"};function Og(i,e){let t=Fg[e];return t===void 0?(yt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new $;function Bg(){Nt.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function Gg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function pa(i){return i!==""}function Zu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ju(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(Vg,Hg)}function Hg(i,e){let t=It[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qc(t)}var Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(i){return i.replace(Wg,Xg)}function Xg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ku(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var qg={[ia]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function Yg(i){return qg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zg={[$i]:"ENVMAP_MODE_REFRACTION"};function Jg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $g={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[cu]:"ENVMAP_BLENDING_MIX",[hu]:"ENVMAP_BLENDING_ADD"};function Kg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$g[i.combine]||"ENVMAP_BLENDING_NONE"}function Qg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Yg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jg(t),f=Kg(t),u=zg(t),d=Gg(r),g=s.createProgram(),A,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(pa).join(`
`),A.length>0&&(A+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(pa).join(`
`),p.length>0&&(p+=`
`)):(A=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),p=[Ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?It.tonemapping_pars_fragment:"",t.toneMapping!==mi?Og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,Ug("linearToOutputTexel",t.outputColorSpace),Bg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),a=Qc(a),a=Zu(a,t),a=Ju(a,t),o=Qc(o),o=Zu(o,t),o=Ju(o,t),a=$u(a),o=$u(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,A=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,p=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+A+a,E=_+p+o,M=Xu(s,s.VERTEX_SHADER,y),D=Xu(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,D),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(L){if(i.debug.checkShaderErrors){let ee=s.getProgramInfoLog(g)||"",ae=s.getShaderInfoLog(M)||"",te=s.getShaderInfoLog(D)||"",he=ee.trim(),me=ae.trim(),ve=te.trim(),fe=!0,be=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(fe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,D);else{let B=Yu(s,M,"vertex"),Y=Yu(s,D,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+he+`
`+B+`
`+Y)}else he!==""?yt("WebGLProgram: Program Info Log:",he):(me===""||ve==="")&&(be=!1);be&&(L.diagnostics={runnable:fe,programLog:he,vertexShader:{log:me,prefix:A},fragmentShader:{log:ve,prefix:p}})}s.deleteShader(M),s.deleteShader(D),m=new lr(s,g),b=kg(s,g)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(g,Pg)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=D,this}var jg=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eh(e),t.set(e,n)),n}},eh=class{constructor(e){this.id=jg++,this.code=e,this.usedTimes=0}};function e_(i){return i===Ki||i===ua||i===fa}function t_(i,e,t,n,s,r){let a=new Pr,o=new jc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,b,X,L,ee,ae){let te=L.fog,he=ee.geometry,me=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?L.environment:null,ve=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,fe=e.get(m.envMap||me,ve),be=u[m.type],B=n.precision;m.precision!==null&&(B=n.getMaxPrecision(m.precision),B!==m.precision&&yt("WebGLProgram.getParameters:",m.precision,"not supported, using",B,"instead."));let Y=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,ie=Y!==void 0?Y.length:0,K=0;he.morphAttributes.position!==void 0&&(K=1),he.morphAttributes.normal!==void 0&&(K=2),he.morphAttributes.color!==void 0&&(K=3);let xe,z,I,R;if(be){let Ze=xi[be];xe=Ze.vertexShader,z=Ze.fragmentShader}else{xe=m.vertexShader,z=m.fragmentShader;let Ze=o.getVertexShaderStage(m),gt=o.getFragmentShaderStage(m);o.update(m,Ze,gt),I=Ze.id,R=gt.id}let N=i.getRenderTarget(),v=i.state.buffers.depth.getReversed(),C=ee.isInstancedMesh===!0,G=ee.isBatchedMesh===!0,se=!!m.map,V=!!m.matcap,Z=!!fe,O=Z&&fe.isPMREMTexture===!0,H=!!m.aoMap,P=!!m.lightMap,q=!!m.bumpMap&&m.wireframe===!1,Q=!!m.normalMap,le=!!m.displacementMap,ce=!!m.emissiveMap,Se=!!m.metalnessMap,Ie=!!m.roughnessMap,ze=m.anisotropy>0,W=m.clearcoat>0,ct=m.diffuseRoughness>0,it=m.dispersion>0,zt=m.retroreflectivity>0,Ge=m.iridescence>0,Ut=m.sheen>0,st=m.transmission>0,pt=ze&&!!m.anisotropyMap,F=W&&!!m.clearcoatMap,S=W&&!!m.clearcoatNormalMap,pe=W&&!!m.clearcoatRoughnessMap,Pe=ct&&!!m.diffuseRoughnessMap,Re=Ge&&!!m.iridescenceMap,We=Ge&&!!m.iridescenceThicknessMap,Oe=Ut&&!!m.sheenColorMap,Me=Ut&&!!m.sheenRoughnessMap,Ee=!!m.specularMap,Xe=!!m.specularColorMap,nt=!!m.specularIntensityMap,J=st&&!!m.transmissionMap,we=st&&!!m.thicknessMap,Ue=!!m.gradientMap,ke=!!m.alphaMap,qe=m.alphaTest>0,Ye=!!m.alphaHash,mt=!!m.extensions,Le=mi;m.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Le=i.toneMapping);let At=O?fe.isCompressedCubeTexture?fe.image[0].mipmaps:fe.mipmaps:null,je={shaderID:be,shaderType:m.type,shaderName:m.name,vertexShader:xe,fragmentShader:z,defines:m.defines,customVertexShaderID:I,customFragmentShaderID:R,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:B,batching:G,batchingColor:G&&ee._colorsTexture!==null,instancing:C,instancingColor:C&&ee.instanceColor!==null,instancingMorph:C&&ee.morphTexture!==null,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:se,matcap:V,envMap:Z,envMapMode:Z&&fe.mapping,envMapPMREM:O,envMapMaxLod:O?At.length-1:null,envMapSize:O?At[0].width:null,aoMap:H,lightMap:P,bumpMap:q,normalMap:Q,displacementMap:le,emissiveMap:ce,normalMapObjectSpace:Q&&m.normalMapType===du,normalMapTangentSpace:Q&&m.normalMapType===_l,packedNormalMap:Q&&m.normalMapType===_l&&e_(m.normalMap.format),metalnessMap:Se,roughnessMap:Ie,anisotropy:ze,anisotropyMap:pt,clearcoat:W,clearcoatMap:F,clearcoatNormalMap:S,clearcoatRoughnessMap:pe,diffuseRoughness:ct,diffuseRoughnessMap:Pe,dispersion:it,retroreflection:zt,iridescence:Ge,iridescenceMap:Re,iridescenceThicknessMap:We,sheen:Ut,sheenColorMap:Oe,sheenRoughnessMap:Me,specularMap:Ee,specularColorMap:Xe,specularIntensityMap:nt,transmission:st,transmissionMap:J,thicknessMap:we,gradientMap:Ue,opaque:m.transparent===!1&&m.blending===Ji&&m.alphaToCoverage===!1,alphaMap:ke,alphaTest:qe,alphaHash:Ye,combine:m.combine,mapUv:se&&d(m.map.channel),aoMapUv:H&&d(m.aoMap.channel),lightMapUv:P&&d(m.lightMap.channel),bumpMapUv:q&&d(m.bumpMap.channel),normalMapUv:Q&&d(m.normalMap.channel),displacementMapUv:le&&d(m.displacementMap.channel),emissiveMapUv:ce&&d(m.emissiveMap.channel),metalnessMapUv:Se&&d(m.metalnessMap.channel),roughnessMapUv:Ie&&d(m.roughnessMap.channel),anisotropyMapUv:pt&&d(m.anisotropyMap.channel),clearcoatMapUv:F&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pe&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:Re&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:We&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:Me&&d(m.sheenRoughnessMap.channel),specularMapUv:Ee&&d(m.specularMap.channel),specularColorMapUv:Xe&&d(m.specularColorMap.channel),specularIntensityMapUv:nt&&d(m.specularIntensityMap.channel),transmissionMapUv:J&&d(m.transmissionMap.channel),thicknessMapUv:we&&d(m.thicknessMap.channel),alphaMapUv:ke&&d(m.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(Q||ze),vertexNormals:!!he.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!he.attributes.uv&&(se||ke),fog:!!te,useFog:m.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||he.attributes.normal===void 0&&Q===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:v,skinning:ee.isSkinnedMesh===!0,hasPositionAttribute:he.attributes.position!==void 0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:K,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:ae.filter(Ze=>Ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:se&&m.map.isVideoTexture===!0&&Nt.getTransfer(m.map.colorSpace)===qt,decodeVideoTextureEmissive:ce&&m.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(m.emissiveMap.colorSpace)===qt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ht,flipSided:m.side===sn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:mt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&m.extensions.multiDraw===!0||G)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function A(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let X in m.defines)b.push(X),b.push(m.defines[X]);return m.isRawShaderMaterial===!1&&(p(b,m),_(b,m)),b.push(m.customProgramCacheKey),b.join()}function p(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function _(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let b=u[m.type],X;if(b){let L=xi[b];X=Lu.clone(L.uniforms)}else X=m.uniforms;return X}function E(m,b){let X=h.get(b);return X!==void 0?++X.usedTimes:(X=new Qg(i,b,m,s),c.push(X),h.set(b,X)),X}function M(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function D(m){o.remove(m)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:D,programs:c,dispose:T}}function n_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Qu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ju(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,A,p,_){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:A,renderOrder:u.renderOrder,z:p,group:_},i[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=g,y.materialVariant=a(u),y.groupOrder=A,y.renderOrder=u.renderOrder,y.z=p,y.group=_),e++,y}function l(u,d,g,A,p,_,y){y.reversedDepth===!0&&(p=-p);let E=o(u,d,g,A,p,_);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,d,g,A,p,_){let y=o(u,d,g,A,p,_);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,d){t.length>1&&t.sort(u||i_),n.length>1&&n.sort(d||Qu),s.length>1&&s.sort(d||Qu)}function f(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function s_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ju,i.set(n,[a])):s>=r.length?(a=new ju,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function r_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new lt};break;case"SpotLight":t={position:new $,direction:new $,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function a_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var o_=0;function l_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c_(i){let e=new r_,t=a_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Ct,a=new Ct;function o(c){let h=0,f=0,u=0,d=0,g=0,A=0,p=0,_=0,y=0,E=0,M=0,D=0,T=0,m=0,b=0,X=0;c.sort(l_);for(let ee=0,ae=c.length;ee<ae;ee++){let te=c[ee],he=te.color,me=te.intensity,ve=te.distance,fe=null;if(te.shadow&&te.shadow.map&&(te.shadow.map.texture.format===Ki?fe=te.shadow.map.texture:fe=te.shadow.map.depthTexture||te.shadow.map.texture),te.isAmbientLight)h+=he.r*me,f+=he.g*me,u+=he.b*me;else if(te.isSunLight){let be=e.get(te);if(be.color.copy(te.color).multiplyScalar(te.intensity),te.castShadow){let B=te.shadow,Y=t.get(te);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=fe;let ie=B.getViewportCount();for(let K=0;K<ie;K++)n.sunShadowMatrix[A+K]=B.getMatrix(K),n.sunShadowCascade[A+K]=B._cascadeData[K];A+=ie,g++}n.sun[d]=be,d++}else if(te.isDirectionalLight){let be=e.get(te);if(be.color.copy(te.color).multiplyScalar(te.intensity),te.castShadow){let B=te.shadow,Y=t.get(te);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=fe,n.directionalShadowMatrix[p]=te.shadow.matrix,D++}n.directional[p]=be,p++}else if(te.isSpotLight){let be=e.get(te);be.position.setFromMatrixPosition(te.matrixWorld),be.color.copy(he).multiplyScalar(me),be.distance=ve,be.coneCos=Math.cos(te.angle),be.penumbraCos=Math.cos(te.angle*(1-te.penumbra)),be.decay=te.decay,n.spot[y]=be;let B=te.shadow;if(te.map&&(n.spotLightMap[b]=te.map,b++,B.updateMatrices(te),te.castShadow&&X++),n.spotLightMatrix[y]=B.matrix,te.castShadow){let Y=t.get(te);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=fe,m++}y++}else if(te.isRectAreaLight){let be=e.get(te);be.color.copy(he).multiplyScalar(me),be.halfWidth.set(te.width*.5,0,0),be.halfHeight.set(0,te.height*.5,0),n.rectArea[E]=be,E++}else if(te.isPointLight){let be=e.get(te);if(be.color.copy(te.color).multiplyScalar(te.intensity),be.distance=te.distance,be.decay=te.decay,te.castShadow){let B=te.shadow,Y=t.get(te);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,Y.shadowCameraNear=B.camera.near,Y.shadowCameraFar=B.camera.far,n.pointShadow[_]=Y,n.pointShadowMap[_]=fe,n.pointShadowMatrix[_]=te.shadow.matrix,T++}n.point[_]=be,_++}else if(te.isHemisphereLight){let be=e.get(te);be.skyColor.copy(te.color).multiplyScalar(me),be.groundColor.copy(te.groundColor).multiplyScalar(me),n.hemi[M]=be,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.sunLength!==d||L.directionalLength!==p||L.pointLength!==_||L.spotLength!==y||L.rectAreaLength!==E||L.hemiLength!==M||L.numSunShadows!==g||L.numDirectionalShadows!==D||L.numPointShadows!==T||L.numSpotShadows!==m||L.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=E,n.point.length=_,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+b-X,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=X,L.sunLength=d,L.directionalLength=p,L.pointLength=_,L.spotLength=y,L.rectAreaLength=E,L.hemiLength=M,L.numSunShadows=g,L.numDirectionalShadows=D,L.numPointShadows=T,L.numSpotShadows=m,L.numSpotMaps=b,n.version=o_++)}function l(c,h){let f=0,u=0,d=0,g=0,A=0,p=0,_=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let M=c[y];if(M.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(M.matrixWorld),D.direction.transformDirection(_),f++}else if(M.isDirectionalLight){let D=n.directional[u];D.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(_),u++}else if(M.isSpotLight){let D=n.spot[g];D.position.setFromMatrixPosition(M.matrixWorld),D.position.applyMatrix4(_),D.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(_),g++}else if(M.isRectAreaLight){let D=n.rectArea[A];D.position.setFromMatrixPosition(M.matrixWorld),D.position.applyMatrix4(_),a.identity(),r.copy(M.matrixWorld),r.premultiply(_),a.extractRotation(r),D.halfWidth.set(M.width*.5,0,0),D.halfHeight.set(0,M.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),A++}else if(M.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(M.matrixWorld),D.position.applyMatrix4(_),d++}else if(M.isHemisphereLight){let D=n.hemi[p];D.direction.setFromMatrixPosition(M.matrixWorld),D.direction.transformDirection(_),p++}}}return{setup:o,setupView:l,state:n}}function ef(i){let e=new c_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function h_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ef(i),e.set(s,[o])):r>=a.length?(o=new ef(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`,d_=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],p_=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],tf=new Ct,da=new $,Yc=new $;function m_(i,e,t){let n=new Gi,s=new Ne,r=new Ne,a=new Jt,o=new yo,l=new vo,c={},h=t.maxTextureSize,f={[Zi]:sn,[sn]:Zi,[ht]:ht},u=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:u_,fragmentShader:f_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new ft(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let _=this.type;this.render=function(T,m,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Wh&&(yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ia);let X=i.getRenderTarget(),L=i.getActiveCubeFace(),ee=i.getActiveMipmapLevel(),ae=i.state;ae.setBlending(_s),ae.buffers.depth.getReversed()===!0?ae.buffers.color.setClear(0,0,0,0):ae.buffers.color.setClear(1,1,1,1),ae.buffers.depth.setTest(!0),ae.setScissorTest(!1);let te=_!==this.type;te&&m.traverse(function(he){he.material&&(Array.isArray(he.material)?he.material.forEach(me=>me.needsUpdate=!0):he.material.needsUpdate=!0)});for(let he=0,me=T.length;he<me;he++){let ve=T[he],fe=ve.shadow;if(fe===void 0){yt("WebGLShadowMap:",ve,"has no shadow.");continue}if(fe.autoUpdate===!1&&fe.needsUpdate===!1)continue;s.copy(fe.mapSize);let be=fe.getFrameExtents();s.multiply(be),r.copy(fe.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/be.x),s.x=r.x*be.x,fe.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/be.y),s.y=r.y*be.y,fe.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(fe.camera._reversedDepth=B,fe.map===null||te===!0){if(fe.map!==null&&(fe.map.depthTexture!==null&&(fe.map.depthTexture.dispose(),fe.map.depthTexture=null),fe.map.dispose()),this.type===ar){if(ve.isPointLight){yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}fe.map=new Un(s.x,s.y,{format:Ki,type:Qn,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),fe.map.texture.name=ve.name+".shadowMap",fe.map.depthTexture=new Li(s.x,s.y,In),fe.map.depthTexture.name=ve.name+".shadowMapDepth",fe.map.depthTexture.format=ui,fe.map.depthTexture.compareFunction=null,fe.map.depthTexture.minFilter=en,fe.map.depthTexture.magFilter=en}else ve.isPointLight?(fe.map=new ma(s.x),fe.map.depthTexture=new Or(s.x,Kn)):(fe.map=new Un(s.x,s.y),fe.map.depthTexture=new Li(s.x,s.y,Kn)),fe.map.depthTexture.name=ve.name+".shadowMap",fe.map.depthTexture.format=ui,this.type===ia?(fe.map.depthTexture.compareFunction=B?Oc:Fc,fe.map.depthTexture.minFilter=Rn,fe.map.depthTexture.magFilter=Rn):(fe.map.depthTexture.compareFunction=null,fe.map.depthTexture.minFilter=en,fe.map.depthTexture.magFilter=en);fe.camera.updateProjectionMatrix()}fe.map.isWebGLCubeRenderTarget!==!0&&(fe.map.width!==s.x||fe.map.height!==s.y)&&fe.map.setSize(s.x,s.y);let Y=fe.map.isWebGLCubeRenderTarget?6:fe.getViewportCount();ve.isPointLight!==!0&&fe.updateMatrices(ve,b);let ie=(fe.camera.layers.mask&4294967294)!==0?fe.camera.layers:b.layers;for(let K=0;K<Y;K++){let xe=fe.getCamera(K);if(ve.isPointLight){let z=fe.camera,I=fe.matrix,R=ve.distance||z.far;R!==z.far&&(z.far=R,z.updateProjectionMatrix()),da.setFromMatrixPosition(ve.matrixWorld),z.position.copy(da),Yc.copy(z.position),Yc.add(d_[K]),z.up.copy(p_[K]),z.lookAt(Yc),z.updateMatrixWorld(),I.makeTranslation(-da.x,-da.y,-da.z),tf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),fe._frustum.setFromProjectionMatrix(tf,z.coordinateSystem,z.reversedDepth)}if(fe.map.isWebGLCubeRenderTarget)i.setRenderTarget(fe.map,K),i.clear();else{K===0&&(i.setRenderTarget(fe.map),i.clear());let z=fe.getViewport(K);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),ae.viewport(a)}n=fe.getFrustum(K),M(m,b,xe,ve,ie,this.type)}fe.isPointLightShadow!==!0&&this.type===ar&&y(fe,b),fe.needsUpdate=!1}_=this.type,p.needsUpdate=!1,i.setRenderTarget(X,L,ee)};function y(T,m){let b=e.update(A);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Un(s.x,s.y,{format:Ki,type:Qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(m,null,b,u,A,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(m,null,b,d,A,null)}function E(T,m,b,X){let L=null,ee=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(ee!==void 0)L=ee;else if(L=b.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let ae=L.uuid,te=m.uuid,he=c[ae];he===void 0&&(he={},c[ae]=he);let me=he[te];me===void 0&&(me=L.clone(),he[te]=me,m.addEventListener("dispose",D)),L=me}if(L.visible=m.visible,L.wireframe=m.wireframe,X===ar?L.side=m.shadowSide!==null?m.shadowSide:m.side:L.side=m.shadowSide!==null?m.shadowSide:f[m.side],L.alphaMap=m.alphaMap,L.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,L.map=m.map,L.clipShadows=m.clipShadows,L.clippingPlanes=m.clippingPlanes,L.clipIntersection=m.clipIntersection,L.displacementMap=m.displacementMap,L.displacementScale=m.displacementScale,L.displacementBias=m.displacementBias,L.wireframeLinewidth=m.wireframeLinewidth,L.linewidth=m.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let ae=i.properties.get(L);ae.light=b}return L}function M(T,m,b,X,L,ee){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&ee===ar)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let he=e.update(T),me=T.material;if(Array.isArray(me)){let ve=he.groups;for(let fe=0,be=ve.length;fe<be;fe++){let B=ve[fe],Y=me[B.materialIndex];if(Y&&Y.visible){let ie=E(T,Y,X,ee);T.onBeforeShadow(i,T,m,b,he,ie,B),i.renderBufferDirect(b,null,he,ie,T,B),T.onAfterShadow(i,T,m,b,he,ie,B)}}}else if(me.visible){let ve=E(T,me,X,ee);T.onBeforeShadow(i,T,m,b,he,ve,null),i.renderBufferDirect(b,null,he,ve,T,null),T.onAfterShadow(i,T,m,b,he,ve,null)}}let te=T.children;for(let he=0,me=te.length;he<me;he++)M(te[he],m,b,X,L,ee)}function D(T){T.target.removeEventListener("dispose",D);for(let b in c){let X=c[b],L=T.target.uuid;L in X&&(X[L].dispose(),delete X[L])}}}function g_(i,e){function t(){let J=!1,we=new Jt,Ue=null,ke=new Jt(0,0,0,0);return{setMask:function(qe){Ue!==qe&&!J&&(i.colorMask(qe,qe,qe,qe),Ue=qe)},setLocked:function(qe){J=qe},setClear:function(qe,Ye,mt,Le,At){At===!0&&(qe*=Le,Ye*=Le,mt*=Le),we.set(qe,Ye,mt,Le),ke.equals(we)===!1&&(i.clearColor(qe,Ye,mt,Le),ke.copy(we))},reset:function(){J=!1,Ue=null,ke.set(-1,0,0,0)}}}function n(){let J=!1,we=!1,Ue=null,ke=null,qe=null;return{setReversed:function(Ye){if(we!==Ye){let mt=e.get("EXT_clip_control");Ye?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),we=Ye;let Le=qe;qe=null,this.setClear(Le)}},getReversed:function(){return we},setTest:function(Ye){Ye?v(i.DEPTH_TEST):C(i.DEPTH_TEST)},setMask:function(Ye){Ue!==Ye&&!J&&(i.depthMask(Ye),Ue=Ye)},setFunc:function(Ye){if(we&&(Ye=bu[Ye]),ke!==Ye){switch(Ye){case Qa:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case no:i.depthFunc(i.GEQUAL);break;case io:i.depthFunc(i.GREATER);break;case so:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=Ye}},setLocked:function(Ye){J=Ye},setClear:function(Ye){qe!==Ye&&(qe=Ye,we&&(Ye=1-Ye),i.clearDepth(Ye))},reset:function(){J=!1,Ue=null,ke=null,qe=null,we=!1}}}function s(){let J=!1,we=null,Ue=null,ke=null,qe=null,Ye=null,mt=null,Le=null,At=null;return{setTest:function(je){J||(je?v(i.STENCIL_TEST):C(i.STENCIL_TEST))},setMask:function(je){we!==je&&!J&&(i.stencilMask(je),we=je)},setFunc:function(je,Ze,gt){(Ue!==je||ke!==Ze||qe!==gt)&&(i.stencilFunc(je,Ze,gt),Ue=je,ke=Ze,qe=gt)},setOp:function(je,Ze,gt){(Ye!==je||mt!==Ze||Le!==gt)&&(i.stencilOp(je,Ze,gt),Ye=je,mt=Ze,Le=gt)},setLocked:function(je){J=je},setClear:function(je){At!==je&&(i.clearStencil(je),At=je)},reset:function(){J=!1,we=null,Ue=null,ke=null,qe=null,Ye=null,mt=null,Le=null,At=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],A=null,p=!1,_=null,y=null,E=null,M=null,D=null,T=null,m=null,b=new lt(0,0,0),X=0,L=!1,ee=null,ae=null,te=null,he=null,me=null,ve=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),fe=!1,be=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(be=parseFloat(/^WebGL (\d)/.exec(B)[1]),fe=be>=1):B.indexOf("OpenGL ES")!==-1&&(be=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),fe=be>=2);let Y=null,ie={},K=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),z=new Jt().fromArray(K),I=new Jt().fromArray(xe);function R(J,we,Ue,ke){let qe=new Uint8Array(4),Ye=i.createTexture();i.bindTexture(J,Ye),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<Ue;mt++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,qe):i.texImage2D(we+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qe);return Ye}let N={};N[i.TEXTURE_2D]=R(i.TEXTURE_2D,i.TEXTURE_2D,1),N[i.TEXTURE_CUBE_MAP]=R(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[i.TEXTURE_2D_ARRAY]=R(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),N[i.TEXTURE_3D]=R(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),v(i.DEPTH_TEST),a.setFunc(Hs),Q(!1),le(gc),v(i.CULL_FACE),P(_s);function v(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function C(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function G(J,we){return J===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===we&&u[i.READ_FRAMEBUFFER]===we?!1:(i.bindFramebuffer(i.FRAMEBUFFER,we),u[i.DRAW_FRAMEBUFFER]=we,u[i.READ_FRAMEBUFFER]=we,!0):u[J]===we?!1:(i.bindFramebuffer(J,we),u[J]=we,!0)}function se(J){return J===i.FRAMEBUFFER&&(J=i.DRAW_FRAMEBUFFER),u[J]||null}function V(J,we){let Ue=g,ke=!1;if(J){Ue=d.get(we),Ue===void 0&&(Ue=[],d.set(we,Ue));let qe=J.textures;if(Ue.length!==qe.length||Ue[0]!==i.COLOR_ATTACHMENT0){for(let Ye=0,mt=qe.length;Ye<mt;Ye++)Ue[Ye]=i.COLOR_ATTACHMENT0+Ye;Ue.length=qe.length,ke=!0}}else Ue[0]!==i.BACK&&(Ue[0]=i.BACK,ke=!0);ke&&i.drawBuffers(Ue)}function Z(J){return A!==J?(i.useProgram(J),A=J,!0):!1}let O={[xs]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};O[Zh]=i.MIN,O[Jh]=i.MAX;let H={[$h]:i.ZERO,[Kh]:i.ONE,[Qh]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[su]:i.SRC_ALPHA_SATURATE,[nu]:i.DST_COLOR,[eu]:i.DST_ALPHA,[jh]:i.ONE_MINUS_SRC_COLOR,[vc]:i.ONE_MINUS_SRC_ALPHA,[iu]:i.ONE_MINUS_DST_COLOR,[tu]:i.ONE_MINUS_DST_ALPHA,[ru]:i.CONSTANT_COLOR,[au]:i.ONE_MINUS_CONSTANT_COLOR,[ou]:i.CONSTANT_ALPHA,[lu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(J,we,Ue,ke,qe,Ye,mt,Le,At,je){if(J===_s){p===!0&&(C(i.BLEND),p=!1);return}if(p===!1&&(v(i.BLEND),p=!0),J!==Xh){if(J!==_||je!==L){if((y!==xs||D!==xs)&&(i.blendEquation(i.FUNC_ADD),y=xs,D=xs),je)switch(J){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $n:i.blendFunc(i.ONE,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",J);break}else switch(J){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _c:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",J);break}E=null,M=null,T=null,m=null,b.set(0,0,0),X=0,_=J,L=je}return}qe=qe||we,Ye=Ye||Ue,mt=mt||ke,(we!==y||qe!==D)&&(i.blendEquationSeparate(O[we],O[qe]),y=we,D=qe),(Ue!==E||ke!==M||Ye!==T||mt!==m)&&(i.blendFuncSeparate(H[Ue],H[ke],H[Ye],H[mt]),E=Ue,M=ke,T=Ye,m=mt),(Le.equals(b)===!1||At!==X)&&(i.blendColor(Le.r,Le.g,Le.b,At),b.copy(Le),X=At),_=J,L=!1}function q(J,we){J.side===ht?C(i.CULL_FACE):v(i.CULL_FACE);let Ue=J.side===sn;we&&(Ue=!Ue),Q(Ue),J.blending===Ji&&J.transparent===!1?P(_s):P(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),r.setMask(J.colorWrite);let ke=J.stencilWrite;o.setTest(ke),ke&&(o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Se(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?v(i.SAMPLE_ALPHA_TO_COVERAGE):C(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(J){ee!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),ee=J)}function le(J){J!==Vh?(v(i.CULL_FACE),J!==ae&&(J===gc?i.cullFace(i.BACK):J===Hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):C(i.CULL_FACE),ae=J}function ce(J){J!==te&&(fe&&i.lineWidth(J),te=J)}function Se(J,we,Ue){J?(v(i.POLYGON_OFFSET_FILL),(he!==we||me!==Ue)&&(he=we,me=Ue,a.getReversed()&&(we=-we,Ue=-Ue),i.polygonOffset(we,Ue))):C(i.POLYGON_OFFSET_FILL)}function Ie(J){J?v(i.SCISSOR_TEST):C(i.SCISSOR_TEST)}function ze(J){J===void 0&&(J=i.TEXTURE0+ve-1),Y!==J&&(i.activeTexture(J),Y=J)}function W(J,we,Ue){Ue===void 0&&(Y===null?Ue=i.TEXTURE0+ve-1:Ue=Y);let ke=ie[Ue];ke===void 0&&(ke={type:void 0,texture:void 0},ie[Ue]=ke),(ke.type!==J||ke.texture!==we)&&(Y!==Ue&&(i.activeTexture(Ue),Y=Ue),i.bindTexture(J,we||N[J]),ke.type=J,ke.texture=we)}function ct(){let J=ie[Y];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(J){_t("WebGLState:",J)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(J){_t("WebGLState:",J)}}function Ge(){try{i.texSubImage2D(...arguments)}catch(J){_t("WebGLState:",J)}}function Ut(){try{i.texSubImage3D(...arguments)}catch(J){_t("WebGLState:",J)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(J){_t("WebGLState:",J)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(J){_t("WebGLState:",J)}}function F(){try{i.texStorage2D(...arguments)}catch(J){_t("WebGLState:",J)}}function S(){try{i.texStorage3D(...arguments)}catch(J){_t("WebGLState:",J)}}function pe(){try{i.texImage2D(...arguments)}catch(J){_t("WebGLState:",J)}}function Pe(){try{i.texImage3D(...arguments)}catch(J){_t("WebGLState:",J)}}function Re(J){return f[J]!==void 0?f[J]:i.getParameter(J)}function We(J,we){f[J]!==we&&(i.pixelStorei(J,we),f[J]=we)}function Oe(J){z.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),z.copy(J))}function Me(J){I.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),I.copy(J))}function Ee(J,we){let Ue=c.get(we);Ue===void 0&&(Ue=new WeakMap,c.set(we,Ue));let ke=Ue.get(J);ke===void 0&&(ke=i.getUniformBlockIndex(we,J.name),i.uniformBlockBinding(we,ke,ke),Ue.set(J,ke))}function Xe(J,we,Ue){let qe=c.get(we).get(J);l[qe]!==Ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,qe,Ue),l[qe]=Ue)}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Y=null,ie={},u={},l={},d=new WeakMap,g=[],A=null,p=!1,_=null,y=null,E=null,M=null,D=null,T=null,m=null,b=new lt(0,0,0),X=0,L=!1,ee=null,ae=null,te=null,he=null,me=null,z.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:v,disable:C,bindFramebuffer:G,getBoundFramebuffer:se,drawBuffers:V,useProgram:Z,setBlending:P,setMaterial:q,setFlipSided:Q,setCullFace:le,setLineWidth:ce,setPolygonOffset:Se,setScissorTest:Ie,activeTexture:ze,bindTexture:W,unbindTexture:ct,compressedTexImage2D:it,compressedTexImage3D:zt,texImage2D:pe,texImage3D:Pe,pixelStorei:We,getParameter:Re,updateUBOMapping:Ee,uniformBlockBinding:Xe,texStorage2D:F,texStorage3D:S,texSubImage2D:Ge,texSubImage3D:Ut,compressedTexSubImage2D:st,compressedTexSubImage3D:pt,scissor:Oe,viewport:Me,reset:nt}}function __(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,A=new FinalizationRegistry(F=>g.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,S){return p?new OffscreenCanvas(F,S):Rr("canvas")}function y(F,S,pe){let Pe=1,Re=pt(F);if((Re.width>pe||Re.height>pe)&&(Pe=pe/Math.max(Re.width,Re.height)),Pe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let We=Math.floor(Pe*Re.width),Oe=Math.floor(Pe*Re.height);u===void 0&&(u=_(We,Oe));let Me=S?_(We,Oe):u;return Me.width=We,Me.height=Oe,Me.getContext("2d").drawImage(F,0,0,We,Oe),yt("WebGLRenderer: Texture has been resized from ("+Re.width+"x"+Re.height+") to ("+We+"x"+Oe+")."),Me}else return"data"in F&&yt("WebGLRenderer: Image in DataTexture is too big ("+Re.width+"x"+Re.height+")."),F;return F}function E(F){return F.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function M(F){i.generateMipmap(F)}function D(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(F,S,pe,Pe,Re,We=!1){if(F!==null){if(i[F]!==void 0)return i[F];yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Oe;Pe&&(Oe=e.get("EXT_texture_norm16"),Oe||yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Me=S;if(S===i.RED&&(pe===i.FLOAT&&(Me=i.R32F),pe===i.HALF_FLOAT&&(Me=i.R16F),pe===i.UNSIGNED_BYTE&&(Me=i.R8),pe===i.UNSIGNED_SHORT&&Oe&&(Me=Oe.R16_EXT),pe===i.SHORT&&Oe&&(Me=Oe.R16_SNORM_EXT)),S===i.RED_INTEGER&&(pe===i.UNSIGNED_BYTE&&(Me=i.R8UI),pe===i.UNSIGNED_SHORT&&(Me=i.R16UI),pe===i.UNSIGNED_INT&&(Me=i.R32UI),pe===i.BYTE&&(Me=i.R8I),pe===i.SHORT&&(Me=i.R16I),pe===i.INT&&(Me=i.R32I)),S===i.RG&&(pe===i.FLOAT&&(Me=i.RG32F),pe===i.HALF_FLOAT&&(Me=i.RG16F),pe===i.UNSIGNED_BYTE&&(Me=i.RG8),pe===i.UNSIGNED_SHORT&&Oe&&(Me=Oe.RG16_EXT),pe===i.SHORT&&Oe&&(Me=Oe.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(pe===i.UNSIGNED_BYTE&&(Me=i.RG8UI),pe===i.UNSIGNED_SHORT&&(Me=i.RG16UI),pe===i.UNSIGNED_INT&&(Me=i.RG32UI),pe===i.BYTE&&(Me=i.RG8I),pe===i.SHORT&&(Me=i.RG16I),pe===i.INT&&(Me=i.RG32I)),S===i.RGB_INTEGER&&(pe===i.UNSIGNED_BYTE&&(Me=i.RGB8UI),pe===i.UNSIGNED_SHORT&&(Me=i.RGB16UI),pe===i.UNSIGNED_INT&&(Me=i.RGB32UI),pe===i.BYTE&&(Me=i.RGB8I),pe===i.SHORT&&(Me=i.RGB16I),pe===i.INT&&(Me=i.RGB32I)),S===i.RGBA_INTEGER&&(pe===i.UNSIGNED_BYTE&&(Me=i.RGBA8UI),pe===i.UNSIGNED_SHORT&&(Me=i.RGBA16UI),pe===i.UNSIGNED_INT&&(Me=i.RGBA32UI),pe===i.BYTE&&(Me=i.RGBA8I),pe===i.SHORT&&(Me=i.RGBA16I),pe===i.INT&&(Me=i.RGBA32I)),S===i.RGB&&(pe===i.UNSIGNED_SHORT&&Oe&&(Me=Oe.RGB16_EXT),pe===i.SHORT&&Oe&&(Me=Oe.RGB16_SNORM_EXT),pe===i.UNSIGNED_INT_5_9_9_9_REV&&(Me=i.RGB9_E5),pe===i.UNSIGNED_INT_10F_11F_11F_REV&&(Me=i.R11F_G11F_B10F)),S===i.RGBA){let Ee=We?Er:Nt.getTransfer(Re);pe===i.FLOAT&&(Me=i.RGBA32F),pe===i.HALF_FLOAT&&(Me=i.RGBA16F),pe===i.UNSIGNED_BYTE&&(Me=Ee===qt?i.SRGB8_ALPHA8:i.RGBA8),pe===i.UNSIGNED_SHORT&&Oe&&(Me=Oe.RGBA16_EXT),pe===i.SHORT&&Oe&&(Me=Oe.RGBA16_SNORM_EXT),pe===i.UNSIGNED_SHORT_4_4_4_4&&(Me=i.RGBA4),pe===i.UNSIGNED_SHORT_5_5_5_1&&(Me=i.RGB5_A1)}return(Me===i.R16F||Me===i.R32F||Me===i.RG16F||Me===i.RG32F||Me===i.RGBA16F||Me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function m(F,S){let pe;return F?S===null||S===Kn||S===vs?pe=i.DEPTH24_STENCIL8:S===In?pe=i.DEPTH32F_STENCIL8:S===or&&(pe=i.DEPTH24_STENCIL8,yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Kn||S===vs?pe=i.DEPTH_COMPONENT24:S===In?pe=i.DEPTH_COMPONENT32F:S===or&&(pe=i.DEPTH_COMPONENT16),pe}function b(F,S){return E(F)===!0||F.isFramebufferTexture&&F.minFilter!==en&&F.minFilter!==Rn?Math.log2(Math.max(S.width,S.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?S.mipmaps.length:1}function X(F){let S=new WeakRef(F);n.get(F).__ref=S,g.add(S),A.register(F,S,S)}function L(F){let S=n.get(F).__ref;S!==void 0&&(g.delete(S),A.unregister(S))}function ee(F){te(F.target)}function ae(F){he(F.target)}function te(F){F.removeEventListener("dispose",ee),L(F),ve(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function he(F){F.removeEventListener("dispose",ae),L(F),be(F)}function me(){for(let F of g){let S=F.deref();S!==void 0&&(S.isRenderTarget===!0?he(S):te(S))}g.clear(),f.clear()}function ve(F){let S=n.get(F);if(S.__webglInit===void 0)return;let pe=F.source,Pe=d.get(pe);if(Pe){let Re=Pe[S.__cacheKey];Re.usedTimes--,Re.usedTimes===0&&fe(F),Object.keys(Pe).length===0&&d.delete(pe)}n.remove(F)}function fe(F){let S=n.get(F);i.deleteTexture(S.__webglTexture);let pe=F.source,Pe=d.get(pe);delete Pe[S.__cacheKey],a.memory.textures--}function be(F){let S=n.get(F);S.__depthDisposeCallback&&S.__depthDisposeCallback();let pe=F.depthTexture;if(pe&&pe.renderTarget===F&&te(pe),F.isWebGLCubeRenderTarget)for(let Re=0;Re<6;Re++){if(Array.isArray(S.__webglFramebuffer[Re]))for(let We=0;We<S.__webglFramebuffer[Re].length;We++)i.deleteFramebuffer(S.__webglFramebuffer[Re][We]);else i.deleteFramebuffer(S.__webglFramebuffer[Re]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Re])}else{if(Array.isArray(S.__webglFramebuffer))for(let Re=0;Re<S.__webglFramebuffer.length;Re++)i.deleteFramebuffer(S.__webglFramebuffer[Re]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Re=0;Re<S.__webglColorRenderbuffer.length;Re++)S.__webglColorRenderbuffer[Re]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Re]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Pe=F.textures;for(let Re=0,We=Pe.length;Re<We;Re++){let Oe=n.get(Pe[Re]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),a.memory.textures--),n.remove(Pe[Re])}n.remove(F)}let B=0;function Y(){B=0}function ie(){return B}function K(F){B=F}function xe(){let F=B;return F>=s.maxTextures&&yt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,F}function z(F){let S=[];return S.push(F.wrapS),S.push(F.wrapT),S.push(F.wrapR||0),S.push(F.magFilter),S.push(F.minFilter),S.push(F.anisotropy),S.push(F.internalFormat),S.push(F.format),S.push(F.type),S.push(F.generateMipmaps),S.push(F.mipmapsAutoUpdate),S.push(F.premultiplyAlpha),S.push(F.flipY),S.push(F.unpackAlignment),S.push(F.colorSpace),S.join()}function I(F,S){let pe=n.get(F);if(F.isVideoTexture&&Ut(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&pe.__version!==F.version){let Pe=F.image;if(Pe===null)yt("WebGLRenderer: Texture marked for update but no image data found.");else if(Pe.complete===!1)yt("WebGLRenderer: Texture marked for update but image is incomplete");else{P(pe,F,S);return}}else F.isExternalTexture&&(pe.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,pe.__webglTexture,i.TEXTURE0+S)}function R(F,S){let pe=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&pe.__version!==F.version){P(pe,F,S);return}else F.isExternalTexture&&(pe.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,pe.__webglTexture,i.TEXTURE0+S)}function N(F,S){let pe=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&pe.__version!==F.version){P(pe,F,S);return}t.bindTexture(i.TEXTURE_3D,pe.__webglTexture,i.TEXTURE0+S)}function v(F,S){let pe=n.get(F);if(F.version>0&&pe.__version!==F.version){q(pe,F,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture,i.TEXTURE0+S)}let C={[hn]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},G={[en]:i.NEAREST,[Do]:i.NEAREST_MIPMAP_NEAREST,[Cc]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[uu]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},se={[mu]:i.NEVER,[Bc]:i.ALWAYS,[gu]:i.LESS,[Fc]:i.LEQUAL,[_u]:i.EQUAL,[Oc]:i.GEQUAL,[xu]:i.GREATER,[yu]:i.NOTEQUAL};function V(F,S){let pe=S.magFilter,Pe=S.minFilter;if(S.type===In&&S.format!==ui&&S.format!==gi&&e.has("OES_texture_float_linear")===!1&&((pe!==en||Pe!==en&&Pe!==Do)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),pe=en,Pe=Pe!==en&&Pe!==Rn&&S.mipmaps.length>0?Do:en),i.texParameteri(F,i.TEXTURE_WRAP_S,C[S.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,C[S.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,C[S.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,G[pe]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,G[Pe]),S.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,se[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==Cc&&S.minFilter!==ys||S.type===In&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Z(F,S){let pe=!1;F.__webglInit===void 0&&(F.__webglInit=!0,S.addEventListener("dispose",ee),X(S));let Pe=S.source,Re=d.get(Pe);Re===void 0&&(Re={},d.set(Pe,Re));let We=z(S);if(We!==F.__cacheKey){Re[We]===void 0&&(Re[We]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,pe=!0),Re[We].usedTimes++;let Oe=Re[F.__cacheKey];Oe!==void 0&&(Re[F.__cacheKey].usedTimes--,Oe.usedTimes===0&&fe(S)),F.__cacheKey=We,F.__webglTexture=Re[We].texture}return pe}function O(F,S,pe){return Math.floor(Math.floor(F/pe)/S)}function H(F,S,pe,Pe){let We=F.updateRanges;if(We.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,pe,Pe,S.data);else{We.sort((nt,J)=>nt.start-J.start);let Oe=0;for(let nt=1;nt<We.length;nt++){let J=We[Oe],we=We[nt],Ue=J.start+J.count,ke=O(we.start,S.width,4),qe=O(J.start,S.width,4);we.start<=Ue+1&&ke===qe&&O(we.start+we.count-1,S.width,4)===ke?J.count=Math.max(J.count,we.start+we.count-J.start):(++Oe,We[Oe]=we)}We.length=Oe+1;let Me=t.getParameter(i.UNPACK_ROW_LENGTH),Ee=t.getParameter(i.UNPACK_SKIP_PIXELS),Xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let nt=0,J=We.length;nt<J;nt++){let we=We[nt],Ue=Math.floor(we.start/4),ke=Math.ceil(we.count/4),qe=Ue%S.width,Ye=Math.floor(Ue/S.width),mt=ke,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,qe,Ye,mt,Le,pe,Pe,S.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe)}}function P(F,S,pe){let Pe=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Pe=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Pe=i.TEXTURE_3D);let Re=Z(F,S),We=S.source;t.bindTexture(Pe,F.__webglTexture,i.TEXTURE0+pe);let Oe=n.get(We);if(We.version!==Oe.__version||Re===!0){if(t.activeTexture(i.TEXTURE0+pe),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Le=Nt.getPrimaries(Nt.workingColorSpace),At=S.colorSpace===ei?null:Nt.getPrimaries(S.colorSpace),je=S.colorSpace===ei||Le===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Ee=y(S.image,!1,s.maxTextureSize);Ee=st(S,Ee);let Xe=r.convert(S.format,S.colorSpace),nt=r.convert(S.type),J=T(S.internalFormat,Xe,nt,S.normalized,S.colorSpace,S.isVideoTexture);V(Pe,S);let we,Ue=S.mipmaps,ke=S.isVideoTexture!==!0,qe=Oe.__version===void 0||Re===!0,Ye=We.dataReady,mt=b(S,Ee);if(S.isDepthTexture)J=m(S.format===gi,S.type),qe&&(ke?t.texStorage2D(i.TEXTURE_2D,1,J,Ee.width,Ee.height):t.texImage2D(i.TEXTURE_2D,0,J,Ee.width,Ee.height,0,Xe,nt,null));else if(S.isDataTexture)if(Ue.length>0){ke&&qe&&t.texStorage2D(i.TEXTURE_2D,mt,J,Ue[0].width,Ue[0].height);for(let Le=0,At=Ue.length;Le<At;Le++)we=Ue[Le],ke?Ye&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,we.width,we.height,Xe,nt,we.data):t.texImage2D(i.TEXTURE_2D,Le,J,we.width,we.height,0,Xe,nt,we.data);S.generateMipmaps=!1}else ke?(qe&&t.texStorage2D(i.TEXTURE_2D,mt,J,Ee.width,Ee.height),Ye&&H(S,Ee,Xe,nt)):t.texImage2D(i.TEXTURE_2D,0,J,Ee.width,Ee.height,0,Xe,nt,Ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ke&&qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,J,Ue[0].width,Ue[0].height,Ee.depth);for(let Le=0,At=Ue.length;Le<At;Le++)if(we=Ue[Le],S.format!==jn)if(Xe!==null)if(ke){if(Ye)if(S.layerUpdates.size>0){let je=Xc(we.width,we.height,S.format,S.type);for(let Ze of S.layerUpdates){let gt=we.data.subarray(Ze*je/we.data.BYTES_PER_ELEMENT,(Ze+1)*je/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Ze,we.width,we.height,1,Xe,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,we.width,we.height,Ee.depth,Xe,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,J,we.width,we.height,Ee.depth,0,we.data,0,0);else yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,we.width,we.height,Ee.depth,Xe,nt,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,J,we.width,we.height,Ee.depth,0,Xe,nt,we.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ke&&qe&&t.texStorage2D(i.TEXTURE_2D,mt,J,Ue[0].width,Ue[0].height);for(let Le=0,At=Ue.length;Le<At;Le++)we=Ue[Le],S.format!==jn?Xe!==null?ke?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,we.width,we.height,Xe,we.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,J,we.width,we.height,0,we.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?Ye&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,we.width,we.height,Xe,nt,we.data):t.texImage2D(i.TEXTURE_2D,Le,J,we.width,we.height,0,Xe,nt,we.data)}else if(S.isDataArrayTexture)if(ke){if(qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,J,Ee.width,Ee.height,Ee.depth),Ye)if(S.layerUpdates.size>0){let Le=Xc(Ee.width,Ee.height,S.format,S.type);for(let At of S.layerUpdates){let je=Ee.data.subarray(At*Le/Ee.data.BYTES_PER_ELEMENT,(At+1)*Le/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,Ee.width,Ee.height,1,Xe,nt,je)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Xe,nt,Ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Ee.width,Ee.height,Ee.depth,0,Xe,nt,Ee.data);else if(S.isData3DTexture)ke?(qe&&t.texStorage3D(i.TEXTURE_3D,mt,J,Ee.width,Ee.height,Ee.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Xe,nt,Ee.data)):t.texImage3D(i.TEXTURE_3D,0,J,Ee.width,Ee.height,Ee.depth,0,Xe,nt,Ee.data);else if(S.isFramebufferTexture){if(qe)if(ke)t.texStorage2D(i.TEXTURE_2D,mt,J,Ee.width,Ee.height);else{let Le=Ee.width,At=Ee.height;for(let je=0;je<mt;je++)t.texImage2D(i.TEXTURE_2D,je,J,Le,At,0,Xe,nt,null),Le>>=1,At>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),Ee.hasAttribute("drawable")||Ee.setAttribute("drawable",""),Ee.parentNode!==Le){Le.appendChild(Ee),f.add(S),Le.onpaint=gt=>{let $t=gt.changedElements;for(let mn of f)$t.includes(mn.image)&&(mn.needsUpdate=!0)},Le.requestPaint();return}let At;try{At=Le.getElementImageDefaultSize(Ee)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;Le.requestPaint();return}let je=Math.ceil(At.width),Ze=Math.ceil(At.height);if(je===0||Ze===0)return;(qe||F.__width!==je||F.__height!==Ze)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,je,Ze,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=je,F.__height=Ze),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ee,{width:je,height:Ze}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(ke&&qe){let Le=pt(Ue[0]);t.texStorage2D(i.TEXTURE_2D,mt,J,Le.width,Le.height)}for(let Le=0,At=Ue.length;Le<At;Le++)we=Ue[Le],ke?Ye&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Xe,nt,we):t.texImage2D(i.TEXTURE_2D,Le,J,Xe,nt,we);S.generateMipmaps=!1}else if(ke){if(qe){let Le=pt(Ee);t.texStorage2D(i.TEXTURE_2D,mt,J,Le.width,Le.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe,nt,Ee)}else t.texImage2D(i.TEXTURE_2D,0,J,Xe,nt,Ee);E(S)&&S.mipmapsAutoUpdate===!0&&M(Pe),Oe.__version=We.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function q(F,S,pe){if(S.image.length!==6)return;let Pe=Z(F,S),Re=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+pe);let We=n.get(Re);if(Re.version!==We.__version||Pe===!0){t.activeTexture(i.TEXTURE0+pe);let Oe=Nt.getPrimaries(Nt.workingColorSpace),Me=S.colorSpace===ei?null:Nt.getPrimaries(S.colorSpace),Ee=S.colorSpace===ei||Oe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Xe=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,J=[];for(let Ze=0;Ze<6;Ze++)!Xe&&!nt?J[Ze]=y(S.image[Ze],!0,s.maxCubemapSize):J[Ze]=nt?S.image[Ze].image:S.image[Ze],J[Ze]=st(S,J[Ze]);let we=J[0],Ue=r.convert(S.format,S.colorSpace),ke=r.convert(S.type),qe=T(S.internalFormat,Ue,ke,S.normalized,S.colorSpace),Ye=S.isVideoTexture!==!0,mt=We.__version===void 0||Pe===!0,Le=Re.dataReady,At=b(S,we);V(i.TEXTURE_CUBE_MAP,S);let je;if(S.isDepthTexture){if(qe=m(S.format===gi,S.type),mt)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,qe,we.width,we.height);else for(let Ze=0;Ze<6;Ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,qe,we.width,we.height,0,Ue,ke,null)}else if(Xe){Ye&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,At,qe,we.width,we.height);for(let Ze=0;Ze<6;Ze++){je=J[Ze].mipmaps;for(let gt=0;gt<je.length;gt++){let $t=je[gt];S.format!==jn?Ue!==null?Ye?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,gt,0,0,$t.width,$t.height,Ue,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,gt,qe,$t.width,$t.height,0,$t.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,gt,0,0,$t.width,$t.height,Ue,ke,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,gt,qe,$t.width,$t.height,0,Ue,ke,$t.data)}}}else{if(je=S.mipmaps,Ye&&mt){je.length>0&&At++;let Ze=pt(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,At,qe,Ze.width,Ze.height)}for(let Ze=0;Ze<6;Ze++)if(nt){Ye?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,0,0,J[Ze].width,J[Ze].height,Ue,ke,J[Ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,qe,J[Ze].width,J[Ze].height,0,Ue,ke,J[Ze].data);for(let gt=0;gt<je.length;gt++){let mn=je[gt].image[Ze].image;Ye?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,gt+1,0,0,mn.width,mn.height,Ue,ke,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,gt+1,qe,mn.width,mn.height,0,Ue,ke,mn.data)}}else{Ye?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,0,0,Ue,ke,J[Ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,qe,Ue,ke,J[Ze]);for(let gt=0;gt<je.length;gt++){let $t=je[gt];Ye?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,gt+1,0,0,Ue,ke,$t.image[Ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,gt+1,qe,Ue,ke,$t.image[Ze])}}}E(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),We.__version=Re.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function Q(F,S,pe,Pe,Re,We){let Oe=r.convert(pe.format,pe.colorSpace),Me=r.convert(pe.type),Ee=T(pe.internalFormat,Oe,Me,pe.normalized,pe.colorSpace),Xe=n.get(S),nt=n.get(pe);if(nt.__renderTarget=S,!Xe.__hasExternalTextures){let J=Math.max(1,S.width>>We),we=Math.max(1,S.height>>We);Re===i.TEXTURE_3D||Re===i.TEXTURE_2D_ARRAY?t.texImage3D(Re,We,Ee,J,we,S.depth,0,Oe,Me,null):t.texImage2D(Re,We,Ee,J,we,0,Oe,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ge(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,Re,nt.__webglTexture,0,zt(S)):(Re===i.TEXTURE_2D||Re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pe,Re,nt.__webglTexture,We),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(F,S,pe){if(i.bindRenderbuffer(i.RENDERBUFFER,F),S.depthBuffer){let Pe=S.depthTexture,Re=Pe&&Pe.isDepthTexture?Pe.type:null,We=m(S.stencilBuffer,Re),Oe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ge(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),We,S.width,S.height):pe?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),We,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,We,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,F)}else{let Pe=S.textures;for(let Re=0;Re<Pe.length;Re++){let We=Pe[Re],Oe=r.convert(We.format,We.colorSpace),Me=r.convert(We.type),Ee=T(We.internalFormat,Oe,Me,We.normalized,We.colorSpace);Ge(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),Ee,S.width,S.height):pe?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),Ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(F,S,pe){let Pe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Re=n.get(S.depthTexture);Re.__renderTarget=S;let We=Pe?S.depthTexture.image[0]:S.depthTexture.image;(!Re.__webglTexture||We.width!==S.width||We.height!==S.height)&&(We.width=S.width,We.height=S.height,S.depthTexture.needsUpdate=!0),Pe?v(S.depthTexture,0):I(S.depthTexture,0);let Oe=Re.__webglTexture,Me=zt(S),Ee=Pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+pe:i.TEXTURE_2D,Xe=S.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ui)Ge(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xe,Ee,Oe,0,Me):i.framebufferTexture2D(i.FRAMEBUFFER,Xe,Ee,Oe,0);else if(S.depthTexture.format===gi)Ge(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xe,Ee,Oe,0,Me):i.framebufferTexture2D(i.FRAMEBUFFER,Xe,Ee,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(F){let S=n.get(F),pe=F.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==F.depthTexture){let Pe=F.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Pe){let Re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Pe.removeEventListener("dispose",Re)};Pe.addEventListener("dispose",Re),S.__depthDisposeCallback=Re}S.__boundDepthTexture=Pe}if(F.depthTexture&&!S.__autoAllocateDepthBuffer)if(pe)for(let Pe=0;Pe<6;Pe++)ce(S.__webglFramebuffer[Pe],F,Pe);else F.texture.mipmaps.length>0?ce(S.__webglFramebuffer[0],F,0):ce(S.__webglFramebuffer,F,0);else if(pe){S.__webglDepthbuffer=[];for(let Pe=0;Pe<6;Pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Pe]),S.__webglDepthbuffer[Pe]===void 0)S.__webglDepthbuffer[Pe]=i.createRenderbuffer(),le(S.__webglDepthbuffer[Pe],F,!1);else{let Re=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,We=S.__webglDepthbuffer[Pe];i.bindRenderbuffer(i.RENDERBUFFER,We),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,We)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),le(S.__webglDepthbuffer,F,!1);else{let Re=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,We=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,We),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,We)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(F,S,pe){let Pe=n.get(F);S!==void 0&&Q(Pe.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),pe!==void 0&&Se(F)}function ze(F){let S=F.texture,pe=n.get(F),Pe=n.get(S);F.addEventListener("dispose",ae),X(F);let Re=F.textures,We=F.isWebGLCubeRenderTarget===!0,Oe=Re.length>1;if(Oe||(Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture()),Pe.__version=S.version,a.memory.textures++),We){pe.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(S.mipmaps.length>0){pe.__webglFramebuffer[Me]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)pe.__webglFramebuffer[Me][Ee]=i.createFramebuffer()}else pe.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(S.mipmaps.length>0){pe.__webglFramebuffer=[];for(let Me=0;Me<S.mipmaps.length;Me++)pe.__webglFramebuffer[Me]=i.createFramebuffer()}else pe.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let Me=0,Ee=Re.length;Me<Ee;Me++){let Xe=n.get(Re[Me]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Ge(F)===!1){pe.__webglMultisampledFramebuffer=i.createFramebuffer(),pe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer);for(let Me=0;Me<Re.length;Me++){let Ee=Re[Me];pe.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,pe.__webglColorRenderbuffer[Me]);let Xe=r.convert(Ee.format,Ee.colorSpace),nt=r.convert(Ee.type),J=T(Ee.internalFormat,Xe,nt,Ee.normalized,Ee.colorSpace,F.isXRRenderTarget===!0),we=zt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,we,J,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(pe.__webglDepthRenderbuffer=i.createRenderbuffer(),le(pe.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(We){t.bindTexture(i.TEXTURE_CUBE_MAP,Pe.__webglTexture),V(i.TEXTURE_CUBE_MAP,S);for(let Me=0;Me<6;Me++)if(S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)Q(pe.__webglFramebuffer[Me][Ee],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ee);else Q(pe.__webglFramebuffer[Me],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);E(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let Me=0,Ee=Re.length;Me<Ee;Me++){let Xe=Re[Me],nt=n.get(Xe),J=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(J=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,nt.__webglTexture),V(J,Xe),Q(pe.__webglFramebuffer,F,Xe,i.COLOR_ATTACHMENT0+Me,J,0),E(Xe)&&M(J)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Me=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,Pe.__webglTexture),V(Me,S),S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)Q(pe.__webglFramebuffer[Ee],F,S,i.COLOR_ATTACHMENT0,Me,Ee);else Q(pe.__webglFramebuffer,F,S,i.COLOR_ATTACHMENT0,Me,0);E(S)?M(Me):S.mipmaps.length>0&&i.texParameteri(Me,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Se(F)}function W(F){let S=F.textures;for(let pe=0,Pe=S.length;pe<Pe;pe++){let Re=S[pe];if(E(Re)&&Re.mipmapsAutoUpdate===!0){let We=D(F),Oe=n.get(Re).__webglTexture;t.bindTexture(We,Oe),M(We),t.unbindTexture()}}}let ct=[];function it(F){if(F.samples>0){if(Ge(F)===!1){let S=F.textures,pe=F.width,Pe=F.height,Re=i.COLOR_BUFFER_BIT,We=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(F),Me=S.length>1;if(Me)for(let Xe=0;Xe<S.length;Xe++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Xe=0;Xe<S.length;Xe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Re|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Re|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Xe]);let nt=n.get(S[Xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,pe,Pe,0,0,pe,Pe,Re,i.NEAREST),l===!0&&(ct.length=0,ct.push(i.COLOR_ATTACHMENT0+Xe),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ct.push(We),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Xe=0;Xe<S.length;Xe++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Xe]);let nt=n.get(S[Xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,nt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let S=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function zt(F){return Math.min(s.maxSamples,F.samples)}function Ge(F){let S=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ut(F){let S=a.render.frame;h.get(F)!==S&&(h.set(F,S),F.update())}function st(F,S){let pe=F.colorSpace,Pe=F.format,Re=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||pe!==Ar&&pe!==ei&&(Nt.getTransfer(pe)===qt?(Pe!==jn||Re!==Pn)&&yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",pe)),S}function pt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=Y,this.getTextureUnits=ie,this.setTextureUnits=K,this.setTexture2D=I,this.setTexture2DArray=R,this.setTexture3D=N,this.setTextureCube=v,this.rebindTextures=Ie,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Ge,this.dispose=me}function x_(i,e){function t(n,s=ei){let r,a=Nt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return i.BYTE;if(n===Pc)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===No)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Nc)return i.ALPHA;if(n===Uc)return i.RGB;if(n===jn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===Go)return i.RGBA_INTEGER;if(n===oa||n===la||n===ca||n===ha)if(a===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Vo||n===Ho||n===Wo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===ua||n===$o)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===qo)return a===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zo)return r.COMPRESSED_R11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===$o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ko||n===Qo||n===jo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===fl||n===dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return a===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===fa||n===gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vn({vertexShader:y_,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,A=typeof XRWebGLBinding<"u",p=new th,_={},y=t.getContextAttributes(),E=null,M=null,D=[],T=[],m=new Ne,b=null,X=null,L=new En;L.viewport=new Jt;let ee=new En;ee.viewport=new Jt;let ae=[L,ee],te=new Lo,he=null,me=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let I=D[z];return I===void 0&&(I=new Ys,D[z]=I),I.getTargetRaySpace()},this.getControllerGrip=function(z){let I=D[z];return I===void 0&&(I=new Ys,D[z]=I),I.getGripSpace()},this.getHand=function(z){let I=D[z];return I===void 0&&(I=new Ys,D[z]=I),I.getHandSpace()};function ve(z){let I=T.indexOf(z.inputSource);if(I===-1)return;let R=D[I];R!==void 0&&(R.update(z.inputSource,z.frame,c||a),R.dispatchEvent({type:z.type,data:z.inputSource}))}function fe(){s.removeEventListener("select",ve),s.removeEventListener("selectstart",ve),s.removeEventListener("selectend",ve),s.removeEventListener("squeeze",ve),s.removeEventListener("squeezestart",ve),s.removeEventListener("squeezeend",ve),s.removeEventListener("end",fe),s.removeEventListener("inputsourceschange",be);for(let z=0;z<D.length;z++){let I=T[z];I!==null&&(T[z]=null,D[z].disconnect(I))}he=null,me=null,p.reset();for(let z in _)delete _[z];if(e.setRenderTarget(E),d=null,u=null,f=null,s=null,M=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(m.width,m.height,!1),X!==null){let z=X.camera;z.fov=X.fov,z.zoom=X.zoom,z.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&A&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ve),s.addEventListener("selectstart",ve),s.addEventListener("selectend",ve),s.addEventListener("squeeze",ve),s.addEventListener("squeezestart",ve),s.addEventListener("squeezeend",ve),s.addEventListener("end",fe),s.addEventListener("inputsourceschange",be),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(m),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let R=null,N=null,v=null;y.depth&&(v=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,R=y.stencil?gi:ui,N=y.stencil?vs:Kn);let C={colorFormat:t.RGBA8,depthFormat:v,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(C),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Un(u.textureWidth,u.textureHeight,{format:jn,type:Pn,depthTexture:new Li(u.textureWidth,u.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,R),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let R={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,R),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Un(d.framebufferWidth,d.framebufferHeight,{format:jn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function be(z){for(let I=0;I<z.removed.length;I++){let R=z.removed[I],N=T.indexOf(R);N>=0&&(T[N]=null,D[N].disconnect(R))}for(let I=0;I<z.added.length;I++){let R=z.added[I],N=T.indexOf(R);if(N===-1){for(let C=0;C<D.length;C++)if(C>=T.length){T.push(R),N=C;break}else if(T[C]===null){T[C]=R,N=C;break}if(N===-1)break}let v=D[N];v&&v.connect(R)}}function B(z,I){I===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(I.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let I=z.near,R=z.far;p.texture!==null&&(p.depthNear>0&&(I=p.depthNear),p.depthFar>0&&(R=p.depthFar)),te.near=ee.near=L.near=I,te.far=ee.far=L.far=R,(he!==te.near||me!==te.far)&&(s.updateRenderState({depthNear:te.near,depthFar:te.far}),he=te.near,me=te.far),te.layers.mask=z.layers.mask|6,L.layers.mask=te.layers.mask&-5,ee.layers.mask=te.layers.mask&-3;let N=z.parent,v=te.cameras;B(te,N);for(let C=0;C<v.length;C++)B(v[C],N);te.projectionMatrix.copy(L.projectionMatrix),te.projectionMatrixInverse.copy(L.projectionMatrixInverse),X===null&&z.isPerspectiveCamera&&(X={camera:z,fov:z.fov,zoom:z.zoom}),Y(z,te,N)};function Y(z,I,R){R===null?z.matrix.copy(I.matrixWorld):(z.matrix.copy(R.matrixWorld),z.matrix.invert(),z.matrix.multiply(I.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(I.projectionMatrix),z.projectionMatrixInverse.copy(I.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=oo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(te)},this.getCameraTexture=function(z){return _[z]};let ie=null;function K(z,I){if(h=I.getViewerPose(c||a),g=I,h!==null){let R=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let N=!1;R.length!==te.cameras.length&&(te.cameras.length=0,N=!0);for(let se=0;se<R.length;se++){let V=R[se],Z=null;if(d!==null)Z=d.getViewport(V);else{let H=f.getViewSubImage(u,V);Z=H.viewport,se===0&&(e.setRenderTargetTextures(M,H.colorTexture,H.depthStencilTexture),e.setRenderTarget(M))}let O=ae[se];O===void 0&&(O=new En,O.layers.enable(se),O.viewport=new Jt,ae[se]=O),O.matrix.fromArray(V.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(V.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(Z.x,Z.y,Z.width,Z.height),se===0&&(te.matrix.copy(O.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),N===!0&&te.cameras.push(O)}let v=s.enabledFeatures;if(v&&v.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){f=n.getBinding();let se=f.getDepthInformation(R[0]);se&&se.isValid&&se.texture&&p.init(se,s.renderState)}if(v&&v.includes("camera-access")&&A){e.state.unbindTexture(),f=n.getBinding();for(let se=0;se<R.length;se++){let V=R[se].camera;if(V){let Z=_[V];Z||(Z=new Br,_[V]=Z);let O=f.getCameraImage(V);Z.sourceTexture=O}}}}for(let R=0;R<D.length;R++){let N=T[R],v=D[R];N!==null&&v!==void 0&&v.update(N,I,c||a)}ie&&ie(z,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),g=null}let xe=new nf;xe.setAnimationLoop(K),this.setAnimationLoop=function(z){ie=z},this.dispose=function(){}}},M_=new Ct,df=new bt;df.set(-1,0,0,0,1,0,0,0,1);function S_(i,e){function t(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,Vc(i)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function s(p,_,y,E,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),f(p,_)):_.isMeshPhongMaterial?(r(p,_),h(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),u(p,_),_.isMeshPhysicalMaterial&&d(p,_,M)):_.isMeshMatcapMaterial?(r(p,_),g(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),A(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?l(p,_,y,E):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,t(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===sn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,t(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===sn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,t(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,t(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let y=e.get(_),E=y.envMap,M=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(df),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,y,E){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*y,p.scale.value=E*.5,_.map&&(p.map.value=_.map,t(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function f(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function u(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function d(p,_,y){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===sn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,_){_.matcap&&(p.matcap.value=_.matcap)}function A(p,_){let y=e.get(_).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b_(i,e,t,n){let s={},r={};function a(y,E){let M=E.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,E){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",p));let D=E.program;n.updateUBOMapping(y,D);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let E=i.createBuffer(),M=y.__size,D=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,D),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],M=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,m=M.length;T<m;T++){let b=M[T];if(Array.isArray(b))for(let X=0,L=b.length;X<L;X++)h(b[X],T,X,D);else h(b,T,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,M,D){if(u(y,E,M,D)===!0){let T=y.__offset,m=y.value;if(Array.isArray(m)){let b=0;for(let X=0;X<m.length;X++){let L=m[X],ee=A(L,!0);f(L,y.__data,b),b+=ee.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function f(y,E,M){typeof y=="number"||typeof y=="boolean"?E[M]=y:y.isMatrix3?(E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-M),M):y.toArray(E,M)}function u(y,E,M,D){let T=y.value,m=E+"_"+M;if(Array.isArray(T)){D[m]===void 0&&(D[m]=[]);let b=D[m],X=!1;for(let L=0;L<T.length;L++)d(T[L],b,L)===!0&&(X=!0);return X}return d(T,D,m)}function d(y,E,M){if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let D=E[M];if(typeof y=="number"||typeof y=="boolean"){if(D!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(D.equals(y)===!1)return D.copy(y),!0}}return!1}function g(y){let E=y.uniforms,M=0,D=16;for(let m=0,b=E.length;m<b;m++){let X=Array.isArray(E[m])?E[m]:[E[m]];for(let L=0,ee=X.length;L<ee;L++){let ae=X[L],te=Array.isArray(ae.value)?ae.value:[ae.value],he=Array.isArray(E[m])||Array.isArray(ae.value),me=M;for(let fe=0,be=te.length;fe<be;fe++){let B=te[fe],Y=A(B,he),ie=M%D,K=ie%Y.boundary,xe=ie+K;M+=K,xe!==0&&D-xe<Y.storage&&(M+=D-xe),fe===0&&(me=M),M+=Y.storage}let ve=ae.type==="int"?Int32Array:ae.type==="uint"?Uint32Array:Float32Array;ae.__data=new ve((M-me)/Float32Array.BYTES_PER_ELEMENT),ae.__offset=me}}let T=M%D;return T>0&&(M+=D-T),y.__size=M,y.__cache={},this}function A(y,E){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):yt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let E=y.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function _(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:_}}var T_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function w_(){return _i===null&&(_i=new Ur(T_,16,16,Ki,Qn),_i.name="DFG_LUT",_i.minFilter=Rn,_i.magFilter=Rn,_i.wrapS=li,_i.wrapT=li,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var wl=class{constructor(e={}){let{canvas:t=vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let A=d,p=new Set([Go,zo,Bo]),_=new Set([Pn,Kn,or,vs,Uo,Fo]),y=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,T=null,m=[],b=[],X=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,ee=!1,ae=null,te=null,he=null,me=null;this._outputColorSpace=vn;let ve=0,fe=0,be=null,B=-1,Y=null,ie=new Jt,K=new Jt,xe=null,z=new lt(0),I=0,R=t.width,N=t.height,v=1,C=null,G=null,se=new Jt(0,0,R,N),V=new Jt(0,0,R,N),Z=!1,O=new Gi,H=new uo,P=!1,q=!1,Q=new Ct,le=new $,ce=new Jt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function ze(){return be===null?v:1}let W=n;function ct(w,ne){return t.getContext(w,ne)}let it,zt,Ge,Ut,st,pt,F,S,pe,Pe,Re,We,Oe,Me,Ee,Xe,nt,J,we,Ue,ke,qe,Ye;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Ze,!1),W===null){let ne="webgl2";if(W=ct(ne,w),W===null)throw ct(ne)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(w){throw t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),_t("WebGLRenderer: "+w.message),w}function mt(){it=new F0(W),it.init(),ke=new x_(W,it),zt=new w0(W,it,e,ke),Ge=new g_(W,it),zt.reversedDepthBuffer&&u&&Ge.buffers.depth.setReversed(!0),te=W.createFramebuffer(),he=W.createFramebuffer(),me=W.createFramebuffer(),Ut=new z0(W),st=new n_,pt=new __(W,it,Ge,st,zt,ke,Ut),F=new U0(L),S=new Bd(W),qe=new b0(W,S),pe=new O0(W,S,Ut,qe),Pe=new k0(W,pe,S,qe,Ut),J=new G0(W,zt,pt),Ee=new A0(st),Re=new t_(L,F,it,zt,qe,Ee),We=new S_(L,st),Oe=new s_,Me=new h_(it),nt=new S0(L,F,Ge,Pe,g,l),Xe=new m_(L,Pe,zt),Ye=new b_(W,Ut,zt,Ge),we=new T0(W,it,Ut),Ue=new B0(W,it,Ut),Ut.programs=Re.programs,L.capabilities=zt,L.extensions=it,L.properties=st,L.renderLists=Oe,L.shadowMap=Xe,L.state=Ge,L.info=Ut}A!==Pn&&(X=new H0(A,t.width,t.height,o,s,r));let Le=new nh(L,W);this.xr=Le,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let w=it.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=it.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return v},this.setPixelRatio=function(w){w===void 0||w===v||(v=w,this.setSize(R,N,!1))},this.getSize=function(w){return w.set(R,N)},this.setSize=function(w,ne,ye=!0){if(Le.isPresenting){yt("WebGLRenderer: Can't change size while VR device is presenting.");return}R=w,N=ne,t.width=Math.floor(w*v),t.height=Math.floor(ne*v),ye===!0&&(t.style.width=w+"px",t.style.height=ne+"px"),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,w,ne)},this.getDrawingBufferSize=function(w){return w.set(R*v,N*v).floor()},this.setDrawingBufferSize=function(w,ne,ye){R=w,N=ne,v=ye,t.width=Math.floor(w*ye),t.height=Math.floor(ne*ye),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,w,ne)},this.setEffects=function(w){if(A===Pn){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let ne=0;ne<w.length;ne++)if(w[ne].isOutputPass===!0){yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(se)},this.setViewport=function(w,ne,ye,ue){w.isVector4?se.set(w.x,w.y,w.z,w.w):se.set(w,ne,ye,ue),Ge.viewport(ie.copy(se).multiplyScalar(ze()).round())},this.getScissor=function(w){return w.copy(V)},this.setScissor=function(w,ne,ye,ue){w.isVector4?V.set(w.x,w.y,w.z,w.w):V.set(w,ne,ye,ue),Ge.scissor(K.copy(V).multiplyScalar(ze()).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(w){Ge.setScissorTest(Z=w)},this.setOpaqueSort=function(w){C=w},this.setTransparentSort=function(w){G=w},this.getClearColor=function(w){return w.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(w=!0,ne=!0,ye=!0){let ue=0;if(w){let _e=!1;if(be!==null){let He=be.texture.format;_e=p.has(He)}if(_e){let He=be.texture.type,Qe=_.has(He),Ve=nt.getClearColor(),Je=nt.getClearAlpha(),ot=Ve.r,ut=Ve.g,Et=Ve.b;Qe?(y[0]=ot,y[1]=ut,y[2]=Et,y[3]=Je,W.clearBufferuiv(W.COLOR,0,y)):(E[0]=ot,E[1]=ut,E[2]=Et,E[3]=Je,W.clearBufferiv(W.COLOR,0,E))}else ue|=W.COLOR_BUFFER_BIT}ne&&(ue|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ye&&(ue|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue!==0&&W.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),ae=w},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),X!==null&&X.dispose(),nt.dispose(),Oe.dispose(),Me.dispose(),pt.dispose(),st.dispose(),F.dispose(),Pe.dispose(),pe.dispose(),qe.dispose(),Ye.dispose(),Re.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",ti),Le.removeEventListener("sessionend",es),Hn.stop()};function At(w){w.preventDefault(),Cr("WebGLRenderer: Context Lost."),ee=!0}function je(){Cr("WebGLRenderer: Context Restored."),ee=!1;let w=Ut.autoReset,ne=Xe.enabled,ye=Xe.autoUpdate,ue=Xe.needsUpdate,_e=Xe.type;mt(),Ut.autoReset=w,Xe.enabled=ne,Xe.autoUpdate=ye,Xe.needsUpdate=ue,Xe.type=_e}function Ze(w){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function gt(w){let ne=w.target;ne.removeEventListener("dispose",gt),$t(ne)}function $t(w){mn(w),st.remove(w)}function mn(w){let ne=st.get(w).programs;ne!==void 0&&(ne.forEach(function(ye){Re.releaseProgram(ye)}),(w.isShaderMaterial||w.isNodeMaterial)&&Re.releaseShaderCache(w))}this.renderBufferDirect=function(w,ne,ye,ue,_e,He){ne===null&&(ne=Se);let Qe=_e.isMesh&&_e.matrixWorld.determinantAffine()<0,Ve=ur(w,ne,ye,ue,_e);Ge.setMaterial(ue,Qe);let Je=ye.index,ot=1;if(ue.wireframe===!0){if(Je=pe.getWireframeAttribute(ye),Je===void 0)return;ot=2}let ut=ye.drawRange,Et=ye.attributes.position,rt=ut.start*ot,Rt=(ut.start+ut.count)*ot;He!==null&&(rt=Math.max(rt,He.start*ot),Rt=Math.min(Rt,(He.start+He.count)*ot)),Je!==null?(rt=Math.max(rt,0),Rt=Math.min(Rt,Je.count)):Et!=null&&(rt=Math.max(rt,0),Rt=Math.min(Rt,Et.count));let Wt=Rt-rt;if(Wt<0||Wt===1/0)return;qe.setup(_e,ue,Ve,ye,Je);let Vt,Xt=we;if(Je!==null&&(Vt=S.get(Je),Xt=Ue,Xt.setIndex(Vt)),_e.isMesh)ue.wireframe===!0?(Ge.setLineWidth(ue.wireframeLinewidth*ze()),Xt.setMode(W.LINES)):Xt.setMode(W.TRIANGLES);else if(_e.isLine){let cn=ue.linewidth;cn===void 0&&(cn=1),Ge.setLineWidth(cn*ze()),_e.isLineSegments?Xt.setMode(W.LINES):_e.isLineLoop?Xt.setMode(W.LINE_LOOP):Xt.setMode(W.LINE_STRIP)}else _e.isPoints?Xt.setMode(W.POINTS):_e.isSprite&&Xt.setMode(W.TRIANGLES);if(_e.isBatchedMesh)if(it.get("WEBGL_multi_draw"))Xt.renderMultiDraw(_e._multiDrawStarts,_e._multiDrawCounts,_e._multiDrawCount);else{let cn=_e._multiDrawStarts,et=_e._multiDrawCounts,Mt=_e._multiDrawCount,Gt=Je?S.get(Je).bytesPerElement:1,si=st.get(ue).currentProgram.getUniforms();for(let gn=0;gn<Mt;gn++)si.setValue(W,"_gl_DrawID",gn),Xt.render(cn[gn]/Gt,et[gn])}else if(_e.isInstancedMesh)Xt.renderInstances(rt,Wt,_e.count);else if(ye.isInstancedBufferGeometry){let cn=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,et=Math.min(ye.instanceCount,cn);Xt.renderInstances(rt,Wt,et)}else Xt.render(rt,Wt)};function yi(w,ne,ye,ue){ae!==null&&w.isNodeMaterial&&ae.setObject(ue,w),P===!0&&Ee.setState(w,ye,!1),w.transparent===!0&&w.side===ht&&w.forceSinglePass===!1?(w.side=sn,w.needsUpdate=!0,ii(w,ne,ue),w.side=Zi,w.needsUpdate=!0,ii(w,ne,ue),w.side=ht):ii(w,ne,ue)}this.compile=function(w,ne,ye=null){ye===null&&(ye=w),ae!==null&&ae.renderStart(w,ne,ye),T=Me.get(ye),T.init(ne),b.push(T),ye.traverseVisible(function(_e){_e.isLight&&_e.layers.test(ne.layers)&&(T.pushLight(_e),_e.castShadow&&T.pushShadow(_e))}),w!==ye&&w.traverseVisible(function(_e){_e.isLight&&_e.layers.test(ne.layers)&&(T.pushLight(_e),_e.castShadow&&T.pushShadow(_e))}),T.setupLights(),ae!==null&&ae.updateLights(T.state.lightsArray),q=this.localClippingEnabled,P=Ee.init(this.clippingPlanes,q),P===!0&&Ee.setGlobalState(this.clippingPlanes,ne),ae!==null&&Xe.render(T.state.shadowsArray,ye,ne);let ue=new Set;return w.traverse(function(_e){if(!(_e.isMesh||_e.isPoints||_e.isLine||_e.isSprite))return;let He=_e.material;if(He)if(Array.isArray(He))for(let Qe=0;Qe<He.length;Qe++){let Ve=He[Qe];yi(Ve,ye,ne,_e),ue.add(Ve)}else yi(He,ye,ne,_e),ue.add(He)}),T=b.pop(),ae!==null&&ae.renderEnd(),ue},this.compileAsync=function(w,ne,ye=null){let ue=this.compile(w,ne,ye);return new Promise(_e=>{function He(){if(ue.forEach(function(Qe){let Je=st.get(Qe).currentProgram;(Je===void 0||Je.isReady())&&ue.delete(Qe)}),ue.size===0){_e(w);return}setTimeout(He,10)}it.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let ji=null;function Ft(w){ji&&ji(w)}function ti(){Hn.stop()}function es(){Hn.start()}let Hn=new nf;Hn.setAnimationLoop(Ft),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(w){ji=w,Le.setAnimationLoop(w),w===null?Hn.stop():Hn.start()},Le.addEventListener("sessionstart",ti),Le.addEventListener("sessionend",es),this.render=function(w,ne){if(ne!==void 0&&ne.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ee===!0)return;ae!==null&&ae.renderStart(w,ne);let ye=Le.enabled===!0&&Le.isPresenting===!0,ue=X!==null&&(be===null||ye)&&X.begin(L,be);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(ne),ne=Le.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,ne,be),T=Me.get(w,b.length),T.init(ne),T.state.textureUnits=pt.getTextureUnits(),b.push(T),Q.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),ne.isArrayCamera?H.setFromArrayCamera(ne):O.setFromProjectionMatrix(Q,kn,ne.reversedDepth),q=this.localClippingEnabled,P=Ee.init(this.clippingPlanes,q),D=Oe.get(w,m.length),D.init(),m.push(D),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Qe=L.xr.getDepthSensingMesh();Qe!==null&&Wn(Qe,ne,-1/0,L.sortObjects)}Wn(w,ne,0,L.sortObjects),D.finish(),ae!==null&&ae.updateLights(T.state.lightsArray),L.sortObjects===!0&&D.sort(C,G),Ie=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,Ie&&nt.addToRenderList(D,w),this.info.autoReset===!0&&this.info.reset(),P===!0&&Ee.beginShadows();let _e=T.state.shadowsArray;if(Xe.render(_e,w,ne),P===!0&&Ee.endShadows(),(ue&&X.hasRenderPass())===!1){let Qe=D.opaque,Ve=D.transmissive;if(T.setupLights(),ne.isArrayCamera){let Je=ne.cameras;if(Ve.length>0)for(let ot=0,ut=Je.length;ot<ut;ot++){let Et=Je[ot];vi(Qe,Ve,w,Et)}Ie&&nt.render(w);for(let ot=0,ut=Je.length;ot<ut;ot++){let Et=Je[ot];Mn(D,w,Et,Et.viewport)}}else Ve.length>0&&vi(Qe,Ve,w,ne),Ie&&nt.render(w),Mn(D,w,ne)}be!==null&&fe===0&&(pt.updateMultisampleRenderTarget(be),pt.updateRenderTargetMipmap(be)),ue&&X.end(L),w.isScene===!0&&w.onAfterRender(L,w,ne),qe.resetDefaultState(),B=-1,Y=null,b.pop(),b.length>0?(T=b[b.length-1],pt.setTextureUnits(T.state.textureUnits),P===!0&&Ee.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?D=m[m.length-1]:D=null,ae!==null&&ae.renderEnd()};function Wn(w,ne,ye,ue){if(w.visible===!1)return;if(w.layers.test(ne.layers)){if(w.isGroup)ye=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(ne);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Qe=ne.isArrayCamera?H:O;if(!w.frustumCulled||w.intersectsFrustum(Qe)){ue&&ce.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Q);let Ve=Pe.update(w),Je=w.material;Je.visible&&D.push(w,Ve,Je,ye,ce.z,null,ne)}}else if(w.isMesh||w.isLine||w.isPoints){let Qe=ne.isArrayCamera?H:O;if(!w.frustumCulled||w.intersectsFrustum(Qe)){let Ve=Pe.update(w),Je=w.material;if(ue&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ce.copy(w.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ce.copy(Ve.boundingSphere.center)),ce.applyMatrix4(w.matrixWorld).applyMatrix4(Q)),Array.isArray(Je)){let ot=Ve.groups;for(let ut=0,Et=ot.length;ut<Et;ut++){let rt=ot[ut],Rt=Je[rt.materialIndex];Rt&&Rt.visible&&D.push(w,Ve,Rt,ye,ce.z,rt,ne)}}else Je.visible&&D.push(w,Ve,Je,ye,ce.z,null,ne)}}}let He=w.children;for(let Qe=0,Ve=He.length;Qe<Ve;Qe++)Wn(He[Qe],ne,ye,ue)}function Mn(w,ne,ye,ue){let{opaque:_e,transmissive:He,transparent:Qe}=w;T.setupLightsView(ye),P===!0&&Ee.setGlobalState(L.clippingPlanes,ye),ue&&Ge.viewport(ie.copy(ue)),_e.length>0&&ni(_e,ne,ye),He.length>0&&ni(He,ne,ye),Qe.length>0&&ni(Qe,ne,ye),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function vi(w,ne,ye,ue){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ue.id]===void 0){let rt=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ue.id]=new Un(1,1,{generateMipmaps:!0,type:rt?Qn:Pn,minFilter:ys,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let He=T.state.transmissionRenderTarget[ue.id],Qe=ue.viewport||ie;He.setSize(Qe.z*L.transmissionResolutionScale,Qe.w*L.transmissionResolutionScale);let Ve=L.getRenderTarget(),Je=L.getActiveCubeFace(),ot=L.getActiveMipmapLevel();L.setRenderTarget(He),L.getClearColor(z),I=L.getClearAlpha(),I<1&&L.setClearColor(16777215,.5),L.clear(),Ie&&nt.render(ye);let ut=L.toneMapping;L.toneMapping=mi;let Et=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),T.setupLightsView(ue),P===!0&&Ee.setGlobalState(L.clippingPlanes,ue),ni(w,ye,ue),pt.updateMultisampleRenderTarget(He),pt.updateRenderTargetMipmap(He),it.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Rt=0,Wt=ne.length;Rt<Wt;Rt++){let Vt=ne[Rt],{object:Xt,geometry:cn,material:et,group:Mt}=Vt;if(et.side===ht&&Xt.layers.test(ue.layers)){let Gt=et.side;et.side=sn,et.needsUpdate=!0,Ni(Xt,ye,ue,cn,et,Mt),et.side=Gt,et.needsUpdate=!0,rt=!0}}rt===!0&&(pt.updateMultisampleRenderTarget(He),pt.updateRenderTargetMipmap(He))}L.setRenderTarget(Ve,Je,ot),L.setClearColor(z,I),Et!==void 0&&(ue.viewport=Et),L.toneMapping=ut}function ni(w,ne,ye){let ue=ne.isScene===!0?ne.overrideMaterial:null;for(let _e=0,He=w.length;_e<He;_e++){let Qe=w[_e],{object:Ve,geometry:Je,group:ot}=Qe,ut=Qe.material;ut.allowOverride===!0&&ue!==null&&(ut=ue),Ve.layers.test(ye.layers)&&Ni(Ve,ne,ye,Je,ut,ot)}}function Ni(w,ne,ye,ue,_e,He){ae!==null&&_e.isNodeMaterial&&ae.setObject(w,_e),w.onBeforeRender(L,ne,ye,ue,_e,He),w.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),_e.onBeforeRender(L,ne,ye,ue,w,He),_e.transparent===!0&&_e.side===ht&&_e.forceSinglePass===!1?(_e.side=sn,_e.needsUpdate=!0,L.renderBufferDirect(ye,ne,ue,_e,w,He),_e.side=Zi,_e.needsUpdate=!0,L.renderBufferDirect(ye,ne,ue,_e,w,He),_e.side=ht):L.renderBufferDirect(ye,ne,ue,_e,w,He),w.onAfterRender(L,ne,ye,ue,_e,He)}function ts(w){let ne=0;for(let ye of w)ye.texture!==null&&ne++;return ne}function ii(w,ne,ye){ne.isScene!==!0&&(ne=Se);let ue=st.get(w),_e=T.state.lights,He=T.state.shadowsArray,Qe=_e.state.version,Ve=Re.getParameters(w,_e.state,He,ne,ye,T.state.lightProbeGridArray),Je=Re.getProgramCacheKey(Ve),ot=ue.programs;ue.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?ne.environment:null,ue.fog=ne.fog;let ut=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ue.envMap=F.get(w.envMap||ue.environment,ut),ue.envMapRotation=ue.environment!==null&&w.envMap===null?ne.environmentRotation:w.envMapRotation,ot===void 0&&(w.addEventListener("dispose",gt),ot=new Map,ue.programs=ot,ue.programVariants=new Map);let Et=ot.get(Je);if(Et!==void 0){if(ue.currentProgram===Et&&ue.lightsStateVersion===Qe)return Mi(w,Ve),Et}else Ve.uniforms=Re.getUniforms(w),ae!==null&&w.isNodeMaterial&&ae.build(w,ye,Ve),w.onBeforeCompile(Ve,L),Et=Re.acquireProgram(Ve,Je),ot.set(Je,Et),ue.uniforms=Ve.uniforms;let rt=ue.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(rt.clippingPlanes=Ee.uniform),Mi(w,Ve),ue.needsLights=Cl(w),ue.lightsStateVersion=Qe,ue.needsLights&&(rt.ambientLightColor.value=_e.state.ambient,rt.sunLights.value=_e.state.sun,rt.sunLightShadows.value=_e.state.sunShadow,rt.directionalLights.value=_e.state.directional,rt.directionalLightShadows.value=_e.state.directionalShadow,rt.spotLights.value=_e.state.spot,rt.spotLightShadows.value=_e.state.spotShadow,rt.rectAreaLights.value=_e.state.rectArea,rt.ltc_1.value=_e.state.rectAreaLTC1,rt.ltc_2.value=_e.state.rectAreaLTC2,rt.pointLights.value=_e.state.point,rt.pointLightShadows.value=_e.state.pointShadow,rt.hemisphereLights.value=_e.state.hemi,rt.sunShadowMatrix.value=_e.state.sunShadowMatrix,rt.sunShadowCascade.value=_e.state.sunShadowCascade,rt.directionalShadowMatrix.value=_e.state.directionalShadowMatrix,rt.spotLightMatrix.value=_e.state.spotLightMatrix,rt.spotLightMap.value=_e.state.spotLightMap,rt.pointShadowMatrix.value=_e.state.pointShadowMatrix),ue.numLightProbeGrids=ts(T.state.lightProbeGridArray),ue.currentProgram=Et,ue.uniformsList=null,Et}function ns(w,ne,ye,ue,_e){let He=st.get(w),Qe=He.currentProgram.id+","+ue+","+_e,Ve=He.programVariants.get(Qe);return Ve===void 0?(Ve=ii(w,ne,ye),He.programVariants.set(Qe,Ve)):(He.currentProgram=Ve,He.uniformsList=null,He.outputColorSpace=ue,He.toneMapping=_e),Ve}function Xn(w){if(w.uniformsList===null){let ne=w.currentProgram.getUniforms();w.uniformsList=lr.seqWithValue(ne.seq,w.uniforms)}return w.uniformsList}function Mi(w,ne){let ye=st.get(w);ye.outputColorSpace=ne.outputColorSpace,ye.batching=ne.batching,ye.batchingColor=ne.batchingColor,ye.instancing=ne.instancing,ye.instancingColor=ne.instancingColor,ye.instancingMorph=ne.instancingMorph,ye.skinning=ne.skinning,ye.morphTargets=ne.morphTargets,ye.morphNormals=ne.morphNormals,ye.morphColors=ne.morphColors,ye.morphTargetsCount=ne.morphTargetsCount,ye.numClippingPlanes=ne.numClippingPlanes,ye.numIntersection=ne.numClipIntersection,ye.vertexAlphas=ne.vertexAlphas,ye.vertexTangents=ne.vertexTangents,ye.toneMapping=ne.toneMapping}function ur(w,ne,ye,ue,_e){ne.isScene!==!0&&(ne=Se),pt.resetTextureUnits();let He=ne.fog,Qe=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial?ne.environment:null,Ve=be===null?L.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Nt.workingColorSpace,Je=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial&&!ue.envMap||ue.isMeshPhongMaterial&&!ue.envMap,ot=F.get(ue.envMap||Qe,Je),ut=ue.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,Et=!!ye.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),rt=!!ye.morphAttributes.position,Rt=!!ye.morphAttributes.normal,Wt=!!ye.morphAttributes.color,Vt=mi;ue.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Vt=L.toneMapping);let Xt=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,cn=Xt!==void 0?Xt.length:0,et=st.get(ue),Mt=T.state.lights;if(P===!0&&(q===!0||w!==Y)){let x=w===Y&&ue.id===B;Ee.setState(ue,w,x)}let Gt=!1,si=!1;ue.version===et.__version?et.needsLights&&et.lightsStateVersion!==Mt.state.version||_e.isBatchedMesh&&et.batching===!1||!_e.isBatchedMesh&&et.batching===!0||_e.isBatchedMesh&&et.batchingColor===!0&&_e._colorsTexture===null||_e.isBatchedMesh&&et.batchingColor===!1&&_e._colorsTexture!==null||_e.isInstancedMesh&&et.instancing===!1||!_e.isInstancedMesh&&et.instancing===!0||_e.isSkinnedMesh&&et.skinning===!1||!_e.isSkinnedMesh&&et.skinning===!0||_e.isInstancedMesh&&et.instancingColor===!0&&_e.instanceColor===null||_e.isInstancedMesh&&et.instancingColor===!1&&_e.instanceColor!==null||_e.isInstancedMesh&&et.instancingMorph===!0&&_e.morphTexture===null||_e.isInstancedMesh&&et.instancingMorph===!1&&_e.morphTexture!==null||et.envMap!==ot||ue.fog===!0&&et.fog!==He||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Ee.numPlanes||et.numIntersection!==Ee.numIntersection)||et.vertexAlphas!==ut||et.vertexTangents!==Et||et.morphTargets!==rt||et.morphNormals!==Rt||et.morphColors!==Wt||et.morphTargetsCount!==cn||et.numLightProbeGrids!==ts(T.state.lightProbeGridArray)?Gt=!0:(et.outputColorSpace!==Ve||et.toneMapping!==Vt)&&(si=!0):(Gt=!0,et.__version=ue.version);let gn=et.currentProgram;(Gt===!0||si===!0)&&(gn=si===!0?ns(ue,ne,_e,Ve,Vt):ii(ue,ne,_e),ae&&ue.isNodeMaterial&&ae.onUpdateProgram(ue,gn,et));let is=!1,ri=!1,Si=!1,Dt=gn.getUniforms(),an=et.uniforms;if(Ge.useProgram(gn.program)&&(is=!0,ri=!0,Si=!0),ue.id!==B&&(B=ue.id,ri=!0),is||Y!==w){Ge.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Dt.setValue(W,"projectionMatrix",w.projectionMatrix),Dt.setValue(W,"viewMatrix",w.matrixWorldInverse);let k=Dt.map.cameraPosition;k!==void 0&&k.setValue(W,le.setFromMatrixPosition(w.matrixWorld)),zt.logarithmicDepthBuffer&&Dt.setValue(W,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Dt.setValue(W,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,ri=!0,Si=!0)}if(et.needsLights&&(Mt.state.sunShadowMap.length>0&&Dt.setValue(W,"sunShadowMap",Mt.state.sunShadowMap,pt),Mt.state.directionalShadowMap.length>0&&Dt.setValue(W,"directionalShadowMap",Mt.state.directionalShadowMap,pt),Mt.state.spotShadowMap.length>0&&Dt.setValue(W,"spotShadowMap",Mt.state.spotShadowMap,pt),Mt.state.pointShadowMap.length>0&&Dt.setValue(W,"pointShadowMap",Mt.state.pointShadowMap,pt)),_e.isSkinnedMesh){Dt.setOptional(W,_e,"bindMatrix"),Dt.setOptional(W,_e,"bindMatrixInverse");let x=_e.skeleton;x&&(x.boneTexture===null&&x.computeBoneTexture(),Dt.setValue(W,"boneTexture",x.boneTexture,pt))}_e.isBatchedMesh&&(Dt.setOptional(W,_e,"batchingTexture"),Dt.setValue(W,"batchingTexture",_e._matricesTexture,pt),Dt.setOptional(W,_e,"batchingIdTexture"),Dt.setValue(W,"batchingIdTexture",_e._indirectTexture,pt),Dt.setOptional(W,_e,"batchingColorTexture"),_e._colorsTexture!==null&&Dt.setValue(W,"batchingColorTexture",_e._colorsTexture,pt));let rn=ye.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&J.update(_e,ye,gn),(ri||et.receiveShadow!==_e.receiveShadow)&&(et.receiveShadow=_e.receiveShadow,Dt.setValue(W,"receiveShadow",_e.receiveShadow)),(ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial)&&ue.envMap===null&&ne.environment!==null&&(an.envMapIntensity.value=ne.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=w_()),ri){if(Dt.setValue(W,"toneMappingExposure",L.toneMappingExposure),et.needsLights&&fr(an,Si),He&&ue.fog===!0&&We.refreshFogUniforms(an,He),We.refreshMaterialUniforms(an,ue,v,N,T.state.transmissionRenderTarget[w.id]),et.needsLights&&et.numLightProbeGrids>0){let x=M,k=0;for(let U of T.state.lightProbeGridArray)U.texture!==null&&(x.textures[k]=U.texture,x.min[k]=U.boundingBox.min,x.max[k]=U.boundingBox.max,x.resolution[k]=U.resolution,x.intensity[k]=U.intensity,k++);for(let U in x)x[U].length=k;an.probesSH.value=x.textures,an.probesMin.value=x.min,an.probesMax.value=x.max,an.probesResolution.value=x.resolution,an.probesIntensity.value=x.intensity}lr.upload(W,Xn(et),an,pt)}if(ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(lr.upload(W,Xn(et),an,pt),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Dt.setValue(W,"center",_e.center),Dt.setValue(W,"modelViewMatrix",_e.modelViewMatrix),Dt.setValue(W,"normalMatrix",_e.normalMatrix),Dt.setValue(W,"modelMatrix",_e.matrixWorld),ue.uniformsGroups!==void 0){let x=ue.uniformsGroups;for(let k=0,U=x.length;k<U;k++){let re=x[k];Ye.update(re,gn),Ye.bind(re,gn)}}return gn}function fr(w,ne){w.ambientLightColor.needsUpdate=ne,w.sunLights.needsUpdate=ne,w.sunLightShadows.needsUpdate=ne,w.directionalLights.needsUpdate=ne,w.directionalLightShadows.needsUpdate=ne,w.pointLights.needsUpdate=ne,w.pointLightShadows.needsUpdate=ne,w.spotLights.needsUpdate=ne,w.spotLightShadows.needsUpdate=ne,w.rectAreaLights.needsUpdate=ne,w.hemisphereLights.needsUpdate=ne}function Cl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ve},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return be},this.setRenderTargetTextures=function(w,ne,ye){let ue=st.get(w);ue.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),st.get(w.texture).__webglTexture=ne,st.get(w.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ye,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,ne){let ye=st.get(w);ye.__webglFramebuffer=ne,ye.__useDefaultFramebuffer=ne===void 0},this.setRenderTarget=function(w,ne=0,ye=0){be=w,ve=ne,fe=ye;let ue=null,_e=!1,He=!1;if(w){let Ve=st.get(w);if(Ve.__useDefaultFramebuffer!==void 0){Ge.bindFramebuffer(W.FRAMEBUFFER,Ve.__webglFramebuffer),ie.copy(w.viewport),K.copy(w.scissor),xe=w.scissorTest,Ge.viewport(ie),Ge.scissor(K),Ge.setScissorTest(xe),B=-1;return}else if(Ve.__webglFramebuffer===void 0)pt.setupRenderTarget(w);else if(Ve.__hasExternalTextures)pt.rebindTextures(w,st.get(w.texture).__webglTexture,st.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ut=w.depthTexture;if(Ve.__boundDepthTexture!==ut){if(ut!==null&&st.has(ut)&&(w.width!==ut.image.width||w.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(w)}}let Je=w.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(He=!0);let ot=st.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ot[ne])?ue=ot[ne][ye]:ue=ot[ne],_e=!0):w.samples>0&&pt.useMultisampledRTT(w)===!1?ue=st.get(w).__webglMultisampledFramebuffer:Array.isArray(ot)?ue=ot[ye]:ue=ot,ie.copy(w.viewport),K.copy(w.scissor),xe=w.scissorTest}else ie.copy(se).multiplyScalar(v).round(),K.copy(V).multiplyScalar(v).round(),xe=Z;if(ye!==0&&(ue=te),Ge.bindFramebuffer(W.FRAMEBUFFER,ue)&&Ge.drawBuffers(w,ue),Ge.viewport(ie),Ge.scissor(K),Ge.setScissorTest(xe),_e){let Ve=st.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ve.__webglTexture,ye)}else if(He){let Ve=ne;for(let Je=0;Je<w.textures.length;Je++){let ot=st.get(w.textures[Je]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Je,ot.__webglTexture,ye,Ve)}}else if(w!==null&&ye!==0){let Ve=st.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ve.__webglTexture,ye)}B=-1};function ga(w){let ne=st.get(w);return(ne.__readFormat!==w.format||ne.__readType!==w.type)&&(ne.__readFormat=w.format,ne.__readType=w.type,ne.__formatReadable=zt.textureFormatReadable(w.format),ne.__typeReadable=zt.textureTypeReadable(w.type)),ne}this.readRenderTargetPixels=function(w,ne,ye,ue,_e,He,Qe,Ve=0){if(!(w&&w.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Qe!==void 0&&(Je=Je[Qe]),Array.isArray(Je)&&(Je=Je[0]),Je){let ot=Ge.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ge.bindFramebuffer(W.READ_FRAMEBUFFER,Je);try{let ut=w.textures[Ve],Et=ut.format,rt=ut.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ve);let Rt=ga(ut);if(Rt.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=w.width-ue&&ye>=0&&ye<=w.height-_e&&W.readPixels(ne,ye,ue,_e,ke.convert(Et),ke.convert(rt),He)}finally{Ge.bindFramebuffer(W.READ_FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(w,ne,ye,ue,_e,He,Qe,Ve=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Qe!==void 0&&(Je=Je[Qe]),Array.isArray(Je)&&(Je=Je[0]),Je)if(ne>=0&&ne<=w.width-ue&&ye>=0&&ye<=w.height-_e){let ot=Ge.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ge.bindFramebuffer(W.READ_FRAMEBUFFER,Je);let ut=w.textures[Ve],Et=ut.format,rt=ut.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ve);let Rt=ga(ut);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Wt),W.bufferData(W.PIXEL_PACK_BUFFER,He.byteLength,W.STREAM_READ),W.readPixels(ne,ye,ue,_e,ke.convert(Et),ke.convert(rt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Ge.bindFramebuffer(W.READ_FRAMEBUFFER,ot);let Vt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Su(W,Vt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Wt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,He),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Wt),W.deleteSync(Vt),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,ne=null,ye=0){let ue=Math.pow(2,-ye),_e=Math.floor(w.image.width*ue),He=Math.floor(w.image.height*ue),Qe=ne!==null?ne.x:0,Ve=ne!==null?ne.y:0;pt.setTexture2D(w,0),Ge.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ye,0,0,Qe,Ve,_e,He),Ge.unbindTexture()},this.copyTextureToTexture=function(w,ne,ye=null,ue=null,_e=0,He=0){let Qe,Ve,Je,ot,ut,Et,rt,Rt,Wt,Vt=w.isCompressedTexture?w.mipmaps[He]:w.image;if(ye!==null)Qe=ye.max.x-ye.min.x,Ve=ye.max.y-ye.min.y,Je=ye.isBox3?ye.max.z-ye.min.z:1,ot=ye.min.x,ut=ye.min.y,Et=ye.isBox3?ye.min.z:0;else{let Dt=Math.pow(2,-_e);Qe=Math.floor(w.width*Dt),Ve=Math.floor(w.height*Dt),w.isDataArrayTexture?Je=Vt.depth:w.isData3DTexture?Je=Math.floor(Vt.depth*Dt):Je=1,ot=0,ut=0,Et=0}ue!==null?(rt=ue.x,Rt=ue.y,Wt=ue.z):(rt=0,Rt=0,Wt=0);let Xt=ke.convert(ne.format),cn=ke.convert(ne.type),et;ne.isData3DTexture?(pt.setTexture3D(ne,0),et=W.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(pt.setTexture2DArray(ne,0),et=W.TEXTURE_2D_ARRAY):(pt.setTexture2D(ne,0),et=W.TEXTURE_2D),Ge.activeTexture(W.TEXTURE0),Ge.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,ne.flipY),Ge.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),Ge.pixelStorei(W.UNPACK_ALIGNMENT,ne.unpackAlignment);let Mt=Ge.getParameter(W.UNPACK_ROW_LENGTH),Gt=Ge.getParameter(W.UNPACK_IMAGE_HEIGHT),si=Ge.getParameter(W.UNPACK_SKIP_PIXELS),gn=Ge.getParameter(W.UNPACK_SKIP_ROWS),is=Ge.getParameter(W.UNPACK_SKIP_IMAGES);Ge.pixelStorei(W.UNPACK_ROW_LENGTH,Vt.width),Ge.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Vt.height),Ge.pixelStorei(W.UNPACK_SKIP_PIXELS,ot),Ge.pixelStorei(W.UNPACK_SKIP_ROWS,ut),Ge.pixelStorei(W.UNPACK_SKIP_IMAGES,Et);let ri=w.isDataArrayTexture||w.isData3DTexture,Si=ne.isDataArrayTexture||ne.isData3DTexture;if(w.isDepthTexture){let Dt=st.get(w),an=st.get(ne),rn=st.get(Dt.__renderTarget),x=st.get(an.__renderTarget);Ge.bindFramebuffer(W.READ_FRAMEBUFFER,rn.__webglFramebuffer),Ge.bindFramebuffer(W.DRAW_FRAMEBUFFER,x.__webglFramebuffer);for(let k=0;k<Je;k++)ri&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,st.get(w).__webglTexture,_e,Et+k),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,st.get(ne).__webglTexture,He,Wt+k)),W.blitFramebuffer(ot,ut,ot+Qe,ut+Ve,rt,Rt,rt+Qe,Rt+Ve,W.DEPTH_BUFFER_BIT,W.NEAREST);Ge.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(_e!==0||w.isRenderTargetTexture||st.has(w)){let Dt=st.get(w),an=st.get(ne);Ge.bindFramebuffer(W.READ_FRAMEBUFFER,he),Ge.bindFramebuffer(W.DRAW_FRAMEBUFFER,me);for(let rn=0;rn<Je;rn++)ri?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Dt.__webglTexture,_e,Et+rn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Dt.__webglTexture,_e),Si?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,an.__webglTexture,He,Wt+rn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,an.__webglTexture,He),_e!==0?W.blitFramebuffer(ot,ut,ot+Qe,ut+Ve,rt,Rt,rt+Qe,Rt+Ve,W.COLOR_BUFFER_BIT,W.NEAREST):Si?W.copyTexSubImage3D(et,He,rt,Rt,Wt+rn,ot,ut,Qe,Ve):W.copyTexSubImage2D(et,He,rt,Rt,ot,ut,Qe,Ve);Ge.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Si?w.isDataTexture||w.isData3DTexture?W.texSubImage3D(et,He,rt,Rt,Wt,Qe,Ve,Je,Xt,cn,Vt.data):ne.isCompressedArrayTexture?W.compressedTexSubImage3D(et,He,rt,Rt,Wt,Vt.width,Vt.height,Je,Xt,Vt.data):W.texSubImage3D(et,He,rt,Rt,Wt,Qe,Ve,Je,Xt,cn,Vt):w.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,He,rt,Rt,Qe,Ve,Xt,cn,Vt.data):w.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,He,rt,Rt,Vt.width,Vt.height,Xt,Vt.data):W.texSubImage2D(W.TEXTURE_2D,He,rt,Rt,Qe,Ve,Xt,cn,Vt);Ge.pixelStorei(W.UNPACK_ROW_LENGTH,Mt),Ge.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Gt),Ge.pixelStorei(W.UNPACK_SKIP_PIXELS,si),Ge.pixelStorei(W.UNPACK_SKIP_ROWS,gn),Ge.pixelStorei(W.UNPACK_SKIP_IMAGES,is),He===0&&ne.generateMipmaps===!0&&ne.mipmapsAutoUpdate===!0&&W.generateMipmap(et),Ge.unbindTexture()},this.initRenderTarget=function(w){st.get(w).__webglFramebuffer===void 0&&pt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?pt.setTextureCube(w,0):w.isData3DTexture?pt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?pt.setTexture2DArray(w,0):pt.setTexture2D(w,0),Ge.unbindTexture()},this.resetState=function(){ve=0,fe=0,be=null,Ge.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};function Rl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Yt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=pf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let A=0;A<a[h].length;++A)d.push(a[h][A][u]);let g=pf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function pf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?In:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new xn(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<t;g++){let A=h.getComponent(u,g);o.setComponent(u+f,g,A)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var E_=new Float64Array(1),Nv=new Int32Array(E_.buffer);var Pt=Math.PI/180,at=(i,e,t=0)=>new $(i,t,-e),wt=(i,e)=>[Math.sin(e*Pt)*i,Math.cos(e*Pt)*i],mf=i=>()=>(i=i*16807%2147483647)/2147483647,pn=(i,e,t)=>i+(e-i)*t,Ss=i=>i*i*(3-2*i),tn=(i,e,t)=>Math.max(e,Math.min(t,i));function zn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new er(n);return s.colorSpace=vn,s.anisotropy=8,s}function R_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:a,rnd:o,W:l,spec:c,fence:h,within:f,bricks:u,steel:d,glow:g,clock:A,mix:p}){let _=B=>{let Y=0;for(;Y<l.length-2&&B>l[Y+1].d;)Y++;return Y},y=B=>!c.seats[_(B)],E=B=>h(B)+(y(B)?12:f(B,c.berm)?50:56),M=new Ct,D=new Tn,T=new $(0,1,0),m=(B,Y,ie)=>{let K=new Fn(B,Y,ie.length);return ie.forEach(([xe,z,I,R,N=0],v)=>K.setMatrixAt(v,M.compose(xe,D.setFromAxisAngle(T,N),new $(z,I,R)))),K.castShadow=!1,i.add(K),K},b=(B,Y,ie,K)=>{let xe=Math.max(1,Math.round((Y-B)*Pt*240/ie));for(let z=0;z<=xe;z++)K(p(B,Y,z/xe),z)},X=(B,Y,ie)=>n(new ms(new Hi(B),Math.max(12,B.length*3),Y,6),ie,!1,!1),L=(B,Y=.22)=>s(B,{emissive:B,emissiveIntensity:Y}),ee=(B,Y,ie,K,xe,z=30)=>{let I=Math.max(3,Math.round(ie/9)),R=Math.max(2,Math.round(K/11)),N=(H,P,q,Q)=>{for(let le=0;le<I;le++)for(let ce=0;ce<R;ce++){let Se=(le+.3)*P/I,Ie=(ce+.28)*q/R,ze=P/I*.4,W=q/R*.5;Q(Se,Ie,ze,W,(le*7+ce*13+Math.round(ie))%5<3)}},v=a(512,256,(H,P,q)=>{u(H,P,q,xe,7),N(H,P,q,(Q,le,ce,Se,Ie)=>{H.fillStyle="#d8cdb8",H.fillRect(Q-3,le-3,ce+6,Se+6),H.fillStyle=Ie?"#ffd99a":"#1c2430",H.fillRect(Q,le,ce,Se)}),H.fillStyle="rgba(0,0,0,.35)",H.fillRect(0,0,P,6)}),C=a(512,256,(H,P,q)=>{H.fillStyle="#150c08",H.fillRect(0,0,P,q),N(H,P,q,(Q,le,ce,Se,Ie)=>{Ie&&(H.fillStyle="#ffcf86",H.fillRect(Q,le,ce,Se))})}),G=new Ht({map:v,roughness:.9,emissive:"#fff",emissiveMap:C,emissiveIntensity:.75}),se=s("#2b2320"),V=new ft(new kt(ie,K,z),[G,G,se,se,G,G]),[Z,O]=t(Y+z/2,B);return V.position.copy(e(Z,O,K/2-.5)),V.rotation.y=-B*Pt,i.add(V),V},ae=(B,Y,ie,K,xe=-.2)=>{let z=[];for(let R=B;R<Y;R+=3){let N=Math.min(Y,R+3),v=(C,G)=>e(...t(C===null?h(Math.max(-45,Math.min(45,G)))+12:C,G),xe);z.push([v(ie,R),v(ie,N),v(K,N),v(K,R)])}let I=a(256,256,(R,N)=>{R.fillStyle="#16344f",R.fillRect(0,0,N,N);for(let v=0;v<420;v++)R.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][v%3],R.fillRect(o()*N,o()*N,8+o()*34,1.5)});I.wrapS=I.wrapT=hn,n(r(z,R=>[R,0,R+1,6]),new Ht({map:I,emissive:"#fff",emissiveMap:I,emissiveIntensity:.45,roughness:.25,metalness:.2,side:ht}),!1,!1)},te=(B,Y,ie,K,xe,z,I)=>{let R=new Yt,N=[],v=[],C=360,G=new lt(ie),se=new lt("#c9d3ea"),V=null;for(let O=0;O<=C;O++){let H=p(K,xe,O/C),P=O/C*15,q=Y*(.45+.3*Math.sin(P*1.7+1)*Math.sin(P*.9)+z*(.24*Math.abs(Math.sin(P*4.3))+.13*Math.abs(Math.sin(P*9.1+2))+.1*o())),Q=[H,Math.max(4,q)];if(V){let le=e(...t(B,V[0]),-5),ce=e(...t(B,H),-5),Se=e(...t(B,V[0]),V[1]),Ie=e(...t(B,H),Q[1]),ze=Y*.52,W=I?[Math.max(-4,Math.min(V[1],ze+o()*Y*.1)),Math.max(-4,Math.min(Q[1],ze+o()*Y*.1))]:[V[1],Q[1]],ct=e(...t(B,V[0]),W[0]),it=e(...t(B,H),W[1]);for(let[zt,Ge]of[[[le,ce,it,le,it,ct],G],[[ct,it,Ie,ct,Ie,Se],se]])for(let Ut of zt)N.push(Ut.x,Ut.y,Ut.z),v.push(Ge.r,Ge.g,Ge.b)}V=Q}R.setAttribute("position",new xt(N,3)),R.setAttribute("color",new xt(v,3));let Z=new ft(R,new Ot({vertexColors:!0,side:ht,fog:!1}));Z.renderOrder=-1,i.add(Z)},he=(B,Y,ie)=>{let K=[],xe=[];if(b(B,Y,ie==="palm"?11:ie==="pine"?7:11,(I,R)=>{let N=E(I)+3+o()*9,v=I+(o()-.5)*1.2,[C,G]=t(N,v),se=(y(I),0),V=!y(I),Z=ie==="palm"?(V?52:30)+o()*9:ie==="pine"?(V?46:26)+o()*10:(V?42:20)+o()*5;if(ie==="pine"){K.push([e(C,G,Z*.1),.8,Z*.2,.8]);for(let[O,H,P]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])xe.push([e(C,G,Z*O),Z*H,Z*P,Z*H,o()*6])}else if(ie==="palm"){K.push([e(C,G,Z/2),.7,Z,.7]);for(let O=0;O<9;O++)xe.push([e(C,G,Z),1,1,1,O*.7+o()*.3])}else{K.push([e(C,G,Z*.3),.9,Z*.6,.9]);for(let O=0;O<9;O++)xe.push([e(C+(o()-.5)*13,G+(o()-.5)*9,Z*(.62+o()*.36)),4.6+o()*3,3.6+o()*2.4,4.6+o()*3,0])}}),m(new Bt(.8,1,1,6),s(ie==="palm"?"#7a6248":"#4b3626"),K),ie==="pine")m(new fs(1,1,8),L("#1f4a2a",.28),xe);else if(ie==="palm"){let I=[];for(let R=0;R<5;R++){let N=R/5,v=(R+1)/5,C=(G,se)=>new $(G*9.5,1.6*Math.sin(G*2.6)-G*G*5,se*1.25*Math.sin(Math.PI*Math.min(.97,G+.08)));I.push([C(N,-1),C(v,-1),C(v,1),C(N,1)])}m(r(I),s("#3d7a35",{side:ht,emissive:"#3d7a35",emissiveIntensity:.3}),xe)}else m(new ir(1,1),L("#e9a3bd",.3),xe)},me=(B,Y)=>{let ie=L(Y,.35),K=420,xe=(G,se)=>{let[V,Z]=t(K,B),O=B*Pt;return e(V+G*Math.cos(O),Z-G*Math.sin(O),se)},z=150;for(let G of[-60,60])n(new kt(7,92,7),ie,!1,!1).position.copy(xe(G,46));let I=G=>{let se=Math.abs(G);return se<=60?30+60*(se/60)**2:90-62*((se-60)/90)},R=[];for(let G=-z;G<=z;G+=10)R.push(xe(G,I(G)));X(R,1.5,ie);let N=n(new kt(z*2,4,9),ie,!1,!1);N.position.copy(xe(0,26)),N.rotation.y=-B*Pt;let v=[],C=[];for(let G=-z+8;G<z;G+=8){let se=I(G)-26;se>2&&v.push([xe(G,26+se/2),.5,se,.5]),C.push([xe(G,I(G)+1),1,1,1])}m(new kt(1,1,1),ie,v),m(new nn(1,6,5),new Ot({color:"#ffe2a8",fog:!1}),C)},ve=[],fe={hills:B=>te(1250,B*1.5,"#33304a",-178,178,.25),mountains:(B,Y="#3a3f63",ie=1)=>{te(1500,B*1.7,Y,-178,178,1,ie),te(1300,B*.62,"#2b2d49",-178,178,.5)},brick:(B,Y,ie,K,xe)=>ee(B,Math.max(Y,h(Math.max(-45,Math.min(45,B)))+(y(B)?14:58)),ie,K,xe),flats:(B,Y)=>{let ie=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],K=0;b(B,Y,40,xe=>{let z=48+o()*10,I=h(xe)+62;ee(xe,I,36,z,ie[K++%5],26);let R=[];for(let N=0;N<4;N++){let v=(C,G,se)=>{let[V,Z]=t(I+6+G*4,xe),O=xe*Pt;return e(V+C*Math.cos(O),Z-C*Math.sin(O),z-.5+se)};R.push([v(-14,N,N*2.2),v(14,N,N*2.2),v(14,N+1,N*2.2),v(-14,N+1,N*2.2)],[v(-14,N+1,N*2.2),v(14,N+1,N*2.2),v(14,N+1,N*2.2+2.2),v(-14,N+1,N*2.2+2.2)])}n(r(R),s(c.colors.seat,{side:ht}),!1,!1)})},palms:(B,Y)=>he(B,Y,"palm"),pines:(B,Y)=>he(B,Y,"pine"),blossoms:(B,Y)=>he(B,Y,"blossom"),rocks:B=>{let Y=[];for(let K=0;K<46;K++){let xe=o(),z=B+(o()-.5)*13,I=E(z)-(y(z)?6:0)+o()*16,R=(y(z)?3:34)+(1-Math.abs(z-B)/6.5)*17*xe,N=4+o()*5;Y.push([e(...t(I,z),R),N,N*.8,N,o()*6])}m(new ds(1,0),s("#7d6a58",{flatShading:!0}),Y),n(new fs(23,y(B)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(e(...t(E(B)+15,B),y(B)?9:24)),fe.jet(B,3,y(B)?24:58,0,E(B)-(y(B)?4:2))},jet:(B,Y,ie,K,xe)=>{for(let z=0;z<Y;z++){let I=B+(Y>1?(z/(Y-1)-.5)*(K||3.4):0);ve.push([e(...t(xe??E(I)+4,I),0),ie])}},fountain:(B,Y)=>{let ie=[];for(let z=B;z<Y;z+=2){let I=Math.min(Y,z+2),R=3;ie.push([e(...t(h(z)+3,z),R),e(...t(h(I)+3,I),R),e(...t(h(I)+34,I),R+2),e(...t(h(z)+34,z),R+2)])}n(r(ie),new Ht({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:ht,roughness:.2}),!1,!1);let K=(Y-B)*Pt*200,xe=Math.max(3,Math.round(K/9));for(let z=0;z<xe;z++){let I=p(B+1,Y-1,z/(xe-1));ve.push([e(...t(h(I)+14,I),3),17+9*Math.sin(z*1.4)**2])}},water:(B,Y)=>ae(B,Y,null,900),pool:B=>{let Y=h(B),ie=be(B)+.3,K=(I,R,N=ie)=>e(...t(Y+R,B+I),N),xe=[[K(-4.4,1.5),K(4.4,1.5),K(4.4,30),K(-4.4,30)]];n(r(xe),s("#c9b79a",{side:ht}),!1),n(r([[K(-3,5,ie+.3),K(3,5,ie+.3),K(3,17,ie+.3),K(-3,17,ie+.3)]]),new Ot({color:"#39c3ee",side:ht}),!1,!1),n(r([[K(-4.4,30,0),K(4.4,30,0),K(4.4,30,16),K(-4.4,30,16)]]),s("#8d6a4c",{side:ht}),!1);let z=[];for(let I=0;I<7;I++)z.push([K(-4+I*1.3,22,ie+4),2.6,1.3,2.6]);m(new fs(1,1,10),L("#e8ddc4",.3),z)},stacks:B=>{for(let xe of[-3,3]){let z=E(B)+16,[I,R]=t(z,B+xe);n(new Bt(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(e(I,R,31));for(let v of[50,62])n(new Bt(4,3.1,4,16),L("#c8423a",.3),!1).position.copy(e(I,R,v))}let[Y,ie]=t(E(B)+16,B),K=n(new kt(44,13,12),L("#d9d3c4",.25),!0);K.position.copy(e(Y,ie,7.5)),K.rotation.y=-B*Pt},truss:()=>{let B=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),Y=(z,I,R)=>{let N=[];for(let v=0;v<=24;v++){let C=v/24*2-1;N.push(e(C*250,z-60*C*C,46+I*(1-C*C)))}return X(N,R,B),N},ie=[];for(let z=0;z<4;z++)ie.push([Y(272+z*22,34+z*9,1.3),Y(272+z*22,26+z*9,.8)]);let K=[];for(let[z,I]of ie)for(let R=1;R<24;R++){let N=z[R],v=I[R+(R%2?0:-1)],C=N.distanceTo(v),G=new ft(new Bt(.5,.5,C,5),B);G.position.copy(N).add(v).multiplyScalar(.5),G.quaternion.setFromUnitVectors(T,N.clone().sub(v).normalize()),i.add(G)}let xe=[];for(let z=0;z<3;z++)for(let I=0;I<24;I++)xe.push([ie[z][0][I],ie[z][0][I+1],ie[z+1][0][I+1],ie[z+1][0][I]]);n(r(xe),s("#3a4658",{side:ht,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let z of[-1,1])n(new kt(16,58,60),s("#4b5566"),!1,!1).position.copy(e(z*252,240,28))},fan:()=>{let B=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),Y=330,ie=170,K=[];for(let z=0;z<=30;z++){let I=Math.PI*z/30;K.push(e(Math.cos(I)*ie*1.25,Y,34+Math.sin(I)*ie*.72))}X(K,3,B);let xe=[];for(let z=0;z<30;z++)xe.push([e(0,Y+1,34),K[z],K[z+1],e(0,Y+1,34)]);n(r(xe),new Ot({color:"#2b3f5c",side:ht,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let z=0;z<=30;z+=2.5){let I=K[Math.round(z)];X([e(0,Y-1,34),e(0,Y-1,34).lerp(I,.5),I],1.1,B)}for(let z of[.4,.7])X(K.map(I=>e(0,Y-1,34).lerp(I,z)),.8,B)},dome:()=>{let B=new ft(new nn(330,36,14,0,6.284,0,1.5),new Ot({color:"#8e97a6",side:sn,fog:!1}));B.scale.y=.58,B.position.copy(e(0,100,0)),i.add(B);let Y=new ft(new nn(327,36,14,0,6.284,0,1.5),new Ot({color:"#5c6675",wireframe:!0,fog:!1}));Y.scale.y=.58,Y.position.copy(B.position),i.add(Y);let ie=new ft(new Bt(322,322,72,48,1,!0),new Ot({color:"#39424f",side:sn,fog:!1}));ie.position.copy(e(0,100,20)),i.add(ie);for(let[K,xe]of[[205,118],[150,138]]){let z=[];for(let I=0;I<=48;I++)z.push(e(Math.cos(I/24*Math.PI)*K,100+Math.sin(I/24*Math.PI)*K,xe));X(z,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let B=a(256,128,(K,xe,z)=>{K.clearRect(0,0,xe,z),K.fillStyle="#f4f6fa",K.fillRect(0,0,xe,26),K.beginPath(),K.moveTo(0,26),K.lineTo(0,120),K.quadraticCurveTo(xe*.06,60,xe*.25,52),K.quadraticCurveTo(xe*.45,46,xe*.5,70),K.quadraticCurveTo(xe*.55,46,xe*.75,52),K.quadraticCurveTo(xe*.94,60,xe,120),K.lineTo(xe,26),K.fill(),K.globalCompositeOperation="destination-out";for(let I=0;I<8;I++)K.fillRect(10+I*31,31,17,13);K.globalCompositeOperation="source-over"});B.wrapS=hn;let Y=[],ie=[];for(let K=-45;K<45;K+=3){let xe=(I,R)=>e(...t(h(I)+49,I),R),z=(c.hiTop||34)+21;Y.push([xe(K,z-12),xe(K+3,z-12),xe(K+3,z),xe(K,z)]),ie.push([xe(K,z/2),.6,z,.6])}n(r(Y,K=>[K*.5,0,K*.5+.5,1]),new Ht({map:B,transparent:!0,alphaTest:.4,side:ht,emissive:"#fff",emissiveMap:B,emissiveIntensity:.38}),!1,!1),m(new kt(1,1,1),s("#d9dfe8"),ie)},zigzag:(B,Y)=>{let ie=[],K=Math.round((Y-B)/2.6),xe=[];for(let z=0;z<K;z++){let I=p(B,Y,z/K),R=p(B,Y,(z+1)/K),N=C=>40+(C%2?6:0),v=(C,G,se)=>e(...t(h(C)+G,C),N(se)+(G-22)*.1);ie.push([v(I,22,z),v(R,22,z+1),v(R,52,z+1),v(I,52,z)]),z%2===0&&xe.push([e(...t(h(I)+47,I),21),.7,42,.7])}n(r(ie),s("#e6e9ee",{side:ht,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),m(new Bt(1,1,1,6),s("#c9d0da"),xe)},span:me,arch:B=>{let[Y,ie]=t(640,B),K=[];for(let xe=0;xe<=40;xe++){let z=xe/40*2-1,I=150*(1-(Math.cosh(z*2.1)-1)/(Math.cosh(2.1)-1));K.push(e(Y+z*78,ie,I))}n(new ms(new Hi(K),90,4.2,3),new Ht({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:B=>{let[Y,ie]=t(620,B),K=L("#b9c0ca",.35),xe=(z,I,R,N,v=K)=>{n(new Bt(z,I,R,18),v,!1,!1).position.copy(e(Y,ie,N))};xe(2.6,7,116,58),xe(11,7,7,117),xe(11,11,4,122,new Ot({color:"#ff6a5a",fog:!1})),xe(6,10,5,127),xe(1.8,2.6,24,141),xe(.4,1.2,28,166)},pins:B=>{let Y=c.board[1],ie=(c.board[2]||47)+12,K=B*Pt,xe=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let z=0;z<7;z++){let I=(z-3)*8.4,[R,N]=t(Y,B),v=e(R+I*Math.cos(K),N-I*Math.sin(K),ie+8);n(new Bt(.3,.3,8,6),d,!1,!1).position.copy(v).setY(ie+4);let G=new Wi;for(let V=0;V<16;V++){let Z=V/16*6.283,O=V%2?1.5:3.7;G[V?"lineTo":"moveTo"](Math.cos(Z)*O,Math.sin(Z)*O)}let se=n(new Qr(G),new Ot({color:xe[z],side:ht,fog:!1}),!1,!1);se.position.copy(v),se.rotation.y=-K}}};Object.assign(fe,{flag:B=>{let[Y,ie]=t(h(B)+74,B);n(new Bt(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(e(Y,ie,34));let xe=a(190,100,(N,v,C)=>{for(let G=0;G<13;G++)N.fillStyle=G%2?"#f2f2f0":"#b0273a",N.fillRect(0,G*C/13,v,C/13+1);N.fillStyle="#1f2f63",N.fillRect(0,0,v*.4,C*7/13),N.fillStyle="#fff";for(let G=0;G<9;G++)for(let se=G%2;se<11;se+=2)N.fillRect(4+se*6.4,3.5+G*5.4,2.6,2.6)}),z=new yn(19,10,14,1),I=z.attributes.position;for(let N=0;N<I.count;N++)I.setZ(N,Math.sin((I.getX(N)+9.5)*.6)*.7);z.computeVertexNormals(),n(z,new Ht({map:xe,side:ht,emissive:"#fff",emissiveMap:xe,emissiveIntensity:.28}),!1,!1).position.copy(e(Y+9.8,ie,62))},pens:(B,Y)=>{let ie=(c.seats[_((B+Y)/2)]?.[0]||11)-.6,K=(v,C,G)=>e(...t(h(v)+1.2+(ie-1.2)*C,v),G),xe=(v,C,G)=>{let se=[];for(let V=B;V<Y-.01;V+=1.5){let Z=Math.min(Y,V+1.5);se.push([K(V,v,G),K(Z,v,G),K(Z,C,G),K(V,C,G)])}return se};n(r(xe(0,1,.1)),s("#7d5236",{side:ht}),!1),n(r(xe(.3,.72,.18)),s("#356b26",{side:ht}),!1);let z=(B+Y)/2,I=n(r([[K(z,0,0),K(z,1,0),K(z,1,5),K(z,0,2.6)]]),s("#1f5a40",{side:ht}),!1),R=[];for(let v of[-1,1])for(let C=0;C<6;C++)R.push([K(z+v*(3+C*.8),.86,.9),1.1,1.8,1]);m(new Bt(.42,.5,1,8),s("#e4e8ee"),R);let N=R.map(([v])=>[v.clone().setY(2.1),1,1,1]);m(new nn(.36,8,6),s("#c98f68"),N);for(let v of[-1,1]){let C=n(new nn(3,16,6,0,7,0,1.2),s("#96633f"),!1);C.scale.set(1,.12,.8),C.position.copy(K(z+v*5.4,.5,0))}},ladder:()=>{let B=l[0],Y=l[1],ie=.085,[K,xe]=t(B.r,B.d),[z,I]=t(Y.r,Y.d),R=Math.hypot(z-K,I-xe),N=(z-K)/R,v=(I-xe)/R,C=v,G=-N,se=C*-K+G*-xe>0?1:-1,V=(q,Q)=>e(K+N*(R*ie+q)+C*se*.35,xe+v*(R*ie+q)+G*se*.35,Q),Z=B.h1,O=[];for(let q of[-.7,.7])O.push([V(q,Z*.66),.16,Z*.68,.16]);m(new kt(1,1,1),s("#dfe8e2"),O);let H=Math.atan2(v,N),P=[];for(let q=Z*.34;q<Z;q+=.95)P.push([V(0,q),1.4,.11,.11,H]);m(new kt(1,1,1),s("#dfe8e2"),P)},backwall:(B,Y)=>{let ie=[],K=[],xe=[],z=R=>{let N=c.seats[_(R)];return[h(R)+N[1]+.4,N[3]]};for(let R=B;R<Y-.01;R+=1.5){let N=Math.min(Y,R+1.5),[v,C]=z(R),[G,se]=z(N-.01),V=(Z,O,H)=>e(...t(O,Z),H);ie.push([V(R,v,0),V(N,G,0),V(N,G,se+6),V(R,v,C+6)]),K.push([V(R,v-.5,C+6.05),V(N,G-.5,se+6.05),V(N,G+.7,se+6.05),V(R,v+.7,C+6.05)]),xe.push([V(R,v-.15,C+3),.35,6,.35,R*Pt])}n(r(ie),s("#35705a",{side:ht,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(K),s("#5d9a80",{side:ht}),!1),m(new kt(1,1,1),s("#2b5a48"),xe);let I=(R,N,v,C,G,se=512)=>{let[V,Z]=z(R),O=a(se,Math.round(se*v/N),G),H=new ln,P=new ft(new kt(N+.8,v+.8,1),s("#1b3a2e")),q=new ft(new yn(N,v),new Ot({map:O,fog:!1}));q.position.z=.56,H.add(P,q),H.position.copy(e(...t(V+3,R),Z+6+C+v/2)),H.lookAt(e(0,0,30)),i.add(H);for(let Q of[-N*.36,N*.36]){let[le,ce]=t(V+3.6,R),Se=R*Pt;n(new Bt(.4,.5,Z+6+C,8),d,!1,!1).position.copy(e(le+Q*Math.cos(Se),ce-Q*Math.sin(Se),(Z+6+C)/2))}};I(-4.6,22,11,3.5,(R,N,v)=>{R.fillStyle="#071224",R.fillRect(0,0,N,v),R.textBaseline="middle",R.fillStyle="#f5a623",R.font=`400 ${v*.2}px 'Bebas Neue',Impact,sans-serif`,R.textAlign="center",R.fillText("LINE SCORE",N/2,v*.15),R.fillStyle="#fff",["GUEST","HOME"].forEach((C,G)=>{let se=v*(.46+G*.3);R.font=`400 ${v*.22}px 'Bebas Neue',Impact,sans-serif`,R.textAlign="left",R.fillText(C,N*.06,se),R.textAlign="center",["3 7 0","4 8 1"][G].split(" ").forEach((V,Z)=>{R.fillStyle=Z?"#fff":"#f5a623",R.fillText(V,N*(.62+Z*.14),se),R.fillStyle="#fff"})})}),I(20.5,17,7,1.2,(R,N,v)=>{R.fillStyle="#0d1f3c",R.fillRect(0,0,N,v),R.strokeStyle="#f5a623",R.lineWidth=9,R.strokeRect(9,9,N-18,v-18),R.textAlign="center",R.textBaseline="middle",R.font=`400 ${v*.58}px 'Bebas Neue',Impact,sans-serif`,R.fillStyle="#fff",R.fillText("CAGE NIGHT",N/2,v*.54)}),I(29.5,17,7,1.2,(R,N,v)=>{R.fillStyle="#f2efe2",R.fillRect(0,0,N,v),R.fillStyle="#b0273a",R.textAlign="center",R.textBaseline="middle",R.font=`400 ${v*.58}px 'Bebas Neue',Impact,sans-serif`,R.fillText("HIT IT HERE",N/2,v*.54)})},redseat:B=>{let Y=c.seats[_(B)];if(!Y)return;let ie=.62,K=n(new kt(1.7,1.9,1.5),new Ot({color:"#e0202c"}),!1,!1);K.position.copy(e(...t(h(B)+p(Y[0],Y[1],ie),B),p(Y[2],Y[3],ie)+1.1)),K.rotation.y=-B*Pt}});let be=B=>{let Y=_(B);return Math.max(l[Y].h1,l[Y+1].h0)};for(let[B,...Y]of c.props)fe[B]?.(...Y);if(ve.length){let B=new Ot({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:$n});B.onBeforeCompile=K=>{K.uniforms.clock=A,K.vertexShader=`uniform float clock;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let Y=new Bt(.35,1,1,8,6,!0);Y.translate(0,.5,0),m(Y,B,ve.map(([K,xe])=>[K,1.1,xe,1.1]));let ie=ve.map(([K,xe])=>{let z=new cs(new zi({map:g,color:"#9fd4ff",transparent:!0,opacity:.32,blending:$n,depthWrite:!1}));return z.scale.set(11,xe*.9,1),z.position.copy(K),z.position.y+=xe*.55,z});i.add(...ie)}}function C_({S:i,V:e,pol:t,add:n,std:s,paper:r,W:a,spec:o,fence:l,veil:c}){let h=[];if(o.props?.some(V=>V[0]==="dome"))return h;let f=mf((o.seed||11)+77),u=o.city??.7,d=(o.props||[]).filter(V=>V[0]==="water"),g=(o.props||[]).filter(V=>V[0]==="brick"||V[0]==="flats"),A=(o.props||[]).filter(V=>V[0]==="span"),p=(o.props||[]).filter(V=>V[0]==="arch"||V[0]==="needle"),_=.32,y=Math.cos(_),E=Math.sin(_),M=132,D=88,T=24,m={clippingPlanes:[c]},b=[[a[0],-45],[a.at(-1),45]].map(([V,Z])=>t(V.r*1.12,Z)),X=(V,Z,[O,H])=>{let P=tn((V*O+Z*H)/(O*O+H*H),0,1);return Math.hypot(V-O*P,Z-H*P)},L=(V,Z,O=0)=>{let H=Math.hypot(V,Z),P=Math.atan2(V,Z)/Pt,q=Math.abs(P),Q=o.boston&&P>-37&&P<-9;return H>1130||!Q&&b.some(le=>X(V,Z,le)<150+O)||q<=50&&H<l(tn(P,-45,45))+(Q?34:80)+O||Q&&[[-128,158],[-62,232]].some(([le,ce])=>Math.hypot(V-le,Z-ce)<19)||d.some(([,le,ce])=>P>le-1&&P<ce+1&&H<915)||g.some(([le,ce,Se])=>le==="flats"?P>ce-4&&P<Se+4&&H<l(tn(P,-45,45))+116:q<=60&&Math.abs(P-ce)<22&&H<370)||p.some(le=>{let[ce,Se]=t(le[0]==="arch"?640:620,le[1]);return Math.hypot(V-ce,Z-Se)<(le[0]==="arch"?96:34)})?!1:!A.some(le=>Math.abs(P-le[1])<24&&Math.abs(H-420)<34)},ee=new Ct,ae=new Tn,te=new $(0,1,0),he=new lt,me=(V,Z)=>[V*y-Z*E,V*E+Z*y],ve=(V,Z,O,H)=>{if(!O.length)return;let P=new Fn(V,Z,O.length);O.forEach(([q,Q,le,ce,Se,Ie,ze,W],ct)=>{P.setMatrixAt(ct,ee.compose(e(q,Q,le),ae.setFromAxisAngle(te,ze),new $(ce,Se,Ie))),H&&P.setColorAt(ct,he.set(W))}),i.add(P),O.close&&h.push(P)},fe=[],be=[],B=[],Y=[],ie=[],K=9,xe=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],z=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let V=-K;V<=K;V++)for(let Z=-13;Z<=13;Z++){let O=f()<.05+.1*(1-u),H=4,P=2,q=(M-T)/H,Q=(D-T)/P;for(let le=0;le<H;le++)for(let ce=0;ce<P;ce++){let[Se,Ie]=me(V*M+(le+.5)*q-(M-T)/2,Z*D+(ce+.5)*Q-(D-T)/2),ze=Math.hypot(Se,Ie);if(!L(Se,Ie)){f();continue}if(O||f()<.1*(1.4-u)){for(let Ut=0;Ut<3;Ut++){let st=5+f()*4;Y.push([Se+(f()-.5)*q,Ie+(f()-.5)*Q,st*.95+2,st,st*1.05,st,f()*6,["#24482b","#2c5530","#1d3d28"][Ut]])}continue}let W=tn((ze-420)/560,0,1),ct=f()<.1+W*(.25+.6*u),it=ct?30+f()**1.8*(26+74*W*(.35+u)):15+f()*13,zt=q-1.5-f()*3,Ge=Q-3-f()*5;(ct?be:fe).push([Se,Ie,it/2-.5,zt,it,Ge,_,(ct?z:xe)[Math.floor(f()*(ct?5:7))]]),!ct&&f()<.62&&B.push([Se,Ie,it-.5,zt+1.4,5+f()*4,Ge+1.4,_,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(f()*4)]])}for(let[le,ce]of[[-M/2,-D/2],[0,-D/2],[-M/2,0],[M/4,-D/2],[-M/4,-D/2]]){let[Se,Ie]=me(V*M+le,Z*D+ce);if(L(Se,Ie,6)&&(ie.push(e(Se,Ie,11)),f()<.75)){let ze=4.2+f()*3,[W,ct]=me(V*M+le+9,Z*D+ce+9);Y.push([W,ct,ze+2.5,ze,ze*1.1,ze,0,"#28502e"])}}}let I=(V,Z,O)=>r(256,256,(H,P)=>{H.fillStyle="#000",H.fillRect(0,0,P,P);for(let q=0;q<Z;q++)for(let Q=0;Q<V;Q++)f()<O&&(H.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(f()**1.5*4)],H.globalAlpha=.35+f()*.65,H.fillRect((Q+.28)*P/V,(q+.26)*P/Z,P/V*.44,P/Z*.5));H.globalAlpha=1}),R=(V,Z,O,H)=>new Ht({roughness:.9,emissive:"#fff",emissiveMap:I(V,Z,O),emissiveIntensity:H,...m}),N=new Ht({color:"#8b8794",roughness:1,...m}),v=new kt(1,1,1),C=V=>[V,V,N,N,V,V],G=([V,Z])=>{let O=Math.atan2(V,Z)/Pt;return!!o.boston&&O>-40&&O<-6&&Math.hypot(V,Z)<l(O)+96},se=(V,Z,O)=>{ve(V,Z,O.filter(P=>!G(P)),!0);let H=O.filter(G);H.close=!0,ve(V,Z,H,!0)};se(v,C(R(4,3,.5,.8)),fe),se(v,C(R(7,11,.34,.6)),be);{let V=new Yt,Z=[-.5,0,.5],O=[.5,0,.5],H=[.5,0,-.5],P=[-.5,0,-.5],q=[-.5,1,0],Q=[.5,1,0];V.setAttribute("position",new xt([Z,O,Q,Z,Q,q,H,P,q,H,q,Q,O,H,Q,P,Z,q].flat(),3)),V.computeVertexNormals(),se(V,new Ht({roughness:.95,...m}),B)}se(new ir(1,1),new Ht({roughness:1,emissive:"#16301c",emissiveIntensity:.5,...m}),Y),ie.length&&i.add(new hs(new Yt().setFromPoints(ie),new ki({color:"#ffc67a",size:7,map:I_(r),transparent:!0,depthWrite:!1,blending:$n,...m})));{let V=r(528,352,(P,q,Q)=>{let le=q/M;P.fillStyle="#262a36",P.fillRect(0,0,q,Q),P.fillStyle="#39403c",P.fillRect(T/2*le,T/2*le,q-T*le,Q-T*le),P.strokeStyle="#5a5d68",P.lineWidth=6,P.strokeRect(T/2*le,T/2*le,q-T*le,Q-T*le),P.fillStyle="rgba(240,205,130,.5)";for(let ce=0;ce<12;ce++)P.fillRect(ce*q/12,-1,q/26,3),P.fillRect(-1,ce*Q/12,3,Q/26);for(let[ce,Se]of[[0,0],[q/2,0],[q/4,0],[q*.75,0],[0,Q/2]])for(let[Ie,ze]of[[0,0],[q,0],[0,Q],[q,Q]]){let W=P.createRadialGradient(ce+Ie,Se+ze,0,ce+Ie,Se+ze,70);W.addColorStop(0,"rgba(255,196,120,.55)"),W.addColorStop(1,"rgba(255,196,120,0)"),P.fillStyle=W,P.fillRect(0,0,q,Q)}});V.wrapS=V.wrapT=hn;let Z=new yn(2640,2640),O=Z.attributes.uv;for(let P=0;P<O.count;P++)O.setXY(P,O.getX(P)*2640/M+.5,O.getY(P)*2640/D+.5);Z.rotateX(-Math.PI/2);let H=n(Z,new Ht({map:V,emissive:"#fff",emissiveMap:V,emissiveIntensity:.35,roughness:1}),!1,!1);H.rotation.y=_,H.position.y=-.4}{let V=r(4096,256,(O,H,P)=>{O.clearRect(0,0,H,P);for(let[q,Q,le]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let ce=0;ce<H;){let Se=le*(.4+f()),Ie=P*Q*(.22+f()**2.2*.7*(.35+.65*u)+.08);O.fillStyle=q,O.fillRect(ce,P-Ie,Se+1,Ie),O.fillStyle="#ffd9a0";for(let ze=0;ze<Se*Ie/260;ze++)O.globalAlpha=.25+f()*.6,O.fillRect(ce+2+f()*(Se-4),P-Ie+4+f()*(Ie-6),2,2);O.globalAlpha=1,ce+=Se}}),Z=new ft(new Bt(1190,1190,150,96,1,!0),new Ot({map:V,side:sn,transparent:!0,alphaTest:.5,fog:!1}));V.wrapS=hn,V.repeat.x=2,Z.position.y=70,i.add(Z)}return h}var I_=i=>i(64,64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)});function P_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:a,rnd:o,spec:l,fence:c,people:h}){let f=new Ct,u=new Tn,d=new $(0,1,0),g=[],A=[],p=200,_=new kt(1,1,1),y=(v,C,G,se=0)=>{let[V,Z]=t(C,45*v);return e(V+v*G*Math.SQRT1_2,Z-G*Math.SQRT1_2,se)},E=(v,C,G)=>{if(!G.length)return;let se=new Fn(v,C,G.length);return G.forEach(([V,Z,O,H,P=0],q)=>se.setMatrixAt(q,f.compose(V,u.setFromAxisAngle(d,P),new $(Z,O,H)))),i.add(se),se},M=(v,C,G,se,V,Z,O=!0)=>{let H=n(_,Z,O);return H.scale.set(C,G,se),H.position.copy(v),H.rotation.y=V,H},D=(v,C,G)=>Ss(tn((v-C)/(G-C),0,1)),T=(v,C,G)=>(v*C-G)*Math.SQRT1_2,m=(v,C,G)=>(v*C+G)*Math.SQRT1_2,b=a(256,256,(v,C)=>{v.clearRect(0,0,C,C),v.strokeStyle="rgba(196,203,206,.85)",v.lineWidth=5;for(let G=-8;G<=8;G++)v.beginPath(),v.moveTo(G*32,0),v.lineTo(G*32+C,C),v.stroke(),v.beginPath(),v.moveTo(G*32+C,0),v.lineTo(G*32,C),v.stroke()});b.wrapS=b.wrapT=hn;let X=new Ht({map:b,transparent:!0,side:ht,depthWrite:!1,roughness:.6,metalness:.2}),L=s("#aeb6ba",{metalness:.5,roughness:.45}),ee=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),ae=(v,C,G,se=.3)=>{let V=[],Z=[],O=[],H=[];v.slice(0,-1).forEach((P,q)=>{let Q=v[q+1],le=P.distanceTo(Q),ce=Math.max(1,Math.round(le/9)),Se=-Math.atan2(Q.z-P.z,Q.x-P.x);V.push([P,Q,Q.clone().setY(Q.y+C),P.clone().setY(P.y+C)]),Z.push(le);for(let W=0;W<=ce;W++)O.push([P.clone().lerp(Q,W/ce).add(new $(0,C/2,0)),.17,C,.17]);let Ie=P.clone().lerp(Q,.5);Ie.y+=C;let ze=new ft(_,G);ze.scale.set(le+.1,se,se),ze.position.copy(Ie),ze.rotation.set(0,Se,Math.atan2(Q.y-P.y,Math.hypot(Q.x-P.x,Q.z-P.z)),"YXZ"),i.add(ze),H.push(ze)}),n(r(V,P=>[0,0,Z[P]/3,C/3]),X,!1,!1),E(new Bt(1,1,1,6),L,O)},te=new Ct().makeScale(0,0,0),he=v=>{g.forEach(G=>{G.visible=!!v});let C=v&&v.A.clone().sub(v.E).setY(0).normalize();for(let G of A)G.at.forEach((se,V)=>G.m.setMatrixAt(V,C&&se.clone().sub(v.E).dot(C)<(l.own===2?215:135)?te:G.was[V])),G.m.instanceMatrix.needsUpdate=!0},me=v=>a(256,512,(C,G,se)=>{if(C.clearRect(0,0,G,se),v==="pine"){C.fillStyle="#4b3a2c",C.fillRect(G/2-4,se*.1,8,se*.9);for(let H=se*.04,P=0;H<se*.86;H+=se*.033,P++){let q=(8+H/se*118)*(.72+o()*.42);for(let Q of[-1,1])for(let le=0;le<26;le++){let ce=o(),Se=G/2+Q*ce*q,Ie=H+ce*12+(o()-.5)*17;C.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(o()*5)],C.globalAlpha=.9,C.beginPath(),C.ellipse(Se,Ie,5+o()*9,2+o()*3,Q*.35,0,7),C.fill()}}C.globalAlpha=1;return}let V=v==="birch",Z=V?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(o()*3)],O=(H,P,q,Q,le,ce)=>{let Se=H+Math.sin(q)*Q,Ie=P-Math.cos(q)*Q;if(C.strokeStyle=Z[ce>3?0:1],C.lineWidth=Math.max(1.1,le),C.lineCap="round",C.beginPath(),C.moveTo(H,P),C.quadraticCurveTo((H+Se)/2+(o()-.5)*Q*.16,(P+Ie)/2,Se,Ie),C.stroke(),!ce){if(v==="oak")for(let W=0;W<2;W++)o()<.5&&(C.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(o()*3)],C.fillRect(Se+o()*6-3,Ie+o()*6-3,4,3));return}let ze=ce>4?2:2+(o()<.55?1:0);for(let W=0;W<ze;W++)O(Se,Ie,q*.82+(W-(ze-1)/2)*(.52+o()*.28)+(o()-.5)*.16,Q*(.68+o()*.16),le*.64,ce-1);ce>2&&O(pn(H,Se,.6),pn(P,Ie,.6),q+(o()<.5?-1:1)*(.6+o()*.35),Q*.6,le*.45,ce-2)};O(G/2,se,(o()-.5)*.1,se*(V?.3:.27),V?9:15,6)}),ve=(()=>{let v=new yn(1,1),C=v.clone().rotateY(Math.PI/2),G=Rl([v,C]);return G.translate(0,.5,0),G})(),fe=(v,C,G)=>{n(new Bt(.16,.3,G,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(e(v,C,G/2)),n(new nn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(e(v,C,G+.2));let Z=a(190,100,(P,q,Q)=>{for(let le=0;le<13;le++)P.fillStyle=le%2?"#f2f2f0":"#b0273a",P.fillRect(0,le*Q/13,q,Q/13+1);P.fillStyle="#1f2f63",P.fillRect(0,0,q*.4,Q*7/13),P.fillStyle="#fff";for(let le=0;le<9;le++)for(let ce=le%2;ce<11;ce+=2)P.fillRect(4+ce*6.4,3.5+le*5.4,2.6,2.6)}),O=new yn(9.5,5.4,12,1),H=O.attributes.position;for(let P=0;P<H.count;P++)H.setZ(P,Math.sin((H.getX(P)+4.7)*1.1)*.4);O.computeVertexNormals(),n(O,new Ht({map:Z,side:ht,emissive:"#fff",emissiveMap:Z,emissiveIntensity:.2}),!1,!1).position.copy(e(v+4.95,C,G-3.4))};if(l.own===2)return L_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:a,rnd:o,fence:c,people:h,by:y,many:E,put:M,run:ae,link:X,pipe:L,yellow:ee,box:_,offOf:T,alongOf:m,later:g,woods:A,paintTree:me,cross:ve,flagpole:fe}),he;let be=(v,C)=>10*D(T(1,v,C),30,66)*D(m(1,v,C),-70,-20)*(1-D(m(1,v,C),135,190)),B=(v,C)=>{let G=Math.atan2(v,C)/Pt,se=Math.hypot(v,C);return G>11&&G<60&&se>206&&se<345-Math.max(0,24-G)*6};{let G=new yn(1300,1300,150,150);G.rotateX(-Math.PI/2),G.translate(0,0,-60);let se=G.attributes.position,V=[],Z=new lt,O=new lt("#6d5238"),H=new lt("#7d6242"),P=new lt("#5d6f37"),q=new lt("#8f8b84");for(let ce=0;ce<se.count;ce++){let Se=se.getX(ce),Ie=-se.getZ(ce),ze=Math.hypot(Se,Ie),W=Math.abs(Math.atan2(Se,Ie)/Pt),ct=be(Se,Ie),it=ze<215&&W<58||T(1,Se,Ie)<32&&T(-1,Se,Ie)<32&&Ie>-44;se.setY(ce,it?-.8:ct-.25),Z.copy(O).lerp(H,o()),ct>1.5&&Z.lerp(P,.25+.4*o()),B(Se,Ie)&&Z.copy(q).multiplyScalar(.92+o()*.14),V.push(Z.r,Z.g,Z.b)}G.setAttribute("color",new xt(V,3)),G.computeVertexNormals();let Q=a(512,512,(ce,Se)=>{ce.fillStyle="#fff",ce.fillRect(0,0,Se,Se);for(let Ie=0;Ie<9e3;Ie++)ce.fillStyle=["#b9a489","#8d7a66","#fff3dc","#d9b98a","#a98a6a"][Math.floor(o()*5)],ce.globalAlpha=.25+o()*.45,ce.fillRect(o()*Se,o()*Se,1+o()*5,1+o()*3)});Q.wrapS=Q.wrapT=hn,Q.repeat.set(26,26);let le=n(G,new Ht({vertexColors:!0,map:Q,roughness:1}),!1);le.receiveShadow=!1}{let v=[];for(let C=-45;C<=45;C+=3)v.push(e(...t(p+.3,C)));ae(v,4,ee,.42)}{let v=[],C=(G,se)=>e(...t(p-.1,G),se);for(let G=-9;G<4;G++)v.push([C(G,.1),C(G+1,.1),C(G+1,3.7),C(G,3.7)]);n(r(v),s("#17402c",{side:ht,roughness:.9}),!0)}let Y=v=>pn(18,6,tn(v/p,0,1)),ie=53,K=91;for(let v of[-1,1])ae([y(v,K,Y(K)),y(v,140,Y(140)),y(v,p,Y(p)),e(...t(p+.3,45*v))],4,v<0?L:ee,.28),ae([y(v,6,24),y(v,ie,Y(ie)+1)],5,L,.2);{let v=[y(-1,6,24),e(-15,-24),e(15,-24),y(1,6,24)];ae(v,13,L,.22),n(r([[e(-15,-23.8,.1),e(15,-23.8,.1),e(15,-23.8,4),e(-15,-23.8,4)]]),s("#15181c",{side:ht,roughness:1}),!0),g.push(M(e(3,-35,5),9,10,8,0,s("#1f8a45")),M(e(3,-35,10.2),10,.5,9,0,s("#14572c")));let C=[];for(let G=-52;G<52;G+=2.3)C.push([e(G+o(),-43-o()*1.4+Math.abs(G)*.12,.8),2+o()*1.4,1.5+o()*.9,1.6+o(),o()*.5]);E(new ds(.62,0),s("#7b7a74",{flatShading:!0}),C)}{let v=a(512,128,(Z,O,H)=>{Z.fillStyle="#cfa468",Z.fillRect(0,0,O,H);for(let P=0;P<170;P++){Z.strokeStyle=`rgba(${o()<.5?"120,74,30":"240,205,150"},${.08+o()*.16})`,Z.lineWidth=1+o()*2;let q=o()*H;Z.beginPath(),Z.moveTo(0,q),Z.bezierCurveTo(O*.3,q+o()*14-7,O*.6,q+o()*14-7,O,q),Z.stroke()}Z.fillStyle="rgba(70,40,15,.45)";for(let P=0;P<16;P++)Z.fillRect(P*32,0,1.6,H)}),C=new Ht({map:v,roughness:.85,side:ht}),G=s("#b88d52"),se=s("#f1f1ec",{roughness:.6}),V=s("#4a4d50",{side:ht});for(let Z of[-1,1]){let O=Y(71)-1,H=O+9,P=Z*Math.PI/4*-1+Math.PI/2,q=(ce,Se,Ie)=>y(Z,ce,Se,Ie),Q=(ce,Se,Ie,ze,W,ct)=>[q(ce,Ie,W),q(Se,ze,W),q(Se,ze,ct),q(ce,Ie,ct)];n(r([Q(ie,K,H,H,0,8),[q(ie,O,0),q(ie,H,0),q(ie,H,8),q(ie,O,9)],[q(K,O,0),q(K,H,0),q(K,H,8),q(K,O,9)],Q(Z>0?K-6:ie,Z>0?K:ie+6,O,O,0,9)]),C,!0),n(r([[q(ie-1,O-1.8,9.6),q(K+1,O-1.8,9.6),q(K+1,H+1,8.1),q(ie-1,H+1,8.1)]]),V,!0),n(r([Q(ie-1,K+1,O-1.8,O-1.8,8.9,9.7),[q(ie-1,O-1.8,8.9),q(ie-1,H+1,7.4),q(ie-1,H+1,8.2),q(ie-1,O-1.8,9.7)],[q(K+1,O-1.8,8.9),q(K+1,H+1,7.4),q(K+1,H+1,8.2),q(K+1,O-1.8,9.7)]]),s("#f1f1ec",{side:ht,roughness:.6}),!1);let le=(ie+K)/2;M(q(le,O,8.6),K-ie,.8,.5,-Z*Math.PI/4+(Z>0,Math.PI/2),G),M(q(le,H-1.6,1.6),K-ie-1,.25,1.6,Math.PI/2-Z*Math.PI/4,G),E(_,G,[0,1,2,3,4].map(ce=>[q(pn(ie+(Z>0?.4:6),K-(Z>0?6:.4),ce/4),O,4.3),.45,8.6,.45,Math.PI/4])),n(r([Q(ie,K,O,O,0,3.6)],()=>[0,0,13,1.2]),X,!1,!1)}}{let v=new ln,C=40.2,[G,se]=t(p+9.6,C),V=s("#1c4a34",{roughness:.8}),Z=s("#eef0ea",{roughness:.6}),O=a(256,128,(le,ce,Se)=>{le.fillStyle="#6f7376",le.fillRect(0,0,ce,Se);for(let Ie=0;Ie<12;Ie++)for(let ze=-1;ze<18;ze++)le.fillStyle=`rgba(${o()<.5?"20,22,24":"210,214,216"},${o()*.28})`,le.fillRect(ze*16+Ie%2*8,Ie*Se/12,15,Se/12-1)}),H=new Ht({map:O,roughness:.95,side:ht});v.position.copy(e(G,se)),v.rotation.y=-C*Pt,i.add(v);let P=(le,ce,Se,Ie,ze,W,ct)=>{let it=new ft(_,ct);return it.scale.set(le,ce,Se),it.position.set(Ie,ze,W),it.castShadow=it.receiveShadow=!0,v.add(it),it};P(22,9,11,0,4.5,-1,V);for(let le of[-10.8,10.8])P(.9,9,.9,le,4.5,7.2,Z),P(.7,9,.7,le,4.5,4.5,Z);P(10.5,4.6,.3,0,5.6,4.6,Z),P(9.7,3.8,.3,0,5.6,4.75,new Ot({color:"#3a2a17"})),P(9.7,1.3,.3,0,6.8,4.8,new Ot({color:"#ffd98c"})),P(11.4,.35,2.2,0,3.4,5.4,Z),P(2.2,2.6,.3,-7.8,5.3,4.6,Z),P(1.6,2,.3,-7.8,5.3,4.75,s("#20272c"));for(let le=0;le<4;le++)P(2.4,.55,.2,7.7,6.9-le*.85,4.6,Z);let q=(le,ce,Se)=>new $(le,ce,Se),Q=new ft(r([[q(-12.2,9.1,8.6),q(12.2,9.1,8.6),q(12.2,12.6,-1),q(-12.2,12.6,-1)],[q(-12.2,12.6,-1),q(12.2,12.6,-1),q(12.2,9.1,-8),q(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),H);Q.castShadow=!0,v.add(Q),P(24.6,.8,.4,0,8.9,8.6,Z);for(let le of[-11.05,11.05]){let ce=new ft(r([[q(le,9,7.6),q(le,9,-7),q(le,12.4,-1),q(le,12.4,-.9)]]),s("#1c4a34",{side:ht}));v.add(ce)}}fe(...t(p+4,-3.7),34);{let v=y(1,34,74,10),C=Math.PI/4,G=s("#1d2c55",{roughness:.7}),se=s("#f1f1ec");M(v.clone().setY(15),11,10,34,C,G),M(v.clone().setY(20.4),13,.8,36,C,se);let V=[],Z=y(1,34,68.3,17.6);for(let O of[-11,0,11])V.push([y(1,34+O,68.2,17.8),.4,1.9,5,C]);E(_,se,V),E(_,s("#161b22"),V.map(([O,,,,H])=>[O.clone().add(y(-1,0,0)).add(new $(-.12,0,-.12)),.4,1.2,4.2,H])),ae([y(1,66,66,10),y(1,100,68,10),y(1,134,72,9.6)],5,ee,.35)}{let v=["#8f1f24","#22384f","#d8dbde","#3c4043","#7f8a92","#1f4a3a","#e6e2d6","#51565c"],C=[],G=[],se=[];for(let[O,H,P,q]of[[14,33,219,.3],[24,52,268,.35],[28,50,318,.45]])for(let Q=O;Q<H;Q+=620/P){if(o()<q)continue;let le=-Q*Pt,[ce,Se]=t(P+o()*2,Q),Ie=o()<.5,ze=v[Math.floor(o()*v.length)];C.push([e(ce,Se,2.2),6.2,2.5,15,le,ze]),G.push([e(...t(P+1.5,Q),Ie?4.5:4.1),5.4,Ie?2.5:1.8,Ie?9.5:7.4,le,ze]);for(let[W,ct]of[[-2.8,-4.6],[2.8,-4.6],[-2.8,4.6],[2.8,4.6]])se.push([e(ce+W*Math.cos(le)+ct*Math.sin(-le),Se+W*Math.sin(le)*1+ct*Math.cos(le),1.1),.9,2.2,2.2,le])}let V=new lt,Z=(O,H,P)=>O&&H.forEach((q,Q)=>O.setColorAt(Q,V.set(q[5]).multiplyScalar(P)));Z(E(_,s("#fff",{roughness:.35,metalness:.3}),C),C,1),Z(E(_,s("#fff",{roughness:.2,metalness:.3}),G),G,.42),E(_,s("#14161a"),se)}let xe=["oak","bare","bare","bare","birch","pine","pine"].map(v=>({k:v,l:[],m:new Ot({map:me(v),alphaTest:.32,side:ht,color:v==="pine"?"#c9d2c2":"#d6d8d8"})})),z=(v,C)=>{let G=Math.hypot(v,C),se=Math.atan2(v,C)/Pt;if(B(v,C)||se>8&&se<62&&G>190&&G<352||Math.abs(se)<=47&&G<p+7||C>-138&&Math.abs(v)<(C+146)*.8+6&&G<p)return!1;for(let O of[-1,1]){let H=T(O,v,C),P=m(O,v,C);if(P>-30&&P<p+12&&H>-6&&H<(P>46&&P<98?38:27))return!1}if(Math.hypot(v,C)<58)return!1;let V=T(1,v,C),Z=m(1,v,C);return!(V>58&&V<92&&Z>10&&Z<58)},I=0,R=(v,C,G)=>{if(!z(v,C)||Math.hypot(v-1,C-204)<17||Math.hypot(v+13,C-204)<17)return;let se=o()<G.pine,V=se?5+(o()<.5?0:1):o()<.07?4:Math.floor(o()*4),Z=(se?46:40)*(.72+o()*.5),O=be(v,C);xe[V].l.push([e(v,C,O-.5),Z*(se?.46:.62),Z,Z*(se?.46:.62),o()*6]),I++};for(let v=p+7;v<400;v+=9+(v-p)*.05)for(let C=-62;C<62;C+=9.5/v/Pt*(1+(v-p)/260))R(...t(v+o()*7,C+o()*2),{pine:C<-30||C>40?.3:.13});for(let v=0;v<620;v++){let C=60+o()*240,G=70+o()**.7*290;R(...t(G,C),{pine:.28})}for(let v of xe){let C=E(ve,v.m,v.l);C&&(C.renderOrder=1,C.frustumCulled=!1,A.push({m:C,at:v.l.map(G=>G[0]),was:v.l.map((G,se)=>{let V=new Ct;return C.getMatrixAt(se,V),V})}))}{let v=a(512,128,(V,Z,O)=>{V.clearRect(0,0,Z,O);for(let H=0;H<900;H++){let P=o()*Z,q=O*(.25+o()*.6);V.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(o()*5)],V.lineWidth=1+o()*1.6,V.beginPath(),V.moveTo(P,O),V.quadraticCurveTo(P+o()*14-7,O-q*.6,P+o()*34-17,O-q),V.stroke()}}),C=[];v.wrapS=hn;for(let V=-58;V<11;V+=3)for(let Z of[5,13])C.push([e(...t(p+Z,V),0),e(...t(p+Z+1.5,V+3),0),e(...t(p+Z+1.5,V+3),6+Z*.25),e(...t(p+Z,V),6+Z*.25)]);n(r(C,V=>[V*.31,0,V*.31+.31,1]),new Ot({map:v,alphaTest:.35,side:ht,color:"#ded3c0"}),!1,!1);let G=a(4096,256,(V,Z,O)=>{V.clearRect(0,0,Z,O);for(let[H,P,q]of[[95,.92,.5],[150,.74,.22]]){for(let Q=0;Q<H;Q++){let le=xe[o()<.2?5:Math.floor(o()*5)].m.map.image,ce=O*P*(.72+o()*.28),Se=o()*Z;V.drawImage(le,Se-ce*.36,O-ce,ce*.72,ce)}V.globalCompositeOperation="source-atop",V.fillStyle=`rgba(176,166,158,${q})`,V.fillRect(0,0,Z,O),V.globalCompositeOperation="source-over"}});G.wrapS=hn;let se=new ft(new Bt(455,455,74,72,1,!0),new Ot({map:G,side:sn,transparent:!0,alphaTest:.3}));G.repeat.x=2,se.position.y=34,i.add(se)}let N=(v,C,G)=>{for(let se=0;se<C;se++){let V=v.clone();V.x+=(o()-.5)*G,V.z+=(o()-.5)*G*.5,h.push(V)}};for(let v of[-1,1])for(let C=101;C<180;C+=5+o()*9)h.push(y(v,C,Y(C)+3+o()*3,0));for(let v=92;v<128;v+=4+o()*6)h.push(y(1,v,38+o()*12,3.5));{let[v,C]=t(p+4,36),G=e(v,C);N(G,5,7)}return N(e(...t(p+6,33)),6,10),N(e(-26,-30),5,9),he}function L_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:a,rnd:o,fence:l,people:c,by:h,many:f,put:u,run:d,link:g,pipe:A,yellow:p,box:_,offOf:y,alongOf:E,later:M,woods:D,paintTree:T,cross:m,flagpole:b}){let X=[21.8,230.5],L=74/99.6,ee=-66.6/99.6,ae=(I,R,N=0)=>e(X[0]+L*I-ee*R,X[1]+ee*I+L*R,N),te=(I,R)=>(I-X[0])*-ee+(R-X[1])*L,he=Math.atan2(-ee,L)*-1,me=(I,R)=>{let N=Math.atan2(I,R)/Pt,v=Math.hypot(I,R);return N>-46&&N<-9&&v>207+Math.max(0,N+20)*1.6&&v<330&&te(I,R)<-13},ve=(I,R={})=>s(I,{side:ht,...R});{let N=new yn(1300,1300,170,170);N.rotateX(-Math.PI/2),N.translate(0,0,-60);let v=N.attributes.position,C=[],G=new lt,se=new lt("#5f7236"),V=new lt("#7d7a45"),Z=new lt("#97928b"),O=new lt("#6b5239");for(let P=0;P<v.count;P++){let q=v.getX(P),Q=-v.getZ(P),le=Math.hypot(q,Q),ce=Math.atan2(q,Q)/Pt,Se=le<212&&Math.abs(ce)<70||Math.max(Math.abs(q),Math.abs(Q))<60;v.setY(P,Se?-.8:-.25),G.copy(se).lerp(V,o()*.9),(y(1,q,Q)>38&&E(1,q,Q)<175&&(Q>-60||q>40)||le>345&&ce<0&&ce>-75)&&G.lerp(O,.55+o()*.4),me(q,Q)&&G.copy(Z).multiplyScalar(.9+o()*.16),C.push(G.r,G.g,G.b)}N.setAttribute("color",new xt(C,3)),N.computeVertexNormals();let H=a(512,512,(P,q)=>{P.fillStyle="#fff",P.fillRect(0,0,q,q);for(let Q=0;Q<9e3;Q++)P.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(o()*4)],P.globalAlpha=.2+o()*.4,P.fillRect(o()*q,o()*q,1+o()*3,1+o()*3)});H.wrapS=H.wrapT=hn,H.repeat.set(30,30),n(N,new Ht({vertexColors:!0,map:H,roughness:1}),!1).receiveShadow=!1}n(r([[ae(-420,-11,.06),ae(520,-11,.06),ae(520,11,.06),ae(-420,11,.06)]]),ve("#6e6e73"),!1);{let I=[];for(let R=-300;R<420;R+=26)I.push([ae(R,-.25,.12),ae(R+12,-.25,.12),ae(R+12,.25,.12),ae(R,.25,.12)]);n(r(I),ve("#cfc27a"),!1)}{let I=[],R=[];for(let N of[-250,-150,-58,34,200])I.push([ae(N,14,16),.9,32,.9,0]),R.push([ae(N,14,29),7,.5,.5,he+Math.PI/2]);f(new Bt(.42,.55,1,7),s("#6d5a48"),I),f(_,s("#5d4c3d"),R)}{let I=[];for(let v=-45;v<=45;v+=3)I.push(e(...t(l(v)+.3,v)));d(I,4,p,.34);let R=[],N=(v,C)=>e(...t(l(v)-.1,v),C);for(let[v,C]of[[-12,-4],[-2.4,14.6]])for(let G=0,se=6;G<se;G++){let V=pn(v,C,G/se),Z=pn(v,C,(G+1)/se);R.push([N(V,.25),N(Z,.25),N(Z,3.75),N(V,3.75)])}n(r(R),ve("#1d5f45",{roughness:.85}),!0),f(new Bt(1,1,1,7),A,[-4,-3.2,-2.4].map(v=>[N(v,2.3),.24,4.6,.24]))}d([e(...t(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,A,.22),d([e(...t(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,A,.22);{let I=[h(-1,14,27),e(-15,-20),e(12,-20),h(1,14,24)],R=s("#8a7862");d(I,14,A,.22),d(I,7,A,.16),M.push(n(r([[e(-15,-20,14),e(12,-20,14),e(12,-15.5,18),e(-15,-15.5,18)]],()=>[0,0,9,2]),g,!1,!1));for(let N=0;N<3;N++){let v=I[N].clone().lerp(I[N+1],.5),C=I[N+1].clone().sub(I[N]);v.y=.5,u(v,C.length(),1,.5,-Math.atan2(C.z,C.x),R)}n(r([[e(-13,-20.3,1.4),e(9.5,-20.3,1.4),e(9.5,-20.3,6.2),e(-13,-20.3,6.2)]]),ve("#174f3a",{roughness:1}),!0)}M.push(u(e(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[I,R,N,v]of[[-1,17,39,24],[1,14,34,20]]){let C=(P,q,Q)=>h(I,P,q,Q),G=v+9,se=s("#1f3a2c"),V=(P,q,Q,le,ce,Se)=>[C(P,Q,ce),C(q,le,ce),C(q,le,Se),C(P,Q,Se)],Z=Math.PI/2-I*Math.PI/4;I<0?n(r([V(R,N,G,G,.6,6.6),V(R,R,v,G,.6,6.8),V(N,N,v+3,G,.6,6.8)]),ve("#1f7152",{roughness:.9}),!0):n(r([V(R,R,v,G,0,7),V(N,N,v,G,0,7)],()=>[0,0,3,2.3]),g,!1,!1),n(r([[C(R-1.4,v-2,8.8),C(N+1.4,v-2,8.8),C(N+1.4,G+1,7.3),C(R-1.4,G+1,7.3)]]),ve("#33423b"),!0),n(r([V(R-1.4,N+1.4,v-2,v-2,7.7,8.7),V(R-1.4,N+1.4,G+1,G+1,6.4,7.25)]),ve("#1a2f24"),!1),n(r([V(R-1.4,N+1.4,v-2.05,v-2.05,8.68,8.92)]),ve("#c9d2cf"),!1),u(C((R+N)/2,G-1.6,1.7),N-R-2,.25,1.4,Z,s("#b9bdb8")),u(C((R+N)/2,G-.3,3),N-R,.5,.3,Z,se),u(C((R+N)/2,v,.5),N-R,1,.4,Z,se);let O=[],H=4;for(let P=0;P<=H;P++)for(let q of[v,G])O.push([C(pn(R+.3,N-.3,P/H),q,q===v?3.8:3.4),.5,q===v?7.6:6.8,.5,Z]);f(_,se,O);for(let P=0;P<=H;P++)for(let q of[-1,1]){let Q=pn(R+.3,N-.3,P/H),le=C(Q,v,5.6),ce=C(tn(Q+q*2.3,R,N),v,7.7),Se=le.distanceTo(ce);if(Se<2.4)continue;let Ie=n(new Bt(.2,.2,Se,5),se,!1);Ie.position.copy(le).lerp(ce,.5),Ie.quaternion.setFromUnitVectors(new $(0,1,0),ce.clone().sub(le).normalize())}if(n(r([V(R,N-3.5,v,v,1,6.6)],()=>[0,0,6,1.9]),g,!1,!1),n(new Bt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(C(N-2,v+3,1.5)),I<0){let P=a(256,64,(le,ce,Se)=>{le.fillStyle="#e9ebe6",le.fillRect(0,0,ce,Se),le.fillStyle="#2a62b8",le.font="bold 50px Arial",le.textAlign="center",le.textBaseline="middle",[..."HOME"].forEach((Ie,ze)=>le.fillText(Ie,ce*(.16+ze*.227),Se/2+3))}),q=v-2.15,Q=(R+N)/2;n(r([[C(Q+3,q,7.5),C(Q-3,q,7.5),C(Q-3,q,8.65),C(Q+3,q,8.65)]],()=>[1,0,0,1]),new Ot({map:P,side:ht}),!1,!1)}}let fe=(I,R,N,v,C)=>{let G=[],se=[];for(let V=0;V<5;V++)G.push([I(0,V*2.3,1.2+V*1.25-(v==="#f0f2f0"?.3:0)),N,v==="#f0f2f0"?.9:.28,1.5,R]),se.push([I(0,V*2.3-1.1,.5+V*1.2),N,.2,.9,R]);f(_,s(v,{roughness:.5}),G);for(let V of[-N/2+.2,N/2-.2])for(let Z=0;Z<5;Z++)se.push([I(V,Z*2.3,(4+Z*1.25)/2),.18,4+Z*1.25,.18,R]);se.push([I(0,10.4,9.2),N,.2,.2,R],[I(0,10.4,7.6),N,.2,.2,R]),f(_,s(v==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),se);for(let V=0;V<5;V++)for(let Z=1.5-N/2;Z<N/2;Z+=2.4)o()<C&&c.push(I(Z,V*2.3,1.2+V*1.25))};for(let[I,R,N]of[[-1,66,33],[1,52,30]])fe((v,C,G)=>h(I,R+v,N+C,G),Math.PI/2-I*Math.PI/4,17,"#2b63c9",.45);{let I=16.3*Pt;fe((R,N,v)=>{let[C,G]=t(l(-16.3)+5+N,-16.3);return e(C+R*Math.cos(I),G+R*Math.sin(I),v)},I,22,"#f0f2f0",.3)}b(...t(214,-8.3),27);{let[I,R]=t(200,-2.2),N=2.2*Pt,v=s("#e6e9e4");u(e(I,R,4.4),17,8.8,11,N,s("#23402f")),u(e(I,R,9),19,.5,13,N,v),u(e(I+4,R-5.6,5.4),4.6,3,.3,N,s("#141a17")),u(e(I-4.6,R-5.6,3.6),3,6.8,.3,N,v)}{let I=[];for(let N=-40;N<-20;N+=1.9+o()*2.4){let v=1.5+o()*1.7;I.push([e(...t(l(N)+11+o()*5,N),v*.35),v*1.3,v*.85,v,o()*3])}f(new ds(1,0),s("#96938c",{flatShading:!0}),I);let R=s("#6b5a49");for(let N of[-35.5,-27]){let v=e(...t(l(N)+23,N)),C=-N*Pt,G=Math.cos(C),se=Math.sin(C),V=(Z,O)=>v.clone().add(new $(Z*se,O,Z*G));u(V(0,2.5),6,.25,2.5,C,R),u(V(2.3,1.5),6,.2,.9,C,R),u(V(-2.3,1.5),6,.2,.9,C,R),u(V(0,1.2),4.4,2.3,.3,C,R)}}{let[I,R]=t(187,-48.5);u(e(I,R,4),4.2,8,4.2,.6,s("#e9ecea")),u(e(I,R,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let be=(I,R,N,v,C,G,se,V=.32)=>{let Z=new ln;Z.position.copy(I),Z.rotation.y=C;let O=new ft(_,G);O.scale.set(R,v,N),O.position.y=v/2,O.castShadow=!0,Z.add(O);let H=(Se,Ie,ze)=>new $(Se,Ie,ze),P=R/2+1,q=N/2+1,Q=v+R*V,le=new ft(r([[H(-P,v,q),H(-P,v,-q),H(0,Q,-q),H(0,Q,q)],[H(P,v,-q),H(P,v,q),H(0,Q,q),H(0,Q,-q)]]),se);le.castShadow=!0;let ce=new ft(r([[H(-R/2,v,N/2),H(R/2,v,N/2),H(0,Q-.4,N/2),H(0,Q-.4,N/2)],[H(-R/2,v,-N/2),H(R/2,v,-N/2),H(0,Q-.4,-N/2),H(0,Q-.4,-N/2)]]),G);return Z.add(le,ce),i.add(Z),Z},B=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],Y=new Ot({color:"#39434d"}),ie=s("#f7f7f3"),K=[[],[]];B.forEach(([I,R,N,v,C,G,se],V)=>{let Z=be(ae(I,R),C,G,se,he+(V%2?0:Math.PI/2),ve(N),ve(v),.3);for(let O of[-1,1])for(let H of[-1,0,1])for(let P of["z","x"]){let q=H*(P==="z"?C:G)*.31;for(let[Q,le,ce]of[[K[0],1,.16],[K[1],.74,.26]]){let Se=new un;Se.scale.set(P==="z"?3.4*le:ce,4.6*(le+.06),P==="z"?ce:3.4*le),Se.position.set(P==="z"?q:O*(C/2+.05),se*.55,P==="z"?O*(G/2+.05):q),Z.add(Se),Q.push(Se)}}}),[ie,Y].forEach((I,R)=>{i.updateMatrixWorld(!0);let N=K[R],v=new Fn(_,I,N.length);N.forEach((C,G)=>v.setMatrixAt(G,C.matrixWorld)),i.add(v)});{let I=be(ae(122,32),22,44,9,he+Math.PI/2,ve("#d9d8cf"),ve("#8a938f"),.2),R=(N,v,C,G,se,V,Z)=>{let O=new ft(_,Z);O.scale.set(N,v,C),O.position.set(G,se,V),I.add(O)};for(let N of[-1,1])R(.3,7,11,N*11.1,3.6,-14,ie),R(.3,7.4,24,N*11.1,3.8,7,s("#2a2d30"))}{let I=(R,N,v,C,G)=>{let se=new ln;se.position.copy(e(R,N)),se.rotation.y=G;let V=a(1024,256,(ce,Se,Ie)=>{ce.fillStyle="#cbbd9f",ce.fillRect(0,0,Se,Ie),ce.fillStyle="rgba(90,75,50,.12)";for(let ze=0;ze<Ie;ze+=7)ce.fillRect(0,ze,Se,1.5);for(let ze=0;ze<14;ze++)for(let W=0;W<3;W++){let ct=(ze+.32)*Se/14,it=(W+.24)*Ie/3;ce.fillStyle="#f3f0e6",ce.fillRect(ct-3,it-3,32,46),ce.fillStyle=(ze*5+W*3)%7<2?"#ffdf9e":"#3a4650",ce.fillRect(ct,it,26,40)}}),Z=new Ht({map:V,roughness:.9}),O=ve("#3f444c"),H=new ft(_,Z);H.scale.set(v,30,C),H.position.y=15,se.add(H);let P=(ce,Se,Ie)=>new $(ce,Se,Ie),q=v/2+2,Q=C/2+2,le=v/2-C*.42;se.add(new ft(r([[P(-q,30,Q),P(q,30,Q),P(le,46,0),P(-le,46,0)],[P(q,30,-Q),P(-q,30,-Q),P(-le,46,0),P(le,46,0)],[P(q,30,Q),P(q,30,-Q),P(le,46,0),P(le,46,0)],[P(-q,30,-Q),P(-q,30,Q),P(-le,46,0),P(-le,46,0)]]),O)),i.add(se)};I(-12,-185,118,56,.16),I(-205,-330,118,56,-.3)}let xe=["oak","bare","bare","bare","pine","pine"].map(I=>({k:I,l:[],m:new Ot({map:T(I),alphaTest:.32,side:ht,color:I==="pine"?"#aebba9":"#c4c2c0"})})),z=(I,R,N,v,C)=>{let G=Math.atan2(I,R)/Pt,se=Math.hypot(I,R);if(!C){if(me(I,R)||Math.abs(te(I,R))<20||Math.abs(G)<=46&&se<l(tn(G,-45,45))+34||R>-150&&se<190&&Math.abs(I)<(R+126)*.6+26||I<0&&y(-1,I,R)<90&&E(-1,I,R)>-20&&E(-1,I,R)<235)return;for(let[P,q]of[...B,[122,32]]){let Q=ae(P,q);if(Math.hypot(Q.x-I,-Q.z-R)<34)return}if(se<62||Math.abs(I+12)<92&&R<-128&&R>-260||Math.hypot(I+205,R+330)<90||I<-40&&R<-20&&R>-300&&o()<.85)return;let O=y(1,I,R),H=E(1,I,R);if(H>10&&H<160&&O>-5&&O<45)return}let V=v?4+(o()<.5?0:1):Math.floor(o()*4),Z=v?.5:.72;xe[V].l.push([e(I,R,-.5),N*Z,N,N*Z,o()*6])};for(let[I,R,N,v]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])z(...t(I,R),N,v,!0);for(let I=140;I>-60;I-=13)for(let R of[47,66,90,118]){let N=h(1,I+o()*9,R+o()*9);z(N.x,-N.z,46+o()*24,o()<.55)}for(let I=-62;I<-13;I+=1.5)for(let R of[348,372,398])z(...t(R+o()*14,I+o()),44+o()*18,o()<.55);for(let I=0;I<480;I++){let R=o()*360-180,N=80+o()**.7*330;R<-52&&R>-118&&N<300||R>-52&&R<3&&N<335||R>=3&&R<62&&o()<.35||z(...t(N,R),36+o()*20,o()<(R>60?.4:.12))}for(let I of xe){let R=f(m,I.m,I.l);R&&(R.renderOrder=1,R.frustumCulled=!1,D.push({m:R,at:I.l.map(N=>N[0]),was:I.l.map((N,v)=>{let C=new Ct;return R.getMatrixAt(v,C),C})}))}{let I=a(4096,256,(N,v,C)=>{N.clearRect(0,0,v,C);for(let[G,se,V]of[[110,.9,.5],[170,.72,.22]]){for(let Z=0;Z<G;Z++){let O=C*se*(.72+o()*.28),H=o()*v;N.drawImage(xe[o()<.28?4:Math.floor(o()*4)].m.map.image,H-O*.36,C-O,O*.72,O)}N.globalCompositeOperation="source-atop",N.fillStyle=`rgba(166,162,164,${V})`,N.fillRect(0,0,v,C),N.globalCompositeOperation="source-over"}});I.wrapS=hn;let R=new ft(new Bt(455,455,72,72,1,!0),new Ot({map:I,side:sn,transparent:!0,alphaTest:.3}));I.repeat.x=2,R.position.y=33,i.add(R)}for(let I=84;I<170;I+=6+o()*11)c.push(h(-1,I,(I>98?38:31)+o()*4));for(let I=66;I<108;I+=7+o()*9)c.push(h(1,I,28+o()*4));for(let[I,R]of[[-25,197],[-31,195],[-5.5,193]])c.push(e(...t(R,I)))}function D_(i,e){let t=new wl({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=vn,t.toneMapping=sa,t.toneMappingExposure=1.12,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1;let n=new Lr,s=new En(40,1.78,.5,2600),r=mf(e.seed||11),a=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:e.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},e.colors),o=!!e.own,l=e.own===2,c=l?46:o?50:e.base*.67;n.fog=o?new Zs("#c9b9a8",260,1300):new Zs("#6a5577",300,1500);let h=e.wall,f=x=>{let k=tn(x,-45,45),U=0;for(;U<h.length-2&&k>h[U+1].d;)U++;let re=h[U],j=h[U+1],[oe,ge]=wt(re.r,re.d),[de,Ce]=wt(j.r,j.d),[Be,St]=wt(1,k);return(oe*(Ce-ge)-ge*(de-oe))/(Be*(Ce-ge)-St*(de-oe))},u=(x,k,U,re=!0)=>{let j=new ft(x,k);return j.castShadow=!!U,j.receiveShadow=re,n.add(j),j},d=(x,k={})=>new Ht({color:x,roughness:.85,...k}),g=(x,k)=>{let U=[],re=[];x.forEach((oe,ge)=>{let de=k?k(ge):[0,0,1,1],Ce=[[de[0],de[1]],[de[2],de[1]],[de[2],de[3]],[de[0],de[3]]];for(let Be of[0,1,2,0,2,3])U.push(oe[Be].x,oe[Be].y,oe[Be].z),re.push(...Ce[Be])});let j=new Yt;return j.setAttribute("position",new xt(U,3)),j.setAttribute("uv",new xt(re,2)),j.computeVertexNormals(),j},A={value:1};if(n.add(new ft(new nn(1900,32,20),new Vn({uniforms:{dusk:A},side:sn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(o?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!o){let x=[];for(let U=0;U<420;U++){let re=r()*6.283,j=.32+r()*1.1;x.push(Math.cos(re)*Math.cos(j)*1700,Math.sin(j)*1700,Math.sin(re)*Math.cos(j)*1700)}let k=new Yt;k.setAttribute("position",new xt(x,3)),n.add(new hs(k,new ki({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!o){let x=Math.round(130*(e.city??1)),k=Math.round(x*1.6),U=zn(256,512,(oe,ge,de)=>{oe.fillStyle="#000",oe.fillRect(0,0,ge,de);for(let Ce=6;Ce<de;Ce+=9)for(let Be=4;Be<ge;Be+=11)r()<.27&&(oe.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],oe.globalAlpha=.15+r()**2*.85,oe.fillRect(Be,Ce,5,4))}),re=new Fn(new kt(1,1,1),new Ht({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:U,emissiveIntensity:.7}),Math.max(1,k)),j=new Ct;for(let oe=0;oe<k;oe++){let ge=oe<x?-85+r()*170:95+r()*170,de=620+r()*420,Ce=22+r()**2.4*(e.city==null?105:40+100*e.city),[Be,St]=wt(de,ge);j.compose(at(Be,St,Ce/2-4),new Tn().setFromAxisAngle(new $(0,1,0),r()*.5),new $(28+r()*42,Ce,28+r()*42)),re.setMatrixAt(oe,j)}k&&n.add(re)}n.add(o?new sr("#bcd2ff","#6b5a3c",1.05):new sr("#8fa8ee","#2b3a22",.62));let p=new gs(o?"#ffe2b4":"#fff4dc",o?3:2.7);p.position.copy(o?at(-190,-40,190):at(70,-70,260)),p.target.position.copy(at(0,105)),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.bias=-4e-4,p.shadow.normalBias=.35,Object.assign(p.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(p,p.target);let _=new gs("#dfeaff",.9);_.position.copy(at(-150,40,120)),n.add(_);let y=new gs("#cfe0ff",.8);y.position.copy(at(30,330,120)),n.add(y);let E=(x,k)=>{let[U,re]=wt((x<0?h[0]:h.at(-1)).r*k,45*x),j=1-Math.min(1,k*k);return{x:U,y:re,nx:x*Math.SQRT1_2,ny:-Math.SQRT1_2,u:j,o:9+17*j,b:x>0?135:225}},M=[];{let x=(k,U)=>({...E(k,1.02),nx:Math.sin(U*Pt),ny:Math.cos(U*Pt),b:U,corner:!0});for(let k of[54,70,86,102,118])M.push(x(1,k));for(let k=1.02;k>.03;k-=.11)M.push(E(1,k));for(let k=135;k<=225;k+=7.5)M.push({x:0,y:0,nx:Math.sin(k*Pt),ny:Math.cos(k*Pt),u:1,o:26,b:k});for(let k=.03;k<1.03;k+=.11)M.push(E(-1,k));for(let k of[242,258,274,290,306])M.push(x(-1,k))}let D=-150,T=-50,m=300,b=e.base,X=zn(2048,2048,(x,k)=>{let U=k/m,re=(Te,De)=>[(Te-D)*U,k-(De-T)*U],j=(Te,De)=>{x.beginPath(),Te.forEach(($e,Tt)=>x[Tt?"lineTo":"moveTo"](...re(...$e))),x.closePath(),De&&(x.fillStyle=De,x.fill())},oe=(Te,De,$e,Tt)=>{x.beginPath(),x.arc(...re(Te,De),$e*U,0,7),x.fillStyle=Tt,x.fill()},ge=l?"#77777b":o?"#a97f58":"#8f5d3a",de=Te=>{let De=[];for(let $e=-45;$e<=45;$e+=.5)De.push(wt(f($e)-Te,$e));return De};if(x.fillStyle=l?"#62743a":o?"#6f573b":"#23401f",x.fillRect(0,0,k,k),o&&!l){j([wt(203,11),...Array.from({length:13},(Te,De)=>wt(203,11+De*4)),wt(330,59),wt(330,11)],"#8f8b84");for(let Te=0;Te<14e3;Te++)x.fillStyle=["#8a6a45","#5c462f","#a07c4e","#7c7a45"][Te&3],x.globalAlpha=.5,x.fillRect(r()*k,r()*k,2+r()*3,2+r()*3);x.globalAlpha=1;for(let Te of[-1,1])j([[0,0],wt(204,45*Te),wt(204,49*Te),wt(110,62*Te),[Te*62,-16],[Te*24,-26]],"#527a30")}let Ce=Te=>M.filter(De=>!De.corner).map(De=>{let $e=Math.max(0,De.o-Te);return[De.x+De.nx*$e,De.y+De.ny*$e]});if(l){j([...Array.from({length:23},(De,$e)=>wt(212+Math.max(0,$e*2-34)*1.2,$e*1.6-46)),wt(330,-10),wt(360,-46)],"#97928b");let Te=(De,$e,Tt)=>[(De*$e+De*Tt)*Math.SQRT1_2,($e-Tt)*Math.SQRT1_2];j([[0,0],...de(0)],"#5d7a33"),j([[0,0],Te(-1,0,4),Te(-1,42,17),Te(-1,44,24),[-22,-16],[-14,-19],[12,-19],Te(1,16,20),Te(1,36,20),Te(1,32,14),Te(1,8,9)],ge),x.strokeStyle=ge,x.lineJoin="round",x.lineWidth=4*U,x.stroke()}else o?(j([[0,-22],wt(103,61),wt(112,45),[0,20],wt(112,-45),wt(103,-61)],ge),x.strokeStyle=ge,x.lineJoin="round",x.lineWidth=14*U,x.stroke(),j([[0,0],...de(0)],"#4a7a2a")):(j([...de(-1),...Ce(-3)],ge),j([[0,0],...Ce(7).filter((Te,De,$e)=>De&&De<$e.length-1)],"#356b26"),j([[0,0],...de(8)],"#356b26"));x.save(),j([[0,0],...de(o?0:8)]),x.clip(),o&&(x.globalAlpha=.28),x.translate(...re(0,0)),x.rotate(-Math.PI/4);for(let Te=-40;Te<40;Te++)for(let De of[0,1]){x.fillStyle=Te&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let $e=9.5*U;De?x.fillRect(Te*$e,-400*U,$e,800*U):x.fillRect(-400*U,Te*$e,800*U,$e)}x.restore(),x.save();{let Te=1.7*Math.SQRT1_2,[De,$e]=wt(b*2.4,45);j([[0,-1.7/Math.SQRT1_2],[-De-Te,$e-Te],[0,b*3.6],[De+Te,$e-Te]])}x.clip(),l?oe(0,46,50,ge):o?oe(0,50,59,ge):oe(0,b*.67,b*1.055,ge),x.restore();let Be=4.4;j([[0,Be*1.5],wt(b-Be*.6,41.6),[0,b*1.414-Be*1.1],wt(b-Be*.6,-41.6)],o?"#4f7d2e":"#3a7229"),oe(0,0,l?12:o?10:8.2,ge),x.strokeStyle=ge,x.lineWidth=3.4*U;for(let Te of[-1,1])x.beginPath(),x.moveTo(...re(0,0)),x.lineTo(...re(...wt(b,45*Te))),x.stroke(),oe(Te*14,-10,1.8,ge);l&&j([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),oe(0,c,o?5.6:4.4,l?"#8e8e93":o?"#b48a62":"#96633f"),x.lineWidth=Math.max(2.4,.28*U),x.strokeStyle="#f4f1e8";for(let Te of[-1,1])x.beginPath(),x.moveTo(...re(Te*1.6,1.6)),x.lineTo(...re(...wt(f(45*Te),45*Te))),x.stroke(),x.lineWidth=1.7,x.strokeRect(...re(Te>0?.7:-2.7,1.6),2*U,3.1*U),x.lineWidth=Math.max(2.4,.28*U);let St=x.getImageData(0,0,k,k),tt=St.data,Fe=5;for(let Te=0;Te<tt.length;Te+=4){Fe=Fe*16807%2147483647;let De=Fe%100/100-.5,$e=tt[Te]>tt[Te+1]?17:26;tt[Te]+=De*$e,tt[Te+1]+=De*$e,tt[Te+2]+=De*$e*.7}x.putImageData(St,0,0);for(let Te=0;Te<260;Te++){let[De,$e]=[D+r()*m,T+r()*m],Tt=(4+r()*16)*U,[Ae,dt]=re(De,$e),vt=x.createRadialGradient(Ae,dt,0,Ae,dt,Tt);vt.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),vt.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=vt,x.fillRect(Ae-Tt,dt-Tt,2*Tt,2*Tt)}}),L=zn(256,256,(x,k)=>{let U=x.createImageData(k,k);for(let re=0;re<U.data.length;re+=4){let j=90+r()*165;U.data[re]=U.data[re+1]=U.data[re+2]=j,U.data[re+3]=255}x.putImageData(U,0,0)});L.wrapS=L.wrapT=hn,L.repeat.set(70,70),L.colorSpace=ei;{let x=new yn(m,m);x.rotateX(-Math.PI/2);let k=u(x,new Ht({map:X,bumpMap:L,bumpScale:1.1,roughness:.96}));k.position.copy(at(D+m/2,T+m/2)),o&&(k.material.transparent=!0,k.material.alphaTest=.5);let U=new us(1500,40);U.rotateX(-Math.PI/2),u(U,d(l?"#4b6a2c":o?"#6d5238":"#161d29",{roughness:1})).position.y=o?-1.4:-.6}{let x=u(new nn(4.4,28,10,0,7,0,1.2),d(l?"#8e8e93":o?"#b48a62":"#96633f",{bumpMap:L,bumpScale:1}),!1);x.scale.set(1,.09,1),x.position.copy(at(0,c,-.1)),u(new kt(1,.12,.3),d("#fff"),!1).position.copy(at(0,c,.42));for(let[U,re]of[wt(b,45),[0,b*1.414],wt(b,-45)]){let j=u(new kt(.9,.22,.9),d("#fff",{roughness:.5}),!0);j.position.copy(at(U,re,.12)),j.rotation.y=Math.PI/4}u(new Bt(.62,.62,.06,5),d("#fff"),!1).position.copy(at(0,.2,.06))}let ee=zn(2048,512,(x,k,U)=>{x.fillStyle=a.wall,x.fillRect(0,0,k,U);for(let de=0;de<26;de++)for(let Ce=0;Ce<4;Ce++)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,x.fillRect(de*k/26,Ce*U/4,k/26,U/4),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=2,x.strokeRect(de*k/26,Ce*U/4,k/26,U/4);for(let de=0;de<500;de++){let Ce=r()*k,Be=U*.35+r()*U*.6;x.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,x.beginPath(),x.arc(Ce,Be,1.5+r()*3,0,7),x.fill()}let re=k*.26,j=k*.48,oe=U*.56,ge=U*.38;x.fillStyle="#123524",x.fillRect(re,oe,j,ge),x.strokeStyle="#d9e3da",x.lineWidth=3,x.strokeRect(re,oe,j,ge),x.font="bold 40px Arial",x.textAlign="center",x.textBaseline="middle";for(let de=0;de<3;de++){x.fillStyle="#e8eee6",x.textAlign="left",x.fillText(["INNING","GUEST","HOME"][de],re+24,oe+ge*(de+.5)/3+2),x.textAlign="center";for(let Ce=0;Ce<12;Ce++){let Be=re+254+Ce*58+(Ce>8?22:0),St=oe+ge*(de+.5)/3;x.fillStyle="#0b2417",x.fillRect(Be-25,St-25,50,50),x.fillStyle=de?"#f4f6f0":"#f7c948",x.fillText(de?Ce<6?String([0,1,0,2,0,0,0,3,0,0,1,0][Ce+de*6-6]):Ce>8?String([[3,7,0],[4,8,1]][de-1][Ce-9]):"":Ce<9?String(Ce+1):"RHE"[Ce-9],Be,St+2)}}x.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([de,Ce,Be,St],tt)=>{let Fe=oe+ge*(tt+.5)/3;x.fillStyle="#e8eee6",x.textAlign="right",x.fillText(de,re-122,Fe+2);for(let Te=0;Te<Ce;Te++)x.fillStyle=Te<St?Be:"#0b2417",x.beginPath(),x.arc(re-98+Te*32,Fe,11,0,7),x.fill()})}),ae=zn(512,128,(x,k,U)=>{x.fillStyle=a.wall,x.fillRect(0,0,k,U);for(let re=0;re<8;re++){let j=x.createLinearGradient(re*64,0,re*64+64,0);j.addColorStop(0,"rgba(0,0,0,.4)"),j.addColorStop(.12,"rgba(255,255,255,.09)"),j.addColorStop(.88,"rgba(0,0,0,.02)"),j.addColorStop(1,"rgba(0,0,0,.4)"),x.fillStyle=j,x.fillRect(re*64,0,64,U)}x.fillStyle=a.line,x.fillRect(0,0,k,9)});ae.wrapS=hn;let te=e.boston?zn(2048,256,(x,k,U)=>{x.fillStyle=a.wall,x.fillRect(0,0,k,U);for(let j=0;j<9;j++)x.fillStyle=`rgba(${j&1?"0,0,0":"255,255,255"},.03)`,x.fillRect(j*k/9,0,k/9,U),x.fillStyle="rgba(0,0,0,.28)",x.fillRect(j*k/9,0,2,U);x.fillStyle="rgba(255,255,255,.10)",x.fillRect(0,0,k,10),x.fillStyle="rgba(0,0,0,.18)",x.fillRect(0,10,k,4),x.fillRect(0,U-14,k,14);let re=(j,oe,ge,de,Ce)=>{x.fillStyle="#16382b",x.fillRect(j-6,oe-6,ge+12,de+12),x.fillStyle=Ce,x.fillRect(j,oe,ge,de)};re(k*.47,U*.3,190,U*.7,"#24483a"),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=3;for(let j=1;j<6;j++)x.beginPath(),x.moveTo(k*.47,U*(.3+j*.7/6)),x.lineTo(k*.47+190,U*(.3+j*.7/6)),x.stroke();re(k*.78,U*.24,150,U*.76,"#2b5a48"),x.fillStyle="rgba(0,0,0,.4)",x.fillRect(k*.78+74,U*.24,3,U*.76),x.fillStyle="#f2efe2",x.font="bold 74px Arial",x.textAlign="center",x.textBaseline="middle",x.fillText(String(Math.round(h[1].r)),k*.045,U*.62),x.fillText(String(Math.round(h[2].r)),k*.945,U*.62);for(let j=0;j<260;j++)x.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,x.beginPath(),x.arc(r()*k,U*(.35+r()*.6),1.5+r()*2.5,0,7),x.fill()}):null,he=(x,k,U,re,j=8)=>{x.fillStyle=re,x.fillRect(0,0,k,U);for(let oe=0,ge=0;oe<U;oe+=j,ge++)for(let de=ge%2?-j*1.3:0;de<k;de+=j*2.6)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,x.fillRect(de+1,oe+1,j*2.6-2,j-2),x.fillStyle="rgba(30,20,15,.35)",x.fillRect(de,oe,j*2.6,1),x.fillRect(de,oe,1,j)},me=e.tex?zn(512,256,(x,k,U)=>{if(he(x,k,U,"#8a4b38",14),e.tex==="ivy")for(let re=0;re<5200;re++){let j=r()*k,oe=r()**1.25*U;x.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],x.globalAlpha=.85,x.beginPath(),x.ellipse(j,oe,3+r()*6,2+r()*4,r()*3,0,7),x.fill()}x.globalAlpha=1}):null;me&&(me.wrapS=hn);let ve=x=>me&&(e.tex==="ivy"||h[x].d>=17);o||h.slice(0,-1).forEach((x,k)=>{let U=h[k+1],[re,j]=wt(x.r,x.d),[oe,ge]=wt(U.r,U.d),[de,Ce]=wt(x.r+1.1,x.d),[Be,St]=wt(U.r+1.1,U.d),tt=Math.hypot(oe-re,ge-j),Fe=k===e.tall,Te=e.boston&&(k===1||k===2)?k:0;if(u(g([[at(re,j,0),at(oe,ge,0),at(oe,ge,U.h0),at(re,j,x.h1)]],()=>Te===2?[.12,0,.42,1]:[0,0,Fe||Te?1:tt/24,1]),new Ht({map:Fe?ee:Te?te:ve(k)?me:ae,roughness:ve(k)?.95:.72}),!0),u(g([[at(re,j,x.h1),at(oe,ge,U.h0),at(Be,St,U.h0),at(de,Ce,x.h1)]]),d(Fe?"#a33428":Te?"#5d9a80":a.line,{roughness:.6}),!1),Te){let De=($e,Tt)=>{let[Ae,dt]=wt($e.r+1.1,$e.d);return at(Ae,dt,Tt)};u(g([[De(x,x.h1),De(U,U.h0),De(U,U.h0+1),De(x,x.h1+1)]]),d("#3f8067",{side:ht}),!1)}});for(let[x,k]of[[h[0],-1],[h.at(-1),1]]){let[U,re]=wt(x.r,x.d),j=o?16:Math.max(24,x.h1+12);u(new Bt(.28,.28,j,10),d("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(at(U,re,j/2)),u(new yn(1.4,j-9),new Ht({color:"#ffcf33",transparent:!0,opacity:.45,side:ht}),!1).position.copy(at(U-k*.9,re,j/2+4))}let fe=[],be=[],B=[],Y=fe,ie=[],K=[],xe=0;function z(x,k,U=.86,re=Y){for(let j=0;j<x.length-1;j++){let oe=x[j],ge=x[j+1],de=(tt,Fe,Te)=>at(pn(tt[0],tt[2],Fe),pn(tt[1],tt[3],Fe),Te),Ce=(tt,Fe)=>pn(tt[4],tt[5],Fe/k);B.push([de(oe,0,oe[6]||0),de(ge,0,ge[6]||0),de(ge,0,ge[4]),de(oe,0,oe[4])]);for(let tt=0;tt<k;tt++){let Fe=tt/k,Te=(tt+1)/k,De=Ce(oe,tt),$e=Ce(ge,tt),Tt=Ce(oe,tt+1),Ae=Ce(ge,tt+1);re.push([de(oe,Fe,De),de(ge,Fe,$e),de(ge,Te,$e),de(oe,Te,De)],[de(oe,Te,De),de(ge,Te,$e),de(ge,Te,Ae+xe),de(oe,Te,Tt+xe)]);let dt=de(oe,Fe+.45/k,De),vt=de(ge,Fe+.45/k,$e),Zt=Math.floor(dt.distanceTo(vt)/.98);for(let _n=0;_n<Zt;_n++){let Qt=(_n+.5)/Zt;r()<U&&(_n+j*7)%21>1&&be.push(dt.clone().lerp(vt,Qt))}}for(let[tt,Fe]of[[oe,!j],[ge,j===x.length-2]])if(Fe){let Te=tt[4]>25?tt[4]-3:0;B.push([de(tt,0,Te),de(tt,1,Te),de(tt,1,tt[5]+1.5),de(tt,0,tt[4]+1.5)])}let Be=at(ge[2],ge[3],ge[5]),St=at(oe[2],oe[3],oe[5]);oe[7]!==0&&B.push([at(oe[2],oe[3],0),St,Be,at(ge[2],ge[3],0)])}}let I=[],R=(x,k)=>(k||[]).some(([U,re])=>x>U&&x<re);if(h.slice(0,-1).forEach((x,k)=>{let U=h[k+1],re=e.seats[k];if(!re)return;if(R((x.d+U.d)/2,e.berm)){let ge=Math.max(x.h1,U.h0)-.6,de=(Be,St,tt)=>{let[Fe,Te]=wt(Be.r+St,Be.d);return at(Fe,Te,tt)};I.push([de(x,1,ge),de(U,1,ge),de(U,42,ge+13),de(x,42,ge+13)],[de(x,42,ge+13),de(U,42,ge+13),de(U,70,-1),de(x,70,-1)]);let Ce=Math.round(de(x,20,0).distanceTo(de(U,20,0))*1.1);for(let Be=0;Be<Ce;Be++){let St=r(),tt=4+r()*34,Fe=de(x,tt,0).lerp(de(U,tt,0),St);Fe.y=ge-.5+tt/42*13,be.push(Fe)}return}let j=Math.max(1,Math.round((U.d-x.d)/9)),oe=[];for(let ge=0;ge<=j;ge++){let de=ge/j,[Ce,Be]=wt(x.r,x.d),[St,tt]=wt(U.r,U.d),Fe=pn(Ce,St,de),Te=pn(Be,tt,de),De=Math.hypot(Fe,Te);oe.push([Fe*(1+re[0]/De),Te*(1+re[0]/De),Fe*(1+re[1]/De),Te*(1+re[1]/De),re[2],re[3]])}z(oe,Math.max(3,Math.round((re[1]-re[0])/3)))}),xe=.65,!o){let x=!!e.boston,k=(Ae,dt)=>M.map(vt=>[vt.x+vt.nx*Ae(vt),vt.y+vt.ny*Ae(vt),vt.x+vt.nx*(Ae(vt)+dt),vt.y+vt.ny*(Ae(vt)+dt)]),U=M.filter(Ae=>!Ae.corner),re=(Ae,dt,vt)=>at(Ae.x+Ae.nx*dt,Ae.y+Ae.ny*dt,vt),j=(Ae,dt,vt,Zt,_n)=>Ae.slice(0,-1).map((Qt,bs)=>{let bi=Ae[bs+1];return[re(Qt,Qt.o+dt(Qt),vt),re(bi,bi.o+dt(bi),vt),re(bi,bi.o+Zt(bi),_n),re(Qt,Qt.o+Zt(Qt),_n)]}),oe=Ae=>36+10*Ae.u,ge=Ae=>()=>Ae,de=(Ae,dt)=>k(vt=>vt.o+44*Ae,44*(dt-Ae)).map(vt=>[...vt,pn(2.4,23,Ae),pn(2.4,23,dt),Ae?pn(2.4,23,Ae)-.4:0]);x?(z(de(0,11/15),11,.88,ie),z(de(11/15,1),4,.86,K)):z(de(0,1),15,.86),z(U.map(Ae=>{let dt=Ae.o+oe(Ae);return[Ae.x+Ae.nx*dt,Ae.y+Ae.ny*dt,Ae.x+Ae.nx*(dt+30),Ae.y+Ae.ny*(dt+30),31,48,26]}),9,.74,x?ie:Y);let Ce=d(x?"#1c4a36":a.roof,{side:ht,roughness:.7}),Be=zn(1024,64,(Ae,dt,vt)=>{Ae.fillStyle=x?"#16392b":"#1b2636",Ae.fillRect(0,0,dt,vt);for(let Zt=0;Zt<16;Zt++){let _n=Ae.createLinearGradient(0,0,0,vt),Qt=r()<.8;if(_n.addColorStop(0,Qt?"#e9b566":"#33475a"),_n.addColorStop(1,Qt?"#6d4a26":"#1b2836"),Ae.fillStyle=_n,Ae.globalAlpha=.6+r()*.4,Ae.fillRect(Zt*64+4,8,56,vt-16),Qt){Ae.fillStyle="#1a1410",Ae.globalAlpha=.7;for(let bs=0;bs<3;bs++)if(r()<.6){let bi=Zt*64+12+r()*40;Ae.beginPath(),Ae.arc(bi,34,4,0,7),Ae.fill(),Ae.fillRect(bi-6,38,12,22)}}}Ae.globalAlpha=1});Be.wrapS=hn;let St=new Ht({map:Be,side:ht,roughness:.3,emissive:"#fff",emissiveMap:Be,emissiveIntensity:.45}),tt=Ae=>oe(Ae)-.25;u(g(j(U,tt,25.6,tt,32.4)),Ce,!1),u(g(j(U,Ae=>oe(Ae)-.4,26.7,Ae=>oe(Ae)-.4,30),Ae=>[Ae/4,0,(Ae+1)/4,1]),St,!1),u(g(j(M,ge(44.1),22,ge(44.1),26)),Ce,!1);let Fe=Ae=>oe(Ae)+9,Te=Ae=>oe(Ae)+33;u(g(j(U,Fe,62,Te,59)),Ce,!1),u(g(j(U,Fe,62,Fe,64.4)),Ce,!1),u(g(j(U,Fe,64.4,Te,60.5)),Ce,!1),u(g(j(U,Ae=>oe(Ae)+30.4,47,Ae=>oe(Ae)+30.4,54)),Ce,!1);let De=[];U.forEach((Ae,dt)=>{if(!(dt%2))for(let[vt,Zt,_n]of[[oe(Ae)+24,44,60.4],[40,0,27]])De.push([re(Ae,Ae.o+vt,(Zt+_n)/2),.9,_n-Zt,.9])});{let Ae=new Fn(new kt(1,1,1),Ce,De.length),dt=new Ct;De.forEach(([vt,Zt,_n,Qt],bs)=>Ae.setMatrixAt(bs,dt.compose(vt,new Tn,new $(Zt,_n,Qt)))),n.add(Ae)}let $e=U.filter(Ae=>Ae.b>146&&Ae.b<214),Tt=Ae=>oe(Ae)+13;u(g(j($e,Tt,41.5,Tt,45)),Ce,!1),u(g(j($e,Tt,45,Ae=>Tt(Ae)-1.6,54),Ae=>[Ae/8,0,(Ae+1)/8,1]),St,!1),u(g(j($e,Ae=>Tt(Ae)-1.7,54,Ae=>Tt(Ae)-1.7,62.2)),Ce,!1);for(let Ae of[$e[0],$e.at(-1)])u(g([[re(Ae,Ae.o+Tt(Ae),41),re(Ae,Ae.o+Tt(Ae)+18,41),re(Ae,Ae.o+Tt(Ae)+18,62),re(Ae,Ae.o+Tt(Ae)-1.6,62)]]),Ce,!1);for(let Ae of[-1,1]){let dt=(Ae<0?h[0]:h.at(-1)).r,vt=[.2,.27,.34,.41].map(Zt=>E(Ae,Zt));u(g(j(vt,ge(-3),0,ge(-3),3.1)),d("#0a0f14",{side:ht}),!1),u(g([...j(vt,ge(-3.4),3.1,ge(2),3.9),...j(vt,ge(-3.4),2.5,ge(-3.4),3.15)]),d(x?"#1f5a40":a.wall,{side:ht,roughness:.6}),!0);for(let Zt of[vt[0],vt[3]])u(g([[re(Zt,Zt.o-3.2,0),re(Zt,Zt.o+1,0),re(Zt,Zt.o+1,3.6),re(Zt,Zt.o-3.2,3.1)]]),Ce,!1)}}I.length&&u(g(I),d("#33601f",{side:ht,bumpMap:L,bumpScale:.6}),!1);for(let[x,k]of[[ie,"#8e2430"],[K,"#23406b"]])x.length&&u(g(x),d(k,{side:ht,roughness:.8}),!0);fe.length&&u(g(fe),d(a.seat,{side:ht,roughness:.8}),!0),B.length&&u(g(B),d(e.boston?"#1f5a42":"#2b3a47",{side:ht}),!0);let N=new Nn(new $(0,1,0),1e5),v=o?P_({S:n,V:at,pol:wt,add:u,std:d,sheet:g,paper:zn,rnd:r,spec:e,fence:f,people:be}):null,C={value:0},G={value:0},se=x=>(x.onBeforeCompile=k=>{k.uniforms.hype=C,k.uniforms.clock=G,k.vertexShader=`uniform float hype;uniform float clock;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},x);for(let x=be.length-1;x>0;x--){let k=Math.floor(r()*(x+1));[be[x],be[k]]=[be[k],be[x]]}let V=be.length,Z=new $r([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(x=>new Ne(...x)),7),O=new nn(.24,7,5),H=new Ct,P=new lt,q=e.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],Q=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],le=se(d("#fff")),ce=se(d("#fff",{roughness:.7})),Se=x=>{let k=new Fn(Z,le,x.length),U=new Fn(O,ce,x.length);return x.forEach((re,j)=>{let oe=.88+r()*.26,ge=o?1.5:1,de=o?2.5:1,Ce=re.x+(r()-.5)*.3;H.makeScale(oe*ge,oe*de,oe*ge).setPosition(Ce,re.y+(o?1.5:.85)*oe,re.z),k.setMatrixAt(j,H),k.setColorAt(j,P.set(q[Math.floor(r()*q.length)]).multiplyScalar(.75+r()*.4)),H.makeScale(oe*ge,oe*ge,oe*ge).setPosition(Ce,re.y+(o?3.15:1.62)*oe,re.z),U.setMatrixAt(j,H),U.setColorAt(j,P.set(Q[Math.floor(r()*5)]))}),k.receiveShadow=U.receiveShadow=!0,k.frustumCulled=U.frustumCulled=!1,n.add(k,U),{n:x.length,m:[k,U]}},Ie=[Se(be.filter(x=>x.z<=60)),Se(be.filter(x=>x.z>60))],ze=zn(128,128,(x,k)=>{let U=x.createRadialGradient(64,64,0,64,64,64);U.addColorStop(0,"rgba(255,250,230,1)"),U.addColorStop(.18,"rgba(255,244,214,.5)"),U.addColorStop(.5,"rgba(255,236,200,.12)"),U.addColorStop(1,"rgba(255,230,190,0)"),x.fillStyle=U,x.fillRect(0,0,k,k)}),W=[],ct=[],it=d("#3b4756",{metalness:.5,roughness:.5});for(let[x,k,U]of o?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!e.boston){let ge=Math.atan2(x,k)/Pt;Math.abs(ge)<45&&([x,k]=wt(f(ge)+56,ge))}for(let ge of[-2.4,2.4]){let de=u(new Bt(.6,1,U,8),it,!1);de.position.copy(at(x+ge,k,U/2)),W.push([de,x,k])}let re=new ln;W.push([re,x,k]),re.position.copy(at(x,k,U)),re.lookAt(at(0,70,0));let j=new ft(new kt(17,9.6,1),it);re.add(j);for(let ge=0;ge<4;ge++)for(let de=0;de<7;de++){let Ce=new un;Ce.position.set(-7.2+de*2.4,-3.4+ge*2.27,.7),re.add(Ce),ct.push(Ce)}n.add(re),re.updateMatrixWorld(!0);let oe=new cs(new zi({map:ze,blending:$n,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));oe.scale.set(64,50,1),oe.position.copy(at(x*.985,k*.985,U)),n.add(oe),W.push([oe,x,k])}{let x=new Fn(new nn(.82,10,8),new Ot({color:new lt(6,5.6,4.8),fog:!1}),Math.max(1,ct.length));x.visible=ct.length>0,ct.forEach((k,U)=>x.setMatrixAt(U,k.matrixWorld)),n.add(x),W.bulbs=x}let zt=n.children.length;e.props&&R_({S:n,V:at,pol:wt,add:u,std:d,sheet:g,paper:zn,rnd:r,W:h,spec:e,fence:f,within:R,bricks:he,steel:it,glow:ze,clock:G,mix:pn}),n.children.slice(zt).forEach(x=>x.traverse(k=>{if(!k.material||k===p)return;let U=k.isInstancedMesh?(k.computeBoundingBox(),k.boundingBox):k.geometry?.boundingBox||(k.geometry?.computeBoundingBox?.(),k.geometry?.boundingBox);U&&U.max.y+k.position.y>24&&[].concat(k.material).forEach(re=>{re.clippingPlanes=[N]})})),t.localClippingEnabled=!0;let Ge=o?[]:C_({S:n,V:at,pol:wt,add:u,std:d,paper:zn,W:h,spec:e,fence:f,veil:N}),Ut=document.createElement("canvas");Ut.width=768,Ut.height=l?548:320;let st=new er(Ut);st.colorSpace=vn;function pt(x,k){let U=Ut.getContext("2d");if(l)return S(U);if(o)return F(U,k);U.fillStyle="#050b18",U.fillRect(0,0,768,320),U.textAlign="center",U.fillStyle="#f5a623",U.font="400 92px 'Bebas Neue',Impact,sans-serif",U.fillText(x,384,112,700),U.fillStyle="#fff",U.font="400 170px 'Bebas Neue',Impact,sans-serif",U.fillText(k,384,280,700),U.fillStyle="rgba(0,0,0,.28)";for(let re=0;re<320;re+=4)U.fillRect(0,re,768,1.4);st.needsUpdate=!0}function F(x,k){x.fillStyle="#f4f5f2",x.fillRect(0,0,768,320),x.fillStyle="#1c3fa0",x.fillRect(12,84,744,224),x.textAlign="center",x.fillStyle="#1c3fa0",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText(e.name||"HOME FIELD",384,70,720),x.fillStyle="#0a1330",x.fillRect(150,100,468,130),x.fillStyle="#ffb52e",x.font="400 132px 'Bebas Neue',Impact,sans-serif",x.fillText(k,384,214,440),x.fillStyle="#fff",x.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[U,re,j]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])x.fillText(U,re,j);x.fillStyle="#0a1330",x.fillRect(48,142,68,84),x.fillRect(652,142,68,84),x.fillStyle="#ff5a3a",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText("0",82,212),x.fillText("0",686,212),st.needsUpdate=!0}function S(x){let U=(j,oe,ge,de)=>{x.fillStyle="#23282c",x.fillRect(j,oe,ge,de),x.fillStyle="#1a0d10",x.fillRect(j+6,oe+6,ge-12,de-12)},re=(j,oe,ge,de)=>{x.fillStyle="#f3f5f6",x.font=`bold ${de}px Georgia,'Times New Roman',serif`,x.fillText(j,oe,ge)};x.fillStyle="#f3f5f6",x.fillRect(0,0,768,548),x.fillStyle="#2c5bb0",x.fillRect(9,9,750,530),x.fillStyle="#f3f5f6",x.fillRect(9,262,750,9),x.fillRect(9,376,750,9),x.fillRect(272,270,7,108),x.fillRect(508,270,7,108),x.textAlign="center",x.textBaseline="alphabetic",re("HOME",134,62,58),re("INN",384,62,58),re("GUEST",634,62,58),U(24,74,220,168),U(328,74,112,168),U(524,74,220,168),re("BALL",141,318,46),re("STRIKE",393,318,46),re("OUT",634,318,46),U(42,326,198,44),U(326,326,134,44),U(566,326,136,44),U(26,428,66,60),re("HIT",154,476,46),re("ERROR",582,476,46),U(676,428,66,60),st.needsUpdate=!0}let pe,Pe=[0,1];if(l){let x=new ln,k=(de,Ce)=>[(de+Ce)*Math.SQRT1_2,(de-Ce)*Math.SQRT1_2],[U,re]=k(128,25),j=-133*Pt,oe=pe=new ft(new yn(12.4,8.85),new Ot({map:st,fog:!1})),ge=new ft(new kt(12.7,9.1,.7),d("#26479a"));x.position.copy(at(U,re,11.4)),x.rotation.y=j,oe.position.z=.4,ge.castShadow=!0,x.add(ge,oe);for(let de of[-3.4,3.4]){let Ce=new ft(new kt(1.1,11.4,.8),d("#b9ab93"));Ce.position.set(de,-5.7,-.5),Ce.castShadow=!0,x.add(Ce)}n.add(x),x.updateMatrixWorld(!0)}else if(o){let x=new ln,[k,U]=[-101,73],re=.3;x.position.copy(at(k,U,12)),x.lookAt(at(8,6,9));let j=new ft(new kt(52*re,22.3*re,.8),d("#dfe2e0")),oe=pe=new ft(new yn(51,21.3),new Ot({map:st,fog:!1}));oe.scale.setScalar(re),oe.position.z=.45,j.castShadow=!0,x.add(j,oe),n.add(x),x.updateMatrixWorld(!0),u(new kt(1.1,10,1.1),d("#4a3a2c"),!0).position.copy(at(k-.4,U+.4,4.6))}else{let[x,k]=wt(e.board?.[1]||262,e.board?.[0]??4),U=new ln,re=e.board?.[2]||47;U.position.copy(at(x,k,re)),U.lookAt(at(0,0,32));let j=new ft(new kt(54,24,2),d("#1a2433",{metalness:.3})),oe=pe=new ft(new yn(51,21.3),new Ot({map:st,toneMapped:!1,fog:!1}));oe.position.z=1.1,U.add(j,oe),n.add(U),U.updateMatrixWorld(!0);for(let ge of[-18,18])u(new Bt(.8,.8,re-11,8),it,!1).position.copy(at(x+ge,k+1,(re-11)/2-.5))}pt("CAGE NIGHT","PLAY BALL");let Re=[];function We(x){let k=JSON.stringify(x)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(k!==Re.key){Re.forEach(U=>{n.remove(U.g),U.g.traverse(re=>{re.geometry?.dispose();for(let j of[].concat(re.material||[]))j.map?.dispose(),j.dispose()})}),Re=[],Re.key=k;for(let U of x){let re=U.id==="ramp",j=256,oe=Math.round(j*U.w/(re?16:U.tall)),ge=zn(Math.min(1024,oe),j,(Fe,Te,De)=>{Fe.fillStyle=re?"#b45309":"#1740a8",Fe.fillRect(0,0,Te,De);let $e=Fe.createLinearGradient(0,0,0,De);if($e.addColorStop(0,"rgba(255,255,255,.16)"),$e.addColorStop(1,"rgba(0,0,0,.25)"),Fe.fillStyle=$e,Fe.fillRect(0,0,Te,De),Fe.strokeStyle="#fff",Fe.lineWidth=14,Fe.strokeRect(7,7,Te-14,De-14),re){Fe.fillStyle="rgba(255,255,255,.9)";for(let Ae of[.62,.74,.86])Fe.beginPath(),Fe.moveTo(Te*.3,De*(Ae+.06)),Fe.lineTo(Te*.5,De*(Ae-.03)),Fe.lineTo(Te*.7,De*(Ae+.06)),Fe.lineTo(Te*.7,De*(Ae+.02)),Fe.lineTo(Te*.5,De*(Ae-.07)),Fe.lineTo(Te*.3,De*(Ae+.02)),Fe.fill()}let Tt=Math.min(De*(re?.5:.84),Te*.52);Fe.fillStyle="#fff",Fe.font=`400 ${Tt}px 'Bebas Neue',Impact,sans-serif`,Fe.textAlign="center",Fe.textBaseline="middle",Fe.fillText(U.pts,Te/2,De*(re?.3:.5)+Tt*.06,Te-40)}),de=new ln;de.position.copy(at(U.x,U.y,0)),de.rotation.y=-U.deg*Pt;let Ce=new Ht({map:ge,roughness:.6,emissive:"#fff",emissiveMap:ge,emissiveIntensity:.32}),Be=d("#1a2433"),St=new ln;de.add(St);let tt=(Fe,Te,De,$e,Tt,Ae=St)=>{let dt=new ft(Fe,Te);return dt.position.set(De,$e,Tt),dt.castShadow=dt.receiveShadow=!0,Ae.add(dt),dt};if(re){let Fe=Math.atan2(U.tall,16),Te=tt(new kt(U.w,.4,16/Math.cos(Fe)),[Be,Be,Ce,Be,Be,Be],0,U.tall/2,0);Te.rotation.x=Fe;let De=new Wi([new Ne(-8,0),new Ne(8,0),new Ne(8,U.tall)]),$e=new ft(new Jr(De,{depth:U.w-.4,bevelEnabled:!1}),Be);$e.rotation.y=Math.PI/2,$e.position.set(-U.w/2+.2,-.15,0),$e.castShadow=!0,St.add($e)}else{St.position.y=U.up,tt(new kt(U.w,U.tall,.5),[Be,Be,Be,Be,Ce,Be],0,U.tall/2,0);for(let Fe of[-.36,.36])U.up&&tt(new Bt(.28,.28,U.up,8),it,Fe*U.w,U.up/2,-.1,de)}n.add(de),Re.push({id:U.id,g:de,tip:St,lit:Ce,ramp:re,at:-1})}t.shadowMap.needsUpdate=!0}}let Oe=[],Me=(x,k,U,re,j)=>{let oe=x.index?x.toNonIndexed():x;oe.translate(U,re,j),oe.deleteAttribute("uv");let ge=new lt(k),de=oe.attributes.position.count,Ce=new Float32Array(de*3);for(let Be=0;Be<de;Be++)Ce.set([ge.r,ge.g,ge.b],Be*3);return oe.setAttribute("color",new xn(Ce,3)),oe},Ee=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],Xe=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],nt={},J=()=>nt.m||=new Ht({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),we=()=>nt.d||=new Ot({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),Ue=new us(1,16).rotateX(-Math.PI/2);function ke({shirt:x,hat:k,skin:U,hair:re,long:j,glove:oe,helmet:ge,pants:de="#dfe4ec"}){let Ce=(Ae,dt)=>Me(new Vi(.17,1.3,3,6).rotateZ(Ae>0?.55:-.55).rotateX(-.5),dt?U:x,Ae,3.35,.3),Be=[Me(new Bt(.62,.52,1.9,10),x,0,3.35,0),Me(new nn(.42,10,8),U,0,4.72,0),Me(new Bt(.54,.54,.16,10),k,0,2.42,0),Ce(.82),Ce(-.82),Me(new nn(.2,7,5),U,1.2,2.72,.66)];ge?Be.push(Me(new nn(.52,12,8,0,7,0,1.75),k,0,4.78,0),Me(new Bt(.44,.44,.08,10),k,0,4.86,.34)):Be.push(Me(new nn(.45,10,6,0,7,0,1.5),k,0,4.8,0),Me(new Bt(.42,.42,.07,10),k,0,4.86,.3)),re&&Be.push(Me(new nn(.4,8,6),re,0,4.6,-.12)),j&&Be.push(Me(new Vi(.17,.7,3,6),re,0,4.05,-.45)),oe?Be.push(Me(new nn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):Be.push(Me(new nn(.2,7,5),U,-1.2,2.72,.66));let St=Rl([Me(new Vi(.24,1.6,3,7),de,0,-1.05,0),Me(new Vi(.2,.5,3,6),k,0,-1.6,.02),Me(new kt(.4,.26,.8),"#14181f",0,-2.2,.14)]),tt=Rl(Be),Fe=new ln,Te=new ln,De=new ft(tt,J()),$e=[-.3,.3].map(Ae=>{let dt=new ft(St,J());return dt.position.set(Ae,2.35,0),dt}),Tt=new ft(Ue,we());return Tt.position.y=.1,Tt.scale.setScalar(1.1),Te.add(De,...$e),Fe.add(Te,Tt),n.add(Fe),{g:Fe,up:Te,l:$e,own:[tt,St]}}let qe=x=>{n.remove(x.g),x.own.forEach(k=>k.dispose())},Ye=1.45;function mt(x,k){let U=x.map(oe=>[oe.tall,oe.look].join()).join("/")+k;if(Oe.key===U&&Oe.length===x.length){Oe.forEach((oe,ge)=>{oe.home=x[ge]});return}Oe.forEach(qe),Oe=[],Oe.key=U;let[re,j]=k||["#e9edf4","#17305e"];for(let oe of x){let ge=oe.look>=0,de=ke({shirt:re,hat:j,skin:ge?Ee[oe.look%9]:"#c98f68",hair:ge?Xe[oe.look%9]:null,long:ge&&[3,6,8].includes(oe.look),glove:!0,pants:k?"#eceff4":"#dfe4ec"}),Ce=Ye*(oe.tall||58)/58,Be=oe.wide||1;de.g.scale.set(Ce*Be,Ce,Ce*Be),oe.name==="the catcher"&&de.g.scale.set(1.2*Be,.8*Ce/Ye,1.2*Be),de.home=oe,Oe.push(de)}}let Le=(x,k,U,re,j,oe,ge,de)=>{x.g.position.copy(at(k,U,0));let Ce=Math.atan2(Math.sin(j-x.g.rotation.y),Math.cos(j-x.g.rotation.y));x.g.rotation.y+=Ce*.25;let Be=Math.sin(oe*15+ge);x.l[0].rotation.x=re?Be*.85:-.22,x.l[1].rotation.x=re?-Be*.85:.1,x.up.position.y=re?Math.abs(Be)*.16:0,x.up.rotation.x=re?de:.1};function At(x,k){Oe.forEach((U,re)=>{let j=Ft?.men?.[re];j?.b&&x>j.b.t0&&(j={x0:j.x1,y0:j.y1,...j.b});let oe=j?tn((x-j.t0)/Math.max(.01,j.t1-j.t0),0,1):0,ge=j?pn(j.x0,j.x1,oe):U.home.x,de=j?pn(j.y0,j.y1,oe):U.home.y,Ce=!!j&&oe>0&&oe<1&&Math.hypot(j.x1-j.x0,j.y1-j.y0)>2,Be=gt.visible?gt.position:null;Le(U,ge,de,Ce,Ce?Math.atan2(j.x1-j.x0,-(j.y1-j.y0)):Be?Math.atan2(Be.x-ge,Be.z+de):Math.atan2(-ge,de),k,re,.2)})}let je=[];function Ze(x,k=fr){x.forEach((U,re)=>{let j=U.kit.join();if(je[re]?.kit!==j){je[re]&&qe(je[re]);let oe=ke({shirt:U.kit[0],hat:U.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});oe.kit=j,oe.g.scale.setScalar(Ye),oe.g.position.copy(at(U.x,U.y)),oe.g.rotation.y=Math.atan2(U.dx||0,-(U.dy||1)),je[re]=oe}je[re].g.visible=!0,Le(je[re],U.x,U.y,U.go,U.go?Math.atan2(U.dx,-U.dy):Math.atan2(-U.x,U.y),k,re*2,.28)});for(let U=x.length;U<je.length;U++)je[U]&&(je[U].g.visible=!1)}let gt=new ft(new nn(1,20,14),new Ht({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),$t=new cs(new zi({map:ze,blending:$n,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),mn=new ft(new us(1,20).rotateX(-Math.PI/2),new Ot({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),yi=new ft(new Kr(1.6,2.2,36).rotateX(-Math.PI/2),new Ot({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:ht}));n.add(gt,$t,mn,yi),gt.visible=$t.visible=mn.visible=yi.visible=!1;let ji=!1,Ft=null,ti=[],es=null,Hn=null,Wn=null,Mn=!1,vi=3200,ni=new Float32Array(vi*3),Ni=new Float32Array(vi*3),ts=new Float32Array(vi*3),ii=new Float32Array(vi).fill(-9),ns=new Yt;ns.setAttribute("position",new xn(ni,3)),ns.setAttribute("color",new xn(Ni,3));let Xn=new hs(ns,new ki({size:9.5,map:ze,vertexColors:!0,transparent:!0,blending:$n,depthWrite:!1,toneMapped:!1,fog:!1}));Xn.frustumCulled=!1,Xn.visible=!1,n.add(Xn);let Mi=0,ur=0,fr=0,Cl=0;function ga(x){let U=Math.atan2(ue.x,-ue.z)/Pt,[re,j]=wt(250+Math.random()*40,U+(Math.random()-.5)*30),oe=62+Math.random()*44,ge=P.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),de=at(re,j,oe);for(let Ce=0;Ce<190;Ce++){let Be=Cl++%vi,St=Math.random()*6.283,tt=Math.random()*2-1,Fe=(26+(Ce%3===0?9:0))*(.8+Math.random()*.3),Te=Math.sqrt(1-tt*tt);ni.set([de.x,de.y,de.z],Be*3),ts.set([Math.cos(St)*Te*Fe,tt*Fe,Math.sin(St)*Te*Fe],Be*3),Ni.set([ge.r*1.5+.08,ge.g*1.5+.08,ge.b*1.5+.08],Be*3),ii[Be]=x}}let w=at(0,-62,31),ne=at(0,105,15),ye=w.clone(),ue=ne.clone(),_e=new $,He=new $,Qe=0,Ve=0,Je=0,ot=40,ut=1,Et=null,rt=0,Rt=1,Wt=0,Vt=0,Xt=new $;function cn(x){let k=1-Math.exp(-x*2.6);ut+=((Ft&&et?Mn?1.04:Mt?1.2:1.24:!Ft&&o&&!Mn?Oe.length?1.2:1.3:!Ft&&Oe.length&&!Mn?1.16:1)-ut)*k,Et+=(rt-Et)*k,s.fov=Math.min(104,ot*ut),s.setViewOffset(Qe,Ve,0,Et*Ve,Qe,Ve),s.updateProjectionMatrix(),Xn.material.size=3.9/Math.tan(s.fov*Pt/2)}let et=!1,Mt=null;function Gt(x){ti.forEach(k=>{n.remove(k),k.geometry.dispose()}),ti=[];for(let[k,U,re]of[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]]){let j=k*x,oe=new ft(new ms(Hn,160,j,7),new Ot({color:re,transparent:U<1,opacity:U,depthWrite:U===1,blending:U<1?$n:Ji,toneMapped:!1,fog:!1}));oe.geometry.setDrawRange(0,0),ti.push(oe),n.add(oe)}}let si=4.4,gn=2.6,is=x=>!!x&&x.call==="over"&&x.pts.length>20,ri=Math.max(0,...e.seats.map(x=>x?(x[3]-29.6)*1.9:0));function Si(){let x=Ft.pts.filter((Fe,Te)=>Te%8===0||Te===Ft.pts.length-1).map(Fe=>at(...Fe)),k=x.at(-1),U=k.x<=0?1:-1,[re,j]=wt((U<0?h[0]:h.at(-1)).r,45*U),oe=at(re,j),ge=at(k.x/2,-k.z/2),de=oe.clone().sub(ge).setY(0).normalize().multiplyScalar(.45).addScaledVector(oe.clone().normalize(),.55).normalize(),Ce=new $,Be=ot*(Mn?1.04:1.2)*Pt/2,St=Math.atan(Math.tan(Be)*Qe/Ve),tt=null;for(let Fe=26;Fe<=170;Fe+=8){Ce.copy(oe).addScaledVector(de,Fe),Ce.y=33+Fe*.235+ri;let Te=[...x,...Mn?[]:[at(0,-40)]].map(Qt=>Math.atan2((Qt.x-Ce.x)*de.z-(Qt.z-Ce.z)*de.x,-(Qt.x-Ce.x)*de.x-(Qt.z-Ce.z)*de.z)),De=x.map(Qt=>Math.atan2(Qt.y-Ce.y,Math.hypot(Qt.x-Ce.x,Qt.z-Ce.z))),$e=Math.min(...Te),Tt=Math.max(...Te),Ae=Math.min(...De),dt=Math.max(...De),vt=($e+Tt)/2,Zt=(Ae+dt)/2,_n=new $(-de.x*Math.cos(vt)+de.z*Math.sin(vt),0,-de.z*Math.cos(vt)-de.x*Math.sin(vt));if(tt={E:Ce.clone(),A:Ce.clone().addScaledVector(_n,150).setY(Ce.y+Math.tan(Zt)*150),mid:ge},(Tt-$e)/2<St*.88&&(dt-Ae)/2<Be*.74)break}return tt}let Dt=o?0:null;function an(){if(Dt===Mt)return;Dt=Mt,v&&v(Mt);for(let U of Ge)U.visible=!(Mt&&Mt.E.x<0);if(Mt){let U=Mt.A.clone().sub(Mt.E).setY(0).normalize();N.setFromNormalAndCoplanarPoint(U,Mt.E.clone().addScaledVector(U,125))}else N.set(new $(0,1,0),1e5);let x=W.map(([U,re,j])=>{let oe=!!Mt&&Math.hypot(re-Mt.E.x,-j-Mt.E.z)<105;return U.visible=!oe,oe}),k=new Ct().makeScale(0,0,0);ct.forEach((U,re)=>W.bulbs.setMatrixAt(re,x[W.findIndex(j=>j[0]===U.parent)]?k:U.matrixWorld)),W.bulbs.instanceMatrix.needsUpdate=!0}let rn={targets:We,men:mt,runners:Ze,crowd(x){for(let k of Ie)for(let U of k.m)U.count=Math.round(k.n*x)},renderer:t,scene:n,camera:s,count:()=>({people:V,tris:t.info.render.triangles,calls:t.info.render.calls}),ballAt(){let x=gt.position.clone().project(s);return[(x.x+1)/2,(1-x.y)/2]},size(x,k,U=1,re){(x!==Qe||k!==Ve||U!==Je)&&(t.setPixelRatio(U),t.setSize(x,k,!1),t.shadowMap.needsUpdate=!0),Qe=x,Ve=k,Je=U,s.aspect=x/k;let j=re||{y:0,h:k};Pe=[j.left??0,j.right??1],s.fov=ot=tn(2*Math.atan(Math.tan(23.5*Pt)*(k/x)*(x/k<1?1.35:1.16))/Pt,24,100),Mn=x/k<1,Rt=j.h/k,rt=(k/2-(j.y+j.h/2))*.92/k,Et===null&&(Et=rt),cn(0)},play(x,k){if(Ft=x,ti.forEach(ge=>{n.remove(ge),ge.geometry.dispose()}),ti=[],C.value=0,Mi=0,ur=0,Wt=Vt=0,Mt=null,A.value=1,yi.visible=!1,Xn.visible=!1,ii.fill(-9),ni.fill(-999),ye.copy(w),ue.copy(ne),gt.visible=$t.visible=mn.visible=!!x,ji=!1,Re.forEach(ge=>{ge.at=-1,ge.tip.rotation.x=0,ge.lit.emissiveIntensity=.32,ge.lit.emissive.set("#fff")}),pt("CAGE NIGHT",k||"PLAY BALL"),!x||x.pts.length<3){Ft=null;return}let U=Math.max(1,Math.floor(x.pts.length/220)),re=x.pts.filter((ge,de)=>de%U===0||de===x.pts.length-1).map(ge=>at(ge[0],ge[1],Math.max(.35,ge[2]))),j=ge=>{let de=new Hi(ge);return de.getPointAt=(Ce,Be)=>de.getPoint(Ce,Be),de.getTangentAt=(Ce,Be)=>de.getTangent(Ce,Be),de};es=j(re);let oe=[re[0]];Wn=[0];for(let ge=1;ge<re.length;ge++)re[ge].distanceTo(oe.at(-1))>.02&&oe.push(re[ge]),Wn.push(oe.length-1);Hn=oe.length===re.length||oe.length<4?es:j(oe),Hn===es&&(Wn=null),Gt(1)},again:x=>is(x)&&!rn.calm?x.secs+si:1/0,length:x=>x.secs+(is(x)&&!rn.calm?si+x.secs+gn:0),frame(x,k,U=k){let re=tn(U-fr,0,.1);if(fr=U,G.value=U%1e3,Ft&&k>=rn.again(Ft)&&(k-=rn.again(Ft),x=Math.min(1,k/Ft.secs),Mt||(Mt=Si(),Gt(2.6),Xn.visible=!1,ii.fill(-9),Mi=99,A.value=.8,Wt=Vt=0,Mn||(ut=1.2))),Ft){let j=tn(x,.004,1),oe=es.getPoint(j),ge=oe.distanceTo(s.position);ti.forEach(Fe=>Fe.geometry.setDrawRange(0,Math.ceil((Wn?Wn[Math.round(j*(Wn.length-1))]/Wn.at(-1):j)*160)*42)),gt.position.copy(oe),gt.scale.setScalar(tn(ge*.0062,.5,Mt?2.3:1.6)),$t.position.copy(oe),$t.scale.setScalar(tn(ge*.06,4,15));let de=Ft.cut<1/0&&j*Ft.pts.length>Ft.cut;mn.visible=!de&&oe.y>.5,mn.position.set(oe.x,.12,oe.z),mn.scale.setScalar(1+oe.y*.012);for(let Fe of Mt?[]:Ft.marks||[])if(j*Ft.pts.length>Fe.i){let Te=Re.find($e=>$e.id===Fe.id);if(!Te)continue;Te.at<0&&(Te.at=k,C.value=Math.max(C.value,.7));let De=k-Te.at;Te.lit.emissive.set("#ffc24a"),Te.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(De*14))*Math.exp(-De*1.2),Te.ramp||(Te.tip.rotation.x=-.85*(1-Math.exp(-De*5)*Math.cos(De*9)))}let Ce=Ss(Math.min(1,j*1.25)),Be=Ft.call==="over"?1:.8;if(_e.copy(w).lerp(at(oe.x*.3,-oe.z*.24-40,20+oe.y*.07),Ce*Be),He.copy(ne).lerp(oe,(Mn?.3:.42)*Ce),He.x=oe.x*(Mn?.28:.72)*Ce,Ft.call==="over"&&x>=1){let Fe=Ss(tn((k-Ft.secs)/1.6,0,1));_e.lerp(at(oe.x*.16,-57,24),Fe),He.lerp(at(oe.x*(Mn?.55:.62),130,Mn?24:36),Fe)}if(x>=1){let Fe=Ft.call==="over"?0:Ss(tn((k-Ft.secs)/3,0,1));_e.lerp(at(oe.x*.12,-52,26),Fe*.7),He.lerp(ne,Fe*.55),yi.visible=Ft.call!=="over"||oe.y<1,yi.position.set(oe.x,Math.max(.2,oe.y-.3),oe.z),yi.scale.setScalar(1+.25*Math.sin(k*5))}if(Ft.ump&&!Mt){let Fe=Ss(tn((k-Ft.ump.at+1.5)/1.1,0,1))*(1-Ss(tn((k-Ft.ump.at-1.9)/1.2,0,1))),[Te,De]=wt(b,45);_e.lerp(at(Te*(Mn?.7:.52),De*.2-26,15),Fe),He.lerp(at(Te,De,4),Fe)}Mt?(ye.copy(Mt.E).lerp(Mt.mid,.05*Ss(tn(k/(Ft.secs+2),0,1))),ye.y=Mt.E.y,ue.copy(Mt.A)):(ye.lerp(_e,1-Math.exp(-re*3.2)),ue.lerp(He,1-Math.exp(-re*4)));let St=Ft.call==="over",tt=x>=1;et=!!Mt||!tt&&!rn.calm&&k>0,St&&tt&&!rn.calm&&!Mt&&(A.value=Math.max(.28,A.value-re*.9)),C.value=St&&de&&!rn.calm?Math.min(1,C.value+re*1.6):Math.max(0,C.value-re*.2),St&&de&&!ji&&(ji=!0,pt("WAY BACK","GONE!")),St&&tt&&!rn.calm&&!Mt&&(Xn.visible=!0,(k>ur||!Mi)&&(Mi<18&&ga(k),Mi++,ur=k+(Mi<5?.1:.22)+Math.random()*.18))}else Oe.length?(et=!1,ye.set(Math.sin(U*.12)*7,(l?47:o?54:37)+Math.sin(U*.09)*2,l?106:o?124:76),ue.copy(at(0,o?66:70,5))):(et=!1,ye.set(Math.sin(U*.12)*16,31+Math.sin(U*.09)*3,62),ue.copy(ne));if(Xn.visible){for(let j=0;j<vi;j++){let oe=k-ii[j];if(oe>2.2||oe<-.05){ni[j*3+1]=-999;continue}let ge=Math.exp(-re*1.5);for(let Ce=0;Ce<3;Ce++)ts[j*3+Ce]*=ge,ni[j*3+Ce]+=ts[j*3+Ce]*re;ts[j*3+1]-=9*re;let de=Math.exp(-re*(oe>1.2?2.6:.35));Ni[j*3]*=de,Ni[j*3+1]*=de,Ni[j*3+2]*=de}ns.attributes.position.needsUpdate=ns.attributes.color.needsUpdate=!0}Oe.length&&At(Ft?Math.min(k,Ft.secs):0,U),cn(re);for(let j of Ie[1].m)j.visible=!!Mt;an();{let j=De=>Math.hypot(De.x-ye.x,De.z-ye.z),oe=De=>Math.atan2(De.y-ye.y,j(De)),ge=De=>Math.atan2(De.x-ye.x,ye.z-De.z),de=s.fov*Pt/2,Ce=Math.atan(Math.tan(de)*Qe/Ve),Be=0,St=0;if(Ft){let De=gt.position,$e=oe(De)-oe(ue),Tt=ge(De)-ge(ue),Ae=de*Rt*(Mt?.86:.7),dt=Ce*(Mt?.9:Mn?.6:.72);Be=tn(0,$e-Ae,$e+Ae),St=Tt>dt?Tt-dt:Tt<-dt?Tt+dt:0}let tt=(De,$e)=>De+($e-De)*(1-Math.exp(-re*(Math.abs($e)>Math.abs(De)?14:et?.5:2)));if(Wt=tt(Wt,Be),Ft){let De=oe(gt.position)-oe(ue),$e=de*Rt*.74;Wt=tn(Wt,De-$e,De+$e)}Vt=tt(Vt,St);let Fe=oe(ue)+Wt,Te=ge(ue)+Vt;Xt.set(ye.x+Math.sin(Te)*Math.cos(Fe)*100,ye.y+Math.sin(Fe)*100,ye.z-Math.cos(Te)*Math.cos(Fe)*100)}s.position.copy(ye),s.lookAt(Xt),s.updateMatrixWorld();{let j=de=>(_e.set(de,0,0).applyMatrix4(pe.matrixWorld).project(s).x+1)/2,oe=j(-26)>Pe[0]&&j(26)<Pe[1]||o,ge=pe.material.color;ge.setScalar(tn(ge.r+(oe?1:-1)*Math.max(re,.016)*5,0,1))}t.render(n,s)},stop(){ti.forEach(x=>x.geometry.dispose()),n.traverse(x=>{x.geometry?.dispose();for(let k of[].concat(x.material||[])){for(let U in k)k[U]?.isTexture&&k[U].dispose();k.dispose()}}),t.dispose()}};return rn}return Mf(N_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
