var Park3D=(()=>{var Ul=Object.defineProperty;var Sf=Object.getOwnPropertyDescriptor;var bf=Object.getOwnPropertyNames;var Tf=Object.prototype.hasOwnProperty;var wf=(i,e)=>{for(var t in e)Ul(i,t,{get:e[t],enumerable:!0})},Af=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of bf(e))!Tf.call(i,s)&&s!==t&&Ul(i,s,{get:()=>e[s],enumerable:!(n=Sf(e,s))||n.enumerable});return i};var Ef=i=>Af(Ul({},"__esModule",{value:!0}),i);var G_={};wf(G_,{stadium:()=>z_});var Yh=0,Mc=1,Zh=2;var ho=1,Jh=2,pr=3,as=0,Rn=1,Lt=2,ws=0,ls=1,_i=2,Sc=3,bc=4,$h=5;var As=100,Kh=101,Qh=102,jh=103,eu=104,tu=200,nu=201,iu=202,su=203,Tc=204,wc=205,ru=206,ou=207,au=208,lu=209,cu=210,hu=211,uu=212,fu=213,du=214,ra=0,oa=1,aa=2,Ks=3,la=4,ca=5,ha=6,ua=7,Ac=0,pu=1,mu=2,Li=0,Ec=1,Rc=2,Cc=3,uo=4,Ic=5,Pc=6,Lc=7;var Dc=300,Zi=301,cs=302,fo=303,po=304,Gn=1e3,Ai=1001,fa=1002,An=1003,za=1004;var Nc=1005;var Jn=1006,gu=1007;var Es=1008;var jn=1009,Uc=1010,Fc=1011,mr=1012,Ga=1013,xi=1014,Kn=1015,yi=1016,ka=1017,Va=1018,Rs=1020,Oc=35902,Bc=35899,zc=1021,Gc=1022,vi=1023,Ci=1026,Di=1027,Ha=1028,Wa=1029,hs=1030,Xa=1031;var qa=1033,mo=33776,go=33777,_o=33778,xo=33779,Ya=35840,Za=35841,Ja=35842,$a=35843,Ka=36196,Qa=37492,ja=37496,el=37488,tl=37489,yo=37490,nl=37491,il=37808,sl=37809,rl=37810,ol=37811,al=37812,ll=37813,cl=37814,hl=37815,ul=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,_l=36492,xl=36494,yl=36495,vl=36283,Ml=36284,vo=36285,Sl=36286;var Lr=2300,da=2301,ia=2302,hc=2303,uc=2400,fc=2401,dc=2402;var _u=3200;var bl=0,xu=1,Mi="",Vn="srgb",Dr="srgb-linear",Nr="linear",un="srgb";var sa=7680;var yu=519,vu=512,Mu=513,Su=514,kc=515,bu=516,Tu=517,Vc=518,Hc=519,Wc=35044;var Xc="300 es",ci=2e3,Qs=2001;function Rf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Cf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cf.Float16Array=Float16Array);function If(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wu(){let i=Ur("canvas");return i.style.display="block",i}var lh={},js=null;function Fr(...i){let e="THREE."+i.shift();js?js("log",e,...i):console.log(e,...i)}function Au(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=Au(i);let e="THREE."+i.shift();if(js)js("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ot(...i){i=Au(i);let e="THREE."+i.shift();if(js)js("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ei(...i){let e=i.join(" ");e in lh||(lh[e]=!0,Gt(...i))}function Eu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ru={[ra]:ra,[aa]:ha,[la]:la,[Ks]:ca,[oa]:oa,[ha]:aa,[ua]:ua,[ca]:Ks},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fl=Math.PI/180,pa=180/Math.PI;function us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function Qt(i,e,t){return Math.max(e,Math.min(t,i))}function Pf(i,e){return(i%e+e)%e}function Ol(i,e,t){return(1-t)*i+t*e}function Tl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Iu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var $e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],S=r[o+3];if(u!==S||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*S;m<0&&(f=-f,d=-d,g=-g,S=-S,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);p=Math.sin(p*v)/E,a=Math.sin(a*v)/E,l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+S*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+S*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this.z=Qt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this.z=Qt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new Y,ch=new Hn,Ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],S=s[0],m=s[3],p=s[6],v=s[1],E=s[4],M=s[7],I=s[2],w=s[5],_=s[8];return r[0]=o*S+a*v+l*I,r[3]=o*m+a*E+l*w,r[6]=o*p+a*M+l*_,r[1]=c*S+h*v+u*I,r[4]=c*m+h*E+u*w,r[7]=c*p+h*M+u*_,r[2]=f*S+d*v+g*I,r[5]=f*m+d*E+g*w,r[8]=f*p+d*M+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=u*S,e[1]=(s*c-h*n)*S,e[2]=(a*n-s*o)*S,e[3]=f*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-a*t)*S,e[6]=d*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(e,t)),this}rotate(e){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-e)),this}translate(e,t){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zl=new Ht,hh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lf(){let i={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===un&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===un&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dr]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:e,whitePoint:n,transfer:un,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),i}var sn=Lf();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ls,ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ls===void 0&&(Ls=Ur("canvas")),Ls.width=e.width,Ls.height=e.height;let s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Df=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gl(s[o].image)):r.push(Gl(s[o]))}else r=Gl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var Nf=0,kl=new Y,$n=class i extends Ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=Jn,o=Es,a=vi,l=jn,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=us(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Dc;$n.DEFAULT_ANISOTROPY=1;var gn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(d+1)/2,I=(p+1)/2,w=(h+f)/4,_=(u+S)/4,A=(g+m)/4;return E>M&&E>I?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=_/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=A/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=_/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-S)*(u-S)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-S)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this.z=Qt(this.z,e.z,t.z),this.w=Qt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this.z=Qt(this.z,e,t),this.w=Qt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ga=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gn(0,0,e,t),this.scissorTest=!1,this.viewport=new gn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new er(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Or=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Yt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,S,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,S,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ds.setFromMatrixColumn(e,0).length(),r=1/Ds.setFromMatrixColumn(e,1).length(),o=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,S=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-S*c,t[9]=-a*l,t[2]=S-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,S=c*u;t[0]=f+S*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=S+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,S=c*u;t[0]=f-S*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=S-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,S=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+S,t[1]=l*u,t[5]=S*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,S=a*c;t[0]=l*h,t[4]=S-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-S*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,S=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+S,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=S*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uf,e,Ff)}lookAt(e,t,n){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ji.crossVectors(n,ti),Ji.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ji.crossVectors(n,ti)),Ji.normalize(),To.crossVectors(ti,Ji),s[0]=Ji.x,s[4]=To.x,s[8]=ti.x,s[1]=Ji.y,s[5]=To.y,s[9]=ti.y,s[2]=Ji.z,s[6]=To.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],S=n[6],m=n[10],p=n[14],v=n[3],E=n[7],M=n[11],I=n[15],w=s[0],_=s[4],A=s[8],G=s[12],P=s[1],ee=s[5],re=s[9],ne=s[13],pe=s[2],be=s[6],we=s[10],ye=s[14],Re=s[3],R=s[7],X=s[11],ue=s[15];return r[0]=o*w+a*P+l*pe+c*Re,r[4]=o*_+a*ee+l*be+c*R,r[8]=o*A+a*re+l*we+c*X,r[12]=o*G+a*ne+l*ye+c*ue,r[1]=h*w+u*P+f*pe+d*Re,r[5]=h*_+u*ee+f*be+d*R,r[9]=h*A+u*re+f*we+d*X,r[13]=h*G+u*ne+f*ye+d*ue,r[2]=g*w+S*P+m*pe+p*Re,r[6]=g*_+S*ee+m*be+p*R,r[10]=g*A+S*re+m*we+p*X,r[14]=g*G+S*ne+m*ye+p*ue,r[3]=v*w+E*P+M*pe+I*Re,r[7]=v*_+E*ee+M*be+I*R,r[11]=v*A+E*re+M*we+I*X,r[15]=v*G+E*ne+M*ye+I*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],S=e[7],m=e[11],p=e[15],v=l*d-c*f,E=a*d-c*u,M=a*f-l*u,I=o*d-c*h,w=o*f-l*h,_=o*u-a*h;return t*(S*v-m*E+p*M)-n*(g*v-m*I+p*w)+s*(g*E-S*I+p*_)-r*(g*M-S*w+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],S=e[13],m=e[14],p=e[15],v=t*a-n*o,E=t*l-s*o,M=t*c-r*o,I=n*l-s*a,w=n*c-r*a,_=s*c-r*l,A=h*S-u*g,G=h*m-f*g,P=h*p-d*g,ee=u*m-f*S,re=u*p-d*S,ne=f*p-d*m,pe=v*ne-E*re+M*ee+I*P-w*G+_*A;if(pe===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let be=1/pe;return e[0]=(a*ne-l*re+c*ee)*be,e[1]=(s*re-n*ne-r*ee)*be,e[2]=(S*_-m*w+p*I)*be,e[3]=(f*w-u*_-d*I)*be,e[4]=(l*P-o*ne-c*G)*be,e[5]=(t*ne-s*P+r*G)*be,e[6]=(m*M-g*_-p*E)*be,e[7]=(h*_-f*M+d*E)*be,e[8]=(o*re-a*P+c*A)*be,e[9]=(n*P-t*re-r*A)*be,e[10]=(g*w-S*M+p*v)*be,e[11]=(u*M-h*w-d*v)*be,e[12]=(a*G-o*ee-l*A)*be,e[13]=(t*ee-n*G+s*A)*be,e[14]=(S*E-g*I-m*v)*be,e[15]=(h*I-u*E+f*v)*be,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,S=o*h,m=o*u,p=a*u,v=l*c,E=l*h,M=l*u,I=n.x,w=n.y,_=n.z;return s[0]=(1-(S+p))*I,s[1]=(d+M)*I,s[2]=(g-E)*I,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+E)*_,s[9]=(m-v)*_,s[10]=(1-(f+S))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ds.set(s[0],s[1],s[2]).length(),a=Ds.set(s[4],s[5],s[6]).length(),l=Ds.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);let c=1/o,h=1/a,u=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ci,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===ci)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Qs)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ci,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===ci)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===Qs)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ds=new Y,fi=new Yt,Uf=new Y(0,0,0),Ff=new Y(1,1,1),Ji=new Y,To=new Y,ti=new Y,fh=new Yt,dh=new Hn,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Of=0,ph=new Y,Ns=new Hn,Bi=new Yt,wo=new Y,vr=new Y,Bf=new Y,zf=new Hn,mh=new Y(1,0,0),gh=new Y(0,1,0),_h=new Y(0,0,1),xh={type:"added"},Gf={type:"removed"},Us={type:"childadded",child:null},Vl={type:"childremoved",child:null},Hl=!0,Wl=!0,Dn=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new gi,n=new Hn,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Ht}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Hl,this.matrixWorldAutoUpdate=Wl,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(mh,e)}rotateY(e){return this.rotateOnAxis(gh,e)}rotateZ(e){return this.rotateOnAxis(_h,e)}translateOnAxis(e,t){return ph.copy(e).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mh,e)}translateY(e){return this.translateOnAxis(gh,e)}translateZ(e){return this.translateOnAxis(_h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wo.copy(e):wo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(vr,wo,this.up):Bi.lookAt(wo,vr,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),Us.child=e,this.dispatchEvent(Us),Us.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gf),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Bf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,zf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wl=e}};Dn.DEFAULT_UP=new Y(0,1,0);var Cn=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kf={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},ds={h:0,s:0,l:0};function Xl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,sn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=sn.workingColorSpace){if(e=Pf(e,1),t=Qt(t,0,1),n=Qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xl(o,r,e+1/3),this.g=Xl(o,r,e),this.b=Xl(o,r,e-1/3)}return sn.colorSpaceToWorking(this,s),this}setStyle(e,t=Vn){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let n=Pu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return sn.workingToColorSpace(Xn.copy(this),e),Math.round(Qt(Xn.r*255,0,255))*65536+Math.round(Qt(Xn.g*255,0,255))*256+Math.round(Qt(Xn.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.workingToColorSpace(Xn.copy(this),t);let n=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=sn.workingColorSpace){return sn.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Vn){sn.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,s=Xn.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(ds),di.s===0&&(di.h=ds.h),ds.s===0&&(ds.h=di.h);let n=Ol(di.h,ds.h,t),s=Ol(di.s,ds.s,t),r=Ol(di.l,ds.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new Nt;Nt.NAMES=Pu;var nr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zr=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new Y,zi=new Y,ql=new Y,Gi=new Y,Fs=new Y,Os=new Y,yh=new Y,Yl=new Y,Zl=new Y,Jl=new Y,$l=new gn,Kl=new gn,Ql=new gn,ir=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pi.subVectors(s,t),zi.subVectors(n,t),ql.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(zi),l=pi.dot(ql),c=zi.dot(zi),h=zi.dot(ql),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return $l.setScalar(0),Kl.setScalar(0),Ql.setScalar(0),$l.fromBufferAttribute(e,t),Kl.fromBufferAttribute(e,n),Ql.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($l,r.x),o.addScaledVector(Kl,r.y),o.addScaledVector(Ql,r.z),o}static isFrontFacing(e,t,n,s){return pi.subVectors(n,t),zi.subVectors(e,t),pi.cross(zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),pi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Fs.subVectors(s,n),Os.subVectors(r,n),Yl.subVectors(e,n);let l=Fs.dot(Yl),c=Os.dot(Yl);if(l<=0&&c<=0)return t.copy(n);Zl.subVectors(e,s);let h=Fs.dot(Zl),u=Os.dot(Zl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Fs,o);Jl.subVectors(e,r);let d=Fs.dot(Jl),g=Os.dot(Jl);if(g>=0&&d<=g)return t.copy(r);let S=d*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Os,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return yh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(yh,a);let p=1/(m+S+f);return o=S*p,a=f*p,t.copy(n).addScaledVector(Fs,o).addScaledVector(Os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hi=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Mr),Eo.subVectors(this.max,Mr),Bs.subVectors(e.a,Mr),zs.subVectors(e.b,Mr),Gs.subVectors(e.c,Mr),!jl(Vf,Bs,zs,Gs,Eo)))return!1;$i.subVectors(zs,Bs),Ki.subVectors(Gs,zs),ps.subVectors(Bs,Gs);let t=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-ps.z,ps.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,ps.z,0,-ps.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-ps.y,ps.x,0];return jl(t,Bs,zs,Gs,Eo)?(Ro.crossVectors($i,Ki),t=[Ro.x,Ro.y,Ro.z],jl(t,Bs,zs,Gs,Eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],mi=new Y,Ao=new hi,Bs=new Y,zs=new Y,Gs=new Y,$i=new Y,Ki=new Y,ps=new Y,Mr=new Y,Eo=new Y,Ro=new Y,ms=new Y,Vf=[1,0,0,0,1,0,0,0,1];function jl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pn=new Y,Co=new $e,Hf=0,zn=class extends Ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?wl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iu(e,this.array)}};var sr=class extends zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rr=class extends zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends zn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wf=new hi,Sr=new Y,ec=new Y,Wi=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(ec)),this.expandByPoint(Sr.copy(e.center).sub(ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xf=0,li=new Yt,tc=new Dn,ks=new Y,ni=new hi,br=new hi,Ti=new Y,Io=new Y,Po=new Y,fn=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rf(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,ni.min),Po.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Io),this.boundingBox.expandByPoint(Po)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Io.addVectors(ni.min,br.min),Po.addVectors(ni.max,br.max),ni.expandByPoint(Io),ni.expandByPoint(Po)):(ni.expandByPoint(br.min),ni.expandByPoint(br.max))}ni.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ti.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ti));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ti.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(e,c),Ti.add(ks)),s=Math.max(s,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let G=0;G<n.count;G++)a[G]=new Y,l[G]=new Y;let h=new Y,u=new Y,f=new Y,d=new $e,g=new $e,S=new $e,m=new Y,p=new Y;function v(G,P,ee){c[G]=c[P]=c[ee]=1,h.fromBufferAttribute(n,G),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,ee),d.fromBufferAttribute(r,G),g.fromBufferAttribute(r,P),S.fromBufferAttribute(r,ee),u.sub(h),f.sub(h),g.sub(d),S.sub(d);let re=1/(g.x*S.y-S.x*g.y);isFinite(re)&&(m.copy(u).multiplyScalar(S.y).addScaledVector(f,-g.y).multiplyScalar(re),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-S.x).multiplyScalar(re),a[G].add(m),a[P].add(m),a[ee].add(m),l[G].add(p),l[P].add(p),l[ee].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let G=0,P=E.length;G<P;++G){let ee=E[G],re=ee.start,ne=ee.count;for(let pe=re,be=Math.min(e.count,re+ne);pe<be;pe+=3)v(e.getX(pe+0),e.getX(pe+1),e.getX(pe+2))}let M=new Y,I=new Y,w=new Y,_=new Y;function A(G){w.fromBufferAttribute(s,G),_.copy(w);let P=a[G];M.copy(P),M.sub(w.multiplyScalar(w.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),I.crossVectors(_,P);let re=I.dot(l[G])<0?-1:1;o.setXYZW(G,M.x,M.y,M.z,re)}for(let G=0,P=n.count;G<P;++G)c[G]&&A(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,u=new Y;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),S=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?d=l[S]*a.data.stride+a.offset:d=l[S]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new zn(f,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Yn=new Y,or=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?wl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iu(e,this.data.array)}},nc=new Y,qf=new Y,Yf=new Ht,ii=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nc.subVectors(n,t).cross(qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yf.getNormalMatrix(e),s=this.coplanarPoint(nc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zf=0,Pi=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=us(),this.name="",this.type="Material",this.blending=ls,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=wc,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ji=class extends Pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vs,Tr=new Y,Hs=new Y,Ws=new Y,Xs=new $e,wr=new $e,Lu=new Yt,Lo=new Y,Ar=new Y,Do=new Y,Mh=new $e,ic=new $e,Sh=new $e,xs=class extends Dn{constructor(e=new ji){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new fn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gr(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new or(n,3,0,!1)),Vs.setAttribute("uv",new or(n,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new $e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),Lu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;No(Lo.set(-.5,-.5,0),Ws,o,Hs,s,r),No(Ar.set(.5,-.5,0),Ws,o,Hs,s,r),No(Do.set(.5,.5,0),Ws,o,Hs,s,r),Mh.set(0,0),ic.set(1,0),Sh.set(1,1);let a=e.ray.intersectTriangle(Lo,Ar,Do,!1,Tr);if(a===null&&(No(Ar.set(-.5,.5,0),Ws,o,Hs,s,r),ic.set(0,1),a=e.ray.intersectTriangle(Lo,Do,Ar,!1,Tr),a===null))return;let l=e.ray.origin.distanceTo(Tr);l<e.near||l>e.far||t.push({distance:l,point:Tr.clone(),uv:ir.getInterpolation(Tr,Lo,Ar,Do,Mh,ic,Sh,new $e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function No(i,e,t,n,s,r){Xs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(wr.x=r*Xs.x-s*Xs.y,wr.y=s*Xs.x+r*Xs.y):wr.copy(Xs),i.copy(e),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(Lu)}var Vi=new Y,sc=new Y,Uo=new Y,Fo=new Y,kr=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sc.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Fo.copy(this.origin).sub(sc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Uo),a=Fo.dot(this.direction),l=-Fo.dot(Uo),c=Fo.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let S=1/h;u*=S,f*=S,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sc).addScaledVector(Uo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,S=t.y-o.y,m=t.z-o.z,p=n.x-o.x,v=n.y-o.y,E=n.z-o.z,M=Math.abs(l),I=Math.abs(c),w=Math.abs(h),_,A,G,P,ee,re,ne,pe,be,we,ye,Re;if(M>=I&&M>=w?(G=l,re=u,be=g,Re=p,l>=0?(_=c,A=h,P=f,ee=d,ne=S,pe=m,we=v,ye=E):(_=h,A=c,P=d,ee=f,ne=m,pe=S,we=E,ye=v)):I>=w?(G=c,re=f,be=S,Re=v,c>=0?(_=h,A=l,P=d,ee=u,ne=m,pe=g,we=E,ye=p):(_=l,A=h,P=u,ee=d,ne=g,pe=m,we=p,ye=E)):(G=h,re=d,be=m,Re=E,h>=0?(_=l,A=c,P=u,ee=f,ne=g,pe=S,we=p,ye=v):(_=c,A=l,P=f,ee=u,ne=S,pe=g,we=v,ye=p)),G===0)return null;let R=_/G,X=A/G,ue=1/G,te=P-R*re,Ae=ee-X*re,B=ne-R*be,C=pe-X*be,T=we-R*Re,D=ye-X*Re,F=T*C-D*B,Q=te*D-Ae*T,ce=B*Ae-C*te;if(s){if(F<0||Q<0||ce<0)return null}else if((F<0||Q<0||ce<0)&&(F>0||Q>0||ce>0))return null;let ve=F+Q+ce;if(ve===0)return null;let oe=ue*(F*re+Q*be+ce*Re);return(ve>0?oe<0:oe>0)?null:this.at(oe/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bh=new Yt,gs=new kr,Oo=new Wi,Th=new Y,Bo=new Y,zo=new Y,Go=new Y,wh=new Y,Ah=new Y,Eh=new Y,ko=new $e,Vo=new $e,Ho=new $e,rc=new gn,Wo=new gn,Rh=new Y,Xo=new Y,Ct=class extends Dn{constructor(e=new fn,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Wo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(rc.fromBufferAttribute(o[c],t),a?Wo.addScaledVector(rc,u):Wo.addScaledVector(rc.sub(n),u))}n.add(Wo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Oo.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Oo,Th)===null||gs.origin.distanceToSquared(Th)>(e.far-e.near)**2))&&(bh.copy(r).invert(),gs.copy(e.ray).applyMatrix4(bh),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=f.length;g<S;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,I=E;M<I;M+=3){let w=a.getX(M),_=a.getX(M+1),A=a.getX(M+2);s=qo(this,p,e,n,c,h,u,w,_,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(a.count,d.start+d.count);for(let m=g,p=S;m<p;m+=3){let v=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);s=qo(this,o,e,n,c,h,u,v,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=f.length;g<S;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,I=E;M<I;M+=3){let w=M,_=M+1,A=M+2;s=qo(this,p,e,n,c,h,u,w,_,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let m=g,p=S;m<p;m+=3){let v=m,E=m+1,M=m+2;s=qo(this,o,e,n,c,h,u,v,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Jf(i,e,t,n,s,r,o,a){let l;if(e.side===Rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===as,a),l===null)return null;Xo.copy(a),Xo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xo);return c<t.near||c>t.far?null:{distance:c,point:Xo.clone(),object:i}}function qo(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Bo),i.getVertexAttribute("position",l,zo),i.getVertexAttribute("position",c,Go);let h=Jf(i,e,t,n,Bo,zo,Go,Rh);if(h){let u=new Y;ir.getBarycoord(Rh,Bo,zo,Go,u),s&&(i.getVertexAttribute("uv",a,ko),i.getVertexAttribute("uv",l,Vo),i.getVertexAttribute("uv",c,Ho),h.uv=new $e().addScaledVector(ko,u.x).addScaledVector(Vo,u.y).addScaledVector(Ho,u.z)),r&&(i.getVertexAttribute("uv1",a,ko),i.getVertexAttribute("uv1",l,Vo),i.getVertexAttribute("uv1",c,Ho),h.uv1=new $e().addScaledVector(ko,u.x).addScaledVector(Vo,u.y).addScaledVector(Ho,u.z)),o&&(i.getVertexAttribute("normal",a,wh),i.getVertexAttribute("normal",l,Ah),i.getVertexAttribute("normal",c,Eh),h.normal=new Y().addScaledVector(wh,u.x).addScaledVector(Ah,u.y).addScaledVector(Eh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Y,materialIndex:0};ir.getNormal(Bo,zo,Go,f.normal),h.face=f,h.barycoord=u}return h}var Vr=class extends $n{constructor(e=null,t=1,n=1,s,r,o,a,l,c=An,h=An,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends zn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qs=new Yt,Ch=new Yt,Yo=[],Ih=new hi,$f=new Yt,Er=new Ct,Rr=new Wi,Qn=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$f)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),Ih.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(Ih)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),Rr.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),Ch.multiplyMatrices(n,qs),Er.matrixWorld=Ch,Er.raycast(e,Yo);for(let o=0,a=Yo.length;o<a;o++){let l=Yo[o];l.instanceId=r,l.object=this,t.push(l)}Yo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,Ha,Kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Wi,Kf=new $e(.5,.5),Zo=new Y,es=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],S=r[9],m=r[10],p=r[11],v=r[12],E=r[13],M=r[14],I=r[15];if(s[0].setComponents(c-o,d-h,p-g,I-v).normalize(),s[1].setComponents(c+o,d+h,p+g,I+v).normalize(),s[2].setComponents(c+a,d+u,p+S,I+E).normalize(),s[3].setComponents(c-a,d-u,p-S,I-E).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,p-m,I-M).normalize();else if(s[4].setComponents(c-l,d-f,p-m,I-M).normalize(),t===ci)s[5].setComponents(c+l,d+f,p+m,I+M).normalize();else if(t===Qs)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=Kf.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zo.x=s.normal.x>0?e.max.x:e.min.x,Zo.y=s.normal.y>0?e.max.y:e.min.y,Zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ph=new Yt,xa=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ph.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(Ph,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ts=class extends Pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lh=new Yt,pc=new kr,Jo=new Wi,$o=new Y,ys=class extends Dn{constructor(e=new fn,t=new ts){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Lh.copy(s).invert(),pc.copy(e.ray).applyMatrix4(Lh);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,S=d;g<S;g++){let m=c.getX(g);$o.fromBufferAttribute(u,m),Dh($o,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,S=d;g<S;g++)$o.fromBufferAttribute(u,g),Dh($o,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dh(i,e,t,n,s,r,o){let a=pc.distanceSqToPoint(i);if(a<t){let l=new Y;pc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Hr=class extends $n{constructor(e=[],t=Zi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lr=class extends $n{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends $n{constructor(e,t,n=xi,s,r,o,a=An,l=An,c,h=Ci,u=1){if(h!==Ci&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wr=class extends Xi{constructor(e,t=xi,n=Zi,s,r,o=An,a=An,l,c=Ci){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xr=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},an=class i extends fn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function g(S,m,p,v,E,M,I,w,_,A,G){let P=M/_,ee=I/A,re=M/2,ne=I/2,pe=w/2,be=_+1,we=A+1,ye=0,Re=0,R=new Y;for(let X=0;X<we;X++){let ue=X*ee-ne;for(let te=0;te<be;te++){let Ae=te*P-re;R[S]=Ae*v,R[m]=ue*E,R[p]=pe,c.push(R.x,R.y,R.z),R[S]=0,R[m]=0,R[p]=w>0?1:-1,h.push(R.x,R.y,R.z),u.push(te/_),u.push(1-X/A),ye+=1}}for(let X=0;X<A;X++)for(let ue=0;ue<_;ue++){let te=f+ue+be*X,Ae=f+ue+be*(X+1),B=f+(ue+1)+be*(X+1),C=f+(ue+1)+be*X;l.push(te,Ae,C),l.push(Ae,B,C),Re+=6}a.addGroup(d,Re,G),d+=Re,f+=ye}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ns=class i extends fn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,S=s+1,m=new Y,p=new Y;for(let v=0;v<=g;v++){let E=0,M=0,I=0,w=0;if(v<=n){let G=v/n,P=G*Math.PI/2;M=-h-e*Math.cos(P),I=e*Math.sin(P),w=-e*Math.cos(P),E=G*u}else if(v<=n+r){let G=(v-n)/r;M=-h+G*t,I=e,w=0,E=u+G*f}else{let G=(v-n-r)/n,P=G*Math.PI/2;M=h+e*Math.sin(P),I=e*Math.cos(P),w=e*Math.sin(P),E=u+f+G*u}let _=Math.max(0,Math.min(1,E/d)),A=0;v===0?A=-.5/s:v===g&&(A=.5/s);for(let G=0;G<=s;G++){let P=G/s,ee=P*Math.PI*2,re=Math.sin(ee),ne=Math.cos(ee);p.x=-I*ne,p.y=M,p.z=I*re,a.push(p.x,p.y,p.z),m.set(-I*ne,w,I*re),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+A,_)}if(v>0){let G=(v-1)*S;for(let P=0;P<s;P++){let ee=G+P,re=G+P+1,ne=v*S+P,pe=v*S+P+1;o.push(ee,re,ne),o.push(re,pe,ne)}}}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},vs=class i extends fn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new Y,h=new $e;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jt=class i extends fn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,S=[],m=n/2,p=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function v(){let M=new Y,I=new Y,w=0,_=(t-e)/n;for(let A=0;A<=r;A++){let G=[],P=A/r,ee=P*(t-e)+e;for(let re=0;re<=s;re++){let ne=re/s,pe=ne*l+a,be=Math.sin(pe),we=Math.cos(pe);I.x=ee*be,I.y=-P*n+m,I.z=ee*we,u.push(I.x,I.y,I.z),M.set(be,_,we).normalize(),f.push(M.x,M.y,M.z),d.push(ne,1-P),G.push(g++)}S.push(G)}for(let A=0;A<s;A++)for(let G=0;G<r;G++){let P=S[G][A],ee=S[G+1][A],re=S[G+1][A+1],ne=S[G][A+1];(e>0||G!==0)&&(h.push(P,ee,ne),w+=3),(t>0||G!==r-1)&&(h.push(ee,re,ne),w+=3)}c.addGroup(p,w,0),p+=w}function E(M){let I=g,w=new $e,_=new Y,A=0,G=M===!0?e:t,P=M===!0?1:-1;for(let re=1;re<=s;re++)u.push(0,m*P,0),f.push(0,P,0),d.push(.5,.5),g++;let ee=g;for(let re=0;re<=s;re++){let pe=re/s*l+a,be=Math.cos(pe),we=Math.sin(pe);_.x=G*we,_.y=m*P,_.z=G*be,u.push(_.x,_.y,_.z),f.push(0,P,0),w.x=be*.5+.5,w.y=we*.5*P+.5,d.push(w.x,w.y),g++}for(let re=0;re<s;re++){let ne=I+re,pe=ee+re;M===!0?h.push(pe,pe+1,ne):h.push(pe+1,pe,ne),A+=3}c.addGroup(p,A,M===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ms=class i extends jt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qr=class i extends fn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new Y,M=new Y,I=new Y;for(let w=0;w<t.length;w+=3)d(t[w+0],E),d(t[w+1],M),d(t[w+2],I),l(E,M,I,v)}function l(v,E,M,I){let w=I+1,_=[];for(let A=0;A<=w;A++){_[A]=[];let G=v.clone().lerp(M,A/w),P=E.clone().lerp(M,A/w),ee=w-A;for(let re=0;re<=ee;re++)re===0&&A===w?_[A][re]=G:_[A][re]=G.clone().lerp(P,re/ee)}for(let A=0;A<w;A++)for(let G=0;G<2*(w-A)-1;G++){let P=Math.floor(G/2);G%2===0?(f(_[A][P+1]),f(_[A+1][P]),f(_[A][P])):(f(_[A][P+1]),f(_[A+1][P+1]),f(_[A+1][P]))}}function c(v){let E=new Y;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(v),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let v=new Y;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let M=m(v)/2/Math.PI+.5,I=p(v)/Math.PI+.5;o.push(M,1-I)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let E=o[v+0],M=o[v+2],I=o[v+4],w=Math.max(E,M,I),_=Math.min(E,M,I);w>.9&&_<.1&&(E<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),I<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,E){let M=v*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function g(){let v=new Y,E=new Y,M=new Y,I=new Y,w=new $e,_=new $e,A=new $e;for(let G=0,P=0;G<r.length;G+=9,P+=6){v.set(r[G+0],r[G+1],r[G+2]),E.set(r[G+3],r[G+4],r[G+5]),M.set(r[G+6],r[G+7],r[G+8]),w.set(o[P+0],o[P+1]),_.set(o[P+2],o[P+3]),A.set(o[P+4],o[P+5]),I.copy(v).add(E).add(M).divideScalar(3);let ee=m(I);S(w,P+0,v,ee),S(_,P+2,E,ee),S(A,P+4,M,ee)}}function S(v,E,M,I){I<0&&v.x===1&&(o[E]=v.x-1),M.x===0&&M.z===0&&(o[E]=I/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},qi=class i extends qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new $e:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,s=[],r=[],o=[],a=new Y,l=new Yt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cr=class extends ri{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new $e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ya=class extends cr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Nh=new Y,Uh=new Y,oc=new qc,ac=new qc,lc=new qc,Yi=class extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Y){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Uh.subVectors(s[0],s[1]).add(s[0]),c=Uh);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),S=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),oc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,S,m),ac.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,S,m),lc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ac.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),lc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(oc.calc(l),ac.calc(l),lc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Qf(i,e){let t=1-i;return t*t*e}function jf(i,e){return 2*(1-i)*i*e}function ed(i,e){return i*i*e}function Ir(i,e,t,n){return Qf(i,e)+jf(i,t)+ed(i,n)}function td(i,e){let t=1-i;return t*t*t*e}function nd(i,e){let t=1-i;return 3*t*t*i*e}function id(i,e){return 3*(1-i)*i*i*e}function sd(i,e){return i*i*i*e}function Pr(i,e,t,n,s){return td(i,e)+nd(i,t)+id(i,n)+sd(i,s)}var Yr=class extends ri{constructor(e=new $e,t=new $e,n=new $e,s=new $e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $e){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,s.x,r.x,o.x,a.x),Pr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends ri{constructor(e=new Y,t=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,s.x,r.x,o.x,a.x),Pr(e,s.y,r.y,o.y,a.y),Pr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zr=class extends ri{constructor(e=new $e,t=new $e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends ri{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends ri{constructor(e=new $e,t=new $e,n=new $e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $e){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ir(e,s.x,r.x,o.x),Ir(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends ri{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ir(e,s.x,r.x,o.x),Ir(e,s.y,r.y,o.y),Ir(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new $e){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Fh(a,l.x,c.x,h.x,u.x),Fh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new $e().fromArray(s))}return this}},Sa=Object.freeze({__proto__:null,ArcCurve:ya,CatmullRomCurve3:Yi,CubicBezierCurve:Yr,CubicBezierCurve3:va,EllipseCurve:cr,LineCurve:Zr,LineCurve3:Ma,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:$r,SplineCurve:Kr}),ba=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Sa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qr=class extends ba{constructor(e){super(),this.type="Path",this.currentPoint=new $e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zr(this.currentPoint.clone(),new $e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Jr(this.currentPoint.clone(),new $e(e,t),new $e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Yr(this.currentPoint.clone(),new $e(e,t),new $e(n,s),new $e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Kr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new cr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},is=class extends Qr{constructor(e){super(e),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Qr().fromJSON(s))}return this}};function rd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Du(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=hd(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return jr(r,o,t,a,l,c,0),o}function Du(i,e,t,n,s){let r;if(s===Md(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Oh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Oh(o/n|0,i[o],i[o+1],r);return r&&hr(r,r.next)&&(to(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hr(t,t.next)||wn(t.prev,t,t.next)===0)){if(to(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function jr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&md(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ad(i,n,s,r):od(i)){e.push(l.i,i.i,c.i),to(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ld(Ss(i),e),jr(i,e,t,n,s,r,2)):o===2&&cd(i,e,t,n,s,r):jr(Ss(i),e,t,n,s,r,1);break}}}function od(i){let e=i.prev,t=i,n=i.next;if(wn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Cr(s,a,r,l,o,c,g.x,g.y)&&wn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ad(i,e,t,n){let s=i.prev,r=i,o=i.next;if(wn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),S=Math.max(a,l,c),m=Math.max(h,u,f),p=mc(d,g,e,t,n),v=mc(S,m,e,t,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=p&&M&&M.z<=v;){if(E.x>=d&&E.x<=S&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Cr(a,h,l,u,c,f,E.x,E.y)&&wn(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Cr(a,h,l,u,c,f,M.x,M.y)&&wn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=S&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Cr(a,h,l,u,c,f,E.x,E.y)&&wn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Cr(a,h,l,u,c,f,M.x,M.y)&&wn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ld(i,e){let t=i;do{let n=t.prev,s=t.next.next;!hr(n,s)&&Uu(n,t,t.next,s)&&eo(n,s)&&eo(s,n)&&(e.push(n.i,t.i,s.i),to(t),to(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function cd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xd(o,a)){let l=Fu(o,a);o=Ss(o,o.next),l=Ss(l,l.next),jr(o,e,t,n,s,r,0),jr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hd(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Du(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_d(c))}s.sort(ud);for(let r=0;r<s.length;r++)t=fd(s[r],t);return t}function ud(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function fd(i,e){let t=dd(i,e);if(!t)return e;let n=Fu(t,i);return Ss(n,n.next),Ss(t,t.next)}function dd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(hr(i,t))return t;do{if(hr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Nu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);eo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&pd(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function pd(i,e){return wn(i.prev,i,e.prev)<0&&wn(e.next,i,i.next)<0}function md(i,e,t,n){let s=i;do s.z===0&&(s.z=mc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gd(s)}function gd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function mc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _d(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Cr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Nu(i,e,t,n,s,r,o,a)}function xd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!yd(i,e)&&(eo(i,e)&&eo(e,i)&&vd(i,e)&&(wn(i.prev,i,e.prev)||wn(i,e.prev,e))||hr(i,e)&&wn(i.prev,i,i.next)>0&&wn(e.prev,e,e.next)>0)}function wn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hr(i,e){return i.x===e.x&&i.y===e.y}function Uu(i,e,t,n){let s=Qo(wn(i,e,t)),r=Qo(wn(i,e,n)),o=Qo(wn(t,n,i)),a=Qo(wn(t,n,e));return!!(s!==r&&o!==a||s===0&&Ko(i,t,e)||r===0&&Ko(i,n,e)||o===0&&Ko(t,i,n)||a===0&&Ko(t,e,n))}function Ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qo(i){return i>0?1:i<0?-1:0}function yd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Uu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function eo(i,e){return wn(i.prev,i,i.next)<0?wn(i,e,i.next)>=0&&wn(i,i.prev,e)>=0:wn(i,e,i.prev)<0||wn(i,i.next,e)<0}function vd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fu(i,e){let t=gc(i.i,i.x,i.y),n=gc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Oh(i,e,t,n){let s=gc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Md(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _c=class{static triangulate(e,t,n=2){return rd(e,t,n)}},Ri=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bh(e),zh(n,e);let o=e.length;t.forEach(Bh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,zh(n,t[l]);let a=_c.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var no=class i extends fn{constructor(e=new is([new $e(.5,.5),new $e(-.5,.5),new $e(-.5,-.5),new $e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Sd,E,M=!1,I,w,_,A;if(p){E=p.getSpacedPoints(h),M=!0,f=!1;let j=p.isCatmullRomCurve3?p.closed:!1;I=p.computeFrenetFrames(h,j),w=new Y,_=new Y,A=new Y}f||(m=0,d=0,g=0,S=0);let G=a.extractPoints(c),P=G.shape,ee=G.holes;!Ri.isClockWise(P)&&(P=P.reverse());for(let j=0,le=ee.length;j<le;j++){let J=ee[j];Ri.isClockWise(J)&&(ee[j]=J.reverse())}function ne(j){let J=10000000000000001e-36,_e=j[0];for(let me=1;me<=j.length;me++){let Ue=me%j.length,Ee=j[Ue],Qe=Ee.x-_e.x,ct=Ee.y-_e.y,_t=Qe*Qe+ct*ct,$=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(_e.x),Math.abs(_e.y)),Rt=J*$*$;if(_t<=Rt){j.splice(Ue,1),me--;continue}_e=Ee}}ne(P),ee.forEach(ne);let pe=ee.length,be=P;for(let j=0;j<pe;j++){let le=ee[j];P=P.concat(le)}function we(j,le,J){return le||Ot("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(le,J)}let ye=P.length;function Re(j,le,J){let _e,me,Ue,Ee=j.x-le.x,Qe=j.y-le.y,ct=J.x-j.x,_t=J.y-j.y,$=Ee*Ee+Qe*Qe,Rt=Ee*_t-Qe*ct;if(Math.abs(Rt)>Number.EPSILON){let At=Math.sqrt($),qt=Math.sqrt(ct*ct+_t*_t),je=le.x-Qe/At,Zt=le.y+Ee/At,Tt=J.x-_t/qt,Et=J.y+ct/qt,N=((Tt-je)*_t-(Et-Zt)*ct)/(Ee*_t-Qe*ct);_e=je+Ee*N-j.x,me=Zt+Qe*N-j.y;let b=_e*_e+me*me;if(b<=2)return new $e(_e,me);Ue=Math.sqrt(b/2)}else{let At=!1;Ee>Number.EPSILON?ct>Number.EPSILON&&(At=!0):Ee<-Number.EPSILON?ct<-Number.EPSILON&&(At=!0):Math.sign(Qe)===Math.sign(_t)&&(At=!0),At?(_e=-Qe,me=Ee,Ue=Math.sqrt($)):(_e=Ee,me=Qe,Ue=Math.sqrt($/2))}return new $e(_e/Ue,me/Ue)}let R=[];for(let j=0,le=be.length,J=le-1,_e=j+1;j<le;j++,J++,_e++)J===le&&(J=0),_e===le&&(_e=0),R[j]=Re(be[j],be[J],be[_e]);let X=[],ue,te=R.concat();for(let j=0,le=pe;j<le;j++){let J=ee[j];ue=[];for(let _e=0,me=J.length,Ue=me-1,Ee=_e+1;_e<me;_e++,Ue++,Ee++)Ue===me&&(Ue=0),Ee===me&&(Ee=0),ue[_e]=Re(J[_e],J[Ue],J[Ee]);X.push(ue),te=te.concat(ue)}let Ae;if(m===0)Ae=Ri.triangulateShape(be,ee);else{let j=[],le=[];for(let J=0;J<m;J++){let _e=J/m,me=d*Math.cos(_e*Math.PI/2),Ue=g*Math.sin(_e*Math.PI/2)+S;for(let Ee=0,Qe=be.length;Ee<Qe;Ee++){let ct=we(be[Ee],R[Ee],Ue);Q(ct.x,ct.y,-me),_e===0&&j.push(ct)}for(let Ee=0,Qe=pe;Ee<Qe;Ee++){let ct=ee[Ee];ue=X[Ee];let _t=[];for(let $=0,Rt=ct.length;$<Rt;$++){let At=we(ct[$],ue[$],Ue);Q(At.x,At.y,-me),_e===0&&_t.push(At)}_e===0&&le.push(_t)}}Ae=Ri.triangulateShape(j,le)}let B=Ae.length,C=g+S;for(let j=0;j<ye;j++){let le=f?we(P[j],te[j],C):P[j];M?(_.copy(I.normals[0]).multiplyScalar(le.x),w.copy(I.binormals[0]).multiplyScalar(le.y),A.copy(E[0]).add(_).add(w),Q(A.x,A.y,A.z)):Q(le.x,le.y,0)}for(let j=1;j<=h;j++)for(let le=0;le<ye;le++){let J=f?we(P[le],te[le],C):P[le];M?(_.copy(I.normals[j]).multiplyScalar(J.x),w.copy(I.binormals[j]).multiplyScalar(J.y),A.copy(E[j]).add(_).add(w),Q(A.x,A.y,A.z)):Q(J.x,J.y,u/h*j)}for(let j=m-1;j>=0;j--){let le=j/m,J=d*Math.cos(le*Math.PI/2),_e=g*Math.sin(le*Math.PI/2)+S;for(let me=0,Ue=be.length;me<Ue;me++){let Ee=we(be[me],R[me],_e);Q(Ee.x,Ee.y,u+J)}for(let me=0,Ue=ee.length;me<Ue;me++){let Ee=ee[me];ue=X[me];for(let Qe=0,ct=Ee.length;Qe<ct;Qe++){let _t=we(Ee[Qe],ue[Qe],_e);M?Q(_t.x,_t.y+E[h-1].y,E[h-1].x+J):Q(_t.x,_t.y,u+J)}}}T(),D();function T(){let j=s.length/3;if(f){let le=0,J=ye*le;for(let _e=0;_e<B;_e++){let me=Ae[_e];ce(me[2]+J,me[1]+J,me[0]+J)}le=h+m*2,J=ye*le;for(let _e=0;_e<B;_e++){let me=Ae[_e];ce(me[0]+J,me[1]+J,me[2]+J)}}else{for(let le=0;le<B;le++){let J=Ae[le];ce(J[2],J[1],J[0])}for(let le=0;le<B;le++){let J=Ae[le];ce(J[0]+ye*h,J[1]+ye*h,J[2]+ye*h)}}n.addGroup(j,s.length/3-j,0)}function D(){let j=s.length/3,le=0;F(be,le),le+=be.length;for(let J=0,_e=ee.length;J<_e;J++){let me=ee[J];F(me,le),le+=me.length}n.addGroup(j,s.length/3-j,1)}function F(j,le){let J=j.length;for(;--J>=0;){let _e=J,me=J-1;me<0&&(me=j.length-1);for(let Ue=0,Ee=h+m*2;Ue<Ee;Ue++){let Qe=ye*Ue,ct=ye*(Ue+1),_t=le+_e+Qe,$=le+me+Qe,Rt=le+me+ct,At=le+_e+ct;ve(_t,$,Rt,At)}}}function Q(j,le,J){l.push(j),l.push(le),l.push(J)}function ce(j,le,J){oe(j),oe(le),oe(J);let _e=s.length/3,me=v.generateTopUV(n,s,_e-3,_e-2,_e-1);Se(me[0]),Se(me[1]),Se(me[2])}function ve(j,le,J,_e){oe(j),oe(le),oe(_e),oe(le),oe(J),oe(_e);let me=s.length/3,Ue=v.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);Se(Ue[0]),Se(Ue[1]),Se(Ue[3]),Se(Ue[1]),Se(Ue[2]),Se(Ue[3])}function oe(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function Se(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sa[s.type]().fromJSON(s)),new i(n,e.options)}},Sd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new $e(r,o),new $e(a,l),new $e(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],S=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new $e(o,1-l),new $e(c,1-u),new $e(f,1-g),new $e(S,1-p)]:[new $e(a,1-l),new $e(h,1-u),new $e(d,1-g),new $e(m,1-p)]}};function bd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ur=class i extends qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},io=class i extends fn{constructor(e=[new $e(0,-.5),new $e(.5,0),new $e(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new Y,f=new $e,d=new Y,g=new Y,S=new Y,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,S.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=S.x,d.y+=S.y,d.z+=S.z,d.normalize(),l.push(d.x,d.y,d.z),S.copy(g)}for(let v=0;v<=t;v++){let E=n+v*h*s,M=Math.sin(E),I=Math.cos(E);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*I,o.push(u.x,u.y,u.z),f.x=v/t,f.y=w/(e.length-1),a.push(f.x,f.y);let _=l[3*w+0]*M,A=l[3*w+1],G=l[3*w+0]*I;c.push(_,A,G)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let M=E+v*e.length,I=M,w=M+e.length,_=M+e.length+1,A=M+1;r.push(I,w,A),r.push(_,A,w)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Nn=class i extends fn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],S=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let E=0;E<c;E++){let M=E*u-r;g.push(M,-v,0),S.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let E=v+c*p,M=v+c*(p+1),I=v+1+c*(p+1),w=v+1+c*p;d.push(E,M,w),d.push(M,I,w)}this.setIndex(d),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(S,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},so=class i extends fn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new Y,g=new $e;for(let S=0;S<=s;S++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let S=0;S<s;S++){let m=S*(n+1);for(let p=0;p<n;p++){let v=p+m,E=v,M=v+n+1,I=v+n+2,w=v+1;a.push(E,M,w),a.push(M,I,w)}}this.setIndex(a),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ro=class i extends fn{constructor(e=new is([new $e(0,.5),new $e(-.5,-.5),new $e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;Ri.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];Ri.isClockWise(v)===!0&&(g[m]=v.reverse())}let S=Ri.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=S.length;m<p;m++){let v=S[m],E=v[0]+u,M=v[1]+u,I=v[2]+u;n.push(E,M,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Td(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Td(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var bn=class i extends fn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new Y,f=new Y,d=[],g=[],S=[],m=[];for(let p=0;p<=n;p++){let v=[],E=p/n,M=o+E*a,I=e*Math.cos(M),w=Math.sqrt(e*e-I*I),_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let G=A/t,P=s+G*r;u.x=-w*Math.cos(P),u.y=I,u.z=w*Math.sin(P),g.push(u.x,u.y,u.z),f.copy(u).normalize(),S.push(f.x,f.y,f.z),m.push(G+_,1-E),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let E=h[p][v+1],M=h[p][v],I=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&d.push(E,M,w),(p!==n-1||l<Math.PI)&&d.push(M,I,w)}this.setIndex(d),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(S,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bs=class i extends fn{constructor(e=new $r(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Y,l=new Y,c=new $e,h=new Y,u=[],f=[],d=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function S(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),v(),p()}function m(E){h=e.getPointAt(E/t,h);let M=o.normals[E],I=o.binormals[E];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,A=Math.sin(_),G=-Math.cos(_);l.x=G*M.x+A*I.x,l.y=G*M.y+A*I.y,l.z=G*M.z+A*I.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=t;E++)for(let M=1;M<=s;M++){let I=(s+1)*(E-1)+(M-1),w=(s+1)*E+(M-1),_=(s+1)*E+M,A=(s+1)*(E-1)+M;g.push(I,w,A),g.push(w,_,A)}}function v(){for(let E=0;E<=t;E++)for(let M=0;M<=s;M++)c.x=E/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Sa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Gh(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Gh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function qn(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Gh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:sn.workingColorSpace}var Ou={clone:Cs,merge:qn},Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ta=class extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var wa=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ea=class extends ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fc:r=e,a=2*t-n;break;case dc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fc:o=e,l=2*n-t;break;case dc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),S=g*g,m=S*g,p=-f*m+2*f*S-f*g,v=(1+f)*m+(-1.5-2*f)*S+(-.5+f)*g+1,E=(-1-d)*m+(1.5+d)*S+.5*g,M=d*m-d*S;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+v*o[c+I]+E*o[l+I]+M*o[u+I];return r}},Ra=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ca=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ia=class extends ss{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),S=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*S+o[l+m]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let S=o[c+g],m=o[l+g],p=d*f+g*2,v=u[p],E=u[p+1],M=e*f+g*2,I=h[M],w=h[M+1],_=Cd(n,t,v,I,s);r[g]=Bu(_,S,E,w,m)}return r}};function Bu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Rd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Cd(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Bu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Rd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),jo(e.settings)&&(n.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ia(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case da:t=this.InterpolantFactoryMethodLinear;break;case ia:t=this.InterpolantFactoryMethodSmooth;break;case hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return ia;case this.InterpolantFactoryMethodBezier:return hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;jo(this.settings)&&(kh(this.settings.inTangents,e),kh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;jo(this.settings)&&(Vh(this.settings.inTangents,e),Vh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ot("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&If(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let S=t[u+g];if(S!==t[f+g]||S!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=da;var rs=class extends oi{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Lr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="color";var La=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="number";var Da=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},oo=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends oi{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Lr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="vector";var Ua=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zu=new Ua,Fa=class{constructor(e){this.manager=e!==void 0?e:zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=class extends Dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fr=class extends ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cc=new Yt,Hh=new Y,Wh=new Y,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ea=new Y,ta=new Hn,wi=new Y,lo=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ea,ta,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qi=new Y,Xh=new $e,qh=new $e,Zn=class extends lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Xh,qh),t.subVectors(qh,Xh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var co=class extends lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xc=class extends Oa{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new xc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zs=-90,Js=1,dr=class extends Dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(Zs,Js,e,t);s.layers=this.layers,this.add(s);let r=new Zn(Zs,Js,e,t);r.layers=this.layers,this.add(r);let o=new Zn(Zs,Js,e,t);o.layers=this.layers,this.add(o);let a=new Zn(Zs,Js,e,t);a.layers=this.layers,this.add(a);let l=new Zn(Zs,Js,e,t);l.layers=this.layers,this.add(l);let c=new Zn(Zs,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ba=class extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",Id=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",Pd="[^"+Zc.replace("\\.","")+"]",Ld=/((?:WC+[\/:])*)/.source.replace("WC",Jc),Dd=/(WCOD+)?/.source.replace("WCOD",Pd),Nd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),Ud=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Fd=new RegExp("^"+Ld+Dd+Nd+Ud+"$"),Od=["material","materials","bones","map"],na=["__proto__","constructor","prototype"],yc=class{constructor(e,t,n){let s=n||vn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(e){let t=Fd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Od.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(na.includes(n)||na.includes(t.objectIndex)||na.includes(s)||na.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=yc;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V_=new Float32Array(1);var vc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function $c(i,e,t,n){let s=Bd(n);switch(t){case zc:return i*e;case Ha:return i*e/s.components*s.byteLength;case Wa:return i*e/s.components*s.byteLength;case hs:return i*e*2/s.components*s.byteLength;case Xa:return i*e*2/s.components*s.byteLength;case Gc:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case qa:return i*e*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _o:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:case $a:return Math.max(i,16)*Math.max(e,8)/4;case Ya:case Ja:return Math.max(i,8)*Math.max(e,8)/2;case Ka:case Qa:case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case yo:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _l:case xl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vo:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bd(i){switch(i){case jn:case Uc:return{byteLength:1,components:1};case mr:case Fc:case yi:return{byteLength:2,components:1};case ka:case Va:return{byteLength:2,components:4};case xi:case Ga:case Kn:return{byteLength:4,components:1};case Oc:case Bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wd(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let S=f[d],m=f[g];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,S=f.length;g<S;g++){let m=f[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,Qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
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
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fp=`#ifdef USE_ANISOTROPY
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
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Vp=`uniform sampler2D dfgLUT;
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
}`,Hp=`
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,em=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform float backgroundBlurriness;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,Qm=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,f0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,_0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,y0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,S0=`uniform float rotation;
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
}`,b0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:Zd,alphatest_fragment:Jd,alphatest_pars_fragment:$d,aomap_fragment:Kd,aomap_pars_fragment:Qd,batching_pars_vertex:jd,batching_vertex:ep,begin_vertex:tp,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:op,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:lp,clipping_planes_vertex:cp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:fp,color_vertex:dp,common:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:_p,emissivemap_fragment:xp,emissivemap_pars_fragment:yp,colorspace_fragment:vp,colorspace_pars_fragment:Mp,envmap_fragment:Sp,envmap_common_pars_fragment:bp,envmap_pars_fragment:Tp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Fp,envmap_vertex:Ap,fog_vertex:Ep,fog_pars_vertex:Rp,fog_fragment:Cp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Np,lights_pars_begin:Up,lights_toon_fragment:Op,lights_toon_pars_fragment:Bp,lights_phong_fragment:zp,lights_phong_pars_fragment:Gp,lights_physical_fragment:kp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Hp,lights_fragment_maps:Wp,lights_fragment_end:Xp,lightprobes_pars_fragment:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Jp,logdepthbuf_vertex:$p,map_fragment:Kp,map_pars_fragment:Qp,map_particle_fragment:jp,map_particle_pars_fragment:em,metalnessmap_fragment:tm,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:om,morphtarget_vertex:am,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:fm,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:_m,opaque_fragment:xm,packing:ym,premultiplied_alpha_fragment:vm,project_vertex:Mm,dithering_fragment:Sm,dithering_pars_fragment:bm,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Em,shadowmap_vertex:Rm,shadowmask_pars_fragment:Cm,skinbase_vertex:Im,skinning_pars_vertex:Pm,skinning_vertex:Lm,skinnormal_vertex:Dm,specularmap_fragment:Nm,specularmap_pars_fragment:Um,tonemapping_fragment:Fm,tonemapping_pars_fragment:Om,transmission_fragment:Bm,transmission_pars_fragment:zm,uv_pars_fragment:Gm,uv_pars_vertex:km,uv_vertex:Vm,worldpos_vertex:Hm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:Jm,depth_vert:$m,depth_frag:Km,distance_vert:Qm,distance_frag:jm,equirect_vert:e0,equirect_frag:t0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:o0,meshlambert_frag:a0,meshmatcap_vert:l0,meshmatcap_frag:c0,meshnormal_vert:h0,meshnormal_frag:u0,meshphong_vert:f0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:_0,points_vert:x0,points_frag:y0,shadow_vert:v0,shadow_frag:M0,sprite_vert:S0,sprite_frag:b0},bo=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:ws});r.uniforms.tEquirect.value=t;let o=new Ct(s,r),a=t.minFilter;return t.minFilter===Es&&(t.minFilter=Jn),new dr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Rl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dr(1,10,null),this._boxMesh=new Ct(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Zi||e.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cl(i,e,t){return new bo(i,{minFilter:Es,generateMipmaps:e,type:yi,colorSpace:Dr,depthBuffer:t})}function _r(i,e,t){return new ui({name:i,uniforms:e,vertexShader:$t.cube_vert,fragmentShader:t,side:Rn,blending:ws,depthTest:!1,depthWrite:!1})}function Gu(i){return _r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ku(i){return _r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var T0=256,Vu=256,w0=512,jc=class{constructor(e){this._cubeMapGenerator=new Rl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Tl(6/r),16),T0),a=Math.min(2*o,Vu),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Cl(o,!1,!1),n.texture.minFilter=Jn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=A0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Zi||e.mapping===cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tl(s),Vu),w0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function A0(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var gt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Ui={basic:{uniforms:qn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:qn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:qn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:qn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:qn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:qn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:qn([gt.points,gt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:qn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:qn([gt.common,gt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:qn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:qn([gt.sprite,gt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:qn([gt.common,gt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:qn([gt.lights,gt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Ui.physical={uniforms:qn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Al={r:0,b:0,g:0},E0=new Yt,cf=new Ht;cf.set(-1,0,0,0,1,0,0,0,1);function R0(i,e,t,n,s,r){let o=new Nt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function S(I){let w=I.isScene===!0?I.background:null;if(w&&w.isTexture){let _=w.mapping;(_===Zi||_===cs||_===fo||_===po)&&I.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(I):w=e.get(w)}return w}function m(I){let w=I.background,_=d.get(I);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(I,_));let A=I.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==A){let G=w.image;if(!(G&&(w.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;g===null&&(g=new jc(i)),_.renderTarget=g.fromTexture(w,A,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function p(I){let w=!1,_=S(I);_===null?E(o,a):_&&_.isColor&&(E(_,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(I,w){let _=S(w);_&&_.isCubeTexture?(c===void 0&&(c=new Ct(new an(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Cs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,G,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cf),c.material.toneMapped=sn.getTransfer(_.colorSpace)!==un,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ct(new Nn(2,2),new ui({name:"BackgroundMaterial",uniforms:Cs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=sn.getTransfer(_.colorSpace)!==un,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function E(I,w){I.getRGB(Al,Yc(i)),t.buffers.color.setClear(Al.r,Al.g,Al.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(I,w=1){o.set(I),a=w,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,E(o,a)},render:p,addToRenderList:v,dispose:M}}function C0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(ee,re,ne,pe,be){let we=!1,ye=u(ee,pe,ne,re);r!==ye&&(r=ye,c(r.object)),we=d(ee,pe,ne,be),we&&g(ee,pe,ne,be),be!==null&&e.update(be,i.ELEMENT_ARRAY_BUFFER),(we||o)&&(o=!1,M(ee,re,ne,pe),be!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(be).buffer))}function l(){return i.createVertexArray()}function c(ee){return i.bindVertexArray(ee)}function h(ee){return i.deleteVertexArray(ee)}function u(ee,re,ne,pe){let be=pe.wireframe===!0,we=n[re.id];we===void 0&&(we={},n[re.id]=we);let ye=ee.isInstancedMesh===!0?ee.id:0,Re=we[ye];Re===void 0&&(Re={},we[ye]=Re);let R=Re[ne.id];R===void 0&&(R={},Re[ne.id]=R);let X=R[be];return X===void 0&&(X=f(l()),R[be]=X),X}function f(ee){let re=[],ne=[],pe=[];for(let be=0;be<t;be++)re[be]=0,ne[be]=0,pe[be]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:re,enabledAttributes:ne,attributeDivisors:pe,object:ee,attributes:{},index:null}}function d(ee,re,ne,pe){let be=r.attributes,we=re.attributes,ye=0,Re=ne.getAttributes();for(let R in Re)if(Re[R].location>=0){let ue=be[R],te=we[R];if(te===void 0&&(R==="instanceMatrix"&&ee.instanceMatrix&&(te=ee.instanceMatrix),R==="instanceColor"&&ee.instanceColor&&(te=ee.instanceColor)),ue===void 0||ue.attribute!==te||te&&ue.data!==te.data)return!0;ye++}return r.attributesNum!==ye||r.index!==pe}function g(ee,re,ne,pe){let be={},we=re.attributes,ye=0,Re=ne.getAttributes();for(let R in Re)if(Re[R].location>=0){let ue=we[R];ue===void 0&&(R==="instanceMatrix"&&ee.instanceMatrix&&(ue=ee.instanceMatrix),R==="instanceColor"&&ee.instanceColor&&(ue=ee.instanceColor));let te={};te.attribute=ue,ue&&ue.data&&(te.data=ue.data),be[R]=te,ye++}r.attributes=be,r.attributesNum=ye,r.index=pe}function S(){let ee=r.newAttributes;for(let re=0,ne=ee.length;re<ne;re++)ee[re]=0}function m(ee){p(ee,0)}function p(ee,re){let ne=r.newAttributes,pe=r.enabledAttributes,be=r.attributeDivisors;ne[ee]=1,pe[ee]===0&&(i.enableVertexAttribArray(ee),pe[ee]=1),be[ee]!==re&&(i.vertexAttribDivisor(ee,re),be[ee]=re)}function v(){let ee=r.newAttributes,re=r.enabledAttributes;for(let ne=0,pe=re.length;ne<pe;ne++)re[ne]!==ee[ne]&&(i.disableVertexAttribArray(ne),re[ne]=0)}function E(ee,re,ne,pe,be,we,ye){ye===!0?i.vertexAttribIPointer(ee,re,ne,be,we):i.vertexAttribPointer(ee,re,ne,pe,be,we)}function M(ee,re,ne,pe){S();let be=pe.attributes,we=ne.getAttributes(),ye=re.defaultAttributeValues;for(let Re in we){let R=we[Re];if(R.location>=0){let X=be[Re];if(X===void 0&&(Re==="instanceMatrix"&&ee.instanceMatrix&&(X=ee.instanceMatrix),Re==="instanceColor"&&ee.instanceColor&&(X=ee.instanceColor)),X!==void 0){let ue=X.normalized,te=X.itemSize,Ae=e.get(X);if(Ae===void 0)continue;let B=Ae.buffer,C=Ae.type,T=Ae.bytesPerElement,D=C===i.INT||C===i.UNSIGNED_INT||X.gpuType===Ga;if(X.isInterleavedBufferAttribute){let F=X.data,Q=F.isInterleavedBuffer===!0?F.stride:F.itemSize,ce=X.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let ve=0;ve<R.locationSize;ve++)p(R.location+ve,F.meshPerAttribute);ee.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ve=0;ve<R.locationSize;ve++)m(R.location+ve);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ve=0;ve<R.locationSize;ve++)E(R.location+ve,te/R.locationSize,C,ue,Q*T,(ce+te/R.locationSize*ve)*T,D)}else{if(X.isInstancedBufferAttribute){for(let F=0;F<R.locationSize;F++)p(R.location+F,X.meshPerAttribute);ee.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let F=0;F<R.locationSize;F++)m(R.location+F);i.bindBuffer(i.ARRAY_BUFFER,B);for(let F=0;F<R.locationSize;F++)E(R.location+F,te/R.locationSize,C,ue,te*T,te/R.locationSize*F*T,D)}}else if(ye!==void 0){let ue=ye[Re];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(R.location,ue);break;case 3:i.vertexAttrib3fv(R.location,ue);break;case 4:i.vertexAttrib4fv(R.location,ue);break;default:i.vertexAttrib1fv(R.location,ue)}}}}v()}function I(){G();for(let ee in n){let re=n[ee];for(let ne in re){let pe=re[ne];for(let be in pe){let we=pe[be];for(let ye in we)h(we[ye].object),delete we[ye];delete pe[be]}}delete n[ee]}}function w(ee){if(n[ee.id]===void 0)return;let re=n[ee.id];for(let ne in re){let pe=re[ne];for(let be in pe){let we=pe[be];for(let ye in we)h(we[ye].object),delete we[ye];delete pe[be]}}delete n[ee.id]}function _(ee){for(let re in n){let ne=n[re];for(let pe in ne){let be=ne[pe];if(be[ee.id]===void 0)continue;let we=be[ee.id];for(let ye in we)h(we[ye].object),delete we[ye];delete be[ee.id]}}}function A(ee){for(let re in n){let ne=n[re],pe=ee.isInstancedMesh===!0?ee.id:0,be=ne[pe];if(be!==void 0){for(let we in be){let ye=be[we];for(let Re in ye)h(ye[Re].object),delete ye[Re];delete be[we]}delete ne[pe],Object.keys(ne).length===0&&delete n[re]}}}function G(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:G,resetDefaultState:P,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:m,disableUnusedAttributes:v}}function I0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function P0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==vi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let A=_===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==jn&&_!==Kn&&!A&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:I,samples:w}}function L0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ii,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,S=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,E=v*4,M=p.clippingState||null;l.value=M,M=h(g,f,E,d);for(let I=0;I!==E;++I)M[I]=t[I];p.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let S=u!==null?u.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let p=d+S*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,M=d;E!==S;++E,M+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var Hu=256,D0=3,N0=20,hf=256,uf=16,U0=3,F0=new Y,O0=new Nt,Il=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=F0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(O0));let m=new dr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hu,Tl(e))}_fromTexture(e,t){e.mapping===Zi||e.mapping===cs?this._setSize(e.image.length===0?Hu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cl(e,!1,!1),n=Math.log2(e)-D0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=B0(),this._integrationMaterial=z0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/uf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-U0)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(hf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=G0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function B0(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hf}u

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
	`)}function z0(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uf}},`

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
	`)}function G0(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N0}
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
	`)}function k0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===fo||d===po)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let S=new bo(g.height);return S.fromEquirectangularTexture(i,f),e.set(f,S),f.addEventListener("dispose",c),a(S.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===fo||d===po,S=d===Zi||d===cs;if(g||S){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Il(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||S&&v&&l(v)?(n===null&&(n=new Il(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===fo?f.mapping=Zi:d===po&&(f.mapping=cs),f}function l(f){let d=0,g=6;for(let S=0;S<g;S++)f[S]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function V0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ei("WebGLRenderer: "+n+" extension not supported."),s}}}function H0(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function h(g){let S=g.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function u(g){let S=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=S!==null?S.count:m.count-1,E=m.count>=65535?rr:sr,M=new E(Math.ceil(v/3)*6,1),I=M.array;if(S!==null){let _=S.array;p=S.version;for(let A=0,G=0;A<v;A+=3){let P=_[A+0],ee=_[A+1],re=_[A+2];I[G++]=P,I[G++]=ee,I[G++]=ee,I[G++]=re,I[G++]=re,I[G++]=P}}else{p=m.version;for(let _=0,A=0;_<v;_+=3){let G=_+0,P=_+1,ee=_+2;I[A++]=G,I[A++]=P,I[A++]=P,I[A++]=ee,I[A++]=ee,I[A++]=G}}M.version=p;let w=r.get(g);w&&e.remove(w),r.set(g,M)}function f(g){let S=r.get(g);if(S){let m=g.index;m!==null&&S.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function W0(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let S=0;for(let m=0;m<d;m++)S+=f[m];t.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function q0(i,e,t){let n=new WeakMap,s=new gn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let G=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",G)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),S===!0&&(E=3);let M=a.attributes.position.count*E,I=1;M>e.maxTextureSize&&(I=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*I*4*u),_=new Or(w,M,I,u);_.type=Kn,_.needsUpdate=!0;let A=E*4;for(let P=0;P<u;P++){let ee=m[P],re=p[P],ne=v[P],pe=M*I*4*P;for(let be=0;be<ee.count;be++){let we=be*A;d===!0&&(s.fromBufferAttribute(ee,be),w[pe+we+0]=s.x,w[pe+we+1]=s.y,w[pe+we+2]=s.z,w[pe+we+3]=0),g===!0&&(s.fromBufferAttribute(re,be),w[pe+we+4]=s.x,w[pe+we+5]=s.y,w[pe+we+6]=s.z,w[pe+we+7]=0),S===!0&&(s.fromBufferAttribute(ne,be),w[pe+we+8]=s.x,w[pe+we+9]=s.y,w[pe+we+10]=s.z,w[pe+we+11]=ne.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new $e(M,I)},n.set(a,f),a.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Y0(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Z0={[Ec]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function J0(i,e,t,n,s,r){let o=new si(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new fn;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let u=new Ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ct(h,u),d=new co(-1,1,1,-1,0,1),g=null,S=null,m=!1,p,v=null,E=[],M=!1,I=performance.now();this.setSize=function(w,_){o.setSize(w,_),a!==null&&a.setSize(w,_),l!==null&&l.setSize(w,_);for(let A=0;A<E.length;A++){let G=E[A];G.setSize&&G.setSize(w,_)}},this.setEffects=function(w){E=w,M=E.length>0&&E[0].isRenderPass===!0;let _=o.width,A=o.height;E.length>0&&a===null&&(a=new si(_,A,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new si(_,A,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&E.some(P=>P.needsDepthTexture===!0);G!==(o.depthTexture!==null)&&(G===!0&&c===null&&(c=new Xi(_,A),r===!0&&(c.format=Di,c.type=Rs)),o.dispose(),o.depthTexture=G?c:null,o.resolveDepthBuffer=G,o.storeMultisampledDepthBuffer=G);for(let P=0;P<E.length;P++){let ee=E[P];ee.setSize&&ee.setSize(_,A),G&&ee.needsDepthTexture===!0&&ee.setDepthTexture&&ee.setDepthTexture(c)}},this.begin=function(w,_){if(m||w.toneMapping===Li&&E.length===0)return!1;if(v=_,_!==null){let A=_.width,G=_.height;(o.width!==A||o.height!==G)&&this.setSize(A,G)}return M===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=Li,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=p,m=!0;let _=performance.now(),A=(_-I)/1e3;I=_;let G=o,P=a;for(let ee=0;ee<E.length;ee++){let re=E[ee];re.enabled!==!1&&(re.render(w,P,G,A),re.needsSwap!==!1&&(G=P,P=P===a?l:a))}if(g!==w.outputColorSpace||S!==w.toneMapping){g=w.outputColorSpace,S=w.toneMapping,u.defines={},sn.getTransfer(g)===un&&(u.defines.SRGB_TRANSFER="");let ee=Z0[S];ee&&(u.defines[ee]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=G.texture,w.setRenderTarget(v),w.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ff=new $n,df=new Xi(1,1),pf=new Wr(1),mf=new Or,gf=new _a,_f=new Hr,Wu=[],Xu=[],qu=new Float32Array(16),Yu=new Float32Array(9),Zu=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ll(i,e){let t=Xu[e];t===void 0&&(t=new Int32Array(e),Xu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2fv(this.addr,e),Fn(t,e)}}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;i.uniform3fv(this.addr,e),Fn(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4fv(this.addr,e),Fn(t,e)}}function eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),Fn(t,n)}}function tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),Fn(t,n)}}function ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;qu.set(n),i.uniformMatrix4fv(this.addr,!1,qu),Fn(t,n)}}function ig(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2iv(this.addr,e),Fn(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;i.uniform3iv(this.addr,e),Fn(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4iv(this.addr,e),Fn(t,e)}}function ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2uiv(this.addr,e),Fn(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;i.uniform3uiv(this.addr,e),Fn(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4uiv(this.addr,e),Fn(t,e)}}function Dl(i){return i.version===0&&(i.compareFunction=Hc,i.needsUpdate=!0),i}function ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Dl(df):r=ff,t.setTexture2D(e||r,s)}function fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gf,s)}function dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dl(pf):r=_f,t.setTextureCube(e||r,s)}function pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mf,s)}function mg(i){switch(i){case 5126:return $0;case 35664:return K0;case 35665:return Q0;case 35666:return j0;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return og;case 5125:return ag;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,e){i.uniform1fv(this.addr,e)}function _g(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function xg(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function yg(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function vg(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mg(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sg(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bg(i,e){i.uniform1iv(this.addr,e)}function Tg(i,e){i.uniform2iv(this.addr,e)}function wg(i,e){i.uniform3iv(this.addr,e)}function Ag(i,e){i.uniform4iv(this.addr,e)}function Eg(i,e){i.uniform1uiv(this.addr,e)}function Rg(i,e){i.uniform2uiv(this.addr,e)}function Cg(i,e){i.uniform3uiv(this.addr,e)}function Ig(i,e){i.uniform4uiv(this.addr,e)}function Pg(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Dl(df):o=ff;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Lg(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gf,r[o])}function Dg(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Dl(pf):o=_f;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Ng(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mf,r[o])}function Ug(i){switch(i){case 5126:return gg;case 35664:return _g;case 35665:return xg;case 35666:return yg;case 35674:return vg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return bg;case 35667:case 35671:return Tg;case 35668:case 35672:return wg;case 35669:case 35673:return Ag;case 5125:return Eg;case 36294:return Rg;case 36295:return Cg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}var eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mg(t.type)}},th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ug(t.type)}},nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Ju(i,e){i.seq.push(e),i.map[e.id]=e}function Fg(i,e,t){let n=i.name,s=n.length;for(Kc.lastIndex=0;;){let r=Kc.exec(n),o=Kc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ju(t,c===void 0?new eh(a,i,e):new th(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new nh(a),Ju(t,u)),t=u}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Fg(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function $u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Og=37297,Bg=0;function zg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ku=new Ht;function Gg(i){sn._getMatrix(Ku,sn.workingColorSpace,i);let e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(sn.getTransfer(i)){case Nr:return[e,"LinearTransferOETF"];case un:return[e,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+zg(i.getShaderSource(e),a)}else return r}function kg(i,e){let t=Gg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vg={[Ec]:"Linear",[Rc]:"Reinhard",[Cc]:"Cineon",[uo]:"ACESFilmic",[Pc]:"AgX",[Lc]:"Neutral",[Ic]:"Custom"};function Hg(i,e){let t=Vg[e];return t===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new Y;function Wg(){sn.getLuminanceCoefficients(El);let i=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function qg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function So(i){return i!==""}function ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ef(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(Zg,Jg)}function Jg(i,e){let t=$t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ih(t)}var $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(i){return i.replace($g,Kg)}function Kg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Qg={[ho]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function jg(i){return Qg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e_={[cs]:"ENVMAP_MODE_REFRACTION"};function t_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":e_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n_={[Ac]:"ENVMAP_BLENDING_MULTIPLY",[pu]:"ENVMAP_BLENDING_MIX",[mu]:"ENVMAP_BLENDING_ADD"};function i_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":n_[i.combine]||"ENVMAP_BLENDING_NONE"}function s_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=jg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=t_(t),u=i_(t),f=Xg(t),d=qg(r),g=s.createProgram(),S,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(So).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(So).join(`
`),m.length>0&&(m+=`
`)):(S=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),m=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?$t.tonemapping_pars_fragment:"",t.toneMapping!==Li?Hg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,kg("linearToOutputTexel",t.outputColorSpace),Wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),o=ih(o),o=ju(o,t),o=ef(o,t),a=ih(a),a=ju(a,t),a=ef(a,t),o=tf(o),a=tf(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+S+o,E=p+m+a,M=$u(s,s.VERTEX_SHADER,v),I=$u(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,I),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(P){if(i.debug.checkShaderErrors){let ee=s.getProgramInfoLog(g)||"",re=s.getShaderInfoLog(M)||"",ne=s.getShaderInfoLog(I)||"",pe=ee.trim(),be=re.trim(),we=ne.trim(),ye=!0,Re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(ye=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,I);else{let R=Qu(s,M,"vertex"),X=Qu(s,I,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+pe+`
`+R+`
`+X)}else pe!==""?Gt("WebGLProgram: Program Info Log:",pe):(be===""||we==="")&&(Re=!1);Re&&(P.diagnostics={runnable:ye,programLog:pe,vertexShader:{log:be,prefix:S},fragmentShader:{log:we,prefix:m}})}s.deleteShader(M),s.deleteShader(I),_=new gr(s,g),A=Yg(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(g,Og)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=I,this}var r_=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rh(e),t.set(e,n)),n}},rh=class{constructor(e){this.id=r_++,this.code=e,this.usedTimes=0}};function o_(i){return i===hs||i===yo||i===vo}function a_(i,e,t,n,s,r){let o=new Br,a=new sh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,A,G,P,ee,re){let ne=P.fog,pe=ee.geometry,be=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,we=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ye=e.get(_.envMap||be,we),Re=f[_.type],R=n.precision;_.precision!==null&&(R=n.getMaxPrecision(_.precision),R!==_.precision&&Gt("WebGLProgram.getParameters:",_.precision,"not supported, using",R,"instead."));let X=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,ue=X!==void 0?X.length:0,te=0;pe.morphAttributes.position!==void 0&&(te=1),pe.morphAttributes.normal!==void 0&&(te=2),pe.morphAttributes.color!==void 0&&(te=3);let Ae,B,C,T;if(Re){let ut=Ui[Re];Ae=ut.vertexShader,B=ut.fragmentShader}else{Ae=_.vertexShader,B=_.fragmentShader;let ut=a.getVertexShaderStage(_),Dt=a.getFragmentShaderStage(_);a.update(_,ut,Dt),C=ut.id,T=Dt.id}let D=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),Q=ee.isInstancedMesh===!0,ce=ee.isBatchedMesh===!0,ve=!!_.map,oe=!!_.matcap,Se=!!ye,j=Se&&ye.isPMREMTexture===!0,le=!!_.aoMap,J=!!_.lightMap,_e=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,Ue=!!_.displacementMap,Ee=!!_.emissiveMap,Qe=!!_.metalnessMap,ct=!!_.roughnessMap,_t=_.anisotropy>0,$=_.clearcoat>0,Rt=_.diffuseRoughness>0,At=_.dispersion>0,qt=_.retroreflectivity>0,je=_.iridescence>0,Zt=_.sheen>0,Tt=_.transmission>0,Et=_t&&!!_.anisotropyMap,N=$&&!!_.clearcoatMap,b=$&&!!_.clearcoatNormalMap,Me=$&&!!_.clearcoatRoughnessMap,Ye=Rt&&!!_.diffuseRoughnessMap,Be=je&&!!_.iridescenceMap,ot=je&&!!_.iridescenceThicknessMap,et=Zt&&!!_.sheenColorMap,Fe=Zt&&!!_.sheenRoughnessMap,Ie=!!_.specularMap,Ke=!!_.specularColorMap,xt=!!_.specularIntensityMap,Z=Tt&&!!_.transmissionMap,Le=Tt&&!!_.thicknessMap,We=!!_.gradientMap,it=!!_.alphaMap,lt=_.alphaTest>0,ht=!!_.alphaHash,It=!!_.extensions,Xe=Li;_.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let kt=j?ye.isCompressedCubeTexture?ye.image[0].mipmaps:ye.mipmaps:null,Mt={shaderID:Re,shaderType:_.type,shaderName:_.name,vertexShader:Ae,fragmentShader:B,defines:_.defines,customVertexShaderID:C,customFragmentShaderID:T,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:R,batching:ce,batchingColor:ce&&ee._colorsTexture!==null,instancing:Q,instancingColor:Q&&ee.instanceColor!==null,instancingMorph:Q&&ee.morphTexture!==null,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:sn.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ve,matcap:oe,envMap:Se,envMapMode:Se&&ye.mapping,envMapPMREM:j,envMapMaxLod:j?kt.length-1:null,envMapSize:j?kt[0].width:null,aoMap:le,lightMap:J,bumpMap:_e,normalMap:me,displacementMap:Ue,emissiveMap:Ee,normalMapObjectSpace:me&&_.normalMapType===xu,normalMapTangentSpace:me&&_.normalMapType===bl,packedNormalMap:me&&_.normalMapType===bl&&o_(_.normalMap.format),metalnessMap:Qe,roughnessMap:ct,anisotropy:_t,anisotropyMap:Et,clearcoat:$,clearcoatMap:N,clearcoatNormalMap:b,clearcoatRoughnessMap:Me,diffuseRoughness:Rt,diffuseRoughnessMap:Ye,dispersion:At,retroreflection:qt,iridescence:je,iridescenceMap:Be,iridescenceThicknessMap:ot,sheen:Zt,sheenColorMap:et,sheenRoughnessMap:Fe,specularMap:Ie,specularColorMap:Ke,specularIntensityMap:xt,transmission:Tt,transmissionMap:Z,thicknessMap:Le,gradientMap:We,opaque:_.transparent===!1&&_.blending===ls&&_.alphaToCoverage===!1,alphaMap:it,alphaTest:lt,alphaHash:ht,combine:_.combine,mapUv:ve&&d(_.map.channel),aoMapUv:le&&d(_.aoMap.channel),lightMapUv:J&&d(_.lightMap.channel),bumpMapUv:_e&&d(_.bumpMap.channel),normalMapUv:me&&d(_.normalMap.channel),displacementMapUv:Ue&&d(_.displacementMap.channel),emissiveMapUv:Ee&&d(_.emissiveMap.channel),metalnessMapUv:Qe&&d(_.metalnessMap.channel),roughnessMapUv:ct&&d(_.roughnessMap.channel),anisotropyMapUv:Et&&d(_.anisotropyMap.channel),clearcoatMapUv:N&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ye&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Be&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:et&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&d(_.sheenRoughnessMap.channel),specularMapUv:Ie&&d(_.specularMap.channel),specularColorMapUv:Ke&&d(_.specularColorMap.channel),specularIntensityMapUv:xt&&d(_.specularIntensityMap.channel),transmissionMapUv:Z&&d(_.transmissionMap.channel),thicknessMapUv:Le&&d(_.thicknessMap.channel),alphaMapUv:it&&d(_.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(me||_t),vertexNormals:!!pe.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!pe.attributes.uv&&(ve||it),fog:!!ne,useFog:_.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||pe.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:F,skinning:ee.isSkinnedMesh===!0,hasPositionAttribute:pe.attributes.position!==void 0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:te,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:re.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:ve&&_.map.isVideoTexture===!0&&sn.getTransfer(_.map.colorSpace)===un,decodeVideoTextureEmissive:Ee&&_.emissiveMap.isVideoTexture===!0&&sn.getTransfer(_.emissiveMap.colorSpace)===un,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Lt,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:It&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&_.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function S(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let G in _.defines)A.push(G),A.push(_.defines[G]);return _.isRawShaderMaterial===!1&&(m(A,_),p(A,_)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function p(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let A=f[_.type],G;if(A){let P=Ui[A];G=Ou.clone(P.uniforms)}else G=_.uniforms;return G}function E(_,A){let G=h.get(A);return G!==void 0?++G.usedTimes:(G=new s_(i,A,_,s),c.push(G),h.set(A,G)),G}function M(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function I(_){a.remove(_)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:I,programs:c,dispose:w}}function l_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function c_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,S,m,p){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:S,renderOrder:f.renderOrder,z:m,group:p},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=o(f),v.groupOrder=S,v.renderOrder=f.renderOrder,v.z=m,v.group=p),e++,v}function l(f,d,g,S,m,p,v){v.reversedDepth===!0&&(m=-m);let E=a(f,d,g,S,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(f,d,g,S,m,p){let v=a(f,d,g,S,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||c_),n.length>1&&n.sort(d||sf),s.length>1&&s.sort(d||sf)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function h_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new rf,i.set(n,[o])):s>=r.length?(o=new rf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function u_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new Nt};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":t={color:new Nt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function f_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var d_=0;function p_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function m_(i){let e=new u_,t=f_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Yt,o=new Yt;function a(c){let h=0,u=0,f=0,d=0,g=0,S=0,m=0,p=0,v=0,E=0,M=0,I=0,w=0,_=0,A=0,G=0;c.sort(p_);for(let ee=0,re=c.length;ee<re;ee++){let ne=c[ee],pe=ne.color,be=ne.intensity,we=ne.distance,ye=null;if(ne.shadow&&ne.shadow.map&&(ne.shadow.map.texture.format===hs?ye=ne.shadow.map.texture:ye=ne.shadow.map.depthTexture||ne.shadow.map.texture),ne.isAmbientLight)h+=pe.r*be,u+=pe.g*be,f+=pe.b*be;else if(ne.isSunLight){let Re=e.get(ne);if(Re.color.copy(ne.color).multiplyScalar(ne.intensity),ne.castShadow){let R=ne.shadow,X=t.get(ne);X.shadowIntensity=R.intensity,X.shadowBias=R.bias,X.shadowNormalBias=R.normalBias,X.shadowRadius=R.radius,X.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),n.sunShadow[g]=X,n.sunShadowMap[g]=ye;let ue=R.getViewportCount();for(let te=0;te<ue;te++)n.sunShadowMatrix[S+te]=R.getMatrix(te),n.sunShadowCascade[S+te]=R._cascadeData[te];S+=ue,g++}n.sun[d]=Re,d++}else if(ne.isDirectionalLight){let Re=e.get(ne);if(Re.color.copy(ne.color).multiplyScalar(ne.intensity),ne.castShadow){let R=ne.shadow,X=t.get(ne);X.shadowIntensity=R.intensity,X.shadowBias=R.bias,X.shadowNormalBias=R.normalBias,X.shadowRadius=R.radius,X.shadowMapSize=R.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=ye,n.directionalShadowMatrix[m]=ne.shadow.matrix,I++}n.directional[m]=Re,m++}else if(ne.isSpotLight){let Re=e.get(ne);Re.position.setFromMatrixPosition(ne.matrixWorld),Re.color.copy(pe).multiplyScalar(be),Re.distance=we,Re.coneCos=Math.cos(ne.angle),Re.penumbraCos=Math.cos(ne.angle*(1-ne.penumbra)),Re.decay=ne.decay,n.spot[v]=Re;let R=ne.shadow;if(ne.map&&(n.spotLightMap[A]=ne.map,A++,R.updateMatrices(ne),ne.castShadow&&G++),n.spotLightMatrix[v]=R.matrix,ne.castShadow){let X=t.get(ne);X.shadowIntensity=R.intensity,X.shadowBias=R.bias,X.shadowNormalBias=R.normalBias,X.shadowRadius=R.radius,X.shadowMapSize=R.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=ye,_++}v++}else if(ne.isRectAreaLight){let Re=e.get(ne);Re.color.copy(pe).multiplyScalar(be),Re.halfWidth.set(ne.width*.5,0,0),Re.halfHeight.set(0,ne.height*.5,0),n.rectArea[E]=Re,E++}else if(ne.isPointLight){let Re=e.get(ne);if(Re.color.copy(ne.color).multiplyScalar(ne.intensity),Re.distance=ne.distance,Re.decay=ne.decay,ne.castShadow){let R=ne.shadow,X=t.get(ne);X.shadowIntensity=R.intensity,X.shadowBias=R.bias,X.shadowNormalBias=R.normalBias,X.shadowRadius=R.radius,X.shadowMapSize=R.mapSize,X.shadowCameraNear=R.camera.near,X.shadowCameraFar=R.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=ye,n.pointShadowMatrix[p]=ne.shadow.matrix,w++}n.point[p]=Re,p++}else if(ne.isHemisphereLight){let Re=e.get(ne);Re.skyColor.copy(ne.color).multiplyScalar(be),Re.groundColor.copy(ne.groundColor).multiplyScalar(be),n.hemi[M]=Re,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==E||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==I||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=E,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-G,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=G,P.sunLength=d,P.directionalLength=m,P.pointLength=p,P.spotLength=v,P.rectAreaLength=E,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=I,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=A,n.version=d_++)}function l(c,h){let u=0,f=0,d=0,g=0,S=0,m=0,p=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let M=c[v];if(M.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),f++}else if(M.isSpotLight){let I=n.spot[g];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let I=n.rectArea[S];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function of(i){let e=new m_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function g_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new of(i),e.set(s,[a])):r>=o.length?(a=new of(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`,y_=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],v_=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],af=new Yt,Mo=new Y,Qc=new Y;function M_(i,e,t){let n=new es,s=new $e,r=new $e,o=new gn,a=new wa,l=new Aa,c={},h=t.maxTextureSize,u={[as]:Rn,[Rn]:as,[Lt]:Lt},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:__,fragmentShader:x_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new fn;g.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ct(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let p=this.type;this.render=function(w,_,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Jh&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ho);let G=i.getRenderTarget(),P=i.getActiveCubeFace(),ee=i.getActiveMipmapLevel(),re=i.state;re.setBlending(ws),re.buffers.depth.getReversed()===!0?re.buffers.color.setClear(0,0,0,0):re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);let ne=p!==this.type;ne&&_.traverse(function(pe){pe.material&&(Array.isArray(pe.material)?pe.material.forEach(be=>be.needsUpdate=!0):pe.material.needsUpdate=!0)});for(let pe=0,be=w.length;pe<be;pe++){let we=w[pe],ye=we.shadow;if(ye===void 0){Gt("WebGLShadowMap:",we,"has no shadow.");continue}if(ye.autoUpdate===!1&&ye.needsUpdate===!1)continue;s.copy(ye.mapSize);let Re=ye.getFrameExtents();s.multiply(Re),r.copy(ye.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Re.x),s.x=r.x*Re.x,ye.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Re.y),s.y=r.y*Re.y,ye.mapSize.y=r.y));let R=i.state.buffers.depth.getReversed();if(ye.camera._reversedDepth=R,ye.map===null||ne===!0){if(ye.map!==null&&(ye.map.depthTexture!==null&&(ye.map.depthTexture.dispose(),ye.map.depthTexture=null),ye.map.dispose()),this.type===pr){if(we.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ye.map=new si(s.x,s.y,{format:hs,type:yi,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),ye.map.texture.name=we.name+".shadowMap",ye.map.depthTexture=new Xi(s.x,s.y,Kn),ye.map.depthTexture.name=we.name+".shadowMapDepth",ye.map.depthTexture.format=Ci,ye.map.depthTexture.compareFunction=null,ye.map.depthTexture.minFilter=An,ye.map.depthTexture.magFilter=An}else we.isPointLight?(ye.map=new bo(s.x),ye.map.depthTexture=new Wr(s.x,xi)):(ye.map=new si(s.x,s.y),ye.map.depthTexture=new Xi(s.x,s.y,xi)),ye.map.depthTexture.name=we.name+".shadowMap",ye.map.depthTexture.format=Ci,this.type===ho?(ye.map.depthTexture.compareFunction=R?Vc:kc,ye.map.depthTexture.minFilter=Jn,ye.map.depthTexture.magFilter=Jn):(ye.map.depthTexture.compareFunction=null,ye.map.depthTexture.minFilter=An,ye.map.depthTexture.magFilter=An);ye.camera.updateProjectionMatrix()}ye.map.isWebGLCubeRenderTarget!==!0&&(ye.map.width!==s.x||ye.map.height!==s.y)&&ye.map.setSize(s.x,s.y);let X=ye.map.isWebGLCubeRenderTarget?6:ye.getViewportCount();we.isPointLight!==!0&&ye.updateMatrices(we,A);let ue=(ye.camera.layers.mask&4294967294)!==0?ye.camera.layers:A.layers;for(let te=0;te<X;te++){let Ae=ye.getCamera(te);if(we.isPointLight){let B=ye.camera,C=ye.matrix,T=we.distance||B.far;T!==B.far&&(B.far=T,B.updateProjectionMatrix()),Mo.setFromMatrixPosition(we.matrixWorld),B.position.copy(Mo),Qc.copy(B.position),Qc.add(y_[te]),B.up.copy(v_[te]),B.lookAt(Qc),B.updateMatrixWorld(),C.makeTranslation(-Mo.x,-Mo.y,-Mo.z),af.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ye._frustum.setFromProjectionMatrix(af,B.coordinateSystem,B.reversedDepth)}if(ye.map.isWebGLCubeRenderTarget)i.setRenderTarget(ye.map,te),i.clear();else{te===0&&(i.setRenderTarget(ye.map),i.clear());let B=ye.getViewport(te);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),re.viewport(o)}n=ye.getFrustum(te),M(_,A,Ae,we,ue,this.type)}ye.isPointLightShadow!==!0&&this.type===pr&&v(ye,A),ye.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(G,P,ee)};function v(w,_){let A=e.update(S);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new si(s.x,s.y,{format:hs,type:yi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,A,f,S,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,A,d,S,null)}function E(w,_,A,G){let P=null,ee=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(ee!==void 0)P=ee;else if(P=A.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let re=P.uuid,ne=_.uuid,pe=c[re];pe===void 0&&(pe={},c[re]=pe);let be=pe[ne];be===void 0&&(be=P.clone(),pe[ne]=be,_.addEventListener("dispose",I)),P=be}if(P.visible=_.visible,P.wireframe=_.wireframe,G===pr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let re=i.properties.get(P);re.light=A}return P}function M(w,_,A,G,P,ee){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&ee===pr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let pe=e.update(w),be=w.material;if(Array.isArray(be)){let we=pe.groups;for(let ye=0,Re=we.length;ye<Re;ye++){let R=we[ye],X=be[R.materialIndex];if(X&&X.visible){let ue=E(w,X,G,ee);w.onBeforeShadow(i,w,_,A,pe,ue,R),i.renderBufferDirect(A,null,pe,ue,w,R),w.onAfterShadow(i,w,_,A,pe,ue,R)}}}else if(be.visible){let we=E(w,be,G,ee);w.onBeforeShadow(i,w,_,A,pe,we,null),i.renderBufferDirect(A,null,pe,we,w,null),w.onAfterShadow(i,w,_,A,pe,we,null)}}let ne=w.children;for(let pe=0,be=ne.length;pe<be;pe++)M(ne[pe],_,A,G,P,ee)}function I(w){w.target.removeEventListener("dispose",I);for(let A in c){let G=c[A],P=w.target.uuid;P in G&&(G[P].dispose(),delete G[P])}}}function S_(i,e){function t(){let Z=!1,Le=new gn,We=null,it=new gn(0,0,0,0);return{setMask:function(lt){We!==lt&&!Z&&(i.colorMask(lt,lt,lt,lt),We=lt)},setLocked:function(lt){Z=lt},setClear:function(lt,ht,It,Xe,kt){kt===!0&&(lt*=Xe,ht*=Xe,It*=Xe),Le.set(lt,ht,It,Xe),it.equals(Le)===!1&&(i.clearColor(lt,ht,It,Xe),it.copy(Le))},reset:function(){Z=!1,We=null,it.set(-1,0,0,0)}}}function n(){let Z=!1,Le=!1,We=null,it=null,lt=null;return{setReversed:function(ht){if(Le!==ht){let It=e.get("EXT_clip_control");ht?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),Le=ht;let Xe=lt;lt=null,this.setClear(Xe)}},getReversed:function(){return Le},setTest:function(ht){ht?F(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(ht){We!==ht&&!Z&&(i.depthMask(ht),We=ht)},setFunc:function(ht){if(Le&&(ht=Ru[ht]),it!==ht){switch(ht){case ra:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=ht}},setLocked:function(ht){Z=ht},setClear:function(ht){lt!==ht&&(lt=ht,Le&&(ht=1-ht),i.clearDepth(ht))},reset:function(){Z=!1,We=null,it=null,lt=null,Le=!1}}}function s(){let Z=!1,Le=null,We=null,it=null,lt=null,ht=null,It=null,Xe=null,kt=null;return{setTest:function(Mt){Z||(Mt?F(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(Mt){Le!==Mt&&!Z&&(i.stencilMask(Mt),Le=Mt)},setFunc:function(Mt,ut,Dt){(We!==Mt||it!==ut||lt!==Dt)&&(i.stencilFunc(Mt,ut,Dt),We=Mt,it=ut,lt=Dt)},setOp:function(Mt,ut,Dt){(ht!==Mt||It!==ut||Xe!==Dt)&&(i.stencilOp(Mt,ut,Dt),ht=Mt,It=ut,Xe=Dt)},setLocked:function(Mt){Z=Mt},setClear:function(Mt){kt!==Mt&&(i.clearStencil(Mt),kt=Mt)},reset:function(){Z=!1,Le=null,We=null,it=null,lt=null,ht=null,It=null,Xe=null,kt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],S=null,m=!1,p=null,v=null,E=null,M=null,I=null,w=null,_=null,A=new Nt(0,0,0),G=0,P=!1,ee=null,re=null,ne=null,pe=null,be=null,we=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ye=!1,Re=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(Re=parseFloat(/^WebGL (\d)/.exec(R)[1]),ye=Re>=1):R.indexOf("OpenGL ES")!==-1&&(Re=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),ye=Re>=2);let X=null,ue={},te=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),B=new gn().fromArray(te),C=new gn().fromArray(Ae);function T(Z,Le,We,it){let lt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(Z,ht),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<We;It++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(Le,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(Le+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return ht}let D={};D[i.TEXTURE_2D]=T(i.TEXTURE_2D,i.TEXTURE_2D,1),D[i.TEXTURE_CUBE_MAP]=T(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[i.TEXTURE_2D_ARRAY]=T(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),D[i.TEXTURE_3D]=T(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(Ks),me(!1),Ue(Mc),F(i.CULL_FACE),J(ws);function F(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function Q(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function ce(Z,Le){return Z===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Le&&f[i.READ_FRAMEBUFFER]===Le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Le),f[i.DRAW_FRAMEBUFFER]=Le,f[i.READ_FRAMEBUFFER]=Le,!0):f[Z]===Le?!1:(i.bindFramebuffer(Z,Le),f[Z]=Le,!0)}function ve(Z){return Z===i.FRAMEBUFFER&&(Z=i.DRAW_FRAMEBUFFER),f[Z]||null}function oe(Z,Le){let We=g,it=!1;if(Z){We=d.get(Le),We===void 0&&(We=[],d.set(Le,We));let lt=Z.textures;if(We.length!==lt.length||We[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,It=lt.length;ht<It;ht++)We[ht]=i.COLOR_ATTACHMENT0+ht;We.length=lt.length,it=!0}}else We[0]!==i.BACK&&(We[0]=i.BACK,it=!0);it&&i.drawBuffers(We)}function Se(Z){return S!==Z?(i.useProgram(Z),S=Z,!0):!1}let j={[As]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[Qh]:i.FUNC_REVERSE_SUBTRACT};j[jh]=i.MIN,j[eu]=i.MAX;let le={[tu]:i.ZERO,[nu]:i.ONE,[iu]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[cu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[ru]:i.DST_ALPHA,[su]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[lu]:i.ONE_MINUS_DST_COLOR,[ou]:i.ONE_MINUS_DST_ALPHA,[hu]:i.CONSTANT_COLOR,[uu]:i.ONE_MINUS_CONSTANT_COLOR,[fu]:i.CONSTANT_ALPHA,[du]:i.ONE_MINUS_CONSTANT_ALPHA};function J(Z,Le,We,it,lt,ht,It,Xe,kt,Mt){if(Z===ws){m===!0&&(Q(i.BLEND),m=!1);return}if(m===!1&&(F(i.BLEND),m=!0),Z!==$h){if(Z!==p||Mt!==P){if((v!==As||I!==As)&&(i.blendEquation(i.FUNC_ADD),v=As,I=As),Mt)switch(Z){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",Z);break}else switch(Z){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",Z);break}E=null,M=null,w=null,_=null,A.set(0,0,0),G=0,p=Z,P=Mt}return}lt=lt||Le,ht=ht||We,It=It||it,(Le!==v||lt!==I)&&(i.blendEquationSeparate(j[Le],j[lt]),v=Le,I=lt),(We!==E||it!==M||ht!==w||It!==_)&&(i.blendFuncSeparate(le[We],le[it],le[ht],le[It]),E=We,M=it,w=ht,_=It),(Xe.equals(A)===!1||kt!==G)&&(i.blendColor(Xe.r,Xe.g,Xe.b,kt),A.copy(Xe),G=kt),p=Z,P=!1}function _e(Z,Le){Z.side===Lt?Q(i.CULL_FACE):F(i.CULL_FACE);let We=Z.side===Rn;Le&&(We=!We),me(We),Z.blending===ls&&Z.transparent===!1?J(ws):J(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let it=Z.stencilWrite;a.setTest(it),it&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Qe(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(Z){ee!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),ee=Z)}function Ue(Z){Z!==Yh?(F(i.CULL_FACE),Z!==re&&(Z===Mc?i.cullFace(i.BACK):Z===Zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),re=Z}function Ee(Z){Z!==ne&&(ye&&i.lineWidth(Z),ne=Z)}function Qe(Z,Le,We){Z?(F(i.POLYGON_OFFSET_FILL),(pe!==Le||be!==We)&&(pe=Le,be=We,o.getReversed()&&(Le=-Le,We=-We),i.polygonOffset(Le,We))):Q(i.POLYGON_OFFSET_FILL)}function ct(Z){Z?F(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function _t(Z){Z===void 0&&(Z=i.TEXTURE0+we-1),X!==Z&&(i.activeTexture(Z),X=Z)}function $(Z,Le,We){We===void 0&&(X===null?We=i.TEXTURE0+we-1:We=X);let it=ue[We];it===void 0&&(it={type:void 0,texture:void 0},ue[We]=it),(it.type!==Z||it.texture!==Le)&&(X!==We&&(i.activeTexture(We),X=We),i.bindTexture(Z,Le||D[Z]),it.type=Z,it.texture=Le)}function Rt(){let Z=ue[X];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function je(){try{i.texSubImage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function Zt(){try{i.texSubImage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function N(){try{i.texStorage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function b(){try{i.texStorage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function Me(){try{i.texImage2D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function Ye(){try{i.texImage3D(...arguments)}catch(Z){Ot("WebGLState:",Z)}}function Be(Z){return u[Z]!==void 0?u[Z]:i.getParameter(Z)}function ot(Z,Le){u[Z]!==Le&&(i.pixelStorei(Z,Le),u[Z]=Le)}function et(Z){B.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),B.copy(Z))}function Fe(Z){C.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),C.copy(Z))}function Ie(Z,Le){let We=c.get(Le);We===void 0&&(We=new WeakMap,c.set(Le,We));let it=We.get(Z);it===void 0&&(it=i.getUniformBlockIndex(Le,Z.name),i.uniformBlockBinding(Le,it,it),We.set(Z,it))}function Ke(Z,Le,We){let lt=c.get(Le).get(Z);l[lt]!==We&&(i.bindBufferBase(i.UNIFORM_BUFFER,lt,We),l[lt]=We)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,ue={},f={},l={},d=new WeakMap,g=[],S=null,m=!1,p=null,v=null,E=null,M=null,I=null,w=null,_=null,A=new Nt(0,0,0),G=0,P=!1,ee=null,re=null,ne=null,pe=null,be=null,B.set(0,0,i.canvas.width,i.canvas.height),C.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:Q,bindFramebuffer:ce,getBoundFramebuffer:ve,drawBuffers:oe,useProgram:Se,setBlending:J,setMaterial:_e,setFlipSided:me,setCullFace:Ue,setLineWidth:Ee,setPolygonOffset:Qe,setScissorTest:ct,activeTexture:_t,bindTexture:$,unbindTexture:Rt,compressedTexImage2D:At,compressedTexImage3D:qt,texImage2D:Me,texImage3D:Ye,pixelStorei:ot,getParameter:Be,updateUBOMapping:Ie,uniformBlockBinding:Ke,texStorage2D:N,texStorage3D:b,texSubImage2D:je,texSubImage3D:Zt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Et,scissor:et,viewport:Fe,reset:xt}}function b_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,S=new FinalizationRegistry(N=>g.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,b){return m?new OffscreenCanvas(N,b):Ur("canvas")}function v(N,b,Me){let Ye=1,Be=Et(N);if((Be.width>Me||Be.height>Me)&&(Ye=Me/Math.max(Be.width,Be.height)),Ye<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ot=Math.floor(Ye*Be.width),et=Math.floor(Ye*Be.height);f===void 0&&(f=p(ot,et));let Fe=b?p(ot,et):f;return Fe.width=ot,Fe.height=et,Fe.getContext("2d").drawImage(N,0,0,ot,et),Gt("WebGLRenderer: Texture has been resized from ("+Be.width+"x"+Be.height+") to ("+ot+"x"+et+")."),Fe}else return"data"in N&&Gt("WebGLRenderer: Image in DataTexture is too big ("+Be.width+"x"+Be.height+")."),N;return N}function E(N){return N.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){i.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,b,Me,Ye,Be,ot=!1){if(N!==null){if(i[N]!==void 0)return i[N];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let et;Ye&&(et=e.get("EXT_texture_norm16"),et||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Fe=b;if(b===i.RED&&(Me===i.FLOAT&&(Fe=i.R32F),Me===i.HALF_FLOAT&&(Fe=i.R16F),Me===i.UNSIGNED_BYTE&&(Fe=i.R8),Me===i.UNSIGNED_SHORT&&et&&(Fe=et.R16_EXT),Me===i.SHORT&&et&&(Fe=et.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Fe=i.R8UI),Me===i.UNSIGNED_SHORT&&(Fe=i.R16UI),Me===i.UNSIGNED_INT&&(Fe=i.R32UI),Me===i.BYTE&&(Fe=i.R8I),Me===i.SHORT&&(Fe=i.R16I),Me===i.INT&&(Fe=i.R32I)),b===i.RG&&(Me===i.FLOAT&&(Fe=i.RG32F),Me===i.HALF_FLOAT&&(Fe=i.RG16F),Me===i.UNSIGNED_BYTE&&(Fe=i.RG8),Me===i.UNSIGNED_SHORT&&et&&(Fe=et.RG16_EXT),Me===i.SHORT&&et&&(Fe=et.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Fe=i.RG8UI),Me===i.UNSIGNED_SHORT&&(Fe=i.RG16UI),Me===i.UNSIGNED_INT&&(Fe=i.RG32UI),Me===i.BYTE&&(Fe=i.RG8I),Me===i.SHORT&&(Fe=i.RG16I),Me===i.INT&&(Fe=i.RG32I)),b===i.RGB_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Fe=i.RGB8UI),Me===i.UNSIGNED_SHORT&&(Fe=i.RGB16UI),Me===i.UNSIGNED_INT&&(Fe=i.RGB32UI),Me===i.BYTE&&(Fe=i.RGB8I),Me===i.SHORT&&(Fe=i.RGB16I),Me===i.INT&&(Fe=i.RGB32I)),b===i.RGBA_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Fe=i.RGBA8UI),Me===i.UNSIGNED_SHORT&&(Fe=i.RGBA16UI),Me===i.UNSIGNED_INT&&(Fe=i.RGBA32UI),Me===i.BYTE&&(Fe=i.RGBA8I),Me===i.SHORT&&(Fe=i.RGBA16I),Me===i.INT&&(Fe=i.RGBA32I)),b===i.RGB&&(Me===i.UNSIGNED_SHORT&&et&&(Fe=et.RGB16_EXT),Me===i.SHORT&&et&&(Fe=et.RGB16_SNORM_EXT),Me===i.UNSIGNED_INT_5_9_9_9_REV&&(Fe=i.RGB9_E5),Me===i.UNSIGNED_INT_10F_11F_11F_REV&&(Fe=i.R11F_G11F_B10F)),b===i.RGBA){let Ie=ot?Nr:sn.getTransfer(Be);Me===i.FLOAT&&(Fe=i.RGBA32F),Me===i.HALF_FLOAT&&(Fe=i.RGBA16F),Me===i.UNSIGNED_BYTE&&(Fe=Ie===un?i.SRGB8_ALPHA8:i.RGBA8),Me===i.UNSIGNED_SHORT&&et&&(Fe=et.RGBA16_EXT),Me===i.SHORT&&et&&(Fe=et.RGBA16_SNORM_EXT),Me===i.UNSIGNED_SHORT_4_4_4_4&&(Fe=i.RGBA4),Me===i.UNSIGNED_SHORT_5_5_5_1&&(Fe=i.RGB5_A1)}return(Fe===i.R16F||Fe===i.R32F||Fe===i.RG16F||Fe===i.RG32F||Fe===i.RGBA16F||Fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Fe}function _(N,b){let Me;return N?b===null||b===xi||b===Rs?Me=i.DEPTH24_STENCIL8:b===Kn?Me=i.DEPTH32F_STENCIL8:b===mr&&(Me=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xi||b===Rs?Me=i.DEPTH_COMPONENT24:b===Kn?Me=i.DEPTH_COMPONENT32F:b===mr&&(Me=i.DEPTH_COMPONENT16),Me}function A(N,b){return E(N)===!0||N.isFramebufferTexture&&N.minFilter!==An&&N.minFilter!==Jn?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function G(N){let b=new WeakRef(N);n.get(N).__ref=b,g.add(b),S.register(N,b,b)}function P(N){let b=n.get(N).__ref;b!==void 0&&(g.delete(b),S.unregister(b))}function ee(N){ne(N.target)}function re(N){pe(N.target)}function ne(N){N.removeEventListener("dispose",ee),P(N),we(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function pe(N){N.removeEventListener("dispose",re),P(N),Re(N)}function be(){for(let N of g){let b=N.deref();b!==void 0&&(b.isRenderTarget===!0?pe(b):ne(b))}g.clear(),u.clear()}function we(N){let b=n.get(N);if(b.__webglInit===void 0)return;let Me=N.source,Ye=d.get(Me);if(Ye){let Be=Ye[b.__cacheKey];Be.usedTimes--,Be.usedTimes===0&&ye(N),Object.keys(Ye).length===0&&d.delete(Me)}n.remove(N)}function ye(N){let b=n.get(N);i.deleteTexture(b.__webglTexture);let Me=N.source,Ye=d.get(Me);delete Ye[b.__cacheKey],o.memory.textures--}function Re(N){let b=n.get(N);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Me=N.depthTexture;if(Me&&Me.renderTarget===N&&ne(Me),N.isWebGLCubeRenderTarget)for(let Be=0;Be<6;Be++){if(Array.isArray(b.__webglFramebuffer[Be]))for(let ot=0;ot<b.__webglFramebuffer[Be].length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[Be][ot]);else i.deleteFramebuffer(b.__webglFramebuffer[Be]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Be])}else{if(Array.isArray(b.__webglFramebuffer))for(let Be=0;Be<b.__webglFramebuffer.length;Be++)i.deleteFramebuffer(b.__webglFramebuffer[Be]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Be=0;Be<b.__webglColorRenderbuffer.length;Be++)b.__webglColorRenderbuffer[Be]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Be]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Ye=N.textures;for(let Be=0,ot=Ye.length;Be<ot;Be++){let et=n.get(Ye[Be]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(Ye[Be])}n.remove(N)}let R=0;function X(){R=0}function ue(){return R}function te(N){R=N}function Ae(){let N=R;return N>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,N}function B(N){let b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.mipmapsAutoUpdate),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function C(N,b){let Me=n.get(N);if(N.isVideoTexture&&Zt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Me.__version!==N.version){let Ye=N.image;if(Ye===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ye.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{J(Me,N,b);return}}else N.isExternalTexture&&(Me.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture,i.TEXTURE0+b)}function T(N,b){let Me=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Me.__version!==N.version){J(Me,N,b);return}else N.isExternalTexture&&(Me.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Me.__webglTexture,i.TEXTURE0+b)}function D(N,b){let Me=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Me.__version!==N.version){J(Me,N,b);return}t.bindTexture(i.TEXTURE_3D,Me.__webglTexture,i.TEXTURE0+b)}function F(N,b){let Me=n.get(N);if(N.version>0&&Me.__version!==N.version){_e(Me,N,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture,i.TEXTURE0+b)}let Q={[Gn]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},ce={[An]:i.NEAREST,[za]:i.NEAREST_MIPMAP_NEAREST,[Nc]:i.NEAREST_MIPMAP_LINEAR,[Jn]:i.LINEAR,[gu]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},ve={[vu]:i.NEVER,[Hc]:i.ALWAYS,[Mu]:i.LESS,[kc]:i.LEQUAL,[Su]:i.EQUAL,[Vc]:i.GEQUAL,[bu]:i.GREATER,[Tu]:i.NOTEQUAL};function oe(N,b){let Me=b.magFilter,Ye=b.minFilter;if(b.type===Kn&&b.format!==Ci&&b.format!==Di&&e.has("OES_texture_float_linear")===!1&&((Me!==An||Ye!==An&&Ye!==za)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Me=An,Ye=Ye!==An&&Ye!==Jn&&b.mipmaps.length>0?za:An),i.texParameteri(N,i.TEXTURE_WRAP_S,Q[b.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Q[b.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Q[b.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ce[Me]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ce[Ye]),b.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ve[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===An||b.minFilter!==Nc&&b.minFilter!==Es||b.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Be=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Be.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Se(N,b){let Me=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",ee),G(b));let Ye=b.source,Be=d.get(Ye);Be===void 0&&(Be={},d.set(Ye,Be));let ot=B(b);if(ot!==N.__cacheKey){Be[ot]===void 0&&(Be[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Me=!0),Be[ot].usedTimes++;let et=Be[N.__cacheKey];et!==void 0&&(Be[N.__cacheKey].usedTimes--,et.usedTimes===0&&ye(b)),N.__cacheKey=ot,N.__webglTexture=Be[ot].texture}return Me}function j(N,b,Me){return Math.floor(Math.floor(N/Me)/b)}function le(N,b,Me,Ye){let ot=N.updateRanges;if(ot.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Me,Ye,b.data);else{ot.sort((xt,Z)=>xt.start-Z.start);let et=0;for(let xt=1;xt<ot.length;xt++){let Z=ot[et],Le=ot[xt],We=Z.start+Z.count,it=j(Le.start,b.width,4),lt=j(Z.start,b.width,4);Le.start<=We+1&&it===lt&&j(Le.start+Le.count-1,b.width,4)===it?Z.count=Math.max(Z.count,Le.start+Le.count-Z.start):(++et,ot[et]=Le)}ot.length=et+1;let Fe=t.getParameter(i.UNPACK_ROW_LENGTH),Ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Ke=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let xt=0,Z=ot.length;xt<Z;xt++){let Le=ot[xt],We=Math.floor(Le.start/4),it=Math.ceil(Le.count/4),lt=We%b.width,ht=Math.floor(We/b.width),It=it,Xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),t.pixelStorei(i.UNPACK_SKIP_ROWS,ht),t.texSubImage2D(i.TEXTURE_2D,0,lt,ht,It,Xe,Me,Ye,b.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Fe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ke)}}function J(N,b,Me){let Ye=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Ye=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Ye=i.TEXTURE_3D);let Be=Se(N,b),ot=b.source;t.bindTexture(Ye,N.__webglTexture,i.TEXTURE0+Me);let et=n.get(ot);if(ot.version!==et.__version||Be===!0){if(t.activeTexture(i.TEXTURE0+Me),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Xe=sn.getPrimaries(sn.workingColorSpace),kt=b.colorSpace===Mi?null:sn.getPrimaries(b.colorSpace),Mt=b.colorSpace===Mi||Xe===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Ie=v(b.image,!1,s.maxTextureSize);Ie=Tt(b,Ie);let Ke=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),Z=w(b.internalFormat,Ke,xt,b.normalized,b.colorSpace,b.isVideoTexture);oe(Ye,b);let Le,We=b.mipmaps,it=b.isVideoTexture!==!0,lt=et.__version===void 0||Be===!0,ht=ot.dataReady,It=A(b,Ie);if(b.isDepthTexture)Z=_(b.format===Di,b.type),lt&&(it?t.texStorage2D(i.TEXTURE_2D,1,Z,Ie.width,Ie.height):t.texImage2D(i.TEXTURE_2D,0,Z,Ie.width,Ie.height,0,Ke,xt,null));else if(b.isDataTexture)if(We.length>0){it&&lt&&t.texStorage2D(i.TEXTURE_2D,It,Z,We[0].width,We[0].height);for(let Xe=0,kt=We.length;Xe<kt;Xe++)Le=We[Xe],it?ht&&t.texSubImage2D(i.TEXTURE_2D,Xe,0,0,Le.width,Le.height,Ke,xt,Le.data):t.texImage2D(i.TEXTURE_2D,Xe,Z,Le.width,Le.height,0,Ke,xt,Le.data);b.generateMipmaps=!1}else it?(lt&&t.texStorage2D(i.TEXTURE_2D,It,Z,Ie.width,Ie.height),ht&&le(b,Ie,Ke,xt)):t.texImage2D(i.TEXTURE_2D,0,Z,Ie.width,Ie.height,0,Ke,xt,Ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){it&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,It,Z,We[0].width,We[0].height,Ie.depth);for(let Xe=0,kt=We.length;Xe<kt;Xe++)if(Le=We[Xe],b.format!==vi)if(Ke!==null)if(it){if(ht)if(b.layerUpdates.size>0){let Mt=$c(Le.width,Le.height,b.format,b.type);for(let ut of b.layerUpdates){let Dt=Le.data.subarray(ut*Mt/Le.data.BYTES_PER_ELEMENT,(ut+1)*Mt/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Xe,0,0,ut,Le.width,Le.height,1,Ke,Dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Xe,0,0,0,Le.width,Le.height,Ie.depth,Ke,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Xe,Z,Le.width,Le.height,Ie.depth,0,Le.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ht&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Xe,0,0,0,Le.width,Le.height,Ie.depth,Ke,xt,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Xe,Z,Le.width,Le.height,Ie.depth,0,Ke,xt,Le.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{it&&lt&&t.texStorage2D(i.TEXTURE_2D,It,Z,We[0].width,We[0].height);for(let Xe=0,kt=We.length;Xe<kt;Xe++)Le=We[Xe],b.format!==vi?Ke!==null?it?ht&&t.compressedTexSubImage2D(i.TEXTURE_2D,Xe,0,0,Le.width,Le.height,Ke,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,Xe,Z,Le.width,Le.height,0,Le.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ht&&t.texSubImage2D(i.TEXTURE_2D,Xe,0,0,Le.width,Le.height,Ke,xt,Le.data):t.texImage2D(i.TEXTURE_2D,Xe,Z,Le.width,Le.height,0,Ke,xt,Le.data)}else if(b.isDataArrayTexture)if(it){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,It,Z,Ie.width,Ie.height,Ie.depth),ht)if(b.layerUpdates.size>0){let Xe=$c(Ie.width,Ie.height,b.format,b.type);for(let kt of b.layerUpdates){let Mt=Ie.data.subarray(kt*Xe/Ie.data.BYTES_PER_ELEMENT,(kt+1)*Xe/Ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,kt,Ie.width,Ie.height,1,Ke,xt,Mt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ie.width,Ie.height,Ie.depth,Ke,xt,Ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,Ie.width,Ie.height,Ie.depth,0,Ke,xt,Ie.data);else if(b.isData3DTexture)it?(lt&&t.texStorage3D(i.TEXTURE_3D,It,Z,Ie.width,Ie.height,Ie.depth),ht&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ie.width,Ie.height,Ie.depth,Ke,xt,Ie.data)):t.texImage3D(i.TEXTURE_3D,0,Z,Ie.width,Ie.height,Ie.depth,0,Ke,xt,Ie.data);else if(b.isFramebufferTexture){if(lt)if(it)t.texStorage2D(i.TEXTURE_2D,It,Z,Ie.width,Ie.height);else{let Xe=Ie.width,kt=Ie.height;for(let Mt=0;Mt<It;Mt++)t.texImage2D(i.TEXTURE_2D,Mt,Z,Xe,kt,0,Ke,xt,null),Xe>>=1,kt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Xe=i.canvas;if(Xe.getAttribute("content")!=="drawable"&&Xe.setAttribute("content","drawable"),Ie.hasAttribute("drawable")||Ie.setAttribute("drawable",""),Ie.parentNode!==Xe){Xe.appendChild(Ie),u.add(b),Xe.onpaint=Dt=>{let Sn=Dt.changedElements;for(let yn of u)Sn.includes(yn.image)&&(yn.needsUpdate=!0)},Xe.requestPaint();return}let kt;try{kt=Xe.getElementImageDefaultSize(Ie)}catch(Dt){if(Dt.name!=="InvalidStateError")throw Dt;Xe.requestPaint();return}let Mt=Math.ceil(kt.width),ut=Math.ceil(kt.height);if(Mt===0||ut===0)return;(lt||N.__width!==Mt||N.__height!==ut)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Mt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Mt,N.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ie,{width:Mt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(We.length>0){if(it&&lt){let Xe=Et(We[0]);t.texStorage2D(i.TEXTURE_2D,It,Z,Xe.width,Xe.height)}for(let Xe=0,kt=We.length;Xe<kt;Xe++)Le=We[Xe],it?ht&&t.texSubImage2D(i.TEXTURE_2D,Xe,0,0,Ke,xt,Le):t.texImage2D(i.TEXTURE_2D,Xe,Z,Ke,xt,Le);b.generateMipmaps=!1}else if(it){if(lt){let Xe=Et(Ie);t.texStorage2D(i.TEXTURE_2D,It,Z,Xe.width,Xe.height)}ht&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ke,xt,Ie)}else t.texImage2D(i.TEXTURE_2D,0,Z,Ke,xt,Ie);E(b)&&b.mipmapsAutoUpdate===!0&&M(Ye),et.__version=ot.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function _e(N,b,Me){if(b.image.length!==6)return;let Ye=Se(N,b),Be=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Me);let ot=n.get(Be);if(Be.version!==ot.__version||Ye===!0){t.activeTexture(i.TEXTURE0+Me);let et=sn.getPrimaries(sn.workingColorSpace),Fe=b.colorSpace===Mi?null:sn.getPrimaries(b.colorSpace),Ie=b.colorSpace===Mi||et===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Ke=b.isCompressedTexture||b.image[0].isCompressedTexture,xt=b.image[0]&&b.image[0].isDataTexture,Z=[];for(let ut=0;ut<6;ut++)!Ke&&!xt?Z[ut]=v(b.image[ut],!0,s.maxCubemapSize):Z[ut]=xt?b.image[ut].image:b.image[ut],Z[ut]=Tt(b,Z[ut]);let Le=Z[0],We=r.convert(b.format,b.colorSpace),it=r.convert(b.type),lt=w(b.internalFormat,We,it,b.normalized,b.colorSpace),ht=b.isVideoTexture!==!0,It=ot.__version===void 0||Ye===!0,Xe=Be.dataReady,kt=A(b,Le);oe(i.TEXTURE_CUBE_MAP,b);let Mt;if(b.isDepthTexture){if(lt=_(b.format===Di,b.type),It)if(ht)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,lt,Le.width,Le.height);else for(let ut=0;ut<6;ut++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,lt,Le.width,Le.height,0,We,it,null)}else if(Ke){ht&&It&&t.texStorage2D(i.TEXTURE_CUBE_MAP,kt,lt,Le.width,Le.height);for(let ut=0;ut<6;ut++){Mt=Z[ut].mipmaps;for(let Dt=0;Dt<Mt.length;Dt++){let Sn=Mt[Dt];b.format!==vi?We!==null?ht?Xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt,0,0,Sn.width,Sn.height,We,Sn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt,lt,Sn.width,Sn.height,0,Sn.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt,0,0,Sn.width,Sn.height,We,it,Sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt,lt,Sn.width,Sn.height,0,We,it,Sn.data)}}}else{if(Mt=b.mipmaps,ht&&It){Mt.length>0&&kt++;let ut=Et(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,kt,lt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){ht?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Z[ut].width,Z[ut].height,We,it,Z[ut].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,lt,Z[ut].width,Z[ut].height,0,We,it,Z[ut].data);for(let Dt=0;Dt<Mt.length;Dt++){let yn=Mt[Dt].image[ut].image;ht?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt+1,0,0,yn.width,yn.height,We,it,yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt+1,lt,yn.width,yn.height,0,We,it,yn.data)}}else{ht?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,We,it,Z[ut]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,lt,We,it,Z[ut]);for(let Dt=0;Dt<Mt.length;Dt++){let Sn=Mt[Dt];ht?Xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt+1,0,0,We,it,Sn.image[ut]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt+1,lt,We,it,Sn.image[ut])}}}E(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ot.__version=Be.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function me(N,b,Me,Ye,Be,ot){let et=r.convert(Me.format,Me.colorSpace),Fe=r.convert(Me.type),Ie=w(Me.internalFormat,et,Fe,Me.normalized,Me.colorSpace),Ke=n.get(b),xt=n.get(Me);if(xt.__renderTarget=b,!Ke.__hasExternalTextures){let Z=Math.max(1,b.width>>ot),Le=Math.max(1,b.height>>ot);Be===i.TEXTURE_3D||Be===i.TEXTURE_2D_ARRAY?t.texImage3D(Be,ot,Ie,Z,Le,b.depth,0,et,Fe,null):t.texImage2D(Be,ot,Ie,Z,Le,0,et,Fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),je(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ye,Be,xt.__webglTexture,0,qt(b)):(Be===i.TEXTURE_2D||Be>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Be<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ye,Be,xt.__webglTexture,ot),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(N,b,Me){if(i.bindRenderbuffer(i.RENDERBUFFER,N),b.depthBuffer){let Ye=b.depthTexture,Be=Ye&&Ye.isDepthTexture?Ye.type:null,ot=_(b.stencilBuffer,Be),et=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;je(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(b),ot,b.width,b.height):Me?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(b),ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ot,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,N)}else{let Ye=b.textures;for(let Be=0;Be<Ye.length;Be++){let ot=Ye[Be],et=r.convert(ot.format,ot.colorSpace),Fe=r.convert(ot.type),Ie=w(ot.internalFormat,et,Fe,ot.normalized,ot.colorSpace);je(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(b),Ie,b.width,b.height):Me?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(b),Ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(N,b,Me){let Ye=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Be=n.get(b.depthTexture);Be.__renderTarget=b;let ot=Ye?b.depthTexture.image[0]:b.depthTexture.image;(!Be.__webglTexture||ot.width!==b.width||ot.height!==b.height)&&(ot.width=b.width,ot.height=b.height,b.depthTexture.needsUpdate=!0),Ye?F(b.depthTexture,0):C(b.depthTexture,0);let et=Be.__webglTexture,Fe=qt(b),Ie=Ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+Me:i.TEXTURE_2D,Ke=b.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ci)je(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ke,Ie,et,0,Fe):i.framebufferTexture2D(i.FRAMEBUFFER,Ke,Ie,et,0);else if(b.depthTexture.format===Di)je(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ke,Ie,et,0,Fe):i.framebufferTexture2D(i.FRAMEBUFFER,Ke,Ie,et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(N){let b=n.get(N),Me=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){let Ye=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Ye){let Be=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Ye.removeEventListener("dispose",Be)};Ye.addEventListener("dispose",Be),b.__depthDisposeCallback=Be}b.__boundDepthTexture=Ye}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(Me)for(let Ye=0;Ye<6;Ye++)Ee(b.__webglFramebuffer[Ye],N,Ye);else N.texture.mipmaps.length>0?Ee(b.__webglFramebuffer[0],N,0):Ee(b.__webglFramebuffer,N,0);else if(Me){b.__webglDepthbuffer=[];for(let Ye=0;Ye<6;Ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Ye]),b.__webglDepthbuffer[Ye]===void 0)b.__webglDepthbuffer[Ye]=i.createRenderbuffer(),Ue(b.__webglDepthbuffer[Ye],N,!1);else{let Be=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[Ye];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,ot)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ue(b.__webglDepthbuffer,N,!1);else{let Be=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,ot)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(N,b,Me){let Ye=n.get(N);b!==void 0&&me(Ye.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Me!==void 0&&Qe(N)}function _t(N){let b=N.texture,Me=n.get(N),Ye=n.get(b);N.addEventListener("dispose",re),G(N);let Be=N.textures,ot=N.isWebGLCubeRenderTarget===!0,et=Be.length>1;if(et||(Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture()),Ye.__version=b.version,o.memory.textures++),ot){Me.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(b.mipmaps.length>0){Me.__webglFramebuffer[Fe]=[];for(let Ie=0;Ie<b.mipmaps.length;Ie++)Me.__webglFramebuffer[Fe][Ie]=i.createFramebuffer()}else Me.__webglFramebuffer[Fe]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Me.__webglFramebuffer=[];for(let Fe=0;Fe<b.mipmaps.length;Fe++)Me.__webglFramebuffer[Fe]=i.createFramebuffer()}else Me.__webglFramebuffer=i.createFramebuffer();if(et)for(let Fe=0,Ie=Be.length;Fe<Ie;Fe++){let Ke=n.get(Be[Fe]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&je(N)===!1){Me.__webglMultisampledFramebuffer=i.createFramebuffer(),Me.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer);for(let Fe=0;Fe<Be.length;Fe++){let Ie=Be[Fe];Me.__webglColorRenderbuffer[Fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Me.__webglColorRenderbuffer[Fe]);let Ke=r.convert(Ie.format,Ie.colorSpace),xt=r.convert(Ie.type),Z=w(Ie.internalFormat,Ke,xt,Ie.normalized,Ie.colorSpace,N.isXRRenderTarget===!0),Le=qt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Z,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Me.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(Me.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){t.bindTexture(i.TEXTURE_CUBE_MAP,Ye.__webglTexture),oe(i.TEXTURE_CUBE_MAP,b);for(let Fe=0;Fe<6;Fe++)if(b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)me(Me.__webglFramebuffer[Fe][Ie],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ie);else me(Me.__webglFramebuffer[Fe],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);E(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(et){for(let Fe=0,Ie=Be.length;Fe<Ie;Fe++){let Ke=Be[Fe],xt=n.get(Ke),Z=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,xt.__webglTexture),oe(Z,Ke),me(Me.__webglFramebuffer,N,Ke,i.COLOR_ATTACHMENT0+Fe,Z,0),E(Ke)&&M(Z)}t.unbindTexture()}else{let Fe=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Fe=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Fe,Ye.__webglTexture),oe(Fe,b),b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)me(Me.__webglFramebuffer[Ie],N,b,i.COLOR_ATTACHMENT0,Fe,Ie);else me(Me.__webglFramebuffer,N,b,i.COLOR_ATTACHMENT0,Fe,0);E(b)?M(Fe):b.mipmaps.length>0&&i.texParameteri(Fe,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Qe(N)}function $(N){let b=N.textures;for(let Me=0,Ye=b.length;Me<Ye;Me++){let Be=b[Me];if(E(Be)&&Be.mipmapsAutoUpdate===!0){let ot=I(N),et=n.get(Be).__webglTexture;t.bindTexture(ot,et),M(ot),t.unbindTexture()}}}let Rt=[];function At(N){if(N.samples>0){if(je(N)===!1){let b=N.textures,Me=N.width,Ye=N.height,Be=i.COLOR_BUFFER_BIT,ot=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=n.get(N),Fe=b.length>1;if(Fe)for(let Ke=0;Ke<b.length;Ke++)t.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let Ke=0;Ke<b.length;Ke++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Be|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Be|=i.STENCIL_BUFFER_BIT)),Fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,et.__webglColorRenderbuffer[Ke]);let xt=n.get(b[Ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,Me,Ye,0,0,Me,Ye,Be,i.NEAREST),l===!0&&(Rt.length=0,Rt.push(i.COLOR_ATTACHMENT0+Ke),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Rt.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Fe)for(let Ke=0;Ke<b.length;Ke++){t.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.RENDERBUFFER,et.__webglColorRenderbuffer[Ke]);let xt=n.get(b[Ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.TEXTURE_2D,xt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let b=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function qt(N){return Math.min(s.maxSamples,N.samples)}function je(N){let b=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Zt(N){let b=o.render.frame;h.get(N)!==b&&(h.set(N,b),N.update())}function Tt(N,b){let Me=N.colorSpace,Ye=N.format,Be=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Me!==Dr&&Me!==Mi&&(sn.getTransfer(Me)===un?(Ye!==vi||Be!==jn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",Me)),b}function Et(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Ae,this.resetTextureUnits=X,this.getTextureUnits=ue,this.setTextureUnits=te,this.setTexture2D=C,this.setTexture2DArray=T,this.setTexture3D=D,this.setTextureCube=F,this.rebindTextures=ct,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=je,this.dispose=be}function T_(i,e){function t(n,s=Mi){let r,o=sn.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===vi)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===Ha)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===mo||n===go||n===_o||n===xo)if(o===un)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===Ja||n===$a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===Qa||n===ja||n===el||n===tl||n===yo||n===nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===Qa)return o===un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===el)return r.COMPRESSED_R11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yo)return r.COMPRESSED_RG11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===xl||n===yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return o===un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===Ml||n===vo||n===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ui({vertexShader:w_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Ii{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,S=typeof XRWebGLBinding<"u",m=new oh,p={},v=t.getContextAttributes(),E=null,M=null,I=[],w=[],_=new $e,A=null,G=null,P=new Zn;P.viewport=new gn;let ee=new Zn;ee.viewport=new gn;let re=[P,ee],ne=new Ba,pe=null,be=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let C=I[B];return C===void 0&&(C=new tr,I[B]=C),C.getTargetRaySpace()},this.getControllerGrip=function(B){let C=I[B];return C===void 0&&(C=new tr,I[B]=C),C.getGripSpace()},this.getHand=function(B){let C=I[B];return C===void 0&&(C=new tr,I[B]=C),C.getHandSpace()};function we(B){let C=w.indexOf(B.inputSource);if(C===-1)return;let T=I[C];T!==void 0&&(T.update(B.inputSource,B.frame,c||o),T.dispatchEvent({type:B.type,data:B.inputSource}))}function ye(){s.removeEventListener("select",we),s.removeEventListener("selectstart",we),s.removeEventListener("selectend",we),s.removeEventListener("squeeze",we),s.removeEventListener("squeezestart",we),s.removeEventListener("squeezeend",we),s.removeEventListener("end",ye),s.removeEventListener("inputsourceschange",Re);for(let B=0;B<I.length;B++){let C=w[B];C!==null&&(w[B]=null,I[B].disconnect(C))}pe=null,be=null,m.reset();for(let B in p)delete p[B];if(e.setRenderTarget(E),d=null,f=null,u=null,s=null,M=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(_.width,_.height,!1),G!==null){let B=G.camera;B.fov=G.fov,B.zoom=G.zoom,B.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",we),s.addEventListener("selectstart",we),s.addEventListener("selectend",we),s.addEventListener("squeeze",we),s.addEventListener("squeezestart",we),s.addEventListener("squeezeend",we),s.addEventListener("end",ye),s.addEventListener("inputsourceschange",Re),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let T=null,D=null,F=null;v.depth&&(F=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,T=v.stencil?Di:Ci,D=v.stencil?Rs:xi);let Q={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Q),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new si(f.textureWidth,f.textureHeight,{format:vi,type:jn,depthTexture:new Xi(f.textureWidth,f.textureHeight,D,void 0,void 0,void 0,void 0,void 0,void 0,T),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let T={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,T),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new si(d.framebufferWidth,d.framebufferHeight,{format:vi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Re(B){for(let C=0;C<B.removed.length;C++){let T=B.removed[C],D=w.indexOf(T);D>=0&&(w[D]=null,I[D].disconnect(T))}for(let C=0;C<B.added.length;C++){let T=B.added[C],D=w.indexOf(T);if(D===-1){for(let Q=0;Q<I.length;Q++)if(Q>=w.length){w.push(T),D=Q;break}else if(w[Q]===null){w[Q]=T,D=Q;break}if(D===-1)break}let F=I[D];F&&F.connect(T)}}function R(B,C){C===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(C.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let C=B.near,T=B.far;m.texture!==null&&(m.depthNear>0&&(C=m.depthNear),m.depthFar>0&&(T=m.depthFar)),ne.near=ee.near=P.near=C,ne.far=ee.far=P.far=T,(pe!==ne.near||be!==ne.far)&&(s.updateRenderState({depthNear:ne.near,depthFar:ne.far}),pe=ne.near,be=ne.far),ne.layers.mask=B.layers.mask|6,P.layers.mask=ne.layers.mask&-5,ee.layers.mask=ne.layers.mask&-3;let D=B.parent,F=ne.cameras;R(ne,D);for(let Q=0;Q<F.length;Q++)R(F[Q],D);ne.projectionMatrix.copy(P.projectionMatrix),ne.projectionMatrixInverse.copy(P.projectionMatrixInverse),G===null&&B.isPerspectiveCamera&&(G={camera:B,fov:B.fov,zoom:B.zoom}),X(B,ne,D)};function X(B,C,T){T===null?B.matrix.copy(C.matrixWorld):(B.matrix.copy(T.matrixWorld),B.matrix.invert(),B.matrix.multiply(C.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=pa*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(ne)},this.getCameraTexture=function(B){return p[B]};let ue=null;function te(B,C){if(h=C.getViewerPose(c||o),g=C,h!==null){let T=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let D=!1;T.length!==ne.cameras.length&&(ne.cameras.length=0,D=!0);for(let ve=0;ve<T.length;ve++){let oe=T[ve],Se=null;if(d!==null)Se=d.getViewport(oe);else{let le=u.getViewSubImage(f,oe);Se=le.viewport,ve===0&&(e.setRenderTargetTextures(M,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(M))}let j=re[ve];j===void 0&&(j=new Zn,j.layers.enable(ve),j.viewport=new gn,re[ve]=j),j.matrix.fromArray(oe.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(oe.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Se.x,Se.y,Se.width,Se.height),ve===0&&(ne.matrix.copy(j.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),D===!0&&ne.cameras.push(j)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let ve=u.getDepthInformation(T[0]);ve&&ve.isValid&&ve.texture&&m.init(ve,s.renderState)}if(F&&F.includes("camera-access")&&S){e.state.unbindTexture(),u=n.getBinding();for(let ve=0;ve<T.length;ve++){let oe=T[ve].camera;if(oe){let Se=p[oe];Se||(Se=new Xr,p[oe]=Se);let j=u.getCameraImage(oe);Se.sourceTexture=j}}}}for(let T=0;T<I.length;T++){let D=w[T],F=I[T];D!==null&&F!==void 0&&F.update(D,C,c||o)}ue&&ue(B,C),C.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:C}),g=null}let Ae=new lf;Ae.setAnimationLoop(te),this.setAnimationLoop=function(B){ue=B},this.dispose=function(){}}},E_=new Yt,xf=new Ht;xf.set(-1,0,0,0,1,0,0,0,1);function R_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,E,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),S(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),E=v.envMap,M=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C_(i,e,t,n){let s={},r={};function o(v,E){let M=E.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,E){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let I=E.program;n.updateUBOMapping(v,I);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let E=i.createBuffer(),M=v.__size,I=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,I),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],M=v.uniforms,I=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,_=M.length;w<_;w++){let A=M[w];if(Array.isArray(A))for(let G=0,P=A.length;G<P;G++)h(A[G],w,G,I);else h(A,w,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,M,I){if(f(v,E,M,I)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let A=0;for(let G=0;G<_.length;G++){let P=_[G],ee=S(P,!0);u(P,v.__data,A),A+=ee.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function f(v,E,M,I){let w=v.value,_=E+"_"+M;if(Array.isArray(w)){I[_]===void 0&&(I[_]=[]);let A=I[_],G=!1;for(let P=0;P<w.length;P++)d(w[P],A,P)===!0&&(G=!0);return G}return d(w,I,_)}function d(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let I=E[M];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function g(v){let E=v.uniforms,M=0,I=16;for(let _=0,A=E.length;_<A;_++){let G=Array.isArray(E[_])?E[_]:[E[_]];for(let P=0,ee=G.length;P<ee;P++){let re=G[P],ne=Array.isArray(re.value)?re.value:[re.value],pe=Array.isArray(E[_])||Array.isArray(re.value),be=M;for(let ye=0,Re=ne.length;ye<Re;ye++){let R=ne[ye],X=S(R,pe),ue=M%I,te=ue%X.boundary,Ae=ue+te;M+=te,Ae!==0&&I-Ae<X.storage&&(M+=I-Ae),ye===0&&(be=M),M+=X.storage}let we=re.type==="int"?Int32Array:re.type==="uint"?Uint32Array:Float32Array;re.__data=new we((M-be)/Float32Array.BYTES_PER_ELEMENT),re.__offset=be}}let w=M%I;return w>0&&(M+=I-w),v.__size=M,v.__cache={},this}function S(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let E=v.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var I_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function P_(){return Ni===null&&(Ni=new Vr(I_,16,16,hs,yi),Ni.name="DFG_LUT",Ni.minFilter=Jn,Ni.magFilter=Jn,Ni.wrapS=Ai,Ni.wrapT=Ai,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Pl=class{constructor(e={}){let{canvas:t=wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=jn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let S=d,m=new Set([qa,Xa,Wa]),p=new Set([jn,xi,mr,Rs,ka,Va]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,w=null,_=[],A=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ee=!1,re=null,ne=null,pe=null,be=null;this._outputColorSpace=Vn;let we=0,ye=0,Re=null,R=-1,X=null,ue=new gn,te=new gn,Ae=null,B=new Nt(0),C=0,T=t.width,D=t.height,F=1,Q=null,ce=null,ve=new gn(0,0,T,D),oe=new gn(0,0,T,D),Se=!1,j=new es,le=new xa,J=!1,_e=!1,me=new Yt,Ue=new Y,Ee=new gn,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function _t(){return Re===null?F:1}let $=n;function Rt(y,V){return t.getContext(y,V)}let At,qt,je,Zt,Tt,Et,N,b,Me,Ye,Be,ot,et,Fe,Ie,Ke,xt,Z,Le,We,it,lt,ht;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",kt,!1),t.addEventListener("webglcontextrestored",Mt,!1),t.addEventListener("webglcontextcreationerror",ut,!1),$===null){let V="webgl2";if($=Rt(V,y),$===null)throw Rt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(y){throw t.removeEventListener("webglcontextlost",kt,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",ut,!1),Ot("WebGLRenderer: "+y.message),y}function It(){At=new V0($),At.init(),it=new T_($,At),qt=new P0($,At,e,it),je=new S_($,At),qt.reversedDepthBuffer&&f&&je.buffers.depth.setReversed(!0),ne=$.createFramebuffer(),pe=$.createFramebuffer(),be=$.createFramebuffer(),Zt=new X0($),Tt=new l_,Et=new b_($,At,je,Tt,qt,it,Zt),N=new k0(P),b=new Wd($),lt=new C0($,b),Me=new H0($,b,Zt,lt),Ye=new Y0($,Me,b,lt,Zt),Z=new q0($,qt,Et),Ie=new L0(Tt),Be=new a_(P,N,At,qt,lt,Ie),ot=new R_(P,Tt),et=new h_,Fe=new g_(At),xt=new R0(P,N,je,Ye,g,l),Ke=new M_(P,Ye,qt),ht=new C_($,Zt,qt,je),Le=new I0($,At,Zt),We=new W0($,At,Zt),Zt.programs=Be.programs,P.capabilities=qt,P.extensions=At,P.properties=Tt,P.renderLists=et,P.shadowMap=Ke,P.state=je,P.info=Zt}S!==jn&&(G=new J0(S,t.width,t.height,a,s,r));let Xe=new ah(P,$);this.xr=Xe,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let y=At.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=At.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(y){y===void 0||y===F||(F=y,this.setSize(T,D,!1))},this.getSize=function(y){return y.set(T,D)},this.setSize=function(y,V,xe=!0){if(Xe.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}T=y,D=V,t.width=Math.floor(y*F),t.height=Math.floor(V*F),xe===!0&&(t.style.width=y+"px",t.style.height=V+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,y,V)},this.getDrawingBufferSize=function(y){return y.set(T*F,D*F).floor()},this.setDrawingBufferSize=function(y,V,xe){T=y,D=V,F=xe,t.width=Math.floor(y*xe),t.height=Math.floor(V*xe),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,y,V)},this.setEffects=function(y){if(S===jn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let V=0;V<y.length;V++)if(y[V].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ue)},this.getViewport=function(y){return y.copy(ve)},this.setViewport=function(y,V,xe,he){y.isVector4?ve.set(y.x,y.y,y.z,y.w):ve.set(y,V,xe,he),je.viewport(ue.copy(ve).multiplyScalar(_t()).round())},this.getScissor=function(y){return y.copy(oe)},this.setScissor=function(y,V,xe,he){y.isVector4?oe.set(y.x,y.y,y.z,y.w):oe.set(y,V,xe,he),je.scissor(te.copy(oe).multiplyScalar(_t()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(y){je.setScissorTest(Se=y)},this.setOpaqueSort=function(y){Q=y},this.setTransparentSort=function(y){ce=y},this.getClearColor=function(y){return y.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(y=!0,V=!0,xe=!0){let he=0;if(y){let ae=!1;if(Re!==null){let Ve=Re.texture.format;ae=m.has(Ve)}if(ae){let Ve=Re.texture.type,ft=p.has(Ve),st=xt.getClearColor(),dt=xt.getClearAlpha(),bt=st.r,Ut=st.g,Jt=st.b;ft?(v[0]=bt,v[1]=Ut,v[2]=Jt,v[3]=dt,$.clearBufferuiv($.COLOR,0,v)):(E[0]=bt,E[1]=Ut,E[2]=Jt,E[3]=dt,$.clearBufferiv($.COLOR,0,E))}else he|=$.COLOR_BUFFER_BIT}V&&(he|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xe&&(he|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&$.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),re=y},this.dispose=function(){t.removeEventListener("webglcontextlost",kt,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",ut,!1),G!==null&&G.dispose(),xt.dispose(),et.dispose(),Fe.dispose(),Et.dispose(),Tt.dispose(),N.dispose(),Ye.dispose(),Me.dispose(),lt.dispose(),ht.dispose(),Be.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",W),Xe.removeEventListener("sessionend",O),ge.stop()};function kt(y){y.preventDefault(),Fr("WebGLRenderer: Context Lost."),ee=!0}function Mt(){Fr("WebGLRenderer: Context Restored."),ee=!1;let y=Zt.autoReset,V=Ke.enabled,xe=Ke.autoUpdate,he=Ke.needsUpdate,ae=Ke.type;It(),Zt.autoReset=y,Ke.enabled=V,Ke.autoUpdate=xe,Ke.needsUpdate=he,Ke.type=ae}function ut(y){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Dt(y){let V=y.target;V.removeEventListener("dispose",Dt),Sn(V)}function Sn(y){yn(y),Tt.remove(y)}function yn(y){let V=Tt.get(y).programs;V!==void 0&&(V.forEach(function(xe){Be.releaseProgram(xe)}),(y.isShaderMaterial||y.isNodeMaterial)&&Be.releaseShaderCache(y))}this.renderBufferDirect=function(y,V,xe,he,ae,Ve){V===null&&(V=Qe);let ft=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,st=Ge(y,V,xe,he,ae);je.setMaterial(he,ft);let dt=xe.index,bt=1;if(he.wireframe===!0){if(dt=Me.getWireframeAttribute(xe),dt===void 0)return;bt=2}let Ut=xe.drawRange,Jt=xe.attributes.position,St=Ut.start*bt,Wt=(Ut.start+Ut.count)*bt;Ve!==null&&(St=Math.max(St,Ve.start*bt),Wt=Math.min(Wt,(Ve.start+Ve.count)*bt)),dt!==null?(St=Math.max(St,0),Wt=Math.min(Wt,dt.count)):Jt!=null&&(St=Math.max(St,0),Wt=Math.min(Wt,Jt.count));let _n=Wt-St;if(_n<0||_n===1/0)return;lt.setup(ae,he,st,xe,dt);let hn,rn=Le;if(dt!==null&&(hn=b.get(dt),rn=We,rn.setIndex(hn)),ae.isMesh)he.wireframe===!0?(je.setLineWidth(he.wireframeLinewidth*_t()),rn.setMode($.LINES)):rn.setMode($.TRIANGLES);else if(ae.isLine){let En=he.linewidth;En===void 0&&(En=1),je.setLineWidth(En*_t()),ae.isLineSegments?rn.setMode($.LINES):ae.isLineLoop?rn.setMode($.LINE_LOOP):rn.setMode($.LINE_STRIP)}else ae.isPoints?rn.setMode($.POINTS):ae.isSprite&&rn.setMode($.TRIANGLES);if(ae.isBatchedMesh)if(At.get("WEBGL_multi_draw"))rn.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let En=ae._multiDrawStarts,vt=ae._multiDrawCounts,On=ae._multiDrawCount,tn=dt?b.get(dt).bytesPerElement:1,en=Tt.get(he).currentProgram.getUniforms();for(let Ln=0;Ln<On;Ln++)en.setValue($,"_gl_DrawID",Ln),rn.render(En[Ln]/tn,vt[Ln])}else if(ae.isInstancedMesh)rn.renderInstances(St,_n,ae.count);else if(xe.isInstancedBufferGeometry){let En=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,vt=Math.min(xe.instanceCount,En);rn.renderInstances(St,_n,vt)}else rn.render(St,_n)};function U(y,V,xe,he){re!==null&&y.isNodeMaterial&&re.setObject(he,y),J===!0&&Ie.setState(y,xe,!1),y.transparent===!0&&y.side===Lt&&y.forceSinglePass===!1?(y.side=Rn,y.needsUpdate=!0,He(y,V,he),y.side=as,y.needsUpdate=!0,He(y,V,he),y.side=Lt):He(y,V,he)}this.compile=function(y,V,xe=null){xe===null&&(xe=y),re!==null&&re.renderStart(y,V,xe),w=Fe.get(xe),w.init(V),A.push(w),xe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(V.layers)&&(w.pushLight(ae),ae.castShadow&&w.pushShadow(ae))}),y!==xe&&y.traverseVisible(function(ae){ae.isLight&&ae.layers.test(V.layers)&&(w.pushLight(ae),ae.castShadow&&w.pushShadow(ae))}),w.setupLights(),re!==null&&re.updateLights(w.state.lightsArray),_e=this.localClippingEnabled,J=Ie.init(this.clippingPlanes,_e),J===!0&&Ie.setGlobalState(this.clippingPlanes,V),re!==null&&Ke.render(w.state.shadowsArray,xe,V);let he=new Set;return y.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ve=ae.material;if(Ve)if(Array.isArray(Ve))for(let ft=0;ft<Ve.length;ft++){let st=Ve[ft];U(st,xe,V,ae),he.add(st)}else U(Ve,xe,V,ae),he.add(Ve)}),w=A.pop(),re!==null&&re.renderEnd(),he},this.compileAsync=function(y,V,xe=null){let he=this.compile(y,V,xe);return new Promise(ae=>{function Ve(){if(he.forEach(function(ft){let dt=Tt.get(ft).currentProgram;(dt===void 0||dt.isReady())&&he.delete(ft)}),he.size===0){ae(y);return}setTimeout(Ve,10)}At.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let z=null;function H(y){z&&z(y)}function W(){ge.stop()}function O(){ge.start()}let ge=new lf;ge.setAnimationLoop(H),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(y){z=y,Xe.setAnimationLoop(y),y===null?ge.stop():ge.start()},Xe.addEventListener("sessionstart",W),Xe.addEventListener("sessionend",O),this.render=function(y,V){if(V!==void 0&&V.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ee===!0)return;re!==null&&re.renderStart(y,V);let xe=Xe.enabled===!0&&Xe.isPresenting===!0,he=G!==null&&(Re===null||xe)&&G.begin(P,Re);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(V),V=Xe.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,V,Re),w=Fe.get(y,A.length),w.init(V),w.state.textureUnits=Et.getTextureUnits(),A.push(w),me.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?le.setFromArrayCamera(V):j.setFromProjectionMatrix(me,ci,V.reversedDepth),_e=this.localClippingEnabled,J=Ie.init(this.clippingPlanes,_e),I=et.get(y,_.length),I.init(),_.push(I),this.info.render.frame++,Xe.enabled===!0&&Xe.isPresenting===!0){let ft=P.xr.getDepthSensingMesh();ft!==null&&Oe(ft,V,-1/0,P.sortObjects)}Oe(y,V,0,P.sortObjects),I.finish(),re!==null&&re.updateLights(w.state.lightsArray),P.sortObjects===!0&&I.sort(Q,ce),ct=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,ct&&xt.addToRenderList(I,y),this.info.autoReset===!0&&this.info.reset(),J===!0&&Ie.beginShadows();let ae=w.state.shadowsArray;if(Ke.render(ae,y,V),J===!0&&Ie.endShadows(),(he&&G.hasRenderPass())===!1){let ft=I.opaque,st=I.transmissive;if(w.setupLights(),V.isArrayCamera){let dt=V.cameras;if(st.length>0)for(let bt=0,Ut=dt.length;bt<Ut;bt++){let Jt=dt[bt];Je(ft,st,y,Jt)}ct&&xt.render(y);for(let bt=0,Ut=dt.length;bt<Ut;bt++){let Jt=dt[bt];se(I,y,Jt,Jt.viewport)}}else st.length>0&&Je(ft,st,y,V),ct&&xt.render(y),se(I,y,V)}Re!==null&&ye===0&&(Et.updateMultisampleRenderTarget(Re),Et.updateRenderTargetMipmap(Re)),he&&G.end(P),y.isScene===!0&&y.onAfterRender(P,y,V),lt.resetDefaultState(),R=-1,X=null,A.pop(),A.length>0?(w=A[A.length-1],Et.setTextureUnits(w.state.textureUnits),J===!0&&Ie.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?I=_[_.length-1]:I=null,re!==null&&re.renderEnd()};function Oe(y,V,xe,he){if(y.visible===!1)return;if(y.layers.test(V.layers)){if(y.isGroup)xe=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(V);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let ft=V.isArrayCamera?le:j;if(!y.frustumCulled||y.intersectsFrustum(ft)){he&&Ee.setFromMatrixPosition(y.matrixWorld).applyMatrix4(me);let st=Ye.update(y),dt=y.material;dt.visible&&I.push(y,st,dt,xe,Ee.z,null,V)}}else if(y.isMesh||y.isLine||y.isPoints){let ft=V.isArrayCamera?le:j;if(!y.frustumCulled||y.intersectsFrustum(ft)){let st=Ye.update(y),dt=y.material;if(he&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ee.copy(y.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),Ee.copy(st.boundingSphere.center)),Ee.applyMatrix4(y.matrixWorld).applyMatrix4(me)),Array.isArray(dt)){let bt=st.groups;for(let Ut=0,Jt=bt.length;Ut<Jt;Ut++){let St=bt[Ut],Wt=dt[St.materialIndex];Wt&&Wt.visible&&I.push(y,st,Wt,xe,Ee.z,St,V)}}else dt.visible&&I.push(y,st,dt,xe,Ee.z,null,V)}}}let Ve=y.children;for(let ft=0,st=Ve.length;ft<st;ft++)Oe(Ve[ft],V,xe,he)}function se(y,V,xe,he){let{opaque:ae,transmissive:Ve,transparent:ft}=y;w.setupLightsView(xe),J===!0&&Ie.setGlobalState(P.clippingPlanes,xe),he&&je.viewport(ue.copy(he)),ae.length>0&&Te(ae,V,xe),Ve.length>0&&Te(Ve,V,xe),ft.length>0&&Te(ft,V,xe),je.buffers.depth.setTest(!0),je.buffers.depth.setMask(!0),je.buffers.color.setMask(!0),je.setPolygonOffset(!1)}function Je(y,V,xe,he){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[he.id]===void 0){let St=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[he.id]=new si(1,1,{generateMipmaps:!0,type:St?yi:jn,minFilter:Es,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sn.workingColorSpace})}let Ve=w.state.transmissionRenderTarget[he.id],ft=he.viewport||ue;Ve.setSize(ft.z*P.transmissionResolutionScale,ft.w*P.transmissionResolutionScale);let st=P.getRenderTarget(),dt=P.getActiveCubeFace(),bt=P.getActiveMipmapLevel();P.setRenderTarget(Ve),P.getClearColor(B),C=P.getClearAlpha(),C<1&&P.setClearColor(16777215,.5),P.clear(),ct&&xt.render(xe);let Ut=P.toneMapping;P.toneMapping=Li;let Jt=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),w.setupLightsView(he),J===!0&&Ie.setGlobalState(P.clippingPlanes,he),Te(y,xe,he),Et.updateMultisampleRenderTarget(Ve),Et.updateRenderTargetMipmap(Ve),At.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Wt=0,_n=V.length;Wt<_n;Wt++){let hn=V[Wt],{object:rn,geometry:En,material:vt,group:On}=hn;if(vt.side===Lt&&rn.layers.test(he.layers)){let tn=vt.side;vt.side=Rn,vt.needsUpdate=!0,Ce(rn,xe,he,En,vt,On),vt.side=tn,vt.needsUpdate=!0,St=!0}}St===!0&&(Et.updateMultisampleRenderTarget(Ve),Et.updateRenderTargetMipmap(Ve))}P.setRenderTarget(st,dt,bt),P.setClearColor(B,C),Jt!==void 0&&(he.viewport=Jt),P.toneMapping=Ut}function Te(y,V,xe){let he=V.isScene===!0?V.overrideMaterial:null;for(let ae=0,Ve=y.length;ae<Ve;ae++){let ft=y[ae],{object:st,geometry:dt,group:bt}=ft,Ut=ft.material;Ut.allowOverride===!0&&he!==null&&(Ut=he),st.layers.test(xe.layers)&&Ce(st,V,xe,dt,Ut,bt)}}function Ce(y,V,xe,he,ae,Ve){re!==null&&ae.isNodeMaterial&&re.setObject(y,ae),y.onBeforeRender(P,V,xe,he,ae,Ve),y.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),ae.onBeforeRender(P,V,xe,he,y,Ve),ae.transparent===!0&&ae.side===Lt&&ae.forceSinglePass===!1?(ae.side=Rn,ae.needsUpdate=!0,P.renderBufferDirect(xe,V,he,ae,y,Ve),ae.side=as,ae.needsUpdate=!0,P.renderBufferDirect(xe,V,he,ae,y,Ve),ae.side=Lt):P.renderBufferDirect(xe,V,he,ae,y,Ve),y.onAfterRender(P,V,xe,he,ae,Ve)}function tt(y){let V=0;for(let xe of y)xe.texture!==null&&V++;return V}function He(y,V,xe){V.isScene!==!0&&(V=Qe);let he=Tt.get(y),ae=w.state.lights,Ve=w.state.shadowsArray,ft=ae.state.version,st=Be.getParameters(y,ae.state,Ve,V,xe,w.state.lightProbeGridArray),dt=Be.getProgramCacheKey(st),bt=he.programs;he.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?V.environment:null,he.fog=V.fog;let Ut=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;he.envMap=N.get(y.envMap||he.environment,Ut),he.envMapRotation=he.environment!==null&&y.envMap===null?V.environmentRotation:y.envMapRotation,bt===void 0&&(y.addEventListener("dispose",Dt),bt=new Map,he.programs=bt,he.programVariants=new Map);let Jt=bt.get(dt);if(Jt!==void 0){if(he.currentProgram===Jt&&he.lightsStateVersion===ft)return at(y,st),Jt}else st.uniforms=Be.getUniforms(y),re!==null&&y.isNodeMaterial&&re.build(y,xe,st),y.onBeforeCompile(st,P),Jt=Be.acquireProgram(st,dt),bt.set(dt,Jt),he.uniforms=st.uniforms;let St=he.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(St.clippingPlanes=Ie.uniform),at(y,st),he.needsLights=Kt(y),he.lightsStateVersion=ft,he.needsLights&&(St.ambientLightColor.value=ae.state.ambient,St.sunLights.value=ae.state.sun,St.sunLightShadows.value=ae.state.sunShadow,St.directionalLights.value=ae.state.directional,St.directionalLightShadows.value=ae.state.directionalShadow,St.spotLights.value=ae.state.spot,St.spotLightShadows.value=ae.state.spotShadow,St.rectAreaLights.value=ae.state.rectArea,St.ltc_1.value=ae.state.rectAreaLTC1,St.ltc_2.value=ae.state.rectAreaLTC2,St.pointLights.value=ae.state.point,St.pointLightShadows.value=ae.state.pointShadow,St.hemisphereLights.value=ae.state.hemi,St.sunShadowMatrix.value=ae.state.sunShadowMatrix,St.sunShadowCascade.value=ae.state.sunShadowCascade,St.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,St.spotLightMatrix.value=ae.state.spotLightMatrix,St.spotLightMap.value=ae.state.spotLightMap,St.pointShadowMatrix.value=ae.state.pointShadowMatrix),he.numLightProbeGrids=tt(w.state.lightProbeGridArray),he.currentProgram=Jt,he.uniformsList=null,Jt}function ke(y,V,xe,he,ae){let Ve=Tt.get(y),ft=Ve.currentProgram.id+","+he+","+ae,st=Ve.programVariants.get(ft);return st===void 0?(st=He(y,V,xe),Ve.programVariants.set(ft,st)):(Ve.currentProgram=st,Ve.uniformsList=null,Ve.outputColorSpace=he,Ve.toneMapping=ae),st}function ze(y){if(y.uniformsList===null){let V=y.currentProgram.getUniforms();y.uniformsList=gr.seqWithValue(V.seq,y.uniforms)}return y.uniformsList}function at(y,V){let xe=Tt.get(y);xe.outputColorSpace=V.outputColorSpace,xe.batching=V.batching,xe.batchingColor=V.batchingColor,xe.instancing=V.instancing,xe.instancingColor=V.instancingColor,xe.instancingMorph=V.instancingMorph,xe.skinning=V.skinning,xe.morphTargets=V.morphTargets,xe.morphNormals=V.morphNormals,xe.morphColors=V.morphColors,xe.morphTargetsCount=V.morphTargetsCount,xe.numClippingPlanes=V.numClippingPlanes,xe.numIntersection=V.numClipIntersection,xe.vertexAlphas=V.vertexAlphas,xe.vertexTangents=V.vertexTangents,xe.toneMapping=V.toneMapping}function Ge(y,V,xe,he,ae){V.isScene!==!0&&(V=Qe),Et.resetTextureUnits();let Ve=V.fog,ft=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?V.environment:null,st=Re===null?P.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:sn.workingColorSpace,dt=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,bt=N.get(he.envMap||ft,dt),Ut=he.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,Jt=!!xe.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),St=!!xe.morphAttributes.position,Wt=!!xe.morphAttributes.normal,_n=!!xe.morphAttributes.color,hn=Li;he.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(hn=P.toneMapping);let rn=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,En=rn!==void 0?rn.length:0,vt=Tt.get(he),On=w.state.lights;if(J===!0&&(_e===!0||y!==X)){let mn=y===X&&he.id===R;Ie.setState(he,y,mn)}let tn=!1,en=!1;he.version===vt.__version?vt.needsLights&&vt.lightsStateVersion!==On.state.version||ae.isBatchedMesh&&vt.batching===!1||!ae.isBatchedMesh&&vt.batching===!0||ae.isBatchedMesh&&vt.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&vt.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&vt.instancing===!1||!ae.isInstancedMesh&&vt.instancing===!0||ae.isSkinnedMesh&&vt.skinning===!1||!ae.isSkinnedMesh&&vt.skinning===!0||ae.isInstancedMesh&&vt.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&vt.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&vt.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&vt.instancingMorph===!1&&ae.morphTexture!==null||vt.envMap!==bt||he.fog===!0&&vt.fog!==Ve||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==Ie.numPlanes||vt.numIntersection!==Ie.numIntersection)||vt.vertexAlphas!==Ut||vt.vertexTangents!==Jt||vt.morphTargets!==St||vt.morphNormals!==Wt||vt.morphColors!==_n||vt.morphTargetsCount!==En||vt.numLightProbeGrids!==tt(w.state.lightProbeGridArray)?tn=!0:(vt.outputColorSpace!==st||vt.toneMapping!==hn)&&(en=!0):(tn=!0,vt.__version=he.version);let Ln=vt.currentProgram;(tn===!0||en===!0)&&(Ln=en===!0?ke(he,V,ae,st,hn):He(he,V,ae),re&&he.isNodeMaterial&&re.onUpdateProgram(he,Ln,vt));let fs=!1,Si=!1,bi=!1,nn=Ln.getUniforms(),In=vt.uniforms;if(je.useProgram(Ln.program)&&(fs=!0,Si=!0,bi=!0),he.id!==R&&(R=he.id,Si=!0),fs||X!==y){je.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),nn.setValue($,"projectionMatrix",y.projectionMatrix),nn.setValue($,"viewMatrix",y.matrixWorldInverse);let xn=nn.map.cameraPosition;xn!==void 0&&xn.setValue($,Ue.setFromMatrixPosition(y.matrixWorld)),qt.logarithmicDepthBuffer&&nn.setValue($,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&nn.setValue($,"isOrthographic",y.isOrthographicCamera===!0),X!==y&&(X=y,Si=!0,bi=!0)}if(vt.needsLights&&(On.state.sunShadowMap.length>0&&nn.setValue($,"sunShadowMap",On.state.sunShadowMap,Et),On.state.directionalShadowMap.length>0&&nn.setValue($,"directionalShadowMap",On.state.directionalShadowMap,Et),On.state.spotShadowMap.length>0&&nn.setValue($,"spotShadowMap",On.state.spotShadowMap,Et),On.state.pointShadowMap.length>0&&nn.setValue($,"pointShadowMap",On.state.pointShadowMap,Et)),ae.isSkinnedMesh){nn.setOptional($,ae,"bindMatrix"),nn.setOptional($,ae,"bindMatrixInverse");let mn=ae.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),nn.setValue($,"boneTexture",mn.boneTexture,Et))}ae.isBatchedMesh&&(nn.setOptional($,ae,"batchingTexture"),nn.setValue($,"batchingTexture",ae._matricesTexture,Et),nn.setOptional($,ae,"batchingIdTexture"),nn.setValue($,"batchingIdTexture",ae._indirectTexture,Et),nn.setOptional($,ae,"batchingColorTexture"),ae._colorsTexture!==null&&nn.setValue($,"batchingColorTexture",ae._colorsTexture,Et));let kn=xe.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&Z.update(ae,xe,Ln),(Si||vt.receiveShadow!==ae.receiveShadow)&&(vt.receiveShadow=ae.receiveShadow,nn.setValue($,"receiveShadow",ae.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&V.environment!==null&&(In.envMapIntensity.value=V.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=P_()),Si){if(nn.setValue($,"toneMappingExposure",P.toneMappingExposure),vt.needsLights&&mt(In,bi),Ve&&he.fog===!0&&ot.refreshFogUniforms(In,Ve),ot.refreshMaterialUniforms(In,he,F,D,w.state.transmissionRenderTarget[y.id]),vt.needsLights&&vt.numLightProbeGrids>0){let mn=M,xn=0;for(let ei of w.state.lightProbeGridArray)ei.texture!==null&&(mn.textures[xn]=ei.texture,mn.min[xn]=ei.boundingBox.min,mn.max[xn]=ei.boundingBox.max,mn.resolution[xn]=ei.resolution,mn.intensity[xn]=ei.intensity,xn++);for(let ei in mn)mn[ei].length=xn;In.probesSH.value=mn.textures,In.probesMin.value=mn.min,In.probesMax.value=mn.max,In.probesResolution.value=mn.resolution,In.probesIntensity.value=mn.intensity}gr.upload($,ze(vt),In,Et)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(gr.upload($,ze(vt),In,Et),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&nn.setValue($,"center",ae.center),nn.setValue($,"modelViewMatrix",ae.modelViewMatrix),nn.setValue($,"normalMatrix",ae.normalMatrix),nn.setValue($,"modelMatrix",ae.matrixWorld),he.uniformsGroups!==void 0){let mn=he.uniformsGroups;for(let xn=0,ei=mn.length;xn<ei;xn++){let yr=mn[xn];ht.update(yr,Ln),ht.bind(yr,Ln)}}return Ln}function mt(y,V){y.ambientLightColor.needsUpdate=V,y.sunLights.needsUpdate=V,y.sunLightShadows.needsUpdate=V,y.directionalLights.needsUpdate=V,y.directionalLightShadows.needsUpdate=V,y.pointLights.needsUpdate=V,y.pointLightShadows.needsUpdate=V,y.spotLights.needsUpdate=V,y.spotLightShadows.needsUpdate=V,y.rectAreaLights.needsUpdate=V,y.hemisphereLights.needsUpdate=V}function Kt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return we},this.getActiveMipmapLevel=function(){return ye},this.getRenderTarget=function(){return Re},this.setRenderTargetTextures=function(y,V,xe){let he=Tt.get(y);he.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),Tt.get(y.texture).__webglTexture=V,Tt.get(y.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:xe,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,V){let xe=Tt.get(y);xe.__webglFramebuffer=V,xe.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(y,V=0,xe=0){Re=y,we=V,ye=xe;let he=null,ae=!1,Ve=!1;if(y){let st=Tt.get(y);if(st.__useDefaultFramebuffer!==void 0){je.bindFramebuffer($.FRAMEBUFFER,st.__webglFramebuffer),ue.copy(y.viewport),te.copy(y.scissor),Ae=y.scissorTest,je.viewport(ue),je.scissor(te),je.setScissorTest(Ae),R=-1;return}else if(st.__webglFramebuffer===void 0)Et.setupRenderTarget(y);else if(st.__hasExternalTextures)Et.rebindTextures(y,Tt.get(y.texture).__webglTexture,Tt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ut=y.depthTexture;if(st.__boundDepthTexture!==Ut){if(Ut!==null&&Tt.has(Ut)&&(y.width!==Ut.image.width||y.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(y)}}let dt=y.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(Ve=!0);let bt=Tt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(bt[V])?he=bt[V][xe]:he=bt[V],ae=!0):y.samples>0&&Et.useMultisampledRTT(y)===!1?he=Tt.get(y).__webglMultisampledFramebuffer:Array.isArray(bt)?he=bt[xe]:he=bt,ue.copy(y.viewport),te.copy(y.scissor),Ae=y.scissorTest}else ue.copy(ve).multiplyScalar(F).round(),te.copy(oe).multiplyScalar(F).round(),Ae=Se;if(xe!==0&&(he=ne),je.bindFramebuffer($.FRAMEBUFFER,he)&&je.drawBuffers(y,he),je.viewport(ue),je.scissor(te),je.setScissorTest(Ae),ae){let st=Tt.get(y.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+V,st.__webglTexture,xe)}else if(Ve){let st=V;for(let dt=0;dt<y.textures.length;dt++){let bt=Tt.get(y.textures[dt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+dt,bt.__webglTexture,xe,st)}}else if(y!==null&&xe!==0){let st=Tt.get(y.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,st.__webglTexture,xe)}R=-1};function qe(y){let V=Tt.get(y);return(V.__readFormat!==y.format||V.__readType!==y.type)&&(V.__readFormat=y.format,V.__readType=y.type,V.__formatReadable=qt.textureFormatReadable(y.format),V.__typeReadable=qt.textureTypeReadable(y.type)),V}this.readRenderTargetPixels=function(y,V,xe,he,ae,Ve,ft,st=0){if(!(y&&y.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Tt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ft!==void 0&&(dt=dt[ft]),Array.isArray(dt)&&(dt=dt[0]),dt){let bt=je.getBoundFramebuffer($.READ_FRAMEBUFFER);je.bindFramebuffer($.READ_FRAMEBUFFER,dt);try{let Ut=y.textures[st],Jt=Ut.format,St=Ut.type;y.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+st);let Wt=qe(Ut);if(Wt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=y.width-he&&xe>=0&&xe<=y.height-ae&&$.readPixels(V,xe,he,ae,it.convert(Jt),it.convert(St),Ve)}finally{je.bindFramebuffer($.READ_FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(y,V,xe,he,ae,Ve,ft,st=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Tt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ft!==void 0&&(dt=dt[ft]),Array.isArray(dt)&&(dt=dt[0]),dt)if(V>=0&&V<=y.width-he&&xe>=0&&xe<=y.height-ae){let bt=je.getBoundFramebuffer($.READ_FRAMEBUFFER);je.bindFramebuffer($.READ_FRAMEBUFFER,dt);let Ut=y.textures[st],Jt=Ut.format,St=Ut.type;y.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+st);let Wt=qe(Ut);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _n=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,_n),$.bufferData($.PIXEL_PACK_BUFFER,Ve.byteLength,$.STREAM_READ),$.readPixels(V,xe,he,ae,it.convert(Jt),it.convert(St),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),je.bindFramebuffer($.READ_FRAMEBUFFER,bt);let hn=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Eu($,hn,4),$.bindBuffer($.PIXEL_PACK_BUFFER,_n),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ve),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(_n),$.deleteSync(hn),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,V=null,xe=0){let he=Math.pow(2,-xe),ae=Math.floor(y.image.width*he),Ve=Math.floor(y.image.height*he),ft=V!==null?V.x:0,st=V!==null?V.y:0;Et.setTexture2D(y,0),je.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,xe,0,0,ft,st,ae,Ve),je.unbindTexture()},this.copyTextureToTexture=function(y,V,xe=null,he=null,ae=0,Ve=0){let ft,st,dt,bt,Ut,Jt,St,Wt,_n,hn=y.isCompressedTexture?y.mipmaps[Ve]:y.image;if(xe!==null)ft=xe.max.x-xe.min.x,st=xe.max.y-xe.min.y,dt=xe.isBox3?xe.max.z-xe.min.z:1,bt=xe.min.x,Ut=xe.min.y,Jt=xe.isBox3?xe.min.z:0;else{let nn=Math.pow(2,-ae);ft=Math.floor(y.width*nn),st=Math.floor(y.height*nn),y.isDataArrayTexture?dt=hn.depth:y.isData3DTexture?dt=Math.floor(hn.depth*nn):dt=1,bt=0,Ut=0,Jt=0}he!==null?(St=he.x,Wt=he.y,_n=he.z):(St=0,Wt=0,_n=0);let rn=it.convert(V.format),En=it.convert(V.type),vt;V.isData3DTexture?(Et.setTexture3D(V,0),vt=$.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Et.setTexture2DArray(V,0),vt=$.TEXTURE_2D_ARRAY):(Et.setTexture2D(V,0),vt=$.TEXTURE_2D),je.activeTexture($.TEXTURE0),je.pixelStorei($.UNPACK_FLIP_Y_WEBGL,V.flipY),je.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),je.pixelStorei($.UNPACK_ALIGNMENT,V.unpackAlignment);let On=je.getParameter($.UNPACK_ROW_LENGTH),tn=je.getParameter($.UNPACK_IMAGE_HEIGHT),en=je.getParameter($.UNPACK_SKIP_PIXELS),Ln=je.getParameter($.UNPACK_SKIP_ROWS),fs=je.getParameter($.UNPACK_SKIP_IMAGES);je.pixelStorei($.UNPACK_ROW_LENGTH,hn.width),je.pixelStorei($.UNPACK_IMAGE_HEIGHT,hn.height),je.pixelStorei($.UNPACK_SKIP_PIXELS,bt),je.pixelStorei($.UNPACK_SKIP_ROWS,Ut),je.pixelStorei($.UNPACK_SKIP_IMAGES,Jt);let Si=y.isDataArrayTexture||y.isData3DTexture,bi=V.isDataArrayTexture||V.isData3DTexture;if(y.isDepthTexture){let nn=Tt.get(y),In=Tt.get(V),kn=Tt.get(nn.__renderTarget),mn=Tt.get(In.__renderTarget);je.bindFramebuffer($.READ_FRAMEBUFFER,kn.__webglFramebuffer),je.bindFramebuffer($.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let xn=0;xn<dt;xn++)Si&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Tt.get(y).__webglTexture,ae,Jt+xn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Tt.get(V).__webglTexture,Ve,_n+xn)),$.blitFramebuffer(bt,Ut,bt+ft,Ut+st,St,Wt,St+ft,Wt+st,$.DEPTH_BUFFER_BIT,$.NEAREST);je.bindFramebuffer($.READ_FRAMEBUFFER,null),je.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ae!==0||y.isRenderTargetTexture||Tt.has(y)){let nn=Tt.get(y),In=Tt.get(V);je.bindFramebuffer($.READ_FRAMEBUFFER,pe),je.bindFramebuffer($.DRAW_FRAMEBUFFER,be);for(let kn=0;kn<dt;kn++)Si?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,nn.__webglTexture,ae,Jt+kn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,nn.__webglTexture,ae),bi?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,In.__webglTexture,Ve,_n+kn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,In.__webglTexture,Ve),ae!==0?$.blitFramebuffer(bt,Ut,bt+ft,Ut+st,St,Wt,St+ft,Wt+st,$.COLOR_BUFFER_BIT,$.NEAREST):bi?$.copyTexSubImage3D(vt,Ve,St,Wt,_n+kn,bt,Ut,ft,st):$.copyTexSubImage2D(vt,Ve,St,Wt,bt,Ut,ft,st);je.bindFramebuffer($.READ_FRAMEBUFFER,null),je.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else bi?y.isDataTexture||y.isData3DTexture?$.texSubImage3D(vt,Ve,St,Wt,_n,ft,st,dt,rn,En,hn.data):V.isCompressedArrayTexture?$.compressedTexSubImage3D(vt,Ve,St,Wt,_n,hn.width,hn.height,dt,rn,hn.data):$.texSubImage3D(vt,Ve,St,Wt,_n,ft,st,dt,rn,En,hn):y.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ve,St,Wt,ft,st,rn,En,hn.data):y.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ve,St,Wt,hn.width,hn.height,rn,hn.data):$.texSubImage2D($.TEXTURE_2D,Ve,St,Wt,ft,st,rn,En,hn);je.pixelStorei($.UNPACK_ROW_LENGTH,On),je.pixelStorei($.UNPACK_IMAGE_HEIGHT,tn),je.pixelStorei($.UNPACK_SKIP_PIXELS,en),je.pixelStorei($.UNPACK_SKIP_ROWS,Ln),je.pixelStorei($.UNPACK_SKIP_IMAGES,fs),Ve===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&$.generateMipmap(vt),je.unbindTexture()},this.initRenderTarget=function(y){Tt.get(y).__webglFramebuffer===void 0&&Et.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Et.setTextureCube(y,0):y.isData3DTexture?Et.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Et.setTexture2DArray(y,0):Et.setTexture2D(y,0),je.unbindTexture()},this.resetState=function(){we=0,ye=0,Re=null,je.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}};function Nl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new fn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=yf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let S=0;S<o[h].length;++S)d.push(o[h][S][f]);let g=yf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function yf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Kn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new zn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let S=h.getComponent(f,g);a.setComponent(f+u,g,S)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var D_=new Float64Array(1),Gv=new Int32Array(D_.buffer);var Xt=Math.PI/180,wt=(i,e,t=0)=>new Y(i,t,-e),cn=(i,e)=>[Math.sin(e*Xt)*i,Math.cos(e*Xt)*i],vf=i=>()=>(i=i*16807%2147483647)/2147483647,dn=(i,e,t)=>i+(e-i)*t,Is=i=>i*i*(3-2*i),Mn=(i,e,t)=>Math.max(e,Math.min(t,i));function ai(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new lr(n);return s.colorSpace=Vn,s.anisotropy=8,s}function N_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:u,bricks:f,steel:d,glow:g,clock:S,mix:m}){let p=R=>{let X=0;for(;X<l.length-2&&R>l[X+1].d;)X++;return X},v=R=>!c.seats[p(R)],E=R=>h(R)+(v(R)?12:u(R,c.berm)?50:56),M=new Yt,I=new Hn,w=new Y(0,1,0),_=(R,X,ue)=>{let te=new Qn(R,X,ue.length);return ue.forEach(([Ae,B,C,T,D=0],F)=>te.setMatrixAt(F,M.compose(Ae,I.setFromAxisAngle(w,D),new Y(B,C,T)))),te.castShadow=!1,i.add(te),te},A=(R,X,ue,te)=>{let Ae=Math.max(1,Math.round((X-R)*Xt*240/ue));for(let B=0;B<=Ae;B++)te(m(R,X,B/Ae),B)},G=(R,X,ue)=>n(new bs(new Yi(R),Math.max(12,R.length*3),X,6),ue,!1,!1),P=(R,X=.22)=>s(R,{emissive:R,emissiveIntensity:X}),ee=(R,X,ue,te,Ae,B=30)=>{let C=Math.max(3,Math.round(ue/9)),T=Math.max(2,Math.round(te/11)),D=(le,J,_e,me)=>{for(let Ue=0;Ue<C;Ue++)for(let Ee=0;Ee<T;Ee++){let Qe=(Ue+.3)*J/C,ct=(Ee+.28)*_e/T,_t=J/C*.4,$=_e/T*.5;me(Qe,ct,_t,$,(Ue*7+Ee*13+Math.round(ue))%5<3)}},F=o(512,256,(le,J,_e)=>{f(le,J,_e,Ae,7),D(le,J,_e,(me,Ue,Ee,Qe,ct)=>{le.fillStyle="#d8cdb8",le.fillRect(me-3,Ue-3,Ee+6,Qe+6),le.fillStyle=ct?"#ffd99a":"#1c2430",le.fillRect(me,Ue,Ee,Qe)}),le.fillStyle="rgba(0,0,0,.35)",le.fillRect(0,0,J,6)}),Q=o(512,256,(le,J,_e)=>{le.fillStyle="#150c08",le.fillRect(0,0,J,_e),D(le,J,_e,(me,Ue,Ee,Qe,ct)=>{ct&&(le.fillStyle="#ffcf86",le.fillRect(me,Ue,Ee,Qe))})}),ce=new ln({map:F,roughness:.9,emissive:"#fff",emissiveMap:Q,emissiveIntensity:.75}),ve=s("#2b2320"),oe=new Ct(new an(ue,te,B),[ce,ce,ve,ve,ce,ce]),[Se,j]=t(X+B/2,R);return oe.position.copy(e(Se,j,te/2-.5)),oe.rotation.y=-R*Xt,i.add(oe),oe},re=(R,X,ue,te,Ae=-.2)=>{let B=[];for(let T=R;T<X;T+=3){let D=Math.min(X,T+3),F=(Q,ce)=>e(...t(Q===null?h(Math.max(-45,Math.min(45,ce)))+12:Q,ce),Ae);B.push([F(ue,T),F(ue,D),F(te,D),F(te,T)])}let C=o(256,256,(T,D)=>{T.fillStyle="#16344f",T.fillRect(0,0,D,D);for(let F=0;F<420;F++)T.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][F%3],T.fillRect(a()*D,a()*D,8+a()*34,1.5)});C.wrapS=C.wrapT=Gn,n(r(B,T=>[T,0,T+1,6]),new ln({map:C,emissive:"#fff",emissiveMap:C,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Lt}),!1,!1)},ne=(R,X,ue,te,Ae,B,C)=>{let T=new fn,D=[],F=[],Q=360,ce=new Nt(ue),ve=new Nt("#c9d3ea"),oe=null;for(let j=0;j<=Q;j++){let le=m(te,Ae,j/Q),J=j/Q*15,_e=X*(.45+.3*Math.sin(J*1.7+1)*Math.sin(J*.9)+B*(.24*Math.abs(Math.sin(J*4.3))+.13*Math.abs(Math.sin(J*9.1+2))+.1*a())),me=[le,Math.max(4,_e)];if(oe){let Ue=e(...t(R,oe[0]),-5),Ee=e(...t(R,le),-5),Qe=e(...t(R,oe[0]),oe[1]),ct=e(...t(R,le),me[1]),_t=X*.52,$=C?[Math.max(-4,Math.min(oe[1],_t+a()*X*.1)),Math.max(-4,Math.min(me[1],_t+a()*X*.1))]:[oe[1],me[1]],Rt=e(...t(R,oe[0]),$[0]),At=e(...t(R,le),$[1]);for(let[qt,je]of[[[Ue,Ee,At,Ue,At,Rt],ce],[[Rt,At,ct,Rt,ct,Qe],ve]])for(let Zt of qt)D.push(Zt.x,Zt.y,Zt.z),F.push(je.r,je.g,je.b)}oe=me}T.setAttribute("position",new zt(D,3)),T.setAttribute("color",new zt(F,3));let Se=new Ct(T,new on({vertexColors:!0,side:Lt,fog:!1}));Se.renderOrder=-1,i.add(Se)},pe=(R,X,ue)=>{let te=[],Ae=[];if(A(R,X,ue==="palm"?11:ue==="pine"?7:11,(C,T)=>{let D=E(C)+3+a()*9,F=C+(a()-.5)*1.2,[Q,ce]=t(D,F),ve=(v(C),0),oe=!v(C),Se=ue==="palm"?(oe?52:30)+a()*9:ue==="pine"?(oe?46:26)+a()*10:(oe?42:20)+a()*5;if(ue==="pine"){te.push([e(Q,ce,Se*.1),.8,Se*.2,.8]);for(let[j,le,J]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])Ae.push([e(Q,ce,Se*j),Se*le,Se*J,Se*le,a()*6])}else if(ue==="palm"){te.push([e(Q,ce,Se/2),.7,Se,.7]);for(let j=0;j<9;j++)Ae.push([e(Q,ce,Se),1,1,1,j*.7+a()*.3])}else{te.push([e(Q,ce,Se*.3),.9,Se*.6,.9]);for(let j=0;j<9;j++)Ae.push([e(Q+(a()-.5)*13,ce+(a()-.5)*9,Se*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),_(new jt(.8,1,1,6),s(ue==="palm"?"#7a6248":"#4b3626"),te),ue==="pine")_(new Ms(1,1,8),P("#1f4a2a",.28),Ae);else if(ue==="palm"){let C=[];for(let T=0;T<5;T++){let D=T/5,F=(T+1)/5,Q=(ce,ve)=>new Y(ce*9.5,1.6*Math.sin(ce*2.6)-ce*ce*5,ve*1.25*Math.sin(Math.PI*Math.min(.97,ce+.08)));C.push([Q(D,-1),Q(F,-1),Q(F,1),Q(D,1)])}_(r(C),s("#3d7a35",{side:Lt,emissive:"#3d7a35",emissiveIntensity:.3}),Ae)}else _(new ur(1,1),P("#e9a3bd",.3),Ae)},be=(R,X)=>{let ue=P(X,.35),te=420,Ae=(ce,ve)=>{let[oe,Se]=t(te,R),j=R*Xt;return e(oe+ce*Math.cos(j),Se-ce*Math.sin(j),ve)},B=150;for(let ce of[-60,60])n(new an(7,92,7),ue,!1,!1).position.copy(Ae(ce,46));let C=ce=>{let ve=Math.abs(ce);return ve<=60?30+60*(ve/60)**2:90-62*((ve-60)/90)},T=[];for(let ce=-B;ce<=B;ce+=10)T.push(Ae(ce,C(ce)));G(T,1.5,ue);let D=n(new an(B*2,4,9),ue,!1,!1);D.position.copy(Ae(0,26)),D.rotation.y=-R*Xt;let F=[],Q=[];for(let ce=-B+8;ce<B;ce+=8){let ve=C(ce)-26;ve>2&&F.push([Ae(ce,26+ve/2),.5,ve,.5]),Q.push([Ae(ce,C(ce)+1),1,1,1])}_(new an(1,1,1),ue,F),_(new bn(1,6,5),new on({color:"#ffe2a8",fog:!1}),Q)},we=[],ye={hills:R=>ne(1250,R*1.5,"#33304a",-178,178,.25),mountains:(R,X="#3a3f63",ue=1)=>{ne(1500,R*1.7,X,-178,178,1,ue),ne(1300,R*.62,"#2b2d49",-178,178,.5)},brick:(R,X,ue,te,Ae)=>ee(R,Math.max(X,h(Math.max(-45,Math.min(45,R)))+(v(R)?14:58)),ue,te,Ae),flats:(R,X)=>{let ue=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],te=0;A(R,X,40,Ae=>{let B=48+a()*10,C=h(Ae)+62;ee(Ae,C,36,B,ue[te++%5],26);let T=[];for(let D=0;D<4;D++){let F=(Q,ce,ve)=>{let[oe,Se]=t(C+6+ce*4,Ae),j=Ae*Xt;return e(oe+Q*Math.cos(j),Se-Q*Math.sin(j),B-.5+ve)};T.push([F(-14,D,D*2.2),F(14,D,D*2.2),F(14,D+1,D*2.2),F(-14,D+1,D*2.2)],[F(-14,D+1,D*2.2),F(14,D+1,D*2.2),F(14,D+1,D*2.2+2.2),F(-14,D+1,D*2.2+2.2)])}n(r(T),s(c.colors.seat,{side:Lt}),!1,!1)})},palms:(R,X)=>pe(R,X,"palm"),pines:(R,X)=>pe(R,X,"pine"),blossoms:(R,X)=>pe(R,X,"blossom"),rocks:R=>{let X=[];for(let te=0;te<46;te++){let Ae=a(),B=R+(a()-.5)*13,C=E(B)-(v(B)?6:0)+a()*16,T=(v(B)?3:34)+(1-Math.abs(B-R)/6.5)*17*Ae,D=4+a()*5;X.push([e(...t(C,B),T),D,D*.8,D,a()*6])}_(new qi(1,0),s("#7d6a58",{flatShading:!0}),X),n(new Ms(23,v(R)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(e(...t(E(R)+15,R),v(R)?9:24)),ye.jet(R,3,v(R)?24:58,0,E(R)-(v(R)?4:2))},jet:(R,X,ue,te,Ae)=>{for(let B=0;B<X;B++){let C=R+(X>1?(B/(X-1)-.5)*(te||3.4):0);we.push([e(...t(Ae??E(C)+4,C),0),ue])}},fountain:(R,X)=>{let ue=[];for(let B=R;B<X;B+=2){let C=Math.min(X,B+2),T=3;ue.push([e(...t(h(B)+3,B),T),e(...t(h(C)+3,C),T),e(...t(h(C)+34,C),T+2),e(...t(h(B)+34,B),T+2)])}n(r(ue),new ln({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Lt,roughness:.2}),!1,!1);let te=(X-R)*Xt*200,Ae=Math.max(3,Math.round(te/9));for(let B=0;B<Ae;B++){let C=m(R+1,X-1,B/(Ae-1));we.push([e(...t(h(C)+14,C),3),17+9*Math.sin(B*1.4)**2])}},water:(R,X)=>re(R,X,null,900),pool:R=>{let X=h(R),ue=Re(R)+.3,te=(C,T,D=ue)=>e(...t(X+T,R+C),D),Ae=[[te(-4.4,1.5),te(4.4,1.5),te(4.4,30),te(-4.4,30)]];n(r(Ae),s("#c9b79a",{side:Lt}),!1),n(r([[te(-3,5,ue+.3),te(3,5,ue+.3),te(3,17,ue+.3),te(-3,17,ue+.3)]]),new on({color:"#39c3ee",side:Lt}),!1,!1),n(r([[te(-4.4,30,0),te(4.4,30,0),te(4.4,30,16),te(-4.4,30,16)]]),s("#8d6a4c",{side:Lt}),!1);let B=[];for(let C=0;C<7;C++)B.push([te(-4+C*1.3,22,ue+4),2.6,1.3,2.6]);_(new Ms(1,1,10),P("#e8ddc4",.3),B)},stacks:R=>{for(let Ae of[-3,3]){let B=E(R)+16,[C,T]=t(B,R+Ae);n(new jt(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(e(C,T,31));for(let F of[50,62])n(new jt(4,3.1,4,16),P("#c8423a",.3),!1).position.copy(e(C,T,F))}let[X,ue]=t(E(R)+16,R),te=n(new an(44,13,12),P("#d9d3c4",.25),!0);te.position.copy(e(X,ue,7.5)),te.rotation.y=-R*Xt},truss:()=>{let R=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),X=(B,C,T)=>{let D=[];for(let F=0;F<=24;F++){let Q=F/24*2-1;D.push(e(Q*250,B-60*Q*Q,46+C*(1-Q*Q)))}return G(D,T,R),D},ue=[];for(let B=0;B<4;B++)ue.push([X(272+B*22,34+B*9,1.3),X(272+B*22,26+B*9,.8)]);let te=[];for(let[B,C]of ue)for(let T=1;T<24;T++){let D=B[T],F=C[T+(T%2?0:-1)],Q=D.distanceTo(F),ce=new Ct(new jt(.5,.5,Q,5),R);ce.position.copy(D).add(F).multiplyScalar(.5),ce.quaternion.setFromUnitVectors(w,D.clone().sub(F).normalize()),i.add(ce)}let Ae=[];for(let B=0;B<3;B++)for(let C=0;C<24;C++)Ae.push([ue[B][0][C],ue[B][0][C+1],ue[B+1][0][C+1],ue[B+1][0][C]]);n(r(Ae),s("#3a4658",{side:Lt,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let B of[-1,1])n(new an(16,58,60),s("#4b5566"),!1,!1).position.copy(e(B*252,240,28))},fan:()=>{let R=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),X=330,ue=170,te=[];for(let B=0;B<=30;B++){let C=Math.PI*B/30;te.push(e(Math.cos(C)*ue*1.25,X,34+Math.sin(C)*ue*.72))}G(te,3,R);let Ae=[];for(let B=0;B<30;B++)Ae.push([e(0,X+1,34),te[B],te[B+1],e(0,X+1,34)]);n(r(Ae),new on({color:"#2b3f5c",side:Lt,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let B=0;B<=30;B+=2.5){let C=te[Math.round(B)];G([e(0,X-1,34),e(0,X-1,34).lerp(C,.5),C],1.1,R)}for(let B of[.4,.7])G(te.map(C=>e(0,X-1,34).lerp(C,B)),.8,R)},dome:()=>{let R=new Ct(new bn(330,36,14,0,6.284,0,1.5),new on({color:"#8e97a6",side:Rn,fog:!1}));R.scale.y=.58,R.position.copy(e(0,100,0)),i.add(R);let X=new Ct(new bn(327,36,14,0,6.284,0,1.5),new on({color:"#5c6675",wireframe:!0,fog:!1}));X.scale.y=.58,X.position.copy(R.position),i.add(X);let ue=new Ct(new jt(322,322,72,48,1,!0),new on({color:"#39424f",side:Rn,fog:!1}));ue.position.copy(e(0,100,20)),i.add(ue);for(let[te,Ae]of[[205,118],[150,138]]){let B=[];for(let C=0;C<=48;C++)B.push(e(Math.cos(C/24*Math.PI)*te,100+Math.sin(C/24*Math.PI)*te,Ae));G(B,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let R=o(256,128,(te,Ae,B)=>{te.clearRect(0,0,Ae,B),te.fillStyle="#f4f6fa",te.fillRect(0,0,Ae,26),te.beginPath(),te.moveTo(0,26),te.lineTo(0,120),te.quadraticCurveTo(Ae*.06,60,Ae*.25,52),te.quadraticCurveTo(Ae*.45,46,Ae*.5,70),te.quadraticCurveTo(Ae*.55,46,Ae*.75,52),te.quadraticCurveTo(Ae*.94,60,Ae,120),te.lineTo(Ae,26),te.fill(),te.globalCompositeOperation="destination-out";for(let C=0;C<8;C++)te.fillRect(10+C*31,31,17,13);te.globalCompositeOperation="source-over"});R.wrapS=Gn;let X=[],ue=[];for(let te=-45;te<45;te+=3){let Ae=(C,T)=>e(...t(h(C)+49,C),T),B=(c.hiTop||34)+21;X.push([Ae(te,B-12),Ae(te+3,B-12),Ae(te+3,B),Ae(te,B)]),ue.push([Ae(te,B/2),.6,B,.6])}n(r(X,te=>[te*.5,0,te*.5+.5,1]),new ln({map:R,transparent:!0,alphaTest:.4,side:Lt,emissive:"#fff",emissiveMap:R,emissiveIntensity:.38}),!1,!1),_(new an(1,1,1),s("#d9dfe8"),ue)},zigzag:(R,X)=>{let ue=[],te=Math.round((X-R)/2.6),Ae=[];for(let B=0;B<te;B++){let C=m(R,X,B/te),T=m(R,X,(B+1)/te),D=Q=>40+(Q%2?6:0),F=(Q,ce,ve)=>e(...t(h(Q)+ce,Q),D(ve)+(ce-22)*.1);ue.push([F(C,22,B),F(T,22,B+1),F(T,52,B+1),F(C,52,B)]),B%2===0&&Ae.push([e(...t(h(C)+47,C),21),.7,42,.7])}n(r(ue),s("#e6e9ee",{side:Lt,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),_(new jt(1,1,1,6),s("#c9d0da"),Ae)},span:be,arch:R=>{let[X,ue]=t(640,R),te=[];for(let Ae=0;Ae<=40;Ae++){let B=Ae/40*2-1,C=150*(1-(Math.cosh(B*2.1)-1)/(Math.cosh(2.1)-1));te.push(e(X+B*78,ue,C))}n(new bs(new Yi(te),90,4.2,3),new ln({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:R=>{let[X,ue]=t(620,R),te=P("#b9c0ca",.35),Ae=(B,C,T,D,F=te)=>{n(new jt(B,C,T,18),F,!1,!1).position.copy(e(X,ue,D))};Ae(2.6,7,116,58),Ae(11,7,7,117),Ae(11,11,4,122,new on({color:"#ff6a5a",fog:!1})),Ae(6,10,5,127),Ae(1.8,2.6,24,141),Ae(.4,1.2,28,166)},pins:R=>{let X=c.board[1],ue=(c.board[2]||47)+12,te=R*Xt,Ae=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let B=0;B<7;B++){let C=(B-3)*8.4,[T,D]=t(X,R),F=e(T+C*Math.cos(te),D-C*Math.sin(te),ue+8);n(new jt(.3,.3,8,6),d,!1,!1).position.copy(F).setY(ue+4);let ce=new is;for(let oe=0;oe<16;oe++){let Se=oe/16*6.283,j=oe%2?1.5:3.7;ce[oe?"lineTo":"moveTo"](Math.cos(Se)*j,Math.sin(Se)*j)}let ve=n(new ro(ce),new on({color:Ae[B],side:Lt,fog:!1}),!1,!1);ve.position.copy(F),ve.rotation.y=-te}}};Object.assign(ye,{flag:R=>{let[X,ue]=t(h(R)+74,R);n(new jt(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(e(X,ue,34));let Ae=o(190,100,(D,F,Q)=>{for(let ce=0;ce<13;ce++)D.fillStyle=ce%2?"#f2f2f0":"#b0273a",D.fillRect(0,ce*Q/13,F,Q/13+1);D.fillStyle="#1f2f63",D.fillRect(0,0,F*.4,Q*7/13),D.fillStyle="#fff";for(let ce=0;ce<9;ce++)for(let ve=ce%2;ve<11;ve+=2)D.fillRect(4+ve*6.4,3.5+ce*5.4,2.6,2.6)}),B=new Nn(19,10,14,1),C=B.attributes.position;for(let D=0;D<C.count;D++)C.setZ(D,Math.sin((C.getX(D)+9.5)*.6)*.7);B.computeVertexNormals(),n(B,new ln({map:Ae,side:Lt,emissive:"#fff",emissiveMap:Ae,emissiveIntensity:.28}),!1,!1).position.copy(e(X+9.8,ue,62))},pens:(R,X)=>{let ue=(c.seats[p((R+X)/2)]?.[0]||11)-.6,te=(F,Q,ce)=>e(...t(h(F)+1.2+(ue-1.2)*Q,F),ce),Ae=(F,Q,ce)=>{let ve=[];for(let oe=R;oe<X-.01;oe+=1.5){let Se=Math.min(X,oe+1.5);ve.push([te(oe,F,ce),te(Se,F,ce),te(Se,Q,ce),te(oe,Q,ce)])}return ve};n(r(Ae(0,1,.1)),s("#7d5236",{side:Lt}),!1),n(r(Ae(.3,.72,.18)),s("#356b26",{side:Lt}),!1);let B=(R+X)/2,C=n(r([[te(B,0,0),te(B,1,0),te(B,1,5),te(B,0,2.6)]]),s("#1f5a40",{side:Lt}),!1),T=[];for(let F of[-1,1])for(let Q=0;Q<6;Q++)T.push([te(B+F*(3+Q*.8),.86,.9),1.1,1.8,1]);_(new jt(.42,.5,1,8),s("#e4e8ee"),T);let D=T.map(([F])=>[F.clone().setY(2.1),1,1,1]);_(new bn(.36,8,6),s("#c98f68"),D);for(let F of[-1,1]){let Q=n(new bn(3,16,6,0,7,0,1.2),s("#96633f"),!1);Q.scale.set(1,.12,.8),Q.position.copy(te(B+F*5.4,.5,0))}},ladder:()=>{let R=l[0],X=l[1],ue=.085,[te,Ae]=t(R.r,R.d),[B,C]=t(X.r,X.d),T=Math.hypot(B-te,C-Ae),D=(B-te)/T,F=(C-Ae)/T,Q=F,ce=-D,ve=Q*-te+ce*-Ae>0?1:-1,oe=(_e,me)=>e(te+D*(T*ue+_e)+Q*ve*.35,Ae+F*(T*ue+_e)+ce*ve*.35,me),Se=R.h1,j=[];for(let _e of[-.7,.7])j.push([oe(_e,Se*.66),.16,Se*.68,.16]);_(new an(1,1,1),s("#dfe8e2"),j);let le=Math.atan2(F,D),J=[];for(let _e=Se*.34;_e<Se;_e+=.95)J.push([oe(0,_e),1.4,.11,.11,le]);_(new an(1,1,1),s("#dfe8e2"),J)},backwall:(R,X)=>{let ue=[],te=[],Ae=[],B=T=>{let D=c.seats[p(T)];return[h(T)+D[1]+.4,D[3]]};for(let T=R;T<X-.01;T+=1.5){let D=Math.min(X,T+1.5),[F,Q]=B(T),[ce,ve]=B(D-.01),oe=(Se,j,le)=>e(...t(j,Se),le);ue.push([oe(T,F,0),oe(D,ce,0),oe(D,ce,ve+6),oe(T,F,Q+6)]),te.push([oe(T,F-.5,Q+6.05),oe(D,ce-.5,ve+6.05),oe(D,ce+.7,ve+6.05),oe(T,F+.7,Q+6.05)]),Ae.push([oe(T,F-.15,Q+3),.35,6,.35,T*Xt])}n(r(ue),s("#35705a",{side:Lt,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(te),s("#5d9a80",{side:Lt}),!1),_(new an(1,1,1),s("#2b5a48"),Ae);let C=(T,D,F,Q,ce,ve=512)=>{let[oe,Se]=B(T),j=o(ve,Math.round(ve*F/D),ce),le=new Cn,J=new Ct(new an(D+.8,F+.8,1),s("#1b3a2e")),_e=new Ct(new Nn(D,F),new on({map:j,fog:!1}));_e.position.z=.56,le.add(J,_e),le.position.copy(e(...t(oe+3,T),Se+6+Q+F/2)),le.lookAt(e(0,0,30)),i.add(le);for(let me of[-D*.36,D*.36]){let[Ue,Ee]=t(oe+3.6,T),Qe=T*Xt;n(new jt(.4,.5,Se+6+Q,8),d,!1,!1).position.copy(e(Ue+me*Math.cos(Qe),Ee-me*Math.sin(Qe),(Se+6+Q)/2))}};C(-4.6,22,11,3.5,(T,D,F)=>{T.fillStyle="#071224",T.fillRect(0,0,D,F),T.textBaseline="middle",T.fillStyle="#f5a623",T.font=`400 ${F*.2}px 'Bebas Neue',Impact,sans-serif`,T.textAlign="center",T.fillText("LINE SCORE",D/2,F*.15),T.fillStyle="#fff",["GUEST","HOME"].forEach((Q,ce)=>{let ve=F*(.46+ce*.3);T.font=`400 ${F*.22}px 'Bebas Neue',Impact,sans-serif`,T.textAlign="left",T.fillText(Q,D*.06,ve),T.textAlign="center",["3 7 0","4 8 1"][ce].split(" ").forEach((oe,Se)=>{T.fillStyle=Se?"#fff":"#f5a623",T.fillText(oe,D*(.62+Se*.14),ve),T.fillStyle="#fff"})})}),C(20.5,17,7,1.2,(T,D,F)=>{T.fillStyle="#0d1f3c",T.fillRect(0,0,D,F),T.strokeStyle="#f5a623",T.lineWidth=9,T.strokeRect(9,9,D-18,F-18),T.textAlign="center",T.textBaseline="middle",T.font=`400 ${F*.58}px 'Bebas Neue',Impact,sans-serif`,T.fillStyle="#fff",T.fillText("CAGE NIGHT",D/2,F*.54)}),C(29.5,17,7,1.2,(T,D,F)=>{T.fillStyle="#f2efe2",T.fillRect(0,0,D,F),T.fillStyle="#b0273a",T.textAlign="center",T.textBaseline="middle",T.font=`400 ${F*.58}px 'Bebas Neue',Impact,sans-serif`,T.fillText("HIT IT HERE",D/2,F*.54)})},redseat:R=>{let X=c.seats[p(R)];if(!X)return;let ue=.62,te=n(new an(1.7,1.9,1.5),new on({color:"#e0202c"}),!1,!1);te.position.copy(e(...t(h(R)+m(X[0],X[1],ue),R),m(X[2],X[3],ue)+1.1)),te.rotation.y=-R*Xt}});let Re=R=>{let X=p(R);return Math.max(l[X].h1,l[X+1].h0)};for(let[R,...X]of c.props)ye[R]?.(...X);if(we.length){let R=new on({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:_i});R.onBeforeCompile=te=>{te.uniforms.clock=S,te.vertexShader=`uniform float clock;
`+te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let X=new jt(.35,1,1,8,6,!0);X.translate(0,.5,0),_(X,R,we.map(([te,Ae])=>[te,1.1,Ae,1.1]));let ue=we.map(([te,Ae])=>{let B=new xs(new ji({map:g,color:"#9fd4ff",transparent:!0,opacity:.32,blending:_i,depthWrite:!1}));return B.scale.set(11,Ae*.9,1),B.position.copy(te),B.position.y+=Ae*.55,B});i.add(...ue)}}function U_({S:i,V:e,pol:t,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(oe=>oe[0]==="dome"))return h;let u=vf((a.seed||11)+77),f=a.city??.7,d=(a.props||[]).filter(oe=>oe[0]==="water"),g=(a.props||[]).filter(oe=>oe[0]==="brick"||oe[0]==="flats"),S=(a.props||[]).filter(oe=>oe[0]==="span"),m=(a.props||[]).filter(oe=>oe[0]==="arch"||oe[0]==="needle"),p=.32,v=Math.cos(p),E=Math.sin(p),M=132,I=88,w=24,_={clippingPlanes:[c]},A=[[o[0],-45],[o.at(-1),45]].map(([oe,Se])=>t(oe.r*1.12,Se)),G=(oe,Se,[j,le])=>{let J=Mn((oe*j+Se*le)/(j*j+le*le),0,1);return Math.hypot(oe-j*J,Se-le*J)},P=(oe,Se,j=0)=>{let le=Math.hypot(oe,Se),J=Math.atan2(oe,Se)/Xt,_e=Math.abs(J),me=a.boston&&J>-37&&J<-9;return le>1130||!me&&A.some(Ue=>G(oe,Se,Ue)<150+j)||_e<=50&&le<l(Mn(J,-45,45))+(me?34:80)+j||me&&[[-128,158],[-62,232]].some(([Ue,Ee])=>Math.hypot(oe-Ue,Se-Ee)<19)||d.some(([,Ue,Ee])=>J>Ue-1&&J<Ee+1&&le<915)||g.some(([Ue,Ee,Qe])=>Ue==="flats"?J>Ee-4&&J<Qe+4&&le<l(Mn(J,-45,45))+116:_e<=60&&Math.abs(J-Ee)<22&&le<370)||m.some(Ue=>{let[Ee,Qe]=t(Ue[0]==="arch"?640:620,Ue[1]);return Math.hypot(oe-Ee,Se-Qe)<(Ue[0]==="arch"?96:34)})?!1:!S.some(Ue=>Math.abs(J-Ue[1])<24&&Math.abs(le-420)<34)},ee=new Yt,re=new Hn,ne=new Y(0,1,0),pe=new Nt,be=(oe,Se)=>[oe*v-Se*E,oe*E+Se*v],we=(oe,Se,j,le)=>{if(!j.length)return;let J=new Qn(oe,Se,j.length);j.forEach(([_e,me,Ue,Ee,Qe,ct,_t,$],Rt)=>{J.setMatrixAt(Rt,ee.compose(e(_e,me,Ue),re.setFromAxisAngle(ne,_t),new Y(Ee,Qe,ct))),le&&J.setColorAt(Rt,pe.set($))}),i.add(J),j.close&&h.push(J)},ye=[],Re=[],R=[],X=[],ue=[],te=9,Ae=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],B=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let oe=-te;oe<=te;oe++)for(let Se=-13;Se<=13;Se++){let j=u()<.05+.1*(1-f),le=4,J=2,_e=(M-w)/le,me=(I-w)/J;for(let Ue=0;Ue<le;Ue++)for(let Ee=0;Ee<J;Ee++){let[Qe,ct]=be(oe*M+(Ue+.5)*_e-(M-w)/2,Se*I+(Ee+.5)*me-(I-w)/2),_t=Math.hypot(Qe,ct);if(!P(Qe,ct)){u();continue}if(j||u()<.1*(1.4-f)){for(let Zt=0;Zt<3;Zt++){let Tt=5+u()*4;X.push([Qe+(u()-.5)*_e,ct+(u()-.5)*me,Tt*.95+2,Tt,Tt*1.05,Tt,u()*6,["#24482b","#2c5530","#1d3d28"][Zt]])}continue}let $=Mn((_t-420)/560,0,1),Rt=u()<.1+$*(.25+.6*f),At=Rt?30+u()**1.8*(26+74*$*(.35+f)):15+u()*13,qt=_e-1.5-u()*3,je=me-3-u()*5;(Rt?Re:ye).push([Qe,ct,At/2-.5,qt,At,je,p,(Rt?B:Ae)[Math.floor(u()*(Rt?5:7))]]),!Rt&&u()<.62&&R.push([Qe,ct,At-.5,qt+1.4,5+u()*4,je+1.4,p,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(u()*4)]])}for(let[Ue,Ee]of[[-M/2,-I/2],[0,-I/2],[-M/2,0],[M/4,-I/2],[-M/4,-I/2]]){let[Qe,ct]=be(oe*M+Ue,Se*I+Ee);if(P(Qe,ct,6)&&(ue.push(e(Qe,ct,11)),u()<.75)){let _t=4.2+u()*3,[$,Rt]=be(oe*M+Ue+9,Se*I+Ee+9);X.push([$,Rt,_t+2.5,_t,_t*1.1,_t,0,"#28502e"])}}}let C=(oe,Se,j)=>r(256,256,(le,J)=>{le.fillStyle="#000",le.fillRect(0,0,J,J);for(let _e=0;_e<Se;_e++)for(let me=0;me<oe;me++)u()<j&&(le.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(u()**1.5*4)],le.globalAlpha=.35+u()*.65,le.fillRect((me+.28)*J/oe,(_e+.26)*J/Se,J/oe*.44,J/Se*.5));le.globalAlpha=1}),T=(oe,Se,j,le)=>new ln({roughness:.9,emissive:"#fff",emissiveMap:C(oe,Se,j),emissiveIntensity:le,..._}),D=new ln({color:"#8b8794",roughness:1,..._}),F=new an(1,1,1),Q=oe=>[oe,oe,D,D,oe,oe],ce=([oe,Se])=>{let j=Math.atan2(oe,Se)/Xt;return!!a.boston&&j>-40&&j<-6&&Math.hypot(oe,Se)<l(j)+96},ve=(oe,Se,j)=>{we(oe,Se,j.filter(J=>!ce(J)),!0);let le=j.filter(ce);le.close=!0,we(oe,Se,le,!0)};ve(F,Q(T(4,3,.5,.8)),ye),ve(F,Q(T(7,11,.34,.6)),Re);{let oe=new fn,Se=[-.5,0,.5],j=[.5,0,.5],le=[.5,0,-.5],J=[-.5,0,-.5],_e=[-.5,1,0],me=[.5,1,0];oe.setAttribute("position",new zt([Se,j,me,Se,me,_e,le,J,_e,le,_e,me,j,le,me,J,Se,_e].flat(),3)),oe.computeVertexNormals(),ve(oe,new ln({roughness:.95,..._}),R)}ve(new ur(1,1),new ln({roughness:1,emissive:"#16301c",emissiveIntensity:.5,..._}),X),ue.length&&i.add(new ys(new fn().setFromPoints(ue),new ts({color:"#ffc67a",size:7,map:F_(r),transparent:!0,depthWrite:!1,blending:_i,..._})));{let oe=r(528,352,(J,_e,me)=>{let Ue=_e/M;J.fillStyle="#262a36",J.fillRect(0,0,_e,me),J.fillStyle="#39403c",J.fillRect(w/2*Ue,w/2*Ue,_e-w*Ue,me-w*Ue),J.strokeStyle="#5a5d68",J.lineWidth=6,J.strokeRect(w/2*Ue,w/2*Ue,_e-w*Ue,me-w*Ue),J.fillStyle="rgba(240,205,130,.5)";for(let Ee=0;Ee<12;Ee++)J.fillRect(Ee*_e/12,-1,_e/26,3),J.fillRect(-1,Ee*me/12,3,me/26);for(let[Ee,Qe]of[[0,0],[_e/2,0],[_e/4,0],[_e*.75,0],[0,me/2]])for(let[ct,_t]of[[0,0],[_e,0],[0,me],[_e,me]]){let $=J.createRadialGradient(Ee+ct,Qe+_t,0,Ee+ct,Qe+_t,70);$.addColorStop(0,"rgba(255,196,120,.55)"),$.addColorStop(1,"rgba(255,196,120,0)"),J.fillStyle=$,J.fillRect(0,0,_e,me)}});oe.wrapS=oe.wrapT=Gn;let Se=new Nn(2640,2640),j=Se.attributes.uv;for(let J=0;J<j.count;J++)j.setXY(J,j.getX(J)*2640/M+.5,j.getY(J)*2640/I+.5);Se.rotateX(-Math.PI/2);let le=n(Se,new ln({map:oe,emissive:"#fff",emissiveMap:oe,emissiveIntensity:.35,roughness:1}),!1,!1);le.rotation.y=p,le.position.y=-.4}{let oe=r(4096,256,(j,le,J)=>{j.clearRect(0,0,le,J);for(let[_e,me,Ue]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let Ee=0;Ee<le;){let Qe=Ue*(.4+u()),ct=J*me*(.22+u()**2.2*.7*(.35+.65*f)+.08);j.fillStyle=_e,j.fillRect(Ee,J-ct,Qe+1,ct),j.fillStyle="#ffd9a0";for(let _t=0;_t<Qe*ct/260;_t++)j.globalAlpha=.25+u()*.6,j.fillRect(Ee+2+u()*(Qe-4),J-ct+4+u()*(ct-6),2,2);j.globalAlpha=1,Ee+=Qe}}),Se=new Ct(new jt(1190,1190,150,96,1,!0),new on({map:oe,side:Rn,transparent:!0,alphaTest:.5,fog:!1}));oe.wrapS=Gn,oe.repeat.x=2,Se.position.y=70,i.add(Se)}return h}var F_=i=>i(64,64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)});function O_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h}){let u=new Yt,f=new Hn,d=new Y(0,1,0),g=[],S=[],m=200,p=new an(1,1,1),v=(U,z,H,W=0)=>{let[O,ge]=t(z,45*U);return e(O+U*H*Math.SQRT1_2,ge-H*Math.SQRT1_2,W)},E=(U,z,H)=>{if(!H.length)return;let W=new Qn(U,z,H.length);return H.forEach(([O,ge,Oe,se,Je=0],Te)=>W.setMatrixAt(Te,u.compose(O,f.setFromAxisAngle(d,Je),new Y(ge,Oe,se)))),i.add(W),W},M=(U,z,H,W,O,ge,Oe=!0)=>{let se=n(p,ge,Oe);return se.scale.set(z,H,W),se.position.copy(U),se.rotation.y=O,se},I=(U,z,H)=>Is(Mn((U-z)/(H-z),0,1)),w=(U,z,H)=>(U*z-H)*Math.SQRT1_2,_=(U,z,H)=>(U*z+H)*Math.SQRT1_2,A=o(256,256,(U,z)=>{U.clearRect(0,0,z,z),U.strokeStyle="rgba(196,203,206,.85)",U.lineWidth=5;for(let H=-8;H<=8;H++)U.beginPath(),U.moveTo(H*32,0),U.lineTo(H*32+z,z),U.stroke(),U.beginPath(),U.moveTo(H*32+z,0),U.lineTo(H*32,z),U.stroke()});A.wrapS=A.wrapT=Gn;let G=new ln({map:A,transparent:!0,side:Lt,depthWrite:!1,roughness:.6,metalness:.2}),P=s("#aeb6ba",{metalness:.5,roughness:.45}),ee=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),re=(U,z,H,W=.3)=>{let O=[],ge=[],Oe=[],se=[];U.slice(0,-1).forEach((Te,Ce)=>{let tt=U[Ce+1],He=Te.distanceTo(tt),ke=Math.max(1,Math.round(He/9)),ze=-Math.atan2(tt.z-Te.z,tt.x-Te.x);O.push([Te,tt,tt.clone().setY(tt.y+z),Te.clone().setY(Te.y+z)]),ge.push(He);for(let Ge=0;Ge<=ke;Ge++)Oe.push([Te.clone().lerp(tt,Ge/ke).add(new Y(0,z/2,0)),.17,z,.17]);let at=Te.clone().lerp(tt,.5);at.y+=z,se.push(new Yt().compose(at,new Hn().setFromEuler(new gi(0,ze,Math.atan2(tt.y-Te.y,Math.hypot(tt.x-Te.x,tt.z-Te.z)),"YXZ")),new Y(He+.1,W,W)))});let Je=new Qn(p,H,se.length);se.forEach((Te,Ce)=>Je.setMatrixAt(Ce,Te)),i.add(Je),n(r(O,Te=>[0,0,ge[Te]/3,z/3]),G,!1,!1),E(new jt(1,1,1,6),P,Oe)},ne=new Yt().makeScale(0,0,0),pe=U=>{g.forEach(H=>{H.visible=!!U});let z=U&&U.A.clone().sub(U.E).setY(0).normalize();for(let H of S){let W=H.hide?.(U);H.at.forEach((O,ge)=>H.m.setMatrixAt(ge,(W?W[ge]:z&&O.clone().sub(U.E).dot(z)<215)?ne:H.was[ge])),H.m.instanceMatrix.needsUpdate=!0}};pe.all=U=>{g.forEach(H=>{H.visible=!0});let z=U.map(H=>H.A.clone().sub(H.E).setY(0).normalize());for(let H of S){let W=U.map(O=>H.hide?.(O));H.at.forEach((O,ge)=>H.m.setMatrixAt(ge,U.some((Oe,se)=>W[se]?W[se][ge]:O.clone().sub(Oe.E).dot(z[se])<150)?ne:H.was[ge])),H.m.instanceMatrix.needsUpdate=!0}};let be=U=>o(256,512,(z,H,W)=>{if(z.clearRect(0,0,H,W),U==="pine"){z.fillStyle="#4b3a2c",z.fillRect(H/2-4,W*.1,8,W*.9);for(let se=W*.04,Je=0;se<W*.86;se+=W*.033,Je++){let Te=(8+se/W*118)*(.72+a()*.42);for(let Ce of[-1,1])for(let tt=0;tt<26;tt++){let He=a(),ke=H/2+Ce*He*Te,ze=se+He*12+(a()-.5)*17;z.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],z.globalAlpha=.9,z.beginPath(),z.ellipse(ke,ze,5+a()*9,2+a()*3,Ce*.35,0,7),z.fill()}}z.globalAlpha=1;return}let O=U==="birch",ge=O?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],Oe=(se,Je,Te,Ce,tt,He)=>{let ke=se+Math.sin(Te)*Ce,ze=Je-Math.cos(Te)*Ce;if(z.strokeStyle=ge[He>3?0:1],z.lineWidth=Math.max(1.1,tt),z.lineCap="round",z.beginPath(),z.moveTo(se,Je),z.quadraticCurveTo((se+ke)/2+(a()-.5)*Ce*.16,(Je+ze)/2,ke,ze),z.stroke(),!He){if(U==="oak")for(let Ge=0;Ge<2;Ge++)a()<.5&&(z.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],z.fillRect(ke+a()*6-3,ze+a()*6-3,4,3));return}let at=He>4?2:2+(a()<.55?1:0);for(let Ge=0;Ge<at;Ge++)Oe(ke,ze,Te*.82+(Ge-(at-1)/2)*(.52+a()*.28)+(a()-.5)*.16,Ce*(.68+a()*.16),tt*.64,He-1);He>2&&Oe(dn(se,ke,.6),dn(Je,ze,.6),Te+(a()<.5?-1:1)*(.6+a()*.35),Ce*.6,tt*.45,He-2)};Oe(H/2,W,(a()-.5)*.1,W*(O?.3:.27),O?9:15,6)}),we=(()=>{let U=new Nn(1,1),z=U.clone().rotateY(Math.PI/2),H=Nl([U,z]);return H.translate(0,.5,0),H})(),ye=(U,z,H,W=0)=>{n(new jt(.16,.3,H,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(e(U,z,W+H/2)),n(new bn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(e(U,z,W+H+.2));let Oe=o(190,100,(Te,Ce,tt)=>{for(let He=0;He<13;He++)Te.fillStyle=He%2?"#f2f2f0":"#b0273a",Te.fillRect(0,He*tt/13,Ce,tt/13+1);Te.fillStyle="#1f2f63",Te.fillRect(0,0,Ce*.4,tt*7/13),Te.fillStyle="#fff";for(let He=0;He<9;He++)for(let ke=He%2;ke<11;ke+=2)Te.fillRect(4+ke*6.4,3.5+He*5.4,2.6,2.6)}),se=new Nn(9.5,5.4,12,1),Je=se.attributes.position;for(let Te=0;Te<Je.count;Te++)Je.setZ(Te,Math.sin((Je.getX(Te)+4.7)*1.1)*.4);se.computeVertexNormals(),n(se,new ln({map:Oe,side:Lt,emissive:"#fff",emissiveMap:Oe,emissiveIntensity:.2}),!1,!1).position.copy(e(U+4.95,z,W+H-3.4))};if(l.own===2)return B_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:v,many:E,put:M,run:re,link:G,pipe:P,yellow:ee,box:p,offOf:w,alongOf:_,later:g,woods:S,paintTree:be,cross:we,flagpole:ye}),pe;let Re=l.own===3,R=Math.SQRT1_2,X=(U,z={})=>s(U,{side:Lt,...z}),ue=11,te=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],Ae=U=>{let z=0;for(;z<te.length-2&&U>te[z+1][0];)z++;let[H,W,O]=te[z],[ge,Oe,se]=te[z+1],Je=I(U,H,ge);return[dn(W,Oe,Je),dn(O,se,Je)]},B=(U,z)=>Math.max(ue*I(-z,...Ae(U)),8*I(-(U+z)*R,31,58)*(1-I((z-U)*R,45,120)))*(1-.72*I(-U,74,126)*I(-z,-40,20)),C=(U,z)=>11*I(Math.max(-U-17,Math.hypot(U,z)-m-7),0,50)*I(z,118,165)*(1-I(U,50,130)),T=(U,z,H=0)=>{let W=B(U,z)-C(U,z)+H-(Re?ue:0),O=-100-z,ge=U+12;return Re?e((O-ge)*R,(O+ge)*R,W):e((U-z)*R,(U+z)*R,W)},D=(U,z)=>Re?[(z-U)*R-12,-100-(U+z)*R]:[(U+z)*R,(z-U)*R],F=(U,z)=>({P:U,turn:z,by:(H,W,O,ge=0)=>{let[Oe,se]=t(W,45*H);return U(Oe+H*O*R,se-O*R,ge)}}),Q=F((U,z,H=0)=>T((U+z)*R,(z-U)*R,H),Re?Math.PI/2:0),ce=F((U,z,H=0)=>T((z-U)*R-12,-100-(U+z)*R,H),Re?0:-Math.PI/2),ve=Re?Math.PI*.75:Math.PI/4,oe=(U,z,H)=>{let W=!1;for(let O=0,ge=U.length-1;O<U.length;ge=O++){let[Oe,se]=U[O],[Je,Te]=U[ge];se>H!=Te>H&&z<(Je-Oe)*(H-se)/(Te-se)+Oe&&(W=!W)}return W},Se=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],j=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],le=(U,z)=>{let H=new Yi(U.map(([ge,Oe])=>new Y(ge,0,Oe))).getPoints(28),W=[],O=[];return H.forEach((ge,Oe)=>{let se=H[Math.max(0,Oe-1)],Je=H[Math.min(H.length-1,Oe+1)],Te=Math.hypot(Je.x-se.x,Je.z-se.z),Ce=-(Je.z-se.z)/Te*z/2,tt=(Je.x-se.x)/Te*z/2;W.push([ge.x+Ce,ge.z+tt]),O.unshift([ge.x-Ce,ge.z-tt])}),[...W,...O]},J=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],_e=J.map((U,z)=>le(U,z>1?26:21)),me=J.map((U,z)=>le(U,z>1?33:28)),Ue=[271,-36],Ee=(U,z)=>[Ue[0]+U*Math.cos(z*Xt),Ue[1]+U*Math.sin(z*Xt)],Qe=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(U,z)=>Ee(86,48-z*8))],ct=[[196,-27],[230,-27],[230,28],[196,28]],_t=[[256,-174],[256,-136],[314,-146],[316,-180]],$=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],Rt=(U,z)=>{let[H,W]=t(U,z);return[(H+W)*R,(W-H)*R]},At=(U,z)=>{let[H,W]=t(U,z);return[(W-H)*R-12,-100-(H+W)*R]},qt=(U,z,H=-45,W=45)=>Array.from({length:31},(O,ge)=>U(z,dn(H,W,ge/30))),je=(U,z,H)=>U>0?[z,-H]:[-H,z],Zt=(U,z,H)=>U>0?[H-12,-100-z].map((W,O)=>O?W:-H-12):[z-12,-100+H];{let z=o(2048,2048,(se,Je)=>{let Te=Je/1040,Ce=(Ge,mt)=>{se.beginPath(),Ge.forEach((Kt,qe)=>se[qe?"lineTo":"moveTo"](...Kt)),se.closePath(),se.fillStyle=mt,se.fill()},tt=(Ge,mt,Kt,qe,y,V,xe,he=1.6,ae)=>{for(let Ve=0;Ve<Ge;Ve++){let ft=dn(qe,V,a()),st=dn(y,xe,a());ae&&!ae(ft,st)||(se.globalAlpha=Kt*(.4+a()*.6),se.fillStyle=mt[Math.floor(a()*mt.length)],se.fillRect(ft,st,.5+a()*he,.5+a()*he*.7))}se.globalAlpha=1};se.setTransform(Te,0,0,Te,460*Te,520*Te),se.fillStyle="#6a5037",se.fillRect(-460,-520,1040,1040),tt(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),Ce($,"#526f30"),tt(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(Ge,mt)=>oe($,Ge,mt));{let[Ge,mt]=[-398,-161],Kt="#97846f",qe=(V,xe)=>[Ge+(V+xe)*R,mt+(V-xe)*R],y=(V,xe,he,ae)=>{se.beginPath(),se.arc(V,xe,he,0,6.2832),se.fillStyle=ae,se.fill()};se.save(),Ce([qe(-6,-6),qe(240,-6),qe(240,240),qe(-6,240)],"rgba(0,0,0,0)"),se.clip(),y(Ge+60,mt,95,Kt),se.restore(),Ce([qe(7,7),qe(84,7),qe(84,84),qe(7,84)],"#526f30"),y(Ge,mt,14,Kt),y(Ge+60,mt,9,Kt),se.strokeStyle="#efece2",se.lineWidth=.6;for(let V of[qe(300,0),qe(0,300)])se.beginPath(),se.moveTo(Ge,mt),se.lineTo(...V),se.stroke()}Ce([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),Ce([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let Ge of[-16,-21.5])Ce([[92,Ge],[92,Ge-1.6],[199,Ge-5.6],[199,Ge-3.6]],"rgba(118,104,76,.55)");Ce([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[Ge,mt]of[[118,6.5],[165,6]])se.beginPath(),se.arc(Ge,-36,mt,0,6.2832),se.fillStyle="#96765f",se.fill();tt(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),tt(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),Ce([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),tt(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),Ce([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let Ge of me)Ce(Ge,"#857d6c");for(let[Ge,mt]of[..._e.map(Kt=>[Kt,"#737477"]),[Se,"#77787b"],[j,"#7e7d7b"],[ct,"#85837e"],[Qe,"#8f8e8a"],[_t,"#a08a68"]]){Ce(Ge,mt);let Kt=Ge.map(y=>y[0]),qe=Ge.map(y=>y[1]);tt(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...Kt),Math.min(...qe),Math.max(...Kt),Math.max(...qe),1,(y,V)=>oe(Ge,y,V))}{let Ge=(mt,Kt,qe)=>{se.beginPath(),se.arc(...mt,Kt,0,6.2832),se.fillStyle=qe,se.fill()};se.save(),Ce([Ee(-4,0),Ee(86,-45),Ee(110,0),Ee(86,45)],"rgba(0,0,0,0)"),se.clip(),Ge(Ee(30,0),40,"#9b8f7d"),se.restore(),Ge(Ee(0,0),7,"#9b8f7d"),Ge(Ee(32,0),3,"#b3a893"),se.strokeStyle="#f2efe6",se.lineWidth=.7;for(let mt of[-45,45])se.beginPath(),se.moveTo(...Ee(1,mt)),se.lineTo(...Ee(85,mt)),se.stroke()}se.strokeStyle="rgba(240,240,236,.5)",se.lineWidth=.5;for(let Ge=-280;Ge<-186;Ge+=10)se.beginPath(),se.moveTo(253,Ge),se.lineTo(235,Ge),se.stroke();for(let Ge=92;Ge<250;Ge+=10)se.beginPath(),se.moveTo(Ge,-317),se.lineTo(Ge,-299),se.stroke();{let Ge=se.createLinearGradient(-97,0,-46,0);Ge.addColorStop(0,"rgba(106,80,55,1)"),Ge.addColorStop(.25,"rgba(106,80,55,1)"),Ge.addColorStop(1,"rgba(106,80,55,0)"),se.fillStyle=Ge,se.fillRect(-97,-81,52,56),tt(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let He=Ge=>{se.save(),se.beginPath(),[Ge(0,0),...qt(Ge,200)].forEach((mt,Kt)=>se[Kt?"lineTo":"moveTo"](...mt)),se.clip();for(let mt=-45;mt<60;mt++)se.fillStyle=mt&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",se.fillRect(-440,mt*9.5,880,9.5),se.fillRect(mt*9.5,-440,9.5,880);se.restore()},ke="#4b6b2c",ze="#96765f",at="#6d6e69";Ce([...qt(Rt,201),je(1,200,7),je(1,80,14),je(1,40,24),je(1,0,24),[-24,-14],[-24,0],je(-1,40,24),je(-1,80,14),je(-1,200,7)],ke),He(Rt),Ce([[-20,-20],[58,-19],...qt((Ge,mt)=>{let[Kt,qe]=t(Ge,mt);return[(Kt+qe+50)*R,(qe+50-Kt)*R]},59,-78,78).reverse(),[-19,58]],ze),Ce([[6,6],[64,4],[66,66],[4,64]],ke);{let[Ge,mt]=Rt(50,0);se.beginPath(),se.arc(Ge,mt,5.6,0,6.2832),se.fillStyle=ze,se.fill()}Ce([...qt(At,201),Zt(1,200,25),Zt(1,0,28),Zt(-1,0,25),Zt(-1,200,5.5)],ke),He(At);{let[Ge,mt]=At(43,0);se.beginPath(),se.arc(Ge,mt,58,0,6.2832),se.fillStyle=at,se.fill(),Ce([Zt(1,48,27.4),Zt(1,-3,28.4),Zt(-1,-3,25.8),Zt(-1,51,20.4),[Ge,mt]],at)}se.strokeStyle="#efece2",se.lineWidth=.5;for(let[Ge,mt]of[[Rt,45],[Rt,-45],[At,45],[At,-45]])se.beginPath(),se.moveTo(...Ge(2,mt)),se.lineTo(...Ge(200,mt)),se.stroke()});z.anisotropy=8;let H=188,W=1130,O=new Nn(W,W,H,H);O.rotateX(-Math.PI/2);let ge=O.attributes.position,Oe=O.attributes.uv;for(let se=0;se<ge.count;se++){let Je=ge.getX(se)+45,Te=-ge.getZ(se)-12,Ce=T(Je,Te,-.25);ge.setXYZ(se,Ce.x,Ce.y,Ce.z),Oe.setXY(se,Mn((Je+460)/1040,.004,.996),Mn(1-(Te+520)/1040,.004,.996))}O.computeVertexNormals(),n(O,new ln({map:z,roughness:1}),!1)}let Tt=X("#1b5a3f",{roughness:.85}),Et=X("#17181b",{roughness:1}),N=U=>{let z=[];for(let H=-45;H<=45;H+=3)z.push(U.P(...t(m+.3,H)));return z},b=(U,z,H)=>{let W=[],O=(ge,Oe)=>U.P(...t(m-.1,ge),Oe);for(let ge=0;ge<6;ge++){let Oe=dn(z,H,ge/6),se=dn(z,H,(ge+1)/6);W.push([O(Oe,.15),O(se,.15),O(se,3.7),O(Oe,3.7)])}n(r(W),Tt,!0)};re(N(Q),4,ee,.4),re(N(ce),4,ee,.4),b(Q,-9,4),b(ce,-10,-.8),b(ce,.4,9),re([Q.by(1,68,19),Q.by(1,130,12),Q.by(1,m,7),Q.P(...t(m+.3,45))],4,ee,.3),re([Q.by(-1,75,19),Q.by(-1,140,12),Q.by(-1,m,7),Q.P(...t(m+.3,-45))],4,P,.22);for(let U of[-1,1])re([Q.by(U,6,25),Q.by(U,42,20)],5,P,.2);let Me=(U,z)=>U>0?28-(z-1)*.015:25.4-(z-1)*.1;for(let[U,z,H,W]of[[1,21,45,60],[-1,24,48,76]]){let O=ge=>ce.by(U,ge,Me(U,ge));re([ce.P(...t(m+.3,45*U)),O(m),O(W)],4,ee,.3),re([O(W),O(H)],5,P,.2),re([O(z),O(6)],5,P,.2)}for(let U of[Q,ce])E(new jt(1,1,1,8),s("#f2c81e"),[-1,1].map(z=>[U.P(...t(m+.6,45*z),6),.3,12,.3]));let Ye=()=>{let U=ce,z=14,H=(se,Je,Te)=>[(se*Je+se*Te)*R,(Je-Te)*R],W=[H(-1,1,Me(-1,1)),[-10.5,-22.8],[.5,-25.2],[11.5,-24],H(1,1,Me(1,1))],O=(se,Je,Te,Ce=0)=>{let[tt,He]=W[se],[ke,ze]=W[se+1];return U.P(dn(tt,ke,Je),dn(He,ze,Je)+Ce,Te)},ge=[],Oe=[];re(W.map(se=>U.P(...se)),z,P,.2);for(let se=0;se<4;se++){ge.push([O(se,0,z),O(se,1,z),O(se,1,z+3.2,3.6),O(se,0,z+3.2,3.6)]);let Je=se?0:.3,Te=se<3?1:.97;Oe.push([O(se,Je,.1,.3),O(se,Te,.1,.3),O(se,Te,4.7,.3),O(se,Je,4.7,.3)])}n(r(ge,()=>[0,0,4,1.6]),G,!1,!1),n(r(Oe),Et,!0)};((U,z,H,W,O)=>{re([U.by(-1,4,26),U.P(-z,H),U.P(z,H),U.by(1,4,26)],W,P,.2),n(r([[U.P(-z,H,W),U.P(z,H,W),U.P(z,H+4,W+3.5),U.P(-z,H+4,W+3.5)]],()=>[0,0,9,2]),G,!1,!1),n(r([[U.P(-O,H+.3,.1),U.P(O,H+.3,.1),U.P(O,H+.3,4.6),U.P(-O,H+.3,4.6)]]),Et,!0)})(Q,14,-25,13,11),Ye();{let U=Q,z=(O,ge,Oe,se,Je,Te,Ce)=>{let tt=U.P(O,ge,0);return tt.y=U.P(O,-45,0).y+Oe,M(tt,se,Je,Te,U.turn,Ce)};z(2,-45,4.6,10,9.6,8,s("#23914c")),z(2,-45,9.7,11.4,.6,9.6,s("#17633a")),z(2,-40.9,6.4,5,3,.25,s("#1a743c")),z(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let H=[],W=[U.by(-1,46,28),U.by(-1,8,32),U.P(-15,-30),U.P(15,-30),U.by(1,8,32),U.by(1,40,28)];W.slice(0,-1).forEach((O,ge)=>{let Oe=W[ge+1],se=O.distanceTo(Oe),Je=Math.atan2(-(Oe.z-O.z),Oe.x-O.x);for(let Te=0;Te<se;Te+=1.75)for(let Ce=0;Ce<3;Ce++)H.push([O.clone().lerp(Oe,(Te+Ce%2*.8)/se).setY(Re?-ue+.5+Ce*.95:.5+Ce*.95),1.9+a()*.8,1.1,1.5,Je+a()*.25])}),E(new qi(.62,0),s("#74757a",{flatShading:!0}),H)}let ot=(()=>{let U=o(256,256,(z,H,W)=>{z.fillStyle="#27315c",z.fillRect(0,0,H,W);for(let O=0;O<W;O+=16)z.fillStyle="rgba(0,0,12,.4)",z.fillRect(0,O,H,2.6),z.fillStyle="rgba(255,255,255,.05)",z.fillRect(0,O+3,H,3)});return new ln({map:U,roughness:.75,side:Lt})})(),et=X("#f1f1ec",{roughness:.6}),Fe=s("#8b8a86");{let U=ce,z=-2,H=-36,W=9.6,O=5.2,ge=Ce=>(Ce&&g.push(Ce),Ce),Oe=(Ce,tt,He,ke,ze,at,Ge)=>ge(M(U.P(Ce,tt,He),ke,ze,at,U.turn,Ge)),se=s("#4f6fae",{roughness:.8}),Je=s("#8a7660"),Te=(Ce,tt,He)=>U.P(z+Ce,H+tt,He);Oe(z,H,.5,20,1,11,Fe),Oe(z,H,4.4,19,7.4,10.2,se);for(let Ce of[-1,1])Oe(z+Ce*6.4,H+O+.1,4.6,5.4,6.4,.3,s("#456099"));Oe(z,H+O+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),Oe(z,H,8.2,19.5,.4,10.7,s("#1c2446"));{let ke=[[Te(-W,O,8.3),Te(W,O,8.3),Te(W,O,19),Te(-W,O,19)],[Te(W,-O,8.3),Te(-W,-O,8.3),Te(-W,-O,17.4),Te(W,-O,17.4)],...[-1,1].map(at=>[Te(at*W,-O,8.3),Te(at*W,O,8.3),Te(at*W,O,19),Te(at*W,-O,17.4)])];ge(n(r(ke,at=>at<2?[0,0,1.4,1]:[0,0,.8,1]),ot,!0));let ze=(at,Ge,mt)=>Te(at,Ge,mt+(Ge+O)/(2*O)*(19-17.4)+17.4);ge(n(r([[ze(-W-.9,O+1.4,.95),ze(W+.9,O+1.4,.95),ze(W+.9,-O-3.4,.95),ze(-W-.9,-O-3.4,.95)]]),X("#4a4d50"),!0)),ge(n(r([[ze(-W-.9,O+1.4,-.35),ze(W+.9,O+1.4,-.35),ze(W+.9,O+1.4,.95),ze(-W-.9,O+1.4,.95)],[ze(-W-.9,-O-3.4,-.1),ze(W+.9,-O-3.4,-.1),ze(W+.9,-O-3.4,.95),ze(-W-.9,-O-3.4,.95)],...[-1,1].map(at=>[ze(at*(W+.9),-O-3.4,-.1),ze(at*(W+.9),O+1.4,-.35),ze(at*(W+.9),O+1.4,.95),ze(at*(W+.9),-O-3.4,.95)]),[ze(-W-.9,O+1.4,-.1),ze(W+.9,O+1.4,-.1),ze(W+.9,-O-3.4,-.1),ze(-W-.9,-O-3.4,-.1)]]),et,!0))}for(let Ce of[-1,1])Oe(z+Ce*3.75,H+O+.15,15.6,6.6,4.4,.25,s("#1f2850")),Oe(z+Ce*7.15,H+O+.2,15.6,.25,4.5,.3,et),Oe(z+Ce*9.45,H+O+.1,13.6,.3,10.4,.3,et),Oe(z+Ce*3.75,H+O+.22,13.3,6.8,.2,.3,et);Oe(z,H+O+.22,15.6,.55,4.8,.35,s("#e9e4c9")),Oe(z,H+O+.2,11.2,9.4,2.4,.25,et);{let Kt=function(qe){ge(E(p,Je,qe))},Ce=-W-2.7,tt=[],He=(qe,y,V,xe,he,ae)=>tt.push([Te(qe,y,V),xe,he,ae,U.turn]);He(Ce,2.2,8.4,5.2,.35,6.2);for(let qe of[Ce-2.4,Ce+2.4])for(let y of[5,-.7])He(qe,y,4.2,.4,8.4,.4);for(let[qe,y,V,xe]of[[Ce,5.1,5.2,.25],[Ce-2.5,2.2,.25,6]]){He(qe,y,11.7,V,.3,xe),He(qe,y,9.2,V,.2,xe);let he=8;for(let ae=0;ae<=he;ae++)He(qe+(V>1?(ae/he-.5)*V:0),y+(xe>1?(ae/he-.5)*xe:0),10.2,.16,3,.16)}let ke=11,ze=-1,at=.98,Ge=8.4/ke;for(let qe=0;qe<ke;qe++){let y=ze-qe*at,V=8.4-(qe+1)*Ge;He(Ce,y,V+.1,4.2,.2,1.1),He(Ce-2.2,y,V+1.75,.16,3.4,.16),He(Ce+2.2,y,V+1.75,.16,3.4,.16)}Kt(tt);let mt=[];for(let qe of[Ce-2.2,Ce+2.2])for(let[y,V]of[[3.45,.3],[.1,.7]])mt.push([Te(qe,ze+.5,8.4+y-.4),Te(qe,ze-ke*at+.4,y),Te(qe,ze-ke*at+.4,y+V),Te(qe,ze+.5,8.4+y+V-.4)]);ge(n(r(mt),X("#8a7660"),!0)),Oe(z-W-.1,H+1.6,11.9,.25,6.6,3,et)}}let Ie=o(512,128,(U,z,H)=>{U.fillStyle="#d3ad77",U.fillRect(0,0,z,H);for(let W=0;W<170;W++){U.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,U.lineWidth=1+a()*2;let O=a()*H;U.beginPath(),U.moveTo(0,O),U.bezierCurveTo(z*.3,O+a()*14-7,z*.6,O+a()*14-7,z,O),U.stroke()}U.fillStyle="rgba(70,40,15,.45)";for(let W=0;W<8;W++)U.fillRect(W*64,0,1.8,H)}),Ke=new ln({map:Ie,roughness:.85,side:Lt}),xt=X("#4b372b"),Z=X("#4a4d50"),Le=s("#c59d64"),We=(U,z,H,W,O,ge,Oe,se,Je)=>{let Te=O+ge,Ce=Math.PI/2-z*Math.PI/4+U.turn,tt=(qe,y,V)=>U.by(z,qe,y,V),He=(qe,y,V,xe,he,ae,Ve=ae)=>[tt(qe,V,he),tt(y,xe,he),tt(y,xe,Ve),tt(qe,V,ae)],ke=ot,ze=Oe?1:0,at=(H+W)/2,Ge=W-H;n(r([He(H,W,Te,Te,ze,7.9),He(H,H,O,Te,ze,9,7.9),He(W,W,O,Te,ze,9,7.9)],qe=>qe?[0,0,.5,1]:[0,0,3,1]),ke,!0),n(r([He(H+.2,W-.2,Te-.15,Te-.15,ze,7.8),He(H+.15,H+.15,O+.5,Te,ze,8.8,7.8),He(W-.15,W-.15,O+.5,Te,ze,8.8,7.8)],qe=>qe?[0,0,.5,1]:[0,0,1,1]),Oe?xt:Ke,!1),Oe&&M(tt(at,(O+Te)/2,.5),Ge,1,ge,Ce,Fe),n(r([[tt(H-1,O-1.8,9.9),tt(W+1,O-1.8,9.9),tt(W+1,Te+1,8.1),tt(H-1,Te+1,8.1)]]),Z,!0),n(r([He(H-1,W+1,O-1.85,O-1.85,8.8,9.95),He(H-1.05,H-1.05,O-1.8,Te+1,9.1,9.95,8.15).map((qe,y)=>y===1?tt(H-1.05,Te+1,7.3):qe),He(W+1.05,W+1.05,O-1.8,Te+1,9.1,9.95,8.15).map((qe,y)=>y===1?tt(W+1.05,Te+1,7.3):qe),He(H-1,W+1,Te+1.05,Te+1.05,7.4,8.15)]),et,!1);let mt=[],Kt=s("#24272b");for(let qe=0;qe<5;qe++)mt.push([tt(dn(H+.3,W-.3,qe/4),O,4.5),qe%4?.35:.8,9,qe%4?.35:.8,Ce]);if(E(p,et,mt.filter((qe,y)=>!(y%4)||!Oe)),Oe&&E(p,Kt,mt.filter((qe,y)=>y%4)),Oe||E(p,et,[H,W].map(qe=>[tt(qe,Te,4),.8,8,.8,Ce])),M(tt(at,Te-1.6,ze+1.6),Ge-2,.3,1.5,Ce,Oe?s("#4a608c"):Le),M(tt(at,Te-.5,ze+2.9),Ge-2,1.2,.3,Ce,Oe?s("#4a608c"):Le),Je&&(n(r([He(W-5,W,O-.1,O-.1,0,9)],()=>[0,0,.5,1]),ot,!0),n(r([He(W-4.9,W-.1,O+.1,O+.1,0,8.9)],()=>[0,0,.3,1]),Ke,!1),E(p,et,[[tt(W-5,O-.1,4.5),.5,9,.5,Ce]])),n(r([He(H,W-(Je?9:5),O,O,0,Oe?6:Je?8.6:3.8)],()=>[0,0,Ge/3,1.6]),G,!1,!1),Oe){let qe=[],y=[];for(let Ve of[-.3,0,.3])for(let ft of[Te+.1,Te-.3])qe.push([tt(at+Ve*Ge,ft,6.2),2.9,1.7,.25,Ce]),y.push([tt(at+Ve*Ge,ft+(ft>Te?.1:-.1),6.2),2.3,1.1,.3,Ce]);E(p,et,qe),E(p,s("#2b3440"),y),n(new jt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(tt(z<0?W-2.4:H+2.4,O+3,2.5));let xe=o(512,64,(Ve,ft,st)=>{Ve.fillStyle="#f4f5f2",Ve.fillRect(0,0,ft,st),Ve.fillStyle="#27407c",Ve.font="bold 50px Arial",Ve.textAlign="center",Ve.textBaseline="middle",[...se].forEach((dt,bt)=>Ve.fillText(dt,ft/2+(bt-(se.length-1)/2)*50,st/2+3))}),he=O-2,ae=(Ve,ft)=>tt(at-z*Ve,he,ft);n(r([[ae(-4.4,8.75),ae(4.4,8.75),ae(4.4,9.95),ae(-4.4,9.95)]],()=>[0,0,1,1]),new ln({map:xe,side:Lt}),!1,!1)}};We(Q,1,42,68,18,10,!1,"",!0),We(Q,-1,46,74,18,10,!1),We(ce,1,21,45,27.4,10,!0,"VISITORS"),We(ce,-1,24,48,21.6,10,!0,"HOME");let it=(U,z)=>E(p,z,U.flatMap(([H,W])=>{let O=(ge,Oe,se)=>H.clone().add(new Y(ge*Math.cos(W)+se*Math.sin(W),Oe,-ge*Math.sin(W)+se*Math.cos(W)));return[[O(0,2.5,0),6.4,.25,2.6,W],[O(0,1.5,2.4),6.4,.2,.9,W],[O(0,1.5,-2.4),6.4,.2,.9,W],[O(-2,1.2,0),.3,2.4,3.6,W],[O(2,1.2,0),.3,2.4,3.6,W]]}));it([[ce.by(-1,15,29.5),ve],[ce.by(1,12,34),ve+Math.PI/2],[T(133,-25.5),ve],[T(144,-26),ve]],s("#2b56a8")),it([[ce.by(-1,58,25),ve],[T(155,-26.5),ve],[T(214,-20),ve],[T(214,23),ve]],s("#6b5a49"));{let H=Math.cos(ve+Math.PI/2),W=Math.sin(ve+Math.PI/2),O=T(140,-76),ge=(qe,y,V)=>new Y(O.x+qe*H+V*W,O.y+y,O.z-qe*W+V*H),Oe=[],se=["#77736c","#8a857b","#625f5a","#7f7566"].map(qe=>s(qe,{flatShading:!0})),Je=[[],[],[],[]],Te=ve+Math.PI/2;M(ge(0,1.35,0),6,2.9,3.5,Te,s("#4a4742"));for(let qe=0;qe<5;qe++){let y=.28+qe*.6,V=qe%2*.55;for(let xe of[-1,1]){for(let he=-3.2+V;he<3.3;he+=1.08)Je[Math.floor(a()*4)].push([ge(he+a()*.2,y,xe*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,Te+a()*.2-.1]);for(let he=-1.5+V;he<1.6;he+=1.05)Je[Math.floor(a()*4)].push([ge(xe*(3.12+a()*.22),y,he),.7,.56+a()*.1,.95+a()*.25,Te+a()*.2-.1])}}Je.forEach((qe,y)=>E(new qi(.62,0),se[y],qe.map(([V,xe,he,ae,Ve])=>[V,xe,he,ae,Ve])));let Ce=13,tt=Array.from({length:Ce},(qe,y)=>{let V=y/Ce*6.2832,xe=.9+a()*.2;return[Math.cos(V)*5.3*xe,Math.sin(V)*3.2*xe]}),He=[],ke=(qe,y,V)=>tt.map(([xe,he],ae)=>ge(xe*qe,y+Math.sin(ae*2.3+V)*.08,he*qe)),ze=ke(.9,2.85,0),at=ke(1,3.3,1),Ge=ke(.97,3.85,2),mt=ke(.6,4.02,3),Kt=ge(0,4.05,0);for(let qe=0;qe<Ce;qe++){let y=(qe+1)%Ce;He.push([ze[y],ze[qe],at[qe],at[y]],[at[y],at[qe],Ge[qe],Ge[y]],[Ge[y],Ge[qe],mt[qe],mt[y]],[mt[y],mt[qe],Kt,Kt],[ze[qe],ze[y],ge(0,2.85,0),ge(0,2.85,0)])}n(r(He),X("#8b8a84",{flatShading:!0}),!0)}M(T(272,58,2.8),9,4.6,6,ve-.3,s("#b3282a")),M(T(272,58,5.3),9.4,.4,6.4,ve-.3,s("#2a2c30"));{let U=[];for(let O=-48;O<106;O+=6)U.push([T(O,-60.5,.3),5.8,1.5,1.6,ve]);E(p,s("#86857f"),U);let[z,H]=[177,-51];M(T(z,H,4),20,8.4,8,ve,s("#d9d8cd"));let W=[];for(let O=-9;O<=9;O++)for(let ge of[-4.05,4.05])W.push([T(z+O,H+ge,4),.25,7.8,.2,ve]);E(p,s("#bfbeb2"),W)}re([[198,-44],[150,-44],[104,-43],[103,-25]].map(([U,z])=>T(U,z)),8,P,.2);{let U=n(new bn(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);U.scale.set(1,.13,1),U.position.copy(T(118,-36,-.15)),E(p,s("#f2efe6"),[[T(118,-36,.5),.45,.16,1.9,ve],[T(165,-36,.06),1.4,.2,1.4,ve+Math.PI/4]])}{let U=new Cn,z=s("#1f5a3a",{roughness:.8}),H=s("#eef0ea",{roughness:.6}),W=o(256,128,(Ce,tt,He)=>{Ce.fillStyle="#6f7376",Ce.fillRect(0,0,tt,He);for(let ke=0;ke<12;ke++)for(let ze=-1;ze<18;ze++)Ce.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,Ce.fillRect(ze*16+ke%2*8,ke*He/12,15,He/12-1)}),O=new ln({map:W,roughness:.95,side:Lt});U.position.copy(T(213,4)),U.rotation.y=(Re?Math.PI/2:0)-Math.PI/4,i.add(U);let ge=(Ce,tt,He,ke,ze,at,Ge)=>{let mt=new Ct(p,Ge);return mt.scale.set(Ce,tt,He),mt.position.set(ke,ze,at),mt.castShadow=mt.receiveShadow=!0,U.add(mt),mt};ge(22,9,11,0,4.5,-1,z);for(let Ce of[-10.8,10.8])ge(.9,9,.9,Ce,4.5,7.2,H),ge(.7,9,.7,Ce,4.5,4.5,H);ge(10.5,4.6,.3,.6,5.6,4.6,H),ge(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let Ce=1;Ce<6;Ce++)ge(9.7,.08,.35,.6,3.7+Ce*.63,4.75,s("#b9bab3"));ge(11.4,.35,1.6,.6,3.3,5.2,H),ge(2.2,2.6,.3,-7.8,5.6,4.6,H),ge(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let Ce=0;Ce<4;Ce++)ge(2.2,.6,.2,8.6,7.2-Ce*.85,4.6,H);let Oe=(Ce,tt,He)=>new Y(Ce,tt,He),se=new Ct(r([[Oe(-12.2,9.1,8.6),Oe(12.2,9.1,8.6),Oe(12.2,13,-1),Oe(-12.2,13,-1)],[Oe(-12.2,13,-1),Oe(12.2,13,-1),Oe(12.2,9.1,-8),Oe(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),O);se.castShadow=!0,U.add(se),ge(24.6,.8,.4,0,8.9,8.6,H);for(let Ce of[-11.05,11.05]){let tt=new Ct(r([[Oe(Ce,9,7.6),Oe(Ce,9,-7),Oe(Ce,12.8,-1),Oe(Ce,12.8,-.9)]]),X("#1f5a3a"));U.add(tt)}for(let Ce of[13,21.4]){let tt=new Ct(new jt(1,1,3,10),s("#191b1e"));tt.position.set(Ce,1.5,2.6),U.add(tt)}let Je=[],Te=(Ce,tt,He,ke,ze)=>{for(let at=0;at<ze;at++)Je.push([T(dn(Ce,He,at/(ze-1)),dn(tt,ke,at/(ze-1)),.7),3.4,1.7,1.8,ve+a()*.3])};Te(203,-28,228,-28,5),Te(230,-22,230,24,7),Te(203,29,228,29,5),E(p,s("#5d5e60"),Je)}ye(...(U=>[U.x,-U.z])(Q.P(...t(m+4,-3.7))),34,Q.P(...t(m+4,-3.7)).y),n(new jt(.14,.22,30,7),P,!1).position.copy(ce.P(...t(m+7,1),15));{let U=[],z=[];for(let[ke,ze]of[[-17,24],[-26,14]]){let at=Ge=>-Ge*Xt+ce.turn;for(let Ge=0;Ge<5;Ge++){let mt=Kt=>{let[qe,y]=t(m+9+Ge*2.3,ke);return ce.P(qe+Kt*Math.cos(ke*Xt),y-Kt*Math.sin(ke*Xt),1.2+Ge*1.2)};U.push([mt(0),ze,.28,1.4,at(ke)]);for(let Kt of[-ze/2+.2,0,ze/2-.2]){let qe=mt(Kt),y=1.2+Ge*1.2;qe.y-=y/2,z.push([qe,.2,y,.2,at(ke)])}}}E(p,s("#b9bec2",{metalness:.4,roughness:.4}),U),E(p,s("#6f767b"),z);let[H,W]=t(m+15,4),O=[];for(let ke=0;ke<16;ke++){let ze=ke/16*6.283;O.push([ce.P(H+Math.cos(ze)*9,W+Math.sin(ze)*7,.5),2.6,1.8,2,a()*3])}E(new qi(.6,0),s("#8b8984",{flatShading:!0}),O),E(new bn(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([ke,ze,at])=>[ce.P(H+ke,W+ze,at*.6),at,at,at]));let ge=(ke,ze,at)=>ce.by(1,ke,ze,at),Oe=[],se=[],Je=Math.PI/4+ce.turn;for(let[ke,ze,at,Ge]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])Oe.push([ge(ke,at,0),ge(ze,Ge,0),ge(ze,Ge,11),ge(ke,at,11)]);Oe.push([ge(100,45,11),ge(168,45,11),ge(168,59,11),ge(100,59,11)]),n(r(Oe,ke=>ke===2||ke===3?[0,0,5,4]:[0,0,22,ke===4?5:4]),G,!1,!1);for(let ke of[100,117,134,151,168]){for(let ze of[45,59])se.push([ge(ke,ze,5.5),.3,11,.3,Je]);se.push([ge(ke,52,11),.3,.3,14,Je])}for(let ke of[45,59])se.push([ge(134,ke,11),68,.3,.3,Je]);E(p,P,se);let Te=s("#e0a92a"),Ce=s("#2f62b5"),tt=s("#b8402f"),He=(ke,ze,at,Ge,mt,Kt,qe,y=0)=>M(T(ke,ze,at),Ge,mt,Kt,ve+y,qe);for(let ke of[268,288]){He(ke,-154,5,.6,10,.6,Ce);for(let ze of[-1,1]){let at=He(ke,-154+ze*2,5,.45,10.6,.45,Ce);at.rotation.order="YXZ",at.rotation.x=ze*.38}}He(278,-154,10,21,.5,.5,Ce);for(let ke of[274,282])He(ke,-154,2,2,.3,1,s("#22252a")),He(ke,-154,6,.1,8,.1,P);He(302,-157,5,8,.5,8,Te);for(let[ke,ze]of[[298,-161],[306,-161],[298,-153],[306,-153]])He(ke,ze,5.5,.6,11,.6,Ce);He(302,-157,11.2,9.4,.6,9.4,tt);{let ke=He(293,-157,2.7,12,.3,3,Te);ke.rotation.order="YXZ",ke.rotation.z=.46;for(let ze of[-1.5,1.5]){let at=He(293,-157+ze,3,12,.9,.2,tt);at.rotation.order="YXZ",at.rotation.z=.46}He(308,-157,2.8,.3,5.6,2.6,Ce)}for(let[ke,ze]of[[259,-214],[259,-206],[279,-6]])M(T(ke,ze,4),4,8,4,ve,s("#2f7a4b")),M(T(ke,ze,8.2),4.4,.5,4.4,ve,s("#e9ecea"));re([Ee(26,72),...Array.from({length:13},(ke,ze)=>Ee(85,48-ze*8)),Ee(26,-72)].map(([ke,ze])=>T(ke,ze)),3.4,ee,.35),re([Ee(18,84),Ee(-9,40),Ee(-9,-40),Ee(18,-84)].map(([ke,ze])=>T(ke,ze)),8,P,.2),E(p,s("#fff"),[Ee(50,-45),Ee(70.7,0),Ee(50,45)].map(([ke,ze])=>[T(ke,ze,.15),1.3,.25,1.3,ve]))}{let[U,z]=[-398,-161],H=s("#3d4348"),W=s("#b9ad97"),O=Re?0:-Math.PI/2;for(let ge of[-1,1])M(T(U+14,z+ge*62,3.6),30,7.2,9,O+ge*Math.PI/4*-1+Math.PI/4*1,W),M(T(U+14,z+ge*62,7.6),33,.8,12,O+ge*Math.PI/4*-1+Math.PI/4,H);re([T(U+6,z-40),T(U-22,z-14),T(U-22,z+14),T(U+6,z+40)],16,P,.3),E(p,s("#fff"),[[U+127,z],[U+64,z-64],[U+64,z+64]].map(([ge,Oe])=>[T(ge,Oe,.2),1.4,.3,1.4,ve]))}{let U=Re?Q:ce,z=o(512,Re?300:256,(He,ke,ze)=>{He.fillStyle="#f4f5f2",He.fillRect(0,0,ke,ze);let at=Re?74:8;He.fillStyle="#2446a4",He.fillRect(8,at,ke-16,ze-at-8),He.textAlign="center",He.font="bold 40px Arial",He.fillStyle="#f4f5f2",He.fillText("HOME",92,at+46),He.fillText("GUEST",ke-96,at+46),He.font="bold 30px Arial",He.fillText("INN",256,at+140);for(let[Ge,mt]of[["BALL",96],["STRIKE",256],["OUT",ke-96]])He.fillText(Ge,mt,ze-44);He.fillStyle="#15181c",He.fillRect(48,at+58,88,66),He.fillRect(ke-140,at+58,88,66),He.fillRect(232,at+24,48,78)}),[H,W,O,ge,Oe]=Re?[123,20,15,8.8,12]:[168,22,14,7,17],se=U.by(-1,H,W,Oe),Je=new Cn,Te=s(Re?"#6a5a48":"#3b3a3c");Je.position.copy(se),Je.lookAt(U.P(0,30,Oe-3));let Ce=new Ct(p,s("#83898d")),tt=new Ct(new Nn(O,ge),new on({map:z,color:"#c9c9c9"}));Ce.scale.set(O+.4,ge+.4,.8),Ce.castShadow=!0,tt.position.z=.45,Je.add(Ce,tt);for(let He of[-O*.25,O*.25]){let ke=new Ct(p,Te);ke.scale.set(1.1,Oe,.9),ke.position.set(He,-Oe/2-1,-.7),Je.add(ke)}i.add(Je)}let lt=["oak","oak","bare","bare","bare","birch","pine","pine"].map(U=>({k:U,l:[],m:new on({map:be(U),alphaTest:.32,side:Lt,color:U==="pine"?"#b9c5b2":"#cfcdca"})})),ht=(U,z,H,W)=>[[0,0],[W,0],[-W,0],[0,W],[0,-W]].some(([O,ge])=>oe(U,z+O,H+ge)),It=(U,z,H,W)=>{let O=Math.hypot(U,z),ge=Math.atan2(U,z)/Xt,Oe=w(1,U,z),se=w(-1,U,z),Je=_(1,U,z),Te=_(-1,U,z);return Math.abs(ge)<=47&&O<m+9||Je>-34&&Je<m+12&&Oe>-2&&Oe<H(Je)||Te>-34&&Te<m+12&&se>-2&&se<W(Te)||O<52},Xe=(U,z)=>{if([Se,ct].some(O=>ht(O,U,z,5))||ht(j,U,z,12)||me.some(O=>ht(O,U,z,6))||[Qe,_t,$].some(O=>ht(O,U,z,4))||U>150&&U<200&&z<-24&&z>-96||U>-64&&U<200&&z<-20&&z>-104||It((U-z)*R,(U+z)*R,()=>30,O=>O<78?36:O<130?27:12))return!0;let H=-100-z,W=U+12;return!!It((H-W)*R,(H+W)*R,O=>O>88&&O<176?66:40,()=>30)},kt=T(45,-12),Mt=(U,z,H,W,O)=>{let ge=O??(W?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),Oe=ge>5?.48:.7;lt[ge].l.push([T(U,z,-.5),H*Oe,H,H*Oe,a()*6])};for(let U=-500;U<560;U+=10)for(let z=-520;z<460;z+=10){let H=U+a()*9,W=z+a()*9,O=T(H,W),ge=C(H,W);if(ge>.1&&ge<7.5||Math.hypot(O.x-kt.x,O.z-kt.z)>432||Xe(H,W))continue;let Oe=[[34,0],[-34,0],[0,34],[0,-34]].some(([Je,Te])=>Xe(H+Je,W+Te));if(a()>(Oe?.97:.46))continue;let se=a()<(W<-230&&H<40&&H>-110?.75:W<-100?.3:.24);Mt(H,W,(se?50:43)*(.72+a()*.5),se)}for(let[U,z,H,W]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])Mt(U,z,H,W>5,W);let ut=[[0,0]];for(let U of[70,130,196])for(let z=-45;z<=45;z+=7.5)ut.push(t(U,z));for(let U of[-1,1])ut.push([U*62,26],[U*40,6]);let Dt=(U,z,H)=>{let W=U.x,O=-U.z,ge=Math.atan2(z.x-W,-z.z-O),Oe=ut.map(([Je,Te])=>[Math.atan2(Je-W,Te-O),Math.hypot(Je-W,Te-O)]),se=(Je,Te)=>Math.abs(((Je-Te)/Xt+540)%360-180);return H.map(([Je,Te,Ce])=>{let tt=Je.x-W,He=-Je.z-O,ke=Math.hypot(tt,He),ze=Math.atan2(tt,He);if(ke<120&&se(ze,ge)<85||ke<Te*.9)return!0;let at=Math.atan(Te*.5/ke)/Xt+1.5;return Oe.some(([Ge,mt])=>ke<mt&&se(ze,Ge)<at&&U.y*(1-ke/mt)<Je.y+Ce*.97)})},Sn=[[e(0,Re?-106:-124,Re?47:54),e(0,66)],[e(0,-62,31),e(0,105)]];for(let U of lt)U.l.sort((z,H)=>z[0].lengthSq()-H[0].lengthSq());for(let U of lt){let z=E(we,U.m,U.l);z&&(z.renderOrder=1,z.frustumCulled=!1,S.push({m:z,hide:(H=>W=>W?Dt(W.E,W.A,U.l):H??=Sn.map(([O,ge])=>Dt(O,ge,U.l)).reduce((O,ge)=>O.map((Oe,se)=>Oe||ge[se])))(null),at:U.l.map(H=>H[0]),was:U.l.map((H,W)=>{let O=new Yt;return z.getMatrixAt(W,O),O})}))}{let U=o(4096,256,(H,W,O)=>{H.clearRect(0,0,W,O);for(let[ge,Oe,se]of[[100,.92,.5],[160,.74,.22]]){for(let Je=0;Je<ge;Je++){let Te=O*Oe*(.72+a()*.28),Ce=a()*W;H.drawImage(lt[a()<.3?6:Math.floor(a()*5)].m.map.image,Ce-Te*.36,O-Te,Te*.72,Te)}H.globalCompositeOperation="source-atop",H.fillStyle=`rgba(170,162,158,${se})`,H.fillRect(0,0,W,O),H.globalCompositeOperation="source-over"}});U.wrapS=Gn;let z=new Ct(new jt(465,465,86,72,1,!0),new on({map:U,side:Rn,transparent:!0,alphaTest:.3}));U.repeat.x=2,z.position.set(kt.x,Re?31:40,kt.z),i.add(z)}{let U=o(256,128,(H,W,O)=>{H.clearRect(0,0,W,O);for(let ge=0;ge<230;ge++){let Oe=W*(.5+(a()-.5)*.5),se=(Oe-W/2)/W*2.4+(a()-.5)*.8,Je=O*(.35+a()*.6);H.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],H.lineWidth=1+a()*1.8,H.beginPath(),H.moveTo(Oe,O),H.quadraticCurveTo(Oe+se*Je*.3,O-Je*.6,Oe+se*Je*.8,O-Je),H.stroke(),a()<.5&&(H.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],H.fillRect(Oe+se*Je*.7,O-Je*.9,5,4))}}),z=[];for(let H=-330;H<420;H+=8)for(let W=-400;W<340;W+=8){let O=H+a()*7,ge=W+a()*7,Oe=Math.hypot(O-(Re?0:60),ge-(Re?-190:60));if(Oe>330||Xe(O,ge)||a()>(Oe<210?.85:.3))continue;let se=4+a()*5;z.push([T(O,ge,-.3),se*1.9,se,se*1.9,a()*6])}E(we,new on({map:U,alphaTest:.4,side:Lt,color:"#c9bda9"}),z)}{let U=o(512,128,(W,O,ge)=>{W.clearRect(0,0,O,ge);for(let Oe=0;Oe<900;Oe++){let se=a()*O,Je=ge*(.25+a()*.6);W.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],W.lineWidth=1+a()*1.6,W.beginPath(),W.moveTo(se,ge),W.quadraticCurveTo(se+a()*14-7,ge-Je*.6,se+a()*34-17,ge-Je),W.stroke()}}),z=[],H=(W,O)=>W.slice(0,-1).forEach((ge,Oe)=>{let se=W[Oe+1];z.push([ge,se,se.clone().setY(se.y+O),ge.clone().setY(ge.y+O)])});U.wrapS=Gn;for(let W of[5,12,20]){let O=[];for(let ge=-45;ge<=9;ge+=3)O.push(Q.P(...t(m+W+a()*2,ge)));H(O,5+W*.2)}for(let W of[13,21,30]){let O=[];for(let ge=80;ge<=206;ge+=9)O.push(Q.by(-1,ge,(ge<130?8:0)+W+a()*3));H(O,5+W*.14)}for(let W of[5,12]){let O=[];for(let ge=26;ge<=45;ge+=3)O.push(ce.P(...t(m+W,ge)));H(O,5+W*.2)}n(r(z,W=>[W*.31,0,W*.31+.31,1]),new on({map:U,alphaTest:.35,side:Lt,color:"#ded3c0"}),!1,!1)}let yn=Re?ce:Q;for(let U of Re?[-1,1]:[1])for(let z=78;z<(Re?170:104);z+=7+a()*12)h.push(yn.by(U,z,(Re&&U>0?34:24)+a()*4));for(let U=0;U<7;U++)h.push(T(201-a()*1.5,-12+U*4+a()*2));for(let U=0;U<9;U++)h.push(T(66+U*4.4+a()*3,Re?-66-a()*6:-46-a()*10));return pe.thin=U=>{for(let z of S)z.m.count=Math.ceil(z.at.length*(.25+.75*U))},pe}function B_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:u,put:f,run:d,link:g,pipe:S,yellow:m,box:p,offOf:v,alongOf:E,later:M,woods:I,paintTree:w,cross:_,flagpole:A}){let G=[21.8,230.5],P=74/99.6,ee=-66.6/99.6,re=(C,T,D=0)=>e(G[0]+P*C-ee*T,G[1]+ee*C+P*T,D),ne=(C,T)=>(C-G[0])*-ee+(T-G[1])*P,pe=Math.atan2(-ee,P)*-1,be=(C,T)=>{let D=Math.atan2(C,T)/Xt,F=Math.hypot(C,T);return D>-46&&D<-9&&F>207+Math.max(0,D+20)*1.6&&F<330&&ne(C,T)<-13},we=(C,T={})=>s(C,{side:Lt,...T});{let D=new Nn(1300,1300,170,170);D.rotateX(-Math.PI/2),D.translate(0,0,-60);let F=D.attributes.position,Q=[],ce=new Nt,ve=new Nt("#5f7236"),oe=new Nt("#7d7a45"),Se=new Nt("#97928b"),j=new Nt("#6b5239");for(let J=0;J<F.count;J++){let _e=F.getX(J),me=-F.getZ(J),Ue=Math.hypot(_e,me),Ee=Math.atan2(_e,me)/Xt,Qe=Ue<212&&Math.abs(Ee)<70||Math.max(Math.abs(_e),Math.abs(me))<60;F.setY(J,Qe?-.8:-.25),ce.copy(ve).lerp(oe,a()*.9),(v(1,_e,me)>38&&E(1,_e,me)<175&&(me>-60||_e>40)||Ue>345&&Ee<0&&Ee>-75)&&ce.lerp(j,.55+a()*.4),be(_e,me)&&ce.copy(Se).multiplyScalar(.9+a()*.16),Q.push(ce.r,ce.g,ce.b)}D.setAttribute("color",new zt(Q,3)),D.computeVertexNormals();let le=o(512,512,(J,_e)=>{J.fillStyle="#fff",J.fillRect(0,0,_e,_e);for(let me=0;me<9e3;me++)J.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],J.globalAlpha=.2+a()*.4,J.fillRect(a()*_e,a()*_e,1+a()*3,1+a()*3)});le.wrapS=le.wrapT=Gn,le.repeat.set(30,30),n(D,new ln({vertexColors:!0,map:le,roughness:1}),!1).receiveShadow=!1}n(r([[re(-420,-11,.06),re(520,-11,.06),re(520,11,.06),re(-420,11,.06)]]),we("#6e6e73"),!1);{let C=[];for(let T=-300;T<420;T+=26)C.push([re(T,-.25,.12),re(T+12,-.25,.12),re(T+12,.25,.12),re(T,.25,.12)]);n(r(C),we("#cfc27a"),!1)}{let C=[],T=[];for(let D of[-250,-150,-58,34,200])C.push([re(D,14,16),.9,32,.9,0]),T.push([re(D,14,29),7,.5,.5,pe+Math.PI/2]);u(new jt(.42,.55,1,7),s("#6d5a48"),C),u(p,s("#5d4c3d"),T)}{let C=[];for(let F=-45;F<=45;F+=3)C.push(e(...t(l(F)+.3,F)));d(C,4,m,.34);let T=[],D=(F,Q)=>e(...t(l(F)-.1,F),Q);for(let[F,Q]of[[-12,-4],[-2.4,14.6]])for(let ce=0,ve=6;ce<ve;ce++){let oe=dn(F,Q,ce/ve),Se=dn(F,Q,(ce+1)/ve);T.push([D(oe,.25),D(Se,.25),D(Se,3.75),D(oe,3.75)])}n(r(T),we("#1d5f45",{roughness:.85}),!0),u(new jt(1,1,1,7),S,[-4,-3.2,-2.4].map(F=>[D(F,2.3),.24,4.6,.24]))}d([e(...t(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,S,.22),d([e(...t(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,S,.22);{let C=[h(-1,14,27),e(-15,-20),e(12,-20),h(1,14,24)],T=s("#8a7862");d(C,14,S,.22),d(C,7,S,.16),M.push(n(r([[e(-15,-20,14),e(12,-20,14),e(12,-15.5,18),e(-15,-15.5,18)]],()=>[0,0,9,2]),g,!1,!1));for(let D=0;D<3;D++){let F=C[D].clone().lerp(C[D+1],.5),Q=C[D+1].clone().sub(C[D]);F.y=.5,f(F,Q.length(),1,.5,-Math.atan2(Q.z,Q.x),T)}n(r([[e(-13,-20.3,1.4),e(9.5,-20.3,1.4),e(9.5,-20.3,6.2),e(-13,-20.3,6.2)]]),we("#174f3a",{roughness:1}),!0)}M.push(f(e(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[C,T,D,F]of[[-1,17,39,24],[1,14,34,20]]){let Q=(J,_e,me)=>h(C,J,_e,me),ce=F+9,ve=s("#1f3a2c"),oe=(J,_e,me,Ue,Ee,Qe)=>[Q(J,me,Ee),Q(_e,Ue,Ee),Q(_e,Ue,Qe),Q(J,me,Qe)],Se=Math.PI/2-C*Math.PI/4;C<0?n(r([oe(T,D,ce,ce,.6,6.6),oe(T,T,F,ce,.6,6.8),oe(D,D,F+3,ce,.6,6.8)]),we("#1f7152",{roughness:.9}),!0):n(r([oe(T,T,F,ce,0,7),oe(D,D,F,ce,0,7)],()=>[0,0,3,2.3]),g,!1,!1),n(r([[Q(T-1.4,F-2,8.8),Q(D+1.4,F-2,8.8),Q(D+1.4,ce+1,7.3),Q(T-1.4,ce+1,7.3)]]),we("#33423b"),!0),n(r([oe(T-1.4,D+1.4,F-2,F-2,7.7,8.7),oe(T-1.4,D+1.4,ce+1,ce+1,6.4,7.25)]),we("#1a2f24"),!1),n(r([oe(T-1.4,D+1.4,F-2.05,F-2.05,8.68,8.92)]),we("#c9d2cf"),!1),f(Q((T+D)/2,ce-1.6,1.7),D-T-2,.25,1.4,Se,s("#b9bdb8")),f(Q((T+D)/2,ce-.3,3),D-T,.5,.3,Se,ve),f(Q((T+D)/2,F,.5),D-T,1,.4,Se,ve);let j=[],le=4;for(let J=0;J<=le;J++)for(let _e of[F,ce])j.push([Q(dn(T+.3,D-.3,J/le),_e,_e===F?3.8:3.4),.5,_e===F?7.6:6.8,.5,Se]);u(p,ve,j);for(let J=0;J<=le;J++)for(let _e of[-1,1]){let me=dn(T+.3,D-.3,J/le),Ue=Q(me,F,5.6),Ee=Q(Mn(me+_e*2.3,T,D),F,7.7),Qe=Ue.distanceTo(Ee);if(Qe<2.4)continue;let ct=n(new jt(.2,.2,Qe,5),ve,!1);ct.position.copy(Ue).lerp(Ee,.5),ct.quaternion.setFromUnitVectors(new Y(0,1,0),Ee.clone().sub(Ue).normalize())}if(n(r([oe(T,D-3.5,F,F,1,6.6)],()=>[0,0,6,1.9]),g,!1,!1),n(new jt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(Q(D-2,F+3,1.5)),C<0){let J=o(256,64,(Ue,Ee,Qe)=>{Ue.fillStyle="#e9ebe6",Ue.fillRect(0,0,Ee,Qe),Ue.fillStyle="#2a62b8",Ue.font="bold 50px Arial",Ue.textAlign="center",Ue.textBaseline="middle",[..."HOME"].forEach((ct,_t)=>Ue.fillText(ct,Ee*(.16+_t*.227),Qe/2+3))}),_e=F-2.15,me=(T+D)/2;n(r([[Q(me+3,_e,7.5),Q(me-3,_e,7.5),Q(me-3,_e,8.65),Q(me+3,_e,8.65)]],()=>[1,0,0,1]),new on({map:J,side:Lt}),!1,!1)}}let ye=(C,T,D,F,Q)=>{let ce=[],ve=[];for(let oe=0;oe<5;oe++)ce.push([C(0,oe*2.3,1.2+oe*1.25-(F==="#f0f2f0"?.3:0)),D,F==="#f0f2f0"?.9:.28,1.5,T]),ve.push([C(0,oe*2.3-1.1,.5+oe*1.2),D,.2,.9,T]);u(p,s(F,{roughness:.5}),ce);for(let oe of[-D/2+.2,D/2-.2])for(let Se=0;Se<5;Se++)ve.push([C(oe,Se*2.3,(4+Se*1.25)/2),.18,4+Se*1.25,.18,T]);ve.push([C(0,10.4,9.2),D,.2,.2,T],[C(0,10.4,7.6),D,.2,.2,T]),u(p,s(F==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),ve);for(let oe=0;oe<5;oe++)for(let Se=1.5-D/2;Se<D/2;Se+=2.4)a()<Q&&c.push(C(Se,oe*2.3,1.2+oe*1.25))};for(let[C,T,D]of[[-1,66,33],[1,52,30]])ye((F,Q,ce)=>h(C,T+F,D+Q,ce),Math.PI/2-C*Math.PI/4,17,"#2b63c9",.45);{let C=16.3*Xt;ye((T,D,F)=>{let[Q,ce]=t(l(-16.3)+5+D,-16.3);return e(Q+T*Math.cos(C),ce+T*Math.sin(C),F)},C,22,"#f0f2f0",.3)}A(...t(214,-8.3),27);{let[C,T]=t(200,-2.2),D=2.2*Xt,F=s("#e6e9e4");f(e(C,T,4.4),17,8.8,11,D,s("#23402f")),f(e(C,T,9),19,.5,13,D,F),f(e(C+4,T-5.6,5.4),4.6,3,.3,D,s("#141a17")),f(e(C-4.6,T-5.6,3.6),3,6.8,.3,D,F)}{let C=[];for(let D=-40;D<-20;D+=1.9+a()*2.4){let F=1.5+a()*1.7;C.push([e(...t(l(D)+11+a()*5,D),F*.35),F*1.3,F*.85,F,a()*3])}u(new qi(1,0),s("#96938c",{flatShading:!0}),C);let T=s("#6b5a49");for(let D of[-35.5,-27]){let F=e(...t(l(D)+23,D)),Q=-D*Xt,ce=Math.cos(Q),ve=Math.sin(Q),oe=(Se,j)=>F.clone().add(new Y(Se*ve,j,Se*ce));f(oe(0,2.5),6,.25,2.5,Q,T),f(oe(2.3,1.5),6,.2,.9,Q,T),f(oe(-2.3,1.5),6,.2,.9,Q,T),f(oe(0,1.2),4.4,2.3,.3,Q,T)}}{let[C,T]=t(187,-48.5);f(e(C,T,4),4.2,8,4.2,.6,s("#e9ecea")),f(e(C,T,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let Re=(C,T,D,F,Q,ce,ve,oe=.32)=>{let Se=new Cn;Se.position.copy(C),Se.rotation.y=Q;let j=new Ct(p,ce);j.scale.set(T,F,D),j.position.y=F/2,j.castShadow=!0,Se.add(j);let le=(Qe,ct,_t)=>new Y(Qe,ct,_t),J=T/2+1,_e=D/2+1,me=F+T*oe,Ue=new Ct(r([[le(-J,F,_e),le(-J,F,-_e),le(0,me,-_e),le(0,me,_e)],[le(J,F,-_e),le(J,F,_e),le(0,me,_e),le(0,me,-_e)]]),ve);Ue.castShadow=!0;let Ee=new Ct(r([[le(-T/2,F,D/2),le(T/2,F,D/2),le(0,me-.4,D/2),le(0,me-.4,D/2)],[le(-T/2,F,-D/2),le(T/2,F,-D/2),le(0,me-.4,-D/2),le(0,me-.4,-D/2)]]),ce);return Se.add(Ue,Ee),i.add(Se),Se},R=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],X=new on({color:"#39434d"}),ue=s("#f7f7f3"),te=[[],[]];R.forEach(([C,T,D,F,Q,ce,ve],oe)=>{let Se=Re(re(C,T),Q,ce,ve,pe+(oe%2?0:Math.PI/2),we(D),we(F),.3);for(let j of[-1,1])for(let le of[-1,0,1])for(let J of["z","x"]){let _e=le*(J==="z"?Q:ce)*.31;for(let[me,Ue,Ee]of[[te[0],1,.16],[te[1],.74,.26]]){let Qe=new Dn;Qe.scale.set(J==="z"?3.4*Ue:Ee,4.6*(Ue+.06),J==="z"?Ee:3.4*Ue),Qe.position.set(J==="z"?_e:j*(Q/2+.05),ve*.55,J==="z"?j*(ce/2+.05):_e),Se.add(Qe),me.push(Qe)}}}),[ue,X].forEach((C,T)=>{i.updateMatrixWorld(!0);let D=te[T],F=new Qn(p,C,D.length);D.forEach((Q,ce)=>F.setMatrixAt(ce,Q.matrixWorld)),i.add(F)});{let C=Re(re(122,32),22,44,9,pe+Math.PI/2,we("#d9d8cf"),we("#8a938f"),.2),T=(D,F,Q,ce,ve,oe,Se)=>{let j=new Ct(p,Se);j.scale.set(D,F,Q),j.position.set(ce,ve,oe),C.add(j)};for(let D of[-1,1])T(.3,7,11,D*11.1,3.6,-14,ue),T(.3,7.4,24,D*11.1,3.8,7,s("#2a2d30"))}{let C=(T,D,F,Q,ce)=>{let ve=new Cn;ve.position.copy(e(T,D)),ve.rotation.y=ce;let oe=o(1024,256,(Ee,Qe,ct)=>{Ee.fillStyle="#cbbd9f",Ee.fillRect(0,0,Qe,ct),Ee.fillStyle="rgba(90,75,50,.12)";for(let _t=0;_t<ct;_t+=7)Ee.fillRect(0,_t,Qe,1.5);for(let _t=0;_t<14;_t++)for(let $=0;$<3;$++){let Rt=(_t+.32)*Qe/14,At=($+.24)*ct/3;Ee.fillStyle="#f3f0e6",Ee.fillRect(Rt-3,At-3,32,46),Ee.fillStyle=(_t*5+$*3)%7<2?"#ffdf9e":"#3a4650",Ee.fillRect(Rt,At,26,40)}}),Se=new ln({map:oe,roughness:.9}),j=we("#3f444c"),le=new Ct(p,Se);le.scale.set(F,30,Q),le.position.y=15,ve.add(le);let J=(Ee,Qe,ct)=>new Y(Ee,Qe,ct),_e=F/2+2,me=Q/2+2,Ue=F/2-Q*.42;ve.add(new Ct(r([[J(-_e,30,me),J(_e,30,me),J(Ue,46,0),J(-Ue,46,0)],[J(_e,30,-me),J(-_e,30,-me),J(-Ue,46,0),J(Ue,46,0)],[J(_e,30,me),J(_e,30,-me),J(Ue,46,0),J(Ue,46,0)],[J(-_e,30,-me),J(-_e,30,me),J(-Ue,46,0),J(-Ue,46,0)]]),j)),i.add(ve)};C(-12,-185,118,56,.16),C(-205,-330,118,56,-.3)}let Ae=["oak","bare","bare","bare","pine","pine"].map(C=>({k:C,l:[],m:new on({map:w(C),alphaTest:.32,side:Lt,color:C==="pine"?"#aebba9":"#c4c2c0"})})),B=(C,T,D,F,Q)=>{let ce=Math.atan2(C,T)/Xt,ve=Math.hypot(C,T);if(!Q){if(be(C,T)||Math.abs(ne(C,T))<20||Math.abs(ce)<=46&&ve<l(Mn(ce,-45,45))+34||T>-150&&ve<190&&Math.abs(C)<(T+126)*.6+26||C<0&&v(-1,C,T)<90&&E(-1,C,T)>-20&&E(-1,C,T)<235)return;for(let[J,_e]of[...R,[122,32]]){let me=re(J,_e);if(Math.hypot(me.x-C,-me.z-T)<34)return}if(ve<62||Math.abs(C+12)<92&&T<-128&&T>-260||Math.hypot(C+205,T+330)<90||C<-40&&T<-20&&T>-300&&a()<.85)return;let j=v(1,C,T),le=E(1,C,T);if(le>10&&le<160&&j>-5&&j<45)return}let oe=F?4+(a()<.5?0:1):Math.floor(a()*4),Se=F?.5:.72;Ae[oe].l.push([e(C,T,-.5),D*Se,D,D*Se,a()*6])};for(let[C,T,D,F]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])B(...t(C,T),D,F,!0);for(let C=140;C>-60;C-=13)for(let T of[47,66,90,118]){let D=h(1,C+a()*9,T+a()*9);B(D.x,-D.z,46+a()*24,a()<.55)}for(let C=-62;C<-13;C+=1.5)for(let T of[348,372,398])B(...t(T+a()*14,C+a()),44+a()*18,a()<.55);for(let C=0;C<480;C++){let T=a()*360-180,D=80+a()**.7*330;T<-52&&T>-118&&D<300||T>-52&&T<3&&D<335||T>=3&&T<62&&a()<.35||B(...t(D,T),36+a()*20,a()<(T>60?.4:.12))}for(let C of Ae){let T=u(_,C.m,C.l);T&&(T.renderOrder=1,T.frustumCulled=!1,I.push({m:T,at:C.l.map(D=>D[0]),was:C.l.map((D,F)=>{let Q=new Yt;return T.getMatrixAt(F,Q),Q})}))}{let C=o(4096,256,(D,F,Q)=>{D.clearRect(0,0,F,Q);for(let[ce,ve,oe]of[[110,.9,.5],[170,.72,.22]]){for(let Se=0;Se<ce;Se++){let j=Q*ve*(.72+a()*.28),le=a()*F;D.drawImage(Ae[a()<.28?4:Math.floor(a()*4)].m.map.image,le-j*.36,Q-j,j*.72,j)}D.globalCompositeOperation="source-atop",D.fillStyle=`rgba(166,162,164,${oe})`,D.fillRect(0,0,F,Q),D.globalCompositeOperation="source-over"}});C.wrapS=Gn;let T=new Ct(new jt(455,455,72,72,1,!0),new on({map:C,side:Rn,transparent:!0,alphaTest:.3}));C.repeat.x=2,T.position.y=33,i.add(T)}for(let C=84;C<170;C+=6+a()*11)c.push(h(-1,C,(C>98?38:31)+a()*4));for(let C=66;C<108;C+=7+a()*9)c.push(h(1,C,28+a()*4));for(let[C,T]of[[-25,197],[-31,195],[-5.5,193]])c.push(e(...t(T,C)))}function z_(i,e){let t=new Pl({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=Vn,t.toneMapping=uo,t.toneMappingExposure=1.12,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1;let n=new zr,s=new Zn(40,1.78,.5,2600),r=vf(e.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:e.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},e.colors),a=!!e.own,l=e.own===2,c=e.own===3,h=l?46:c?40:a?50:e.base*.67;n.fog=a?new nr("#c9b9a8",260,1300):new nr("#6a5577",300,1500);let u=e.wall,f=x=>{let k=Mn(x,-45,45),L=0;for(;L<u.length-2&&k>u[L+1].d;)L++;let K=u[L],q=u[L+1],[ie,fe]=cn(K.r,K.d),[de,Ne]=cn(q.r,q.d),[rt,Vt]=cn(1,k);return(ie*(Ne-fe)-fe*(de-ie))/(rt*(Ne-fe)-Vt*(de-ie))},d=(x,k,L,K=!0)=>{let q=new Ct(x,k);return q.castShadow=!!L,q.receiveShadow=K,n.add(q),q},g=(x,k={})=>new ln({color:x,roughness:.85,...k}),S=(x,k)=>{let L=[],K=[];x.forEach((ie,fe)=>{let de=k?k(fe):[0,0,1,1],Ne=[[de[0],de[1]],[de[2],de[1]],[de[2],de[3]],[de[0],de[3]]];for(let rt of[0,1,2,0,2,3])L.push(ie[rt].x,ie[rt].y,ie[rt].z),K.push(...Ne[rt])});let q=new fn;return q.setAttribute("position",new zt(L,3)),q.setAttribute("uv",new zt(K,2)),q.computeVertexNormals(),q},m={value:1};if(n.add(new Ct(new bn(1900,32,20),new ui({uniforms:{dusk:m},side:Rn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(a?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!a){let x=[];for(let L=0;L<420;L++){let K=r()*6.283,q=.32+r()*1.1;x.push(Math.cos(K)*Math.cos(q)*1700,Math.sin(q)*1700,Math.sin(K)*Math.cos(q)*1700)}let k=new fn;k.setAttribute("position",new zt(x,3)),n.add(new ys(k,new ts({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!a){let x=Math.round(130*(e.city??1)),k=Math.round(x*1.6),L=ai(256,512,(ie,fe,de)=>{ie.fillStyle="#000",ie.fillRect(0,0,fe,de);for(let Ne=6;Ne<de;Ne+=9)for(let rt=4;rt<fe;rt+=11)r()<.27&&(ie.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],ie.globalAlpha=.15+r()**2*.85,ie.fillRect(rt,Ne,5,4))}),K=new Qn(new an(1,1,1),new ln({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:L,emissiveIntensity:.7}),Math.max(1,k)),q=new Yt;for(let ie=0;ie<k;ie++){let fe=ie<x?-85+r()*170:95+r()*170,de=620+r()*420,Ne=22+r()**2.4*(e.city==null?105:40+100*e.city),[rt,Vt]=cn(de,fe);q.compose(wt(rt,Vt,Ne/2-4),new Hn().setFromAxisAngle(new Y(0,1,0),r()*.5),new Y(28+r()*42,Ne,28+r()*42)),K.setMatrixAt(ie,q)}k&&n.add(K)}n.add(a?new fr("#bcd2ff","#6b5a3c",1.05):new fr("#8fa8ee","#2b3a22",.62));let p=new Ts(a?"#ffe2b4":"#fff4dc",a?3:2.7);p.position.copy(a?wt(-190,-40,190):wt(70,-70,260)),p.target.position.copy(wt(0,105)),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.bias=-4e-4,p.shadow.normalBias=.35,Object.assign(p.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(p,p.target);let v=new Ts("#dfeaff",.9);v.position.copy(wt(-150,40,120)),n.add(v);let E=new Ts("#cfe0ff",.8);E.position.copy(wt(30,330,120)),n.add(E);let M=(x,k)=>{let[L,K]=cn((x<0?u[0]:u.at(-1)).r*k,45*x),q=1-Math.min(1,k*k);return{x:L,y:K,nx:x*Math.SQRT1_2,ny:-Math.SQRT1_2,u:q,o:9+17*q,b:x>0?135:225}},I=[];{let x=(k,L)=>({...M(k,1.02),nx:Math.sin(L*Xt),ny:Math.cos(L*Xt),b:L,corner:!0});for(let k of[54,70,86,102,118])I.push(x(1,k));for(let k=1.02;k>.03;k-=.11)I.push(M(1,k));for(let k=135;k<=225;k+=7.5)I.push({x:0,y:0,nx:Math.sin(k*Xt),ny:Math.cos(k*Xt),u:1,o:26,b:k});for(let k=.03;k<1.03;k+=.11)I.push(M(-1,k));for(let k of[242,258,274,290,306])I.push(x(-1,k))}let w=-150,_=-50,A=300,G=e.base,P=ai(2048,2048,(x,k)=>{let L=k/A,K=(De,Ze)=>[(De-w)*L,k-(Ze-_)*L],q=(De,Ze)=>{x.beginPath(),De.forEach((pt,Ft)=>x[Ft?"lineTo":"moveTo"](...K(...pt))),x.closePath(),Ze&&(x.fillStyle=Ze,x.fill())},ie=(De,Ze,pt,Ft)=>{x.beginPath(),x.arc(...K(De,Ze),pt*L,0,6.2832),x.fillStyle=Ft,x.fill()},fe=l?"#77777b":c?"#6d6e69":a?"#96765f":"#8f5d3a",de=De=>{let Ze=[];for(let pt=-45;pt<=45;pt+=.5)Ze.push(cn(f(pt)-De,pt));return Ze};x.fillStyle=l?"#62743a":a?"#6f573b":"#23401f",x.fillRect(0,0,k,k),a&&!l&&x.clearRect(0,0,k,k);let Ne=De=>I.filter(Ze=>!Ze.corner).map(Ze=>{let pt=Math.max(0,Ze.o-De);return[Ze.x+Ze.nx*pt,Ze.y+Ze.ny*pt]});if(l){q([...Array.from({length:23},(Ze,pt)=>cn(212+Math.max(0,pt*2-34)*1.2,pt*1.6-46)),cn(330,-10),cn(360,-46)],"#97928b");let De=(Ze,pt,Ft)=>[(Ze*pt+Ze*Ft)*Math.SQRT1_2,(pt-Ft)*Math.SQRT1_2];q([[0,0],...de(0)],"#5d7a33"),q([[0,0],De(-1,0,4),De(-1,42,17),De(-1,44,24),[-22,-16],[-14,-19],[12,-19],De(1,16,20),De(1,36,20),De(1,32,14),De(1,8,9)],fe),x.strokeStyle=fe,x.lineJoin="round",x.lineWidth=4*L,x.stroke()}else if(a){let De=(Pe,Pt,Bt)=>[(Pe*Pt+Pe*Bt)*Math.SQRT1_2,(Pt-Bt)*Math.SQRT1_2],Ze=c?{[-1]:[[200,5.5],[1,25.4]],1:[[200,25],[1,28]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},pt=c?11:14,Ft=-25;q([...de(-1),...Ze[1].map(Pe=>De(1,...Pe)),[pt,Ft],[-pt,Ft],...Ze[-1].reverse().map(Pe=>De(-1,...Pe))],"#4b6b2c"),q(c?[De(1,48,27.2),De(1,1,27.9),[pt,Ft],[-pt,Ft],De(-1,1,25.2),De(-1,51,20.2),[0,60]]:[De(1,68,17.8),De(1,4,25.8),[pt,Ft],[-pt,Ft],De(-1,4,25.8),De(-1,75,17.8),[0,60]],fe),c&&ie(0,43,58,fe)}else q([...de(-1),...Ne(-3)],fe),q([[0,0],...Ne(7).filter((De,Ze,pt)=>Ze&&Ze<pt.length-1)],"#356b26"),q([[0,0],...de(8)],"#356b26");x.save(),q([[0,0],...de(a?0:8)]),x.clip(),a&&(x.globalAlpha=.28),x.translate(...K(0,0)),x.rotate(-Math.PI/4);for(let De=-40;De<40;De++)for(let Ze of[0,1]){x.fillStyle=De&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let pt=9.5*L;Ze?x.fillRect(De*pt,-400*L,pt,800*L):x.fillRect(-400*L,De*pt,800*L,pt)}x.restore(),x.save();{let De=1.7*Math.SQRT1_2,[Ze,pt]=cn(G*2.4,45);q([[0,-1.7/Math.SQRT1_2],[-Ze-De,pt-De],[0,G*3.6],[Ze+De,pt-De]])}x.clip(),l?ie(0,46,50,fe):c?ie(0,43,58,fe):a?ie(0,50,59,fe):ie(0,G*.67,G*1.055,fe),x.restore();let rt=4.4;c||q([[0,rt*1.5],cn(G-rt*.6,41.6),[0,G*1.414-rt*1.1],cn(G-rt*.6,-41.6)],l?"#4f7d2e":a?"#4f702f":"#3a7229"),ie(0,0,l||c?12:a?10:8.2,fe),x.strokeStyle=fe,x.lineWidth=3.4*L;for(let De of[-1,1])x.beginPath(),x.moveTo(...K(0,0)),x.lineTo(...K(...cn(G,45*De))),x.stroke(),ie(De*14,-10,1.8,fe);l&&q([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),c?(x.strokeStyle="rgba(240,238,230,.55)",x.lineWidth=.3*L,x.beginPath(),x.arc(...K(0,h),8*L,0,6.2832),x.stroke()):ie(0,h,a?5.6:4.4,l?"#8e8e93":a?"#9d7d66":"#96633f"),x.lineWidth=Math.max(2.4,.28*L),x.strokeStyle="#f4f1e8";for(let De of[-1,1])x.beginPath(),x.moveTo(...K(De*1.6,1.6)),x.lineTo(...K(...cn(f(45*De),45*De))),x.stroke(),x.lineWidth=1.7,x.strokeRect(...K(De>0?.7:-2.7,1.6),2*L,3.1*L),x.lineWidth=Math.max(2.4,.28*L);let Vt=x.getImageData(0,0,k,k),yt=Vt.data,nt=5;for(let De=0;De<yt.length;De+=4){nt=nt*16807%2147483647;let Ze=nt%100/100-.5,pt=yt[De]>yt[De+1]?17:26;yt[De]+=Ze*pt,yt[De+1]+=Ze*pt,yt[De+2]+=Ze*pt*.7}x.putImageData(Vt,0,0);for(let De=0;De<260;De++){let[Ze,pt]=[w+r()*A,_+r()*A],Ft=(4+r()*16)*L,[Pe,Pt]=K(Ze,pt),Bt=x.createRadialGradient(Pe,Pt,0,Pe,Pt,Ft);Bt.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Bt.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=Bt,x.fillRect(Pe-Ft,Pt-Ft,2*Ft,2*Ft)}}),ee=ai(256,256,(x,k)=>{let L=x.createImageData(k,k);for(let K=0;K<L.data.length;K+=4){let q=90+r()*165;L.data[K]=L.data[K+1]=L.data[K+2]=q,L.data[K+3]=255}x.putImageData(L,0,0)});ee.wrapS=ee.wrapT=Gn,ee.repeat.set(70,70),ee.colorSpace=Mi;{let x=new Nn(A,A);x.rotateX(-Math.PI/2);let k=d(x,new ln({map:P,bumpMap:ee,bumpScale:1.1,roughness:.96}));k.position.copy(wt(w+A/2,_+A/2)),a&&(k.material.transparent=!0,k.material.alphaTest=.5);let L=new vs(1500,40);L.rotateX(-Math.PI/2),d(L,g(l?"#4b6a2c":a?"#6d5238":"#161d29",{roughness:1})).position.y=c?-23:l?-1.4:a?-12:-.6}{let x=d(new bn(4.4,28,10,0,7,0,1.2),g(l?"#8e8e93":a?"#9d7d66":"#96633f",{bumpMap:ee,bumpScale:1}),!1);x.scale.set(1,.09,1),x.position.copy(wt(0,h,c?-1:-.1)),d(new an(1,.12,.3),g("#fff"),!1).position.copy(wt(0,h,c?.07:.42));for(let[L,K]of[cn(G,45),[0,G*1.414],cn(G,-45)]){let q=d(new an(.9,.22,.9),g("#fff",{roughness:.5}),!0);q.position.copy(wt(L,K,.12)),q.rotation.y=Math.PI/4}d(new jt(.62,.62,.06,5),g("#fff"),!1).position.copy(wt(0,.2,.06))}let re=ai(2048,512,(x,k,L)=>{x.fillStyle=o.wall,x.fillRect(0,0,k,L);for(let de=0;de<26;de++)for(let Ne=0;Ne<4;Ne++)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,x.fillRect(de*k/26,Ne*L/4,k/26,L/4),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=2,x.strokeRect(de*k/26,Ne*L/4,k/26,L/4);for(let de=0;de<500;de++){let Ne=r()*k,rt=L*.35+r()*L*.6;x.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,x.beginPath(),x.arc(Ne,rt,1.5+r()*3,0,6.2832),x.fill()}let K=k*.26,q=k*.48,ie=L*.56,fe=L*.38;x.fillStyle="#123524",x.fillRect(K,ie,q,fe),x.strokeStyle="#d9e3da",x.lineWidth=3,x.strokeRect(K,ie,q,fe),x.font="bold 40px Arial",x.textAlign="center",x.textBaseline="middle";for(let de=0;de<3;de++){x.fillStyle="#e8eee6",x.textAlign="left",x.fillText(["INNING","GUEST","HOME"][de],K+24,ie+fe*(de+.5)/3+2),x.textAlign="center";for(let Ne=0;Ne<12;Ne++){let rt=K+254+Ne*58+(Ne>8?22:0),Vt=ie+fe*(de+.5)/3;x.fillStyle="#0b2417",x.fillRect(rt-25,Vt-25,50,50),x.fillStyle=de?"#f4f6f0":"#f7c948",x.fillText(de?Ne<6?String([0,1,0,2,0,0,0,3,0,0,1,0][Ne+de*6-6]):Ne>8?String([[3,7,0],[4,8,1]][de-1][Ne-9]):"":Ne<9?String(Ne+1):"RHE"[Ne-9],rt,Vt+2)}}x.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([de,Ne,rt,Vt],yt)=>{let nt=ie+fe*(yt+.5)/3;x.fillStyle="#e8eee6",x.textAlign="right",x.fillText(de,K-122,nt+2);for(let De=0;De<Ne;De++)x.fillStyle=De<Vt?rt:"#0b2417",x.beginPath(),x.arc(K-98+De*32,nt,11,0,6.2832),x.fill()})}),ne=ai(512,128,(x,k,L)=>{x.fillStyle=o.wall,x.fillRect(0,0,k,L);for(let K=0;K<8;K++){let q=x.createLinearGradient(K*64,0,K*64+64,0);q.addColorStop(0,"rgba(0,0,0,.4)"),q.addColorStop(.12,"rgba(255,255,255,.09)"),q.addColorStop(.88,"rgba(0,0,0,.02)"),q.addColorStop(1,"rgba(0,0,0,.4)"),x.fillStyle=q,x.fillRect(K*64,0,64,L)}x.fillStyle=o.line,x.fillRect(0,0,k,9)});ne.wrapS=Gn;let pe=e.boston?ai(2048,256,(x,k,L)=>{x.fillStyle=o.wall,x.fillRect(0,0,k,L);for(let q=0;q<9;q++)x.fillStyle=`rgba(${q&1?"0,0,0":"255,255,255"},.03)`,x.fillRect(q*k/9,0,k/9,L),x.fillStyle="rgba(0,0,0,.28)",x.fillRect(q*k/9,0,2,L);x.fillStyle="rgba(255,255,255,.10)",x.fillRect(0,0,k,10),x.fillStyle="rgba(0,0,0,.18)",x.fillRect(0,10,k,4),x.fillRect(0,L-14,k,14);let K=(q,ie,fe,de,Ne)=>{x.fillStyle="#16382b",x.fillRect(q-6,ie-6,fe+12,de+12),x.fillStyle=Ne,x.fillRect(q,ie,fe,de)};K(k*.47,L*.3,190,L*.7,"#24483a"),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=3;for(let q=1;q<6;q++)x.beginPath(),x.moveTo(k*.47,L*(.3+q*.7/6)),x.lineTo(k*.47+190,L*(.3+q*.7/6)),x.stroke();K(k*.78,L*.24,150,L*.76,"#2b5a48"),x.fillStyle="rgba(0,0,0,.4)",x.fillRect(k*.78+74,L*.24,3,L*.76),x.fillStyle="#f2efe2",x.font="bold 74px Arial",x.textAlign="center",x.textBaseline="middle",x.fillText(String(Math.round(u[1].r)),k*.045,L*.62),x.fillText(String(Math.round(u[2].r)),k*.945,L*.62);for(let q=0;q<260;q++)x.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,x.beginPath(),x.arc(r()*k,L*(.35+r()*.6),1.5+r()*2.5,0,6.2832),x.fill()}):null,be=(x,k,L,K,q=8)=>{x.fillStyle=K,x.fillRect(0,0,k,L);for(let ie=0,fe=0;ie<L;ie+=q,fe++)for(let de=fe%2?-q*1.3:0;de<k;de+=q*2.6)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,x.fillRect(de+1,ie+1,q*2.6-2,q-2),x.fillStyle="rgba(30,20,15,.35)",x.fillRect(de,ie,q*2.6,1),x.fillRect(de,ie,1,q)},we=e.tex?ai(512,256,(x,k,L)=>{if(be(x,k,L,"#8a4b38",14),e.tex==="ivy")for(let K=0;K<5200;K++){let q=r()*k,ie=r()**1.25*L;x.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],x.globalAlpha=.85,x.beginPath(),x.ellipse(q,ie,3+r()*6,2+r()*4,r()*3,0,7),x.fill()}x.globalAlpha=1}):null;we&&(we.wrapS=Gn);let ye=x=>we&&(e.tex==="ivy"||u[x].d>=17);a||u.slice(0,-1).forEach((x,k)=>{let L=u[k+1],[K,q]=cn(x.r,x.d),[ie,fe]=cn(L.r,L.d),[de,Ne]=cn(x.r+1.1,x.d),[rt,Vt]=cn(L.r+1.1,L.d),yt=Math.hypot(ie-K,fe-q),nt=k===e.tall,De=e.boston&&(k===1||k===2)?k:0;if(d(S([[wt(K,q,0),wt(ie,fe,0),wt(ie,fe,L.h0),wt(K,q,x.h1)]],()=>De===2?[.12,0,.42,1]:[0,0,nt||De?1:yt/24,1]),new ln({map:nt?re:De?pe:ye(k)?we:ne,roughness:ye(k)?.95:.72}),!0),d(S([[wt(K,q,x.h1),wt(ie,fe,L.h0),wt(rt,Vt,L.h0),wt(de,Ne,x.h1)]]),g(nt?"#a33428":De?"#5d9a80":o.line,{roughness:.6}),!1),De){let Ze=(pt,Ft)=>{let[Pe,Pt]=cn(pt.r+1.1,pt.d);return wt(Pe,Pt,Ft)};d(S([[Ze(x,x.h1),Ze(L,L.h0),Ze(L,L.h0+1),Ze(x,x.h1+1)]]),g("#3f8067",{side:Lt}),!1)}});for(let[x,k]of[[u[0],-1],[u.at(-1),1]]){let[L,K]=cn(x.r,x.d),q=a?16:Math.max(24,x.h1+12);d(new jt(.28,.28,q,10),g("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(wt(L,K,q/2)),d(new Nn(1.4,q-9),new ln({color:"#ffcf33",transparent:!0,opacity:.45,side:Lt}),!1).position.copy(wt(L-k*.9,K,q/2+4))}let Re=[],R=[],X=[],ue=Re,te=[],Ae=[],B=0;function C(x,k,L=.86,K=ue){for(let q=0;q<x.length-1;q++){let ie=x[q],fe=x[q+1],de=(yt,nt,De)=>wt(dn(yt[0],yt[2],nt),dn(yt[1],yt[3],nt),De),Ne=(yt,nt)=>dn(yt[4],yt[5],nt/k);X.push([de(ie,0,ie[6]||0),de(fe,0,fe[6]||0),de(fe,0,fe[4]),de(ie,0,ie[4])]);for(let yt=0;yt<k;yt++){let nt=yt/k,De=(yt+1)/k,Ze=Ne(ie,yt),pt=Ne(fe,yt),Ft=Ne(ie,yt+1),Pe=Ne(fe,yt+1);K.push([de(ie,nt,Ze),de(fe,nt,pt),de(fe,De,pt),de(ie,De,Ze)],[de(ie,De,Ze),de(fe,De,pt),de(fe,De,Pe+B),de(ie,De,Ft+B)]);let Pt=de(ie,nt+.45/k,Ze),Bt=de(fe,nt+.45/k,pt),pn=Math.floor(Pt.distanceTo(Bt)/.98);for(let Bn=0;Bn<pn;Bn++){let Tn=(Bn+.5)/pn;r()<L&&(Bn+q*7)%21>1&&R.push(Pt.clone().lerp(Bt,Tn))}}for(let[yt,nt]of[[ie,!q],[fe,q===x.length-2]])if(nt){let De=yt[4]>25?yt[4]-3:0;X.push([de(yt,0,De),de(yt,1,De),de(yt,1,yt[5]+1.5),de(yt,0,yt[4]+1.5)])}let rt=wt(fe[2],fe[3],fe[5]),Vt=wt(ie[2],ie[3],ie[5]);ie[7]!==0&&X.push([wt(ie[2],ie[3],0),Vt,rt,wt(fe[2],fe[3],0)])}}let T=[],D=(x,k)=>(k||[]).some(([L,K])=>x>L&&x<K);if(u.slice(0,-1).forEach((x,k)=>{let L=u[k+1],K=e.seats[k];if(!K)return;if(D((x.d+L.d)/2,e.berm)){let fe=Math.max(x.h1,L.h0)-.6,de=(rt,Vt,yt)=>{let[nt,De]=cn(rt.r+Vt,rt.d);return wt(nt,De,yt)};T.push([de(x,1,fe),de(L,1,fe),de(L,42,fe+13),de(x,42,fe+13)],[de(x,42,fe+13),de(L,42,fe+13),de(L,70,-1),de(x,70,-1)]);let Ne=Math.round(de(x,20,0).distanceTo(de(L,20,0))*1.1);for(let rt=0;rt<Ne;rt++){let Vt=r(),yt=4+r()*34,nt=de(x,yt,0).lerp(de(L,yt,0),Vt);nt.y=fe-.5+yt/42*13,R.push(nt)}return}let q=Math.max(1,Math.round((L.d-x.d)/9)),ie=[];for(let fe=0;fe<=q;fe++){let de=fe/q,[Ne,rt]=cn(x.r,x.d),[Vt,yt]=cn(L.r,L.d),nt=dn(Ne,Vt,de),De=dn(rt,yt,de),Ze=Math.hypot(nt,De);ie.push([nt*(1+K[0]/Ze),De*(1+K[0]/Ze),nt*(1+K[1]/Ze),De*(1+K[1]/Ze),K[2],K[3]])}C(ie,Math.max(3,Math.round((K[1]-K[0])/3)))}),B=.65,!a){let x=!!e.boston,k=(Pe,Pt)=>I.map(Bt=>[Bt.x+Bt.nx*Pe(Bt),Bt.y+Bt.ny*Pe(Bt),Bt.x+Bt.nx*(Pe(Bt)+Pt),Bt.y+Bt.ny*(Pe(Bt)+Pt)]),L=I.filter(Pe=>!Pe.corner),K=(Pe,Pt,Bt)=>wt(Pe.x+Pe.nx*Pt,Pe.y+Pe.ny*Pt,Bt),q=(Pe,Pt,Bt,pn,Bn)=>Pe.slice(0,-1).map((Tn,Ps)=>{let Oi=Pe[Ps+1];return[K(Tn,Tn.o+Pt(Tn),Bt),K(Oi,Oi.o+Pt(Oi),Bt),K(Oi,Oi.o+pn(Oi),Bn),K(Tn,Tn.o+pn(Tn),Bn)]}),ie=Pe=>36+10*Pe.u,fe=Pe=>()=>Pe,de=(Pe,Pt)=>k(Bt=>Bt.o+44*Pe,44*(Pt-Pe)).map(Bt=>[...Bt,dn(2.4,23,Pe),dn(2.4,23,Pt),Pe?dn(2.4,23,Pe)-.4:0]);x?(C(de(0,11/15),11,.88,te),C(de(11/15,1),4,.86,Ae)):C(de(0,1),15,.86),C(L.map(Pe=>{let Pt=Pe.o+ie(Pe);return[Pe.x+Pe.nx*Pt,Pe.y+Pe.ny*Pt,Pe.x+Pe.nx*(Pt+30),Pe.y+Pe.ny*(Pt+30),31,48,26]}),9,.74,x?te:ue);let Ne=g(x?"#1c4a36":o.roof,{side:Lt,roughness:.7}),rt=ai(1024,64,(Pe,Pt,Bt)=>{Pe.fillStyle=x?"#16392b":"#1b2636",Pe.fillRect(0,0,Pt,Bt);for(let pn=0;pn<16;pn++){let Bn=Pe.createLinearGradient(0,0,0,Bt),Tn=r()<.8;if(Bn.addColorStop(0,Tn?"#e9b566":"#33475a"),Bn.addColorStop(1,Tn?"#6d4a26":"#1b2836"),Pe.fillStyle=Bn,Pe.globalAlpha=.6+r()*.4,Pe.fillRect(pn*64+4,8,56,Bt-16),Tn){Pe.fillStyle="#1a1410",Pe.globalAlpha=.7;for(let Ps=0;Ps<3;Ps++)if(r()<.6){let Oi=pn*64+12+r()*40;Pe.beginPath(),Pe.arc(Oi,34,4,0,6.2832),Pe.fill(),Pe.fillRect(Oi-6,38,12,22)}}}Pe.globalAlpha=1});rt.wrapS=Gn;let Vt=new ln({map:rt,side:Lt,roughness:.3,emissive:"#fff",emissiveMap:rt,emissiveIntensity:.45}),yt=Pe=>ie(Pe)-.25;d(S(q(L,yt,25.6,yt,32.4)),Ne,!1),d(S(q(L,Pe=>ie(Pe)-.4,26.7,Pe=>ie(Pe)-.4,30),Pe=>[Pe/4,0,(Pe+1)/4,1]),Vt,!1),d(S(q(I,fe(44.1),22,fe(44.1),26)),Ne,!1);let nt=Pe=>ie(Pe)+9,De=Pe=>ie(Pe)+33;d(S(q(L,nt,62,De,59)),Ne,!1),d(S(q(L,nt,62,nt,64.4)),Ne,!1),d(S(q(L,nt,64.4,De,60.5)),Ne,!1),d(S(q(L,Pe=>ie(Pe)+30.4,47,Pe=>ie(Pe)+30.4,54)),Ne,!1);let Ze=[];L.forEach((Pe,Pt)=>{if(!(Pt%2))for(let[Bt,pn,Bn]of[[ie(Pe)+24,44,60.4],[40,0,27]])Ze.push([K(Pe,Pe.o+Bt,(pn+Bn)/2),.9,Bn-pn,.9])});{let Pe=new Qn(new an(1,1,1),Ne,Ze.length),Pt=new Yt;Ze.forEach(([Bt,pn,Bn,Tn],Ps)=>Pe.setMatrixAt(Ps,Pt.compose(Bt,new Hn,new Y(pn,Bn,Tn)))),n.add(Pe)}let pt=L.filter(Pe=>Pe.b>146&&Pe.b<214),Ft=Pe=>ie(Pe)+13;d(S(q(pt,Ft,41.5,Ft,45)),Ne,!1),d(S(q(pt,Ft,45,Pe=>Ft(Pe)-1.6,54),Pe=>[Pe/8,0,(Pe+1)/8,1]),Vt,!1),d(S(q(pt,Pe=>Ft(Pe)-1.7,54,Pe=>Ft(Pe)-1.7,62.2)),Ne,!1);for(let Pe of[pt[0],pt.at(-1)])d(S([[K(Pe,Pe.o+Ft(Pe),41),K(Pe,Pe.o+Ft(Pe)+18,41),K(Pe,Pe.o+Ft(Pe)+18,62),K(Pe,Pe.o+Ft(Pe)-1.6,62)]]),Ne,!1);for(let Pe of[-1,1]){let Pt=(Pe<0?u[0]:u.at(-1)).r,Bt=[.2,.27,.34,.41].map(pn=>M(Pe,pn));d(S(q(Bt,fe(-3),0,fe(-3),3.1)),g("#0a0f14",{side:Lt}),!1),d(S([...q(Bt,fe(-3.4),3.1,fe(2),3.9),...q(Bt,fe(-3.4),2.5,fe(-3.4),3.15)]),g(x?"#1f5a40":o.wall,{side:Lt,roughness:.6}),!0);for(let pn of[Bt[0],Bt[3]])d(S([[K(pn,pn.o-3.2,0),K(pn,pn.o+1,0),K(pn,pn.o+1,3.6),K(pn,pn.o-3.2,3.1)]]),Ne,!1)}}T.length&&d(S(T),g("#33601f",{side:Lt,bumpMap:ee,bumpScale:.6}),!1);for(let[x,k]of[[te,"#8e2430"],[Ae,"#23406b"]])x.length&&d(S(x),g(k,{side:Lt,roughness:.8}),!0);Re.length&&d(S(Re),g(o.seat,{side:Lt,roughness:.8}),!0),X.length&&d(S(X),g(e.boston?"#1f5a42":"#2b3a47",{side:Lt}),!0);let F=new ii(new Y(0,1,0),1e5),Q=a?O_({S:n,V:wt,pol:cn,add:d,std:g,sheet:S,paper:ai,rnd:r,spec:e,fence:f,people:R}):null,ce={value:0},ve={value:0},oe=x=>(x.onBeforeCompile=k=>{k.uniforms.hype=ce,k.uniforms.clock=ve,k.vertexShader=`uniform float hype;uniform float clock;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},x);for(let x=R.length-1;x>0;x--){let k=Math.floor(r()*(x+1));[R[x],R[k]]=[R[k],R[x]]}let Se=R.length,j=new io([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(x=>new $e(...x)),7),le=new bn(.24,7,5),J=new Yt,_e=new Nt,me=e.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],Ue=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],Ee=oe(g("#fff")),Qe=oe(g("#fff",{roughness:.7})),ct=x=>{let k=new Qn(j,Ee,x.length),L=new Qn(le,Qe,x.length);return x.forEach((K,q)=>{let ie=.88+r()*.26,fe=a?1.5:1,de=a?2.5:1,Ne=K.x+(r()-.5)*.3;J.makeScale(ie*fe,ie*de,ie*fe).setPosition(Ne,K.y+(a?1.5:.85)*ie,K.z),k.setMatrixAt(q,J),k.setColorAt(q,_e.set(me[Math.floor(r()*me.length)]).multiplyScalar(.75+r()*.4)),J.makeScale(ie*fe,ie*fe,ie*fe).setPosition(Ne,K.y+(a?3.15:1.62)*ie,K.z),L.setMatrixAt(q,J),L.setColorAt(q,_e.set(Ue[Math.floor(r()*5)]))}),k.receiveShadow=L.receiveShadow=!0,k.frustumCulled=L.frustumCulled=!1,n.add(k,L),{n:x.length,m:[k,L]}},_t=[ct(R.filter(x=>x.z<=60)),ct(R.filter(x=>x.z>60))],$=ai(128,128,(x,k)=>{let L=x.createRadialGradient(64,64,0,64,64,64);L.addColorStop(0,"rgba(255,250,230,1)"),L.addColorStop(.18,"rgba(255,244,214,.5)"),L.addColorStop(.5,"rgba(255,236,200,.12)"),L.addColorStop(1,"rgba(255,230,190,0)"),x.fillStyle=L,x.fillRect(0,0,k,k)}),Rt=[],At=[],qt=g("#3b4756",{metalness:.5,roughness:.5});for(let[x,k,L]of a?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!e.boston){let fe=Math.atan2(x,k)/Xt;Math.abs(fe)<45&&([x,k]=cn(f(fe)+56,fe))}for(let fe of[-2.4,2.4]){let de=d(new jt(.6,1,L,8),qt,!1);de.position.copy(wt(x+fe,k,L/2)),Rt.push([de,x,k])}let K=new Cn;Rt.push([K,x,k]),K.position.copy(wt(x,k,L)),K.lookAt(wt(0,70,0));let q=new Ct(new an(17,9.6,1),qt);K.add(q);for(let fe=0;fe<4;fe++)for(let de=0;de<7;de++){let Ne=new Dn;Ne.position.set(-7.2+de*2.4,-3.4+fe*2.27,.7),K.add(Ne),At.push(Ne)}n.add(K),K.updateMatrixWorld(!0);let ie=new xs(new ji({map:$,blending:_i,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));ie.scale.set(64,50,1),ie.position.copy(wt(x*.985,k*.985,L)),n.add(ie),Rt.push([ie,x,k])}{let x=new Qn(new bn(.82,10,8),new on({color:new Nt(6,5.6,4.8),fog:!1}),Math.max(1,At.length));x.visible=At.length>0,At.forEach((k,L)=>x.setMatrixAt(L,k.matrixWorld)),n.add(x),Rt.bulbs=x}let je=n.children.length;e.props&&N_({S:n,V:wt,pol:cn,add:d,std:g,sheet:S,paper:ai,rnd:r,W:u,spec:e,fence:f,within:D,bricks:be,steel:qt,glow:$,clock:ve,mix:dn}),n.children.slice(je).forEach(x=>x.traverse(k=>{if(!k.material||k===p)return;let L=k.isInstancedMesh?(k.computeBoundingBox(),k.boundingBox):k.geometry?.boundingBox||(k.geometry?.computeBoundingBox?.(),k.geometry?.boundingBox);L&&L.max.y+k.position.y>24&&[].concat(k.material).forEach(K=>{K.clippingPlanes=[F]})})),t.localClippingEnabled=!0;let Zt=a?[]:U_({S:n,V:wt,pol:cn,add:d,std:g,paper:ai,W:u,spec:e,fence:f,veil:F}),Tt=document.createElement("canvas");Tt.width=768,Tt.height=l?548:320;let Et=new lr(Tt);Et.colorSpace=Vn;function N(x,k){let L=Tt.getContext("2d");if(l)return Ye(L);if(c)return Me(L);if(a)return b(L,k);L.fillStyle="#050b18",L.fillRect(0,0,768,320),L.textAlign="center",L.fillStyle="#f5a623",L.font="400 92px 'Bebas Neue',Impact,sans-serif",L.fillText(x,384,112,700),L.fillStyle="#fff",L.font="400 170px 'Bebas Neue',Impact,sans-serif",L.fillText(k,384,280,700),L.fillStyle="rgba(0,0,0,.28)";for(let K=0;K<320;K+=4)L.fillRect(0,K,768,1.4);Et.needsUpdate=!0}function b(x,k){x.fillStyle="#f4f5f2",x.fillRect(0,0,768,320),x.fillStyle="#1c3fa0",x.fillRect(12,84,744,224),x.textAlign="center",x.fillStyle="#1c3fa0",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText(e.name||"HOME FIELD",384,70,720),x.fillStyle="#0a1330",x.fillRect(150,100,468,130),x.fillStyle="#ffb52e",x.font="400 132px 'Bebas Neue',Impact,sans-serif",x.fillText(k,384,214,440),x.fillStyle="#fff",x.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[L,K,q]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])x.fillText(L,K,q);x.fillStyle="#0a1330",x.fillRect(48,142,68,84),x.fillRect(652,142,68,84),x.fillStyle="#ff5a3a",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText("0",82,212),x.fillText("0",686,212),Et.needsUpdate=!0}function Me(x){let K=(ie,fe,de,Ne)=>{x.fillStyle="#12151a",x.fillRect(ie,fe,de,Ne)},q=(ie,fe,de,Ne)=>{x.fillStyle="#f4f6f8",x.font=`bold ${Ne}px Arial,sans-serif`,x.fillText(ie,fe,de)};x.fillStyle="#e9ecef",x.fillRect(0,0,768,320),x.fillStyle="#2446a4",x.fillRect(8,8,752,304),x.textAlign="center",x.textBaseline="alphabetic",q("HOME",150,66,58),q("GUEST",618,66,58),K(92,82,116,100),K(560,82,116,100),K(352,26,64,104),q("INN",384,178,46),q("BALL",150,244,40),q("STRIKE",384,244,40),q("OUT",618,244,40),K(96,260,108,32),K(346,260,76,32),K(580,260,76,32),Et.needsUpdate=!0}function Ye(x){let L=(q,ie,fe,de)=>{x.fillStyle="#23282c",x.fillRect(q,ie,fe,de),x.fillStyle="#1a0d10",x.fillRect(q+6,ie+6,fe-12,de-12)},K=(q,ie,fe,de)=>{x.fillStyle="#f3f5f6",x.font=`bold ${de}px Georgia,'Times New Roman',serif`,x.fillText(q,ie,fe)};x.fillStyle="#f3f5f6",x.fillRect(0,0,768,548),x.fillStyle="#2c5bb0",x.fillRect(9,9,750,530),x.fillStyle="#f3f5f6",x.fillRect(9,262,750,9),x.fillRect(9,376,750,9),x.fillRect(272,270,7,108),x.fillRect(508,270,7,108),x.textAlign="center",x.textBaseline="alphabetic",K("HOME",134,62,58),K("INN",384,62,58),K("GUEST",634,62,58),L(24,74,220,168),L(328,74,112,168),L(524,74,220,168),K("BALL",141,318,46),K("STRIKE",393,318,46),K("OUT",634,318,46),L(42,326,198,44),L(326,326,134,44),L(566,326,136,44),L(26,428,66,60),K("HIT",154,476,46),K("ERROR",582,476,46),L(676,428,66,60),Et.needsUpdate=!0}let Be,ot=[0,1];if(l){let x=new Cn,k=(de,Ne)=>[(de+Ne)*Math.SQRT1_2,(de-Ne)*Math.SQRT1_2],[L,K]=k(128,25),q=-133*Xt,ie=Be=new Ct(new Nn(12.4,8.85),new on({map:Et,fog:!1})),fe=new Ct(new an(12.7,9.1,.7),g("#26479a"));x.position.copy(wt(L,K,11.4)),x.rotation.y=q,ie.position.z=.4,fe.castShadow=!0,x.add(fe,ie);for(let de of[-3.4,3.4]){let Ne=new Ct(new an(1.1,11.4,.8),g("#b9ab93"));Ne.position.set(de,-5.7,-.5),Ne.castShadow=!0,x.add(Ne)}n.add(x),x.updateMatrixWorld(!0)}else if(a){let x=new Cn,[k,L]=c?[-134.4,103.2]:[-101,73],K=c?.28:.3,q=c?17:12;x.position.copy(wt(k,L,q)),x.lookAt(c?wt(0,30,13):wt(8,6,9));let ie=new Ct(new an(52*K,22.3*K,.8),g("#83898d")),fe=Be=new Ct(new Nn(51,21.3),new on({map:Et,fog:!1}));fe.scale.setScalar(K),fe.position.z=.45,ie.castShadow=!0,x.add(ie,fe),n.add(x),x.updateMatrixWorld(!0);for(let de of[-3.8,3.8]){let Ne=new Ct(new an(1.1,q+1,.9),g(c?"#3b3a3c":"#6a5a48"));Ne.position.set(de,-q/2-(c?4:1),-.8),Ne.castShadow=!0,x.add(Ne)}}else{let[x,k]=cn(e.board?.[1]||262,e.board?.[0]??4),L=new Cn,K=e.board?.[2]||47;L.position.copy(wt(x,k,K)),L.lookAt(wt(0,0,32));let q=new Ct(new an(54,24,2),g("#1a2433",{metalness:.3})),ie=Be=new Ct(new Nn(51,21.3),new on({map:Et,toneMapped:!1,fog:!1}));ie.position.z=1.1,L.add(q,ie),n.add(L),L.updateMatrixWorld(!0);for(let fe of[-18,18])d(new jt(.8,.8,K-11,8),qt,!1).position.copy(wt(x+fe,k+1,(K-11)/2-.5))}N("CAGE NIGHT","PLAY BALL");let et=[];function Fe(x){let k=JSON.stringify(x)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(k!==et.key){et.forEach(L=>{n.remove(L.g),L.g.traverse(K=>{K.geometry?.dispose();for(let q of[].concat(K.material||[]))q.map?.dispose(),q.dispose()})}),et=[],et.key=k;for(let L of x){let K=L.id==="ramp",q=256,ie=Math.round(q*L.w/(K?16:L.tall)),fe=ai(Math.min(1024,ie),q,(nt,De,Ze)=>{nt.fillStyle=K?"#b45309":"#1740a8",nt.fillRect(0,0,De,Ze);let pt=nt.createLinearGradient(0,0,0,Ze);if(pt.addColorStop(0,"rgba(255,255,255,.16)"),pt.addColorStop(1,"rgba(0,0,0,.25)"),nt.fillStyle=pt,nt.fillRect(0,0,De,Ze),nt.strokeStyle="#fff",nt.lineWidth=14,nt.strokeRect(7,7,De-14,Ze-14),K){nt.fillStyle="rgba(255,255,255,.9)";for(let Pe of[.62,.74,.86])nt.beginPath(),nt.moveTo(De*.3,Ze*(Pe+.06)),nt.lineTo(De*.5,Ze*(Pe-.03)),nt.lineTo(De*.7,Ze*(Pe+.06)),nt.lineTo(De*.7,Ze*(Pe+.02)),nt.lineTo(De*.5,Ze*(Pe-.07)),nt.lineTo(De*.3,Ze*(Pe+.02)),nt.fill()}let Ft=Math.min(Ze*(K?.5:.84),De*.52);nt.fillStyle="#fff",nt.font=`400 ${Ft}px 'Bebas Neue',Impact,sans-serif`,nt.textAlign="center",nt.textBaseline="middle",nt.fillText(L.pts,De/2,Ze*(K?.3:.5)+Ft*.06,De-40)}),de=new Cn;de.position.copy(wt(L.x,L.y,0)),de.rotation.y=-L.deg*Xt;let Ne=new ln({map:fe,roughness:.6,emissive:"#fff",emissiveMap:fe,emissiveIntensity:.32}),rt=g("#1a2433"),Vt=new Cn;de.add(Vt);let yt=(nt,De,Ze,pt,Ft,Pe=Vt)=>{let Pt=new Ct(nt,De);return Pt.position.set(Ze,pt,Ft),Pt.castShadow=Pt.receiveShadow=!0,Pe.add(Pt),Pt};if(K){let nt=Math.atan2(L.tall,16),De=yt(new an(L.w,.4,16/Math.cos(nt)),[rt,rt,Ne,rt,rt,rt],0,L.tall/2,0);De.rotation.x=nt;let Ze=new is([new $e(-8,0),new $e(8,0),new $e(8,L.tall)]),pt=new Ct(new no(Ze,{depth:L.w-.4,bevelEnabled:!1}),rt);pt.rotation.y=Math.PI/2,pt.position.set(-L.w/2+.2,-.15,0),pt.castShadow=!0,Vt.add(pt)}else{Vt.position.y=L.up,yt(new an(L.w,L.tall,.5),[rt,rt,rt,rt,Ne,rt],0,L.tall/2,0);for(let nt of[-.36,.36])L.up&&yt(new jt(.28,.28,L.up,8),qt,nt*L.w,L.up/2,-.1,de)}n.add(de),et.push({id:L.id,g:de,tip:Vt,lit:Ne,ramp:K,at:-1})}t.shadowMap.needsUpdate=!0}}let Ie=[],Ke=(x,k,L,K,q)=>{let ie=x.index?x.toNonIndexed():x;ie.translate(L,K,q),ie.deleteAttribute("uv");let fe=new Nt(k),de=ie.attributes.position.count,Ne=new Float32Array(de*3);for(let rt=0;rt<de;rt++)Ne.set([fe.r,fe.g,fe.b],rt*3);return ie.setAttribute("color",new zn(Ne,3)),ie},xt=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],Z=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],Le={},We=()=>Le.m||=new ln({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),it=()=>Le.d||=new on({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),lt=new vs(1,16).rotateX(-Math.PI/2);function ht({shirt:x,hat:k,skin:L,hair:K,long:q,glove:ie,helmet:fe,pants:de="#dfe4ec"}){let Ne=(Pe,Pt)=>Ke(new ns(.17,1.3,3,6).rotateZ(Pe>0?.55:-.55).rotateX(-.5),Pt?L:x,Pe,3.35,.3),rt=[Ke(new jt(.62,.52,1.9,10),x,0,3.35,0),Ke(new bn(.42,10,8),L,0,4.72,0),Ke(new jt(.54,.54,.16,10),k,0,2.42,0),Ne(.82),Ne(-.82),Ke(new bn(.2,7,5),L,1.2,2.72,.66)];fe?rt.push(Ke(new bn(.52,12,8,0,7,0,1.75),k,0,4.78,0),Ke(new jt(.44,.44,.08,10),k,0,4.86,.34)):rt.push(Ke(new bn(.45,10,6,0,7,0,1.5),k,0,4.8,0),Ke(new jt(.42,.42,.07,10),k,0,4.86,.3)),K&&rt.push(Ke(new bn(.4,8,6),K,0,4.6,-.12)),q&&rt.push(Ke(new ns(.17,.7,3,6),K,0,4.05,-.45)),ie?rt.push(Ke(new bn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):rt.push(Ke(new bn(.2,7,5),L,-1.2,2.72,.66));let Vt=Nl([Ke(new ns(.24,1.6,3,7),de,0,-1.05,0),Ke(new ns(.2,.5,3,6),k,0,-1.6,.02),Ke(new an(.4,.26,.8),"#14181f",0,-2.2,.14)]),yt=Nl(rt),nt=new Cn,De=new Cn,Ze=new Ct(yt,We()),pt=[-.3,.3].map(Pe=>{let Pt=new Ct(Vt,We());return Pt.position.set(Pe,2.35,0),Pt}),Ft=new Ct(lt,it());return Ft.position.y=.1,Ft.scale.setScalar(1.1),De.add(Ze,...pt),nt.add(De,Ft),n.add(nt),{g:nt,up:De,l:pt,own:[yt,Vt]}}let It=x=>{n.remove(x.g),x.own.forEach(k=>k.dispose())},Xe=1.45;function kt(x,k){let L=x.map(ie=>[ie.tall,ie.look].join()).join("/")+k;if(Ie.key===L&&Ie.length===x.length){Ie.forEach((ie,fe)=>{ie.home=x[fe]});return}Ie.forEach(It),Ie=[],Ie.key=L;let[K,q]=k||["#e9edf4","#17305e"];for(let ie of x){let fe=ie.look>=0,de=ht({shirt:K,hat:q,skin:fe?xt[ie.look%9]:"#c98f68",hair:fe?Z[ie.look%9]:null,long:fe&&[3,6,8].includes(ie.look),glove:!0,pants:k?"#eceff4":"#dfe4ec"}),Ne=Xe*(ie.tall||58)/58,rt=ie.wide||1;de.g.scale.set(Ne*rt,Ne,Ne*rt),ie.name==="the catcher"&&de.g.scale.set(1.2*rt,.8*Ne/Xe,1.2*rt),de.home=ie,Ie.push(de)}}let Mt=(x,k,L,K,q,ie,fe,de)=>{x.g.position.copy(wt(k,L,0));let Ne=Math.atan2(Math.sin(q-x.g.rotation.y),Math.cos(q-x.g.rotation.y));x.g.rotation.y+=Ne*.25;let rt=Math.sin(ie*15+fe);x.l[0].rotation.x=K?rt*.85:-.22,x.l[1].rotation.x=K?-rt*.85:.1,x.up.position.y=K?Math.abs(rt)*.16:0,x.up.rotation.x=K?de:.1};function ut(x,k){Ie.forEach((L,K)=>{let q=O?.men?.[K];q?.b&&x>q.b.t0&&(q={x0:q.x1,y0:q.y1,...q.b});let ie=q?Mn((x-q.t0)/Math.max(.01,q.t1-q.t0),0,1):0,fe=q?dn(q.x0,q.x1,ie):L.home.x,de=q?dn(q.y0,q.y1,ie):L.home.y,Ne=!!q&&ie>0&&ie<1&&Math.hypot(q.x1-q.x0,q.y1-q.y0)>2,rt=yn.visible?yn.position:null;Mt(L,fe,de,Ne,Ne?Math.atan2(q.x1-q.x0,-(q.y1-q.y0)):rt?Math.atan2(rt.x-fe,rt.z+de):Math.atan2(-fe,de),k,K,.2)})}let Dt=[];function Sn(x,k=qe){x.forEach((L,K)=>{let q=L.kit.join();if(Dt[K]?.kit!==q){Dt[K]&&It(Dt[K]);let ie=ht({shirt:L.kit[0],hat:L.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});ie.kit=q,ie.g.scale.setScalar(Xe),ie.g.position.copy(wt(L.x,L.y)),ie.g.rotation.y=Math.atan2(L.dx||0,-(L.dy||1)),Dt[K]=ie}Dt[K].g.visible=!0,Mt(Dt[K],L.x,L.y,L.go,L.go?Math.atan2(L.dx,-L.dy):Math.atan2(-L.x,L.y),k,K*2,.28)});for(let L=x.length;L<Dt.length;L++)Dt[L]&&(Dt[L].g.visible=!1)}let yn=new Ct(new bn(1,20,14),new ln({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),U=new xs(new ji({map:$,blending:_i,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),z=new Ct(new vs(1,20).rotateX(-Math.PI/2),new on({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),H=new Ct(new so(1.6,2.2,36).rotateX(-Math.PI/2),new on({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Lt}));n.add(yn,U,z,H),yn.visible=U.visible=z.visible=H.visible=!1;let W=!1,O=null,ge=[],Oe=null,se=null,Je=null,Te=!1,Ce=3200,tt=new Float32Array(Ce*3),He=new Float32Array(Ce*3),ke=new Float32Array(Ce*3),ze=new Float32Array(Ce).fill(-9),at=new fn;at.setAttribute("position",new zn(tt,3)),at.setAttribute("color",new zn(He,3));let Ge=new ys(at,new ts({size:9.5,map:$,vertexColors:!0,transparent:!0,blending:_i,depthWrite:!1,toneMapped:!1,fog:!1}));Ge.frustumCulled=!1,Ge.visible=!1,n.add(Ge);let mt=0,Kt=0,qe=0,y=0;function V(x){let L=Math.atan2(Ve.x,-Ve.z)/Xt,[K,q]=cn(250+Math.random()*40,L+(Math.random()-.5)*30),ie=62+Math.random()*44,fe=_e.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),de=wt(K,q,ie);for(let Ne=0;Ne<190;Ne++){let rt=y++%Ce,Vt=Math.random()*6.283,yt=Math.random()*2-1,nt=(26+(Ne%3===0?9:0))*(.8+Math.random()*.3),De=Math.sqrt(1-yt*yt);tt.set([de.x,de.y,de.z],rt*3),ke.set([Math.cos(Vt)*De*nt,yt*nt,Math.sin(Vt)*De*nt],rt*3),He.set([fe.r*1.5+.08,fe.g*1.5+.08,fe.b*1.5+.08],rt*3),ze[rt]=x}}let xe=wt(0,-62,31),he=wt(0,105,15),ae=xe.clone(),Ve=he.clone(),ft=new Y,st=new Y,dt=0,bt=0,Ut=0,Jt=40,St=1,Wt=null,_n=0,hn=1,rn=0,En=0,vt=new Y;function On(x){let k=1-Math.exp(-x*2.6);St+=((O&&tn?Te?1.04:en?1.2:1.24:!O&&a&&!Te?Ie.length?1.2:1.3:!O&&Ie.length&&!Te?1.16:1)-St)*k,Wt+=(_n-Wt)*k,s.fov=Math.min(104,Jt*St),s.setViewOffset(dt,bt,0,Wt*bt,dt,bt),s.updateProjectionMatrix(),Ge.material.size=3.9/Math.tan(s.fov*Xt/2)}let tn=!1,en=null;function Ln(x){ge.forEach(k=>{n.remove(k),k.geometry.dispose()}),ge=[];for(let[k,L,K]of[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]]){let q=k*x,ie=new Ct(new bs(se,160,q,7),new on({color:K,transparent:L<1,opacity:L,depthWrite:L===1,blending:L<1?_i:ls,toneMapped:!1,fog:!1}));ie.geometry.setDrawRange(0,0),ge.push(ie),n.add(ie)}}let fs=4.4,Si=2.6,bi=x=>!!x&&x.call==="over"&&x.pts.length>20,nn=Math.max(0,...e.seats.map(x=>x?(x[3]-29.6)*1.9:0));function In(){let x=O.pts.filter((nt,De)=>De%8===0||De===O.pts.length-1).map(nt=>wt(...nt)),k=x.at(-1),L=k.x<=0?1:-1,[K,q]=cn((L<0?u[0]:u.at(-1)).r,45*L),ie=wt(K,q),fe=wt(k.x/2,-k.z/2),de=ie.clone().sub(fe).setY(0).normalize().multiplyScalar(.45).addScaledVector(ie.clone().normalize(),.55).normalize(),Ne=new Y,rt=Jt*(Te?1.04:1.2)*Xt/2,Vt=Math.atan(Math.tan(rt)*dt/bt),yt=null;for(let nt=26;nt<=170;nt+=8){Ne.copy(ie).addScaledVector(de,nt),Ne.y=33+nt*.235+nn;let De=[...x,...Te?[]:[wt(0,-40)]].map(Tn=>Math.atan2((Tn.x-Ne.x)*de.z-(Tn.z-Ne.z)*de.x,-(Tn.x-Ne.x)*de.x-(Tn.z-Ne.z)*de.z)),Ze=x.map(Tn=>Math.atan2(Tn.y-Ne.y,Math.hypot(Tn.x-Ne.x,Tn.z-Ne.z))),pt=Math.min(...De),Ft=Math.max(...De),Pe=Math.min(...Ze),Pt=Math.max(...Ze),Bt=(pt+Ft)/2,pn=(Pe+Pt)/2,Bn=new Y(-de.x*Math.cos(Bt)+de.z*Math.sin(Bt),0,-de.z*Math.cos(Bt)-de.x*Math.sin(Bt));if(yt={E:Ne.clone(),A:Ne.clone().addScaledVector(Bn,150).setY(Ne.y+Math.tan(pn)*150),mid:fe},(Ft-pt)/2<Vt*.88&&(Pt-Pe)/2<rt*.74)break}return yt}let kn=a?0:null;function mn(){if(kn===en)return;if(kn==="all")for(let L of ei.splice(0))L.visible=!0;kn=en,Q&&Q(en);for(let L of Zt)L.visible=!(en&&en.E.x<0);if(en){let L=en.A.clone().sub(en.E).setY(0).normalize();F.setFromNormalAndCoplanarPoint(L,en.E.clone().addScaledVector(L,125))}else F.set(new Y(0,1,0),1e5);let x=Rt.map(([L,K,q])=>{let ie=!!en&&Math.hypot(K-en.E.x,-q-en.E.z)<105;return L.visible=!ie,ie}),k=new Yt().makeScale(0,0,0);At.forEach((L,K)=>Rt.bulbs.setMatrixAt(K,x[Rt.findIndex(q=>q[0]===L.parent)]?k:L.matrixWorld)),Rt.bulbs.instanceMatrix.needsUpdate=!0}let xn={from:-19,to:-66,r:232,h:a?74:66},ei=[],yr=x=>{let k=(xn.from+(xn.to-xn.from)*x)*Xt;return{E:wt(Math.cos(k)*xn.r,80-Math.sin(k)*xn.r,xn.h+nn*.7+x*6),A:wt(0,88-x*14,10)}};function Mf(){if(kn==="all")return;kn="all";let x=[0,.2,.4,.6,.8,1].map(yr);Q?.all(x);for(let K of Zt)K.visible=!1;if(!a){let K=new hi,q=new Y,ie=new Y;for(let fe of n.children){if(!fe.visible||fe.isInstancedMesh||fe.isLight||fe.isSprite||(K.setFromObject(fe),K.isEmpty()))continue;K.getCenter(q),K.getSize(ie);let de=Math.atan2(q.x,-q.z)/Xt;Math.max(ie.x,ie.z)<80&&K.max.y>24&&Math.hypot(q.x,q.z)>165&&Math.hypot(q.x,q.z)<330&&de>-32&&de<75&&(fe.visible=!1,ei.push(fe))}}let k=Rt.map(([K,q,ie])=>{let fe=x.some(de=>Math.hypot(q-de.E.x,-ie-de.E.z)<125);return K.visible=!fe,fe}),L=new Yt().makeScale(0,0,0);At.forEach((K,q)=>Rt.bulbs.setMatrixAt(q,k[Rt.findIndex(ie=>ie[0]===K.parent)]?L:K.matrixWorld)),Rt.bulbs.instanceMatrix.needsUpdate=!0}let Fi={targets:Fe,men:kt,runners:Sn,crowd(x){for(let k of _t)for(let L of k.m)L.count=Math.round(k.n*x);Q?.thin?.(x)},renderer:t,scene:n,camera:s,count:()=>({people:Se,tris:t.info.render.triangles,calls:t.info.render.calls}),ballAt(){let x=yn.position.clone().project(s);return[(x.x+1)/2,(1-x.y)/2]},size(x,k,L=1,K){(x!==dt||k!==bt||L!==Ut)&&(t.setPixelRatio(L),t.setSize(x,k,!1),t.shadowMap.needsUpdate=!0),dt=x,bt=k,Ut=L,s.aspect=x/k;let q=K||{y:0,h:k};ot=[q.left??0,q.right??1],s.fov=Jt=Mn(2*Math.atan(Math.tan(23.5*Xt)*(k/x)*(x/k<1?1.35:1.16))/Xt,24,100),Te=x/k<1,hn=q.h/k,_n=(k/2-(q.y+q.h/2))*.92/k,Wt===null&&(Wt=_n),On(0)},play(x,k){if(O=x,ge.forEach(fe=>{n.remove(fe),fe.geometry.dispose()}),ge=[],ce.value=0,mt=0,Kt=0,rn=En=0,en=null,m.value=1,H.visible=!1,Ge.visible=!1,ze.fill(-9),tt.fill(-999),ae.copy(xe),Ve.copy(he),yn.visible=U.visible=z.visible=!!x,W=!1,et.forEach(fe=>{fe.at=-1,fe.tip.rotation.x=0,fe.lit.emissiveIntensity=.32,fe.lit.emissive.set("#fff")}),N("CAGE NIGHT",k||"PLAY BALL"),!x||x.pts.length<3){O=null;return}let L=Math.max(1,Math.floor(x.pts.length/220)),K=x.pts.filter((fe,de)=>de%L===0||de===x.pts.length-1).map(fe=>wt(fe[0],fe[1],Math.max(.35,fe[2]))),q=fe=>{let de=new Yi(fe);return de.getPointAt=(Ne,rt)=>de.getPoint(Ne,rt),de.getTangentAt=(Ne,rt)=>de.getTangent(Ne,rt),de};Oe=q(K);let ie=[K[0]];Je=[0];for(let fe=1;fe<K.length;fe++)K[fe].distanceTo(ie.at(-1))>.02&&ie.push(K[fe]),Je.push(ie.length-1);se=ie.length===K.length||ie.length<4?Oe:q(ie),se===Oe&&(Je=null),Ln(1)},again:x=>bi(x)&&!Fi.calm?x.secs+fs:1/0,length:x=>x.secs+(bi(x)&&!Fi.calm?fs+x.secs+Si:0),frame(x,k,L=k){let K=Mn(L-qe,0,.1);if(qe=L,ve.value=L%1e3,O&&k>=Fi.again(O)&&(k-=Fi.again(O),x=Math.min(1,k/O.secs),en||(en=In(),Ln(2.6),Ge.visible=!1,ze.fill(-9),mt=99,m.value=.8,rn=En=0,Te||(St=1.2))),O){let q=Mn(x,.004,1),ie=Oe.getPoint(q),fe=ie.distanceTo(s.position);ge.forEach(nt=>nt.geometry.setDrawRange(0,Math.ceil((Je?Je[Math.round(q*(Je.length-1))]/Je.at(-1):q)*160)*42)),yn.position.copy(ie),yn.scale.setScalar(Mn(fe*.0062,.5,en?2.3:1.6)),U.position.copy(ie),U.scale.setScalar(Mn(fe*.06,4,15));let de=O.cut<1/0&&q*O.pts.length>O.cut;z.visible=!de&&ie.y>.5,z.position.set(ie.x,.12,ie.z),z.scale.setScalar(1+ie.y*.012);for(let nt of en?[]:O.marks||[])if(q*O.pts.length>nt.i){let De=et.find(pt=>pt.id===nt.id);if(!De)continue;De.at<0&&(De.at=k,ce.value=Math.max(ce.value,.7));let Ze=k-De.at;De.lit.emissive.set("#ffc24a"),De.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(Ze*14))*Math.exp(-Ze*1.2),De.ramp||(De.tip.rotation.x=-.85*(1-Math.exp(-Ze*5)*Math.cos(Ze*9)))}let Ne=Is(Math.min(1,q*1.25)),rt=O.call==="over"?1:.8;if(ft.copy(xe).lerp(wt(ie.x*.3,-ie.z*.24-40,20+ie.y*.07),Ne*rt),st.copy(he).lerp(ie,(Te?.3:.42)*Ne),st.x=ie.x*(Te?.28:.72)*Ne,O.call==="over"&&x>=1){let nt=Is(Mn((k-O.secs)/1.6,0,1));ft.lerp(wt(ie.x*.16,-57,24),nt),st.lerp(wt(ie.x*(Te?.55:.62),130,Te?24:36),nt)}if(x>=1){let nt=O.call==="over"?0:Is(Mn((k-O.secs)/3,0,1));ft.lerp(wt(ie.x*.12,-52,26),nt*.7),st.lerp(he,nt*.55),H.visible=O.call!=="over"||ie.y<1,H.position.set(ie.x,Math.max(.2,ie.y-.3),ie.z),H.scale.setScalar(1+.25*Math.sin(k*5))}if(O.ump&&!en){let nt=Is(Mn((k-O.ump.at+1.5)/1.1,0,1))*(1-Is(Mn((k-O.ump.at-1.9)/1.2,0,1))),[De,Ze]=cn(G,45);ft.lerp(wt(De*(Te?.7:.52),Ze*.2-26,15),nt),st.lerp(wt(De,Ze,4),nt)}en?(ae.copy(en.E).lerp(en.mid,.05*Is(Mn(k/(O.secs+2),0,1))),ae.y=en.E.y,Ve.copy(en.A)):(ae.lerp(ft,1-Math.exp(-K*3.2)),Ve.lerp(st,1-Math.exp(-K*4)));let Vt=O.call==="over",yt=x>=1;tn=!!en||!yt&&!Fi.calm&&k>0,Vt&&yt&&!Fi.calm&&!en&&(m.value=Math.max(.28,m.value-K*.9)),ce.value=Vt&&de&&!Fi.calm?Math.min(1,ce.value+K*1.6):Math.max(0,ce.value-K*.2),Vt&&de&&!W&&(W=!0,N("WAY BACK","GONE!")),Vt&&yt&&!Fi.calm&&!en&&(Ge.visible=!0,(k>Kt||!mt)&&(mt<18&&V(k),mt++,Kt=k+(mt<5?.1:.22)+Math.random()*.18))}else Ie.length?(tn=!1,ae.set(Math.sin(L*.12)*7,(l||c?47:a?54:37)+Math.sin(L*.09)*2,l||c?106:a?124:76),Ve.copy(wt(0,a?66:70,5))):(tn=!1,ae.set(Math.sin(L*.12)*16,31+Math.sin(L*.09)*3,62),Ve.copy(he));if(Ge.visible){for(let q=0;q<Ce;q++){let ie=k-ze[q];if(ie>2.2||ie<-.05){tt[q*3+1]=-999;continue}let fe=Math.exp(-K*1.5);for(let Ne=0;Ne<3;Ne++)ke[q*3+Ne]*=fe,tt[q*3+Ne]+=ke[q*3+Ne]*K;ke[q*3+1]-=9*K;let de=Math.exp(-K*(ie>1.2?2.6:.35));He[q*3]*=de,He[q*3+1]*=de,He[q*3+2]*=de}at.attributes.position.needsUpdate=at.attributes.color.needsUpdate=!0}Ie.length&&ut(O?Math.min(k,O.secs):0,L),On(K);for(let q of _t[1].m)q.visible=!!en;mn();{let q=Ze=>Math.hypot(Ze.x-ae.x,Ze.z-ae.z),ie=Ze=>Math.atan2(Ze.y-ae.y,q(Ze)),fe=Ze=>Math.atan2(Ze.x-ae.x,ae.z-Ze.z),de=s.fov*Xt/2,Ne=Math.atan(Math.tan(de)*dt/bt),rt=0,Vt=0;if(O){let Ze=yn.position,pt=ie(Ze)-ie(Ve),Ft=fe(Ze)-fe(Ve),Pe=de*hn*(en?.86:.7),Pt=Ne*(en?.9:Te?.6:.72);rt=Mn(0,pt-Pe,pt+Pe),Vt=Ft>Pt?Ft-Pt:Ft<-Pt?Ft+Pt:0}let yt=(Ze,pt)=>Ze+(pt-Ze)*(1-Math.exp(-K*(Math.abs(pt)>Math.abs(Ze)?14:tn?.5:2)));if(rn=yt(rn,rt),O){let Ze=ie(yn.position)-ie(Ve),pt=de*hn*.74;rn=Mn(rn,Ze-pt,Ze+pt)}En=yt(En,Vt);let nt=ie(Ve)+rn,De=fe(Ve)+En;vt.set(ae.x+Math.sin(De)*Math.cos(nt)*100,ae.y+Math.sin(nt)*100,ae.z-Math.cos(De)*Math.cos(nt)*100)}s.position.copy(ae),s.lookAt(vt),s.updateMatrixWorld();{let q=de=>(ft.set(de,0,0).applyMatrix4(Be.matrixWorld).project(s).x+1)/2,ie=q(-26)>ot[0]&&q(26)<ot[1]||a,fe=Be.material.color;fe.setScalar(Mn(fe.r+(ie?1:-1)*Math.max(K,.016)*5,0,1))}t.render(n,s)},tour(x,k=0){ve.value=k%1e3,yn.visible=U.visible=z.visible=H.visible=Ge.visible=!1,m.value=1,Mf();for(let ie of _t[1].m)ie.visible=!0;let L=Mn(x,0,1),K=yr(L*L*(3-2*L)*.5+L*.5);Te&&K.E.sub(K.A).multiplyScalar(1.08).add(K.A);let q=K.A.clone().sub(K.E).setY(0).normalize();ae.copy(K.E),Ve.copy(K.A),F.setFromNormalAndCoplanarPoint(q,ae.clone().addScaledVector(q,a?60:110)),s.fov=Math.min(84,Jt*(Te?1.05:1.12)),s.clearViewOffset(),s.updateProjectionMatrix(),s.position.copy(ae),s.lookAt(Ve),s.updateMatrixWorld(),Be.material.color.setScalar(1),t.render(n,s)},stop(){ge.forEach(x=>x.geometry.dispose()),n.traverse(x=>{x.geometry?.dispose();for(let k of[].concat(x.material||[])){for(let L in k)k[L]?.isTexture&&k[L].dispose();k.dispose()}}),t.dispose()}};return Fi}return Ef(G_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
