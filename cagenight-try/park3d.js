var Park3D=(()=>{var Fl=Object.defineProperty;var wf=Object.getOwnPropertyDescriptor;var Af=Object.getOwnPropertyNames;var Ef=Object.prototype.hasOwnProperty;var Rf=(i,e)=>{for(var t in e)Fl(i,t,{get:e[t],enumerable:!0})},Cf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Af(e))!Ef.call(i,s)&&s!==t&&Fl(i,s,{get:()=>e[s],enumerable:!(n=wf(e,s))||n.enumerable});return i};var If=i=>Cf(Fl({},"__esModule",{value:!0}),i);var H_={};Rf(H_,{stadium:()=>V_});var $h=0,Sc=1,Kh=2;var ho=1,Qh=2,mr=3,ls=0,En=1,Lt=2,ws=0,cs=1,_i=2,bc=3,Tc=4,jh=5;var As=100,eu=101,tu=102,nu=103,iu=104,su=200,ru=201,ou=202,au=203,wc=204,Ac=205,lu=206,cu=207,hu=208,uu=209,fu=210,du=211,pu=212,mu=213,gu=214,oa=0,aa=1,la=2,Qs=3,ca=4,ha=5,ua=6,fa=7,Ec=0,_u=1,xu=2,Di=0,Rc=1,Cc=2,Ic=3,uo=4,Pc=5,Lc=6,Dc=7;var Nc=300,Ji=301,hs=302,fo=303,po=304,Nn=1e3,Ei=1001,da=1002,wn=1003,Ga=1004;var Uc=1005;var Jn=1006,yu=1007;var Es=1008;var ti=1009,Fc=1010,Oc=1011,gr=1012,ka=1013,xi=1014,Qn=1015,yi=1016,Va=1017,Ha=1018,Rs=1020,Bc=35902,zc=35899,Gc=1021,kc=1022,vi=1023,Ii=1026,Ni=1027,Wa=1028,Xa=1029,us=1030,qa=1031;var Ya=1033,mo=33776,go=33777,_o=33778,xo=33779,Za=35840,Ja=35841,$a=35842,Ka=35843,Qa=36196,ja=37492,el=37496,tl=37488,nl=37489,yo=37490,il=37491,sl=37808,rl=37809,ol=37810,al=37811,ll=37812,cl=37813,hl=37814,ul=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,_l=37821,xl=36492,yl=36494,vl=36495,Ml=36283,Sl=36284,vo=36285,bl=36286;var Lr=2300,pa=2301,sa=2302,uc=2303,fc=2400,dc=2401,pc=2402;var vu=3200;var Tl=0,Mu=1,Mi="",Gn="srgb",Dr="srgb-linear",Nr="linear",fn="srgb";var ra=7680;var Su=519,bu=512,Tu=513,wu=514,Vc=515,Au=516,Eu=517,Hc=518,Wc=519,Xc=35044;var qc="300 es",ci=2e3,js=2001;function Pf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Lf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lf.Float16Array=Float16Array);function Df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ru(){let i=Ur("canvas");return i.style.display="block",i}var uh={},er=null;function Fr(...i){let e="THREE."+i.shift();er?er("log",e,...i):console.log(e,...i)}function Cu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function kt(...i){i=Cu(i);let e="THREE."+i.shift();if(er)er("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Bt(...i){i=Cu(i);let e="THREE."+i.shift();if(er)er("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ri(...i){let e=i.join(" ");e in uh||(uh[e]=!0,kt(...i))}function Iu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pu={[oa]:oa,[la]:ua,[ca]:ca,[Qs]:ha,[aa]:aa,[ua]:la,[fa]:fa,[ha]:Qs},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ol=Math.PI/180,ma=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function en(i,e,t){return Math.max(e,Math.min(t,i))}function Nf(i,e){return(i%e+e)%e}function Bl(i,e,t){return(1-t)*i+t*e}function wl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Al(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Al(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Du(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Al(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],S=r[o+3];if(u!==S||l!==f||c!==d||h!==m){let g=l*f+c*d+h*m+u*S;g<0&&(f=-f,d=-d,m=-m,S=-S,g=-g);let p=1-a;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);p=Math.sin(p*v)/E,a=Math.sin(a*v)/E,l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+S*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+S*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zl.copy(this).projectOnVector(e),this.sub(zl)}reflect(e){return this.sub(zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zl=new J,fh=new kn,Vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],S=s[0],g=s[3],p=s[6],v=s[1],E=s[4],M=s[7],I=s[2],w=s[5],_=s[8];return r[0]=o*S+a*v+l*I,r[3]=o*g+a*E+l*w,r[6]=o*p+a*M+l*_,r[1]=c*S+h*v+u*I,r[4]=c*g+h*E+u*w,r[7]=c*p+h*M+u*_,r[2]=f*S+d*v+m*I,r[5]=f*g+d*E+m*w,r[8]=f*p+d*M+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return e[0]=u*S,e[1]=(s*c-h*n)*S,e[2]=(a*n-s*o)*S,e[3]=f*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-a*t)*S,e[6]=d*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new Vt,dh=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){let i={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fn&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fn&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dr]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:n,transfer:fn,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),i}var sn=Uf();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=Ur("canvas")),Ds.width=e.width,Ds.height=e.height;let s=Ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ff=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kl(s[o].image)):r.push(kl(s[o]))}else r=kl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var Of=0,Vl=new J,$n=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=Jn,o=Es,a=vi,l=ti,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=fs(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){kt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){kt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Nc;$n.DEFAULT_ANISOTROPY=1;var _n=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=en(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],S=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-S)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+S)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(d+1)/2,I=(p+1)/2,w=(h+f)/4,_=(u+S)/4,A=(m+g)/4;return E>M&&E>I?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=_/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=A/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=_/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-S)*(u-S)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-S)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this.w=en(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this.w=en(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _n(0,0,e,t),this.scissorTest=!1,this.viewport=new _n(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends _a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Or=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,S,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,S,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=S,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,S=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-S*c,t[9]=-a*l,t[2]=S-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,S=c*u;t[0]=f+S*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=S+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,S=c*u;t[0]=f-S*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=S-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,S=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+S,t[1]=l*u,t[5]=S*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,S=a*c;t[0]=l*h,t[4]=S-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-S*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,S=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+S,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=S*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bf,e,zf)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),$i.crossVectors(n,ni),$i.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),$i.crossVectors(n,ni)),$i.normalize(),wo.crossVectors(ni,$i),s[0]=$i.x,s[4]=wo.x,s[8]=ni.x,s[1]=$i.y,s[5]=wo.y,s[9]=ni.y,s[2]=$i.z,s[6]=wo.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],S=n[6],g=n[10],p=n[14],v=n[3],E=n[7],M=n[11],I=n[15],w=s[0],_=s[4],A=s[8],z=s[12],P=s[1],te=s[5],re=s[9],se=s[13],pe=s[2],be=s[6],Te=s[10],ye=s[14],Ee=s[3],R=s[7],Y=s[11],he=s[15];return r[0]=o*w+a*P+l*pe+c*Ee,r[4]=o*_+a*te+l*be+c*R,r[8]=o*A+a*re+l*Te+c*Y,r[12]=o*z+a*se+l*ye+c*he,r[1]=h*w+u*P+f*pe+d*Ee,r[5]=h*_+u*te+f*be+d*R,r[9]=h*A+u*re+f*Te+d*Y,r[13]=h*z+u*se+f*ye+d*he,r[2]=m*w+S*P+g*pe+p*Ee,r[6]=m*_+S*te+g*be+p*R,r[10]=m*A+S*re+g*Te+p*Y,r[14]=m*z+S*se+g*ye+p*he,r[3]=v*w+E*P+M*pe+I*Ee,r[7]=v*_+E*te+M*be+I*R,r[11]=v*A+E*re+M*Te+I*Y,r[15]=v*z+E*se+M*ye+I*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],S=e[7],g=e[11],p=e[15],v=l*d-c*f,E=a*d-c*u,M=a*f-l*u,I=o*d-c*h,w=o*f-l*h,_=o*u-a*h;return t*(S*v-g*E+p*M)-n*(m*v-g*I+p*w)+s*(m*E-S*I+p*_)-r*(m*M-S*w+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],S=e[13],g=e[14],p=e[15],v=t*a-n*o,E=t*l-s*o,M=t*c-r*o,I=n*l-s*a,w=n*c-r*a,_=s*c-r*l,A=h*S-u*m,z=h*g-f*m,P=h*p-d*m,te=u*g-f*S,re=u*p-d*S,se=f*p-d*g,pe=v*se-E*re+M*te+I*P-w*z+_*A;if(pe===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let be=1/pe;return e[0]=(a*se-l*re+c*te)*be,e[1]=(s*re-n*se-r*te)*be,e[2]=(S*_-g*w+p*I)*be,e[3]=(f*w-u*_-d*I)*be,e[4]=(l*P-o*se-c*z)*be,e[5]=(t*se-s*P+r*z)*be,e[6]=(g*M-m*_-p*E)*be,e[7]=(h*_-f*M+d*E)*be,e[8]=(o*re-a*P+c*A)*be,e[9]=(n*P-t*re-r*A)*be,e[10]=(m*w-S*M+p*v)*be,e[11]=(u*M-h*w-d*v)*be,e[12]=(a*z-o*te-l*A)*be,e[13]=(t*te-n*z+s*A)*be,e[14]=(S*E-m*I-g*v)*be,e[15]=(h*I-u*E+f*v)*be,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,S=o*h,g=o*u,p=a*u,v=l*c,E=l*h,M=l*u,I=n.x,w=n.y,_=n.z;return s[0]=(1-(S+p))*I,s[1]=(d+M)*I,s[2]=(m-E)*I,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+p))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(m+E)*_,s[9]=(g-v)*_,s[10]=(1-(f+S))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ns.set(s[0],s[1],s[2]).length(),a=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);let c=1/o,h=1/a,u=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ci,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,S;if(l)m=r/(o-r),S=o*r/(o-r);else if(a===ci)m=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===js)m=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ci,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,S;if(l)m=1/(o-r),S=o/(o-r);else if(a===ci)m=-2/(o-r),S=-(o+r)/(o-r);else if(a===js)m=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ns=new J,fi=new Xt,Bf=new J(0,0,0),zf=new J(1,1,1),$i=new J,wo=new J,ni=new J,mh=new Xt,gh=new kn,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gh.setFromEuler(this),this.setFromQuaternion(gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gf=0,_h=new J,Us=new kn,zi=new Xt,Ao=new J,vr=new J,kf=new J,Vf=new kn,xh=new J(1,0,0),yh=new J(0,1,0),vh=new J(0,0,1),Mh={type:"added"},Hf={type:"removed"},Fs={type:"childadded",child:null},Hl={type:"childremoved",child:null},Wl=!0,Xl=!0,Un=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new gi,n=new kn,s=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Vt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=Wl,this.matrixWorldAutoUpdate=Xl,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return _h.copy(e).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ao.copy(e):Ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(vr,Ao,this.up):zi.lookAt(Ao,vr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(zi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mh),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hf),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mh),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,kf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl=e}};Un.DEFAULT_UP=new J(0,1,0);var An=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wf={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,n),p=this._getHandJoint(c,S);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},ds={h:0,s:0,l:0};function ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,sn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=sn.workingColorSpace){if(e=Nf(e,1),t=en(t,0,1),n=en(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ql(o,r,e+1/3),this.g=ql(o,r,e),this.b=ql(o,r,e-1/3)}return sn.colorSpaceToWorking(this,s),this}setStyle(e,t=Gn){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:kt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);kt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){let n=Nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):kt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return sn.workingToColorSpace(Wn.copy(this),e),Math.round(en(Wn.r*255,0,255))*65536+Math.round(en(Wn.g*255,0,255))*256+Math.round(en(Wn.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.workingToColorSpace(Wn.copy(this),t);let n=Wn.r,s=Wn.g,r=Wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=sn.workingColorSpace){return sn.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=Gn){sn.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,s=Wn.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(ds),di.s===0&&(di.h=ds.h),ds.s===0&&(ds.h=di.h);let n=Bl(di.h,ds.h,t),s=Bl(di.s,ds.s,t),r=Bl(di.l,ds.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Ot;Ot.NAMES=Nu;var ir=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zr=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new J,Gi=new J,Yl=new J,ki=new J,Os=new J,Bs=new J,Sh=new J,Zl=new J,Jl=new J,$l=new J,Kl=new _n,Ql=new _n,jl=new _n,sr=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pi.subVectors(s,t),Gi.subVectors(n,t),Yl.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(Gi),l=pi.dot(Yl),c=Gi.dot(Gi),h=Gi.dot(Yl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kl.setScalar(0),Ql.setScalar(0),jl.setScalar(0),Kl.fromBufferAttribute(e,t),Ql.fromBufferAttribute(e,n),jl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kl,r.x),o.addScaledVector(Ql,r.y),o.addScaledVector(jl,r.z),o}static isFrontFacing(e,t,n,s){return pi.subVectors(n,t),Gi.subVectors(e,t),pi.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),pi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,n),Bs.subVectors(r,n),Zl.subVectors(e,n);let l=Os.dot(Zl),c=Bs.dot(Zl);if(l<=0&&c<=0)return t.copy(n);Jl.subVectors(e,s);let h=Os.dot(Jl),u=Bs.dot(Jl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Os,o);$l.subVectors(e,r);let d=Os.dot($l),m=Bs.dot($l);if(m>=0&&d<=m)return t.copy(r);let S=d*c-l*m;if(S<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Bs,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Sh.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Sh,a);let p=1/(g+S+f);return o=S*p,a=f*p,t.copy(n).addScaledVector(Os,o).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hi=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Mr),Ro.subVectors(this.max,Mr),zs.subVectors(e.a,Mr),Gs.subVectors(e.b,Mr),ks.subVectors(e.c,Mr),!ec(Xf,zs,Gs,ks,Ro)))return!1;Ki.subVectors(Gs,zs),Qi.subVectors(ks,Gs),ps.subVectors(zs,ks);let t=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-ps.z,ps.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,ps.z,0,-ps.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-ps.y,ps.x,0];return ec(t,zs,Gs,ks,Ro)?(Co.crossVectors(Ki,Qi),t=[Co.x,Co.y,Co.z],ec(t,zs,Gs,ks,Ro)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new J,new J,new J,new J,new J,new J,new J,new J],mi=new J,Eo=new hi,zs=new J,Gs=new J,ks=new J,Ki=new J,Qi=new J,ps=new J,Mr=new J,Ro=new J,Co=new J,ms=new J,Xf=[1,0,0,0,1,0,0,0,1];function ec(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pn=new J,Io=new je,qf=0,zn=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Al(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Du(e,this.array)}};var rr=class extends zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var or=class extends zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends zn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yf=new hi,Sr=new J,tc=new J,Xi=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(tc)),this.expandByPoint(Sr.copy(e.center).sub(tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zf=0,li=new Xt,nc=new Un,Vs=new J,ii=new hi,br=new hi,wi=new J,Po=new J,Lo=new J,dn=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pf(e)?or:rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return nc.lookAt(e),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Po.addVectors(this.boundingBox.min,ii.min),Lo.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Po),this.boundingBox.expandByPoint(Lo)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Po.addVectors(ii.min,br.min),Lo.addVectors(ii.max,br.max),ii.expandByPoint(Po),ii.expandByPoint(Lo)):(ii.expandByPoint(br.min),ii.expandByPoint(br.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)wi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wi.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(e,c),wi.add(Vs)),s=Math.max(s,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)a[z]=new J,l[z]=new J;let h=new J,u=new J,f=new J,d=new je,m=new je,S=new je,g=new J,p=new J;function v(z,P,te){c[z]=c[P]=c[te]=1,h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,te),d.fromBufferAttribute(r,z),m.fromBufferAttribute(r,P),S.fromBufferAttribute(r,te),u.sub(h),f.sub(h),m.sub(d),S.sub(d);let re=1/(m.x*S.y-S.x*m.y);isFinite(re)&&(g.copy(u).multiplyScalar(S.y).addScaledVector(f,-m.y).multiplyScalar(re),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-S.x).multiplyScalar(re),a[z].add(g),a[P].add(g),a[te].add(g),l[z].add(p),l[P].add(p),l[te].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let z=0,P=E.length;z<P;++z){let te=E[z],re=te.start,se=te.count;for(let pe=re,be=Math.min(e.count,re+se);pe<be;pe+=3)v(e.getX(pe+0),e.getX(pe+1),e.getX(pe+2))}let M=new J,I=new J,w=new J,_=new J;function A(z){w.fromBufferAttribute(s,z),_.copy(w);let P=a[z];M.copy(P),M.sub(w.multiplyScalar(w.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),I.crossVectors(_,P);let re=I.dot(l[z])<0?-1:1;o.setXYZW(z,M.x,M.y,M.z,re)}for(let z=0,P=n.count;z<P;++z)c[z]&&A(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,h=new J,u=new J;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),S=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let S=0,g=l.length;S<g;S++){a.isInterleavedBufferAttribute?d=l[S]*a.data.stride+a.offset:d=l[S]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new zn(f,h,u)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Yn=new J,ar=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Al(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Du(e,this.data.array)}},ic=new J,Jf=new J,$f=new Vt,si=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ic.subVectors(n,t).cross(Jf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$f.getNormalMatrix(e),s=this.coplanarPoint(ic).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kf=0,Li=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=cs,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Ac,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){kt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){kt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},es=class extends Li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hs,Tr=new J,Ws=new J,Xs=new J,qs=new je,wr=new je,Uu=new Xt,Do=new J,Ar=new J,No=new J,Th=new je,sc=new je,wh=new je,xs=class extends Un{constructor(e=new es){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new dn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gr(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new ar(n,3,0,!1)),Hs.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new je(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Uu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Uo(Do.set(-.5,-.5,0),Xs,o,Ws,s,r),Uo(Ar.set(.5,-.5,0),Xs,o,Ws,s,r),Uo(No.set(.5,.5,0),Xs,o,Ws,s,r),Th.set(0,0),sc.set(1,0),wh.set(1,1);let a=e.ray.intersectTriangle(Do,Ar,No,!1,Tr);if(a===null&&(Uo(Ar.set(-.5,.5,0),Xs,o,Ws,s,r),sc.set(0,1),a=e.ray.intersectTriangle(Do,No,Ar,!1,Tr),a===null))return;let l=e.ray.origin.distanceTo(Tr);l<e.near||l>e.far||t.push({distance:l,point:Tr.clone(),uv:sr.getInterpolation(Tr,Do,Ar,No,Th,sc,wh,new je),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Uo(i,e,t,n,s,r){qs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(wr.x=r*qs.x-s*qs.y,wr.y=s*qs.x+r*qs.y):wr.copy(qs),i.copy(e),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(Uu)}var Hi=new J,rc=new J,Fo=new J,Oo=new J,kr=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rc.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Oo.copy(this.origin).sub(rc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=Oo.dot(this.direction),l=-Oo.dot(Fo),c=Oo.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let S=1/h;u*=S,f*=S,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rc).addScaledVector(Fo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,S=t.y-o.y,g=t.z-o.z,p=n.x-o.x,v=n.y-o.y,E=n.z-o.z,M=Math.abs(l),I=Math.abs(c),w=Math.abs(h),_,A,z,P,te,re,se,pe,be,Te,ye,Ee;if(M>=I&&M>=w?(z=l,re=u,be=m,Ee=p,l>=0?(_=c,A=h,P=f,te=d,se=S,pe=g,Te=v,ye=E):(_=h,A=c,P=d,te=f,se=g,pe=S,Te=E,ye=v)):I>=w?(z=c,re=f,be=S,Ee=v,c>=0?(_=h,A=l,P=d,te=u,se=g,pe=m,Te=E,ye=p):(_=l,A=h,P=u,te=d,se=m,pe=g,Te=p,ye=E)):(z=h,re=d,be=g,Ee=E,h>=0?(_=l,A=c,P=u,te=f,se=m,pe=S,Te=p,ye=v):(_=c,A=l,P=f,te=u,se=S,pe=m,Te=v,ye=p)),z===0)return null;let R=_/z,Y=A/z,he=1/z,ne=P-R*re,we=te-Y*re,O=se-R*be,C=pe-Y*be,T=Te-R*Ee,N=ye-Y*Ee,F=T*C-N*O,j=ne*N-we*T,le=O*we-C*ne;if(s){if(F<0||j<0||le<0)return null}else if((F<0||j<0||le<0)&&(F>0||j>0||le>0))return null;let ve=F+j+le;if(ve===0)return null;let oe=he*(F*re+j*be+le*Ee);return(ve>0?oe<0:oe>0)?null:this.at(oe/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ah=new Xt,gs=new kr,Bo=new Xi,Eh=new J,zo=new J,Go=new J,ko=new J,Rh=new J,Ch=new J,Ih=new J,Vo=new je,Ho=new je,Wo=new je,oc=new _n,Xo=new _n,Ph=new J,qo=new J,It=class extends Un{constructor(e=new dn,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Xo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(oc.fromBufferAttribute(o[c],t),a?Xo.addScaledVector(oc,u):Xo.addScaledVector(oc.sub(n),u))}n.add(Xo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Bo.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Bo,Eh)===null||gs.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(Ah.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,S=f.length;m<S;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,I=E;M<I;M+=3){let w=a.getX(M),_=a.getX(M+1),A=a.getX(M+2);s=Yo(this,p,e,n,c,h,u,w,_,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),S=Math.min(a.count,d.start+d.count);for(let g=m,p=S;g<p;g+=3){let v=a.getX(g),E=a.getX(g+1),M=a.getX(g+2);s=Yo(this,o,e,n,c,h,u,v,E,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,S=f.length;m<S;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,I=E;M<I;M+=3){let w=M,_=M+1,A=M+2;s=Yo(this,p,e,n,c,h,u,w,_,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let g=m,p=S;g<p;g+=3){let v=g,E=g+1,M=g+2;s=Yo(this,o,e,n,c,h,u,v,E,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Qf(i,e,t,n,s,r,o,a){let l;if(e.side===En?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ls,a),l===null)return null;qo.copy(a),qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qo);return c<t.near||c>t.far?null:{distance:c,point:qo.clone(),object:i}}function Yo(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,zo),i.getVertexAttribute("position",l,Go),i.getVertexAttribute("position",c,ko);let h=Qf(i,e,t,n,zo,Go,ko,Ph);if(h){let u=new J;sr.getBarycoord(Ph,zo,Go,ko,u),s&&(i.getVertexAttribute("uv",a,Vo),i.getVertexAttribute("uv",l,Ho),i.getVertexAttribute("uv",c,Wo),h.uv=new je().addScaledVector(Vo,u.x).addScaledVector(Ho,u.y).addScaledVector(Wo,u.z)),r&&(i.getVertexAttribute("uv1",a,Vo),i.getVertexAttribute("uv1",l,Ho),i.getVertexAttribute("uv1",c,Wo),h.uv1=new je().addScaledVector(Vo,u.x).addScaledVector(Ho,u.y).addScaledVector(Wo,u.z)),o&&(i.getVertexAttribute("normal",a,Rh),i.getVertexAttribute("normal",l,Ch),i.getVertexAttribute("normal",c,Ih),h.normal=new J().addScaledVector(Rh,u.x).addScaledVector(Ch,u.y).addScaledVector(Ih,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new J,materialIndex:0};sr.getNormal(zo,Go,ko,f.normal),h.face=f,h.barycoord=u}return h}var Vr=class extends $n{constructor(e=null,t=1,n=1,s,r,o,a,l,c=wn,h=wn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends zn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ys=new Xt,Lh=new Xt,Zo=[],Dh=new hi,jf=new Xt,Er=new It,Rr=new Xi,Kn=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),Dh.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),Rr.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),Lh.multiplyMatrices(n,Ys),Er.matrixWorld=Lh,Er.raycast(e,Zo);for(let o=0,a=Zo.length;o<a;o++){let l=Zo[o];l.instanceId=r,l.object=this,t.push(l)}Zo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,Wa,Qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Xi,ed=new je(.5,.5),Jo=new J,ts=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],S=r[9],g=r[10],p=r[11],v=r[12],E=r[13],M=r[14],I=r[15];if(s[0].setComponents(c-o,d-h,p-m,I-v).normalize(),s[1].setComponents(c+o,d+h,p+m,I+v).normalize(),s[2].setComponents(c+a,d+u,p+S,I+E).normalize(),s[3].setComponents(c-a,d-u,p-S,I-E).normalize(),n)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,d-f,p-g,I-M).normalize();else if(s[4].setComponents(c-l,d-f,p-g,I-M).normalize(),t===ci)s[5].setComponents(c+l,d+f,p+g,I+M).normalize();else if(t===js)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=ed.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Jo.x=s.normal.x>0?e.max.x:e.min.x,Jo.y=s.normal.y>0?e.max.y:e.min.y,Jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nh=new Xt,ya=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(Nh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ts),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ns=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uh=new Xt,mc=new kr,$o=new Xi,Ko=new J,ys=class extends Un{constructor(e=new dn,t=new ns){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,e.ray.intersectsSphere($o)===!1)return;Uh.copy(s).invert(),mc.copy(e.ray).applyMatrix4(Uh);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,S=d;m<S;m++){let g=c.getX(m);Ko.fromBufferAttribute(u,g),Fh(Ko,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,S=d;m<S;m++)Ko.fromBufferAttribute(u,m),Fh(Ko,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fh(i,e,t,n,s,r,o){let a=mc.distanceSqToPoint(i);if(a<t){let l=new J;mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Hr=class extends $n{constructor(e=[],t=Ji,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cr=class extends $n{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends $n{constructor(e,t,n=xi,s,r,o,a=wn,l=wn,c,h=Ii,u=1){if(h!==Ii&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wr=class extends qi{constructor(e,t=xi,n=Ji,s,r,o=wn,a=wn,l,c=Ii){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xr=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},an=class i extends dn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function m(S,g,p,v,E,M,I,w,_,A,z){let P=M/_,te=I/A,re=M/2,se=I/2,pe=w/2,be=_+1,Te=A+1,ye=0,Ee=0,R=new J;for(let Y=0;Y<Te;Y++){let he=Y*te-se;for(let ne=0;ne<be;ne++){let we=ne*P-re;R[S]=we*v,R[g]=he*E,R[p]=pe,c.push(R.x,R.y,R.z),R[S]=0,R[g]=0,R[p]=w>0?1:-1,h.push(R.x,R.y,R.z),u.push(ne/_),u.push(1-Y/A),ye+=1}}for(let Y=0;Y<A;Y++)for(let he=0;he<_;he++){let ne=f+he+be*Y,we=f+he+be*(Y+1),O=f+(he+1)+be*(Y+1),C=f+(he+1)+be*Y;l.push(ne,we,C),l.push(we,O,C),Ee+=6}a.addGroup(d,Ee,z),d+=Ee,f+=ye}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},is=class i extends dn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=n*2+r,S=s+1,g=new J,p=new J;for(let v=0;v<=m;v++){let E=0,M=0,I=0,w=0;if(v<=n){let z=v/n,P=z*Math.PI/2;M=-h-e*Math.cos(P),I=e*Math.sin(P),w=-e*Math.cos(P),E=z*u}else if(v<=n+r){let z=(v-n)/r;M=-h+z*t,I=e,w=0,E=u+z*f}else{let z=(v-n-r)/n,P=z*Math.PI/2;M=h+e*Math.sin(P),I=e*Math.cos(P),w=e*Math.sin(P),E=u+f+z*u}let _=Math.max(0,Math.min(1,E/d)),A=0;v===0?A=-.5/s:v===m&&(A=.5/s);for(let z=0;z<=s;z++){let P=z/s,te=P*Math.PI*2,re=Math.sin(te),se=Math.cos(te);p.x=-I*se,p.y=M,p.z=I*re,a.push(p.x,p.y,p.z),g.set(-I*se,w,I*re),g.normalize(),l.push(g.x,g.y,g.z),c.push(P+A,_)}if(v>0){let z=(v-1)*S;for(let P=0;P<s;P++){let te=z+P,re=z+P+1,se=v*S+P,pe=v*S+P+1;o.push(te,re,se),o.push(re,pe,se)}}}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},vs=class i extends dn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new J,h=new je;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kt=class i extends dn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,S=[],g=n/2,p=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function v(){let M=new J,I=new J,w=0,_=(t-e)/n;for(let A=0;A<=r;A++){let z=[],P=A/r,te=P*(t-e)+e;for(let re=0;re<=s;re++){let se=re/s,pe=se*l+a,be=Math.sin(pe),Te=Math.cos(pe);I.x=te*be,I.y=-P*n+g,I.z=te*Te,u.push(I.x,I.y,I.z),M.set(be,_,Te).normalize(),f.push(M.x,M.y,M.z),d.push(se,1-P),z.push(m++)}S.push(z)}for(let A=0;A<s;A++)for(let z=0;z<r;z++){let P=S[z][A],te=S[z+1][A],re=S[z+1][A+1],se=S[z][A+1];(e>0||z!==0)&&(h.push(P,te,se),w+=3),(t>0||z!==r-1)&&(h.push(te,re,se),w+=3)}c.addGroup(p,w,0),p+=w}function E(M){let I=m,w=new je,_=new J,A=0,z=M===!0?e:t,P=M===!0?1:-1;for(let re=1;re<=s;re++)u.push(0,g*P,0),f.push(0,P,0),d.push(.5,.5),m++;let te=m;for(let re=0;re<=s;re++){let pe=re/s*l+a,be=Math.cos(pe),Te=Math.sin(pe);_.x=z*Te,_.y=g*P,_.z=z*be,u.push(_.x,_.y,_.z),f.push(0,P,0),w.x=be*.5+.5,w.y=Te*.5*P+.5,d.push(w.x,w.y),m++}for(let re=0;re<s;re++){let se=I+re,pe=te+re;M===!0?h.push(pe,pe+1,se):h.push(pe+1,pe,se),A+=3}c.addGroup(p,A,M===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ms=class i extends Kt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qr=class i extends dn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new J,M=new J,I=new J;for(let w=0;w<t.length;w+=3)d(t[w+0],E),d(t[w+1],M),d(t[w+2],I),l(E,M,I,v)}function l(v,E,M,I){let w=I+1,_=[];for(let A=0;A<=w;A++){_[A]=[];let z=v.clone().lerp(M,A/w),P=E.clone().lerp(M,A/w),te=w-A;for(let re=0;re<=te;re++)re===0&&A===w?_[A][re]=z:_[A][re]=z.clone().lerp(P,re/te)}for(let A=0;A<w;A++)for(let z=0;z<2*(w-A)-1;z++){let P=Math.floor(z/2);z%2===0?(f(_[A][P+1]),f(_[A+1][P]),f(_[A][P])):(f(_[A][P+1]),f(_[A+1][P+1]),f(_[A+1][P]))}}function c(v){let E=new J;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(v),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let v=new J;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let M=g(v)/2/Math.PI+.5,I=p(v)/Math.PI+.5;o.push(M,1-I)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let E=o[v+0],M=o[v+2],I=o[v+4],w=Math.max(E,M,I),_=Math.min(E,M,I);w>.9&&_<.1&&(E<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),I<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,E){let M=v*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function m(){let v=new J,E=new J,M=new J,I=new J,w=new je,_=new je,A=new je;for(let z=0,P=0;z<r.length;z+=9,P+=6){v.set(r[z+0],r[z+1],r[z+2]),E.set(r[z+3],r[z+4],r[z+5]),M.set(r[z+6],r[z+7],r[z+8]),w.set(o[P+0],o[P+1]),_.set(o[P+2],o[P+3]),A.set(o[P+4],o[P+5]),I.copy(v).add(E).add(M).divideScalar(3);let te=g(I);S(w,P+0,v,te),S(_,P+2,E,te),S(A,P+4,M,te)}}function S(v,E,M,I){I<0&&v.x===1&&(o[E]=v.x-1),M.x===0&&M.z===0&&(o[E]=I/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Yi=class i extends qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new je:new J);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,s=[],r=[],o=[],a=new J,l=new Xt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new J)}r[0]=new J,o[0]=new J;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(en(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(en(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends oi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new je){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends hr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Oh=new J,Bh=new J,ac=new Yc,lc=new Yc,cc=new Yc,Zi=class extends oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new J){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Bh.subVectors(s[0],s[1]).add(s[0]),c=Bh);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Oh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),S=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);S<1e-4&&(S=1),m<1e-4&&(m=S),g<1e-4&&(g=S),ac.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,S,g),lc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,S,g),cc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,S,g)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),lc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),cc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ac.calc(l),lc.calc(l),cc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function td(i,e){let t=1-i;return t*t*e}function nd(i,e){return 2*(1-i)*i*e}function id(i,e){return i*i*e}function Ir(i,e,t,n){return td(i,e)+nd(i,t)+id(i,n)}function sd(i,e){let t=1-i;return t*t*t*e}function rd(i,e){let t=1-i;return 3*t*t*i*e}function od(i,e){return 3*(1-i)*i*i*e}function ad(i,e){return i*i*i*e}function Pr(i,e,t,n,s){return sd(i,e)+rd(i,t)+od(i,n)+ad(i,s)}var Yr=class extends oi{constructor(e=new je,t=new je,n=new je,s=new je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new je){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,s.x,r.x,o.x,a.x),Pr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends oi{constructor(e=new J,t=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,s.x,r.x,o.x,a.x),Pr(e,s.y,r.y,o.y,a.y),Pr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zr=class extends oi{constructor(e=new je,t=new je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new je){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new je){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends oi{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends oi{constructor(e=new je,t=new je,n=new je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new je){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ir(e,s.x,r.x,o.x),Ir(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends oi{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ir(e,s.x,r.x,o.x),Ir(e,s.y,r.y,o.y),Ir(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new je){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(zh(a,l.x,c.x,h.x,u.x),zh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new je().fromArray(s))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:Zi,CubicBezierCurve:Yr,CubicBezierCurve3:Ma,EllipseCurve:hr,LineCurve:Zr,LineCurve3:Sa,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:$r,SplineCurve:Kr}),Ta=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ba[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qr=class extends Ta{constructor(e){super(),this.type="Path",this.currentPoint=new je,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zr(this.currentPoint.clone(),new je(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Jr(this.currentPoint.clone(),new je(e,t),new je(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Yr(this.currentPoint.clone(),new je(e,t),new je(n,s),new je(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Kr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new hr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ss=class extends Qr{constructor(e){super(e),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Qr().fromJSON(s))}return this}};function ld(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=dd(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return jr(r,o,t,a,l,c,0),o}function Fu(i,e,t,n,s){let r;if(s===Td(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Gh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Gh(o/n|0,i[o],i[o+1],r);return r&&ur(r,r.next)&&(to(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ur(t,t.next)||Tn(t.prev,t,t.next)===0)){if(to(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function jr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&xd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hd(i,n,s,r):cd(i)){e.push(l.i,i.i,c.i),to(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ud(Ss(i),e),jr(i,e,t,n,s,r,2)):o===2&&fd(i,e,t,n,s,r):jr(Ss(i),e,t,n,s,r,1);break}}}function cd(i){let e=i.prev,t=i,n=i.next;if(Tn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Cr(s,a,r,l,o,c,m.x,m.y)&&Tn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hd(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),S=Math.max(a,l,c),g=Math.max(h,u,f),p=gc(d,m,e,t,n),v=gc(S,g,e,t,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=p&&M&&M.z<=v;){if(E.x>=d&&E.x<=S&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Cr(a,h,l,u,c,f,E.x,E.y)&&Tn(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=S&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Cr(a,h,l,u,c,f,M.x,M.y)&&Tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=S&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Cr(a,h,l,u,c,f,E.x,E.y)&&Tn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=S&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Cr(a,h,l,u,c,f,M.x,M.y)&&Tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ud(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ur(n,s)&&Bu(n,t,t.next,s)&&eo(n,s)&&eo(s,n)&&(e.push(n.i,t.i,s.i),to(t),to(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function fd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Md(o,a)){let l=zu(o,a);o=Ss(o,o.next),l=Ss(l,l.next),jr(o,e,t,n,s,r,0),jr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function dd(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Fu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(vd(c))}s.sort(pd);for(let r=0;r<s.length;r++)t=md(s[r],t);return t}function pd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function md(i,e){let t=gd(i,e);if(!t)return e;let n=zu(t,i);return Ss(n,n.next),Ss(t,t.next)}function gd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ur(i,t))return t;do{if(ur(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ou(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);eo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&_d(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function _d(i,e){return Tn(i.prev,i,e.prev)<0&&Tn(e.next,i,i.next)<0}function xd(i,e,t,n){let s=i;do s.z===0&&(s.z=gc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yd(s)}function yd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function gc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function vd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ou(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Cr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ou(i,e,t,n,s,r,o,a)}function Md(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sd(i,e)&&(eo(i,e)&&eo(e,i)&&bd(i,e)&&(Tn(i.prev,i,e.prev)||Tn(i,e.prev,e))||ur(i,e)&&Tn(i.prev,i,i.next)>0&&Tn(e.prev,e,e.next)>0)}function Tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ur(i,e){return i.x===e.x&&i.y===e.y}function Bu(i,e,t,n){let s=jo(Tn(i,e,t)),r=jo(Tn(i,e,n)),o=jo(Tn(t,n,i)),a=jo(Tn(t,n,e));return!!(s!==r&&o!==a||s===0&&Qo(i,t,e)||r===0&&Qo(i,n,e)||o===0&&Qo(t,i,n)||a===0&&Qo(t,e,n))}function Qo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jo(i){return i>0?1:i<0?-1:0}function Sd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function eo(i,e){return Tn(i.prev,i,i.next)<0?Tn(i,e,i.next)>=0&&Tn(i,i.prev,e)>=0:Tn(i,e,i.prev)<0||Tn(i,i.next,e)<0}function bd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zu(i,e){let t=_c(i.i,i.x,i.y),n=_c(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gh(i,e,t,n){let s=_c(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _c(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Td(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xc=class{static triangulate(e,t,n=2){return ld(e,t,n)}},Ci=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kh(e),Vh(n,e);let o=e.length;t.forEach(kh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Vh(n,t[l]);let a=xc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var no=class i extends dn{constructor(e=new ss([new je(.5,.5),new je(-.5,.5),new je(-.5,-.5),new je(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:wd,E,M=!1,I,w,_,A;if(p){E=p.getSpacedPoints(h),M=!0,f=!1;let ee=p.isCatmullRomCurve3?p.closed:!1;I=p.computeFrenetFrames(h,ee),w=new J,_=new J,A=new J}f||(g=0,d=0,m=0,S=0);let z=a.extractPoints(c),P=z.shape,te=z.holes;!Ci.isClockWise(P)&&(P=P.reverse());for(let ee=0,ae=te.length;ee<ae;ee++){let $=te[ee];Ci.isClockWise($)&&(te[ee]=$.reverse())}function se(ee){let $=10000000000000001e-36,_e=ee[0];for(let me=1;me<=ee.length;me++){let Fe=me%ee.length,Ae=ee[Fe],tt=Ae.x-_e.x,ut=Ae.y-_e.y,xt=tt*tt+ut*ut,K=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(_e.x),Math.abs(_e.y)),Pt=$*K*K;if(xt<=Pt){ee.splice(Fe,1),me--;continue}_e=Ae}}se(P),te.forEach(se);let pe=te.length,be=P;for(let ee=0;ee<pe;ee++){let ae=te[ee];P=P.concat(ae)}function Te(ee,ae,$){return ae||Bt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ae,$)}let ye=P.length;function Ee(ee,ae,$){let _e,me,Fe,Ae=ee.x-ae.x,tt=ee.y-ae.y,ut=$.x-ee.x,xt=$.y-ee.y,K=Ae*Ae+tt*tt,Pt=Ae*xt-tt*ut;if(Math.abs(Pt)>Number.EPSILON){let Rt=Math.sqrt(K),qt=Math.sqrt(ut*ut+xt*xt),it=ae.x-tt/Rt,Zt=ae.y+Ae/Rt,At=$.x-xt/qt,Ct=$.y+ut/qt,U=((At-it)*xt-(Ct-Zt)*ut)/(Ae*xt-tt*ut);_e=it+Ae*U-ee.x,me=Zt+tt*U-ee.y;let b=_e*_e+me*me;if(b<=2)return new je(_e,me);Fe=Math.sqrt(b/2)}else{let Rt=!1;Ae>Number.EPSILON?ut>Number.EPSILON&&(Rt=!0):Ae<-Number.EPSILON?ut<-Number.EPSILON&&(Rt=!0):Math.sign(tt)===Math.sign(xt)&&(Rt=!0),Rt?(_e=-tt,me=Ae,Fe=Math.sqrt(K)):(_e=Ae,me=tt,Fe=Math.sqrt(K/2))}return new je(_e/Fe,me/Fe)}let R=[];for(let ee=0,ae=be.length,$=ae-1,_e=ee+1;ee<ae;ee++,$++,_e++)$===ae&&($=0),_e===ae&&(_e=0),R[ee]=Ee(be[ee],be[$],be[_e]);let Y=[],he,ne=R.concat();for(let ee=0,ae=pe;ee<ae;ee++){let $=te[ee];he=[];for(let _e=0,me=$.length,Fe=me-1,Ae=_e+1;_e<me;_e++,Fe++,Ae++)Fe===me&&(Fe=0),Ae===me&&(Ae=0),he[_e]=Ee($[_e],$[Fe],$[Ae]);Y.push(he),ne=ne.concat(he)}let we;if(g===0)we=Ci.triangulateShape(be,te);else{let ee=[],ae=[];for(let $=0;$<g;$++){let _e=$/g,me=d*Math.cos(_e*Math.PI/2),Fe=m*Math.sin(_e*Math.PI/2)+S;for(let Ae=0,tt=be.length;Ae<tt;Ae++){let ut=Te(be[Ae],R[Ae],Fe);j(ut.x,ut.y,-me),_e===0&&ee.push(ut)}for(let Ae=0,tt=pe;Ae<tt;Ae++){let ut=te[Ae];he=Y[Ae];let xt=[];for(let K=0,Pt=ut.length;K<Pt;K++){let Rt=Te(ut[K],he[K],Fe);j(Rt.x,Rt.y,-me),_e===0&&xt.push(Rt)}_e===0&&ae.push(xt)}}we=Ci.triangulateShape(ee,ae)}let O=we.length,C=m+S;for(let ee=0;ee<ye;ee++){let ae=f?Te(P[ee],ne[ee],C):P[ee];M?(_.copy(I.normals[0]).multiplyScalar(ae.x),w.copy(I.binormals[0]).multiplyScalar(ae.y),A.copy(E[0]).add(_).add(w),j(A.x,A.y,A.z)):j(ae.x,ae.y,0)}for(let ee=1;ee<=h;ee++)for(let ae=0;ae<ye;ae++){let $=f?Te(P[ae],ne[ae],C):P[ae];M?(_.copy(I.normals[ee]).multiplyScalar($.x),w.copy(I.binormals[ee]).multiplyScalar($.y),A.copy(E[ee]).add(_).add(w),j(A.x,A.y,A.z)):j($.x,$.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let ae=ee/g,$=d*Math.cos(ae*Math.PI/2),_e=m*Math.sin(ae*Math.PI/2)+S;for(let me=0,Fe=be.length;me<Fe;me++){let Ae=Te(be[me],R[me],_e);j(Ae.x,Ae.y,u+$)}for(let me=0,Fe=te.length;me<Fe;me++){let Ae=te[me];he=Y[me];for(let tt=0,ut=Ae.length;tt<ut;tt++){let xt=Te(Ae[tt],he[tt],_e);M?j(xt.x,xt.y+E[h-1].y,E[h-1].x+$):j(xt.x,xt.y,u+$)}}}T(),N();function T(){let ee=s.length/3;if(f){let ae=0,$=ye*ae;for(let _e=0;_e<O;_e++){let me=we[_e];le(me[2]+$,me[1]+$,me[0]+$)}ae=h+g*2,$=ye*ae;for(let _e=0;_e<O;_e++){let me=we[_e];le(me[0]+$,me[1]+$,me[2]+$)}}else{for(let ae=0;ae<O;ae++){let $=we[ae];le($[2],$[1],$[0])}for(let ae=0;ae<O;ae++){let $=we[ae];le($[0]+ye*h,$[1]+ye*h,$[2]+ye*h)}}n.addGroup(ee,s.length/3-ee,0)}function N(){let ee=s.length/3,ae=0;F(be,ae),ae+=be.length;for(let $=0,_e=te.length;$<_e;$++){let me=te[$];F(me,ae),ae+=me.length}n.addGroup(ee,s.length/3-ee,1)}function F(ee,ae){let $=ee.length;for(;--$>=0;){let _e=$,me=$-1;me<0&&(me=ee.length-1);for(let Fe=0,Ae=h+g*2;Fe<Ae;Fe++){let tt=ye*Fe,ut=ye*(Fe+1),xt=ae+_e+tt,K=ae+me+tt,Pt=ae+me+ut,Rt=ae+_e+ut;ve(xt,K,Pt,Rt)}}}function j(ee,ae,$){l.push(ee),l.push(ae),l.push($)}function le(ee,ae,$){oe(ee),oe(ae),oe($);let _e=s.length/3,me=v.generateTopUV(n,s,_e-3,_e-2,_e-1);Se(me[0]),Se(me[1]),Se(me[2])}function ve(ee,ae,$,_e){oe(ee),oe(ae),oe(_e),oe(ae),oe($),oe(_e);let me=s.length/3,Fe=v.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);Se(Fe[0]),Se(Fe[1]),Se(Fe[3]),Se(Fe[1]),Se(Fe[2]),Se(Fe[3])}function oe(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function Se(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ad(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ba[s.type]().fromJSON(s)),new i(n,e.options)}},wd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new je(r,o),new je(a,l),new je(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],S=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new je(o,1-l),new je(c,1-u),new je(f,1-m),new je(S,1-p)]:[new je(a,1-l),new je(h,1-u),new je(d,1-m),new je(g,1-p)]}};function Ad(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fr=class i extends qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},io=class i extends dn{constructor(e=[new je(0,-.5),new je(.5,0),new je(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=en(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new J,f=new je,d=new J,m=new J,S=new J,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,S.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=S.x,d.y+=S.y,d.z+=S.z,d.normalize(),l.push(d.x,d.y,d.z),S.copy(m)}for(let v=0;v<=t;v++){let E=n+v*h*s,M=Math.sin(E),I=Math.cos(E);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*I,o.push(u.x,u.y,u.z),f.x=v/t,f.y=w/(e.length-1),a.push(f.x,f.y);let _=l[3*w+0]*M,A=l[3*w+1],z=l[3*w+0]*I;c.push(_,A,z)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let M=E+v*e.length,I=M,w=M+e.length,_=M+e.length+1,A=M+1;r.push(I,w,A),r.push(_,A,w)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ln=class i extends dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],S=[],g=[];for(let p=0;p<h;p++){let v=p*f-o;for(let E=0;E<c;E++){let M=E*u-r;m.push(M,-v,0),S.push(0,0,1),g.push(E/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let E=v+c*p,M=v+c*(p+1),I=v+1+c*(p+1),w=v+1+c*p;d.push(E,M,w),d.push(M,I,w)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(S,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},so=class i extends dn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new J,m=new je;for(let S=0;S<=s;S++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let S=0;S<s;S++){let g=S*(n+1);for(let p=0;p<n;p++){let v=p+g,E=v,M=v+n+1,I=v+n+2,w=v+1;a.push(E,M,w),a.push(M,I,w)}}this.setIndex(a),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ro=class i extends dn{constructor(e=new ss([new je(0,.5),new je(-.5,-.5),new je(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;Ci.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];Ci.isClockWise(v)===!0&&(m[g]=v.reverse())}let S=Ci.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];d=d.concat(v)}for(let g=0,p=d.length;g<p;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=S.length;g<p;g++){let v=S[g],E=v[0]+u,M=v[1]+u,I=v[2]+u;n.push(E,M,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ed(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Ed(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Mn=class i extends dn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new J,f=new J,d=[],m=[],S=[],g=[];for(let p=0;p<=n;p++){let v=[],E=p/n,M=o+E*a,I=e*Math.cos(M),w=Math.sqrt(e*e-I*I),_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let z=A/t,P=s+z*r;u.x=-w*Math.cos(P),u.y=I,u.z=w*Math.sin(P),m.push(u.x,u.y,u.z),f.copy(u).normalize(),S.push(f.x,f.y,f.z),g.push(z+_,1-E),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let E=h[p][v+1],M=h[p][v],I=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&d.push(E,M,w),(p!==n-1||l<Math.PI)&&d.push(M,I,w)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(S,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bs=class i extends dn{constructor(e=new $r(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new J,l=new J,c=new je,h=new J,u=[],f=[],d=[],m=[];S(),this.setIndex(m),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function S(){for(let E=0;E<t;E++)g(E);g(r===!1?t:0),v(),p()}function g(E){h=e.getPointAt(E/t,h);let M=o.normals[E],I=o.binormals[E];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,A=Math.sin(_),z=-Math.cos(_);l.x=z*M.x+A*I.x,l.y=z*M.y+A*I.y,l.z=z*M.z+A*I.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=t;E++)for(let M=1;M<=s;M++){let I=(s+1)*(E-1)+(M-1),w=(s+1)*E+(M-1),_=(s+1)*E+M,A=(s+1)*(E-1)+M;m.push(I,w,A),m.push(w,_,A)}}function v(){for(let E=0;E<=t;E++)for(let M=0;M<=s;M++)c.x=E/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hh(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:sn.workingColorSpace}var Gu={clone:Cs,merge:Xn},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _n().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wa=class extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Aa=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ea=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dc:r=e,a=2*t-n;break;case pc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dc:o=e,l=2*n-t;break;case pc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),S=m*m,g=S*m,p=-f*g+2*f*S-f*m,v=(1+f)*g+(-1.5-2*f)*S+(-.5+f)*m+1,E=(-1-d)*g+(1.5+d)*S+.5*m,M=d*g-d*S;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+v*o[c+I]+E*o[l+I]+M*o[u+I];return r}},Ca=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ia=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pa=class extends rs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),S=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*S+o[l+g]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let S=o[c+m],g=o[l+m],p=d*f+m*2,v=u[p],E=u[p+1],M=e*f+m*2,I=h[M],w=h[M+1],_=Ld(n,t,v,I,s);r[m]=ku(_,S,E,w,g)}return r}};function ku(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Pd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ld(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=ku(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Pd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zs(t,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zs(e.times,Array),values:Zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ea(e.settings)&&(n.settings={inTangents:Zs(e.settings.inTangents,Array),outTangents:Zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case sa:t=this.InterpolantFactoryMethodSmooth;break;case uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return sa;case this.InterpolantFactoryMethodBezier:return uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ea(this.settings)&&(Wh(this.settings.inTangents,e),Wh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ea(this.settings)&&(Xh(this.settings.inTangents,e),Xh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Bt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Df(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let S=t[u+m];if(S!==t[f+m]||S!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=pa;var os=class extends ai{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Lr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="color";var Da=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="number";var Na=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},oo=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends ai{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Lr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="vector";var Fa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vu=new Fa,Oa=class{constructor(e){this.manager=e!==void 0?e:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=class extends Un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},dr=class extends ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hc=new Xt,qh=new J,Yh=new J,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new _n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(qh),Yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===js||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ta=new J,na=new kn,Ai=new J,lo=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ta,na,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,Ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new J,Zh=new je,Jh=new je,Zn=class extends lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Zh,Jh),t.subVectors(Jh,Zh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ol*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var co=class extends lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yc=class extends Ba{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new yc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Js=-90,$s=1,pr=class extends Un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(Js,$s,e,t);s.layers=this.layers,this.add(s);let r=new Zn(Js,$s,e,t);r.layers=this.layers,this.add(r);let o=new Zn(Js,$s,e,t);o.layers=this.layers,this.add(o);let a=new Zn(Js,$s,e,t);a.layers=this.layers,this.add(a);let l=new Zn(Js,$s,e,t);l.layers=this.layers,this.add(l);let c=new Zn(Js,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},za=class extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jc="\\[\\]\\.:\\/",Dd=new RegExp("["+Jc+"]","g"),$c="[^"+Jc+"]",Nd="[^"+Jc.replace("\\.","")+"]",Ud=/((?:WC+[\/:])*)/.source.replace("WC",$c),Fd=/(WCOD+)?/.source.replace("WCOD",Nd),Od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),Bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),zd=new RegExp("^"+Ud+Fd+Od+Bd+"$"),Gd=["material","materials","bones","map"],ia=["__proto__","constructor","prototype"],vc=class{constructor(e,t,n){let s=n||yn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dd,"")}static parseTrackName(e){let t=zd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ia.includes(n)||ia.includes(t.objectIndex)||ia.includes(s)||ia.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yn.Composite=vc;yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yn.prototype.GetterByBindingType=[yn.prototype._getValue_direct,yn.prototype._getValue_array,yn.prototype._getValue_arrayElement,yn.prototype._getValue_toArray];yn.prototype.SetterByBindingTypeAndVersioning=[[yn.prototype._setValue_direct,yn.prototype._setValue_direct_setNeedsUpdate,yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_array,yn.prototype._setValue_array_setNeedsUpdate,yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_arrayElement,yn.prototype._setValue_arrayElement_setNeedsUpdate,yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_fromArray,yn.prototype._setValue_fromArray_setNeedsUpdate,yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X_=new Float32Array(1);var Mc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Kc(i,e,t,n){let s=kd(n);switch(t){case Gc:return i*e;case Wa:return i*e/s.components*s.byteLength;case Xa:return i*e/s.components*s.byteLength;case us:return i*e*2/s.components*s.byteLength;case qa:return i*e*2/s.components*s.byteLength;case kc:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case Ya:return i*e*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _o:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:case Ka:return Math.max(i,16)*Math.max(e,8)/4;case Za:case $a:return Math.max(i,8)*Math.max(e,8)/2;case Qa:case ja:case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case el:case yo:case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xl:case yl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ml:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vo:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kd(i){switch(i){case ti:case Fc:return{byteLength:1,components:1};case gr:case Oc:case yi:return{byteLength:2,components:1};case Va:case Ha:return{byteLength:2,components:4};case xi:case ka:case Qn:return{byteLength:4,components:1};case Bc:case zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function uf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yd(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let S=f[d],g=f[m];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,S=f.length;m<S;m++){let g=f[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ep=`#ifdef USE_AOMAP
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
#endif`,tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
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
#endif`,ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ap=`#ifdef USE_IRIDESCENCE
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
#endif`,lp=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,xp=`vec3 transformedNormal = objectNormal;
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
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Np=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zp=`#ifdef USE_ANISOTROPY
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
#endif`,Gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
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
#endif`,Xp=`uniform sampler2D dfgLUT;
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
}`,qp=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,im=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,am=`#if defined( USE_MORPHCOLORS )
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
#endif`,lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gm=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lm=`float getShadowMask() {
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
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform float backgroundBlurriness;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,e0=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,n0=`#define DISTANCE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,p0=`#define NORMAL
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
}`,m0=`#define PHONG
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
}`,g0=`#define PHONG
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
}`,_0=`#define STANDARD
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
}`,x0=`#define STANDARD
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
}`,y0=`#define TOON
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
}`,v0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,S0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,T0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Zd,alphahash_pars_fragment:Jd,alphamap_fragment:$d,alphamap_pars_fragment:Kd,alphatest_fragment:Qd,alphatest_pars_fragment:jd,aomap_fragment:ep,aomap_pars_fragment:tp,batching_pars_vertex:np,batching_vertex:ip,begin_vertex:sp,beginnormal_vertex:rp,bsdfs:op,iridescence_fragment:ap,bumpmap_pars_fragment:lp,clipping_planes_fragment:cp,clipping_planes_pars_fragment:hp,clipping_planes_pars_vertex:up,clipping_planes_vertex:fp,color_fragment:dp,color_pars_fragment:pp,color_pars_vertex:mp,color_vertex:gp,common:_p,defaultnormal_vertex:xp,displacementmap_pars_vertex:yp,displacementmap_vertex:vp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Sp,colorspace_fragment:bp,colorspace_pars_fragment:Tp,envmap_fragment:wp,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Ep,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:zp,envmap_vertex:Cp,fog_vertex:Ip,fog_pars_vertex:Pp,fog_fragment:Lp,fog_pars_fragment:Dp,gradientmap_pars_fragment:Np,lightmap_pars_fragment:Up,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Op,lights_pars_begin:Bp,lights_toon_fragment:Gp,lights_toon_pars_fragment:kp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:qp,lights_fragment_maps:Yp,lights_fragment_end:Zp,lightprobes_pars_fragment:Jp,logdepthbuf_fragment:$p,logdepthbuf_pars_fragment:Kp,logdepthbuf_pars_vertex:Qp,logdepthbuf_vertex:jp,map_fragment:em,map_pars_fragment:tm,map_particle_fragment:nm,map_particle_pars_fragment:im,metalnessmap_fragment:sm,metalnessmap_pars_fragment:rm,morphinstance_vertex:om,morphcolor_vertex:am,morphnormal_vertex:lm,morphtarget_pars_vertex:cm,morphtarget_vertex:hm,normal_fragment_begin:um,normal_fragment_maps:fm,normal_pars_fragment:dm,normal_pars_vertex:pm,normal_vertex:mm,normalmap_pars_fragment:gm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:xm,clearcoat_pars_fragment:ym,iridescence_pars_fragment:vm,opaque_fragment:Mm,packing:Sm,premultiplied_alpha_fragment:bm,project_vertex:Tm,dithering_fragment:wm,dithering_pars_fragment:Am,roughnessmap_fragment:Em,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:Im,shadowmap_vertex:Pm,shadowmask_pars_fragment:Lm,skinbase_vertex:Dm,skinning_pars_vertex:Nm,skinning_vertex:Um,skinnormal_vertex:Fm,specularmap_fragment:Om,specularmap_pars_fragment:Bm,tonemapping_fragment:zm,tonemapping_pars_fragment:Gm,transmission_fragment:km,transmission_pars_fragment:Vm,uv_pars_fragment:Hm,uv_pars_vertex:Wm,uv_vertex:Xm,worldpos_vertex:qm,background_vert:Ym,background_frag:Zm,backgroundCube_vert:Jm,backgroundCube_frag:$m,cube_vert:Km,cube_frag:Qm,depth_vert:jm,depth_frag:e0,distance_vert:t0,distance_frag:n0,equirect_vert:i0,equirect_frag:s0,linedashed_vert:r0,linedashed_frag:o0,meshbasic_vert:a0,meshbasic_frag:l0,meshlambert_vert:c0,meshlambert_frag:h0,meshmatcap_vert:u0,meshmatcap_frag:f0,meshnormal_vert:d0,meshnormal_frag:p0,meshphong_vert:m0,meshphong_frag:g0,meshphysical_vert:_0,meshphysical_frag:x0,meshtoon_vert:y0,meshtoon_frag:v0,points_vert:M0,points_frag:S0,shadow_vert:b0,shadow_frag:T0,sprite_vert:w0,sprite_frag:A0},bo=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:ws});r.uniforms.tEquirect.value=t;let o=new It(s,r),a=t.minFilter;return t.minFilter===Es&&(t.minFilter=Jn),new pr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Cl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pr(1,10,null),this._boxMesh=new It(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ji||e.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Il(i,e,t){return new bo(i,{minFilter:Es,generateMipmaps:e,type:yi,colorSpace:Dr,depthBuffer:t})}function xr(i,e,t){return new ui({name:i,uniforms:e,vertexShader:Qt.cube_vert,fragmentShader:t,side:En,blending:ws,depthTest:!1,depthWrite:!1})}function Hu(i){return xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wu(i){return xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E0=256,Xu=256,R0=512,eh=class{constructor(e){this._cubeMapGenerator=new Cl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(wl(6/r),16),E0),a=Math.min(2*o,Xu),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Il(o,!1,!1),n.texture.minFilter=Jn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=C0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ji||e.mapping===hs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wl(s),Xu),R0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Il(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function C0(){return xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Fi={basic:{uniforms:Xn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Xn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Xn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Xn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Xn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Xn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Xn([_t.points,_t.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Xn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Xn([_t.common,_t.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Xn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Xn([_t.sprite,_t.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Xn([_t.common,_t.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Xn([_t.lights,_t.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Fi.physical={uniforms:Xn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var El={r:0,b:0,g:0},I0=new Xt,ff=new Vt;ff.set(-1,0,0,0,1,0,0,0,1);function P0(i,e,t,n,s,r){let o=new Ot(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function S(I){let w=I.isScene===!0?I.background:null;if(w&&w.isTexture){let _=w.mapping;(_===Ji||_===hs||_===fo||_===po)&&I.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(I):w=e.get(w)}return w}function g(I){let w=I.background,_=d.get(I);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(I,_));let A=I.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==A){let z=w.image;if(!(z&&(w.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;m===null&&(m=new eh(i)),_.renderTarget=m.fromTexture(w,A,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function p(I){let w=!1,_=S(I);_===null?E(o,a):_&&_.isColor&&(E(_,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(I,w){let _=S(w);_&&_.isCubeTexture?(c===void 0&&(c=new It(new an(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Cs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,z,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I0.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ff),c.material.toneMapped=sn.getTransfer(_.colorSpace)!==fn,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new It(new Ln(2,2),new ui({name:"BackgroundMaterial",uniforms:Cs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=sn.getTransfer(_.colorSpace)!==fn,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function E(I,w){I.getRGB(El,Zc(i)),t.buffers.color.setClear(El.r,El.g,El.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(I,w=1){o.set(I),a=w,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,E(o,a)},render:p,addToRenderList:v,dispose:M}}function L0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(te,re,se,pe,be){let Te=!1,ye=u(te,pe,se,re);r!==ye&&(r=ye,c(r.object)),Te=d(te,pe,se,be),Te&&m(te,pe,se,be),be!==null&&e.update(be,i.ELEMENT_ARRAY_BUFFER),(Te||o)&&(o=!1,M(te,re,se,pe),be!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(be).buffer))}function l(){return i.createVertexArray()}function c(te){return i.bindVertexArray(te)}function h(te){return i.deleteVertexArray(te)}function u(te,re,se,pe){let be=pe.wireframe===!0,Te=n[re.id];Te===void 0&&(Te={},n[re.id]=Te);let ye=te.isInstancedMesh===!0?te.id:0,Ee=Te[ye];Ee===void 0&&(Ee={},Te[ye]=Ee);let R=Ee[se.id];R===void 0&&(R={},Ee[se.id]=R);let Y=R[be];return Y===void 0&&(Y=f(l()),R[be]=Y),Y}function f(te){let re=[],se=[],pe=[];for(let be=0;be<t;be++)re[be]=0,se[be]=0,pe[be]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:re,enabledAttributes:se,attributeDivisors:pe,object:te,attributes:{},index:null}}function d(te,re,se,pe){let be=r.attributes,Te=re.attributes,ye=0,Ee=se.getAttributes();for(let R in Ee)if(Ee[R].location>=0){let he=be[R],ne=Te[R];if(ne===void 0&&(R==="instanceMatrix"&&te.instanceMatrix&&(ne=te.instanceMatrix),R==="instanceColor"&&te.instanceColor&&(ne=te.instanceColor)),he===void 0||he.attribute!==ne||ne&&he.data!==ne.data)return!0;ye++}return r.attributesNum!==ye||r.index!==pe}function m(te,re,se,pe){let be={},Te=re.attributes,ye=0,Ee=se.getAttributes();for(let R in Ee)if(Ee[R].location>=0){let he=Te[R];he===void 0&&(R==="instanceMatrix"&&te.instanceMatrix&&(he=te.instanceMatrix),R==="instanceColor"&&te.instanceColor&&(he=te.instanceColor));let ne={};ne.attribute=he,he&&he.data&&(ne.data=he.data),be[R]=ne,ye++}r.attributes=be,r.attributesNum=ye,r.index=pe}function S(){let te=r.newAttributes;for(let re=0,se=te.length;re<se;re++)te[re]=0}function g(te){p(te,0)}function p(te,re){let se=r.newAttributes,pe=r.enabledAttributes,be=r.attributeDivisors;se[te]=1,pe[te]===0&&(i.enableVertexAttribArray(te),pe[te]=1),be[te]!==re&&(i.vertexAttribDivisor(te,re),be[te]=re)}function v(){let te=r.newAttributes,re=r.enabledAttributes;for(let se=0,pe=re.length;se<pe;se++)re[se]!==te[se]&&(i.disableVertexAttribArray(se),re[se]=0)}function E(te,re,se,pe,be,Te,ye){ye===!0?i.vertexAttribIPointer(te,re,se,be,Te):i.vertexAttribPointer(te,re,se,pe,be,Te)}function M(te,re,se,pe){S();let be=pe.attributes,Te=se.getAttributes(),ye=re.defaultAttributeValues;for(let Ee in Te){let R=Te[Ee];if(R.location>=0){let Y=be[Ee];if(Y===void 0&&(Ee==="instanceMatrix"&&te.instanceMatrix&&(Y=te.instanceMatrix),Ee==="instanceColor"&&te.instanceColor&&(Y=te.instanceColor)),Y!==void 0){let he=Y.normalized,ne=Y.itemSize,we=e.get(Y);if(we===void 0)continue;let O=we.buffer,C=we.type,T=we.bytesPerElement,N=C===i.INT||C===i.UNSIGNED_INT||Y.gpuType===ka;if(Y.isInterleavedBufferAttribute){let F=Y.data,j=F.isInterleavedBuffer===!0?F.stride:F.itemSize,le=Y.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let ve=0;ve<R.locationSize;ve++)p(R.location+ve,F.meshPerAttribute);te.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ve=0;ve<R.locationSize;ve++)g(R.location+ve);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ve=0;ve<R.locationSize;ve++)E(R.location+ve,ne/R.locationSize,C,he,j*T,(le+ne/R.locationSize*ve)*T,N)}else{if(Y.isInstancedBufferAttribute){for(let F=0;F<R.locationSize;F++)p(R.location+F,Y.meshPerAttribute);te.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let F=0;F<R.locationSize;F++)g(R.location+F);i.bindBuffer(i.ARRAY_BUFFER,O);for(let F=0;F<R.locationSize;F++)E(R.location+F,ne/R.locationSize,C,he,ne*T,ne/R.locationSize*F*T,N)}}else if(ye!==void 0){let he=ye[Ee];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(R.location,he);break;case 3:i.vertexAttrib3fv(R.location,he);break;case 4:i.vertexAttrib4fv(R.location,he);break;default:i.vertexAttrib1fv(R.location,he)}}}}v()}function I(){z();for(let te in n){let re=n[te];for(let se in re){let pe=re[se];for(let be in pe){let Te=pe[be];for(let ye in Te)h(Te[ye].object),delete Te[ye];delete pe[be]}}delete n[te]}}function w(te){if(n[te.id]===void 0)return;let re=n[te.id];for(let se in re){let pe=re[se];for(let be in pe){let Te=pe[be];for(let ye in Te)h(Te[ye].object),delete Te[ye];delete pe[be]}}delete n[te.id]}function _(te){for(let re in n){let se=n[re];for(let pe in se){let be=se[pe];if(be[te.id]===void 0)continue;let Te=be[te.id];for(let ye in Te)h(Te[ye].object),delete Te[ye];delete be[te.id]}}}function A(te){for(let re in n){let se=n[re],pe=te.isInstancedMesh===!0?te.id:0,be=se[pe];if(be!==void 0){for(let Te in be){let ye=be[Te];for(let Ee in ye)h(ye[Ee].object),delete ye[Ee];delete be[Te]}delete se[pe],Object.keys(se).length===0&&delete n[re]}}}function z(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:P,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:g,disableUnusedAttributes:v}}function D0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function N0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==vi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let A=_===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ti&&_!==Qn&&!A&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:I,samples:w}}function U0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new si,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,S=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,E=v*4,M=p.clippingState||null;l.value=M,M=h(m,f,E,d);for(let I=0;I!==E;++I)M[I]=t[I];p.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let S=u!==null?u.length:0,g=null;if(S!==0){if(g=l.value,m!==!0||g===null){let p=d+S*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,M=d;E!==S;++E,M+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}var qu=256,F0=3,O0=20,df=256,pf=16,B0=3,z0=new J,G0=new Ot,Pl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=z0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(G0));let g=new pr(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qu,wl(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===hs?this._setSize(e.image.length===0?qu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Il(e,!1,!1),n=Math.log2(e)-F0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Il(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=k0(),this._integrationMaterial=V0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-B0)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(df*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=H0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function k0(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${df}u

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
	`)}function V0(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pf}},`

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
	`)}function H0(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O0}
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
	`)}function W0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===fo||d===po)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let S=new bo(m.height);return S.fromEquirectangularTexture(i,f),e.set(f,S),f.addEventListener("dispose",c),a(S.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===fo||d===po,S=d===Ji||d===hs;if(m||S){let g=t.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Pl(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return m&&v&&v.height>0||S&&v&&l(v)?(n===null&&(n=new Pl(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===fo?f.mapping=Ji:d===po&&(f.mapping=hs),f}function l(f){let d=0,m=6;for(let S=0;S<m;S++)f[S]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function X0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ri("WebGLRenderer: "+n+" extension not supported."),s}}}function q0(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let S=r.get(m);S&&(e.remove(S),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function h(m){let S=m.attributes;for(let g in S)e.update(S[g],i.ARRAY_BUFFER)}function u(m){let S=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=S!==null?S.count:g.count-1,E=g.count>=65535?or:rr,M=new E(Math.ceil(v/3)*6,1),I=M.array;if(S!==null){let _=S.array;p=S.version;for(let A=0,z=0;A<v;A+=3){let P=_[A+0],te=_[A+1],re=_[A+2];I[z++]=P,I[z++]=te,I[z++]=te,I[z++]=re,I[z++]=re,I[z++]=P}}else{p=g.version;for(let _=0,A=0;_<v;_+=3){let z=_+0,P=_+1,te=_+2;I[A++]=z,I[A++]=P,I[A++]=P,I[A++]=te,I[A++]=te,I[A++]=z}}M.version=p;let w=r.get(m);w&&e.remove(w),r.set(m,M)}function f(m){let S=r.get(m);if(S){let g=m.index;g!==null&&S.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let S=s[m].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Y0(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let S=0;for(let g=0;g<d;g++)S+=f[g];t.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Z0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J0(i,e,t){let n=new WeakMap,s=new _n;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let z=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),S===!0&&(E=3);let M=a.attributes.position.count*E,I=1;M>e.maxTextureSize&&(I=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*I*4*u),_=new Or(w,M,I,u);_.type=Qn,_.needsUpdate=!0;let A=E*4;for(let P=0;P<u;P++){let te=g[P],re=p[P],se=v[P],pe=M*I*4*P;for(let be=0;be<te.count;be++){let Te=be*A;d===!0&&(s.fromBufferAttribute(te,be),w[pe+Te+0]=s.x,w[pe+Te+1]=s.y,w[pe+Te+2]=s.z,w[pe+Te+3]=0),m===!0&&(s.fromBufferAttribute(re,be),w[pe+Te+4]=s.x,w[pe+Te+5]=s.y,w[pe+Te+6]=s.z,w[pe+Te+7]=0),S===!0&&(s.fromBufferAttribute(se,be),w[pe+Te+8]=s.x,w[pe+Te+9]=s.y,w[pe+Te+10]=s.z,w[pe+Te+11]=se.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new je(M,I)},n.set(a,f),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $0(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var K0={[Rc]:"LINEAR_TONE_MAPPING",[Cc]:"REINHARD_TONE_MAPPING",[Ic]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Dc]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function Q0(i,e,t,n,s,r){let o=new ri(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new dn;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let u=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new It(h,u),d=new co(-1,1,1,-1,0,1),m=null,S=null,g=!1,p,v=null,E=[],M=!1,I=performance.now();this.setSize=function(w,_){o.setSize(w,_),a!==null&&a.setSize(w,_),l!==null&&l.setSize(w,_);for(let A=0;A<E.length;A++){let z=E[A];z.setSize&&z.setSize(w,_)}},this.setEffects=function(w){E=w,M=E.length>0&&E[0].isRenderPass===!0;let _=o.width,A=o.height;E.length>0&&a===null&&(a=new ri(_,A,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new ri(_,A,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&E.some(P=>P.needsDepthTexture===!0);z!==(o.depthTexture!==null)&&(z===!0&&c===null&&(c=new qi(_,A),r===!0&&(c.format=Ni,c.type=Rs)),o.dispose(),o.depthTexture=z?c:null,o.resolveDepthBuffer=z,o.storeMultisampledDepthBuffer=z);for(let P=0;P<E.length;P++){let te=E[P];te.setSize&&te.setSize(_,A),z&&te.needsDepthTexture===!0&&te.setDepthTexture&&te.setDepthTexture(c)}},this.begin=function(w,_){if(g||w.toneMapping===Di&&E.length===0)return!1;if(v=_,_!==null){let A=_.width,z=_.height;(o.width!==A||o.height!==z)&&this.setSize(A,z)}return M===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=Di,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=p,g=!0;let _=performance.now(),A=(_-I)/1e3;I=_;let z=o,P=a;for(let te=0;te<E.length;te++){let re=E[te];re.enabled!==!1&&(re.render(w,P,z,A),re.needsSwap!==!1&&(z=P,P=P===a?l:a))}if(m!==w.outputColorSpace||S!==w.toneMapping){m=w.outputColorSpace,S=w.toneMapping,u.defines={},sn.getTransfer(m)===fn&&(u.defines.SRGB_TRANSFER="");let te=K0[S];te&&(u.defines[te]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=z.texture,w.setRenderTarget(v),w.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var mf=new $n,gf=new qi(1,1),_f=new Wr(1),xf=new Or,yf=new xa,vf=new Hr,Yu=[],Zu=[],Ju=new Float32Array(16),$u=new Float32Array(9),Ku=new Float32Array(4);function yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yu[s];if(r===void 0&&(r=new Float32Array(s),Yu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function On(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dl(i,e){let t=Zu[e];t===void 0&&(t=new Int32Array(e),Zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;i.uniform2fv(this.addr,e),On(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;i.uniform3fv(this.addr,e),On(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;i.uniform4fv(this.addr,e),On(t,e)}}function ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;Ku.set(n),i.uniformMatrix2fv(this.addr,!1,Ku),On(t,n)}}function sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),On(t,n)}}function rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;Ju.set(n),i.uniformMatrix4fv(this.addr,!1,Ju),On(t,n)}}function og(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;i.uniform2iv(this.addr,e),On(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;i.uniform3iv(this.addr,e),On(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;i.uniform4iv(this.addr,e),On(t,e)}}function hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;i.uniform2uiv(this.addr,e),On(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;i.uniform3uiv(this.addr,e),On(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;i.uniform4uiv(this.addr,e),On(t,e)}}function Nl(i){return i.version===0&&(i.compareFunction=Wc,i.needsUpdate=!0),i}function pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nl(gf):r=mf,t.setTexture2D(e||r,s)}function mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yf,s)}function gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nl(_f):r=vf,t.setTextureCube(e||r,s)}function _g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xf,s)}function xg(i){switch(i){case 5126:return j0;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return ug;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return _g}}function yg(i,e){i.uniform1fv(this.addr,e)}function vg(i,e){let t=yr(e,this.size,2);i.uniform2fv(this.addr,t)}function Mg(i,e){let t=yr(e,this.size,3);i.uniform3fv(this.addr,t)}function Sg(i,e){let t=yr(e,this.size,4);i.uniform4fv(this.addr,t)}function bg(i,e){let t=yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tg(i,e){let t=yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wg(i,e){let t=yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ag(i,e){i.uniform1iv(this.addr,e)}function Eg(i,e){i.uniform2iv(this.addr,e)}function Rg(i,e){i.uniform3iv(this.addr,e)}function Cg(i,e){i.uniform4iv(this.addr,e)}function Ig(i,e){i.uniform1uiv(this.addr,e)}function Pg(i,e){i.uniform2uiv(this.addr,e)}function Lg(i,e){i.uniform3uiv(this.addr,e)}function Dg(i,e){i.uniform4uiv(this.addr,e)}function Ng(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nl(gf):o=mf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Ug(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yf,r[o])}function Fg(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nl(_f):o=vf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Og(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xf,r[o])}function Bg(i){switch(i){case 5126:return yg;case 35664:return vg;case 35665:return Mg;case 35666:return Sg;case 35674:return bg;case 35675:return Tg;case 35676:return wg;case 5124:case 35670:return Ag;case 35667:case 35671:return Eg;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Ig;case 36294:return Pg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xg(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bg(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function Qu(i,e){i.seq.push(e),i.map[e.id]=e}function zg(i,e,t){let n=i.name,s=n.length;for(Qc.lastIndex=0;;){let r=Qc.exec(n),o=Qc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qu(t,c===void 0?new th(a,i,e):new nh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ih(a),Qu(t,u)),t=u}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);zg(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gg=37297,kg=0;function Vg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ef=new Vt;function Hg(i){sn._getMatrix(ef,sn.workingColorSpace,i);let e=`mat3( ${ef.elements.map(t=>t.toFixed(4))} )`;switch(sn.getTransfer(i)){case Nr:return[e,"LinearTransferOETF"];case fn:return[e,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Vg(i.getShaderSource(e),a)}else return r}function Wg(i,e){let t=Hg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xg={[Rc]:"Linear",[Cc]:"Reinhard",[Ic]:"Cineon",[uo]:"ACESFilmic",[Lc]:"AgX",[Dc]:"Neutral",[Pc]:"Custom"};function qg(i,e){let t=Xg[e];return t===void 0?(kt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rl=new J;function Yg(){sn.getLuminanceCoefficients(Rl);let i=Rl.x.toFixed(4),e=Rl.y.toFixed(4),t=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function Jg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $g(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function So(i){return i!==""}function nf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(Kg,Qg)}function Qg(i,e){let t=Qt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sh(t)}var jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(i){return i.replace(jg,e_)}function e_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function of(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var t_={[ho]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function n_(i){return t_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i_={[hs]:"ENVMAP_MODE_REFRACTION"};function s_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r_={[Ec]:"ENVMAP_BLENDING_MULTIPLY",[_u]:"ENVMAP_BLENDING_MIX",[xu]:"ENVMAP_BLENDING_ADD"};function o_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r_[i.combine]||"ENVMAP_BLENDING_NONE"}function a_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=n_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=s_(t),u=o_(t),f=Zg(t),d=Jg(r),m=s.createProgram(),S,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(So).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(So).join(`
`),g.length>0&&(g+=`
`)):(S=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),g=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?Qt.tonemapping_pars_fragment:"",t.toneMapping!==Di?qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Wg("linearToOutputTexel",t.outputColorSpace),Yg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),o=sh(o),o=nf(o,t),o=sf(o,t),a=sh(a),a=nf(a,t),a=sf(a,t),o=rf(o),a=rf(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+S+o,E=p+g+a,M=ju(s,s.VERTEX_SHADER,v),I=ju(s,s.FRAGMENT_SHADER,E);s.attachShader(m,M),s.attachShader(m,I),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(P){if(i.debug.checkShaderErrors){let te=s.getProgramInfoLog(m)||"",re=s.getShaderInfoLog(M)||"",se=s.getShaderInfoLog(I)||"",pe=te.trim(),be=re.trim(),Te=se.trim(),ye=!0,Ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(ye=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,I);else{let R=tf(s,M,"vertex"),Y=tf(s,I,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+pe+`
`+R+`
`+Y)}else pe!==""?kt("WebGLProgram: Program Info Log:",pe):(be===""||Te==="")&&(Ee=!1);Ee&&(P.diagnostics={runnable:ye,programLog:pe,vertexShader:{log:be,prefix:S},fragmentShader:{log:Te,prefix:g}})}s.deleteShader(M),s.deleteShader(I),_=new _r(s,m),A=$g(s,m)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,Gg)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=I,this}var l_=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oh(e),t.set(e,n)),n}},oh=class{constructor(e){this.id=l_++,this.code=e,this.usedTimes=0}};function c_(i){return i===us||i===yo||i===vo}function h_(i,e,t,n,s,r){let o=new Br,a=new rh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,A,z,P,te,re){let se=P.fog,pe=te.geometry,be=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,Te=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ye=e.get(_.envMap||be,Te),Ee=f[_.type],R=n.precision;_.precision!==null&&(R=n.getMaxPrecision(_.precision),R!==_.precision&&kt("WebGLProgram.getParameters:",_.precision,"not supported, using",R,"instead."));let Y=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,he=Y!==void 0?Y.length:0,ne=0;pe.morphAttributes.position!==void 0&&(ne=1),pe.morphAttributes.normal!==void 0&&(ne=2),pe.morphAttributes.color!==void 0&&(ne=3);let we,O,C,T;if(Ee){let dt=Fi[Ee];we=dt.vertexShader,O=dt.fragmentShader}else{we=_.vertexShader,O=_.fragmentShader;let dt=a.getVertexShaderStage(_),Wt=a.getFragmentShaderStage(_);a.update(_,dt,Wt),C=dt.id,T=Wt.id}let N=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),j=te.isInstancedMesh===!0,le=te.isBatchedMesh===!0,ve=!!_.map,oe=!!_.matcap,Se=!!ye,ee=Se&&ye.isPMREMTexture===!0,ae=!!_.aoMap,$=!!_.lightMap,_e=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,Fe=!!_.displacementMap,Ae=!!_.emissiveMap,tt=!!_.metalnessMap,ut=!!_.roughnessMap,xt=_.anisotropy>0,K=_.clearcoat>0,Pt=_.diffuseRoughness>0,Rt=_.dispersion>0,qt=_.retroreflectivity>0,it=_.iridescence>0,Zt=_.sheen>0,At=_.transmission>0,Ct=xt&&!!_.anisotropyMap,U=K&&!!_.clearcoatMap,b=K&&!!_.clearcoatNormalMap,Me=K&&!!_.clearcoatRoughnessMap,Ze=Pt&&!!_.diffuseRoughnessMap,ze=it&&!!_.iridescenceMap,ot=it&&!!_.iridescenceThicknessMap,st=Zt&&!!_.sheenColorMap,Oe=Zt&&!!_.sheenRoughnessMap,Ue=!!_.specularMap,lt=!!_.specularColorMap,vt=!!_.specularIntensityMap,q=At&&!!_.transmissionMap,Re=At&&!!_.thicknessMap,Xe=!!_.gradientMap,rt=!!_.alphaMap,ht=_.alphaTest>0,ft=!!_.alphaHash,Nt=!!_.extensions,qe=Di;_.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(qe=i.toneMapping);let Gt=ee?ye.isCompressedCubeTexture?ye.image[0].mipmaps:ye.mipmaps:null,Tt={shaderID:Ee,shaderType:_.type,shaderName:_.name,vertexShader:we,fragmentShader:O,defines:_.defines,customVertexShaderID:C,customFragmentShaderID:T,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:R,batching:le,batchingColor:le&&te._colorsTexture!==null,instancing:j,instancingColor:j&&te.instanceColor!==null,instancingMorph:j&&te.morphTexture!==null,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:sn.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ve,matcap:oe,envMap:Se,envMapMode:Se&&ye.mapping,envMapPMREM:ee,envMapMaxLod:ee?Gt.length-1:null,envMapSize:ee?Gt[0].width:null,aoMap:ae,lightMap:$,bumpMap:_e,normalMap:me,displacementMap:Fe,emissiveMap:Ae,normalMapObjectSpace:me&&_.normalMapType===Mu,normalMapTangentSpace:me&&_.normalMapType===Tl,packedNormalMap:me&&_.normalMapType===Tl&&c_(_.normalMap.format),metalnessMap:tt,roughnessMap:ut,anisotropy:xt,anisotropyMap:Ct,clearcoat:K,clearcoatMap:U,clearcoatNormalMap:b,clearcoatRoughnessMap:Me,diffuseRoughness:Pt,diffuseRoughnessMap:Ze,dispersion:Rt,retroreflection:qt,iridescence:it,iridescenceMap:ze,iridescenceThicknessMap:ot,sheen:Zt,sheenColorMap:st,sheenRoughnessMap:Oe,specularMap:Ue,specularColorMap:lt,specularIntensityMap:vt,transmission:At,transmissionMap:q,thicknessMap:Re,gradientMap:Xe,opaque:_.transparent===!1&&_.blending===cs&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:ht,alphaHash:ft,combine:_.combine,mapUv:ve&&d(_.map.channel),aoMapUv:ae&&d(_.aoMap.channel),lightMapUv:$&&d(_.lightMap.channel),bumpMapUv:_e&&d(_.bumpMap.channel),normalMapUv:me&&d(_.normalMap.channel),displacementMapUv:Fe&&d(_.displacementMap.channel),emissiveMapUv:Ae&&d(_.emissiveMap.channel),metalnessMapUv:tt&&d(_.metalnessMap.channel),roughnessMapUv:ut&&d(_.roughnessMap.channel),anisotropyMapUv:Ct&&d(_.anisotropyMap.channel),clearcoatMapUv:U&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ze&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ze&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:st&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&d(_.sheenRoughnessMap.channel),specularMapUv:Ue&&d(_.specularMap.channel),specularColorMapUv:lt&&d(_.specularColorMap.channel),specularIntensityMapUv:vt&&d(_.specularIntensityMap.channel),transmissionMapUv:q&&d(_.transmissionMap.channel),thicknessMapUv:Re&&d(_.thicknessMap.channel),alphaMapUv:rt&&d(_.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(me||xt),vertexNormals:!!pe.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!pe.attributes.uv&&(ve||rt),fog:!!se,useFog:_.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||pe.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:F,skinning:te.isSkinnedMesh===!0,hasPositionAttribute:pe.attributes.position!==void 0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ne,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:re.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:ve&&_.map.isVideoTexture===!0&&sn.getTransfer(_.map.colorSpace)===fn,decodeVideoTextureEmissive:Ae&&_.emissiveMap.isVideoTexture===!0&&sn.getTransfer(_.emissiveMap.colorSpace)===fn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Lt,flipSided:_.side===En,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Nt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&_.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function S(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let z in _.defines)A.push(z),A.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(g(A,_),p(A,_)),A.push(_.customProgramCacheKey),A.join()}function g(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function p(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let A=f[_.type],z;if(A){let P=Fi[A];z=Gu.clone(P.uniforms)}else z=_.uniforms;return z}function E(_,A){let z=h.get(A);return z!==void 0?++z.usedTimes:(z=new a_(i,A,_,s),c.push(z),h.set(A,z)),z}function M(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function I(_){a.remove(_)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:I,programs:c,dispose:w}}function u_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function af(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,S,g,p){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:S,renderOrder:f.renderOrder,z:g,group:p},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=o(f),v.groupOrder=S,v.renderOrder=f.renderOrder,v.z=g,v.group=p),e++,v}function l(f,d,m,S,g,p,v){v.reversedDepth===!0&&(g=-g);let E=a(f,d,m,S,g,p);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(f,d,m,S,g,p){let v=a(f,d,m,S,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||f_),n.length>1&&n.sort(d||af),s.length>1&&s.sort(d||af)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function d_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new lf,i.set(n,[o])):s>=r.length?(o=new lf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function p_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new Ot};break;case"SpotLight":t={position:new J,direction:new J,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":t={color:new Ot,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function m_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var g_=0;function __(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function x_(i){let e=new p_,t=m_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new Xt,o=new Xt;function a(c){let h=0,u=0,f=0,d=0,m=0,S=0,g=0,p=0,v=0,E=0,M=0,I=0,w=0,_=0,A=0,z=0;c.sort(__);for(let te=0,re=c.length;te<re;te++){let se=c[te],pe=se.color,be=se.intensity,Te=se.distance,ye=null;if(se.shadow&&se.shadow.map&&(se.shadow.map.texture.format===us?ye=se.shadow.map.texture:ye=se.shadow.map.depthTexture||se.shadow.map.texture),se.isAmbientLight)h+=pe.r*be,u+=pe.g*be,f+=pe.b*be;else if(se.isSunLight){let Ee=e.get(se);if(Ee.color.copy(se.color).multiplyScalar(se.intensity),se.castShadow){let R=se.shadow,Y=t.get(se);Y.shadowIntensity=R.intensity,Y.shadowBias=R.bias,Y.shadowNormalBias=R.normalBias,Y.shadowRadius=R.radius,Y.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),n.sunShadow[m]=Y,n.sunShadowMap[m]=ye;let he=R.getViewportCount();for(let ne=0;ne<he;ne++)n.sunShadowMatrix[S+ne]=R.getMatrix(ne),n.sunShadowCascade[S+ne]=R._cascadeData[ne];S+=he,m++}n.sun[d]=Ee,d++}else if(se.isDirectionalLight){let Ee=e.get(se);if(Ee.color.copy(se.color).multiplyScalar(se.intensity),se.castShadow){let R=se.shadow,Y=t.get(se);Y.shadowIntensity=R.intensity,Y.shadowBias=R.bias,Y.shadowNormalBias=R.normalBias,Y.shadowRadius=R.radius,Y.shadowMapSize=R.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=ye,n.directionalShadowMatrix[g]=se.shadow.matrix,I++}n.directional[g]=Ee,g++}else if(se.isSpotLight){let Ee=e.get(se);Ee.position.setFromMatrixPosition(se.matrixWorld),Ee.color.copy(pe).multiplyScalar(be),Ee.distance=Te,Ee.coneCos=Math.cos(se.angle),Ee.penumbraCos=Math.cos(se.angle*(1-se.penumbra)),Ee.decay=se.decay,n.spot[v]=Ee;let R=se.shadow;if(se.map&&(n.spotLightMap[A]=se.map,A++,R.updateMatrices(se),se.castShadow&&z++),n.spotLightMatrix[v]=R.matrix,se.castShadow){let Y=t.get(se);Y.shadowIntensity=R.intensity,Y.shadowBias=R.bias,Y.shadowNormalBias=R.normalBias,Y.shadowRadius=R.radius,Y.shadowMapSize=R.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=ye,_++}v++}else if(se.isRectAreaLight){let Ee=e.get(se);Ee.color.copy(pe).multiplyScalar(be),Ee.halfWidth.set(se.width*.5,0,0),Ee.halfHeight.set(0,se.height*.5,0),n.rectArea[E]=Ee,E++}else if(se.isPointLight){let Ee=e.get(se);if(Ee.color.copy(se.color).multiplyScalar(se.intensity),Ee.distance=se.distance,Ee.decay=se.decay,se.castShadow){let R=se.shadow,Y=t.get(se);Y.shadowIntensity=R.intensity,Y.shadowBias=R.bias,Y.shadowNormalBias=R.normalBias,Y.shadowRadius=R.radius,Y.shadowMapSize=R.mapSize,Y.shadowCameraNear=R.camera.near,Y.shadowCameraFar=R.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=ye,n.pointShadowMatrix[p]=se.shadow.matrix,w++}n.point[p]=Ee,p++}else if(se.isHemisphereLight){let Ee=e.get(se);Ee.skyColor.copy(se.color).multiplyScalar(be),Ee.groundColor.copy(se.groundColor).multiplyScalar(be),n.hemi[M]=Ee,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==E||P.hemiLength!==M||P.numSunShadows!==m||P.numDirectionalShadows!==I||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-z,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=z,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=v,P.rectAreaLength=E,P.hemiLength=M,P.numSunShadows=m,P.numDirectionalShadows=I,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=A,n.version=g_++)}function l(c,h){let u=0,f=0,d=0,m=0,S=0,g=0,p=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let M=c[v];if(M.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),f++}else if(M.isSpotLight){let I=n.spot[m];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let I=n.rectArea[S];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let I=n.hemi[g];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function cf(i){let e=new x_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function y_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cf(i),e.set(s,[a])):r>=o.length?(a=new cf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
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
}`,S_=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],b_=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],hf=new Xt,Mo=new J,jc=new J;function T_(i,e,t){let n=new ts,s=new je,r=new je,o=new _n,a=new Aa,l=new Ea,c={},h=t.maxTextureSize,u={[ls]:En,[En]:ls,[Lt]:Lt},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:v_,fragmentShader:M_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new dn;m.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new It(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let p=this.type;this.render=function(w,_,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Qh&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ho);let z=i.getRenderTarget(),P=i.getActiveCubeFace(),te=i.getActiveMipmapLevel(),re=i.state;re.setBlending(ws),re.buffers.depth.getReversed()===!0?re.buffers.color.setClear(0,0,0,0):re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);let se=p!==this.type;se&&_.traverse(function(pe){pe.material&&(Array.isArray(pe.material)?pe.material.forEach(be=>be.needsUpdate=!0):pe.material.needsUpdate=!0)});for(let pe=0,be=w.length;pe<be;pe++){let Te=w[pe],ye=Te.shadow;if(ye===void 0){kt("WebGLShadowMap:",Te,"has no shadow.");continue}if(ye.autoUpdate===!1&&ye.needsUpdate===!1)continue;s.copy(ye.mapSize);let Ee=ye.getFrameExtents();s.multiply(Ee),r.copy(ye.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ee.x),s.x=r.x*Ee.x,ye.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ee.y),s.y=r.y*Ee.y,ye.mapSize.y=r.y));let R=i.state.buffers.depth.getReversed();if(ye.camera._reversedDepth=R,ye.map===null||se===!0){if(ye.map!==null&&(ye.map.depthTexture!==null&&(ye.map.depthTexture.dispose(),ye.map.depthTexture=null),ye.map.dispose()),this.type===mr){if(Te.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ye.map=new ri(s.x,s.y,{format:us,type:yi,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),ye.map.texture.name=Te.name+".shadowMap",ye.map.depthTexture=new qi(s.x,s.y,Qn),ye.map.depthTexture.name=Te.name+".shadowMapDepth",ye.map.depthTexture.format=Ii,ye.map.depthTexture.compareFunction=null,ye.map.depthTexture.minFilter=wn,ye.map.depthTexture.magFilter=wn}else Te.isPointLight?(ye.map=new bo(s.x),ye.map.depthTexture=new Wr(s.x,xi)):(ye.map=new ri(s.x,s.y),ye.map.depthTexture=new qi(s.x,s.y,xi)),ye.map.depthTexture.name=Te.name+".shadowMap",ye.map.depthTexture.format=Ii,this.type===ho?(ye.map.depthTexture.compareFunction=R?Hc:Vc,ye.map.depthTexture.minFilter=Jn,ye.map.depthTexture.magFilter=Jn):(ye.map.depthTexture.compareFunction=null,ye.map.depthTexture.minFilter=wn,ye.map.depthTexture.magFilter=wn);ye.camera.updateProjectionMatrix()}ye.map.isWebGLCubeRenderTarget!==!0&&(ye.map.width!==s.x||ye.map.height!==s.y)&&ye.map.setSize(s.x,s.y);let Y=ye.map.isWebGLCubeRenderTarget?6:ye.getViewportCount();Te.isPointLight!==!0&&ye.updateMatrices(Te,A);let he=(ye.camera.layers.mask&4294967294)!==0?ye.camera.layers:A.layers;for(let ne=0;ne<Y;ne++){let we=ye.getCamera(ne);if(Te.isPointLight){let O=ye.camera,C=ye.matrix,T=Te.distance||O.far;T!==O.far&&(O.far=T,O.updateProjectionMatrix()),Mo.setFromMatrixPosition(Te.matrixWorld),O.position.copy(Mo),jc.copy(O.position),jc.add(S_[ne]),O.up.copy(b_[ne]),O.lookAt(jc),O.updateMatrixWorld(),C.makeTranslation(-Mo.x,-Mo.y,-Mo.z),hf.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ye._frustum.setFromProjectionMatrix(hf,O.coordinateSystem,O.reversedDepth)}if(ye.map.isWebGLCubeRenderTarget)i.setRenderTarget(ye.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(ye.map),i.clear());let O=ye.getViewport(ne);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),re.viewport(o)}n=ye.getFrustum(ne),M(_,A,we,Te,he,this.type)}ye.isPointLightShadow!==!0&&this.type===mr&&v(ye,A),ye.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(z,P,te)};function v(w,_){let A=e.update(S);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new ri(s.x,s.y,{format:us,type:yi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,A,f,S,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,A,d,S,null)}function E(w,_,A,z){let P=null,te=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(te!==void 0)P=te;else if(P=A.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let re=P.uuid,se=_.uuid,pe=c[re];pe===void 0&&(pe={},c[re]=pe);let be=pe[se];be===void 0&&(be=P.clone(),pe[se]=be,_.addEventListener("dispose",I)),P=be}if(P.visible=_.visible,P.wireframe=_.wireframe,z===mr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let re=i.properties.get(P);re.light=A}return P}function M(w,_,A,z,P,te){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&te===mr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let pe=e.update(w),be=w.material;if(Array.isArray(be)){let Te=pe.groups;for(let ye=0,Ee=Te.length;ye<Ee;ye++){let R=Te[ye],Y=be[R.materialIndex];if(Y&&Y.visible){let he=E(w,Y,z,te);w.onBeforeShadow(i,w,_,A,pe,he,R),i.renderBufferDirect(A,null,pe,he,w,R),w.onAfterShadow(i,w,_,A,pe,he,R)}}}else if(be.visible){let Te=E(w,be,z,te);w.onBeforeShadow(i,w,_,A,pe,Te,null),i.renderBufferDirect(A,null,pe,Te,w,null),w.onAfterShadow(i,w,_,A,pe,Te,null)}}let se=w.children;for(let pe=0,be=se.length;pe<be;pe++)M(se[pe],_,A,z,P,te)}function I(w){w.target.removeEventListener("dispose",I);for(let A in c){let z=c[A],P=w.target.uuid;P in z&&(z[P].dispose(),delete z[P])}}}function w_(i,e){function t(){let q=!1,Re=new _n,Xe=null,rt=new _n(0,0,0,0);return{setMask:function(ht){Xe!==ht&&!q&&(i.colorMask(ht,ht,ht,ht),Xe=ht)},setLocked:function(ht){q=ht},setClear:function(ht,ft,Nt,qe,Gt){Gt===!0&&(ht*=qe,ft*=qe,Nt*=qe),Re.set(ht,ft,Nt,qe),rt.equals(Re)===!1&&(i.clearColor(ht,ft,Nt,qe),rt.copy(Re))},reset:function(){q=!1,Xe=null,rt.set(-1,0,0,0)}}}function n(){let q=!1,Re=!1,Xe=null,rt=null,ht=null;return{setReversed:function(ft){if(Re!==ft){let Nt=e.get("EXT_clip_control");ft?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),Re=ft;let qe=ht;ht=null,this.setClear(qe)}},getReversed:function(){return Re},setTest:function(ft){ft?F(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(ft){Xe!==ft&&!q&&(i.depthMask(ft),Xe=ft)},setFunc:function(ft){if(Re&&(ft=Pu[ft]),rt!==ft){switch(ft){case oa:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=ft}},setLocked:function(ft){q=ft},setClear:function(ft){ht!==ft&&(ht=ft,Re&&(ft=1-ft),i.clearDepth(ft))},reset:function(){q=!1,Xe=null,rt=null,ht=null,Re=!1}}}function s(){let q=!1,Re=null,Xe=null,rt=null,ht=null,ft=null,Nt=null,qe=null,Gt=null;return{setTest:function(Tt){q||(Tt?F(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(Tt){Re!==Tt&&!q&&(i.stencilMask(Tt),Re=Tt)},setFunc:function(Tt,dt,Wt){(Xe!==Tt||rt!==dt||ht!==Wt)&&(i.stencilFunc(Tt,dt,Wt),Xe=Tt,rt=dt,ht=Wt)},setOp:function(Tt,dt,Wt){(ft!==Tt||Nt!==dt||qe!==Wt)&&(i.stencilOp(Tt,dt,Wt),ft=Tt,Nt=dt,qe=Wt)},setLocked:function(Tt){q=Tt},setClear:function(Tt){Gt!==Tt&&(i.clearStencil(Tt),Gt=Tt)},reset:function(){q=!1,Re=null,Xe=null,rt=null,ht=null,ft=null,Nt=null,qe=null,Gt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],S=null,g=!1,p=null,v=null,E=null,M=null,I=null,w=null,_=null,A=new Ot(0,0,0),z=0,P=!1,te=null,re=null,se=null,pe=null,be=null,Te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ye=!1,Ee=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(Ee=parseFloat(/^WebGL (\d)/.exec(R)[1]),ye=Ee>=1):R.indexOf("OpenGL ES")!==-1&&(Ee=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),ye=Ee>=2);let Y=null,he={},ne=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),O=new _n().fromArray(ne),C=new _n().fromArray(we);function T(q,Re,Xe,rt){let ht=new Uint8Array(4),ft=i.createTexture();i.bindTexture(q,ft),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<Xe;Nt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(Re+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ft}let N={};N[i.TEXTURE_2D]=T(i.TEXTURE_2D,i.TEXTURE_2D,1),N[i.TEXTURE_CUBE_MAP]=T(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[i.TEXTURE_2D_ARRAY]=T(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),N[i.TEXTURE_3D]=T(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(Qs),me(!1),Fe(Sc),F(i.CULL_FACE),$(ws);function F(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function j(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function le(q,Re){return q===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Re&&f[i.READ_FRAMEBUFFER]===Re?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Re),f[i.DRAW_FRAMEBUFFER]=Re,f[i.READ_FRAMEBUFFER]=Re,!0):f[q]===Re?!1:(i.bindFramebuffer(q,Re),f[q]=Re,!0)}function ve(q){return q===i.FRAMEBUFFER&&(q=i.DRAW_FRAMEBUFFER),f[q]||null}function oe(q,Re){let Xe=m,rt=!1;if(q){Xe=d.get(Re),Xe===void 0&&(Xe=[],d.set(Re,Xe));let ht=q.textures;if(Xe.length!==ht.length||Xe[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Nt=ht.length;ft<Nt;ft++)Xe[ft]=i.COLOR_ATTACHMENT0+ft;Xe.length=ht.length,rt=!0}}else Xe[0]!==i.BACK&&(Xe[0]=i.BACK,rt=!0);rt&&i.drawBuffers(Xe)}function Se(q){return S!==q?(i.useProgram(q),S=q,!0):!1}let ee={[As]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};ee[nu]=i.MIN,ee[iu]=i.MAX;let ae={[su]:i.ZERO,[ru]:i.ONE,[ou]:i.SRC_COLOR,[wc]:i.SRC_ALPHA,[fu]:i.SRC_ALPHA_SATURATE,[hu]:i.DST_COLOR,[lu]:i.DST_ALPHA,[au]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[uu]:i.ONE_MINUS_DST_COLOR,[cu]:i.ONE_MINUS_DST_ALPHA,[du]:i.CONSTANT_COLOR,[pu]:i.ONE_MINUS_CONSTANT_COLOR,[mu]:i.CONSTANT_ALPHA,[gu]:i.ONE_MINUS_CONSTANT_ALPHA};function $(q,Re,Xe,rt,ht,ft,Nt,qe,Gt,Tt){if(q===ws){g===!0&&(j(i.BLEND),g=!1);return}if(g===!1&&(F(i.BLEND),g=!0),q!==jh){if(q!==p||Tt!==P){if((v!==As||I!==As)&&(i.blendEquation(i.FUNC_ADD),v=As,I=As),Tt)switch(q){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.ONE,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Bt("WebGLState: Invalid blending: ",q);break}else switch(q){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bc:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",q);break}E=null,M=null,w=null,_=null,A.set(0,0,0),z=0,p=q,P=Tt}return}ht=ht||Re,ft=ft||Xe,Nt=Nt||rt,(Re!==v||ht!==I)&&(i.blendEquationSeparate(ee[Re],ee[ht]),v=Re,I=ht),(Xe!==E||rt!==M||ft!==w||Nt!==_)&&(i.blendFuncSeparate(ae[Xe],ae[rt],ae[ft],ae[Nt]),E=Xe,M=rt,w=ft,_=Nt),(qe.equals(A)===!1||Gt!==z)&&(i.blendColor(qe.r,qe.g,qe.b,Gt),A.copy(qe),z=Gt),p=q,P=!1}function _e(q,Re){q.side===Lt?j(i.CULL_FACE):F(i.CULL_FACE);let Xe=q.side===En;Re&&(Xe=!Xe),me(Xe),q.blending===cs&&q.transparent===!1?$(ws):$(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let rt=q.stencilWrite;a.setTest(rt),rt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),tt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(q){te!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),te=q)}function Fe(q){q!==$h?(F(i.CULL_FACE),q!==re&&(q===Sc?i.cullFace(i.BACK):q===Kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),re=q}function Ae(q){q!==se&&(ye&&i.lineWidth(q),se=q)}function tt(q,Re,Xe){q?(F(i.POLYGON_OFFSET_FILL),(pe!==Re||be!==Xe)&&(pe=Re,be=Xe,o.getReversed()&&(Re=-Re,Xe=-Xe),i.polygonOffset(Re,Xe))):j(i.POLYGON_OFFSET_FILL)}function ut(q){q?F(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function xt(q){q===void 0&&(q=i.TEXTURE0+Te-1),Y!==q&&(i.activeTexture(q),Y=q)}function K(q,Re,Xe){Xe===void 0&&(Y===null?Xe=i.TEXTURE0+Te-1:Xe=Y);let rt=he[Xe];rt===void 0&&(rt={type:void 0,texture:void 0},he[Xe]=rt),(rt.type!==q||rt.texture!==Re)&&(Y!==Xe&&(i.activeTexture(Xe),Y=Xe),i.bindTexture(q,Re||N[q]),rt.type=q,rt.texture=Re)}function Pt(){let q=he[Y];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Rt(){try{i.compressedTexImage2D(...arguments)}catch(q){Bt("WebGLState:",q)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(q){Bt("WebGLState:",q)}}function it(){try{i.texSubImage2D(...arguments)}catch(q){Bt("WebGLState:",q)}}function Zt(){try{i.texSubImage3D(...arguments)}catch(q){Bt("WebGLState:",q)}}function At(){try{i.compressedTexSubImage2D(...arguments)}catch(q){Bt("WebGLState:",q)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(q){Bt("WebGLState:",q)}}function U(){try{i.texStorage2D(...arguments)}catch(q){Bt("WebGLState:",q)}}function b(){try{i.texStorage3D(...arguments)}catch(q){Bt("WebGLState:",q)}}function Me(){try{i.texImage2D(...arguments)}catch(q){Bt("WebGLState:",q)}}function Ze(){try{i.texImage3D(...arguments)}catch(q){Bt("WebGLState:",q)}}function ze(q){return u[q]!==void 0?u[q]:i.getParameter(q)}function ot(q,Re){u[q]!==Re&&(i.pixelStorei(q,Re),u[q]=Re)}function st(q){O.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),O.copy(q))}function Oe(q){C.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),C.copy(q))}function Ue(q,Re){let Xe=c.get(Re);Xe===void 0&&(Xe=new WeakMap,c.set(Re,Xe));let rt=Xe.get(q);rt===void 0&&(rt=i.getUniformBlockIndex(Re,q.name),i.uniformBlockBinding(Re,rt,rt),Xe.set(q,rt))}function lt(q,Re,Xe){let ht=c.get(Re).get(q);l[ht]!==Xe&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,Xe),l[ht]=Xe)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,he={},f={},l={},d=new WeakMap,m=[],S=null,g=!1,p=null,v=null,E=null,M=null,I=null,w=null,_=null,A=new Ot(0,0,0),z=0,P=!1,te=null,re=null,se=null,pe=null,be=null,O.set(0,0,i.canvas.width,i.canvas.height),C.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:j,bindFramebuffer:le,getBoundFramebuffer:ve,drawBuffers:oe,useProgram:Se,setBlending:$,setMaterial:_e,setFlipSided:me,setCullFace:Fe,setLineWidth:Ae,setPolygonOffset:tt,setScissorTest:ut,activeTexture:xt,bindTexture:K,unbindTexture:Pt,compressedTexImage2D:Rt,compressedTexImage3D:qt,texImage2D:Me,texImage3D:Ze,pixelStorei:ot,getParameter:ze,updateUBOMapping:Ue,uniformBlockBinding:lt,texStorage2D:U,texStorage3D:b,texSubImage2D:it,texSubImage3D:Zt,compressedTexSubImage2D:At,compressedTexSubImage3D:Ct,scissor:st,viewport:Oe,reset:vt}}function A_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,S=new FinalizationRegistry(U=>m.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,b){return g?new OffscreenCanvas(U,b):Ur("canvas")}function v(U,b,Me){let Ze=1,ze=Ct(U);if((ze.width>Me||ze.height>Me)&&(Ze=Me/Math.max(ze.width,ze.height)),Ze<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ot=Math.floor(Ze*ze.width),st=Math.floor(Ze*ze.height);f===void 0&&(f=p(ot,st));let Oe=b?p(ot,st):f;return Oe.width=ot,Oe.height=st,Oe.getContext("2d").drawImage(U,0,0,ot,st),kt("WebGLRenderer: Texture has been resized from ("+ze.width+"x"+ze.height+") to ("+ot+"x"+st+")."),Oe}else return"data"in U&&kt("WebGLRenderer: Image in DataTexture is too big ("+ze.width+"x"+ze.height+")."),U;return U}function E(U){return U.type===Qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function M(U){i.generateMipmap(U)}function I(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(U,b,Me,Ze,ze,ot=!1){if(U!==null){if(i[U]!==void 0)return i[U];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let st;Ze&&(st=e.get("EXT_texture_norm16"),st||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Oe=b;if(b===i.RED&&(Me===i.FLOAT&&(Oe=i.R32F),Me===i.HALF_FLOAT&&(Oe=i.R16F),Me===i.UNSIGNED_BYTE&&(Oe=i.R8),Me===i.UNSIGNED_SHORT&&st&&(Oe=st.R16_EXT),Me===i.SHORT&&st&&(Oe=st.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Oe=i.R8UI),Me===i.UNSIGNED_SHORT&&(Oe=i.R16UI),Me===i.UNSIGNED_INT&&(Oe=i.R32UI),Me===i.BYTE&&(Oe=i.R8I),Me===i.SHORT&&(Oe=i.R16I),Me===i.INT&&(Oe=i.R32I)),b===i.RG&&(Me===i.FLOAT&&(Oe=i.RG32F),Me===i.HALF_FLOAT&&(Oe=i.RG16F),Me===i.UNSIGNED_BYTE&&(Oe=i.RG8),Me===i.UNSIGNED_SHORT&&st&&(Oe=st.RG16_EXT),Me===i.SHORT&&st&&(Oe=st.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Oe=i.RG8UI),Me===i.UNSIGNED_SHORT&&(Oe=i.RG16UI),Me===i.UNSIGNED_INT&&(Oe=i.RG32UI),Me===i.BYTE&&(Oe=i.RG8I),Me===i.SHORT&&(Oe=i.RG16I),Me===i.INT&&(Oe=i.RG32I)),b===i.RGB_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Oe=i.RGB8UI),Me===i.UNSIGNED_SHORT&&(Oe=i.RGB16UI),Me===i.UNSIGNED_INT&&(Oe=i.RGB32UI),Me===i.BYTE&&(Oe=i.RGB8I),Me===i.SHORT&&(Oe=i.RGB16I),Me===i.INT&&(Oe=i.RGB32I)),b===i.RGBA_INTEGER&&(Me===i.UNSIGNED_BYTE&&(Oe=i.RGBA8UI),Me===i.UNSIGNED_SHORT&&(Oe=i.RGBA16UI),Me===i.UNSIGNED_INT&&(Oe=i.RGBA32UI),Me===i.BYTE&&(Oe=i.RGBA8I),Me===i.SHORT&&(Oe=i.RGBA16I),Me===i.INT&&(Oe=i.RGBA32I)),b===i.RGB&&(Me===i.UNSIGNED_SHORT&&st&&(Oe=st.RGB16_EXT),Me===i.SHORT&&st&&(Oe=st.RGB16_SNORM_EXT),Me===i.UNSIGNED_INT_5_9_9_9_REV&&(Oe=i.RGB9_E5),Me===i.UNSIGNED_INT_10F_11F_11F_REV&&(Oe=i.R11F_G11F_B10F)),b===i.RGBA){let Ue=ot?Nr:sn.getTransfer(ze);Me===i.FLOAT&&(Oe=i.RGBA32F),Me===i.HALF_FLOAT&&(Oe=i.RGBA16F),Me===i.UNSIGNED_BYTE&&(Oe=Ue===fn?i.SRGB8_ALPHA8:i.RGBA8),Me===i.UNSIGNED_SHORT&&st&&(Oe=st.RGBA16_EXT),Me===i.SHORT&&st&&(Oe=st.RGBA16_SNORM_EXT),Me===i.UNSIGNED_SHORT_4_4_4_4&&(Oe=i.RGBA4),Me===i.UNSIGNED_SHORT_5_5_5_1&&(Oe=i.RGB5_A1)}return(Oe===i.R16F||Oe===i.R32F||Oe===i.RG16F||Oe===i.RG32F||Oe===i.RGBA16F||Oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Oe}function _(U,b){let Me;return U?b===null||b===xi||b===Rs?Me=i.DEPTH24_STENCIL8:b===Qn?Me=i.DEPTH32F_STENCIL8:b===gr&&(Me=i.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xi||b===Rs?Me=i.DEPTH_COMPONENT24:b===Qn?Me=i.DEPTH_COMPONENT32F:b===gr&&(Me=i.DEPTH_COMPONENT16),Me}function A(U,b){return E(U)===!0||U.isFramebufferTexture&&U.minFilter!==wn&&U.minFilter!==Jn?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function z(U){let b=new WeakRef(U);n.get(U).__ref=b,m.add(b),S.register(U,b,b)}function P(U){let b=n.get(U).__ref;b!==void 0&&(m.delete(b),S.unregister(b))}function te(U){se(U.target)}function re(U){pe(U.target)}function se(U){U.removeEventListener("dispose",te),P(U),Te(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function pe(U){U.removeEventListener("dispose",re),P(U),Ee(U)}function be(){for(let U of m){let b=U.deref();b!==void 0&&(b.isRenderTarget===!0?pe(b):se(b))}m.clear(),u.clear()}function Te(U){let b=n.get(U);if(b.__webglInit===void 0)return;let Me=U.source,Ze=d.get(Me);if(Ze){let ze=Ze[b.__cacheKey];ze.usedTimes--,ze.usedTimes===0&&ye(U),Object.keys(Ze).length===0&&d.delete(Me)}n.remove(U)}function ye(U){let b=n.get(U);i.deleteTexture(b.__webglTexture);let Me=U.source,Ze=d.get(Me);delete Ze[b.__cacheKey],o.memory.textures--}function Ee(U){let b=n.get(U);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Me=U.depthTexture;if(Me&&Me.renderTarget===U&&se(Me),U.isWebGLCubeRenderTarget)for(let ze=0;ze<6;ze++){if(Array.isArray(b.__webglFramebuffer[ze]))for(let ot=0;ot<b.__webglFramebuffer[ze].length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[ze][ot]);else i.deleteFramebuffer(b.__webglFramebuffer[ze]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ze])}else{if(Array.isArray(b.__webglFramebuffer))for(let ze=0;ze<b.__webglFramebuffer.length;ze++)i.deleteFramebuffer(b.__webglFramebuffer[ze]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ze=0;ze<b.__webglColorRenderbuffer.length;ze++)b.__webglColorRenderbuffer[ze]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ze]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Ze=U.textures;for(let ze=0,ot=Ze.length;ze<ot;ze++){let st=n.get(Ze[ze]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(Ze[ze])}n.remove(U)}let R=0;function Y(){R=0}function he(){return R}function ne(U){R=U}function we(){let U=R;return U>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,U}function O(U){let b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.mipmapsAutoUpdate),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function C(U,b){let Me=n.get(U);if(U.isVideoTexture&&Zt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Me.__version!==U.version){let Ze=U.image;if(Ze===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ze.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{$(Me,U,b);return}}else U.isExternalTexture&&(Me.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture,i.TEXTURE0+b)}function T(U,b){let Me=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Me.__version!==U.version){$(Me,U,b);return}else U.isExternalTexture&&(Me.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Me.__webglTexture,i.TEXTURE0+b)}function N(U,b){let Me=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Me.__version!==U.version){$(Me,U,b);return}t.bindTexture(i.TEXTURE_3D,Me.__webglTexture,i.TEXTURE0+b)}function F(U,b){let Me=n.get(U);if(U.version>0&&Me.__version!==U.version){_e(Me,U,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture,i.TEXTURE0+b)}let j={[Nn]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},le={[wn]:i.NEAREST,[Ga]:i.NEAREST_MIPMAP_NEAREST,[Uc]:i.NEAREST_MIPMAP_LINEAR,[Jn]:i.LINEAR,[yu]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},ve={[bu]:i.NEVER,[Wc]:i.ALWAYS,[Tu]:i.LESS,[Vc]:i.LEQUAL,[wu]:i.EQUAL,[Hc]:i.GEQUAL,[Au]:i.GREATER,[Eu]:i.NOTEQUAL};function oe(U,b){let Me=b.magFilter,Ze=b.minFilter;if(b.type===Qn&&b.format!==Ii&&b.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((Me!==wn||Ze!==wn&&Ze!==Ga)&&Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Me=wn,Ze=Ze!==wn&&Ze!==Jn&&b.mipmaps.length>0?Ga:wn),i.texParameteri(U,i.TEXTURE_WRAP_S,j[b.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,j[b.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,j[b.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,le[Me]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,le[Ze]),b.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ve[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===wn||b.minFilter!==Uc&&b.minFilter!==Es||b.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ze=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ze.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Se(U,b){let Me=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",te),z(b));let Ze=b.source,ze=d.get(Ze);ze===void 0&&(ze={},d.set(Ze,ze));let ot=O(b);if(ot!==U.__cacheKey){ze[ot]===void 0&&(ze[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Me=!0),ze[ot].usedTimes++;let st=ze[U.__cacheKey];st!==void 0&&(ze[U.__cacheKey].usedTimes--,st.usedTimes===0&&ye(b)),U.__cacheKey=ot,U.__webglTexture=ze[ot].texture}return Me}function ee(U,b,Me){return Math.floor(Math.floor(U/Me)/b)}function ae(U,b,Me,Ze){let ot=U.updateRanges;if(ot.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Me,Ze,b.data);else{ot.sort((vt,q)=>vt.start-q.start);let st=0;for(let vt=1;vt<ot.length;vt++){let q=ot[st],Re=ot[vt],Xe=q.start+q.count,rt=ee(Re.start,b.width,4),ht=ee(q.start,b.width,4);Re.start<=Xe+1&&rt===ht&&ee(Re.start+Re.count-1,b.width,4)===rt?q.count=Math.max(q.count,Re.start+Re.count-q.start):(++st,ot[st]=Re)}ot.length=st+1;let Oe=t.getParameter(i.UNPACK_ROW_LENGTH),Ue=t.getParameter(i.UNPACK_SKIP_PIXELS),lt=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let vt=0,q=ot.length;vt<q;vt++){let Re=ot[vt],Xe=Math.floor(Re.start/4),rt=Math.ceil(Re.count/4),ht=Xe%b.width,ft=Math.floor(Xe/b.width),Nt=rt,qe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),t.pixelStorei(i.UNPACK_SKIP_ROWS,ft),t.texSubImage2D(i.TEXTURE_2D,0,ht,ft,Nt,qe,Me,Ze,b.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function $(U,b,Me){let Ze=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Ze=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Ze=i.TEXTURE_3D);let ze=Se(U,b),ot=b.source;t.bindTexture(Ze,U.__webglTexture,i.TEXTURE0+Me);let st=n.get(ot);if(ot.version!==st.__version||ze===!0){if(t.activeTexture(i.TEXTURE0+Me),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let qe=sn.getPrimaries(sn.workingColorSpace),Gt=b.colorSpace===Mi?null:sn.getPrimaries(b.colorSpace),Tt=b.colorSpace===Mi||qe===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Ue=v(b.image,!1,s.maxTextureSize);Ue=At(b,Ue);let lt=r.convert(b.format,b.colorSpace),vt=r.convert(b.type),q=w(b.internalFormat,lt,vt,b.normalized,b.colorSpace,b.isVideoTexture);oe(Ze,b);let Re,Xe=b.mipmaps,rt=b.isVideoTexture!==!0,ht=st.__version===void 0||ze===!0,ft=ot.dataReady,Nt=A(b,Ue);if(b.isDepthTexture)q=_(b.format===Ni,b.type),ht&&(rt?t.texStorage2D(i.TEXTURE_2D,1,q,Ue.width,Ue.height):t.texImage2D(i.TEXTURE_2D,0,q,Ue.width,Ue.height,0,lt,vt,null));else if(b.isDataTexture)if(Xe.length>0){rt&&ht&&t.texStorage2D(i.TEXTURE_2D,Nt,q,Xe[0].width,Xe[0].height);for(let qe=0,Gt=Xe.length;qe<Gt;qe++)Re=Xe[qe],rt?ft&&t.texSubImage2D(i.TEXTURE_2D,qe,0,0,Re.width,Re.height,lt,vt,Re.data):t.texImage2D(i.TEXTURE_2D,qe,q,Re.width,Re.height,0,lt,vt,Re.data);b.generateMipmaps=!1}else rt?(ht&&t.texStorage2D(i.TEXTURE_2D,Nt,q,Ue.width,Ue.height),ft&&ae(b,Ue,lt,vt)):t.texImage2D(i.TEXTURE_2D,0,q,Ue.width,Ue.height,0,lt,vt,Ue.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){rt&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,q,Xe[0].width,Xe[0].height,Ue.depth);for(let qe=0,Gt=Xe.length;qe<Gt;qe++)if(Re=Xe[qe],b.format!==vi)if(lt!==null)if(rt){if(ft)if(b.layerUpdates.size>0){let Tt=Kc(Re.width,Re.height,b.format,b.type);for(let dt of b.layerUpdates){let Wt=Re.data.subarray(dt*Tt/Re.data.BYTES_PER_ELEMENT,(dt+1)*Tt/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,qe,0,0,dt,Re.width,Re.height,1,lt,Wt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,qe,0,0,0,Re.width,Re.height,Ue.depth,lt,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,qe,q,Re.width,Re.height,Ue.depth,0,Re.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?ft&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,qe,0,0,0,Re.width,Re.height,Ue.depth,lt,vt,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,qe,q,Re.width,Re.height,Ue.depth,0,lt,vt,Re.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{rt&&ht&&t.texStorage2D(i.TEXTURE_2D,Nt,q,Xe[0].width,Xe[0].height);for(let qe=0,Gt=Xe.length;qe<Gt;qe++)Re=Xe[qe],b.format!==vi?lt!==null?rt?ft&&t.compressedTexSubImage2D(i.TEXTURE_2D,qe,0,0,Re.width,Re.height,lt,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,qe,q,Re.width,Re.height,0,Re.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?ft&&t.texSubImage2D(i.TEXTURE_2D,qe,0,0,Re.width,Re.height,lt,vt,Re.data):t.texImage2D(i.TEXTURE_2D,qe,q,Re.width,Re.height,0,lt,vt,Re.data)}else if(b.isDataArrayTexture)if(rt){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,q,Ue.width,Ue.height,Ue.depth),ft)if(b.layerUpdates.size>0){let qe=Kc(Ue.width,Ue.height,b.format,b.type);for(let Gt of b.layerUpdates){let Tt=Ue.data.subarray(Gt*qe/Ue.data.BYTES_PER_ELEMENT,(Gt+1)*qe/Ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,Ue.width,Ue.height,1,lt,vt,Tt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ue.width,Ue.height,Ue.depth,lt,vt,Ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,q,Ue.width,Ue.height,Ue.depth,0,lt,vt,Ue.data);else if(b.isData3DTexture)rt?(ht&&t.texStorage3D(i.TEXTURE_3D,Nt,q,Ue.width,Ue.height,Ue.depth),ft&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ue.width,Ue.height,Ue.depth,lt,vt,Ue.data)):t.texImage3D(i.TEXTURE_3D,0,q,Ue.width,Ue.height,Ue.depth,0,lt,vt,Ue.data);else if(b.isFramebufferTexture){if(ht)if(rt)t.texStorage2D(i.TEXTURE_2D,Nt,q,Ue.width,Ue.height);else{let qe=Ue.width,Gt=Ue.height;for(let Tt=0;Tt<Nt;Tt++)t.texImage2D(i.TEXTURE_2D,Tt,q,qe,Gt,0,lt,vt,null),qe>>=1,Gt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let qe=i.canvas;if(qe.getAttribute("content")!=="drawable"&&qe.setAttribute("content","drawable"),Ue.hasAttribute("drawable")||Ue.setAttribute("drawable",""),Ue.parentNode!==qe){qe.appendChild(Ue),u.add(b),qe.onpaint=Wt=>{let xn=Wt.changedElements;for(let qn of u)xn.includes(qn.image)&&(qn.needsUpdate=!0)},qe.requestPaint();return}let Gt;try{Gt=qe.getElementImageDefaultSize(Ue)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;qe.requestPaint();return}let Tt=Math.ceil(Gt.width),dt=Math.ceil(Gt.height);if(Tt===0||dt===0)return;(ht||U.__width!==Tt||U.__height!==dt)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,dt,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=Tt,U.__height=dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ue,{width:Tt,height:dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Xe.length>0){if(rt&&ht){let qe=Ct(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Nt,q,qe.width,qe.height)}for(let qe=0,Gt=Xe.length;qe<Gt;qe++)Re=Xe[qe],rt?ft&&t.texSubImage2D(i.TEXTURE_2D,qe,0,0,lt,vt,Re):t.texImage2D(i.TEXTURE_2D,qe,q,lt,vt,Re);b.generateMipmaps=!1}else if(rt){if(ht){let qe=Ct(Ue);t.texStorage2D(i.TEXTURE_2D,Nt,q,qe.width,qe.height)}ft&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,vt,Ue)}else t.texImage2D(i.TEXTURE_2D,0,q,lt,vt,Ue);E(b)&&b.mipmapsAutoUpdate===!0&&M(Ze),st.__version=ot.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function _e(U,b,Me){if(b.image.length!==6)return;let Ze=Se(U,b),ze=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Me);let ot=n.get(ze);if(ze.version!==ot.__version||Ze===!0){t.activeTexture(i.TEXTURE0+Me);let st=sn.getPrimaries(sn.workingColorSpace),Oe=b.colorSpace===Mi?null:sn.getPrimaries(b.colorSpace),Ue=b.colorSpace===Mi||st===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let lt=b.isCompressedTexture||b.image[0].isCompressedTexture,vt=b.image[0]&&b.image[0].isDataTexture,q=[];for(let dt=0;dt<6;dt++)!lt&&!vt?q[dt]=v(b.image[dt],!0,s.maxCubemapSize):q[dt]=vt?b.image[dt].image:b.image[dt],q[dt]=At(b,q[dt]);let Re=q[0],Xe=r.convert(b.format,b.colorSpace),rt=r.convert(b.type),ht=w(b.internalFormat,Xe,rt,b.normalized,b.colorSpace),ft=b.isVideoTexture!==!0,Nt=ot.__version===void 0||Ze===!0,qe=ze.dataReady,Gt=A(b,Re);oe(i.TEXTURE_CUBE_MAP,b);let Tt;if(b.isDepthTexture){if(ht=_(b.format===Ni,b.type),Nt)if(ft)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,Re.width,Re.height);else for(let dt=0;dt<6;dt++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,Re.width,Re.height,0,Xe,rt,null)}else if(lt){ft&&Nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ht,Re.width,Re.height);for(let dt=0;dt<6;dt++){Tt=q[dt].mipmaps;for(let Wt=0;Wt<Tt.length;Wt++){let xn=Tt[Wt];b.format!==vi?Xe!==null?ft?qe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt,0,0,xn.width,xn.height,Xe,xn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt,ht,xn.width,xn.height,0,xn.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt,0,0,xn.width,xn.height,Xe,rt,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt,ht,xn.width,xn.height,0,Xe,rt,xn.data)}}}else{if(Tt=b.mipmaps,ft&&Nt){Tt.length>0&&Gt++;let dt=Ct(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ht,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(vt){ft?qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,q[dt].width,q[dt].height,Xe,rt,q[dt].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,q[dt].width,q[dt].height,0,Xe,rt,q[dt].data);for(let Wt=0;Wt<Tt.length;Wt++){let qn=Tt[Wt].image[dt].image;ft?qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt+1,0,0,qn.width,qn.height,Xe,rt,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt+1,ht,qn.width,qn.height,0,Xe,rt,qn.data)}}else{ft?qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Xe,rt,q[dt]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,Xe,rt,q[dt]);for(let Wt=0;Wt<Tt.length;Wt++){let xn=Tt[Wt];ft?qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt+1,0,0,Xe,rt,xn.image[dt]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Wt+1,ht,Xe,rt,xn.image[dt])}}}E(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ot.__version=ze.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function me(U,b,Me,Ze,ze,ot){let st=r.convert(Me.format,Me.colorSpace),Oe=r.convert(Me.type),Ue=w(Me.internalFormat,st,Oe,Me.normalized,Me.colorSpace),lt=n.get(b),vt=n.get(Me);if(vt.__renderTarget=b,!lt.__hasExternalTextures){let q=Math.max(1,b.width>>ot),Re=Math.max(1,b.height>>ot);ze===i.TEXTURE_3D||ze===i.TEXTURE_2D_ARRAY?t.texImage3D(ze,ot,Ue,q,Re,b.depth,0,st,Oe,null):t.texImage2D(ze,ot,Ue,q,Re,0,st,Oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),it(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ze,ze,vt.__webglTexture,0,qt(b)):(ze===i.TEXTURE_2D||ze>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ze<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ze,ze,vt.__webglTexture,ot),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(U,b,Me){if(i.bindRenderbuffer(i.RENDERBUFFER,U),b.depthBuffer){let Ze=b.depthTexture,ze=Ze&&Ze.isDepthTexture?Ze.type:null,ot=_(b.stencilBuffer,ze),st=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;it(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(b),ot,b.width,b.height):Me?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(b),ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ot,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,U)}else{let Ze=b.textures;for(let ze=0;ze<Ze.length;ze++){let ot=Ze[ze],st=r.convert(ot.format,ot.colorSpace),Oe=r.convert(ot.type),Ue=w(ot.internalFormat,st,Oe,ot.normalized,ot.colorSpace);it(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(b),Ue,b.width,b.height):Me?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(b),Ue,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(U,b,Me){let Ze=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ze=n.get(b.depthTexture);ze.__renderTarget=b;let ot=Ze?b.depthTexture.image[0]:b.depthTexture.image;(!ze.__webglTexture||ot.width!==b.width||ot.height!==b.height)&&(ot.width=b.width,ot.height=b.height,b.depthTexture.needsUpdate=!0),Ze?F(b.depthTexture,0):C(b.depthTexture,0);let st=ze.__webglTexture,Oe=qt(b),Ue=Ze?i.TEXTURE_CUBE_MAP_POSITIVE_X+Me:i.TEXTURE_2D,lt=b.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ii)it(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Ue,st,0,Oe):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Ue,st,0);else if(b.depthTexture.format===Ni)it(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Ue,st,0,Oe):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Ue,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(U){let b=n.get(U),Me=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){let Ze=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Ze){let ze=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Ze.removeEventListener("dispose",ze)};Ze.addEventListener("dispose",ze),b.__depthDisposeCallback=ze}b.__boundDepthTexture=Ze}if(U.depthTexture&&!b.__autoAllocateDepthBuffer)if(Me)for(let Ze=0;Ze<6;Ze++)Ae(b.__webglFramebuffer[Ze],U,Ze);else U.texture.mipmaps.length>0?Ae(b.__webglFramebuffer[0],U,0):Ae(b.__webglFramebuffer,U,0);else if(Me){b.__webglDepthbuffer=[];for(let Ze=0;Ze<6;Ze++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Ze]),b.__webglDepthbuffer[Ze]===void 0)b.__webglDepthbuffer[Ze]=i.createRenderbuffer(),Fe(b.__webglDepthbuffer[Ze],U,!1);else{let ze=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[Ze];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,ot)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Fe(b.__webglDepthbuffer,U,!1);else{let ze=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,ot)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(U,b,Me){let Ze=n.get(U);b!==void 0&&me(Ze.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Me!==void 0&&tt(U)}function xt(U){let b=U.texture,Me=n.get(U),Ze=n.get(b);U.addEventListener("dispose",re),z(U);let ze=U.textures,ot=U.isWebGLCubeRenderTarget===!0,st=ze.length>1;if(st||(Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture()),Ze.__version=b.version,o.memory.textures++),ot){Me.__webglFramebuffer=[];for(let Oe=0;Oe<6;Oe++)if(b.mipmaps.length>0){Me.__webglFramebuffer[Oe]=[];for(let Ue=0;Ue<b.mipmaps.length;Ue++)Me.__webglFramebuffer[Oe][Ue]=i.createFramebuffer()}else Me.__webglFramebuffer[Oe]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Me.__webglFramebuffer=[];for(let Oe=0;Oe<b.mipmaps.length;Oe++)Me.__webglFramebuffer[Oe]=i.createFramebuffer()}else Me.__webglFramebuffer=i.createFramebuffer();if(st)for(let Oe=0,Ue=ze.length;Oe<Ue;Oe++){let lt=n.get(ze[Oe]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&it(U)===!1){Me.__webglMultisampledFramebuffer=i.createFramebuffer(),Me.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer);for(let Oe=0;Oe<ze.length;Oe++){let Ue=ze[Oe];Me.__webglColorRenderbuffer[Oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Me.__webglColorRenderbuffer[Oe]);let lt=r.convert(Ue.format,Ue.colorSpace),vt=r.convert(Ue.type),q=w(Ue.internalFormat,lt,vt,Ue.normalized,Ue.colorSpace,U.isXRRenderTarget===!0),Re=qt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,q,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Me.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(Me.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){t.bindTexture(i.TEXTURE_CUBE_MAP,Ze.__webglTexture),oe(i.TEXTURE_CUBE_MAP,b);for(let Oe=0;Oe<6;Oe++)if(b.mipmaps.length>0)for(let Ue=0;Ue<b.mipmaps.length;Ue++)me(Me.__webglFramebuffer[Oe][Ue],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ue);else me(Me.__webglFramebuffer[Oe],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0);E(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(st){for(let Oe=0,Ue=ze.length;Oe<Ue;Oe++){let lt=ze[Oe],vt=n.get(lt),q=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(q=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,vt.__webglTexture),oe(q,lt),me(Me.__webglFramebuffer,U,lt,i.COLOR_ATTACHMENT0+Oe,q,0),E(lt)&&M(q)}t.unbindTexture()}else{let Oe=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Oe=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Oe,Ze.__webglTexture),oe(Oe,b),b.mipmaps.length>0)for(let Ue=0;Ue<b.mipmaps.length;Ue++)me(Me.__webglFramebuffer[Ue],U,b,i.COLOR_ATTACHMENT0,Oe,Ue);else me(Me.__webglFramebuffer,U,b,i.COLOR_ATTACHMENT0,Oe,0);E(b)?M(Oe):b.mipmaps.length>0&&i.texParameteri(Oe,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&tt(U)}function K(U){let b=U.textures;for(let Me=0,Ze=b.length;Me<Ze;Me++){let ze=b[Me];if(E(ze)&&ze.mipmapsAutoUpdate===!0){let ot=I(U),st=n.get(ze).__webglTexture;t.bindTexture(ot,st),M(ot),t.unbindTexture()}}}let Pt=[];function Rt(U){if(U.samples>0){if(it(U)===!1){let b=U.textures,Me=U.width,Ze=U.height,ze=i.COLOR_BUFFER_BIT,ot=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(U),Oe=b.length>1;if(Oe)for(let lt=0;lt<b.length;lt++)t.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let lt=0;lt<b.length;lt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ze|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ze|=i.STENCIL_BUFFER_BIT)),Oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[lt]);let vt=n.get(b[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,Me,Ze,0,0,Me,Ze,ze,i.NEAREST),l===!0&&(Pt.length=0,Pt.push(i.COLOR_ATTACHMENT0+lt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Pt.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Oe)for(let lt=0;lt<b.length;lt++){t.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,st.__webglColorRenderbuffer[lt]);let vt=n.get(b[lt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,vt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let b=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function qt(U){return Math.min(s.maxSamples,U.samples)}function it(U){let b=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Zt(U){let b=o.render.frame;h.get(U)!==b&&(h.set(U,b),U.update())}function At(U,b){let Me=U.colorSpace,Ze=U.format,ze=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Me!==Dr&&Me!==Mi&&(sn.getTransfer(Me)===fn?(Ze!==vi||ze!==ti)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",Me)),b}function Ct(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=we,this.resetTextureUnits=Y,this.getTextureUnits=he,this.setTextureUnits=ne,this.setTexture2D=C,this.setTexture2DArray=T,this.setTexture3D=N,this.setTextureCube=F,this.rebindTextures=ut,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=me,this.useMultisampledRTT=it,this.dispose=be}function E_(i,e){function t(n,s=Mi){let r,o=sn.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fc)return i.BYTE;if(n===Oc)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===Gc)return i.ALPHA;if(n===kc)return i.RGB;if(n===vi)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Wa)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===us)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===mo||n===go||n===_o||n===xo)if(o===fn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ja||n===$a||n===Ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===ja||n===el||n===tl||n===nl||n===yo||n===il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qa||n===ja)return o===fn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tl)return r.COMPRESSED_R11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yo)return r.COMPRESSED_RG11_EAC;if(n===il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===yl||n===vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return o===fn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ml||n===Sl||n===vo||n===bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ui({vertexShader:R_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,S=typeof XRWebGLBinding<"u",g=new ah,p={},v=t.getContextAttributes(),E=null,M=null,I=[],w=[],_=new je,A=null,z=null,P=new Zn;P.viewport=new _n;let te=new Zn;te.viewport=new _n;let re=[P,te],se=new za,pe=null,be=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let C=I[O];return C===void 0&&(C=new nr,I[O]=C),C.getTargetRaySpace()},this.getControllerGrip=function(O){let C=I[O];return C===void 0&&(C=new nr,I[O]=C),C.getGripSpace()},this.getHand=function(O){let C=I[O];return C===void 0&&(C=new nr,I[O]=C),C.getHandSpace()};function Te(O){let C=w.indexOf(O.inputSource);if(C===-1)return;let T=I[C];T!==void 0&&(T.update(O.inputSource,O.frame,c||o),T.dispatchEvent({type:O.type,data:O.inputSource}))}function ye(){s.removeEventListener("select",Te),s.removeEventListener("selectstart",Te),s.removeEventListener("selectend",Te),s.removeEventListener("squeeze",Te),s.removeEventListener("squeezestart",Te),s.removeEventListener("squeezeend",Te),s.removeEventListener("end",ye),s.removeEventListener("inputsourceschange",Ee);for(let O=0;O<I.length;O++){let C=w[O];C!==null&&(w[O]=null,I[O].disconnect(C))}pe=null,be=null,g.reset();for(let O in p)delete p[O];if(e.setRenderTarget(E),d=null,f=null,u=null,s=null,M=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(_.width,_.height,!1),z!==null){let O=z.camera;O.fov=z.fov,O.zoom=z.zoom,O.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Te),s.addEventListener("selectstart",Te),s.addEventListener("selectend",Te),s.addEventListener("squeeze",Te),s.addEventListener("squeezestart",Te),s.addEventListener("squeezeend",Te),s.addEventListener("end",ye),s.addEventListener("inputsourceschange",Ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let T=null,N=null,F=null;v.depth&&(F=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,T=v.stencil?Ni:Ii,N=v.stencil?Rs:xi);let j={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(j),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new ri(f.textureWidth,f.textureHeight,{format:vi,type:ti,depthTexture:new qi(f.textureWidth,f.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,T),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let T={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,T),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ri(d.framebufferWidth,d.framebufferHeight,{format:vi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Ee(O){for(let C=0;C<O.removed.length;C++){let T=O.removed[C],N=w.indexOf(T);N>=0&&(w[N]=null,I[N].disconnect(T))}for(let C=0;C<O.added.length;C++){let T=O.added[C],N=w.indexOf(T);if(N===-1){for(let j=0;j<I.length;j++)if(j>=w.length){w.push(T),N=j;break}else if(w[j]===null){w[j]=T,N=j;break}if(N===-1)break}let F=I[N];F&&F.connect(T)}}function R(O,C){C===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(C.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let C=O.near,T=O.far;g.texture!==null&&(g.depthNear>0&&(C=g.depthNear),g.depthFar>0&&(T=g.depthFar)),se.near=te.near=P.near=C,se.far=te.far=P.far=T,(pe!==se.near||be!==se.far)&&(s.updateRenderState({depthNear:se.near,depthFar:se.far}),pe=se.near,be=se.far),se.layers.mask=O.layers.mask|6,P.layers.mask=se.layers.mask&-5,te.layers.mask=se.layers.mask&-3;let N=O.parent,F=se.cameras;R(se,N);for(let j=0;j<F.length;j++)R(F[j],N);se.projectionMatrix.copy(P.projectionMatrix),se.projectionMatrixInverse.copy(P.projectionMatrixInverse),z===null&&O.isPerspectiveCamera&&(z={camera:O,fov:O.fov,zoom:O.zoom}),Y(O,se,N)};function Y(O,C,T){T===null?O.matrix.copy(C.matrixWorld):(O.matrix.copy(T.matrixWorld),O.matrix.invert(),O.matrix.multiply(C.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ma*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return se},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(se)},this.getCameraTexture=function(O){return p[O]};let he=null;function ne(O,C){if(h=C.getViewerPose(c||o),m=C,h!==null){let T=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let N=!1;T.length!==se.cameras.length&&(se.cameras.length=0,N=!0);for(let ve=0;ve<T.length;ve++){let oe=T[ve],Se=null;if(d!==null)Se=d.getViewport(oe);else{let ae=u.getViewSubImage(f,oe);Se=ae.viewport,ve===0&&(e.setRenderTargetTextures(M,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(M))}let ee=re[ve];ee===void 0&&(ee=new Zn,ee.layers.enable(ve),ee.viewport=new _n,re[ve]=ee),ee.matrix.fromArray(oe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(oe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Se.x,Se.y,Se.width,Se.height),ve===0&&(se.matrix.copy(ee.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale)),N===!0&&se.cameras.push(ee)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let ve=u.getDepthInformation(T[0]);ve&&ve.isValid&&ve.texture&&g.init(ve,s.renderState)}if(F&&F.includes("camera-access")&&S){e.state.unbindTexture(),u=n.getBinding();for(let ve=0;ve<T.length;ve++){let oe=T[ve].camera;if(oe){let Se=p[oe];Se||(Se=new Xr,p[oe]=Se);let ee=u.getCameraImage(oe);Se.sourceTexture=ee}}}}for(let T=0;T<I.length;T++){let N=w[T],F=I[T];N!==null&&F!==void 0&&F.update(N,C,c||o)}he&&he(O,C),C.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:C}),m=null}let we=new uf;we.setAnimationLoop(ne),this.setAnimationLoop=function(O){he=O},this.dispose=function(){}}},I_=new Xt,Mf=new Vt;Mf.set(-1,0,0,0,1,0,0,0,1);function P_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,E,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),S(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===En&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===En&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),E=v.envMap,M=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Mf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function S(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L_(i,e,t,n){let s={},r={};function o(v,E){let M=E.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,E){let M=s[v.id];M===void 0&&(m(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let I=E.program;n.updateUBOMapping(v,I);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let E=i.createBuffer(),M=v.__size,I=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,I),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],M=v.uniforms,I=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,_=M.length;w<_;w++){let A=M[w];if(Array.isArray(A))for(let z=0,P=A.length;z<P;z++)h(A[z],w,z,I);else h(A,w,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,M,I){if(f(v,E,M,I)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let A=0;for(let z=0;z<_.length;z++){let P=_[z],te=S(P,!0);u(P,v.__data,A),A+=te.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function f(v,E,M,I){let w=v.value,_=E+"_"+M;if(Array.isArray(w)){I[_]===void 0&&(I[_]=[]);let A=I[_],z=!1;for(let P=0;P<w.length;P++)d(w[P],A,P)===!0&&(z=!0);return z}return d(w,I,_)}function d(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let I=E[M];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function m(v){let E=v.uniforms,M=0,I=16;for(let _=0,A=E.length;_<A;_++){let z=Array.isArray(E[_])?E[_]:[E[_]];for(let P=0,te=z.length;P<te;P++){let re=z[P],se=Array.isArray(re.value)?re.value:[re.value],pe=Array.isArray(E[_])||Array.isArray(re.value),be=M;for(let ye=0,Ee=se.length;ye<Ee;ye++){let R=se[ye],Y=S(R,pe),he=M%I,ne=he%Y.boundary,we=he+ne;M+=ne,we!==0&&I-we<Y.storage&&(M+=I-we),ye===0&&(be=M),M+=Y.storage}let Te=re.type==="int"?Int32Array:re.type==="uint"?Uint32Array:Float32Array;re.__data=new Te((M-be)/Float32Array.BYTES_PER_ELEMENT),re.__offset=be}}let w=M%I;return w>0&&(M+=I-w),v.__size=M,v.__cache={},this}function S(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let E=v.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var D_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function N_(){return Ui===null&&(Ui=new Vr(D_,16,16,us,yi),Ui.name="DFG_LUT",Ui.minFilter=Jn,Ui.magFilter=Jn,Ui.wrapS=Ei,Ui.wrapT=Ei,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Ll=class{constructor(e={}){let{canvas:t=Ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ti}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let S=d,g=new Set([Ya,qa,Xa]),p=new Set([ti,xi,gr,Rs,Va,Ha]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,w=null,_=[],A=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,te=!1,re=null,se=null,pe=null,be=null;this._outputColorSpace=Gn;let Te=0,ye=0,Ee=null,R=-1,Y=null,he=new _n,ne=new _n,we=null,O=new Ot(0),C=0,T=t.width,N=t.height,F=1,j=null,le=null,ve=new _n(0,0,T,N),oe=new _n(0,0,T,N),Se=!1,ee=new ts,ae=new ya,$=!1,_e=!1,me=new Xt,Fe=new J,Ae=new _n,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function xt(){return Ee===null?F:1}let K=n;function Pt(y,V){return t.getContext(y,V)}let Rt,qt,it,Zt,At,Ct,U,b,Me,Ze,ze,ot,st,Oe,Ue,lt,vt,q,Re,Xe,rt,ht,ft;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Gt,!1),t.addEventListener("webglcontextrestored",Tt,!1),t.addEventListener("webglcontextcreationerror",dt,!1),K===null){let V="webgl2";if(K=Pt(V,y),K===null)throw Pt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(y){throw t.removeEventListener("webglcontextlost",Gt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),Bt("WebGLRenderer: "+y.message),y}function Nt(){Rt=new X0(K),Rt.init(),rt=new E_(K,Rt),qt=new N0(K,Rt,e,rt),it=new w_(K,Rt),qt.reversedDepthBuffer&&f&&it.buffers.depth.setReversed(!0),se=K.createFramebuffer(),pe=K.createFramebuffer(),be=K.createFramebuffer(),Zt=new Z0(K),At=new u_,Ct=new A_(K,Rt,it,At,qt,rt,Zt),U=new W0(P),b=new Yd(K),ht=new L0(K,b),Me=new q0(K,b,Zt,ht),Ze=new $0(K,Me,b,ht,Zt),q=new J0(K,qt,Ct),Ue=new U0(At),ze=new h_(P,U,Rt,qt,ht,Ue),ot=new P_(P,At),st=new d_,Oe=new y_(Rt),vt=new P0(P,U,it,Ze,m,l),lt=new T_(P,Ze,qt),ft=new L_(K,Zt,qt,it),Re=new D0(K,Rt,Zt),Xe=new Y0(K,Rt,Zt),Zt.programs=ze.programs,P.capabilities=qt,P.extensions=Rt,P.properties=At,P.renderLists=st,P.shadowMap=lt,P.state=it,P.info=Zt}S!==ti&&(z=new Q0(S,t.width,t.height,a,s,r));let qe=new lh(P,K);this.xr=qe,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let y=Rt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Rt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(y){y===void 0||y===F||(F=y,this.setSize(T,N,!1))},this.getSize=function(y){return y.set(T,N)},this.setSize=function(y,V,xe=!0){if(qe.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}T=y,N=V,t.width=Math.floor(y*F),t.height=Math.floor(V*F),xe===!0&&(t.style.width=y+"px",t.style.height=V+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,y,V)},this.getDrawingBufferSize=function(y){return y.set(T*F,N*F).floor()},this.setDrawingBufferSize=function(y,V,xe){T=y,N=V,F=xe,t.width=Math.floor(y*xe),t.height=Math.floor(V*xe),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,y,V)},this.setEffects=function(y){if(S===ti){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let V=0;V<y.length;V++)if(y[V].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(he)},this.getViewport=function(y){return y.copy(ve)},this.setViewport=function(y,V,xe,ce){y.isVector4?ve.set(y.x,y.y,y.z,y.w):ve.set(y,V,xe,ce),it.viewport(he.copy(ve).multiplyScalar(xt()).round())},this.getScissor=function(y){return y.copy(oe)},this.setScissor=function(y,V,xe,ce){y.isVector4?oe.set(y.x,y.y,y.z,y.w):oe.set(y,V,xe,ce),it.scissor(ne.copy(oe).multiplyScalar(xt()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(y){it.setScissorTest(Se=y)},this.setOpaqueSort=function(y){j=y},this.setTransparentSort=function(y){le=y},this.getClearColor=function(y){return y.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(y=!0,V=!0,xe=!0){let ce=0;if(y){let de=!1;if(Ee!==null){let Ke=Ee.texture.format;de=g.has(Ke)}if(de){let Ke=Ee.texture.type,pt=p.has(Ke),Je=vt.getClearColor(),at=vt.getClearAlpha(),Et=Je.r,Dt=Je.g,Yt=Je.b;pt?(v[0]=Et,v[1]=Dt,v[2]=Yt,v[3]=at,K.clearBufferuiv(K.COLOR,0,v)):(E[0]=Et,E[1]=Dt,E[2]=Yt,E[3]=at,K.clearBufferiv(K.COLOR,0,E))}else ce|=K.COLOR_BUFFER_BIT}V&&(ce|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xe&&(ce|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&K.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),re=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Gt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),z!==null&&z.dispose(),vt.dispose(),st.dispose(),Oe.dispose(),Ct.dispose(),At.dispose(),U.dispose(),Ze.dispose(),Me.dispose(),ht.dispose(),ft.dispose(),ze.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",X),qe.removeEventListener("sessionend",k),ge.stop()};function Gt(y){y.preventDefault(),Fr("WebGLRenderer: Context Lost."),te=!0}function Tt(){Fr("WebGLRenderer: Context Restored."),te=!1;let y=Zt.autoReset,V=lt.enabled,xe=lt.autoUpdate,ce=lt.needsUpdate,de=lt.type;Nt(),Zt.autoReset=y,lt.enabled=V,lt.autoUpdate=xe,lt.needsUpdate=ce,lt.type=de}function dt(y){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Wt(y){let V=y.target;V.removeEventListener("dispose",Wt),xn(V)}function xn(y){qn(y),At.remove(y)}function qn(y){let V=At.get(y).programs;V!==void 0&&(V.forEach(function(xe){ze.releaseProgram(xe)}),(y.isShaderMaterial||y.isNodeMaterial)&&ze.releaseShaderCache(y))}this.renderBufferDirect=function(y,V,xe,ce,de,Ke){V===null&&(V=tt);let pt=de.isMesh&&de.matrixWorld.determinantAffine()<0,Je=We(y,V,xe,ce,de);it.setMaterial(ce,pt);let at=xe.index,Et=1;if(ce.wireframe===!0){if(at=Me.getWireframeAttribute(xe),at===void 0)return;Et=2}let Dt=xe.drawRange,Yt=xe.attributes.position,Mt=Dt.start*Et,$t=(Dt.start+Dt.count)*Et;Ke!==null&&(Mt=Math.max(Mt,Ke.start*Et),$t=Math.min($t,(Ke.start+Ke.count)*Et)),at!==null?(Mt=Math.max(Mt,0),$t=Math.min($t,at.count)):Yt!=null&&(Mt=Math.max(Mt,0),$t=Math.min($t,Yt.count));let gn=$t-Mt;if(gn<0||gn===1/0)return;ht.setup(de,ce,Je,xe,at);let un,cn=Re;if(at!==null&&(un=b.get(at),cn=Xe,cn.setIndex(un)),de.isMesh)ce.wireframe===!0?(it.setLineWidth(ce.wireframeLinewidth*xt()),cn.setMode(K.LINES)):cn.setMode(K.TRIANGLES);else if(de.isLine){let Cn=ce.linewidth;Cn===void 0&&(Cn=1),it.setLineWidth(Cn*xt()),de.isLineSegments?cn.setMode(K.LINES):de.isLineLoop?cn.setMode(K.LINE_LOOP):cn.setMode(K.LINE_STRIP)}else de.isPoints?cn.setMode(K.POINTS):de.isSprite&&cn.setMode(K.TRIANGLES);if(de.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))cn.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let Cn=de._multiDrawStarts,bt=de._multiDrawCounts,Sn=de._multiDrawCount,tn=at?b.get(at).bytesPerElement:1,Si=At.get(ce).currentProgram.getUniforms();for(let Dn=0;Dn<Sn;Dn++)Si.setValue(K,"_gl_DrawID",Dn),cn.render(Cn[Dn]/tn,bt[Dn])}else if(de.isInstancedMesh)cn.renderInstances(Mt,gn,de.count);else if(xe.isInstancedBufferGeometry){let Cn=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,bt=Math.min(xe.instanceCount,Cn);cn.renderInstances(Mt,gn,bt)}else cn.render(Mt,gn)};function D(y,V,xe,ce){re!==null&&y.isNodeMaterial&&re.setObject(ce,y),$===!0&&Ue.setState(y,xe,!1),y.transparent===!0&&y.side===Lt&&y.forceSinglePass===!1?(y.side=En,y.needsUpdate=!0,Ge(y,V,ce),y.side=ls,y.needsUpdate=!0,Ge(y,V,ce),y.side=Lt):Ge(y,V,ce)}this.compile=function(y,V,xe=null){xe===null&&(xe=y),re!==null&&re.renderStart(y,V,xe),w=Oe.get(xe),w.init(V),A.push(w),xe.traverseVisible(function(de){de.isLight&&de.layers.test(V.layers)&&(w.pushLight(de),de.castShadow&&w.pushShadow(de))}),y!==xe&&y.traverseVisible(function(de){de.isLight&&de.layers.test(V.layers)&&(w.pushLight(de),de.castShadow&&w.pushShadow(de))}),w.setupLights(),re!==null&&re.updateLights(w.state.lightsArray),_e=this.localClippingEnabled,$=Ue.init(this.clippingPlanes,_e),$===!0&&Ue.setGlobalState(this.clippingPlanes,V),re!==null&&lt.render(w.state.shadowsArray,xe,V);let ce=new Set;return y.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let Ke=de.material;if(Ke)if(Array.isArray(Ke))for(let pt=0;pt<Ke.length;pt++){let Je=Ke[pt];D(Je,xe,V,de),ce.add(Je)}else D(Ke,xe,V,de),ce.add(Ke)}),w=A.pop(),re!==null&&re.renderEnd(),ce},this.compileAsync=function(y,V,xe=null){let ce=this.compile(y,V,xe);return new Promise(de=>{function Ke(){if(ce.forEach(function(pt){let at=At.get(pt).currentProgram;(at===void 0||at.isReady())&&ce.delete(pt)}),ce.size===0){de(y);return}setTimeout(Ke,10)}Rt.get("KHR_parallel_shader_compile")!==null?Ke():setTimeout(Ke,10)})};let B=null;function H(y){B&&B(y)}function X(){ge.stop()}function k(){ge.start()}let ge=new uf;ge.setAnimationLoop(H),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(y){B=y,qe.setAnimationLoop(y),y===null?ge.stop():ge.start()},qe.addEventListener("sessionstart",X),qe.addEventListener("sessionend",k),this.render=function(y,V){if(V!==void 0&&V.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(te===!0)return;re!==null&&re.renderStart(y,V);let xe=qe.enabled===!0&&qe.isPresenting===!0,ce=z!==null&&(Ee===null||xe)&&z.begin(P,Ee);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(V),V=qe.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,V,Ee),w=Oe.get(y,A.length),w.init(V),w.state.textureUnits=Ct.getTextureUnits(),A.push(w),me.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ae.setFromArrayCamera(V):ee.setFromProjectionMatrix(me,ci,V.reversedDepth),_e=this.localClippingEnabled,$=Ue.init(this.clippingPlanes,_e),I=st.get(y,_.length),I.init(),_.push(I),this.info.render.frame++,qe.enabled===!0&&qe.isPresenting===!0){let pt=P.xr.getDepthSensingMesh();pt!==null&&Be(pt,V,-1/0,P.sortObjects)}Be(y,V,0,P.sortObjects),I.finish(),re!==null&&re.updateLights(w.state.lightsArray),P.sortObjects===!0&&I.sort(j,le),ut=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,ut&&vt.addToRenderList(I,y),this.info.autoReset===!0&&this.info.reset(),$===!0&&Ue.beginShadows();let de=w.state.shadowsArray;if(lt.render(de,y,V),$===!0&&Ue.endShadows(),(ce&&z.hasRenderPass())===!1){let pt=I.opaque,Je=I.transmissive;if(w.setupLights(),V.isArrayCamera){let at=V.cameras;if(Je.length>0)for(let Et=0,Dt=at.length;Et<Dt;Et++){let Yt=at[Et];$e(pt,Je,y,Yt)}ut&&vt.render(y);for(let Et=0,Dt=at.length;Et<Dt;Et++){let Yt=at[Et];Z(I,y,Yt,Yt.viewport)}}else Je.length>0&&$e(pt,Je,y,V),ut&&vt.render(y),Z(I,y,V)}Ee!==null&&ye===0&&(Ct.updateMultisampleRenderTarget(Ee),Ct.updateRenderTargetMipmap(Ee)),ce&&z.end(P),y.isScene===!0&&y.onAfterRender(P,y,V),ht.resetDefaultState(),R=-1,Y=null,A.pop(),A.length>0?(w=A[A.length-1],Ct.setTextureUnits(w.state.textureUnits),$===!0&&Ue.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?I=_[_.length-1]:I=null,re!==null&&re.renderEnd()};function Be(y,V,xe,ce){if(y.visible===!1)return;if(y.layers.test(V.layers)){if(y.isGroup)xe=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(V);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let pt=V.isArrayCamera?ae:ee;if(!y.frustumCulled||y.intersectsFrustum(pt)){ce&&Ae.setFromMatrixPosition(y.matrixWorld).applyMatrix4(me);let Je=Ze.update(y),at=y.material;at.visible&&I.push(y,Je,at,xe,Ae.z,null,V)}}else if(y.isMesh||y.isLine||y.isPoints){let pt=V.isArrayCamera?ae:ee;if(!y.frustumCulled||y.intersectsFrustum(pt)){let Je=Ze.update(y),at=y.material;if(ce&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ae.copy(y.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),Ae.copy(Je.boundingSphere.center)),Ae.applyMatrix4(y.matrixWorld).applyMatrix4(me)),Array.isArray(at)){let Et=Je.groups;for(let Dt=0,Yt=Et.length;Dt<Yt;Dt++){let Mt=Et[Dt],$t=at[Mt.materialIndex];$t&&$t.visible&&I.push(y,Je,$t,xe,Ae.z,Mt,V)}}else at.visible&&I.push(y,Je,at,xe,Ae.z,null,V)}}}let Ke=y.children;for(let pt=0,Je=Ke.length;pt<Je;pt++)Be(Ke[pt],V,xe,ce)}function Z(y,V,xe,ce){let{opaque:de,transmissive:Ke,transparent:pt}=y;w.setupLightsView(xe),$===!0&&Ue.setGlobalState(P.clippingPlanes,xe),ce&&it.viewport(he.copy(ce)),de.length>0&&Ie(de,V,xe),Ke.length>0&&Ie(Ke,V,xe),pt.length>0&&Ie(pt,V,xe),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function $e(y,V,xe,ce){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ce.id]===void 0){let Mt=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ce.id]=new ri(1,1,{generateMipmaps:!0,type:Mt?yi:ti,minFilter:Es,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sn.workingColorSpace})}let Ke=w.state.transmissionRenderTarget[ce.id],pt=ce.viewport||he;Ke.setSize(pt.z*P.transmissionResolutionScale,pt.w*P.transmissionResolutionScale);let Je=P.getRenderTarget(),at=P.getActiveCubeFace(),Et=P.getActiveMipmapLevel();P.setRenderTarget(Ke),P.getClearColor(O),C=P.getClearAlpha(),C<1&&P.setClearColor(16777215,.5),P.clear(),ut&&vt.render(xe);let Dt=P.toneMapping;P.toneMapping=Di;let Yt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),w.setupLightsView(ce),$===!0&&Ue.setGlobalState(P.clippingPlanes,ce),Ie(y,xe,ce),Ct.updateMultisampleRenderTarget(Ke),Ct.updateRenderTargetMipmap(Ke),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let $t=0,gn=V.length;$t<gn;$t++){let un=V[$t],{object:cn,geometry:Cn,material:bt,group:Sn}=un;if(bt.side===Lt&&cn.layers.test(ce.layers)){let tn=bt.side;bt.side=En,bt.needsUpdate=!0,Pe(cn,xe,ce,Cn,bt,Sn),bt.side=tn,bt.needsUpdate=!0,Mt=!0}}Mt===!0&&(Ct.updateMultisampleRenderTarget(Ke),Ct.updateRenderTargetMipmap(Ke))}P.setRenderTarget(Je,at,Et),P.setClearColor(O,C),Yt!==void 0&&(ce.viewport=Yt),P.toneMapping=Dt}function Ie(y,V,xe){let ce=V.isScene===!0?V.overrideMaterial:null;for(let de=0,Ke=y.length;de<Ke;de++){let pt=y[de],{object:Je,geometry:at,group:Et}=pt,Dt=pt.material;Dt.allowOverride===!0&&ce!==null&&(Dt=ce),Je.layers.test(xe.layers)&&Pe(Je,V,xe,at,Dt,Et)}}function Pe(y,V,xe,ce,de,Ke){re!==null&&de.isNodeMaterial&&re.setObject(y,de),y.onBeforeRender(P,V,xe,ce,de,Ke),y.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),de.onBeforeRender(P,V,xe,ce,y,Ke),de.transparent===!0&&de.side===Lt&&de.forceSinglePass===!1?(de.side=En,de.needsUpdate=!0,P.renderBufferDirect(xe,V,ce,de,y,Ke),de.side=ls,de.needsUpdate=!0,P.renderBufferDirect(xe,V,ce,de,y,Ke),de.side=Lt):P.renderBufferDirect(xe,V,ce,de,y,Ke),y.onAfterRender(P,V,xe,ce,de,Ke)}function nt(y){let V=0;for(let xe of y)xe.texture!==null&&V++;return V}function Ge(y,V,xe){V.isScene!==!0&&(V=tt);let ce=At.get(y),de=w.state.lights,Ke=w.state.shadowsArray,pt=de.state.version,Je=ze.getParameters(y,de.state,Ke,V,xe,w.state.lightProbeGridArray),at=ze.getProgramCacheKey(Je),Et=ce.programs;ce.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?V.environment:null,ce.fog=V.fog;let Dt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;ce.envMap=U.get(y.envMap||ce.environment,Dt),ce.envMapRotation=ce.environment!==null&&y.envMap===null?V.environmentRotation:y.envMapRotation,Et===void 0&&(y.addEventListener("dispose",Wt),Et=new Map,ce.programs=Et,ce.programVariants=new Map);let Yt=Et.get(at);if(Yt!==void 0){if(ce.currentProgram===Yt&&ce.lightsStateVersion===pt)return ct(y,Je),Yt}else Je.uniforms=ze.getUniforms(y),re!==null&&y.isNodeMaterial&&re.build(y,xe,Je),y.onBeforeCompile(Je,P),Yt=ze.acquireProgram(Je,at),Et.set(at,Yt),ce.uniforms=Je.uniforms;let Mt=ce.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Mt.clippingPlanes=Ue.uniform),ct(y,Je),ce.needsLights=Jt(y),ce.lightsStateVersion=pt,ce.needsLights&&(Mt.ambientLightColor.value=de.state.ambient,Mt.sunLights.value=de.state.sun,Mt.sunLightShadows.value=de.state.sunShadow,Mt.directionalLights.value=de.state.directional,Mt.directionalLightShadows.value=de.state.directionalShadow,Mt.spotLights.value=de.state.spot,Mt.spotLightShadows.value=de.state.spotShadow,Mt.rectAreaLights.value=de.state.rectArea,Mt.ltc_1.value=de.state.rectAreaLTC1,Mt.ltc_2.value=de.state.rectAreaLTC2,Mt.pointLights.value=de.state.point,Mt.pointLightShadows.value=de.state.pointShadow,Mt.hemisphereLights.value=de.state.hemi,Mt.sunShadowMatrix.value=de.state.sunShadowMatrix,Mt.sunShadowCascade.value=de.state.sunShadowCascade,Mt.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Mt.spotLightMatrix.value=de.state.spotLightMatrix,Mt.spotLightMap.value=de.state.spotLightMap,Mt.pointShadowMatrix.value=de.state.pointShadowMatrix),ce.numLightProbeGrids=nt(w.state.lightProbeGridArray),ce.currentProgram=Yt,ce.uniformsList=null,Yt}function ke(y,V,xe,ce,de){let Ke=At.get(y),pt=Ke.currentProgram.id+","+ce+","+de,Je=Ke.programVariants.get(pt);return Je===void 0?(Je=Ge(y,V,xe),Ke.programVariants.set(pt,Je)):(Ke.currentProgram=Je,Ke.uniformsList=null,Ke.outputColorSpace=ce,Ke.toneMapping=de),Je}function Ve(y){if(y.uniformsList===null){let V=y.currentProgram.getUniforms();y.uniformsList=_r.seqWithValue(V.seq,y.uniforms)}return y.uniformsList}function ct(y,V){let xe=At.get(y);xe.outputColorSpace=V.outputColorSpace,xe.batching=V.batching,xe.batchingColor=V.batchingColor,xe.instancing=V.instancing,xe.instancingColor=V.instancingColor,xe.instancingMorph=V.instancingMorph,xe.skinning=V.skinning,xe.morphTargets=V.morphTargets,xe.morphNormals=V.morphNormals,xe.morphColors=V.morphColors,xe.morphTargetsCount=V.morphTargetsCount,xe.numClippingPlanes=V.numClippingPlanes,xe.numIntersection=V.numClipIntersection,xe.vertexAlphas=V.vertexAlphas,xe.vertexTangents=V.vertexTangents,xe.toneMapping=V.toneMapping}function We(y,V,xe,ce,de){V.isScene!==!0&&(V=tt),Ct.resetTextureUnits();let Ke=V.fog,pt=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial?V.environment:null,Je=Ee===null?P.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:sn.workingColorSpace,at=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial&&!ce.envMap||ce.isMeshPhongMaterial&&!ce.envMap,Et=U.get(ce.envMap||pt,at),Dt=ce.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,Yt=!!xe.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Mt=!!xe.morphAttributes.position,$t=!!xe.morphAttributes.normal,gn=!!xe.morphAttributes.color,un=Di;ce.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(un=P.toneMapping);let cn=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,Cn=cn!==void 0?cn.length:0,bt=At.get(ce),Sn=w.state.lights;if($===!0&&(_e===!0||y!==Y)){let mn=y===Y&&ce.id===R;Ue.setState(ce,y,mn)}let tn=!1,Si=!1;ce.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==Sn.state.version||de.isBatchedMesh&&bt.batching===!1||!de.isBatchedMesh&&bt.batching===!0||de.isBatchedMesh&&bt.batchingColor===!0&&de._colorsTexture===null||de.isBatchedMesh&&bt.batchingColor===!1&&de._colorsTexture!==null||de.isInstancedMesh&&bt.instancing===!1||!de.isInstancedMesh&&bt.instancing===!0||de.isSkinnedMesh&&bt.skinning===!1||!de.isSkinnedMesh&&bt.skinning===!0||de.isInstancedMesh&&bt.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&bt.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&bt.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&bt.instancingMorph===!1&&de.morphTexture!==null||bt.envMap!==Et||ce.fog===!0&&bt.fog!==Ke||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Ue.numPlanes||bt.numIntersection!==Ue.numIntersection)||bt.vertexAlphas!==Dt||bt.vertexTangents!==Yt||bt.morphTargets!==Mt||bt.morphNormals!==$t||bt.morphColors!==gn||bt.morphTargetsCount!==Cn||bt.numLightProbeGrids!==nt(w.state.lightProbeGridArray)?tn=!0:(bt.outputColorSpace!==Je||bt.toneMapping!==un)&&(Si=!0):(tn=!0,bt.__version=ce.version);let Dn=bt.currentProgram;(tn===!0||Si===!0)&&(Dn=Si===!0?ke(ce,V,de,Je,un):Ge(ce,V,de),re&&ce.isNodeMaterial&&re.onUpdateProgram(ce,Dn,bt));let bi=!1,jt=!1,Ti=!1,nn=Dn.getUniforms(),In=bt.uniforms;if(it.useProgram(Dn.program)&&(bi=!0,jt=!0,Ti=!0),ce.id!==R&&(R=ce.id,jt=!0),bi||Y!==y){it.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),nn.setValue(K,"projectionMatrix",y.projectionMatrix),nn.setValue(K,"viewMatrix",y.matrixWorldInverse);let Rn=nn.map.cameraPosition;Rn!==void 0&&Rn.setValue(K,Fe.setFromMatrixPosition(y.matrixWorld)),qt.logarithmicDepthBuffer&&nn.setValue(K,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&nn.setValue(K,"isOrthographic",y.isOrthographicCamera===!0),Y!==y&&(Y=y,jt=!0,Ti=!0)}if(bt.needsLights&&(Sn.state.sunShadowMap.length>0&&nn.setValue(K,"sunShadowMap",Sn.state.sunShadowMap,Ct),Sn.state.directionalShadowMap.length>0&&nn.setValue(K,"directionalShadowMap",Sn.state.directionalShadowMap,Ct),Sn.state.spotShadowMap.length>0&&nn.setValue(K,"spotShadowMap",Sn.state.spotShadowMap,Ct),Sn.state.pointShadowMap.length>0&&nn.setValue(K,"pointShadowMap",Sn.state.pointShadowMap,Ct)),de.isSkinnedMesh){nn.setOptional(K,de,"bindMatrix"),nn.setOptional(K,de,"bindMatrixInverse");let mn=de.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),nn.setValue(K,"boneTexture",mn.boneTexture,Ct))}de.isBatchedMesh&&(nn.setOptional(K,de,"batchingTexture"),nn.setValue(K,"batchingTexture",de._matricesTexture,Ct),nn.setOptional(K,de,"batchingIdTexture"),nn.setValue(K,"batchingIdTexture",de._indirectTexture,Ct),nn.setOptional(K,de,"batchingColorTexture"),de._colorsTexture!==null&&nn.setValue(K,"batchingColorTexture",de._colorsTexture,Ct));let ei=xe.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&q.update(de,xe,Dn),(jt||bt.receiveShadow!==de.receiveShadow)&&(bt.receiveShadow=de.receiveShadow,nn.setValue(K,"receiveShadow",de.receiveShadow)),(ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial)&&ce.envMap===null&&V.environment!==null&&(In.envMapIntensity.value=V.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=N_()),jt){if(nn.setValue(K,"toneMappingExposure",P.toneMappingExposure),bt.needsLights&&gt(In,Ti),Ke&&ce.fog===!0&&ot.refreshFogUniforms(In,Ke),ot.refreshMaterialUniforms(In,ce,F,N,w.state.transmissionRenderTarget[y.id]),bt.needsLights&&bt.numLightProbeGrids>0){let mn=M,Rn=0;for(let Vn of w.state.lightProbeGridArray)Vn.texture!==null&&(mn.textures[Rn]=Vn.texture,mn.min[Rn]=Vn.boundingBox.min,mn.max[Rn]=Vn.boundingBox.max,mn.resolution[Rn]=Vn.resolution,mn.intensity[Rn]=Vn.intensity,Rn++);for(let Vn in mn)mn[Vn].length=Rn;In.probesSH.value=mn.textures,In.probesMin.value=mn.min,In.probesMax.value=mn.max,In.probesResolution.value=mn.resolution,In.probesIntensity.value=mn.intensity}_r.upload(K,Ve(bt),In,Ct)}if(ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(_r.upload(K,Ve(bt),In,Ct),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&nn.setValue(K,"center",de.center),nn.setValue(K,"modelViewMatrix",de.modelViewMatrix),nn.setValue(K,"normalMatrix",de.normalMatrix),nn.setValue(K,"modelMatrix",de.matrixWorld),ce.uniformsGroups!==void 0){let mn=ce.uniformsGroups;for(let Rn=0,Vn=mn.length;Rn<Vn;Rn++){let To=mn[Rn];ft.update(To,Dn),ft.bind(To,Dn)}}return Dn}function gt(y,V){y.ambientLightColor.needsUpdate=V,y.sunLights.needsUpdate=V,y.sunLightShadows.needsUpdate=V,y.directionalLights.needsUpdate=V,y.directionalLightShadows.needsUpdate=V,y.pointLights.needsUpdate=V,y.pointLightShadows.needsUpdate=V,y.spotLights.needsUpdate=V,y.spotLightShadows.needsUpdate=V,y.rectAreaLights.needsUpdate=V,y.hemisphereLights.needsUpdate=V}function Jt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Te},this.getActiveMipmapLevel=function(){return ye},this.getRenderTarget=function(){return Ee},this.setRenderTargetTextures=function(y,V,xe){let ce=At.get(y);ce.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),At.get(y.texture).__webglTexture=V,At.get(y.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:xe,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,V){let xe=At.get(y);xe.__webglFramebuffer=V,xe.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(y,V=0,xe=0){Ee=y,Te=V,ye=xe;let ce=null,de=!1,Ke=!1;if(y){let Je=At.get(y);if(Je.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(K.FRAMEBUFFER,Je.__webglFramebuffer),he.copy(y.viewport),ne.copy(y.scissor),we=y.scissorTest,it.viewport(he),it.scissor(ne),it.setScissorTest(we),R=-1;return}else if(Je.__webglFramebuffer===void 0)Ct.setupRenderTarget(y);else if(Je.__hasExternalTextures)Ct.rebindTextures(y,At.get(y.texture).__webglTexture,At.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Dt=y.depthTexture;if(Je.__boundDepthTexture!==Dt){if(Dt!==null&&At.has(Dt)&&(y.width!==Dt.image.width||y.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(y)}}let at=y.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Ke=!0);let Et=At.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Et[V])?ce=Et[V][xe]:ce=Et[V],de=!0):y.samples>0&&Ct.useMultisampledRTT(y)===!1?ce=At.get(y).__webglMultisampledFramebuffer:Array.isArray(Et)?ce=Et[xe]:ce=Et,he.copy(y.viewport),ne.copy(y.scissor),we=y.scissorTest}else he.copy(ve).multiplyScalar(F).round(),ne.copy(oe).multiplyScalar(F).round(),we=Se;if(xe!==0&&(ce=se),it.bindFramebuffer(K.FRAMEBUFFER,ce)&&it.drawBuffers(y,ce),it.viewport(he),it.scissor(ne),it.setScissorTest(we),de){let Je=At.get(y.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+V,Je.__webglTexture,xe)}else if(Ke){let Je=V;for(let at=0;at<y.textures.length;at++){let Et=At.get(y.textures[at]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+at,Et.__webglTexture,xe,Je)}}else if(y!==null&&xe!==0){let Je=At.get(y.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Je.__webglTexture,xe)}R=-1};function He(y){let V=At.get(y);return(V.__readFormat!==y.format||V.__readType!==y.type)&&(V.__readFormat=y.format,V.__readType=y.type,V.__formatReadable=qt.textureFormatReadable(y.format),V.__typeReadable=qt.textureTypeReadable(y.type)),V}this.readRenderTargetPixels=function(y,V,xe,ce,de,Ke,pt,Je=0){if(!(y&&y.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=At.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pt!==void 0&&(at=at[pt]),Array.isArray(at)&&(at=at[0]),at){let Et=it.getBoundFramebuffer(K.READ_FRAMEBUFFER);it.bindFramebuffer(K.READ_FRAMEBUFFER,at);try{let Dt=y.textures[Je],Yt=Dt.format,Mt=Dt.type;y.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Je);let $t=He(Dt);if($t.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=y.width-ce&&xe>=0&&xe<=y.height-de&&K.readPixels(V,xe,ce,de,rt.convert(Yt),rt.convert(Mt),Ke)}finally{it.bindFramebuffer(K.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(y,V,xe,ce,de,Ke,pt,Je=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=At.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pt!==void 0&&(at=at[pt]),Array.isArray(at)&&(at=at[0]),at)if(V>=0&&V<=y.width-ce&&xe>=0&&xe<=y.height-de){let Et=it.getBoundFramebuffer(K.READ_FRAMEBUFFER);it.bindFramebuffer(K.READ_FRAMEBUFFER,at);let Dt=y.textures[Je],Yt=Dt.format,Mt=Dt.type;y.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Je);let $t=He(Dt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gn=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,gn),K.bufferData(K.PIXEL_PACK_BUFFER,Ke.byteLength,K.STREAM_READ),K.readPixels(V,xe,ce,de,rt.convert(Yt),rt.convert(Mt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),it.bindFramebuffer(K.READ_FRAMEBUFFER,Et);let un=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Iu(K,un,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,gn),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Ke),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(gn),K.deleteSync(un),Ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,V=null,xe=0){let ce=Math.pow(2,-xe),de=Math.floor(y.image.width*ce),Ke=Math.floor(y.image.height*ce),pt=V!==null?V.x:0,Je=V!==null?V.y:0;Ct.setTexture2D(y,0),it.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,xe,0,0,pt,Je,de,Ke),it.unbindTexture()},this.copyTextureToTexture=function(y,V,xe=null,ce=null,de=0,Ke=0){let pt,Je,at,Et,Dt,Yt,Mt,$t,gn,un=y.isCompressedTexture?y.mipmaps[Ke]:y.image;if(xe!==null)pt=xe.max.x-xe.min.x,Je=xe.max.y-xe.min.y,at=xe.isBox3?xe.max.z-xe.min.z:1,Et=xe.min.x,Dt=xe.min.y,Yt=xe.isBox3?xe.min.z:0;else{let nn=Math.pow(2,-de);pt=Math.floor(y.width*nn),Je=Math.floor(y.height*nn),y.isDataArrayTexture?at=un.depth:y.isData3DTexture?at=Math.floor(un.depth*nn):at=1,Et=0,Dt=0,Yt=0}ce!==null?(Mt=ce.x,$t=ce.y,gn=ce.z):(Mt=0,$t=0,gn=0);let cn=rt.convert(V.format),Cn=rt.convert(V.type),bt;V.isData3DTexture?(Ct.setTexture3D(V,0),bt=K.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ct.setTexture2DArray(V,0),bt=K.TEXTURE_2D_ARRAY):(Ct.setTexture2D(V,0),bt=K.TEXTURE_2D),it.activeTexture(K.TEXTURE0),it.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,V.flipY),it.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),it.pixelStorei(K.UNPACK_ALIGNMENT,V.unpackAlignment);let Sn=it.getParameter(K.UNPACK_ROW_LENGTH),tn=it.getParameter(K.UNPACK_IMAGE_HEIGHT),Si=it.getParameter(K.UNPACK_SKIP_PIXELS),Dn=it.getParameter(K.UNPACK_SKIP_ROWS),bi=it.getParameter(K.UNPACK_SKIP_IMAGES);it.pixelStorei(K.UNPACK_ROW_LENGTH,un.width),it.pixelStorei(K.UNPACK_IMAGE_HEIGHT,un.height),it.pixelStorei(K.UNPACK_SKIP_PIXELS,Et),it.pixelStorei(K.UNPACK_SKIP_ROWS,Dt),it.pixelStorei(K.UNPACK_SKIP_IMAGES,Yt);let jt=y.isDataArrayTexture||y.isData3DTexture,Ti=V.isDataArrayTexture||V.isData3DTexture;if(y.isDepthTexture){let nn=At.get(y),In=At.get(V),ei=At.get(nn.__renderTarget),mn=At.get(In.__renderTarget);it.bindFramebuffer(K.READ_FRAMEBUFFER,ei.__webglFramebuffer),it.bindFramebuffer(K.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let Rn=0;Rn<at;Rn++)jt&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,At.get(y).__webglTexture,de,Yt+Rn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,At.get(V).__webglTexture,Ke,gn+Rn)),K.blitFramebuffer(Et,Dt,Et+pt,Dt+Je,Mt,$t,Mt+pt,$t+Je,K.DEPTH_BUFFER_BIT,K.NEAREST);it.bindFramebuffer(K.READ_FRAMEBUFFER,null),it.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(de!==0||y.isRenderTargetTexture||At.has(y)){let nn=At.get(y),In=At.get(V);it.bindFramebuffer(K.READ_FRAMEBUFFER,pe),it.bindFramebuffer(K.DRAW_FRAMEBUFFER,be);for(let ei=0;ei<at;ei++)jt?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,nn.__webglTexture,de,Yt+ei):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,nn.__webglTexture,de),Ti?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,In.__webglTexture,Ke,gn+ei):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,In.__webglTexture,Ke),de!==0?K.blitFramebuffer(Et,Dt,Et+pt,Dt+Je,Mt,$t,Mt+pt,$t+Je,K.COLOR_BUFFER_BIT,K.NEAREST):Ti?K.copyTexSubImage3D(bt,Ke,Mt,$t,gn+ei,Et,Dt,pt,Je):K.copyTexSubImage2D(bt,Ke,Mt,$t,Et,Dt,pt,Je);it.bindFramebuffer(K.READ_FRAMEBUFFER,null),it.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Ti?y.isDataTexture||y.isData3DTexture?K.texSubImage3D(bt,Ke,Mt,$t,gn,pt,Je,at,cn,Cn,un.data):V.isCompressedArrayTexture?K.compressedTexSubImage3D(bt,Ke,Mt,$t,gn,un.width,un.height,at,cn,un.data):K.texSubImage3D(bt,Ke,Mt,$t,gn,pt,Je,at,cn,Cn,un):y.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Ke,Mt,$t,pt,Je,cn,Cn,un.data):y.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Ke,Mt,$t,un.width,un.height,cn,un.data):K.texSubImage2D(K.TEXTURE_2D,Ke,Mt,$t,pt,Je,cn,Cn,un);it.pixelStorei(K.UNPACK_ROW_LENGTH,Sn),it.pixelStorei(K.UNPACK_IMAGE_HEIGHT,tn),it.pixelStorei(K.UNPACK_SKIP_PIXELS,Si),it.pixelStorei(K.UNPACK_SKIP_ROWS,Dn),it.pixelStorei(K.UNPACK_SKIP_IMAGES,bi),Ke===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&K.generateMipmap(bt),it.unbindTexture()},this.initRenderTarget=function(y){At.get(y).__webglFramebuffer===void 0&&Ct.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ct.setTextureCube(y,0):y.isData3DTexture?Ct.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ct.setTexture2DArray(y,0):Ct.setTexture2D(y,0),it.unbindTexture()},this.resetState=function(){Te=0,ye=0,Ee=null,it.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}};function Ul(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new dn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Sf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let S=0;S<o[h].length;++S)d.push(o[h][S][f]);let m=Sf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Sf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Qn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new zn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let S=h.getComponent(f,m);a.setComponent(f+u,m,S)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var F_=new Float64Array(1),Hv=new Int32Array(F_.buffer);var Ht=Math.PI/180,wt=(i,e,t=0)=>new J(i,t,-e),ln=(i,e)=>[Math.sin(e*Ht)*i,Math.cos(e*Ht)*i],bf=i=>()=>(i=i*16807%2147483647)/2147483647,pn=(i,e,t)=>i+(e-i)*t,Is=i=>i*i*(3-2*i),vn=(i,e,t)=>Math.max(e,Math.min(t,i));function jn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new cr(n);return s.colorSpace=Gn,s.anisotropy=8,s}function O_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:u,bricks:f,steel:d,glow:m,clock:S,mix:g}){let p=R=>{let Y=0;for(;Y<l.length-2&&R>l[Y+1].d;)Y++;return Y},v=R=>!c.seats[p(R)],E=R=>h(R)+(v(R)?12:u(R,c.berm)?50:56),M=new Xt,I=new kn,w=new J(0,1,0),_=(R,Y,he)=>{let ne=new Kn(R,Y,he.length);return he.forEach(([we,O,C,T,N=0],F)=>ne.setMatrixAt(F,M.compose(we,I.setFromAxisAngle(w,N),new J(O,C,T)))),ne.castShadow=!1,i.add(ne),ne},A=(R,Y,he,ne)=>{let we=Math.max(1,Math.round((Y-R)*Ht*240/he));for(let O=0;O<=we;O++)ne(g(R,Y,O/we),O)},z=(R,Y,he)=>n(new bs(new Zi(R),Math.max(12,R.length*3),Y,6),he,!1,!1),P=(R,Y=.22)=>s(R,{emissive:R,emissiveIntensity:Y}),te=(R,Y,he,ne,we,O=30)=>{let C=Math.max(3,Math.round(he/9)),T=Math.max(2,Math.round(ne/11)),N=(ae,$,_e,me)=>{for(let Fe=0;Fe<C;Fe++)for(let Ae=0;Ae<T;Ae++){let tt=(Fe+.3)*$/C,ut=(Ae+.28)*_e/T,xt=$/C*.4,K=_e/T*.5;me(tt,ut,xt,K,(Fe*7+Ae*13+Math.round(he))%5<3)}},F=o(512,256,(ae,$,_e)=>{f(ae,$,_e,we,7),N(ae,$,_e,(me,Fe,Ae,tt,ut)=>{ae.fillStyle="#d8cdb8",ae.fillRect(me-3,Fe-3,Ae+6,tt+6),ae.fillStyle=ut?"#ffd99a":"#1c2430",ae.fillRect(me,Fe,Ae,tt)}),ae.fillStyle="rgba(0,0,0,.35)",ae.fillRect(0,0,$,6)}),j=o(512,256,(ae,$,_e)=>{ae.fillStyle="#150c08",ae.fillRect(0,0,$,_e),N(ae,$,_e,(me,Fe,Ae,tt,ut)=>{ut&&(ae.fillStyle="#ffcf86",ae.fillRect(me,Fe,Ae,tt))})}),le=new rn({map:F,roughness:.9,emissive:"#fff",emissiveMap:j,emissiveIntensity:.75}),ve=s("#2b2320"),oe=new It(new an(he,ne,O),[le,le,ve,ve,le,le]),[Se,ee]=t(Y+O/2,R);return oe.position.copy(e(Se,ee,ne/2-.5)),oe.rotation.y=-R*Ht,i.add(oe),oe},re=(R,Y,he,ne,we=-.2)=>{let O=[];for(let T=R;T<Y;T+=3){let N=Math.min(Y,T+3),F=(j,le)=>e(...t(j===null?h(Math.max(-45,Math.min(45,le)))+12:j,le),we);O.push([F(he,T),F(he,N),F(ne,N),F(ne,T)])}let C=o(256,256,(T,N)=>{T.fillStyle="#16344f",T.fillRect(0,0,N,N);for(let F=0;F<420;F++)T.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][F%3],T.fillRect(a()*N,a()*N,8+a()*34,1.5)});C.wrapS=C.wrapT=Nn,n(r(O,T=>[T,0,T+1,6]),new rn({map:C,emissive:"#fff",emissiveMap:C,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Lt}),!1,!1)},se=(R,Y,he,ne,we,O,C)=>{let T=new dn,N=[],F=[],j=360,le=new Ot(he),ve=new Ot("#c9d3ea"),oe=null;for(let ee=0;ee<=j;ee++){let ae=g(ne,we,ee/j),$=ee/j*15,_e=Y*(.45+.3*Math.sin($*1.7+1)*Math.sin($*.9)+O*(.24*Math.abs(Math.sin($*4.3))+.13*Math.abs(Math.sin($*9.1+2))+.1*a())),me=[ae,Math.max(4,_e)];if(oe){let Fe=e(...t(R,oe[0]),-5),Ae=e(...t(R,ae),-5),tt=e(...t(R,oe[0]),oe[1]),ut=e(...t(R,ae),me[1]),xt=Y*.52,K=C?[Math.max(-4,Math.min(oe[1],xt+a()*Y*.1)),Math.max(-4,Math.min(me[1],xt+a()*Y*.1))]:[oe[1],me[1]],Pt=e(...t(R,oe[0]),K[0]),Rt=e(...t(R,ae),K[1]);for(let[qt,it]of[[[Fe,Ae,Rt,Fe,Rt,Pt],le],[[Pt,Rt,ut,Pt,ut,tt],ve]])for(let Zt of qt)N.push(Zt.x,Zt.y,Zt.z),F.push(it.r,it.g,it.b)}oe=me}T.setAttribute("position",new zt(N,3)),T.setAttribute("color",new zt(F,3));let Se=new It(T,new on({vertexColors:!0,side:Lt,fog:!1}));Se.renderOrder=-1,i.add(Se)},pe=(R,Y,he)=>{let ne=[],we=[];if(A(R,Y,he==="palm"?11:he==="pine"?7:11,(C,T)=>{let N=E(C)+3+a()*9,F=C+(a()-.5)*1.2,[j,le]=t(N,F),ve=(v(C),0),oe=!v(C),Se=he==="palm"?(oe?52:30)+a()*9:he==="pine"?(oe?46:26)+a()*10:(oe?42:20)+a()*5;if(he==="pine"){ne.push([e(j,le,Se*.1),.8,Se*.2,.8]);for(let[ee,ae,$]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])we.push([e(j,le,Se*ee),Se*ae,Se*$,Se*ae,a()*6])}else if(he==="palm"){ne.push([e(j,le,Se/2),.7,Se,.7]);for(let ee=0;ee<9;ee++)we.push([e(j,le,Se),1,1,1,ee*.7+a()*.3])}else{ne.push([e(j,le,Se*.3),.9,Se*.6,.9]);for(let ee=0;ee<9;ee++)we.push([e(j+(a()-.5)*13,le+(a()-.5)*9,Se*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),_(new Kt(.8,1,1,6),s(he==="palm"?"#7a6248":"#4b3626"),ne),he==="pine")_(new Ms(1,1,8),P("#1f4a2a",.28),we);else if(he==="palm"){let C=[];for(let T=0;T<5;T++){let N=T/5,F=(T+1)/5,j=(le,ve)=>new J(le*9.5,1.6*Math.sin(le*2.6)-le*le*5,ve*1.25*Math.sin(Math.PI*Math.min(.97,le+.08)));C.push([j(N,-1),j(F,-1),j(F,1),j(N,1)])}_(r(C),s("#3d7a35",{side:Lt,emissive:"#3d7a35",emissiveIntensity:.3}),we)}else _(new fr(1,1),P("#e9a3bd",.3),we)},be=(R,Y)=>{let he=P(Y,.35),ne=420,we=(le,ve)=>{let[oe,Se]=t(ne,R),ee=R*Ht;return e(oe+le*Math.cos(ee),Se-le*Math.sin(ee),ve)},O=150;for(let le of[-60,60])n(new an(7,92,7),he,!1,!1).position.copy(we(le,46));let C=le=>{let ve=Math.abs(le);return ve<=60?30+60*(ve/60)**2:90-62*((ve-60)/90)},T=[];for(let le=-O;le<=O;le+=10)T.push(we(le,C(le)));z(T,1.5,he);let N=n(new an(O*2,4,9),he,!1,!1);N.position.copy(we(0,26)),N.rotation.y=-R*Ht;let F=[],j=[];for(let le=-O+8;le<O;le+=8){let ve=C(le)-26;ve>2&&F.push([we(le,26+ve/2),.5,ve,.5]),j.push([we(le,C(le)+1),1,1,1])}_(new an(1,1,1),he,F),_(new Mn(1,6,5),new on({color:"#ffe2a8",fog:!1}),j)},Te=[],ye={hills:R=>se(1250,R*1.5,"#33304a",-178,178,.25),mountains:(R,Y="#3a3f63",he=1)=>{se(1500,R*1.7,Y,-178,178,1,he),se(1300,R*.62,"#2b2d49",-178,178,.5)},brick:(R,Y,he,ne,we)=>te(R,Math.max(Y,h(Math.max(-45,Math.min(45,R)))+(v(R)?14:58)),he,ne,we),flats:(R,Y)=>{let he=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],ne=0;A(R,Y,40,we=>{let O=48+a()*10,C=h(we)+62;te(we,C,36,O,he[ne++%5],26);let T=[];for(let N=0;N<4;N++){let F=(j,le,ve)=>{let[oe,Se]=t(C+6+le*4,we),ee=we*Ht;return e(oe+j*Math.cos(ee),Se-j*Math.sin(ee),O-.5+ve)};T.push([F(-14,N,N*2.2),F(14,N,N*2.2),F(14,N+1,N*2.2),F(-14,N+1,N*2.2)],[F(-14,N+1,N*2.2),F(14,N+1,N*2.2),F(14,N+1,N*2.2+2.2),F(-14,N+1,N*2.2+2.2)])}n(r(T),s(c.colors.seat,{side:Lt}),!1,!1)})},palms:(R,Y)=>pe(R,Y,"palm"),pines:(R,Y)=>pe(R,Y,"pine"),blossoms:(R,Y)=>pe(R,Y,"blossom"),rocks:R=>{let Y=[];for(let ne=0;ne<46;ne++){let we=a(),O=R+(a()-.5)*13,C=E(O)-(v(O)?6:0)+a()*16,T=(v(O)?3:34)+(1-Math.abs(O-R)/6.5)*17*we,N=4+a()*5;Y.push([e(...t(C,O),T),N,N*.8,N,a()*6])}_(new Yi(1,0),s("#7d6a58",{flatShading:!0}),Y),n(new Ms(23,v(R)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(e(...t(E(R)+15,R),v(R)?9:24)),ye.jet(R,3,v(R)?24:58,0,E(R)-(v(R)?4:2))},jet:(R,Y,he,ne,we)=>{for(let O=0;O<Y;O++){let C=R+(Y>1?(O/(Y-1)-.5)*(ne||3.4):0);Te.push([e(...t(we??E(C)+4,C),0),he])}},fountain:(R,Y)=>{let he=[];for(let O=R;O<Y;O+=2){let C=Math.min(Y,O+2),T=3;he.push([e(...t(h(O)+3,O),T),e(...t(h(C)+3,C),T),e(...t(h(C)+34,C),T+2),e(...t(h(O)+34,O),T+2)])}n(r(he),new rn({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Lt,roughness:.2}),!1,!1);let ne=(Y-R)*Ht*200,we=Math.max(3,Math.round(ne/9));for(let O=0;O<we;O++){let C=g(R+1,Y-1,O/(we-1));Te.push([e(...t(h(C)+14,C),3),17+9*Math.sin(O*1.4)**2])}},water:(R,Y)=>re(R,Y,null,900),pool:R=>{let Y=h(R),he=Ee(R)+.3,ne=(C,T,N=he)=>e(...t(Y+T,R+C),N),we=[[ne(-4.4,1.5),ne(4.4,1.5),ne(4.4,30),ne(-4.4,30)]];n(r(we),s("#c9b79a",{side:Lt}),!1),n(r([[ne(-3,5,he+.3),ne(3,5,he+.3),ne(3,17,he+.3),ne(-3,17,he+.3)]]),new on({color:"#39c3ee",side:Lt}),!1,!1),n(r([[ne(-4.4,30,0),ne(4.4,30,0),ne(4.4,30,16),ne(-4.4,30,16)]]),s("#8d6a4c",{side:Lt}),!1);let O=[];for(let C=0;C<7;C++)O.push([ne(-4+C*1.3,22,he+4),2.6,1.3,2.6]);_(new Ms(1,1,10),P("#e8ddc4",.3),O)},stacks:R=>{for(let we of[-3,3]){let O=E(R)+16,[C,T]=t(O,R+we);n(new Kt(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(e(C,T,31));for(let F of[50,62])n(new Kt(4,3.1,4,16),P("#c8423a",.3),!1).position.copy(e(C,T,F))}let[Y,he]=t(E(R)+16,R),ne=n(new an(44,13,12),P("#d9d3c4",.25),!0);ne.position.copy(e(Y,he,7.5)),ne.rotation.y=-R*Ht},truss:()=>{let R=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),Y=(O,C,T)=>{let N=[];for(let F=0;F<=24;F++){let j=F/24*2-1;N.push(e(j*250,O-60*j*j,46+C*(1-j*j)))}return z(N,T,R),N},he=[];for(let O=0;O<4;O++)he.push([Y(272+O*22,34+O*9,1.3),Y(272+O*22,26+O*9,.8)]);let ne=[];for(let[O,C]of he)for(let T=1;T<24;T++){let N=O[T],F=C[T+(T%2?0:-1)],j=N.distanceTo(F),le=new It(new Kt(.5,.5,j,5),R);le.position.copy(N).add(F).multiplyScalar(.5),le.quaternion.setFromUnitVectors(w,N.clone().sub(F).normalize()),i.add(le)}let we=[];for(let O=0;O<3;O++)for(let C=0;C<24;C++)we.push([he[O][0][C],he[O][0][C+1],he[O+1][0][C+1],he[O+1][0][C]]);n(r(we),s("#3a4658",{side:Lt,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let O of[-1,1])n(new an(16,58,60),s("#4b5566"),!1,!1).position.copy(e(O*252,240,28))},fan:()=>{let R=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),Y=330,he=170,ne=[];for(let O=0;O<=30;O++){let C=Math.PI*O/30;ne.push(e(Math.cos(C)*he*1.25,Y,34+Math.sin(C)*he*.72))}z(ne,3,R);let we=[];for(let O=0;O<30;O++)we.push([e(0,Y+1,34),ne[O],ne[O+1],e(0,Y+1,34)]);n(r(we),new on({color:"#2b3f5c",side:Lt,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let O=0;O<=30;O+=2.5){let C=ne[Math.round(O)];z([e(0,Y-1,34),e(0,Y-1,34).lerp(C,.5),C],1.1,R)}for(let O of[.4,.7])z(ne.map(C=>e(0,Y-1,34).lerp(C,O)),.8,R)},dome:()=>{let R=new It(new Mn(330,36,14,0,6.284,0,1.5),new on({color:"#8e97a6",side:En,fog:!1}));R.scale.y=.58,R.position.copy(e(0,100,0)),i.add(R);let Y=new It(new Mn(327,36,14,0,6.284,0,1.5),new on({color:"#5c6675",wireframe:!0,fog:!1}));Y.scale.y=.58,Y.position.copy(R.position),i.add(Y);let he=new It(new Kt(322,322,72,48,1,!0),new on({color:"#39424f",side:En,fog:!1}));he.position.copy(e(0,100,20)),i.add(he);for(let[ne,we]of[[205,118],[150,138]]){let O=[];for(let C=0;C<=48;C++)O.push(e(Math.cos(C/24*Math.PI)*ne,100+Math.sin(C/24*Math.PI)*ne,we));z(O,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let R=o(256,128,(ne,we,O)=>{ne.clearRect(0,0,we,O),ne.fillStyle="#f4f6fa",ne.fillRect(0,0,we,26),ne.beginPath(),ne.moveTo(0,26),ne.lineTo(0,120),ne.quadraticCurveTo(we*.06,60,we*.25,52),ne.quadraticCurveTo(we*.45,46,we*.5,70),ne.quadraticCurveTo(we*.55,46,we*.75,52),ne.quadraticCurveTo(we*.94,60,we,120),ne.lineTo(we,26),ne.fill(),ne.globalCompositeOperation="destination-out";for(let C=0;C<8;C++)ne.fillRect(10+C*31,31,17,13);ne.globalCompositeOperation="source-over"});R.wrapS=Nn;let Y=[],he=[];for(let ne=-45;ne<45;ne+=3){let we=(C,T)=>e(...t(h(C)+49,C),T),O=(c.hiTop||34)+21;Y.push([we(ne,O-12),we(ne+3,O-12),we(ne+3,O),we(ne,O)]),he.push([we(ne,O/2),.6,O,.6])}n(r(Y,ne=>[ne*.5,0,ne*.5+.5,1]),new rn({map:R,transparent:!0,alphaTest:.4,side:Lt,emissive:"#fff",emissiveMap:R,emissiveIntensity:.38}),!1,!1),_(new an(1,1,1),s("#d9dfe8"),he)},zigzag:(R,Y)=>{let he=[],ne=Math.round((Y-R)/2.6),we=[];for(let O=0;O<ne;O++){let C=g(R,Y,O/ne),T=g(R,Y,(O+1)/ne),N=j=>40+(j%2?6:0),F=(j,le,ve)=>e(...t(h(j)+le,j),N(ve)+(le-22)*.1);he.push([F(C,22,O),F(T,22,O+1),F(T,52,O+1),F(C,52,O)]),O%2===0&&we.push([e(...t(h(C)+47,C),21),.7,42,.7])}n(r(he),s("#e6e9ee",{side:Lt,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),_(new Kt(1,1,1,6),s("#c9d0da"),we)},span:be,arch:R=>{let[Y,he]=t(640,R),ne=[];for(let we=0;we<=40;we++){let O=we/40*2-1,C=150*(1-(Math.cosh(O*2.1)-1)/(Math.cosh(2.1)-1));ne.push(e(Y+O*78,he,C))}n(new bs(new Zi(ne),90,4.2,3),new rn({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:R=>{let[Y,he]=t(620,R),ne=P("#b9c0ca",.35),we=(O,C,T,N,F=ne)=>{n(new Kt(O,C,T,18),F,!1,!1).position.copy(e(Y,he,N))};we(2.6,7,116,58),we(11,7,7,117),we(11,11,4,122,new on({color:"#ff6a5a",fog:!1})),we(6,10,5,127),we(1.8,2.6,24,141),we(.4,1.2,28,166)},pins:R=>{let Y=c.board[1],he=(c.board[2]||47)+12,ne=R*Ht,we=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let O=0;O<7;O++){let C=(O-3)*8.4,[T,N]=t(Y,R),F=e(T+C*Math.cos(ne),N-C*Math.sin(ne),he+8);n(new Kt(.3,.3,8,6),d,!1,!1).position.copy(F).setY(he+4);let le=new ss;for(let oe=0;oe<16;oe++){let Se=oe/16*6.283,ee=oe%2?1.5:3.7;le[oe?"lineTo":"moveTo"](Math.cos(Se)*ee,Math.sin(Se)*ee)}let ve=n(new ro(le),new on({color:we[O],side:Lt,fog:!1}),!1,!1);ve.position.copy(F),ve.rotation.y=-ne}}};Object.assign(ye,{flag:R=>{let[Y,he]=t(h(R)+74,R);n(new Kt(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(e(Y,he,34));let we=o(190,100,(N,F,j)=>{for(let le=0;le<13;le++)N.fillStyle=le%2?"#f2f2f0":"#b0273a",N.fillRect(0,le*j/13,F,j/13+1);N.fillStyle="#1f2f63",N.fillRect(0,0,F*.4,j*7/13),N.fillStyle="#fff";for(let le=0;le<9;le++)for(let ve=le%2;ve<11;ve+=2)N.fillRect(4+ve*6.4,3.5+le*5.4,2.6,2.6)}),O=new Ln(19,10,14,1),C=O.attributes.position;for(let N=0;N<C.count;N++)C.setZ(N,Math.sin((C.getX(N)+9.5)*.6)*.7);O.computeVertexNormals(),n(O,new rn({map:we,side:Lt,emissive:"#fff",emissiveMap:we,emissiveIntensity:.28}),!1,!1).position.copy(e(Y+9.8,he,62))},pens:(R,Y)=>{let he=(c.seats[p((R+Y)/2)]?.[0]||11)-.6,ne=(F,j,le)=>e(...t(h(F)+1.2+(he-1.2)*j,F),le),we=(F,j,le)=>{let ve=[];for(let oe=R;oe<Y-.01;oe+=1.5){let Se=Math.min(Y,oe+1.5);ve.push([ne(oe,F,le),ne(Se,F,le),ne(Se,j,le),ne(oe,j,le)])}return ve};n(r(we(0,1,.1)),s("#7d5236",{side:Lt}),!1),n(r(we(.3,.72,.18)),s("#356b26",{side:Lt}),!1);let O=(R+Y)/2,C=n(r([[ne(O,0,0),ne(O,1,0),ne(O,1,5),ne(O,0,2.6)]]),s("#1f5a40",{side:Lt}),!1),T=[];for(let F of[-1,1])for(let j=0;j<6;j++)T.push([ne(O+F*(3+j*.8),.86,.9),1.1,1.8,1]);_(new Kt(.42,.5,1,8),s("#e4e8ee"),T);let N=T.map(([F])=>[F.clone().setY(2.1),1,1,1]);_(new Mn(.36,8,6),s("#c98f68"),N);for(let F of[-1,1]){let j=n(new Mn(3,16,6,0,7,0,1.2),s("#96633f"),!1);j.scale.set(1,.12,.8),j.position.copy(ne(O+F*5.4,.5,0))}},ladder:()=>{let R=l[0],Y=l[1],he=.085,[ne,we]=t(R.r,R.d),[O,C]=t(Y.r,Y.d),T=Math.hypot(O-ne,C-we),N=(O-ne)/T,F=(C-we)/T,j=F,le=-N,ve=j*-ne+le*-we>0?1:-1,oe=(_e,me)=>e(ne+N*(T*he+_e)+j*ve*.35,we+F*(T*he+_e)+le*ve*.35,me),Se=R.h1,ee=[];for(let _e of[-.7,.7])ee.push([oe(_e,Se*.66),.16,Se*.68,.16]);_(new an(1,1,1),s("#dfe8e2"),ee);let ae=Math.atan2(F,N),$=[];for(let _e=Se*.34;_e<Se;_e+=.95)$.push([oe(0,_e),1.4,.11,.11,ae]);_(new an(1,1,1),s("#dfe8e2"),$)},backwall:(R,Y)=>{let he=[],ne=[],we=[],O=T=>{let N=c.seats[p(T)];return[h(T)+N[1]+.4,N[3]]};for(let T=R;T<Y-.01;T+=1.5){let N=Math.min(Y,T+1.5),[F,j]=O(T),[le,ve]=O(N-.01),oe=(Se,ee,ae)=>e(...t(ee,Se),ae);he.push([oe(T,F,0),oe(N,le,0),oe(N,le,ve+6),oe(T,F,j+6)]),ne.push([oe(T,F-.5,j+6.05),oe(N,le-.5,ve+6.05),oe(N,le+.7,ve+6.05),oe(T,F+.7,j+6.05)]),we.push([oe(T,F-.15,j+3),.35,6,.35,T*Ht])}n(r(he),s("#35705a",{side:Lt,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(ne),s("#5d9a80",{side:Lt}),!1),_(new an(1,1,1),s("#2b5a48"),we);let C=(T,N,F,j,le,ve=512)=>{let[oe,Se]=O(T),ee=o(ve,Math.round(ve*F/N),le),ae=new An,$=new It(new an(N+.8,F+.8,1),s("#1b3a2e")),_e=new It(new Ln(N,F),new on({map:ee,fog:!1}));_e.position.z=.56,ae.add($,_e),ae.position.copy(e(...t(oe+3,T),Se+6+j+F/2)),ae.lookAt(e(0,0,30)),i.add(ae);for(let me of[-N*.36,N*.36]){let[Fe,Ae]=t(oe+3.6,T),tt=T*Ht;n(new Kt(.4,.5,Se+6+j,8),d,!1,!1).position.copy(e(Fe+me*Math.cos(tt),Ae-me*Math.sin(tt),(Se+6+j)/2))}};C(-4.6,22,11,3.5,(T,N,F)=>{T.fillStyle="#071224",T.fillRect(0,0,N,F),T.textBaseline="middle",T.fillStyle="#f5a623",T.font=`400 ${F*.2}px 'Bebas Neue',Impact,sans-serif`,T.textAlign="center",T.fillText("LINE SCORE",N/2,F*.15),T.fillStyle="#fff",["GUEST","HOME"].forEach((j,le)=>{let ve=F*(.46+le*.3);T.font=`400 ${F*.22}px 'Bebas Neue',Impact,sans-serif`,T.textAlign="left",T.fillText(j,N*.06,ve),T.textAlign="center",["3 7 0","4 8 1"][le].split(" ").forEach((oe,Se)=>{T.fillStyle=Se?"#fff":"#f5a623",T.fillText(oe,N*(.62+Se*.14),ve),T.fillStyle="#fff"})})}),C(20.5,17,7,1.2,(T,N,F)=>{T.fillStyle="#0d1f3c",T.fillRect(0,0,N,F),T.strokeStyle="#f5a623",T.lineWidth=9,T.strokeRect(9,9,N-18,F-18),T.textAlign="center",T.textBaseline="middle",T.font=`400 ${F*.58}px 'Bebas Neue',Impact,sans-serif`,T.fillStyle="#fff",T.fillText("CAGE NIGHT",N/2,F*.54)}),C(29.5,17,7,1.2,(T,N,F)=>{T.fillStyle="#f2efe2",T.fillRect(0,0,N,F),T.fillStyle="#b0273a",T.textAlign="center",T.textBaseline="middle",T.font=`400 ${F*.58}px 'Bebas Neue',Impact,sans-serif`,T.fillText("HIT IT HERE",N/2,F*.54)})},redseat:R=>{let Y=c.seats[p(R)];if(!Y)return;let he=.62,ne=n(new an(1.7,1.9,1.5),new on({color:"#e0202c"}),!1,!1);ne.position.copy(e(...t(h(R)+g(Y[0],Y[1],he),R),g(Y[2],Y[3],he)+1.1)),ne.rotation.y=-R*Ht}});let Ee=R=>{let Y=p(R);return Math.max(l[Y].h1,l[Y+1].h0)};for(let[R,...Y]of c.props)ye[R]?.(...Y);if(Te.length){let R=new on({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:_i});R.onBeforeCompile=ne=>{ne.uniforms.clock=S,ne.vertexShader=`uniform float clock;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let Y=new Kt(.35,1,1,8,6,!0);Y.translate(0,.5,0),_(Y,R,Te.map(([ne,we])=>[ne,1.1,we,1.1]));let he=Te.map(([ne,we])=>{let O=new xs(new es({map:m,color:"#9fd4ff",transparent:!0,opacity:.32,blending:_i,depthWrite:!1}));return O.scale.set(11,we*.9,1),O.position.copy(ne),O.position.y+=we*.55,O});i.add(...he)}}function B_({S:i,V:e,pol:t,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(oe=>oe[0]==="dome"))return h;let u=bf((a.seed||11)+77),f=a.city??.7,d=(a.props||[]).filter(oe=>oe[0]==="water"),m=(a.props||[]).filter(oe=>oe[0]==="brick"||oe[0]==="flats"),S=(a.props||[]).filter(oe=>oe[0]==="span"),g=(a.props||[]).filter(oe=>oe[0]==="arch"||oe[0]==="needle"),p=.32,v=Math.cos(p),E=Math.sin(p),M=132,I=88,w=24,_={clippingPlanes:[c]},A=[[o[0],-45],[o.at(-1),45]].map(([oe,Se])=>t(oe.r*1.12,Se)),z=(oe,Se,[ee,ae])=>{let $=vn((oe*ee+Se*ae)/(ee*ee+ae*ae),0,1);return Math.hypot(oe-ee*$,Se-ae*$)},P=(oe,Se,ee=0)=>{let ae=Math.hypot(oe,Se),$=Math.atan2(oe,Se)/Ht,_e=Math.abs($),me=a.boston&&$>-37&&$<-9;return ae>1130||!me&&A.some(Fe=>z(oe,Se,Fe)<150+ee)||_e<=50&&ae<l(vn($,-45,45))+(me?34:80)+ee||me&&[[-128,158],[-62,232]].some(([Fe,Ae])=>Math.hypot(oe-Fe,Se-Ae)<19)||d.some(([,Fe,Ae])=>$>Fe-1&&$<Ae+1&&ae<915)||m.some(([Fe,Ae,tt])=>Fe==="flats"?$>Ae-4&&$<tt+4&&ae<l(vn($,-45,45))+116:_e<=60&&Math.abs($-Ae)<22&&ae<370)||g.some(Fe=>{let[Ae,tt]=t(Fe[0]==="arch"?640:620,Fe[1]);return Math.hypot(oe-Ae,Se-tt)<(Fe[0]==="arch"?96:34)})?!1:!S.some(Fe=>Math.abs($-Fe[1])<24&&Math.abs(ae-420)<34)},te=new Xt,re=new kn,se=new J(0,1,0),pe=new Ot,be=(oe,Se)=>[oe*v-Se*E,oe*E+Se*v],Te=(oe,Se,ee,ae)=>{if(!ee.length)return;let $=new Kn(oe,Se,ee.length);ee.forEach(([_e,me,Fe,Ae,tt,ut,xt,K],Pt)=>{$.setMatrixAt(Pt,te.compose(e(_e,me,Fe),re.setFromAxisAngle(se,xt),new J(Ae,tt,ut))),ae&&$.setColorAt(Pt,pe.set(K))}),i.add($),ee.close&&h.push($)},ye=[],Ee=[],R=[],Y=[],he=[],ne=9,we=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],O=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let oe=-ne;oe<=ne;oe++)for(let Se=-13;Se<=13;Se++){let ee=u()<.05+.1*(1-f),ae=4,$=2,_e=(M-w)/ae,me=(I-w)/$;for(let Fe=0;Fe<ae;Fe++)for(let Ae=0;Ae<$;Ae++){let[tt,ut]=be(oe*M+(Fe+.5)*_e-(M-w)/2,Se*I+(Ae+.5)*me-(I-w)/2),xt=Math.hypot(tt,ut);if(!P(tt,ut)){u();continue}if(ee||u()<.1*(1.4-f)){for(let Zt=0;Zt<3;Zt++){let At=5+u()*4;Y.push([tt+(u()-.5)*_e,ut+(u()-.5)*me,At*.95+2,At,At*1.05,At,u()*6,["#24482b","#2c5530","#1d3d28"][Zt]])}continue}let K=vn((xt-420)/560,0,1),Pt=u()<.1+K*(.25+.6*f),Rt=Pt?30+u()**1.8*(26+74*K*(.35+f)):15+u()*13,qt=_e-1.5-u()*3,it=me-3-u()*5;(Pt?Ee:ye).push([tt,ut,Rt/2-.5,qt,Rt,it,p,(Pt?O:we)[Math.floor(u()*(Pt?5:7))]]),!Pt&&u()<.62&&R.push([tt,ut,Rt-.5,qt+1.4,5+u()*4,it+1.4,p,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(u()*4)]])}for(let[Fe,Ae]of[[-M/2,-I/2],[0,-I/2],[-M/2,0],[M/4,-I/2],[-M/4,-I/2]]){let[tt,ut]=be(oe*M+Fe,Se*I+Ae);if(P(tt,ut,6)&&(he.push(e(tt,ut,11)),u()<.75)){let xt=4.2+u()*3,[K,Pt]=be(oe*M+Fe+9,Se*I+Ae+9);Y.push([K,Pt,xt+2.5,xt,xt*1.1,xt,0,"#28502e"])}}}let C=(oe,Se,ee)=>r(256,256,(ae,$)=>{ae.fillStyle="#000",ae.fillRect(0,0,$,$);for(let _e=0;_e<Se;_e++)for(let me=0;me<oe;me++)u()<ee&&(ae.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(u()**1.5*4)],ae.globalAlpha=.35+u()*.65,ae.fillRect((me+.28)*$/oe,(_e+.26)*$/Se,$/oe*.44,$/Se*.5));ae.globalAlpha=1}),T=(oe,Se,ee,ae)=>new rn({roughness:.9,emissive:"#fff",emissiveMap:C(oe,Se,ee),emissiveIntensity:ae,..._}),N=new rn({color:"#8b8794",roughness:1,..._}),F=new an(1,1,1),j=oe=>[oe,oe,N,N,oe,oe],le=([oe,Se])=>{let ee=Math.atan2(oe,Se)/Ht;return!!a.boston&&ee>-40&&ee<-6&&Math.hypot(oe,Se)<l(ee)+96},ve=(oe,Se,ee)=>{Te(oe,Se,ee.filter($=>!le($)),!0);let ae=ee.filter(le);ae.close=!0,Te(oe,Se,ae,!0)};ve(F,j(T(4,3,.5,.8)),ye),ve(F,j(T(7,11,.34,.6)),Ee);{let oe=new dn,Se=[-.5,0,.5],ee=[.5,0,.5],ae=[.5,0,-.5],$=[-.5,0,-.5],_e=[-.5,1,0],me=[.5,1,0];oe.setAttribute("position",new zt([Se,ee,me,Se,me,_e,ae,$,_e,ae,_e,me,ee,ae,me,$,Se,_e].flat(),3)),oe.computeVertexNormals(),ve(oe,new rn({roughness:.95,..._}),R)}ve(new fr(1,1),new rn({roughness:1,emissive:"#16301c",emissiveIntensity:.5,..._}),Y),he.length&&i.add(new ys(new dn().setFromPoints(he),new ns({color:"#ffc67a",size:7,map:z_(r),transparent:!0,depthWrite:!1,blending:_i,..._})));{let oe=r(528,352,($,_e,me)=>{let Fe=_e/M;$.fillStyle="#262a36",$.fillRect(0,0,_e,me),$.fillStyle="#39403c",$.fillRect(w/2*Fe,w/2*Fe,_e-w*Fe,me-w*Fe),$.strokeStyle="#5a5d68",$.lineWidth=6,$.strokeRect(w/2*Fe,w/2*Fe,_e-w*Fe,me-w*Fe),$.fillStyle="rgba(240,205,130,.5)";for(let Ae=0;Ae<12;Ae++)$.fillRect(Ae*_e/12,-1,_e/26,3),$.fillRect(-1,Ae*me/12,3,me/26);for(let[Ae,tt]of[[0,0],[_e/2,0],[_e/4,0],[_e*.75,0],[0,me/2]])for(let[ut,xt]of[[0,0],[_e,0],[0,me],[_e,me]]){let K=$.createRadialGradient(Ae+ut,tt+xt,0,Ae+ut,tt+xt,70);K.addColorStop(0,"rgba(255,196,120,.55)"),K.addColorStop(1,"rgba(255,196,120,0)"),$.fillStyle=K,$.fillRect(0,0,_e,me)}});oe.wrapS=oe.wrapT=Nn;let Se=new Ln(2640,2640),ee=Se.attributes.uv;for(let $=0;$<ee.count;$++)ee.setXY($,ee.getX($)*2640/M+.5,ee.getY($)*2640/I+.5);Se.rotateX(-Math.PI/2);let ae=n(Se,new rn({map:oe,emissive:"#fff",emissiveMap:oe,emissiveIntensity:.35,roughness:1}),!1,!1);ae.rotation.y=p,ae.position.y=-.4}{let oe=r(4096,256,(ee,ae,$)=>{ee.clearRect(0,0,ae,$);for(let[_e,me,Fe]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let Ae=0;Ae<ae;){let tt=Fe*(.4+u()),ut=$*me*(.22+u()**2.2*.7*(.35+.65*f)+.08);ee.fillStyle=_e,ee.fillRect(Ae,$-ut,tt+1,ut),ee.fillStyle="#ffd9a0";for(let xt=0;xt<tt*ut/260;xt++)ee.globalAlpha=.25+u()*.6,ee.fillRect(Ae+2+u()*(tt-4),$-ut+4+u()*(ut-6),2,2);ee.globalAlpha=1,Ae+=tt}}),Se=new It(new Kt(1190,1190,150,96,1,!0),new on({map:oe,side:En,transparent:!0,alphaTest:.5,fog:!1}));oe.wrapS=Nn,oe.repeat.x=2,Se.position.y=70,i.add(Se)}return h}var z_=i=>i(64,64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)});function G_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h}){let u=new Xt,f=new kn,d=new J(0,1,0),m=[],S=[],g=200,p=new an(1,1,1),v=(D,B,H,X=0)=>{let[k,ge]=t(B,45*D);return e(k+D*H*Math.SQRT1_2,ge-H*Math.SQRT1_2,X)},E=(D,B,H)=>{if(!H.length)return;let X=new Kn(D,B,H.length);return H.forEach(([k,ge,Be,Z,$e=0],Ie)=>X.setMatrixAt(Ie,u.compose(k,f.setFromAxisAngle(d,$e),new J(ge,Be,Z)))),i.add(X),X},M=(D,B,H,X,k,ge,Be=!0)=>{let Z=n(p,ge,Be);return Z.scale.set(B,H,X),Z.position.copy(D),Z.rotation.y=k,Z},I=(D,B,H)=>Is(vn((D-B)/(H-B),0,1)),w=(D,B,H)=>(D*B-H)*Math.SQRT1_2,_=(D,B,H)=>(D*B+H)*Math.SQRT1_2,A=o(256,256,(D,B)=>{D.clearRect(0,0,B,B),D.strokeStyle="rgba(196,203,206,.85)",D.lineWidth=5;for(let H=-8;H<=8;H++)D.beginPath(),D.moveTo(H*32,0),D.lineTo(H*32+B,B),D.stroke(),D.beginPath(),D.moveTo(H*32+B,0),D.lineTo(H*32,B),D.stroke()});A.wrapS=A.wrapT=Nn;let z=new rn({map:A,transparent:!0,side:Lt,depthWrite:!1,roughness:.6,metalness:.2}),P=s("#aeb6ba",{metalness:.5,roughness:.45}),te=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),re=(D,B,H,X=.3)=>{let k=[],ge=[],Be=[],Z=[];D.slice(0,-1).forEach((Ie,Pe)=>{let nt=D[Pe+1],Ge=Ie.distanceTo(nt),ke=Math.max(1,Math.round(Ge/9)),Ve=-Math.atan2(nt.z-Ie.z,nt.x-Ie.x);k.push([Ie,nt,nt.clone().setY(nt.y+B),Ie.clone().setY(Ie.y+B)]),ge.push(Ge);for(let We=0;We<=ke;We++)Be.push([Ie.clone().lerp(nt,We/ke).add(new J(0,B/2,0)),.17,B,.17]);let ct=Ie.clone().lerp(nt,.5);ct.y+=B,Z.push(new Xt().compose(ct,new kn().setFromEuler(new gi(0,Ve,Math.atan2(nt.y-Ie.y,Math.hypot(nt.x-Ie.x,nt.z-Ie.z)),"YXZ")),new J(Ge+.1,X,X)))});let $e=new Kn(p,H,Z.length);Z.forEach((Ie,Pe)=>$e.setMatrixAt(Pe,Ie)),i.add($e),n(r(k,Ie=>[0,0,ge[Ie]/3,B/3]),z,!1,!1),E(new Kt(1,1,1,6),P,Be)},se=new Xt().makeScale(0,0,0),pe=D=>{m.forEach(H=>{H.visible=!!D});let B=D&&D.A.clone().sub(D.E).setY(0).normalize();for(let H of S){let X=H.hide?.(D);H.at.forEach((k,ge)=>H.m.setMatrixAt(ge,(X?X[ge]:B&&k.clone().sub(D.E).dot(B)<215)?se:H.was[ge])),H.m.instanceMatrix.needsUpdate=!0}};pe.all=D=>{m.forEach(H=>{H.visible=!0});let B=D.map(H=>H.A.clone().sub(H.E).setY(0).normalize());for(let H of S){let X=D.map(k=>H.hide?.(k));H.at.forEach((k,ge)=>H.m.setMatrixAt(ge,D.some((Be,Z)=>X[Z]?X[Z][ge]:k.clone().sub(Be.E).dot(B[Z])<150)?se:H.was[ge])),H.m.instanceMatrix.needsUpdate=!0}};let be=D=>o(256,512,(B,H,X)=>{if(B.clearRect(0,0,H,X),D==="pine"){B.fillStyle="#4b3a2c",B.fillRect(H/2-4,X*.1,8,X*.9);for(let Z=X*.04,$e=0;Z<X*.86;Z+=X*.033,$e++){let Ie=(8+Z/X*118)*(.72+a()*.42);for(let Pe of[-1,1])for(let nt=0;nt<26;nt++){let Ge=a(),ke=H/2+Pe*Ge*Ie,Ve=Z+Ge*12+(a()-.5)*17;B.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],B.globalAlpha=.9,B.beginPath(),B.ellipse(ke,Ve,5+a()*9,2+a()*3,Pe*.35,0,7),B.fill()}}B.globalAlpha=1;return}let k=D==="birch",ge=k?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],Be=(Z,$e,Ie,Pe,nt,Ge)=>{let ke=Z+Math.sin(Ie)*Pe,Ve=$e-Math.cos(Ie)*Pe;if(B.strokeStyle=ge[Ge>3?0:1],B.lineWidth=Math.max(1.1,nt),B.lineCap="round",B.beginPath(),B.moveTo(Z,$e),B.quadraticCurveTo((Z+ke)/2+(a()-.5)*Pe*.16,($e+Ve)/2,ke,Ve),B.stroke(),!Ge){if(D==="oak")for(let We=0;We<2;We++)a()<.5&&(B.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],B.fillRect(ke+a()*6-3,Ve+a()*6-3,4,3));return}let ct=Ge>4?2:2+(a()<.55?1:0);for(let We=0;We<ct;We++)Be(ke,Ve,Ie*.82+(We-(ct-1)/2)*(.52+a()*.28)+(a()-.5)*.16,Pe*(.68+a()*.16),nt*.64,Ge-1);Ge>2&&Be(pn(Z,ke,.6),pn($e,Ve,.6),Ie+(a()<.5?-1:1)*(.6+a()*.35),Pe*.6,nt*.45,Ge-2)};Be(H/2,X,(a()-.5)*.1,X*(k?.3:.27),k?9:15,6)}),Te=(()=>{let D=new Ln(1,1),B=D.clone().rotateY(Math.PI/2),H=Ul([D,B]);return H.translate(0,.5,0),H})(),ye=(D,B,H,X=0)=>{n(new Kt(.16,.3,H,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(e(D,B,X+H/2)),n(new Mn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(e(D,B,X+H+.2));let Be=o(190,100,(Ie,Pe,nt)=>{for(let Ge=0;Ge<13;Ge++)Ie.fillStyle=Ge%2?"#f2f2f0":"#b0273a",Ie.fillRect(0,Ge*nt/13,Pe,nt/13+1);Ie.fillStyle="#1f2f63",Ie.fillRect(0,0,Pe*.4,nt*7/13),Ie.fillStyle="#fff";for(let Ge=0;Ge<9;Ge++)for(let ke=Ge%2;ke<11;ke+=2)Ie.fillRect(4+ke*6.4,3.5+Ge*5.4,2.6,2.6)}),Z=new Ln(9.5,5.4,12,1),$e=Z.attributes.position;for(let Ie=0;Ie<$e.count;Ie++)$e.setZ(Ie,Math.sin(($e.getX(Ie)+4.7)*1.1)*.4);Z.computeVertexNormals(),n(Z,new rn({map:Be,side:Lt,emissive:"#fff",emissiveMap:Be,emissiveIntensity:.2}),!1,!1).position.copy(e(D+4.95,B,X+H-3.4))};if(l.own===2)return k_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:v,many:E,put:M,run:re,link:z,pipe:P,yellow:te,box:p,offOf:w,alongOf:_,later:m,woods:S,paintTree:be,cross:Te,flagpole:ye}),pe;let Ee=l.own===3,R=Math.SQRT1_2,Y=(D,B={})=>s(D,{side:Lt,...B}),he=11,ne=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],we=D=>{let B=0;for(;B<ne.length-2&&D>ne[B+1][0];)B++;let[H,X,k]=ne[B],[ge,Be,Z]=ne[B+1],$e=I(D,H,ge);return[pn(X,Be,$e),pn(k,Z,$e)]},O=(D,B)=>Math.max(he*I(-B,...we(D)),8*I(-(D+B)*R,31,58)*(1-I((B-D)*R,45,120)))*(1-.72*I(-D,74,126)*I(-B,-40,20)),C=(D,B)=>11*I(Math.max(-D-17,Math.hypot(D,B)-g-7),0,50)*I(B,118,165)*(1-I(D,50,130)),T=(D,B,H=0)=>{let X=O(D,B)-C(D,B)+H-(Ee?he:0),k=-100-B,ge=D+12;return Ee?e((k-ge)*R,(k+ge)*R,X):e((D-B)*R,(D+B)*R,X)},N=(D,B)=>Ee?[(B-D)*R-12,-100-(D+B)*R]:[(D+B)*R,(B-D)*R],F=(D,B)=>({P:D,turn:B,by:(H,X,k,ge=0)=>{let[Be,Z]=t(X,45*H);return D(Be+H*k*R,Z-k*R,ge)}}),j=F((D,B,H=0)=>T((D+B)*R,(B-D)*R,H),Ee?Math.PI/2:0),le=F((D,B,H=0)=>T((B-D)*R-12,-100-(D+B)*R,H),Ee?0:-Math.PI/2),ve=Ee?Math.PI*.75:Math.PI/4,oe=(D,B,H)=>{let X=!1;for(let k=0,ge=D.length-1;k<D.length;ge=k++){let[Be,Z]=D[k],[$e,Ie]=D[ge];Z>H!=Ie>H&&B<($e-Be)*(H-Z)/(Ie-Z)+Be&&(X=!X)}return X},Se=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],ee=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],ae=(D,B)=>{let H=new Zi(D.map(([ge,Be])=>new J(ge,0,Be))).getPoints(28),X=[],k=[];return H.forEach((ge,Be)=>{let Z=H[Math.max(0,Be-1)],$e=H[Math.min(H.length-1,Be+1)],Ie=Math.hypot($e.x-Z.x,$e.z-Z.z),Pe=-($e.z-Z.z)/Ie*B/2,nt=($e.x-Z.x)/Ie*B/2;X.push([ge.x+Pe,ge.z+nt]),k.unshift([ge.x-Pe,ge.z-nt])}),[...X,...k]},$=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],_e=$.map((D,B)=>ae(D,B>1?26:21)),me=$.map((D,B)=>ae(D,B>1?33:28)),Fe=[271,-36],Ae=(D,B)=>[Fe[0]+D*Math.cos(B*Ht),Fe[1]+D*Math.sin(B*Ht)],tt=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(D,B)=>Ae(86,48-B*8))],ut=[[196,-27],[230,-27],[230,28],[196,28]],xt=[[256,-174],[256,-136],[314,-146],[316,-180]],K=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],Pt=(D,B)=>{let[H,X]=t(D,B);return[(H+X)*R,(X-H)*R]},Rt=(D,B)=>{let[H,X]=t(D,B);return[(X-H)*R-12,-100-(H+X)*R]},qt=(D,B,H=-45,X=45)=>Array.from({length:31},(k,ge)=>D(B,pn(H,X,ge/30))),it=(D,B,H)=>D>0?[B,-H]:[-H,B],Zt=(D,B,H)=>D>0?[H-12,-100-B].map((X,k)=>k?X:-H-12):[B-12,-100+H];{let B=o(2048,2048,(Z,$e)=>{let Ie=$e/1040,Pe=(We,gt)=>{Z.beginPath(),We.forEach((Jt,He)=>Z[He?"lineTo":"moveTo"](...Jt)),Z.closePath(),Z.fillStyle=gt,Z.fill()},nt=(We,gt,Jt,He,y,V,xe,ce=1.6,de)=>{for(let Ke=0;Ke<We;Ke++){let pt=pn(He,V,a()),Je=pn(y,xe,a());de&&!de(pt,Je)||(Z.globalAlpha=Jt*(.4+a()*.6),Z.fillStyle=gt[Math.floor(a()*gt.length)],Z.fillRect(pt,Je,.5+a()*ce,.5+a()*ce*.7))}Z.globalAlpha=1};Z.setTransform(Ie,0,0,Ie,460*Ie,520*Ie),Z.fillStyle="#6a5037",Z.fillRect(-460,-520,1040,1040),nt(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),Pe(K,"#526f30"),nt(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(We,gt)=>oe(K,We,gt));{let[We,gt]=[-398,-161],Jt="#97846f",He=(V,xe)=>[We+(V+xe)*R,gt+(V-xe)*R],y=(V,xe,ce,de)=>{Z.beginPath(),Z.arc(V,xe,ce,0,6.2832),Z.fillStyle=de,Z.fill()};Z.save(),Pe([He(-6,-6),He(240,-6),He(240,240),He(-6,240)],"rgba(0,0,0,0)"),Z.clip(),y(We+60,gt,95,Jt),Z.restore(),Pe([He(7,7),He(84,7),He(84,84),He(7,84)],"#526f30"),y(We,gt,14,Jt),y(We+60,gt,9,Jt),Z.strokeStyle="#efece2",Z.lineWidth=.6;for(let V of[He(300,0),He(0,300)])Z.beginPath(),Z.moveTo(We,gt),Z.lineTo(...V),Z.stroke()}Pe([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),Pe([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let We of[-16,-21.5])Pe([[92,We],[92,We-1.6],[199,We-5.6],[199,We-3.6]],"rgba(118,104,76,.55)");Pe([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[We,gt]of[[118,6.5],[165,6]])Z.beginPath(),Z.arc(We,-36,gt,0,6.2832),Z.fillStyle="#96765f",Z.fill();nt(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),nt(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),Pe([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),nt(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),Pe([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let We of me)Pe(We,"#857d6c");for(let[We,gt]of[..._e.map(Jt=>[Jt,"#737477"]),[Se,"#77787b"],[ee,"#7e7d7b"],[ut,"#85837e"],[tt,"#8f8e8a"],[xt,"#a08a68"]]){Pe(We,gt);let Jt=We.map(y=>y[0]),He=We.map(y=>y[1]);nt(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...Jt),Math.min(...He),Math.max(...Jt),Math.max(...He),1,(y,V)=>oe(We,y,V))}{let We=(gt,Jt,He)=>{Z.beginPath(),Z.arc(...gt,Jt,0,6.2832),Z.fillStyle=He,Z.fill()};Z.save(),Pe([Ae(-4,0),Ae(86,-45),Ae(110,0),Ae(86,45)],"rgba(0,0,0,0)"),Z.clip(),We(Ae(30,0),40,"#9b8f7d"),Z.restore(),We(Ae(0,0),7,"#9b8f7d"),We(Ae(32,0),3,"#b3a893"),Z.strokeStyle="#f2efe6",Z.lineWidth=.7;for(let gt of[-45,45])Z.beginPath(),Z.moveTo(...Ae(1,gt)),Z.lineTo(...Ae(85,gt)),Z.stroke()}Z.strokeStyle="rgba(240,240,236,.5)",Z.lineWidth=.5;for(let We=-280;We<-186;We+=10)Z.beginPath(),Z.moveTo(253,We),Z.lineTo(235,We),Z.stroke();for(let We=92;We<250;We+=10)Z.beginPath(),Z.moveTo(We,-317),Z.lineTo(We,-299),Z.stroke();{let We=Z.createLinearGradient(-97,0,-46,0);We.addColorStop(0,"rgba(106,80,55,1)"),We.addColorStop(.25,"rgba(106,80,55,1)"),We.addColorStop(1,"rgba(106,80,55,0)"),Z.fillStyle=We,Z.fillRect(-97,-81,52,56),nt(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let Ge=We=>{Z.save(),Z.beginPath(),[We(0,0),...qt(We,200)].forEach((gt,Jt)=>Z[Jt?"lineTo":"moveTo"](...gt)),Z.clip();for(let gt=-45;gt<60;gt++)Z.fillStyle=gt&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",Z.fillRect(-440,gt*9.5,880,9.5),Z.fillRect(gt*9.5,-440,9.5,880);Z.restore()},ke="#4b6b2c",Ve="#96765f",ct="#6d6e69";Pe([...qt(Pt,201),it(1,200,7),it(1,80,14),it(1,40,24),it(1,0,24),[-24,-14],[-24,0],it(-1,40,24),it(-1,80,14),it(-1,200,7)],ke),Ge(Pt),Pe([[-20,-20],[58,-19],...qt((We,gt)=>{let[Jt,He]=t(We,gt);return[(Jt+He+50)*R,(He+50-Jt)*R]},59,-78,78).reverse(),[-19,58]],Ve),Pe([[6,6],[64,4],[66,66],[4,64]],ke);{let[We,gt]=Pt(50,0);Z.beginPath(),Z.arc(We,gt,5.6,0,6.2832),Z.fillStyle=Ve,Z.fill()}Pe([...qt(Rt,201),Zt(1,200,25),Zt(1,0,28),Zt(-1,0,25),Zt(-1,200,5.5)],ke),Ge(Rt);{let[We,gt]=Rt(43,0);Z.beginPath(),Z.arc(We,gt,58,0,6.2832),Z.fillStyle=ct,Z.fill(),Pe([Zt(1,48,27.4),Zt(1,-3,28.4),Zt(-1,-3,25.8),Zt(-1,51,20.4),[We,gt]],ct)}Z.strokeStyle="#efece2",Z.lineWidth=.5;for(let[We,gt]of[[Pt,45],[Pt,-45],[Rt,45],[Rt,-45]])Z.beginPath(),Z.moveTo(...We(2,gt)),Z.lineTo(...We(200,gt)),Z.stroke()});B.anisotropy=8;let H=188,X=1130,k=new Ln(X,X,H,H);k.rotateX(-Math.PI/2);let ge=k.attributes.position,Be=k.attributes.uv;for(let Z=0;Z<ge.count;Z++){let $e=ge.getX(Z)+45,Ie=-ge.getZ(Z)-12,Pe=T($e,Ie,-.25);ge.setXYZ(Z,Pe.x,Pe.y,Pe.z),Be.setXY(Z,vn(($e+460)/1040,.004,.996),vn(1-(Ie+520)/1040,.004,.996))}k.computeVertexNormals(),n(k,new rn({map:B,roughness:1}),!1)}let At=Y("#1b5a3f",{roughness:.85}),Ct=Y("#17181b",{roughness:1}),U=D=>{let B=[];for(let H=-45;H<=45;H+=3)B.push(D.P(...t(g+.3,H)));return B},b=(D,B,H)=>{let X=[],k=(ge,Be)=>D.P(...t(g-.1,ge),Be);for(let ge=0;ge<6;ge++){let Be=pn(B,H,ge/6),Z=pn(B,H,(ge+1)/6);X.push([k(Be,.15),k(Z,.15),k(Z,3.7),k(Be,3.7)])}n(r(X),At,!0)};re(U(j),4,te,.4),re(U(le),4,te,.4),b(j,-9,4),b(le,-10,-.8),b(le,.4,9),re([j.by(1,68,19),j.by(1,130,12),j.by(1,g,7),j.P(...t(g+.3,45))],4,te,.3),re([j.by(-1,75,19),j.by(-1,140,12),j.by(-1,g,7),j.P(...t(g+.3,-45))],4,P,.22);for(let D of[-1,1])re([j.by(D,6,25),j.by(D,42,20)],5,P,.2);let Me=(D,B)=>D>0?28-(B-1)*.015:25.4-(B-1)*.1;for(let[D,B,H,X]of[[1,21,45,60],[-1,24,48,76]]){let k=ge=>le.by(D,ge,Me(D,ge));re([le.P(...t(g+.3,45*D)),k(g),k(X)],4,te,.3),re([k(X),k(H)],5,P,.2),re([k(B),k(6)],5,P,.2)}for(let D of[j,le])E(new Kt(1,1,1,8),s("#f2c81e"),[-1,1].map(B=>[D.P(...t(g+.6,45*B),6),.3,12,.3]));let Ze=()=>{let D=le,B=14,H=(Z,$e,Ie)=>[(Z*$e+Z*Ie)*R,($e-Ie)*R],X=[H(-1,1,Me(-1,1)),[-10.5,-22.8],[.5,-25.2],[11.5,-24],H(1,1,Me(1,1))],k=(Z,$e,Ie,Pe=0)=>{let[nt,Ge]=X[Z],[ke,Ve]=X[Z+1];return D.P(pn(nt,ke,$e),pn(Ge,Ve,$e)+Pe,Ie)},ge=[],Be=[];re(X.map(Z=>D.P(...Z)),B,P,.2);for(let Z=0;Z<4;Z++){ge.push([k(Z,0,B),k(Z,1,B),k(Z,1,B+3.2,3.6),k(Z,0,B+3.2,3.6)]);let $e=Z?0:.3,Ie=Z<3?1:.97;Be.push([k(Z,$e,.1,.3),k(Z,Ie,.1,.3),k(Z,Ie,4.7,.3),k(Z,$e,4.7,.3)])}n(r(ge,()=>[0,0,4,1.6]),z,!1,!1),n(r(Be),Ct,!0)};((D,B,H,X,k)=>{re([D.by(-1,4,26),D.P(-B,H),D.P(B,H),D.by(1,4,26)],X,P,.2),n(r([[D.P(-B,H,X),D.P(B,H,X),D.P(B,H+4,X+3.5),D.P(-B,H+4,X+3.5)]],()=>[0,0,9,2]),z,!1,!1),n(r([[D.P(-k,H+.3,.1),D.P(k,H+.3,.1),D.P(k,H+.3,4.6),D.P(-k,H+.3,4.6)]]),Ct,!0)})(j,14,-25,13,11),Ze();{let D=j,B=(k,ge,Be,Z,$e,Ie,Pe)=>{let nt=D.P(k,ge,0);return nt.y=D.P(k,-45,0).y+Be,M(nt,Z,$e,Ie,D.turn,Pe)};B(2,-45,4.6,10,9.6,8,s("#23914c")),B(2,-45,9.7,11.4,.6,9.6,s("#17633a")),B(2,-40.9,6.4,5,3,.25,s("#1a743c")),B(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let H=[],X=[D.by(-1,46,28),D.by(-1,8,32),D.P(-15,-30),D.P(15,-30),D.by(1,8,32),D.by(1,40,28)];X.slice(0,-1).forEach((k,ge)=>{let Be=X[ge+1],Z=k.distanceTo(Be),$e=Math.atan2(-(Be.z-k.z),Be.x-k.x);for(let Ie=0;Ie<Z;Ie+=1.75)for(let Pe=0;Pe<3;Pe++)H.push([k.clone().lerp(Be,(Ie+Pe%2*.8)/Z).setY(Ee?-he+.5+Pe*.95:.5+Pe*.95),1.9+a()*.8,1.1,1.5,$e+a()*.25])}),E(new Yi(.62,0),s("#74757a",{flatShading:!0}),H)}let ot=(()=>{let D=o(256,256,(B,H,X)=>{B.fillStyle="#27315c",B.fillRect(0,0,H,X);for(let k=0;k<X;k+=16)B.fillStyle="rgba(0,0,12,.4)",B.fillRect(0,k,H,2.6),B.fillStyle="rgba(255,255,255,.05)",B.fillRect(0,k+3,H,3)});return new rn({map:D,roughness:.75,side:Lt})})(),st=Y("#f1f1ec",{roughness:.6}),Oe=s("#8b8a86");{let D=le,B=-2,H=-36,X=9.6,k=5.2,ge=Pe=>(Pe&&m.push(Pe),Pe),Be=(Pe,nt,Ge,ke,Ve,ct,We)=>ge(M(D.P(Pe,nt,Ge),ke,Ve,ct,D.turn,We)),Z=s("#4f6fae",{roughness:.8}),$e=s("#8a7660"),Ie=(Pe,nt,Ge)=>D.P(B+Pe,H+nt,Ge);Be(B,H,.5,20,1,11,Oe),Be(B,H,4.4,19,7.4,10.2,Z);for(let Pe of[-1,1])Be(B+Pe*6.4,H+k+.1,4.6,5.4,6.4,.3,s("#456099"));Be(B,H+k+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),Be(B,H,8.2,19.5,.4,10.7,s("#1c2446"));{let ke=[[Ie(-X,k,8.3),Ie(X,k,8.3),Ie(X,k,19),Ie(-X,k,19)],[Ie(X,-k,8.3),Ie(-X,-k,8.3),Ie(-X,-k,17.4),Ie(X,-k,17.4)],...[-1,1].map(ct=>[Ie(ct*X,-k,8.3),Ie(ct*X,k,8.3),Ie(ct*X,k,19),Ie(ct*X,-k,17.4)])];ge(n(r(ke,ct=>ct<2?[0,0,1.4,1]:[0,0,.8,1]),ot,!0));let Ve=(ct,We,gt)=>Ie(ct,We,gt+(We+k)/(2*k)*(19-17.4)+17.4);ge(n(r([[Ve(-X-.9,k+1.4,.95),Ve(X+.9,k+1.4,.95),Ve(X+.9,-k-3.4,.95),Ve(-X-.9,-k-3.4,.95)]]),Y("#4a4d50"),!0)),ge(n(r([[Ve(-X-.9,k+1.4,-.35),Ve(X+.9,k+1.4,-.35),Ve(X+.9,k+1.4,.95),Ve(-X-.9,k+1.4,.95)],[Ve(-X-.9,-k-3.4,-.1),Ve(X+.9,-k-3.4,-.1),Ve(X+.9,-k-3.4,.95),Ve(-X-.9,-k-3.4,.95)],...[-1,1].map(ct=>[Ve(ct*(X+.9),-k-3.4,-.1),Ve(ct*(X+.9),k+1.4,-.35),Ve(ct*(X+.9),k+1.4,.95),Ve(ct*(X+.9),-k-3.4,.95)]),[Ve(-X-.9,k+1.4,-.1),Ve(X+.9,k+1.4,-.1),Ve(X+.9,-k-3.4,-.1),Ve(-X-.9,-k-3.4,-.1)]]),st,!0))}for(let Pe of[-1,1])Be(B+Pe*3.75,H+k+.15,15.6,6.6,4.4,.25,s("#1f2850")),Be(B+Pe*7.15,H+k+.2,15.6,.25,4.5,.3,st),Be(B+Pe*9.45,H+k+.1,13.6,.3,10.4,.3,st),Be(B+Pe*3.75,H+k+.22,13.3,6.8,.2,.3,st);Be(B,H+k+.22,15.6,.55,4.8,.35,s("#e9e4c9")),Be(B,H+k+.2,11.2,9.4,2.4,.25,st);{let Jt=function(He){ge(E(p,$e,He))},Pe=-X-2.7,nt=[],Ge=(He,y,V,xe,ce,de)=>nt.push([Ie(He,y,V),xe,ce,de,D.turn]);Ge(Pe,2.2,8.4,5.2,.35,6.2);for(let He of[Pe-2.4,Pe+2.4])for(let y of[5,-.7])Ge(He,y,4.2,.4,8.4,.4);for(let[He,y,V,xe]of[[Pe,5.1,5.2,.25],[Pe-2.5,2.2,.25,6]]){Ge(He,y,11.7,V,.3,xe),Ge(He,y,9.2,V,.2,xe);let ce=8;for(let de=0;de<=ce;de++)Ge(He+(V>1?(de/ce-.5)*V:0),y+(xe>1?(de/ce-.5)*xe:0),10.2,.16,3,.16)}let ke=11,Ve=-1,ct=.98,We=8.4/ke;for(let He=0;He<ke;He++){let y=Ve-He*ct,V=8.4-(He+1)*We;Ge(Pe,y,V+.1,4.2,.2,1.1),Ge(Pe-2.2,y,V+1.75,.16,3.4,.16),Ge(Pe+2.2,y,V+1.75,.16,3.4,.16)}Jt(nt);let gt=[];for(let He of[Pe-2.2,Pe+2.2])for(let[y,V]of[[3.45,.3],[.1,.7]])gt.push([Ie(He,Ve+.5,8.4+y-.4),Ie(He,Ve-ke*ct+.4,y),Ie(He,Ve-ke*ct+.4,y+V),Ie(He,Ve+.5,8.4+y+V-.4)]);ge(n(r(gt),Y("#8a7660"),!0)),Be(B-X-.1,H+1.6,11.9,.25,6.6,3,st)}}let Ue=o(512,128,(D,B,H)=>{D.fillStyle="#d3ad77",D.fillRect(0,0,B,H);for(let X=0;X<170;X++){D.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,D.lineWidth=1+a()*2;let k=a()*H;D.beginPath(),D.moveTo(0,k),D.bezierCurveTo(B*.3,k+a()*14-7,B*.6,k+a()*14-7,B,k),D.stroke()}D.fillStyle="rgba(70,40,15,.45)";for(let X=0;X<8;X++)D.fillRect(X*64,0,1.8,H)}),lt=new rn({map:Ue,roughness:.85,side:Lt}),vt=Y("#4b372b"),q=Y("#4a4d50"),Re=s("#c59d64"),Xe=(D,B,H,X,k,ge,Be,Z,$e)=>{let Ie=k+ge,Pe=Math.PI/2-B*Math.PI/4+D.turn,nt=(He,y,V)=>D.by(B,He,y,V),Ge=(He,y,V,xe,ce,de,Ke=de)=>[nt(He,V,ce),nt(y,xe,ce),nt(y,xe,Ke),nt(He,V,de)],ke=ot,Ve=Be?1:0,ct=(H+X)/2,We=X-H;n(r([Ge(H,X,Ie,Ie,Ve,7.9),Ge(H,H,k,Ie,Ve,9,7.9),Ge(X,X,k,Ie,Ve,9,7.9)],He=>He?[0,0,.5,1]:[0,0,3,1]),ke,!0),n(r([Ge(H+.2,X-.2,Ie-.15,Ie-.15,Ve,7.8),Ge(H+.15,H+.15,k+.5,Ie,Ve,8.8,7.8),Ge(X-.15,X-.15,k+.5,Ie,Ve,8.8,7.8)],He=>He?[0,0,.5,1]:[0,0,1,1]),Be?vt:lt,!1),Be&&M(nt(ct,(k+Ie)/2,.5),We,1,ge,Pe,Oe),n(r([[nt(H-1,k-1.8,9.9),nt(X+1,k-1.8,9.9),nt(X+1,Ie+1,8.1),nt(H-1,Ie+1,8.1)]]),q,!0),n(r([Ge(H-1,X+1,k-1.85,k-1.85,8.8,9.95),Ge(H-1.05,H-1.05,k-1.8,Ie+1,9.1,9.95,8.15).map((He,y)=>y===1?nt(H-1.05,Ie+1,7.3):He),Ge(X+1.05,X+1.05,k-1.8,Ie+1,9.1,9.95,8.15).map((He,y)=>y===1?nt(X+1.05,Ie+1,7.3):He),Ge(H-1,X+1,Ie+1.05,Ie+1.05,7.4,8.15)]),st,!1);let gt=[],Jt=s("#24272b");for(let He=0;He<5;He++)gt.push([nt(pn(H+.3,X-.3,He/4),k,4.5),He%4?.35:.8,9,He%4?.35:.8,Pe]);if(E(p,st,gt.filter((He,y)=>!(y%4)||!Be)),Be&&E(p,Jt,gt.filter((He,y)=>y%4)),Be||E(p,st,[H,X].map(He=>[nt(He,Ie,4),.8,8,.8,Pe])),M(nt(ct,Ie-1.6,Ve+1.6),We-2,.3,1.5,Pe,Be?s("#4a608c"):Re),M(nt(ct,Ie-.5,Ve+2.9),We-2,1.2,.3,Pe,Be?s("#4a608c"):Re),$e&&(n(r([Ge(X-5,X,k-.1,k-.1,0,9)],()=>[0,0,.5,1]),ot,!0),n(r([Ge(X-4.9,X-.1,k+.1,k+.1,0,8.9)],()=>[0,0,.3,1]),lt,!1),E(p,st,[[nt(X-5,k-.1,4.5),.5,9,.5,Pe]])),n(r([Ge(H,X-($e?9:5),k,k,0,Be?6:$e?8.6:3.8)],()=>[0,0,We/3,1.6]),z,!1,!1),Be){let He=[],y=[];for(let Ke of[-.3,0,.3])for(let pt of[Ie+.1,Ie-.3])He.push([nt(ct+Ke*We,pt,6.2),2.9,1.7,.25,Pe]),y.push([nt(ct+Ke*We,pt+(pt>Ie?.1:-.1),6.2),2.3,1.1,.3,Pe]);E(p,st,He),E(p,s("#2b3440"),y),n(new Kt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(nt(B<0?X-2.4:H+2.4,k+3,2.5));let xe=o(512,64,(Ke,pt,Je)=>{Ke.fillStyle="#f4f5f2",Ke.fillRect(0,0,pt,Je),Ke.fillStyle="#27407c",Ke.font="bold 50px Arial",Ke.textAlign="center",Ke.textBaseline="middle",[...Z].forEach((at,Et)=>Ke.fillText(at,pt/2+(Et-(Z.length-1)/2)*50,Je/2+3))}),ce=k-2,de=(Ke,pt)=>nt(ct-B*Ke,ce,pt);n(r([[de(-4.4,8.75),de(4.4,8.75),de(4.4,9.95),de(-4.4,9.95)]],()=>[0,0,1,1]),new rn({map:xe,side:Lt}),!1,!1)}};Xe(j,1,42,68,18,10,!1,"",!0),Xe(j,-1,46,74,18,10,!1),Xe(le,1,21,45,27.4,10,!0,"VISITORS"),Xe(le,-1,24,48,21.6,10,!0,"HOME");let rt=(D,B)=>E(p,B,D.flatMap(([H,X])=>{let k=(ge,Be,Z)=>H.clone().add(new J(ge*Math.cos(X)+Z*Math.sin(X),Be,-ge*Math.sin(X)+Z*Math.cos(X)));return[[k(0,2.5,0),6.4,.25,2.6,X],[k(0,1.5,2.4),6.4,.2,.9,X],[k(0,1.5,-2.4),6.4,.2,.9,X],[k(-2,1.2,0),.3,2.4,3.6,X],[k(2,1.2,0),.3,2.4,3.6,X]]}));rt([[le.by(-1,15,29.5),ve],[le.by(1,12,34),ve+Math.PI/2],[T(133,-25.5),ve],[T(144,-26),ve]],s("#2b56a8")),rt([[le.by(-1,58,25),ve],[T(155,-26.5),ve],[T(214,-20),ve],[T(214,23),ve]],s("#6b5a49"));{let H=Math.cos(ve+Math.PI/2),X=Math.sin(ve+Math.PI/2),k=T(140,-76),ge=(He,y,V)=>new J(k.x+He*H+V*X,k.y+y,k.z-He*X+V*H),Be=[],Z=["#77736c","#8a857b","#625f5a","#7f7566"].map(He=>s(He,{flatShading:!0})),$e=[[],[],[],[]],Ie=ve+Math.PI/2;M(ge(0,1.35,0),6,2.9,3.5,Ie,s("#4a4742"));for(let He=0;He<5;He++){let y=.28+He*.6,V=He%2*.55;for(let xe of[-1,1]){for(let ce=-3.2+V;ce<3.3;ce+=1.08)$e[Math.floor(a()*4)].push([ge(ce+a()*.2,y,xe*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,Ie+a()*.2-.1]);for(let ce=-1.5+V;ce<1.6;ce+=1.05)$e[Math.floor(a()*4)].push([ge(xe*(3.12+a()*.22),y,ce),.7,.56+a()*.1,.95+a()*.25,Ie+a()*.2-.1])}}$e.forEach((He,y)=>E(new Yi(.62,0),Z[y],He.map(([V,xe,ce,de,Ke])=>[V,xe,ce,de,Ke])));let Pe=13,nt=Array.from({length:Pe},(He,y)=>{let V=y/Pe*6.2832,xe=.9+a()*.2;return[Math.cos(V)*5.3*xe,Math.sin(V)*3.2*xe]}),Ge=[],ke=(He,y,V)=>nt.map(([xe,ce],de)=>ge(xe*He,y+Math.sin(de*2.3+V)*.08,ce*He)),Ve=ke(.9,2.85,0),ct=ke(1,3.3,1),We=ke(.97,3.85,2),gt=ke(.6,4.02,3),Jt=ge(0,4.05,0);for(let He=0;He<Pe;He++){let y=(He+1)%Pe;Ge.push([Ve[y],Ve[He],ct[He],ct[y]],[ct[y],ct[He],We[He],We[y]],[We[y],We[He],gt[He],gt[y]],[gt[y],gt[He],Jt,Jt],[Ve[He],Ve[y],ge(0,2.85,0),ge(0,2.85,0)])}n(r(Ge),Y("#8b8a84",{flatShading:!0}),!0)}M(T(272,58,2.8),9,4.6,6,ve-.3,s("#b3282a")),M(T(272,58,5.3),9.4,.4,6.4,ve-.3,s("#2a2c30"));{let D=[];for(let k=-48;k<106;k+=6)D.push([T(k,-60.5,.3),5.8,1.5,1.6,ve]);E(p,s("#86857f"),D);let[B,H]=[177,-51];M(T(B,H,4),20,8.4,8,ve,s("#d9d8cd"));let X=[];for(let k=-9;k<=9;k++)for(let ge of[-4.05,4.05])X.push([T(B+k,H+ge,4),.25,7.8,.2,ve]);E(p,s("#bfbeb2"),X)}re([[198,-44],[150,-44],[104,-43],[103,-25]].map(([D,B])=>T(D,B)),8,P,.2);{let D=n(new Mn(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);D.scale.set(1,.13,1),D.position.copy(T(118,-36,-.15)),E(p,s("#f2efe6"),[[T(118,-36,.5),.45,.16,1.9,ve],[T(165,-36,.06),1.4,.2,1.4,ve+Math.PI/4]])}{let D=new An,B=s("#1f5a3a",{roughness:.8}),H=s("#eef0ea",{roughness:.6}),X=o(256,128,(Pe,nt,Ge)=>{Pe.fillStyle="#6f7376",Pe.fillRect(0,0,nt,Ge);for(let ke=0;ke<12;ke++)for(let Ve=-1;Ve<18;Ve++)Pe.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,Pe.fillRect(Ve*16+ke%2*8,ke*Ge/12,15,Ge/12-1)}),k=new rn({map:X,roughness:.95,side:Lt});D.position.copy(T(213,4)),D.rotation.y=(Ee?Math.PI/2:0)-Math.PI/4,i.add(D);let ge=(Pe,nt,Ge,ke,Ve,ct,We)=>{let gt=new It(p,We);return gt.scale.set(Pe,nt,Ge),gt.position.set(ke,Ve,ct),gt.castShadow=gt.receiveShadow=!0,D.add(gt),gt};ge(22,9,11,0,4.5,-1,B);for(let Pe of[-10.8,10.8])ge(.9,9,.9,Pe,4.5,7.2,H),ge(.7,9,.7,Pe,4.5,4.5,H);ge(10.5,4.6,.3,.6,5.6,4.6,H),ge(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let Pe=1;Pe<6;Pe++)ge(9.7,.08,.35,.6,3.7+Pe*.63,4.75,s("#b9bab3"));ge(11.4,.35,1.6,.6,3.3,5.2,H),ge(2.2,2.6,.3,-7.8,5.6,4.6,H),ge(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let Pe=0;Pe<4;Pe++)ge(2.2,.6,.2,8.6,7.2-Pe*.85,4.6,H);let Be=(Pe,nt,Ge)=>new J(Pe,nt,Ge),Z=new It(r([[Be(-12.2,9.1,8.6),Be(12.2,9.1,8.6),Be(12.2,13,-1),Be(-12.2,13,-1)],[Be(-12.2,13,-1),Be(12.2,13,-1),Be(12.2,9.1,-8),Be(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),k);Z.castShadow=!0,D.add(Z),ge(24.6,.8,.4,0,8.9,8.6,H);for(let Pe of[-11.05,11.05]){let nt=new It(r([[Be(Pe,9,7.6),Be(Pe,9,-7),Be(Pe,12.8,-1),Be(Pe,12.8,-.9)]]),Y("#1f5a3a"));D.add(nt)}for(let Pe of[13,21.4]){let nt=new It(new Kt(1,1,3,10),s("#191b1e"));nt.position.set(Pe,1.5,2.6),D.add(nt)}let $e=[],Ie=(Pe,nt,Ge,ke,Ve)=>{for(let ct=0;ct<Ve;ct++)$e.push([T(pn(Pe,Ge,ct/(Ve-1)),pn(nt,ke,ct/(Ve-1)),.7),3.4,1.7,1.8,ve+a()*.3])};Ie(203,-28,228,-28,5),Ie(230,-22,230,24,7),Ie(203,29,228,29,5),E(p,s("#5d5e60"),$e)}ye(...(D=>[D.x,-D.z])(j.P(...t(g+4,-3.7))),34,j.P(...t(g+4,-3.7)).y),n(new Kt(.14,.22,30,7),P,!1).position.copy(le.P(...t(g+7,1),15));{let D=[],B=[];for(let[ke,Ve]of[[-17,24],[-26,14]]){let ct=We=>-We*Ht+le.turn;for(let We=0;We<5;We++){let gt=Jt=>{let[He,y]=t(g+9+We*2.3,ke);return le.P(He+Jt*Math.cos(ke*Ht),y-Jt*Math.sin(ke*Ht),1.2+We*1.2)};D.push([gt(0),Ve,.28,1.4,ct(ke)]);for(let Jt of[-Ve/2+.2,0,Ve/2-.2]){let He=gt(Jt),y=1.2+We*1.2;He.y-=y/2,B.push([He,.2,y,.2,ct(ke)])}}}E(p,s("#b9bec2",{metalness:.4,roughness:.4}),D),E(p,s("#6f767b"),B);let[H,X]=t(g+15,4),k=[];for(let ke=0;ke<16;ke++){let Ve=ke/16*6.283;k.push([le.P(H+Math.cos(Ve)*9,X+Math.sin(Ve)*7,.5),2.6,1.8,2,a()*3])}E(new Yi(.6,0),s("#8b8984",{flatShading:!0}),k),E(new Mn(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([ke,Ve,ct])=>[le.P(H+ke,X+Ve,ct*.6),ct,ct,ct]));let ge=(ke,Ve,ct)=>le.by(1,ke,Ve,ct),Be=[],Z=[],$e=Math.PI/4+le.turn;for(let[ke,Ve,ct,We]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])Be.push([ge(ke,ct,0),ge(Ve,We,0),ge(Ve,We,11),ge(ke,ct,11)]);Be.push([ge(100,45,11),ge(168,45,11),ge(168,59,11),ge(100,59,11)]),n(r(Be,ke=>ke===2||ke===3?[0,0,5,4]:[0,0,22,ke===4?5:4]),z,!1,!1);for(let ke of[100,117,134,151,168]){for(let Ve of[45,59])Z.push([ge(ke,Ve,5.5),.3,11,.3,$e]);Z.push([ge(ke,52,11),.3,.3,14,$e])}for(let ke of[45,59])Z.push([ge(134,ke,11),68,.3,.3,$e]);E(p,P,Z);let Ie=s("#e0a92a"),Pe=s("#2f62b5"),nt=s("#b8402f"),Ge=(ke,Ve,ct,We,gt,Jt,He,y=0)=>M(T(ke,Ve,ct),We,gt,Jt,ve+y,He);for(let ke of[268,288]){Ge(ke,-154,5,.6,10,.6,Pe);for(let Ve of[-1,1]){let ct=Ge(ke,-154+Ve*2,5,.45,10.6,.45,Pe);ct.rotation.order="YXZ",ct.rotation.x=Ve*.38}}Ge(278,-154,10,21,.5,.5,Pe);for(let ke of[274,282])Ge(ke,-154,2,2,.3,1,s("#22252a")),Ge(ke,-154,6,.1,8,.1,P);Ge(302,-157,5,8,.5,8,Ie);for(let[ke,Ve]of[[298,-161],[306,-161],[298,-153],[306,-153]])Ge(ke,Ve,5.5,.6,11,.6,Pe);Ge(302,-157,11.2,9.4,.6,9.4,nt);{let ke=Ge(293,-157,2.7,12,.3,3,Ie);ke.rotation.order="YXZ",ke.rotation.z=.46;for(let Ve of[-1.5,1.5]){let ct=Ge(293,-157+Ve,3,12,.9,.2,nt);ct.rotation.order="YXZ",ct.rotation.z=.46}Ge(308,-157,2.8,.3,5.6,2.6,Pe)}for(let[ke,Ve]of[[259,-214],[259,-206],[279,-6]])M(T(ke,Ve,4),4,8,4,ve,s("#2f7a4b")),M(T(ke,Ve,8.2),4.4,.5,4.4,ve,s("#e9ecea"));re([Ae(26,72),...Array.from({length:13},(ke,Ve)=>Ae(85,48-Ve*8)),Ae(26,-72)].map(([ke,Ve])=>T(ke,Ve)),3.4,te,.35),re([Ae(18,84),Ae(-9,40),Ae(-9,-40),Ae(18,-84)].map(([ke,Ve])=>T(ke,Ve)),8,P,.2),E(p,s("#fff"),[Ae(50,-45),Ae(70.7,0),Ae(50,45)].map(([ke,Ve])=>[T(ke,Ve,.15),1.3,.25,1.3,ve]))}{let[D,B]=[-398,-161],H=s("#3d4348"),X=s("#b9ad97"),k=Ee?0:-Math.PI/2;for(let ge of[-1,1])M(T(D+14,B+ge*62,3.6),30,7.2,9,k+ge*Math.PI/4*-1+Math.PI/4*1,X),M(T(D+14,B+ge*62,7.6),33,.8,12,k+ge*Math.PI/4*-1+Math.PI/4,H);re([T(D+6,B-40),T(D-22,B-14),T(D-22,B+14),T(D+6,B+40)],16,P,.3),E(p,s("#fff"),[[D+127,B],[D+64,B-64],[D+64,B+64]].map(([ge,Be])=>[T(ge,Be,.2),1.4,.3,1.4,ve]))}{let D=Ee?j:le,B=o(512,Ee?300:256,(Ge,ke,Ve)=>{Ge.fillStyle="#f4f5f2",Ge.fillRect(0,0,ke,Ve);let ct=Ee?74:8;Ge.fillStyle="#2446a4",Ge.fillRect(8,ct,ke-16,Ve-ct-8),Ge.textAlign="center",Ge.font="bold 40px Arial",Ge.fillStyle="#f4f5f2",Ge.fillText("HOME",92,ct+46),Ge.fillText("GUEST",ke-96,ct+46),Ge.font="bold 30px Arial",Ge.fillText("INN",256,ct+140);for(let[We,gt]of[["BALL",96],["STRIKE",256],["OUT",ke-96]])Ge.fillText(We,gt,Ve-44);Ge.fillStyle="#15181c",Ge.fillRect(48,ct+58,88,66),Ge.fillRect(ke-140,ct+58,88,66),Ge.fillRect(232,ct+24,48,78)}),[H,X,k,ge,Be]=Ee?[123,20,15,8.8,12]:[168,22,14,7,17],Z=D.by(-1,H,X,Be),$e=new An,Ie=s(Ee?"#6a5a48":"#3b3a3c");$e.position.copy(Z),$e.lookAt(D.P(0,30,Be-3));let Pe=new It(p,s("#83898d")),nt=new It(new Ln(k,ge),new on({map:B,color:"#c9c9c9"}));Pe.scale.set(k+.4,ge+.4,.8),Pe.castShadow=!0,nt.position.z=.45,$e.add(Pe,nt);for(let Ge of[-k*.25,k*.25]){let ke=new It(p,Ie);ke.scale.set(1.1,Be,.9),ke.position.set(Ge,-Be/2-1,-.7),$e.add(ke)}i.add($e)}let ht=["oak","oak","bare","bare","bare","birch","pine","pine"].map(D=>({k:D,l:[],m:new on({map:be(D),alphaTest:.32,side:Lt,color:D==="pine"?"#b9c5b2":"#cfcdca"})})),ft=(D,B,H,X)=>[[0,0],[X,0],[-X,0],[0,X],[0,-X]].some(([k,ge])=>oe(D,B+k,H+ge)),Nt=(D,B,H,X)=>{let k=Math.hypot(D,B),ge=Math.atan2(D,B)/Ht,Be=w(1,D,B),Z=w(-1,D,B),$e=_(1,D,B),Ie=_(-1,D,B);return Math.abs(ge)<=47&&k<g+9||$e>-34&&$e<g+12&&Be>-2&&Be<H($e)||Ie>-34&&Ie<g+12&&Z>-2&&Z<X(Ie)||k<52},qe=(D,B)=>{if([Se,ut].some(k=>ft(k,D,B,5))||ft(ee,D,B,12)||me.some(k=>ft(k,D,B,6))||[tt,xt,K].some(k=>ft(k,D,B,4))||D>150&&D<200&&B<-24&&B>-96||D>-64&&D<200&&B<-20&&B>-104||Nt((D-B)*R,(D+B)*R,()=>30,k=>k<78?36:k<130?27:12))return!0;let H=-100-B,X=D+12;return!!Nt((H-X)*R,(H+X)*R,k=>k>88&&k<176?66:40,()=>30)},Gt=T(45,-12),Tt=(D,B,H,X,k)=>{let ge=k??(X?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),Be=ge>5?.48:.7;ht[ge].l.push([T(D,B,-.5),H*Be,H,H*Be,a()*6])};for(let D=-500;D<560;D+=10)for(let B=-520;B<460;B+=10){let H=D+a()*9,X=B+a()*9,k=T(H,X),ge=C(H,X);if(ge>.1&&ge<7.5||Math.hypot(k.x-Gt.x,k.z-Gt.z)>432||qe(H,X))continue;let Be=[[34,0],[-34,0],[0,34],[0,-34]].some(([$e,Ie])=>qe(H+$e,X+Ie));if(a()>(Be?.97:.46))continue;let Z=a()<(X<-230&&H<40&&H>-110?.75:X<-100?.3:.24);Tt(H,X,(Z?50:43)*(.72+a()*.5),Z)}for(let[D,B,H,X]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])Tt(D,B,H,X>5,X);let dt=[[0,0]];for(let D of[70,130,196])for(let B=-45;B<=45;B+=7.5)dt.push(t(D,B));for(let D of[-1,1])dt.push([D*62,26],[D*40,6]);let Wt=(D,B,H)=>{let X=D.x,k=-D.z,ge=Math.atan2(B.x-X,-B.z-k),Be=dt.map(([$e,Ie])=>[Math.atan2($e-X,Ie-k),Math.hypot($e-X,Ie-k)]),Z=($e,Ie)=>Math.abs((($e-Ie)/Ht+540)%360-180);return H.map(([$e,Ie,Pe])=>{let nt=$e.x-X,Ge=-$e.z-k,ke=Math.hypot(nt,Ge),Ve=Math.atan2(nt,Ge);if(ke<120&&Z(Ve,ge)<85||ke<Ie*.9)return!0;let ct=Math.atan(Ie*.5/ke)/Ht+1.5;return Be.some(([We,gt])=>ke<gt&&Z(Ve,We)<ct&&D.y*(1-ke/gt)<$e.y+Pe*.97)})},xn=[[e(0,Ee?-106:-124,Ee?47:54),e(0,66)],[e(0,-62,31),e(0,105)]];for(let D of ht)D.l.sort((B,H)=>B[0].lengthSq()-H[0].lengthSq());for(let D of ht){let B=E(Te,D.m,D.l);B&&(B.renderOrder=1,B.frustumCulled=!1,S.push({m:B,hide:(H=>X=>X?Wt(X.E,X.A,D.l):H??=xn.map(([k,ge])=>Wt(k,ge,D.l)).reduce((k,ge)=>k.map((Be,Z)=>Be||ge[Z])))(null),at:D.l.map(H=>H[0]),was:D.l.map((H,X)=>{let k=new Xt;return B.getMatrixAt(X,k),k})}))}{let D=o(4096,256,(H,X,k)=>{H.clearRect(0,0,X,k);for(let[ge,Be,Z]of[[100,.92,.5],[160,.74,.22]]){for(let $e=0;$e<ge;$e++){let Ie=k*Be*(.72+a()*.28),Pe=a()*X;H.drawImage(ht[a()<.3?6:Math.floor(a()*5)].m.map.image,Pe-Ie*.36,k-Ie,Ie*.72,Ie)}H.globalCompositeOperation="source-atop",H.fillStyle=`rgba(170,162,158,${Z})`,H.fillRect(0,0,X,k),H.globalCompositeOperation="source-over"}});D.wrapS=Nn;let B=new It(new Kt(465,465,86,72,1,!0),new on({map:D,side:En,transparent:!0,alphaTest:.3}));D.repeat.x=2,B.position.set(Gt.x,Ee?31:40,Gt.z),i.add(B)}{let D=o(256,128,(H,X,k)=>{H.clearRect(0,0,X,k);for(let ge=0;ge<230;ge++){let Be=X*(.5+(a()-.5)*.5),Z=(Be-X/2)/X*2.4+(a()-.5)*.8,$e=k*(.35+a()*.6);H.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],H.lineWidth=1+a()*1.8,H.beginPath(),H.moveTo(Be,k),H.quadraticCurveTo(Be+Z*$e*.3,k-$e*.6,Be+Z*$e*.8,k-$e),H.stroke(),a()<.5&&(H.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],H.fillRect(Be+Z*$e*.7,k-$e*.9,5,4))}}),B=[];for(let H=-330;H<420;H+=8)for(let X=-400;X<340;X+=8){let k=H+a()*7,ge=X+a()*7,Be=Math.hypot(k-(Ee?0:60),ge-(Ee?-190:60));if(Be>330||qe(k,ge)||a()>(Be<210?.85:.3))continue;let Z=4+a()*5;B.push([T(k,ge,-.3),Z*1.9,Z,Z*1.9,a()*6])}E(Te,new on({map:D,alphaTest:.4,side:Lt,color:"#c9bda9"}),B)}{let D=o(512,128,(X,k,ge)=>{X.clearRect(0,0,k,ge);for(let Be=0;Be<900;Be++){let Z=a()*k,$e=ge*(.25+a()*.6);X.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],X.lineWidth=1+a()*1.6,X.beginPath(),X.moveTo(Z,ge),X.quadraticCurveTo(Z+a()*14-7,ge-$e*.6,Z+a()*34-17,ge-$e),X.stroke()}}),B=[],H=(X,k)=>X.slice(0,-1).forEach((ge,Be)=>{let Z=X[Be+1];B.push([ge,Z,Z.clone().setY(Z.y+k),ge.clone().setY(ge.y+k)])});D.wrapS=Nn;for(let X of[5,12,20]){let k=[];for(let ge=-45;ge<=9;ge+=3)k.push(j.P(...t(g+X+a()*2,ge)));H(k,5+X*.2)}for(let X of[13,21,30]){let k=[];for(let ge=80;ge<=206;ge+=9)k.push(j.by(-1,ge,(ge<130?8:0)+X+a()*3));H(k,5+X*.14)}for(let X of[5,12]){let k=[];for(let ge=26;ge<=45;ge+=3)k.push(le.P(...t(g+X,ge)));H(k,5+X*.2)}n(r(B,X=>[X*.31,0,X*.31+.31,1]),new on({map:D,alphaTest:.35,side:Lt,color:"#ded3c0"}),!1,!1)}let qn=Ee?le:j;for(let D of Ee?[-1,1]:[1])for(let B=78;B<(Ee?170:104);B+=7+a()*12)h.push(qn.by(D,B,(Ee&&D>0?34:24)+a()*4));for(let D=0;D<7;D++)h.push(T(201-a()*1.5,-12+D*4+a()*2));for(let D=0;D<9;D++)h.push(T(66+D*4.4+a()*3,Ee?-66-a()*6:-46-a()*10));return pe.thin=D=>{for(let B of S)B.m.count=Math.ceil(B.at.length*(.25+.75*D))},pe}function k_({S:i,V:e,pol:t,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:u,put:f,run:d,link:m,pipe:S,yellow:g,box:p,offOf:v,alongOf:E,later:M,woods:I,paintTree:w,cross:_,flagpole:A}){let z=[21.8,230.5],P=74/99.6,te=-66.6/99.6,re=(C,T,N=0)=>e(z[0]+P*C-te*T,z[1]+te*C+P*T,N),se=(C,T)=>(C-z[0])*-te+(T-z[1])*P,pe=Math.atan2(-te,P)*-1,be=(C,T)=>{let N=Math.atan2(C,T)/Ht,F=Math.hypot(C,T);return N>-46&&N<-9&&F>207+Math.max(0,N+20)*1.6&&F<330&&se(C,T)<-13},Te=(C,T={})=>s(C,{side:Lt,...T});{let N=new Ln(1300,1300,170,170);N.rotateX(-Math.PI/2),N.translate(0,0,-60);let F=N.attributes.position,j=[],le=new Ot,ve=new Ot("#5f7236"),oe=new Ot("#7d7a45"),Se=new Ot("#97928b"),ee=new Ot("#6b5239");for(let $=0;$<F.count;$++){let _e=F.getX($),me=-F.getZ($),Fe=Math.hypot(_e,me),Ae=Math.atan2(_e,me)/Ht,tt=Fe<212&&Math.abs(Ae)<70||Math.max(Math.abs(_e),Math.abs(me))<60;F.setY($,tt?-.8:-.25),le.copy(ve).lerp(oe,a()*.9),(v(1,_e,me)>38&&E(1,_e,me)<175&&(me>-60||_e>40)||Fe>345&&Ae<0&&Ae>-75)&&le.lerp(ee,.55+a()*.4),be(_e,me)&&le.copy(Se).multiplyScalar(.9+a()*.16),j.push(le.r,le.g,le.b)}N.setAttribute("color",new zt(j,3)),N.computeVertexNormals();let ae=o(512,512,($,_e)=>{$.fillStyle="#fff",$.fillRect(0,0,_e,_e);for(let me=0;me<9e3;me++)$.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],$.globalAlpha=.2+a()*.4,$.fillRect(a()*_e,a()*_e,1+a()*3,1+a()*3)});ae.wrapS=ae.wrapT=Nn,ae.repeat.set(30,30),n(N,new rn({vertexColors:!0,map:ae,roughness:1}),!1).receiveShadow=!1}n(r([[re(-420,-11,.06),re(520,-11,.06),re(520,11,.06),re(-420,11,.06)]]),Te("#6e6e73"),!1);{let C=[];for(let T=-300;T<420;T+=26)C.push([re(T,-.25,.12),re(T+12,-.25,.12),re(T+12,.25,.12),re(T,.25,.12)]);n(r(C),Te("#cfc27a"),!1)}{let C=[],T=[];for(let N of[-250,-150,-58,34,200])C.push([re(N,14,16),.9,32,.9,0]),T.push([re(N,14,29),7,.5,.5,pe+Math.PI/2]);u(new Kt(.42,.55,1,7),s("#6d5a48"),C),u(p,s("#5d4c3d"),T)}{let C=[];for(let F=-45;F<=45;F+=3)C.push(e(...t(l(F)+.3,F)));d(C,4,g,.34);let T=[],N=(F,j)=>e(...t(l(F)-.1,F),j);for(let[F,j]of[[-12,-4],[-2.4,14.6]])for(let le=0,ve=6;le<ve;le++){let oe=pn(F,j,le/ve),Se=pn(F,j,(le+1)/ve);T.push([N(oe,.25),N(Se,.25),N(Se,3.75),N(oe,3.75)])}n(r(T),Te("#1d5f45",{roughness:.85}),!0),u(new Kt(1,1,1,7),S,[-4,-3.2,-2.4].map(F=>[N(F,2.3),.24,4.6,.24]))}d([e(...t(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,S,.22),d([e(...t(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,S,.22);{let C=[h(-1,14,27),e(-15,-20),e(12,-20),h(1,14,24)],T=s("#8a7862");d(C,14,S,.22),d(C,7,S,.16),M.push(n(r([[e(-15,-20,14),e(12,-20,14),e(12,-15.5,18),e(-15,-15.5,18)]],()=>[0,0,9,2]),m,!1,!1));for(let N=0;N<3;N++){let F=C[N].clone().lerp(C[N+1],.5),j=C[N+1].clone().sub(C[N]);F.y=.5,f(F,j.length(),1,.5,-Math.atan2(j.z,j.x),T)}n(r([[e(-13,-20.3,1.4),e(9.5,-20.3,1.4),e(9.5,-20.3,6.2),e(-13,-20.3,6.2)]]),Te("#174f3a",{roughness:1}),!0)}M.push(f(e(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[C,T,N,F]of[[-1,17,39,24],[1,14,34,20]]){let j=($,_e,me)=>h(C,$,_e,me),le=F+9,ve=s("#1f3a2c"),oe=($,_e,me,Fe,Ae,tt)=>[j($,me,Ae),j(_e,Fe,Ae),j(_e,Fe,tt),j($,me,tt)],Se=Math.PI/2-C*Math.PI/4;C<0?n(r([oe(T,N,le,le,.6,6.6),oe(T,T,F,le,.6,6.8),oe(N,N,F+3,le,.6,6.8)]),Te("#1f7152",{roughness:.9}),!0):n(r([oe(T,T,F,le,0,7),oe(N,N,F,le,0,7)],()=>[0,0,3,2.3]),m,!1,!1),n(r([[j(T-1.4,F-2,8.8),j(N+1.4,F-2,8.8),j(N+1.4,le+1,7.3),j(T-1.4,le+1,7.3)]]),Te("#33423b"),!0),n(r([oe(T-1.4,N+1.4,F-2,F-2,7.7,8.7),oe(T-1.4,N+1.4,le+1,le+1,6.4,7.25)]),Te("#1a2f24"),!1),n(r([oe(T-1.4,N+1.4,F-2.05,F-2.05,8.68,8.92)]),Te("#c9d2cf"),!1),f(j((T+N)/2,le-1.6,1.7),N-T-2,.25,1.4,Se,s("#b9bdb8")),f(j((T+N)/2,le-.3,3),N-T,.5,.3,Se,ve),f(j((T+N)/2,F,.5),N-T,1,.4,Se,ve);let ee=[],ae=4;for(let $=0;$<=ae;$++)for(let _e of[F,le])ee.push([j(pn(T+.3,N-.3,$/ae),_e,_e===F?3.8:3.4),.5,_e===F?7.6:6.8,.5,Se]);u(p,ve,ee);for(let $=0;$<=ae;$++)for(let _e of[-1,1]){let me=pn(T+.3,N-.3,$/ae),Fe=j(me,F,5.6),Ae=j(vn(me+_e*2.3,T,N),F,7.7),tt=Fe.distanceTo(Ae);if(tt<2.4)continue;let ut=n(new Kt(.2,.2,tt,5),ve,!1);ut.position.copy(Fe).lerp(Ae,.5),ut.quaternion.setFromUnitVectors(new J(0,1,0),Ae.clone().sub(Fe).normalize())}if(n(r([oe(T,N-3.5,F,F,1,6.6)],()=>[0,0,6,1.9]),m,!1,!1),n(new Kt(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(j(N-2,F+3,1.5)),C<0){let $=o(256,64,(Fe,Ae,tt)=>{Fe.fillStyle="#e9ebe6",Fe.fillRect(0,0,Ae,tt),Fe.fillStyle="#2a62b8",Fe.font="bold 50px Arial",Fe.textAlign="center",Fe.textBaseline="middle",[..."HOME"].forEach((ut,xt)=>Fe.fillText(ut,Ae*(.16+xt*.227),tt/2+3))}),_e=F-2.15,me=(T+N)/2;n(r([[j(me+3,_e,7.5),j(me-3,_e,7.5),j(me-3,_e,8.65),j(me+3,_e,8.65)]],()=>[1,0,0,1]),new on({map:$,side:Lt}),!1,!1)}}let ye=(C,T,N,F,j)=>{let le=[],ve=[];for(let oe=0;oe<5;oe++)le.push([C(0,oe*2.3,1.2+oe*1.25-(F==="#f0f2f0"?.3:0)),N,F==="#f0f2f0"?.9:.28,1.5,T]),ve.push([C(0,oe*2.3-1.1,.5+oe*1.2),N,.2,.9,T]);u(p,s(F,{roughness:.5}),le);for(let oe of[-N/2+.2,N/2-.2])for(let Se=0;Se<5;Se++)ve.push([C(oe,Se*2.3,(4+Se*1.25)/2),.18,4+Se*1.25,.18,T]);ve.push([C(0,10.4,9.2),N,.2,.2,T],[C(0,10.4,7.6),N,.2,.2,T]),u(p,s(F==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),ve);for(let oe=0;oe<5;oe++)for(let Se=1.5-N/2;Se<N/2;Se+=2.4)a()<j&&c.push(C(Se,oe*2.3,1.2+oe*1.25))};for(let[C,T,N]of[[-1,66,33],[1,52,30]])ye((F,j,le)=>h(C,T+F,N+j,le),Math.PI/2-C*Math.PI/4,17,"#2b63c9",.45);{let C=16.3*Ht;ye((T,N,F)=>{let[j,le]=t(l(-16.3)+5+N,-16.3);return e(j+T*Math.cos(C),le+T*Math.sin(C),F)},C,22,"#f0f2f0",.3)}A(...t(214,-8.3),27);{let[C,T]=t(200,-2.2),N=2.2*Ht,F=s("#e6e9e4");f(e(C,T,4.4),17,8.8,11,N,s("#23402f")),f(e(C,T,9),19,.5,13,N,F),f(e(C+4,T-5.6,5.4),4.6,3,.3,N,s("#141a17")),f(e(C-4.6,T-5.6,3.6),3,6.8,.3,N,F)}{let C=[];for(let N=-40;N<-20;N+=1.9+a()*2.4){let F=1.5+a()*1.7;C.push([e(...t(l(N)+11+a()*5,N),F*.35),F*1.3,F*.85,F,a()*3])}u(new Yi(1,0),s("#96938c",{flatShading:!0}),C);let T=s("#6b5a49");for(let N of[-35.5,-27]){let F=e(...t(l(N)+23,N)),j=-N*Ht,le=Math.cos(j),ve=Math.sin(j),oe=(Se,ee)=>F.clone().add(new J(Se*ve,ee,Se*le));f(oe(0,2.5),6,.25,2.5,j,T),f(oe(2.3,1.5),6,.2,.9,j,T),f(oe(-2.3,1.5),6,.2,.9,j,T),f(oe(0,1.2),4.4,2.3,.3,j,T)}}{let[C,T]=t(187,-48.5);f(e(C,T,4),4.2,8,4.2,.6,s("#e9ecea")),f(e(C,T,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let Ee=(C,T,N,F,j,le,ve,oe=.32)=>{let Se=new An;Se.position.copy(C),Se.rotation.y=j;let ee=new It(p,le);ee.scale.set(T,F,N),ee.position.y=F/2,ee.castShadow=!0,Se.add(ee);let ae=(tt,ut,xt)=>new J(tt,ut,xt),$=T/2+1,_e=N/2+1,me=F+T*oe,Fe=new It(r([[ae(-$,F,_e),ae(-$,F,-_e),ae(0,me,-_e),ae(0,me,_e)],[ae($,F,-_e),ae($,F,_e),ae(0,me,_e),ae(0,me,-_e)]]),ve);Fe.castShadow=!0;let Ae=new It(r([[ae(-T/2,F,N/2),ae(T/2,F,N/2),ae(0,me-.4,N/2),ae(0,me-.4,N/2)],[ae(-T/2,F,-N/2),ae(T/2,F,-N/2),ae(0,me-.4,-N/2),ae(0,me-.4,-N/2)]]),le);return Se.add(Fe,Ae),i.add(Se),Se},R=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],Y=new on({color:"#39434d"}),he=s("#f7f7f3"),ne=[[],[]];R.forEach(([C,T,N,F,j,le,ve],oe)=>{let Se=Ee(re(C,T),j,le,ve,pe+(oe%2?0:Math.PI/2),Te(N),Te(F),.3);for(let ee of[-1,1])for(let ae of[-1,0,1])for(let $ of["z","x"]){let _e=ae*($==="z"?j:le)*.31;for(let[me,Fe,Ae]of[[ne[0],1,.16],[ne[1],.74,.26]]){let tt=new Un;tt.scale.set($==="z"?3.4*Fe:Ae,4.6*(Fe+.06),$==="z"?Ae:3.4*Fe),tt.position.set($==="z"?_e:ee*(j/2+.05),ve*.55,$==="z"?ee*(le/2+.05):_e),Se.add(tt),me.push(tt)}}}),[he,Y].forEach((C,T)=>{i.updateMatrixWorld(!0);let N=ne[T],F=new Kn(p,C,N.length);N.forEach((j,le)=>F.setMatrixAt(le,j.matrixWorld)),i.add(F)});{let C=Ee(re(122,32),22,44,9,pe+Math.PI/2,Te("#d9d8cf"),Te("#8a938f"),.2),T=(N,F,j,le,ve,oe,Se)=>{let ee=new It(p,Se);ee.scale.set(N,F,j),ee.position.set(le,ve,oe),C.add(ee)};for(let N of[-1,1])T(.3,7,11,N*11.1,3.6,-14,he),T(.3,7.4,24,N*11.1,3.8,7,s("#2a2d30"))}{let C=(T,N,F,j,le)=>{let ve=new An;ve.position.copy(e(T,N)),ve.rotation.y=le;let oe=o(1024,256,(Ae,tt,ut)=>{Ae.fillStyle="#cbbd9f",Ae.fillRect(0,0,tt,ut),Ae.fillStyle="rgba(90,75,50,.12)";for(let xt=0;xt<ut;xt+=7)Ae.fillRect(0,xt,tt,1.5);for(let xt=0;xt<14;xt++)for(let K=0;K<3;K++){let Pt=(xt+.32)*tt/14,Rt=(K+.24)*ut/3;Ae.fillStyle="#f3f0e6",Ae.fillRect(Pt-3,Rt-3,32,46),Ae.fillStyle=(xt*5+K*3)%7<2?"#ffdf9e":"#3a4650",Ae.fillRect(Pt,Rt,26,40)}}),Se=new rn({map:oe,roughness:.9}),ee=Te("#3f444c"),ae=new It(p,Se);ae.scale.set(F,30,j),ae.position.y=15,ve.add(ae);let $=(Ae,tt,ut)=>new J(Ae,tt,ut),_e=F/2+2,me=j/2+2,Fe=F/2-j*.42;ve.add(new It(r([[$(-_e,30,me),$(_e,30,me),$(Fe,46,0),$(-Fe,46,0)],[$(_e,30,-me),$(-_e,30,-me),$(-Fe,46,0),$(Fe,46,0)],[$(_e,30,me),$(_e,30,-me),$(Fe,46,0),$(Fe,46,0)],[$(-_e,30,-me),$(-_e,30,me),$(-Fe,46,0),$(-Fe,46,0)]]),ee)),i.add(ve)};C(-12,-185,118,56,.16),C(-205,-330,118,56,-.3)}let we=["oak","bare","bare","bare","pine","pine"].map(C=>({k:C,l:[],m:new on({map:w(C),alphaTest:.32,side:Lt,color:C==="pine"?"#aebba9":"#c4c2c0"})})),O=(C,T,N,F,j)=>{let le=Math.atan2(C,T)/Ht,ve=Math.hypot(C,T);if(!j){if(be(C,T)||Math.abs(se(C,T))<20||Math.abs(le)<=46&&ve<l(vn(le,-45,45))+34||T>-150&&ve<190&&Math.abs(C)<(T+126)*.6+26||C<0&&v(-1,C,T)<90&&E(-1,C,T)>-20&&E(-1,C,T)<235)return;for(let[$,_e]of[...R,[122,32]]){let me=re($,_e);if(Math.hypot(me.x-C,-me.z-T)<34)return}if(ve<62||Math.abs(C+12)<92&&T<-128&&T>-260||Math.hypot(C+205,T+330)<90||C<-40&&T<-20&&T>-300&&a()<.85)return;let ee=v(1,C,T),ae=E(1,C,T);if(ae>10&&ae<160&&ee>-5&&ee<45)return}let oe=F?4+(a()<.5?0:1):Math.floor(a()*4),Se=F?.5:.72;we[oe].l.push([e(C,T,-.5),N*Se,N,N*Se,a()*6])};for(let[C,T,N,F]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])O(...t(C,T),N,F,!0);for(let C=140;C>-60;C-=13)for(let T of[47,66,90,118]){let N=h(1,C+a()*9,T+a()*9);O(N.x,-N.z,46+a()*24,a()<.55)}for(let C=-62;C<-13;C+=1.5)for(let T of[348,372,398])O(...t(T+a()*14,C+a()),44+a()*18,a()<.55);for(let C=0;C<480;C++){let T=a()*360-180,N=80+a()**.7*330;T<-52&&T>-118&&N<300||T>-52&&T<3&&N<335||T>=3&&T<62&&a()<.35||O(...t(N,T),36+a()*20,a()<(T>60?.4:.12))}for(let C of we){let T=u(_,C.m,C.l);T&&(T.renderOrder=1,T.frustumCulled=!1,I.push({m:T,at:C.l.map(N=>N[0]),was:C.l.map((N,F)=>{let j=new Xt;return T.getMatrixAt(F,j),j})}))}{let C=o(4096,256,(N,F,j)=>{N.clearRect(0,0,F,j);for(let[le,ve,oe]of[[110,.9,.5],[170,.72,.22]]){for(let Se=0;Se<le;Se++){let ee=j*ve*(.72+a()*.28),ae=a()*F;N.drawImage(we[a()<.28?4:Math.floor(a()*4)].m.map.image,ae-ee*.36,j-ee,ee*.72,ee)}N.globalCompositeOperation="source-atop",N.fillStyle=`rgba(166,162,164,${oe})`,N.fillRect(0,0,F,j),N.globalCompositeOperation="source-over"}});C.wrapS=Nn;let T=new It(new Kt(455,455,72,72,1,!0),new on({map:C,side:En,transparent:!0,alphaTest:.3}));C.repeat.x=2,T.position.y=33,i.add(T)}for(let C=84;C<170;C+=6+a()*11)c.push(h(-1,C,(C>98?38:31)+a()*4));for(let C=66;C<108;C+=7+a()*9)c.push(h(1,C,28+a()*4));for(let[C,T]of[[-25,197],[-31,195],[-5.5,193]])c.push(e(...t(T,C)))}function V_(i,e){let t=new Ll({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=Gn,t.toneMapping=uo,t.toneMappingExposure=1.12,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1;let n=new zr,s=new Zn(40,1.78,.5,2600),r=bf(e.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:e.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},e.colors),a=!!e.own,l=e.own===2,c=e.own===3,h=l?46:c?40:a?50:e.base*.67;n.fog=a?new ir("#c9b9a8",260,1300):new ir("#6a5577",300,1500);let u=e.wall,f=x=>{let G=vn(x,-45,45),L=0;for(;L<u.length-2&&G>u[L+1].d;)L++;let Q=u[L],W=u[L+1],[ie,ue]=ln(Q.r,Q.d),[fe,Le]=ln(W.r,W.d),[Qe,Ft]=ln(1,G);return(ie*(Le-ue)-ue*(fe-ie))/(Qe*(Le-ue)-Ft*(fe-ie))},d=(x,G,L,Q=!0)=>{let W=new It(x,G);return W.castShadow=!!L,W.receiveShadow=Q,n.add(W),W},m=(x,G={})=>new rn({color:x,roughness:.85,...G}),S=(x,G)=>{let L=[],Q=[];x.forEach((ie,ue)=>{let fe=G?G(ue):[0,0,1,1],Le=[[fe[0],fe[1]],[fe[2],fe[1]],[fe[2],fe[3]],[fe[0],fe[3]]];for(let Qe of[0,1,2,0,2,3])L.push(ie[Qe].x,ie[Qe].y,ie[Qe].z),Q.push(...Le[Qe])});let W=new dn;return W.setAttribute("position",new zt(L,3)),W.setAttribute("uv",new zt(Q,2)),W.computeVertexNormals(),W},g={value:1};if(n.add(new It(new Mn(1900,32,20),new ui({uniforms:{dusk:g},side:En,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(a?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!a){let x=[];for(let L=0;L<420;L++){let Q=r()*6.283,W=.32+r()*1.1;x.push(Math.cos(Q)*Math.cos(W)*1700,Math.sin(W)*1700,Math.sin(Q)*Math.cos(W)*1700)}let G=new dn;G.setAttribute("position",new zt(x,3)),n.add(new ys(G,new ns({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!a){let x=Math.round(130*(e.city??1)),G=Math.round(x*1.6),L=jn(256,512,(ie,ue,fe)=>{ie.fillStyle="#000",ie.fillRect(0,0,ue,fe);for(let Le=6;Le<fe;Le+=9)for(let Qe=4;Qe<ue;Qe+=11)r()<.27&&(ie.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],ie.globalAlpha=.15+r()**2*.85,ie.fillRect(Qe,Le,5,4))}),Q=new Kn(new an(1,1,1),new rn({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:L,emissiveIntensity:.7}),Math.max(1,G)),W=new Xt;for(let ie=0;ie<G;ie++){let ue=ie<x?-85+r()*170:95+r()*170,fe=620+r()*420,Le=22+r()**2.4*(e.city==null?105:40+100*e.city),[Qe,Ft]=ln(fe,ue);W.compose(wt(Qe,Ft,Le/2-4),new kn().setFromAxisAngle(new J(0,1,0),r()*.5),new J(28+r()*42,Le,28+r()*42)),Q.setMatrixAt(ie,W)}G&&n.add(Q)}n.add(a?new dr("#bcd2ff","#6b5a3c",1.05):new dr("#8fa8ee","#2b3a22",.62));let p=new Ts(a?"#ffe2b4":"#fff4dc",a?3:2.7);p.position.copy(a?wt(-190,-40,190):wt(70,-70,260)),p.target.position.copy(wt(0,105)),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.bias=-4e-4,p.shadow.normalBias=.35,Object.assign(p.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(p,p.target);let v=new Ts("#dfeaff",.9);v.position.copy(wt(-150,40,120)),n.add(v);let E=new Ts("#cfe0ff",.8);E.position.copy(wt(30,330,120)),n.add(E);let M=(x,G)=>{let[L,Q]=ln((x<0?u[0]:u.at(-1)).r*G,45*x),W=1-Math.min(1,G*G);return{x:L,y:Q,nx:x*Math.SQRT1_2,ny:-Math.SQRT1_2,u:W,o:9+17*W,b:x>0?135:225}},I=[];{let x=(G,L)=>({...M(G,1.02),nx:Math.sin(L*Ht),ny:Math.cos(L*Ht),b:L,corner:!0});for(let G of[54,70,86,102,118])I.push(x(1,G));for(let G=1.02;G>.03;G-=.11)I.push(M(1,G));for(let G=135;G<=225;G+=7.5)I.push({x:0,y:0,nx:Math.sin(G*Ht),ny:Math.cos(G*Ht),u:1,o:26,b:G});for(let G=.03;G<1.03;G+=.11)I.push(M(-1,G));for(let G of[242,258,274,290,306])I.push(x(-1,G))}let w=-150,_=-50,A=300,z=e.base,P=jn(2048,2048,(x,G)=>{let L=G/A,Q=(De,Ye)=>[(De-w)*L,G-(Ye-_)*L],W=(De,Ye)=>{x.beginPath(),De.forEach((Ne,St)=>x[St?"lineTo":"moveTo"](...Q(...Ne))),x.closePath(),Ye&&(x.fillStyle=Ye,x.fill())},ie=(De,Ye,Ne,St)=>{x.beginPath(),x.arc(...Q(De,Ye),Ne*L,0,6.2832),x.fillStyle=St,x.fill()},ue=l?"#77777b":c?"#6d6e69":a?"#96765f":"#8f5d3a",fe=De=>{let Ye=[];for(let Ne=-45;Ne<=45;Ne+=.5)Ye.push(ln(f(Ne)-De,Ne));return Ye};x.fillStyle=l?"#62743a":a?"#6f573b":"#23401f",x.fillRect(0,0,G,G),a&&!l&&x.clearRect(0,0,G,G);let Le=De=>I.filter(Ye=>!Ye.corner).map(Ye=>{let Ne=Math.max(0,Ye.o-De);return[Ye.x+Ye.nx*Ne,Ye.y+Ye.ny*Ne]});if(l){W([...Array.from({length:23},(Ye,Ne)=>ln(212+Math.max(0,Ne*2-34)*1.2,Ne*1.6-46)),ln(330,-10),ln(360,-46)],"#97928b");let De=(Ye,Ne,St)=>[(Ye*Ne+Ye*St)*Math.SQRT1_2,(Ne-St)*Math.SQRT1_2];W([[0,0],...fe(0)],"#5d7a33"),W([[0,0],De(-1,0,4),De(-1,42,17),De(-1,44,24),[-22,-16],[-14,-19],[12,-19],De(1,16,20),De(1,36,20),De(1,32,14),De(1,8,9)],ue),x.strokeStyle=ue,x.lineJoin="round",x.lineWidth=4*L,x.stroke()}else if(a){let De=(Ce,mt,Ut)=>[(Ce*mt+Ce*Ut)*Math.SQRT1_2,(mt-Ut)*Math.SQRT1_2],Ye=c?{[-1]:[[200,5.5],[1,25.4]],1:[[200,25],[1,28]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},Ne=c?11:14,St=-25;W([...fe(-1),...Ye[1].map(Ce=>De(1,...Ce)),[Ne,St],[-Ne,St],...Ye[-1].reverse().map(Ce=>De(-1,...Ce))],"#4b6b2c"),W(c?[De(1,48,27.2),De(1,1,27.9),[Ne,St],[-Ne,St],De(-1,1,25.2),De(-1,51,20.2),[0,60]]:[De(1,68,17.8),De(1,4,25.8),[Ne,St],[-Ne,St],De(-1,4,25.8),De(-1,75,17.8),[0,60]],ue),c&&ie(0,43,58,ue)}else W([...fe(-1),...Le(-3)],ue),W([[0,0],...Le(7).filter((De,Ye,Ne)=>Ye&&Ye<Ne.length-1)],"#356b26"),W([[0,0],...fe(8)],"#356b26");x.save(),W([[0,0],...fe(a?0:8)]),x.clip(),a&&(x.globalAlpha=.28),x.translate(...Q(0,0)),x.rotate(-Math.PI/4);for(let De=-40;De<40;De++)for(let Ye of[0,1]){x.fillStyle=De&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let Ne=9.5*L;Ye?x.fillRect(De*Ne,-400*L,Ne,800*L):x.fillRect(-400*L,De*Ne,800*L,Ne)}x.restore(),x.save();{let De=1.7*Math.SQRT1_2,[Ye,Ne]=ln(z*2.4,45);W([[0,-1.7/Math.SQRT1_2],[-Ye-De,Ne-De],[0,z*3.6],[Ye+De,Ne-De]])}x.clip(),l?ie(0,46,50,ue):c?ie(0,43,58,ue):a?ie(0,50,59,ue):ie(0,z*.67,z*1.055,ue),x.restore();let Qe=4.4;c||W([[0,Qe*1.5],ln(z-Qe*.6,41.6),[0,z*1.414-Qe*1.1],ln(z-Qe*.6,-41.6)],l?"#4f7d2e":a?"#4f702f":"#3a7229"),ie(0,0,l||c?12:a?10:8.2,ue),x.strokeStyle=ue,x.lineWidth=3.4*L;for(let De of[-1,1])x.beginPath(),x.moveTo(...Q(0,0)),x.lineTo(...Q(...ln(z,45*De))),x.stroke(),ie(De*14,-10,1.8,ue);l&&W([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),c?(x.strokeStyle="rgba(240,238,230,.55)",x.lineWidth=.3*L,x.beginPath(),x.arc(...Q(0,h),8*L,0,6.2832),x.stroke()):ie(0,h,a?5.6:4.4,l?"#8e8e93":a?"#9d7d66":"#96633f"),x.lineWidth=Math.max(2.4,.28*L),x.strokeStyle="#f4f1e8";for(let De of[-1,1])x.beginPath(),x.moveTo(...Q(De*1.6,1.6)),x.lineTo(...Q(...ln(f(45*De),45*De))),x.stroke(),x.lineWidth=1.7,x.strokeRect(...Q(De>0?.7:-2.7,1.6),2*L,3.1*L),x.lineWidth=Math.max(2.4,.28*L);let Ft=x.getImageData(0,0,G,G),yt=Ft.data,et=5;for(let De=0;De<yt.length;De+=4){et=et*16807%2147483647;let Ye=et%100/100-.5,Ne=yt[De]>yt[De+1]?17:26;yt[De]+=Ye*Ne,yt[De+1]+=Ye*Ne,yt[De+2]+=Ye*Ne*.7}x.putImageData(Ft,0,0);for(let De=0;De<260;De++){let[Ye,Ne]=[w+r()*A,_+r()*A],St=(4+r()*16)*L,[Ce,mt]=Q(Ye,Ne),Ut=x.createRadialGradient(Ce,mt,0,Ce,mt,St);Ut.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Ut.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=Ut,x.fillRect(Ce-St,mt-St,2*St,2*St)}}),te=jn(256,256,(x,G)=>{let L=x.createImageData(G,G);for(let Q=0;Q<L.data.length;Q+=4){let W=90+r()*165;L.data[Q]=L.data[Q+1]=L.data[Q+2]=W,L.data[Q+3]=255}x.putImageData(L,0,0)});te.wrapS=te.wrapT=Nn,te.repeat.set(70,70),te.colorSpace=Mi;{let x=new Ln(A,A);x.rotateX(-Math.PI/2);let G=d(x,new rn({map:P,bumpMap:te,bumpScale:1.1,roughness:.96}));G.position.copy(wt(w+A/2,_+A/2)),a&&(G.material.transparent=!0,G.material.alphaTest=.5);let L=new vs(1500,40);L.rotateX(-Math.PI/2),d(L,m(l?"#4b6a2c":a?"#6d5238":"#161d29",{roughness:1})).position.y=c?-23:l?-1.4:a?-12:-.6}{let x=d(new Mn(4.4,28,10,0,7,0,1.2),m(l?"#8e8e93":a?"#9d7d66":"#96633f",{bumpMap:te,bumpScale:1}),!1);x.scale.set(1,.09,1),x.position.copy(wt(0,h,c?-1:-.1)),d(new an(1,.12,.3),m("#fff"),!1).position.copy(wt(0,h,c?.07:.42));for(let[L,Q]of[ln(z,45),[0,z*1.414],ln(z,-45)]){let W=d(new an(.9,.22,.9),m("#fff",{roughness:.5}),!0);W.position.copy(wt(L,Q,.12)),W.rotation.y=Math.PI/4}d(new Kt(.62,.62,.06,5),m("#fff"),!1).position.copy(wt(0,.2,.06))}let re=jn(2048,512,(x,G,L)=>{x.fillStyle=o.wall,x.fillRect(0,0,G,L);for(let fe=0;fe<26;fe++)for(let Le=0;Le<4;Le++)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,x.fillRect(fe*G/26,Le*L/4,G/26,L/4),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=2,x.strokeRect(fe*G/26,Le*L/4,G/26,L/4);for(let fe=0;fe<500;fe++){let Le=r()*G,Qe=L*.35+r()*L*.6;x.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,x.beginPath(),x.arc(Le,Qe,1.5+r()*3,0,6.2832),x.fill()}let Q=G*.26,W=G*.48,ie=L*.56,ue=L*.38;x.fillStyle="#123524",x.fillRect(Q,ie,W,ue),x.strokeStyle="#d9e3da",x.lineWidth=3,x.strokeRect(Q,ie,W,ue),x.font="bold 40px Arial",x.textAlign="center",x.textBaseline="middle";for(let fe=0;fe<3;fe++){x.fillStyle="#e8eee6",x.textAlign="left",x.fillText(["INNING","GUEST","HOME"][fe],Q+24,ie+ue*(fe+.5)/3+2),x.textAlign="center";for(let Le=0;Le<12;Le++){let Qe=Q+254+Le*58+(Le>8?22:0),Ft=ie+ue*(fe+.5)/3;x.fillStyle="#0b2417",x.fillRect(Qe-25,Ft-25,50,50),x.fillStyle=fe?"#f4f6f0":"#f7c948",x.fillText(fe?Le<6?String([0,1,0,2,0,0,0,3,0,0,1,0][Le+fe*6-6]):Le>8?String([[3,7,0],[4,8,1]][fe-1][Le-9]):"":Le<9?String(Le+1):"RHE"[Le-9],Qe,Ft+2)}}x.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([fe,Le,Qe,Ft],yt)=>{let et=ie+ue*(yt+.5)/3;x.fillStyle="#e8eee6",x.textAlign="right",x.fillText(fe,Q-122,et+2);for(let De=0;De<Le;De++)x.fillStyle=De<Ft?Qe:"#0b2417",x.beginPath(),x.arc(Q-98+De*32,et,11,0,6.2832),x.fill()})}),se=jn(512,128,(x,G,L)=>{x.fillStyle=o.wall,x.fillRect(0,0,G,L);for(let Q=0;Q<8;Q++){let W=x.createLinearGradient(Q*64,0,Q*64+64,0);W.addColorStop(0,"rgba(0,0,0,.4)"),W.addColorStop(.12,"rgba(255,255,255,.09)"),W.addColorStop(.88,"rgba(0,0,0,.02)"),W.addColorStop(1,"rgba(0,0,0,.4)"),x.fillStyle=W,x.fillRect(Q*64,0,64,L)}x.fillStyle=o.line,x.fillRect(0,0,G,9)});se.wrapS=Nn;let pe=e.boston?jn(2048,256,(x,G,L)=>{x.fillStyle=o.wall,x.fillRect(0,0,G,L);for(let W=0;W<9;W++)x.fillStyle=`rgba(${W&1?"0,0,0":"255,255,255"},.03)`,x.fillRect(W*G/9,0,G/9,L),x.fillStyle="rgba(0,0,0,.28)",x.fillRect(W*G/9,0,2,L);x.fillStyle="rgba(255,255,255,.10)",x.fillRect(0,0,G,10),x.fillStyle="rgba(0,0,0,.18)",x.fillRect(0,10,G,4),x.fillRect(0,L-14,G,14);let Q=(W,ie,ue,fe,Le)=>{x.fillStyle="#16382b",x.fillRect(W-6,ie-6,ue+12,fe+12),x.fillStyle=Le,x.fillRect(W,ie,ue,fe)};Q(G*.47,L*.3,190,L*.7,"#24483a"),x.strokeStyle="rgba(0,0,0,.35)",x.lineWidth=3;for(let W=1;W<6;W++)x.beginPath(),x.moveTo(G*.47,L*(.3+W*.7/6)),x.lineTo(G*.47+190,L*(.3+W*.7/6)),x.stroke();Q(G*.78,L*.24,150,L*.76,"#2b5a48"),x.fillStyle="rgba(0,0,0,.4)",x.fillRect(G*.78+74,L*.24,3,L*.76),x.fillStyle="#f2efe2",x.font="bold 74px Arial",x.textAlign="center",x.textBaseline="middle",x.fillText(String(Math.round(u[1].r*(e.size||1))),G*.045,L*.62),x.fillText(String(Math.round(u[2].r*(e.size||1))),G*.945,L*.62);for(let W=0;W<260;W++)x.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,x.beginPath(),x.arc(r()*G,L*(.35+r()*.6),1.5+r()*2.5,0,6.2832),x.fill()}):null,be=(x,G,L,Q,W=8)=>{x.fillStyle=Q,x.fillRect(0,0,G,L);for(let ie=0,ue=0;ie<L;ie+=W,ue++)for(let fe=ue%2?-W*1.3:0;fe<G;fe+=W*2.6)x.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,x.fillRect(fe+1,ie+1,W*2.6-2,W-2),x.fillStyle="rgba(30,20,15,.35)",x.fillRect(fe,ie,W*2.6,1),x.fillRect(fe,ie,1,W)},Te=e.tex?jn(512,256,(x,G,L)=>{if(be(x,G,L,"#8a4b38",14),e.tex==="ivy")for(let Q=0;Q<5200;Q++){let W=r()*G,ie=r()**1.25*L;x.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],x.globalAlpha=.85,x.beginPath(),x.ellipse(W,ie,3+r()*6,2+r()*4,r()*3,0,7),x.fill()}x.globalAlpha=1}):null;Te&&(Te.wrapS=Nn);let ye=x=>Te&&(e.tex==="ivy"||u[x].d>=17);a||u.slice(0,-1).forEach((x,G)=>{let L=u[G+1],[Q,W]=ln(x.r,x.d),[ie,ue]=ln(L.r,L.d),[fe,Le]=ln(x.r+1.1,x.d),[Qe,Ft]=ln(L.r+1.1,L.d),yt=Math.hypot(ie-Q,ue-W),et=G===e.tall,De=e.boston&&(G===1||G===2)?G:0;if(d(S([[wt(Q,W,0),wt(ie,ue,0),wt(ie,ue,L.h0),wt(Q,W,x.h1)]],()=>De===2?[.12,0,.42,1]:[0,0,et||De?1:yt/24,1]),new rn({map:et?re:De?pe:ye(G)?Te:se,roughness:ye(G)?.95:.72}),!0),d(S([[wt(Q,W,x.h1),wt(ie,ue,L.h0),wt(Qe,Ft,L.h0),wt(fe,Le,x.h1)]]),m(et?"#a33428":De?"#5d9a80":o.line,{roughness:.6}),!1),De){let Ye=(Ne,St)=>{let[Ce,mt]=ln(Ne.r+1.1,Ne.d);return wt(Ce,mt,St)};d(S([[Ye(x,x.h1),Ye(L,L.h0),Ye(L,L.h0+1),Ye(x,x.h1+1)]]),m("#3f8067",{side:Lt}),!1)}});for(let[x,G]of[[u[0],-1],[u.at(-1),1]]){let[L,Q]=ln(x.r,x.d),W=a?16:Math.max(24,x.h1+12);d(new Kt(.28,.28,W,10),m("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(wt(L,Q,W/2)),d(new Ln(1.4,W-9),new rn({color:"#ffcf33",transparent:!0,opacity:.45,side:Lt}),!1).position.copy(wt(L-G*.9,Q,W/2+4))}let Ee=[],R=[],Y=[],he=Ee,ne=[],we=[],O=0;function C(x,G,L=.86,Q=he){for(let W=0;W<x.length-1;W++){let ie=x[W],ue=x[W+1],fe=(yt,et,De)=>wt(pn(yt[0],yt[2],et),pn(yt[1],yt[3],et),De),Le=(yt,et)=>pn(yt[4],yt[5],et/G);Y.push([fe(ie,0,ie[6]||0),fe(ue,0,ue[6]||0),fe(ue,0,ue[4]),fe(ie,0,ie[4])]);for(let yt=0;yt<G;yt++){let et=yt/G,De=(yt+1)/G,Ye=Le(ie,yt),Ne=Le(ue,yt),St=Le(ie,yt+1),Ce=Le(ue,yt+1);Q.push([fe(ie,et,Ye),fe(ue,et,Ne),fe(ue,De,Ne),fe(ie,De,Ye)],[fe(ie,De,Ye),fe(ue,De,Ne),fe(ue,De,Ce+O),fe(ie,De,St+O)]);let mt=fe(ie,et+.45/G,Ye),Ut=fe(ue,et+.45/G,Ne),hn=Math.floor(mt.distanceTo(Ut)/.98);for(let Bn=0;Bn<hn;Bn++){let bn=(Bn+.5)/hn;r()<L&&(Bn+W*7)%21>1&&R.push(mt.clone().lerp(Ut,bn))}}for(let[yt,et]of[[ie,!W],[ue,W===x.length-2]])if(et){let De=yt[4]>25?yt[4]-3:0;Y.push([fe(yt,0,De),fe(yt,1,De),fe(yt,1,yt[5]+1.5),fe(yt,0,yt[4]+1.5)])}let Qe=wt(ue[2],ue[3],ue[5]),Ft=wt(ie[2],ie[3],ie[5]);ie[7]!==0&&Y.push([wt(ie[2],ie[3],0),Ft,Qe,wt(ue[2],ue[3],0)])}}let T=[],N=(x,G)=>(G||[]).some(([L,Q])=>x>L&&x<Q);if(u.slice(0,-1).forEach((x,G)=>{let L=u[G+1],Q=e.seats[G];if(!Q)return;if(N((x.d+L.d)/2,e.berm)){let ue=Math.max(x.h1,L.h0)-.6,fe=(Qe,Ft,yt)=>{let[et,De]=ln(Qe.r+Ft,Qe.d);return wt(et,De,yt)};T.push([fe(x,1,ue),fe(L,1,ue),fe(L,42,ue+13),fe(x,42,ue+13)],[fe(x,42,ue+13),fe(L,42,ue+13),fe(L,70,-1),fe(x,70,-1)]);let Le=Math.round(fe(x,20,0).distanceTo(fe(L,20,0))*1.1);for(let Qe=0;Qe<Le;Qe++){let Ft=r(),yt=4+r()*34,et=fe(x,yt,0).lerp(fe(L,yt,0),Ft);et.y=ue-.5+yt/42*13,R.push(et)}return}let W=Math.max(1,Math.round((L.d-x.d)/9)),ie=[];for(let ue=0;ue<=W;ue++){let fe=ue/W,[Le,Qe]=ln(x.r,x.d),[Ft,yt]=ln(L.r,L.d),et=pn(Le,Ft,fe),De=pn(Qe,yt,fe),Ye=Math.hypot(et,De);ie.push([et*(1+Q[0]/Ye),De*(1+Q[0]/Ye),et*(1+Q[1]/Ye),De*(1+Q[1]/Ye),Q[2],Q[3]])}C(ie,Math.max(3,Math.round((Q[1]-Q[0])/3)))}),O=.65,!a){let x=!!e.boston,G=(Ce,mt)=>I.map(Ut=>[Ut.x+Ut.nx*Ce(Ut),Ut.y+Ut.ny*Ce(Ut),Ut.x+Ut.nx*(Ce(Ut)+mt),Ut.y+Ut.ny*(Ce(Ut)+mt)]),L=I.filter(Ce=>!Ce.corner),Q=(Ce,mt,Ut)=>wt(Ce.x+Ce.nx*mt,Ce.y+Ce.ny*mt,Ut),W=(Ce,mt,Ut,hn,Bn)=>Ce.slice(0,-1).map((bn,Ls)=>{let Bi=Ce[Ls+1];return[Q(bn,bn.o+mt(bn),Ut),Q(Bi,Bi.o+mt(Bi),Ut),Q(Bi,Bi.o+hn(Bi),Bn),Q(bn,bn.o+hn(bn),Bn)]}),ie=Ce=>36+10*Ce.u,ue=Ce=>()=>Ce,fe=(Ce,mt)=>G(Ut=>Ut.o+44*Ce,44*(mt-Ce)).map(Ut=>[...Ut,pn(2.4,23,Ce),pn(2.4,23,mt),Ce?pn(2.4,23,Ce)-.4:0]);x?(C(fe(0,11/15),11,.88,ne),C(fe(11/15,1),4,.86,we)):C(fe(0,1),15,.86),C(L.map(Ce=>{let mt=Ce.o+ie(Ce);return[Ce.x+Ce.nx*mt,Ce.y+Ce.ny*mt,Ce.x+Ce.nx*(mt+30),Ce.y+Ce.ny*(mt+30),31,48,26]}),9,.74,x?ne:he);let Le=m(x?"#1c4a36":o.roof,{side:Lt,roughness:.7}),Qe=jn(1024,64,(Ce,mt,Ut)=>{Ce.fillStyle=x?"#16392b":"#1b2636",Ce.fillRect(0,0,mt,Ut);for(let hn=0;hn<16;hn++){let Bn=Ce.createLinearGradient(0,0,0,Ut),bn=r()<.8;if(Bn.addColorStop(0,bn?"#e9b566":"#33475a"),Bn.addColorStop(1,bn?"#6d4a26":"#1b2836"),Ce.fillStyle=Bn,Ce.globalAlpha=.6+r()*.4,Ce.fillRect(hn*64+4,8,56,Ut-16),bn){Ce.fillStyle="#1a1410",Ce.globalAlpha=.7;for(let Ls=0;Ls<3;Ls++)if(r()<.6){let Bi=hn*64+12+r()*40;Ce.beginPath(),Ce.arc(Bi,34,4,0,6.2832),Ce.fill(),Ce.fillRect(Bi-6,38,12,22)}}}Ce.globalAlpha=1});Qe.wrapS=Nn;let Ft=new rn({map:Qe,side:Lt,roughness:.3,emissive:"#fff",emissiveMap:Qe,emissiveIntensity:.45}),yt=Ce=>ie(Ce)-.25;d(S(W(L,yt,25.6,yt,32.4)),Le,!1),d(S(W(L,Ce=>ie(Ce)-.4,26.7,Ce=>ie(Ce)-.4,30),Ce=>[Ce/4,0,(Ce+1)/4,1]),Ft,!1),d(S(W(I,ue(44.1),22,ue(44.1),26)),Le,!1);let et=Ce=>ie(Ce)+9,De=Ce=>ie(Ce)+33;d(S(W(L,et,62,De,59)),Le,!1),d(S(W(L,et,62,et,64.4)),Le,!1),d(S(W(L,et,64.4,De,60.5)),Le,!1),d(S(W(L,Ce=>ie(Ce)+30.4,47,Ce=>ie(Ce)+30.4,54)),Le,!1);let Ye=[];L.forEach((Ce,mt)=>{if(!(mt%2))for(let[Ut,hn,Bn]of[[ie(Ce)+24,44,60.4],[40,0,27]])Ye.push([Q(Ce,Ce.o+Ut,(hn+Bn)/2),.9,Bn-hn,.9])});{let Ce=new Kn(new an(1,1,1),Le,Ye.length),mt=new Xt;Ye.forEach(([Ut,hn,Bn,bn],Ls)=>Ce.setMatrixAt(Ls,mt.compose(Ut,new kn,new J(hn,Bn,bn)))),n.add(Ce)}let Ne=L.filter(Ce=>Ce.b>146&&Ce.b<214),St=Ce=>ie(Ce)+13;d(S(W(Ne,St,41.5,St,45)),Le,!1),d(S(W(Ne,St,45,Ce=>St(Ce)-1.6,54),Ce=>[Ce/8,0,(Ce+1)/8,1]),Ft,!1),d(S(W(Ne,Ce=>St(Ce)-1.7,54,Ce=>St(Ce)-1.7,62.2)),Le,!1);for(let Ce of[Ne[0],Ne.at(-1)])d(S([[Q(Ce,Ce.o+St(Ce),41),Q(Ce,Ce.o+St(Ce)+18,41),Q(Ce,Ce.o+St(Ce)+18,62),Q(Ce,Ce.o+St(Ce)-1.6,62)]]),Le,!1);for(let Ce of[-1,1]){let mt=(Ce<0?u[0]:u.at(-1)).r,Ut=[.2,.27,.34,.41].map(hn=>M(Ce,hn));d(S(W(Ut,ue(-3),0,ue(-3),3.1)),m("#0a0f14",{side:Lt}),!1),d(S([...W(Ut,ue(-3.4),3.1,ue(2),3.9),...W(Ut,ue(-3.4),2.5,ue(-3.4),3.15)]),m(x?"#1f5a40":o.wall,{side:Lt,roughness:.6}),!0);for(let hn of[Ut[0],Ut[3]])d(S([[Q(hn,hn.o-3.2,0),Q(hn,hn.o+1,0),Q(hn,hn.o+1,3.6),Q(hn,hn.o-3.2,3.1)]]),Le,!1)}}T.length&&d(S(T),m("#33601f",{side:Lt,bumpMap:te,bumpScale:.6}),!1);for(let[x,G]of[[ne,"#8e2430"],[we,"#23406b"]])x.length&&d(S(x),m(G,{side:Lt,roughness:.8}),!0);Ee.length&&d(S(Ee),m(o.seat,{side:Lt,roughness:.8}),!0),Y.length&&d(S(Y),m(e.boston?"#1f5a42":"#2b3a47",{side:Lt}),!0);let F=new si(new J(0,1,0),1e5),j=a?G_({S:n,V:wt,pol:ln,add:d,std:m,sheet:S,paper:jn,rnd:r,spec:e,fence:f,people:R}):null,le={value:0},ve={value:0},oe=x=>(x.onBeforeCompile=G=>{G.uniforms.hype=le,G.uniforms.clock=ve,G.vertexShader=`uniform float hype;uniform float clock;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},x);for(let x=R.length-1;x>0;x--){let G=Math.floor(r()*(x+1));[R[x],R[G]]=[R[G],R[x]]}let Se=R.length,ee=new io([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(x=>new je(...x)),7),ae=new Mn(.24,7,5),$=new Xt,_e=new Ot,me=e.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],Fe=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],Ae=oe(m("#fff")),tt=oe(m("#fff",{roughness:.7})),ut=x=>{let G=new Kn(ee,Ae,x.length),L=new Kn(ae,tt,x.length);return x.forEach((Q,W)=>{let ie=.88+r()*.26,ue=a?1.5:1,fe=a?2.5:1,Le=Q.x+(r()-.5)*.3;$.makeScale(ie*ue,ie*fe,ie*ue).setPosition(Le,Q.y+(a?1.5:.85)*ie,Q.z),G.setMatrixAt(W,$),G.setColorAt(W,_e.set(me[Math.floor(r()*me.length)]).multiplyScalar(.75+r()*.4)),$.makeScale(ie*ue,ie*ue,ie*ue).setPosition(Le,Q.y+(a?3.15:1.62)*ie,Q.z),L.setMatrixAt(W,$),L.setColorAt(W,_e.set(Fe[Math.floor(r()*5)]))}),G.receiveShadow=L.receiveShadow=!0,G.frustumCulled=L.frustumCulled=!1,n.add(G,L),{n:x.length,m:[G,L]}},xt=[ut(R.filter(x=>x.z<=60)),ut(R.filter(x=>x.z>60))],K=jn(128,128,(x,G)=>{let L=x.createRadialGradient(64,64,0,64,64,64);L.addColorStop(0,"rgba(255,250,230,1)"),L.addColorStop(.18,"rgba(255,244,214,.5)"),L.addColorStop(.5,"rgba(255,236,200,.12)"),L.addColorStop(1,"rgba(255,230,190,0)"),x.fillStyle=L,x.fillRect(0,0,G,G)}),Pt=[],Rt=[],qt=m("#3b4756",{metalness:.5,roughness:.5});for(let[x,G,L]of a?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!e.boston){let ue=Math.atan2(x,G)/Ht;Math.abs(ue)<45&&([x,G]=ln(f(ue)+56,ue))}for(let ue of[-2.4,2.4]){let fe=d(new Kt(.6,1,L,8),qt,!1);fe.position.copy(wt(x+ue,G,L/2)),Pt.push([fe,x,G])}let Q=new An;Pt.push([Q,x,G]),Q.position.copy(wt(x,G,L)),Q.lookAt(wt(0,70,0));let W=new It(new an(17,9.6,1),qt);Q.add(W);for(let ue=0;ue<4;ue++)for(let fe=0;fe<7;fe++){let Le=new Un;Le.position.set(-7.2+fe*2.4,-3.4+ue*2.27,.7),Q.add(Le),Rt.push(Le)}n.add(Q),Q.updateMatrixWorld(!0);let ie=new xs(new es({map:K,blending:_i,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));ie.scale.set(64,50,1),ie.position.copy(wt(x*.985,G*.985,L)),n.add(ie),Pt.push([ie,x,G])}{let x=new Kn(new Mn(.82,10,8),new on({color:new Ot(6,5.6,4.8),fog:!1}),Math.max(1,Rt.length));x.visible=Rt.length>0,Rt.forEach((G,L)=>x.setMatrixAt(L,G.matrixWorld)),n.add(x),Pt.bulbs=x}let it=n.children.length;e.props&&O_({S:n,V:wt,pol:ln,add:d,std:m,sheet:S,paper:jn,rnd:r,W:u,spec:e,fence:f,within:N,bricks:be,steel:qt,glow:K,clock:ve,mix:pn}),n.children.slice(it).forEach(x=>x.traverse(G=>{if(!G.material||G===p)return;let L=G.isInstancedMesh?(G.computeBoundingBox(),G.boundingBox):G.geometry?.boundingBox||(G.geometry?.computeBoundingBox?.(),G.geometry?.boundingBox);L&&L.max.y+G.position.y>24&&[].concat(G.material).forEach(Q=>{Q.clippingPlanes=[F]})})),t.localClippingEnabled=!0;let Zt=a?[]:B_({S:n,V:wt,pol:ln,add:d,std:m,paper:jn,W:u,spec:e,fence:f,veil:F}),At=document.createElement("canvas");At.width=768,At.height=l?548:320;let Ct=new cr(At);Ct.colorSpace=Gn;function U(x,G){let L=At.getContext("2d");if(l)return Ze(L);if(c)return Me(L);if(a)return b(L,G);L.fillStyle="#050b18",L.fillRect(0,0,768,320),L.textAlign="center",L.fillStyle="#f5a623",L.font="400 92px 'Bebas Neue',Impact,sans-serif",L.fillText(x,384,112,700),L.fillStyle="#fff",L.font="400 170px 'Bebas Neue',Impact,sans-serif",L.fillText(G,384,280,700),L.fillStyle="rgba(0,0,0,.28)";for(let Q=0;Q<320;Q+=4)L.fillRect(0,Q,768,1.4);Ct.needsUpdate=!0}function b(x,G){x.fillStyle="#f4f5f2",x.fillRect(0,0,768,320),x.fillStyle="#1c3fa0",x.fillRect(12,84,744,224),x.textAlign="center",x.fillStyle="#1c3fa0",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText(e.name||"HOME FIELD",384,70,720),x.fillStyle="#0a1330",x.fillRect(150,100,468,130),x.fillStyle="#ffb52e",x.font="400 132px 'Bebas Neue',Impact,sans-serif",x.fillText(G,384,214,440),x.fillStyle="#fff",x.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[L,Q,W]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])x.fillText(L,Q,W);x.fillStyle="#0a1330",x.fillRect(48,142,68,84),x.fillRect(652,142,68,84),x.fillStyle="#ff5a3a",x.font="400 78px 'Bebas Neue',Impact,sans-serif",x.fillText("0",82,212),x.fillText("0",686,212),Ct.needsUpdate=!0}function Me(x){let Q=(ie,ue,fe,Le)=>{x.fillStyle="#12151a",x.fillRect(ie,ue,fe,Le)},W=(ie,ue,fe,Le)=>{x.fillStyle="#f4f6f8",x.font=`bold ${Le}px Arial,sans-serif`,x.fillText(ie,ue,fe)};x.fillStyle="#e9ecef",x.fillRect(0,0,768,320),x.fillStyle="#2446a4",x.fillRect(8,8,752,304),x.textAlign="center",x.textBaseline="alphabetic",W("HOME",150,66,58),W("GUEST",618,66,58),Q(92,82,116,100),Q(560,82,116,100),Q(352,26,64,104),W("INN",384,178,46),W("BALL",150,244,40),W("STRIKE",384,244,40),W("OUT",618,244,40),Q(96,260,108,32),Q(346,260,76,32),Q(580,260,76,32),Ct.needsUpdate=!0}function Ze(x){let L=(W,ie,ue,fe)=>{x.fillStyle="#23282c",x.fillRect(W,ie,ue,fe),x.fillStyle="#1a0d10",x.fillRect(W+6,ie+6,ue-12,fe-12)},Q=(W,ie,ue,fe)=>{x.fillStyle="#f3f5f6",x.font=`bold ${fe}px Georgia,'Times New Roman',serif`,x.fillText(W,ie,ue)};x.fillStyle="#f3f5f6",x.fillRect(0,0,768,548),x.fillStyle="#2c5bb0",x.fillRect(9,9,750,530),x.fillStyle="#f3f5f6",x.fillRect(9,262,750,9),x.fillRect(9,376,750,9),x.fillRect(272,270,7,108),x.fillRect(508,270,7,108),x.textAlign="center",x.textBaseline="alphabetic",Q("HOME",134,62,58),Q("INN",384,62,58),Q("GUEST",634,62,58),L(24,74,220,168),L(328,74,112,168),L(524,74,220,168),Q("BALL",141,318,46),Q("STRIKE",393,318,46),Q("OUT",634,318,46),L(42,326,198,44),L(326,326,134,44),L(566,326,136,44),L(26,428,66,60),Q("HIT",154,476,46),Q("ERROR",582,476,46),L(676,428,66,60),Ct.needsUpdate=!0}let ze,ot=[0,1];if(l){let x=new An,G=(fe,Le)=>[(fe+Le)*Math.SQRT1_2,(fe-Le)*Math.SQRT1_2],[L,Q]=G(128,25),W=-133*Ht,ie=ze=new It(new Ln(12.4,8.85),new on({map:Ct,fog:!1})),ue=new It(new an(12.7,9.1,.7),m("#26479a"));x.position.copy(wt(L,Q,11.4)),x.rotation.y=W,ie.position.z=.4,ue.castShadow=!0,x.add(ue,ie);for(let fe of[-3.4,3.4]){let Le=new It(new an(1.1,11.4,.8),m("#b9ab93"));Le.position.set(fe,-5.7,-.5),Le.castShadow=!0,x.add(Le)}n.add(x),x.updateMatrixWorld(!0)}else if(a){let x=new An,[G,L]=c?[-134.4,103.2]:[-101,73],Q=c?.28:.3,W=c?17:12;x.position.copy(wt(G,L,W)),x.lookAt(c?wt(0,30,13):wt(8,6,9));let ie=new It(new an(52*Q,22.3*Q,.8),m("#83898d")),ue=ze=new It(new Ln(51,21.3),new on({map:Ct,fog:!1}));ue.scale.setScalar(Q),ue.position.z=.45,ie.castShadow=!0,x.add(ie,ue),n.add(x),x.updateMatrixWorld(!0);for(let fe of[-3.8,3.8]){let Le=new It(new an(1.1,W+1,.9),m(c?"#3b3a3c":"#6a5a48"));Le.position.set(fe,-W/2-(c?4:1),-.8),Le.castShadow=!0,x.add(Le)}}else{let[x,G]=ln(e.board?.[1]||262,e.board?.[0]??4),L=new An,Q=e.board?.[2]||47;L.position.copy(wt(x,G,Q)),L.lookAt(wt(0,0,32));let W=new It(new an(54,24,2),m("#1a2433",{metalness:.3})),ie=ze=new It(new Ln(51,21.3),new on({map:Ct,toneMapped:!1,fog:!1}));ie.position.z=1.1,L.add(W,ie),n.add(L),L.updateMatrixWorld(!0);for(let ue of[-18,18])d(new Kt(.8,.8,Q-11,8),qt,!1).position.copy(wt(x+ue,G+1,(Q-11)/2-.5))}U("CAGE NIGHT","PLAY BALL");let st=[];function Oe(x){let G=JSON.stringify(x)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(G!==st.key){st.forEach(L=>{n.remove(L.g),L.g.traverse(Q=>{Q.geometry?.dispose();for(let W of[].concat(Q.material||[]))W.map?.dispose(),W.dispose()})}),st=[],st.key=G;for(let L of x){let Q=L.id==="ramp",W=256,ie=Math.round(W*L.w/(Q?16:L.tall)),ue=jn(Math.min(1024,ie),W,(et,De,Ye)=>{et.fillStyle=Q?"#b45309":"#1740a8",et.fillRect(0,0,De,Ye);let Ne=et.createLinearGradient(0,0,0,Ye);if(Ne.addColorStop(0,"rgba(255,255,255,.16)"),Ne.addColorStop(1,"rgba(0,0,0,.25)"),et.fillStyle=Ne,et.fillRect(0,0,De,Ye),et.strokeStyle="#fff",et.lineWidth=14,et.strokeRect(7,7,De-14,Ye-14),Q){et.fillStyle="rgba(255,255,255,.9)";for(let Ce of[.62,.74,.86])et.beginPath(),et.moveTo(De*.3,Ye*(Ce+.06)),et.lineTo(De*.5,Ye*(Ce-.03)),et.lineTo(De*.7,Ye*(Ce+.06)),et.lineTo(De*.7,Ye*(Ce+.02)),et.lineTo(De*.5,Ye*(Ce-.07)),et.lineTo(De*.3,Ye*(Ce+.02)),et.fill()}let St=Math.min(Ye*(Q?.5:.84),De*.52);et.fillStyle="#fff",et.font=`400 ${St}px 'Bebas Neue',Impact,sans-serif`,et.textAlign="center",et.textBaseline="middle",et.fillText(L.pts,De/2,Ye*(Q?.3:.5)+St*.06,De-40)}),fe=new An;fe.position.copy(wt(L.x,L.y,0)),fe.rotation.y=-L.deg*Ht;let Le=new rn({map:ue,roughness:.6,emissive:"#fff",emissiveMap:ue,emissiveIntensity:.32}),Qe=m("#1a2433"),Ft=new An;fe.add(Ft);let yt=(et,De,Ye,Ne,St,Ce=Ft)=>{let mt=new It(et,De);return mt.position.set(Ye,Ne,St),mt.castShadow=mt.receiveShadow=!0,Ce.add(mt),mt};if(Q){let et=Math.atan2(L.tall,16),De=yt(new an(L.w,.4,16/Math.cos(et)),[Qe,Qe,Le,Qe,Qe,Qe],0,L.tall/2,0);De.rotation.x=et;let Ye=new ss([new je(-8,0),new je(8,0),new je(8,L.tall)]),Ne=new It(new no(Ye,{depth:L.w-.4,bevelEnabled:!1}),Qe);Ne.rotation.y=Math.PI/2,Ne.position.set(-L.w/2+.2,-.15,0),Ne.castShadow=!0,Ft.add(Ne)}else{Ft.position.y=L.up,yt(new an(L.w,L.tall,.5),[Qe,Qe,Qe,Qe,Le,Qe],0,L.tall/2,0);for(let et of[-.36,.36])L.up&&yt(new Kt(.28,.28,L.up,8),qt,et*L.w,L.up/2,-.1,fe)}n.add(fe),st.push({id:L.id,g:fe,tip:Ft,lit:Le,ramp:Q,at:-1})}t.shadowMap.needsUpdate=!0}}let Ue=null,lt="";function vt(x,G){let L=[x,G,!!document.fonts?.check?.("20px 'Bebas Neue'")].join();if(L===lt||(lt=L,Ue&&(n.remove(Ue),Ue.traverse(Ne=>{Ne.geometry?.dispose();for(let St of[].concat(Ne.material||[]))St.map?.dispose(),St.dispose()}),Ue=null),t.shadowMap.needsUpdate=!0,!x))return;let Q=Ue=new An,W=4,ie=[],ue=[],fe=[],Le=Ne=>x<f(Ne)-2,Qe=(Ne,St,Ce=0)=>wt(...ln(x+Ce,Ne),St),Ft=1.5;for(let Ne=-45;Ne<45-.01;Ne+=Ft)!Le(Ne)||!Le(Ne+Ft)||(ie.push([Qe(Ne,.1),Qe(Ne+Ft,.1),Qe(Ne+Ft,W),Qe(Ne,W)]),ue.push([Qe(Ne,W-.1,-.3),Qe(Ne+Ft,W-.1,-.3),Qe(Ne+Ft,W+.32,0),Qe(Ne,W+.32,0)]));for(let Ne=-45;Ne<=45;Ne+=10/x/Ht)Le(Ne)&&fe.push(Qe(Ne,W/2,.12));let yt=jn(256,128,(Ne,St,Ce)=>{Ne.clearRect(0,0,St,Ce),Ne.fillStyle="rgba(255,106,19,.45)",Ne.fillRect(0,0,St,Ce),Ne.strokeStyle="rgba(255,122,40,.95)",Ne.lineWidth=5;for(let mt=0;mt<=St;mt+=32)Ne.beginPath(),Ne.moveTo(mt,0),Ne.lineTo(mt,Ce),Ne.stroke();for(let mt=0;mt<=Ce;mt+=32)Ne.beginPath(),Ne.moveTo(0,mt),Ne.lineTo(St,mt),Ne.stroke()});yt.wrapS=Nn;let et=(Ne,St,Ce)=>{let mt=new It(Ne,St);return mt.castShadow=!!Ce,Q.add(mt),mt};if(!ie.length){n.add(Q);return}et(S(ie,Ne=>[Ne*.33,0,Ne*.33+.33,1]),new rn({map:yt,transparent:!0,depthWrite:!1,side:Lt,roughness:.9,emissive:"#ff6a13",emissiveIntensity:.3}),!0).renderOrder=1,et(S(ue),new rn({color:"#ffd21f",side:Lt,roughness:.6,emissive:"#ffd21f",emissiveIntensity:.25}));let De=new Kn(new Kt(.11,.11,W+.5,6),m("#f4f4f4"),fe.length),Ye=new Xt;fe.forEach((Ne,St)=>De.setMatrixAt(St,Ye.makeTranslation(Ne.x,Ne.y,Ne.z))),Q.add(De);for(let Ne of[-27,0,27])if(Le(Ne-3)&&Le(Ne+3)){let St=jn(256,96,(mt,Ut,hn)=>{mt.fillStyle="#12306f",mt.fillRect(0,0,Ut,hn),mt.strokeStyle="#ffd21f",mt.lineWidth=8,mt.strokeRect(4,4,Ut-8,hn-8),mt.fillStyle="#fff",mt.font="400 88px 'Bebas Neue',Impact,sans-serif",mt.textAlign="center",mt.textBaseline="middle",mt.fillText(G,Ut/2,hn/2+6)}),Ce=et(new Ln(9.6,3.6),new rn({map:St,side:Lt,roughness:.7,emissive:"#fff",emissiveMap:St,emissiveIntensity:.35}));Ce.position.copy(Qe(Ne,2.1,-.35)),Ce.rotation.y=-Ne*Ht}n.add(Q)}let q=[],Re=(x,G,L,Q,W)=>{let ie=x.index?x.toNonIndexed():x;ie.translate(L,Q,W),ie.deleteAttribute("uv");let ue=new Ot(G),fe=ie.attributes.position.count,Le=new Float32Array(fe*3);for(let Qe=0;Qe<fe;Qe++)Le.set([ue.r,ue.g,ue.b],Qe*3);return ie.setAttribute("color",new zn(Le,3)),ie},Xe=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],rt=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],ht={},ft=()=>ht.m||=new rn({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),Nt=()=>ht.d||=new on({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),qe=new vs(1,16).rotateX(-Math.PI/2);function Gt({shirt:x,hat:G,skin:L,hair:Q,long:W,glove:ie,helmet:ue,pants:fe="#dfe4ec"}){let Le=(Ce,mt)=>Re(new is(.17,1.3,3,6).rotateZ(Ce>0?.55:-.55).rotateX(-.5),mt?L:x,Ce,3.35,.3),Qe=[Re(new Kt(.62,.52,1.9,10),x,0,3.35,0),Re(new Mn(.42,10,8),L,0,4.72,0),Re(new Kt(.54,.54,.16,10),G,0,2.42,0),Le(.82),Le(-.82),Re(new Mn(.2,7,5),L,1.2,2.72,.66)];ue?Qe.push(Re(new Mn(.52,12,8,0,7,0,1.75),G,0,4.78,0),Re(new Kt(.44,.44,.08,10),G,0,4.86,.34)):Qe.push(Re(new Mn(.45,10,6,0,7,0,1.5),G,0,4.8,0),Re(new Kt(.42,.42,.07,10),G,0,4.86,.3)),Q&&Qe.push(Re(new Mn(.4,8,6),Q,0,4.6,-.12)),W&&Qe.push(Re(new is(.17,.7,3,6),Q,0,4.05,-.45)),ie?Qe.push(Re(new Mn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):Qe.push(Re(new Mn(.2,7,5),L,-1.2,2.72,.66));let Ft=Ul([Re(new is(.24,1.6,3,7),fe,0,-1.05,0),Re(new is(.2,.5,3,6),G,0,-1.6,.02),Re(new an(.4,.26,.8),"#14181f",0,-2.2,.14)]),yt=Ul(Qe),et=new An,De=new An,Ye=new It(yt,ft()),Ne=[-.3,.3].map(Ce=>{let mt=new It(Ft,ft());return mt.position.set(Ce,2.35,0),mt}),St=new It(qe,Nt());return St.position.y=.1,St.scale.setScalar(1.1),De.add(Ye,...Ne),et.add(De,St),n.add(et),{g:et,up:De,l:Ne,own:[yt,Ft]}}let Tt=x=>{n.remove(x.g),x.own.forEach(G=>G.dispose())},dt=1.45;function Wt(x,G){let L=x.map(ie=>[ie.tall,ie.look].join()).join("/")+G;if(q.key===L&&q.length===x.length){q.forEach((ie,ue)=>{ie.home=x[ue]});return}q.forEach(Tt),q=[],q.key=L;let[Q,W]=G||["#e9edf4","#17305e"];for(let ie of x){let ue=ie.look>=0,fe=Gt({shirt:Q,hat:W,skin:ue?Xe[ie.look%9]:"#c98f68",hair:ue?rt[ie.look%9]:null,long:ue&&[3,6,8].includes(ie.look),glove:!0,pants:G?"#eceff4":"#dfe4ec"}),Le=dt*(ie.tall||58)/58,Qe=ie.wide||1;fe.g.scale.set(Le*Qe,Le,Le*Qe),ie.name==="the catcher"&&fe.g.scale.set(1.2*Qe,.8*Le/dt,1.2*Qe),fe.home=ie,q.push(fe)}}let xn=(x,G,L,Q,W,ie,ue,fe)=>{x.g.position.copy(wt(G,L,0));let Le=Math.atan2(Math.sin(W-x.g.rotation.y),Math.cos(W-x.g.rotation.y));x.g.rotation.y+=Le*.25;let Qe=Math.sin(ie*15+ue);x.l[0].rotation.x=Q?Qe*.85:-.22,x.l[1].rotation.x=Q?-Qe*.85:.1,x.up.position.y=Q?Math.abs(Qe)*.16:0,x.up.rotation.x=Q?fe:.1};function qn(x,G){q.forEach((L,Q)=>{let W=Z?.men?.[Q];W?.b&&x>W.b.t0&&(W={x0:W.x1,y0:W.y1,...W.b});let ie=W?vn((x-W.t0)/Math.max(.01,W.t1-W.t0),0,1):0,ue=W?pn(W.x0,W.x1,ie):L.home.x,fe=W?pn(W.y0,W.y1,ie):L.home.y,Le=!!W&&ie>0&&ie<1&&Math.hypot(W.x1-W.x0,W.y1-W.y0)>2,Qe=H.visible?H.position:null;xn(L,ue,fe,Le,Le?Math.atan2(W.x1-W.x0,-(W.y1-W.y0)):Qe?Math.atan2(Qe.x-ue,Qe.z+fe):Math.atan2(-ue,fe),G,Q,.2)})}let D=[];function B(x,G=xe){x.forEach((L,Q)=>{let W=L.kit.join();if(D[Q]?.kit!==W){D[Q]&&Tt(D[Q]);let ie=Gt({shirt:L.kit[0],hat:L.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});ie.kit=W,ie.g.scale.setScalar(dt),ie.g.position.copy(wt(L.x,L.y)),ie.g.rotation.y=Math.atan2(L.dx||0,-(L.dy||1)),D[Q]=ie}D[Q].g.visible=!0,xn(D[Q],L.x,L.y,L.go,L.go?Math.atan2(L.dx,-L.dy):Math.atan2(-L.x,L.y),G,Q*2,.28)});for(let L=x.length;L<D.length;L++)D[L]&&(D[L].g.visible=!1)}let H=new It(new Mn(1,20,14),new rn({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),X=new xs(new es({map:K,blending:_i,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),k=new It(new vs(1,20).rotateX(-Math.PI/2),new on({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),ge=new It(new so(1.6,2.2,36).rotateX(-Math.PI/2),new on({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Lt}));n.add(H,X,k,ge),H.visible=X.visible=k.visible=ge.visible=!1;let Be=!1,Z=null,$e=[],Ie=null,Pe=null,nt=null,Ge=!1,ke=3200,Ve=new Float32Array(ke*3),ct=new Float32Array(ke*3),We=new Float32Array(ke*3),gt=new Float32Array(ke).fill(-9),Jt=new dn;Jt.setAttribute("position",new zn(Ve,3)),Jt.setAttribute("color",new zn(ct,3));let He=new ys(Jt,new ns({size:9.5,map:K,vertexColors:!0,transparent:!0,blending:_i,depthWrite:!1,toneMapped:!1,fog:!1}));He.frustumCulled=!1,He.visible=!1,n.add(He);let y=0,V=0,xe=0,ce=0;function de(x){let L=Math.atan2(at.x,-at.z)/Ht,[Q,W]=ln(250+Math.random()*40,L+(Math.random()-.5)*30),ie=62+Math.random()*44,ue=_e.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),fe=wt(Q,W,ie);for(let Le=0;Le<190;Le++){let Qe=ce++%ke,Ft=Math.random()*6.283,yt=Math.random()*2-1,et=(26+(Le%3===0?9:0))*(.8+Math.random()*.3),De=Math.sqrt(1-yt*yt);Ve.set([fe.x,fe.y,fe.z],Qe*3),We.set([Math.cos(Ft)*De*et,yt*et,Math.sin(Ft)*De*et],Qe*3),ct.set([ue.r*1.5+.08,ue.g*1.5+.08,ue.b*1.5+.08],Qe*3),gt[Qe]=x}}let Ke=wt(0,-62,31),pt=wt(0,105,15),Je=Ke.clone(),at=pt.clone(),Et=new J,Dt=new J,Yt=0,Mt=0,$t=0,gn=40,un=1,cn=null,Cn=0,bt=1,Sn=0,tn=0,Si=new J;function Dn(x){let G=1-Math.exp(-x*2.6);un+=((Z&&bi?Ge?1.04:jt?1.2:1.24:!Z&&a&&!Ge?q.length?1.2:1.3:!Z&&q.length&&!Ge?1.16:1)-un)*G,cn+=(Cn-cn)*G,s.fov=Math.min(104,gn*un),s.setViewOffset(Yt,Mt,0,cn*Mt,Yt,Mt),s.updateProjectionMatrix(),He.material.size=3.9/Math.tan(s.fov*Ht/2)}let bi=!1,jt=null;function Ti(x){$e.forEach(G=>{n.remove(G),G.geometry.dispose()}),$e=[];for(let[G,L,Q]of[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]]){let W=G*x,ie=new It(new bs(Pe,160,W,7),new on({color:Q,transparent:L<1,opacity:L,depthWrite:L===1,blending:L<1?_i:cs,toneMapped:!1,fog:!1}));ie.geometry.setDrawRange(0,0),$e.push(ie),n.add(ie)}}let nn=4.4,In=2.6,ei=x=>!!x&&x.call==="over"&&x.pts.length>20,mn=Math.max(0,...e.seats.map(x=>x?(x[3]-29.6)*1.9:0));function Rn(){let x=Z.pts.filter((et,De)=>De%8===0||De===Z.pts.length-1).map(et=>wt(...et)),G=x.at(-1),L=G.x<=0?1:-1,[Q,W]=ln((L<0?u[0]:u.at(-1)).r,45*L),ie=wt(Q,W),ue=wt(G.x/2,-G.z/2),fe=ie.clone().sub(ue).setY(0).normalize().multiplyScalar(.45).addScaledVector(ie.clone().normalize(),.55).normalize(),Le=new J,Qe=gn*(Ge?1.04:1.2)*Ht/2,Ft=Math.atan(Math.tan(Qe)*Yt/Mt),yt=null;for(let et=26;et<=170;et+=8){Le.copy(ie).addScaledVector(fe,et),Le.y=33+et*.235+mn;let De=[...x,...Ge?[]:[wt(0,-40)]].map(bn=>Math.atan2((bn.x-Le.x)*fe.z-(bn.z-Le.z)*fe.x,-(bn.x-Le.x)*fe.x-(bn.z-Le.z)*fe.z)),Ye=x.map(bn=>Math.atan2(bn.y-Le.y,Math.hypot(bn.x-Le.x,bn.z-Le.z))),Ne=Math.min(...De),St=Math.max(...De),Ce=Math.min(...Ye),mt=Math.max(...Ye),Ut=(Ne+St)/2,hn=(Ce+mt)/2,Bn=new J(-fe.x*Math.cos(Ut)+fe.z*Math.sin(Ut),0,-fe.z*Math.cos(Ut)-fe.x*Math.sin(Ut));if(yt={E:Le.clone(),A:Le.clone().addScaledVector(Bn,150).setY(Le.y+Math.tan(hn)*150),mid:ue},(St-Ne)/2<Ft*.88&&(mt-Ce)/2<Qe*.74)break}return yt}let Vn=a?0:null;function To(){if(Vn===jt)return;if(Vn==="all")for(let L of ch.splice(0))L.visible=!0;Vn=jt,j&&j(jt);for(let L of Zt)L.visible=!(jt&&jt.E.x<0);if(jt){let L=jt.A.clone().sub(jt.E).setY(0).normalize();F.setFromNormalAndCoplanarPoint(L,jt.E.clone().addScaledVector(L,125))}else F.set(new J(0,1,0),1e5);let x=Pt.map(([L,Q,W])=>{let ie=!!jt&&Math.hypot(Q-jt.E.x,-W-jt.E.z)<105;return L.visible=!ie,ie}),G=new Xt().makeScale(0,0,0);Rt.forEach((L,Q)=>Pt.bulbs.setMatrixAt(Q,x[Pt.findIndex(W=>W[0]===L.parent)]?G:L.matrixWorld)),Pt.bulbs.instanceMatrix.needsUpdate=!0}let Ps={from:-19,to:-66,r:232,h:a?74:66},ch=[],hh=x=>{let G=(Ps.from+(Ps.to-Ps.from)*x)*Ht;return{E:wt(Math.cos(G)*Ps.r,80-Math.sin(G)*Ps.r,Ps.h+mn*.7+x*6),A:wt(0,88-x*14,10)}};function Tf(){if(Vn==="all")return;Vn="all";let x=[0,.2,.4,.6,.8,1].map(hh);j?.all(x);for(let Q of Zt)Q.visible=!1;if(!a){let Q=new hi,W=new J,ie=new J;for(let ue of n.children){if(!ue.visible||ue.isInstancedMesh||ue.isLight||ue.isSprite||(Q.setFromObject(ue),Q.isEmpty()))continue;Q.getCenter(W),Q.getSize(ie);let fe=Math.atan2(W.x,-W.z)/Ht;Math.max(ie.x,ie.z)<80&&Q.max.y>24&&Math.hypot(W.x,W.z)>165&&Math.hypot(W.x,W.z)<330&&fe>-32&&fe<75&&(ue.visible=!1,ch.push(ue))}}let G=Pt.map(([Q,W,ie])=>{let ue=x.some(fe=>Math.hypot(W-fe.E.x,-ie-fe.E.z)<125);return Q.visible=!ue,ue}),L=new Xt().makeScale(0,0,0);Rt.forEach((Q,W)=>Pt.bulbs.setMatrixAt(W,G[Pt.findIndex(ie=>ie[0]===Q.parent)]?L:Q.matrixWorld)),Pt.bulbs.instanceMatrix.needsUpdate=!0}let Oi={targets:Oe,fence:vt,men:Wt,runners:B,crowd(x){for(let G of xt)for(let L of G.m)L.count=Math.round(G.n*x);j?.thin?.(x)},renderer:t,scene:n,camera:s,count:()=>({people:Se,tris:t.info.render.triangles,calls:t.info.render.calls}),ballAt(){let x=H.position.clone().project(s);return[(x.x+1)/2,(1-x.y)/2]},size(x,G,L=1,Q){(x!==Yt||G!==Mt||L!==$t)&&(t.setPixelRatio(L),t.setSize(x,G,!1),t.shadowMap.needsUpdate=!0),Yt=x,Mt=G,$t=L,s.aspect=x/G;let W=Q||{y:0,h:G};ot=[W.left??0,W.right??1],s.fov=gn=vn(2*Math.atan(Math.tan(23.5*Ht)*(G/x)*(x/G<1?1.35:1.16))/Ht,24,100),Ge=x/G<1,bt=W.h/G,Cn=(G/2-(W.y+W.h/2))*.92/G,cn===null&&(cn=Cn),Dn(0)},play(x,G){if(Z=x,$e.forEach(ue=>{n.remove(ue),ue.geometry.dispose()}),$e=[],le.value=0,y=0,V=0,Sn=tn=0,jt=null,g.value=1,ge.visible=!1,He.visible=!1,gt.fill(-9),Ve.fill(-999),Je.copy(Ke),at.copy(pt),H.visible=X.visible=k.visible=!!x,Be=!1,st.forEach(ue=>{ue.at=-1,ue.tip.rotation.x=0,ue.lit.emissiveIntensity=.32,ue.lit.emissive.set("#fff")}),U("CAGE NIGHT",G||"PLAY BALL"),!x||x.pts.length<3){Z=null;return}let L=Math.max(1,Math.floor(x.pts.length/220)),Q=x.pts.filter((ue,fe)=>fe%L===0||fe===x.pts.length-1).map(ue=>wt(ue[0],ue[1],Math.max(.35,ue[2]))),W=ue=>{let fe=new Zi(ue);return fe.getPointAt=(Le,Qe)=>fe.getPoint(Le,Qe),fe.getTangentAt=(Le,Qe)=>fe.getTangent(Le,Qe),fe};Ie=W(Q);let ie=[Q[0]];nt=[0];for(let ue=1;ue<Q.length;ue++)Q[ue].distanceTo(ie.at(-1))>.02&&ie.push(Q[ue]),nt.push(ie.length-1);Pe=ie.length===Q.length||ie.length<4?Ie:W(ie),Pe===Ie&&(nt=null),Ti(1)},again:x=>ei(x)&&!Oi.calm?x.secs+nn:1/0,length:x=>x.secs+(ei(x)&&!Oi.calm?nn+x.secs+In:0),frame(x,G,L=G){let Q=vn(L-xe,0,.1);if(xe=L,ve.value=L%1e3,Z&&G>=Oi.again(Z)&&(G-=Oi.again(Z),x=Math.min(1,G/Z.secs),jt||(jt=Rn(),Ti(2.6),He.visible=!1,gt.fill(-9),y=99,g.value=.8,Sn=tn=0,Ge||(un=1.2))),Z){let W=vn(x,.004,1),ie=Ie.getPoint(W),ue=ie.distanceTo(s.position);$e.forEach(et=>et.geometry.setDrawRange(0,Math.ceil((nt?nt[Math.round(W*(nt.length-1))]/nt.at(-1):W)*160)*42)),H.position.copy(ie),H.scale.setScalar(vn(ue*.0062,.5,jt?2.3:1.6)),X.position.copy(ie),X.scale.setScalar(vn(ue*.06,4,15));let fe=Z.cut<1/0&&W*Z.pts.length>Z.cut;k.visible=!fe&&ie.y>.5,k.position.set(ie.x,.12,ie.z),k.scale.setScalar(1+ie.y*.012);for(let et of jt?[]:Z.marks||[])if(W*Z.pts.length>et.i){let De=st.find(Ne=>Ne.id===et.id);if(!De)continue;De.at<0&&(De.at=G,le.value=Math.max(le.value,.7));let Ye=G-De.at;De.lit.emissive.set("#ffc24a"),De.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(Ye*14))*Math.exp(-Ye*1.2),De.ramp||(De.tip.rotation.x=-.85*(1-Math.exp(-Ye*5)*Math.cos(Ye*9)))}let Le=Is(Math.min(1,W*1.25)),Qe=Z.call==="over"?1:.8;if(Et.copy(Ke).lerp(wt(ie.x*.3,-ie.z*.24-40,20+ie.y*.07),Le*Qe),Dt.copy(pt).lerp(ie,(Ge?.3:.42)*Le),Dt.x=ie.x*(Ge?.28:.72)*Le,Z.call==="over"&&x>=1){let et=Is(vn((G-Z.secs)/1.6,0,1));Et.lerp(wt(ie.x*.16,-57,24),et),Dt.lerp(wt(ie.x*(Ge?.55:.62),130,Ge?24:36),et)}if(x>=1){let et=Z.call==="over"?0:Is(vn((G-Z.secs)/3,0,1));Et.lerp(wt(ie.x*.12,-52,26),et*.7),Dt.lerp(pt,et*.55),ge.visible=Z.call!=="over"||ie.y<1,ge.position.set(ie.x,Math.max(.2,ie.y-.3),ie.z),ge.scale.setScalar(1+.25*Math.sin(G*5))}if(Z.ump&&!jt){let et=Is(vn((G-Z.ump.at+1.5)/1.1,0,1))*(1-Is(vn((G-Z.ump.at-1.9)/1.2,0,1))),[De,Ye]=ln(z,45);Et.lerp(wt(De*(Ge?.7:.52),Ye*.2-26,15),et),Dt.lerp(wt(De,Ye,4),et)}jt?(Je.copy(jt.E).lerp(jt.mid,.05*Is(vn(G/(Z.secs+2),0,1))),Je.y=jt.E.y,at.copy(jt.A)):(Je.lerp(Et,1-Math.exp(-Q*3.2)),at.lerp(Dt,1-Math.exp(-Q*4)));let Ft=Z.call==="over",yt=x>=1;bi=!!jt||!yt&&!Oi.calm&&G>0,Ft&&yt&&!Oi.calm&&!jt&&(g.value=Math.max(.28,g.value-Q*.9)),le.value=Ft&&fe&&!Oi.calm?Math.min(1,le.value+Q*1.6):Math.max(0,le.value-Q*.2),Ft&&fe&&!Be&&(Be=!0,U("WAY BACK","GONE!")),Ft&&yt&&!Oi.calm&&!jt&&(He.visible=!0,(G>V||!y)&&(y<18&&de(G),y++,V=G+(y<5?.1:.22)+Math.random()*.18))}else q.length?(bi=!1,Je.set(Math.sin(L*.12)*7,(l||c?47:a?54:37)+Math.sin(L*.09)*2,l||c?106:a?124:76),at.copy(wt(0,a?66:70,5))):(bi=!1,Je.set(Math.sin(L*.12)*16,31+Math.sin(L*.09)*3,62),at.copy(pt));if(He.visible){for(let W=0;W<ke;W++){let ie=G-gt[W];if(ie>2.2||ie<-.05){Ve[W*3+1]=-999;continue}let ue=Math.exp(-Q*1.5);for(let Le=0;Le<3;Le++)We[W*3+Le]*=ue,Ve[W*3+Le]+=We[W*3+Le]*Q;We[W*3+1]-=9*Q;let fe=Math.exp(-Q*(ie>1.2?2.6:.35));ct[W*3]*=fe,ct[W*3+1]*=fe,ct[W*3+2]*=fe}Jt.attributes.position.needsUpdate=Jt.attributes.color.needsUpdate=!0}q.length&&qn(Z?Math.min(G,Z.secs):0,L),Dn(Q);for(let W of xt[1].m)W.visible=!!jt;To();{let W=Ye=>Math.hypot(Ye.x-Je.x,Ye.z-Je.z),ie=Ye=>Math.atan2(Ye.y-Je.y,W(Ye)),ue=Ye=>Math.atan2(Ye.x-Je.x,Je.z-Ye.z),fe=s.fov*Ht/2,Le=Math.atan(Math.tan(fe)*Yt/Mt),Qe=0,Ft=0;if(Z){let Ye=H.position,Ne=ie(Ye)-ie(at),St=ue(Ye)-ue(at),Ce=fe*bt*(jt?.86:.7),mt=Le*(jt?.9:Ge?.6:.72);Qe=vn(0,Ne-Ce,Ne+Ce),Ft=St>mt?St-mt:St<-mt?St+mt:0}let yt=(Ye,Ne)=>Ye+(Ne-Ye)*(1-Math.exp(-Q*(Math.abs(Ne)>Math.abs(Ye)?14:bi?.5:2)));if(Sn=yt(Sn,Qe),Z){let Ye=ie(H.position)-ie(at),Ne=fe*bt*.74;Sn=vn(Sn,Ye-Ne,Ye+Ne)}tn=yt(tn,Ft);let et=ie(at)+Sn,De=ue(at)+tn;Si.set(Je.x+Math.sin(De)*Math.cos(et)*100,Je.y+Math.sin(et)*100,Je.z-Math.cos(De)*Math.cos(et)*100)}s.position.copy(Je),s.lookAt(Si),s.updateMatrixWorld();{let W=fe=>(Et.set(fe,0,0).applyMatrix4(ze.matrixWorld).project(s).x+1)/2,ie=W(-26)>ot[0]&&W(26)<ot[1]||a,ue=ze.material.color;ue.setScalar(vn(ue.r+(ie?1:-1)*Math.max(Q,.016)*5,0,1))}t.render(n,s)},tour(x,G=0){ve.value=G%1e3,H.visible=X.visible=k.visible=ge.visible=He.visible=!1,g.value=1,Tf();for(let ie of xt[1].m)ie.visible=!0;let L=vn(x,0,1),Q=hh(L*L*(3-2*L)*.5+L*.5);Ge&&Q.E.sub(Q.A).multiplyScalar(1.08).add(Q.A);let W=Q.A.clone().sub(Q.E).setY(0).normalize();Je.copy(Q.E),at.copy(Q.A),F.setFromNormalAndCoplanarPoint(W,Je.clone().addScaledVector(W,a?60:110)),s.fov=Math.min(84,gn*(Ge?1.05:1.12)),s.clearViewOffset(),s.updateProjectionMatrix(),s.position.copy(Je),s.lookAt(at),s.updateMatrixWorld(),ze.material.color.setScalar(1),t.render(n,s)},stop(){$e.forEach(x=>x.geometry.dispose()),n.traverse(x=>{x.geometry?.dispose();for(let G of[].concat(x.material||[])){for(let L in G)G[L]?.isTexture&&G[L].dispose();G.dispose()}}),t.dispose()}};return Oi}return If(H_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
