var Park3D=(()=>{var lc=Object.defineProperty;var yd=Object.getOwnPropertyDescriptor;var vd=Object.getOwnPropertyNames;var Md=Object.prototype.hasOwnProperty;var Sd=(i,t)=>{for(var e in t)lc(i,e,{get:t[e],enumerable:!0})},bd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of vd(t))!Md.call(i,s)&&s!==e&&lc(i,s,{get:()=>t[s],enumerable:!(n=yd(t,s))||n.enumerable});return i};var Td=i=>bd(lc({},"__esModule",{value:!0}),i);var kx={};Sd(kx,{stadium:()=>zx});var Uu=0,Zc=1,Fu=2;var No=1,Ou=2,Ur=3,As=0,Sn=1,Pe=2,Hs=0,Es=1,Li=2,Jc=3,$c=4,Bu=5;var Ws=100,zu=101,ku=102,Gu=103,Vu=104,Hu=200,Wu=201,Xu=202,qu=203,Kc=204,Qc=205,Yu=206,Zu=207,Ju=208,$u=209,Ku=210,Qu=211,ju=212,tf=213,ef=214,Ia=0,Pa=1,La=2,yr=3,Da=4,Na=5,Ua=6,Fa=7,jc=0,nf=1,sf=2,qi=0,th=1,eh=2,nh=3,Uo=4,ih=5,sh=6,rh=7;var oh=300,hs=301,Rs=302,Fo=303,Oo=304,An=1e3,ki=1001,Oa=1002,Nn=1003,hl=1004;var ah=1005;var si=1006,rf=1007;var Xs=1008;var hi=1009,lh=1010,ch=1011,Fr=1012,ul=1013,Di=1014,ai=1015,Ni=1016,fl=1017,dl=1018,qs=1020,hh=35902,uh=35899,fh=1021,dh=1022,Ui=1023,Hi=1026,Yi=1027,pl=1028,ml=1029,Cs=1030,gl=1031;var xl=1033,Bo=33776,zo=33777,ko=33778,Go=33779,_l=35840,yl=35841,vl=35842,Ml=35843,Sl=36196,bl=37492,Tl=37496,wl=37488,Al=37489,Vo=37490,El=37491,Rl=37808,Cl=37809,Il=37810,Pl=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,kl=37820,Gl=37821,Vl=36492,Hl=36494,Wl=36495,Xl=36283,ql=36284,Ho=36285,Yl=36286;var eo=2300,Ba=2301,Ra=2302,Oc=2303,Bc=2400,zc=2401,kc=2402;var of=3200;var Zl=0,af=1,Fi="",qn="srgb",no="srgb-linear",io="linear",pn="srgb";var Ca=7680;var lf=519,cf=512,hf=513,uf=514,ph=515,ff=516,df=517,mh=518,gh=519,xh=35044,Wo=35048;var _h="300 es",yi=2e3,vr=2001;function wd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ad={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ad.Float16Array=Float16Array);function Ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pf(){let i=so("canvas");return i.style.display="block",i}var $h={},Mr=null;function ro(...i){let t="THREE."+i.shift();Mr?Mr("log",t,...i):console.log(t,...i)}function mf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=mf(i);let t="THREE."+i.shift();if(Mr)Mr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ve(...i){i=mf(i);let t="THREE."+i.shift();if(Mr)Mr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gi(...i){let t=i.join(" ");t in $h||($h[t]=!0,We(...i))}function gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xf={[Ia]:Ia,[La]:Ua,[Da]:Da,[yr]:Na,[Pa]:Pa,[Ua]:La,[Fa]:Fa,[Na]:yr},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cc=Math.PI/180,za=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function Rd(i,t){return(i%t+t)%t}function hc(i,t,e){return(1-e)*i+e*t}function Jl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var de=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=nn(this.x,t.x,e.x),this.y=nn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=nn(this.x,t,e),this.y=nn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],b=r[o+3];if(f!==b||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*b;m<0&&(u=-u,d=-d,p=-p,b=-b,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),R=Math.sin(_);g=Math.sin(g*_)/R,a=Math.sin(a*_)/R,l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+b*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+b*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=nn(this.x,t.x,e.x),this.y=nn(this.y,t.y,e.y),this.z=nn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=nn(this.x,t,e),this.y=nn(this.y,t,e),this.z=nn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uc.copy(this).projectOnVector(t),this.sub(uc)}reflect(t){return this.sub(uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uc=new rt,Kh=new Yn,Je=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],b=s[0],m=s[3],g=s[6],_=s[1],R=s[4],M=s[7],D=s[2],E=s[5],x=s[8];return r[0]=o*b+a*_+l*D,r[3]=o*m+a*R+l*E,r[6]=o*g+a*M+l*x,r[1]=c*b+h*_+f*D,r[4]=c*m+h*R+f*E,r[7]=c*g+h*M+f*x,r[2]=u*b+d*_+p*D,r[5]=u*m+d*R+p*E,r[8]=u*g+d*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return t[0]=f*b,t[1]=(s*c-h*n)*b,t[2]=(a*n-s*o)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=d*b,t[7]=(n*l-c*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fc=new Je,Qh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){let i={enabled:!0,workingColorSpace:no,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pn&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pn&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[no]:{primaries:t,whitePoint:n,transfer:io,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:n,transfer:pn,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),i}var on=Cd();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=so("canvas")),tr.width=t.width,tr.height=t.height;let s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=so("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Id=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dc(s[o].image)):r.push(dc(s[o]))}else r=dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Pd=0,pc=new rt,ri=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ki,s=ki,r=si,o=Xs,a=Ui,l=hi,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Is(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){We(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){We(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case An:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case An:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=oh;ri.DEFAULT_ANISOTROPY=1;var Mn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=nn(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,M=(d+1)/2,D=(g+1)/2,E=(h+u)/4,x=(f+b)/4,A=(p+m)/4;return R>M&&R>D?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=E/n,r=x/n):M>D?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=A/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=x/r,s=A/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-b)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=nn(this.x,t.x,e.x),this.y=nn(this.y,t.y,e.y),this.z=nn(this.z,t.z,e.z),this.w=nn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=nn(this.x,t,e),this.y=nn(this.y,t,e),this.z=nn(this.z,t,e),this.w=nn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Mn(0,0,t,e),this.scissorTest=!1,this.viewport=new Mn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ri({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oo=class extends ri{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends ri{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,b,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,b,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,b=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-b*c,e[9]=-a*l,e[2]=b-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,b=c*f;e[0]=u+b*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=b+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,b=c*f;e[0]=u-b*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=b-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,b=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+b,e[1]=l*f,e[5]=b*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,b=a*c;e[0]=l*h,e[4]=b-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-b*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,b=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+b,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,n){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),ds.crossVectors(n,ui),ds.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),ds.crossVectors(n,ui)),ds.normalize(),Jo.crossVectors(ui,ds),s[0]=ds.x,s[4]=Jo.x,s[8]=ui.x,s[1]=ds.y,s[5]=Jo.y,s[9]=ui.y,s[2]=ds.z,s[6]=Jo.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],b=n[6],m=n[10],g=n[14],_=n[3],R=n[7],M=n[11],D=n[15],E=s[0],x=s[4],A=s[8],K=s[12],U=s[1],et=s[5],dt=s[9],lt=s[13],At=s[2],ct=s[6],bt=s[10],xt=s[14],Vt=s[3],j=s[7],C=s[11],F=s[15];return r[0]=o*E+a*U+l*At+c*Vt,r[4]=o*x+a*et+l*ct+c*j,r[8]=o*A+a*dt+l*bt+c*C,r[12]=o*K+a*lt+l*xt+c*F,r[1]=h*E+f*U+u*At+d*Vt,r[5]=h*x+f*et+u*ct+d*j,r[9]=h*A+f*dt+u*bt+d*C,r[13]=h*K+f*lt+u*xt+d*F,r[2]=p*E+b*U+m*At+g*Vt,r[6]=p*x+b*et+m*ct+g*j,r[10]=p*A+b*dt+m*bt+g*C,r[14]=p*K+b*lt+m*xt+g*F,r[3]=_*E+R*U+M*At+D*Vt,r[7]=_*x+R*et+M*ct+D*j,r[11]=_*A+R*dt+M*bt+D*C,r[15]=_*K+R*lt+M*xt+D*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],b=t[7],m=t[11],g=t[15],_=l*d-c*u,R=a*d-c*f,M=a*u-l*f,D=o*d-c*h,E=o*u-l*h,x=o*f-a*h;return e*(b*_-m*R+g*M)-n*(p*_-m*D+g*E)+s*(p*R-b*D+g*x)-r*(p*M-b*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],b=t[13],m=t[14],g=t[15],_=e*a-n*o,R=e*l-s*o,M=e*c-r*o,D=n*l-s*a,E=n*c-r*a,x=s*c-r*l,A=h*b-f*p,K=h*m-u*p,U=h*g-d*p,et=f*m-u*b,dt=f*g-d*b,lt=u*g-d*m,At=_*lt-R*dt+M*et+D*U-E*K+x*A;if(At===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ct=1/At;return t[0]=(a*lt-l*dt+c*et)*ct,t[1]=(s*dt-n*lt-r*et)*ct,t[2]=(b*x-m*E+g*D)*ct,t[3]=(u*E-f*x-d*D)*ct,t[4]=(l*U-o*lt-c*K)*ct,t[5]=(e*lt-s*U+r*K)*ct,t[6]=(m*M-p*x-g*R)*ct,t[7]=(h*x-u*M+d*R)*ct,t[8]=(o*dt-a*U+c*A)*ct,t[9]=(n*U-e*dt-r*A)*ct,t[10]=(p*E-b*M+g*_)*ct,t[11]=(f*M-h*E-d*_)*ct,t[12]=(a*K-o*et-l*A)*ct,t[13]=(e*et-n*K+s*A)*ct,t[14]=(b*R-p*D-m*_)*ct,t[15]=(h*D-f*R+u*_)*ct,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,b=o*h,m=o*f,g=a*f,_=l*c,R=l*h,M=l*f,D=n.x,E=n.y,x=n.z;return s[0]=(1-(b+g))*D,s[1]=(d+M)*D,s[2]=(p-R)*D,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(u+g))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(p+R)*x,s[9]=(m-_)*x,s[10]=(1-(u+b))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=er.set(s[0],s[1],s[2]).length(),a=er.set(s[4],s[5],s[6]).length(),l=er.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ai.copy(this);let c=1/o,h=1/a,f=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,e.setFromRotationMatrix(Ai),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=yi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,b;if(l)p=r/(o-r),b=o*r/(o-r);else if(a===yi)p=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===vr)p=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,b;if(l)p=1/(o-r),b=o/(o-r);else if(a===yi)p=-2/(o-r),b=-(o+r)/(o-r);else if(a===vr)p=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},er=new rt,Ai=new qe,Ld=new rt(0,0,0),Dd=new rt(1,1,1),ds=new rt,Jo=new rt,ui=new rt,tu=new qe,eu=new Yn,Ii=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nd=0,nu=new rt,nr=new Yn,ji=new qe,$o=new rt,Hr=new rt,Ud=new rt,Fd=new Yn,iu=new rt(1,0,0),su=new rt(0,1,0),ru=new rt(0,0,1),ou={type:"added"},Od={type:"removed"},ir={type:"childadded",child:null},mc={type:"childremoved",child:null},gc=!0,xc=!0,zn=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new Ii,n=new Yn,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Je}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=gc,this.matrixWorldAutoUpdate=xc,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Hr,$o,this.up):ji.lookAt($o,Hr,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(ji),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),ir.child=t,this.dispatchEvent(ir),ir.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc=t}};zn.DEFAULT_UP=new rt(0,1,0);var Fn=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bd={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function _c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ze=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,on.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=on.workingColorSpace){return this.r=t,this.g=e,this.b=n,on.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=on.workingColorSpace){if(t=Rd(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_c(o,r,t+1/3),this.g=_c(o,r,t),this.b=_c(o,r,t-1/3)}return on.colorSpaceToWorking(this,s),this}setStyle(t,e=qn){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:We("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);We("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qn){let n=vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):We("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return on.workingToColorSpace(Kn.copy(this),t),Math.round(nn(Kn.r*255,0,255))*65536+Math.round(nn(Kn.g*255,0,255))*256+Math.round(nn(Kn.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=on.workingColorSpace){on.workingToColorSpace(Kn.copy(this),e);let n=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=on.workingColorSpace){return on.workingToColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=qn){on.workingToColorSpace(Kn.copy(this),t);let e=Kn.r,n=Kn.g,s=Kn.b;return t!==qn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Ds),Ei.s===0&&(Ei.h=Ds.h),Ds.s===0&&(Ds.h=Ei.h);let n=hc(Ei.h,Ds.h,e),s=hc(Ei.s,Ds.s,e),r=hc(Ei.l,Ds.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new ze;ze.NAMES=vf;var Tr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lo=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new rt,ts=new rt,yc=new rt,es=new rt,sr=new rt,rr=new rt,au=new rt,vc=new rt,Mc=new rt,Sc=new rt,bc=new Mn,Tc=new Mn,wc=new Mn,wr=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ri.subVectors(s,e),ts.subVectors(n,e),yc.subVectors(t,e);let o=Ri.dot(Ri),a=Ri.dot(ts),l=Ri.dot(yc),c=ts.dot(ts),h=ts.dot(yc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(o,es.y),l.addScaledVector(a,es.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return bc.setScalar(0),Tc.setScalar(0),wc.setScalar(0),bc.fromBufferAttribute(t,e),Tc.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bc,r.x),o.addScaledVector(Tc,r.y),o.addScaledVector(wc,r.z),o}static isFrontFacing(t,e,n,s){return Ri.subVectors(n,e),ts.subVectors(t,e),Ri.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Ri.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,n),rr.subVectors(r,n),vc.subVectors(t,n);let l=sr.dot(vc),c=rr.dot(vc);if(l<=0&&c<=0)return e.copy(n);Mc.subVectors(t,s);let h=sr.dot(Mc),f=rr.dot(Mc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(sr,o);Sc.subVectors(t,r);let d=sr.dot(Sc),p=rr.dot(Sc);if(p>=0&&d<=p)return e.copy(r);let b=d*c-l*p;if(b<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(rr,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return au.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(au,a);let g=1/(m+b+u);return o=b*g,a=u*g,e.copy(n).addScaledVector(sr,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wr),Qo.subVectors(this.max,Wr),or.subVectors(t.a,Wr),ar.subVectors(t.b,Wr),lr.subVectors(t.c,Wr),!Ac(zd,or,ar,lr,Qo)))return!1;ps.subVectors(ar,or),ms.subVectors(lr,ar),Ns.subVectors(or,lr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Ns.z,Ns.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Ns.z,0,-Ns.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Ns.y,Ns.x,0];return Ac(e,or,ar,lr,Qo)?(jo.crossVectors(ps,ms),e=[jo.x,jo.y,jo.z],Ac(e,or,ar,lr,Qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Ci=new rt,Ko=new vi,or=new rt,ar=new rt,lr=new rt,ps=new rt,ms=new rt,Ns=new rt,Wr=new rt,Qo=new rt,jo=new rt,Us=new rt,zd=[1,0,0,0,1,0,0,0,1];function Ac(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Us.fromArray(i,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bn=new rt,ta=new de,kd=0,wn=class extends Wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?$l(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix3(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.array)}};var Ar=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Er=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gd=new vi,Xr=new rt,Ec=new rt,rs=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Ec)),this.expandByPoint(Xr.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vd=0,_i=new qe,Rc=new zn,cr=new rt,fi=new vi,qr=new vi,Bi=new rt,ea=new rt,na=new rt,hn=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wd(t)?Er:Ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return Rc.lookAt(t),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,fi.min),na.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(ea),this.boundingBox.expandByPoint(na)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(ea.addVectors(fi.min,qr.min),na.addVectors(fi.max,qr.max),fi.expandByPoint(ea),fi.expandByPoint(na)):(fi.expandByPoint(qr.min),fi.expandByPoint(qr.max))}fi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bi.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(t,c),Bi.add(cr)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let K=0;K<n.count;K++)a[K]=new rt,l[K]=new rt;let h=new rt,f=new rt,u=new rt,d=new de,p=new de,b=new de,m=new rt,g=new rt;function _(K,U,et){c[K]=c[U]=c[et]=1,h.fromBufferAttribute(n,K),f.fromBufferAttribute(n,U),u.fromBufferAttribute(n,et),d.fromBufferAttribute(r,K),p.fromBufferAttribute(r,U),b.fromBufferAttribute(r,et),f.sub(h),u.sub(h),p.sub(d),b.sub(d);let dt=1/(p.x*b.y-b.x*p.y);isFinite(dt)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(u,-p.y).multiplyScalar(dt),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-b.x).multiplyScalar(dt),a[K].add(m),a[U].add(m),a[et].add(m),l[K].add(g),l[U].add(g),l[et].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let K=0,U=R.length;K<U;++K){let et=R[K],dt=et.start,lt=et.count;for(let At=dt,ct=Math.min(t.count,dt+lt);At<ct;At+=3)_(t.getX(At+0),t.getX(At+1),t.getX(At+2))}let M=new rt,D=new rt,E=new rt,x=new rt;function A(K){E.fromBufferAttribute(s,K),x.copy(E);let U=a[K];M.copy(U),M.sub(E.multiplyScalar(E.dot(U))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),D.crossVectors(x,U);let dt=D.dot(l[K])<0?-1:1;o.setXYZW(K,M.x,M.y,M.z,dt)}for(let K=0,U=n.count;K<U;++K)c[K]&&A(K);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new rt,r=new rt,o=new rt,a=new rt,l=new rt,c=new rt,h=new rt,f=new rt;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),b=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?d=l[b]*a.data.stride+a.offset:d=l[b]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new wn(u,h,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},co=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=Is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Is()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ni=new rt,Rr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?$l(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.data.array)}},Cc=new rt,Hd=new rt,Wd=new Je,di=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cc.subVectors(n,e).cross(Hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wd.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xd=0,Xi=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Es,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Qc,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){We(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){We(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xs=class extends Xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hr,Yr=new rt,ur=new rt,fr=new rt,dr=new de,Zr=new de,Mf=new qe,ia=new rt,Jr=new rt,sa=new rt,cu=new de,Ic=new de,hu=new de,Bs=class extends zn{constructor(t=new xs){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new hn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new co(e,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new Rr(n,3,0,!1)),hr.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=hr,this.material=t,this.center=new de(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),Mf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ra(ia.set(-.5,-.5,0),fr,o,ur,s,r),ra(Jr.set(.5,-.5,0),fr,o,ur,s,r),ra(sa.set(.5,.5,0),fr,o,ur,s,r),cu.set(0,0),Ic.set(1,0),hu.set(1,1);let a=t.ray.intersectTriangle(ia,Jr,sa,!1,Yr);if(a===null&&(ra(Jr.set(-.5,.5,0),fr,o,ur,s,r),Ic.set(0,1),a=t.ray.intersectTriangle(ia,sa,Jr,!1,Yr),a===null))return;let l=t.ray.origin.distanceTo(Yr);l<t.near||l>t.far||e.push({distance:l,point:Yr.clone(),uv:wr.getInterpolation(Yr,ia,Jr,sa,cu,Ic,hu,new de),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ra(i,t,e,n,s,r){dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Zr.x=r*dr.x-s*dr.y,Zr.y=s*dr.x+r*dr.y):Zr.copy(dr),i.copy(t),i.x+=Zr.x,i.y+=Zr.y,i.applyMatrix4(Mf)}var is=new rt,Pc=new rt,oa=new rt,aa=new rt,ho=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pc.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),aa.copy(this.origin).sub(Pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oa),a=aa.dot(this.direction),l=-aa.dot(oa),c=aa.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let b=1/h;f*=b,u*=b,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Pc).addScaledVector(oa,u),d}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,b=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,R=n.z-o.z,M=Math.abs(l),D=Math.abs(c),E=Math.abs(h),x,A,K,U,et,dt,lt,At,ct,bt,xt,Vt;if(M>=D&&M>=E?(K=l,dt=f,ct=p,Vt=g,l>=0?(x=c,A=h,U=u,et=d,lt=b,At=m,bt=_,xt=R):(x=h,A=c,U=d,et=u,lt=m,At=b,bt=R,xt=_)):D>=E?(K=c,dt=u,ct=b,Vt=_,c>=0?(x=h,A=l,U=d,et=f,lt=m,At=p,bt=R,xt=g):(x=l,A=h,U=f,et=d,lt=p,At=m,bt=g,xt=R)):(K=h,dt=d,ct=m,Vt=R,h>=0?(x=l,A=c,U=f,et=u,lt=p,At=b,bt=g,xt=_):(x=c,A=l,U=u,et=f,lt=b,At=p,bt=_,xt=g)),K===0)return null;let j=x/K,C=A/K,F=1/K,q=U-j*dt,$=et-C*dt,B=lt-j*ct,T=At-C*ct,I=bt-j*Vt,w=xt-C*Vt,N=I*T-w*B,k=q*w-$*I,ht=B*$-T*q;if(s){if(N<0||k<0||ht<0)return null}else if((N<0||k<0||ht<0)&&(N>0||k>0||ht>0))return null;let ot=N+k+ht;if(ot===0)return null;let nt=F*(N*dt+k*ct+ht*Vt);return(ot>0?nt<0:nt>0)?null:this.at(nt/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uu=new qe,Fs=new ho,la=new rs,fu=new rt,ca=new rt,ha=new rt,ua=new rt,du=new rt,pu=new rt,mu=new rt,fa=new de,da=new de,pa=new de,Lc=new Mn,ma=new Mn,gu=new rt,ga=new rt,Ue=class extends zn{constructor(t=new hn,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ma.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Lc.fromBufferAttribute(o[c],e),a?ma.addScaledVector(Lc,f):ma.addScaledVector(Lc.sub(n),f))}n.add(ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(la.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(la,fu)===null||Fs.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(uu.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(uu),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),R=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,D=R;M<D;M+=3){let E=a.getX(M),x=a.getX(M+1),A=a.getX(M+2);s=xa(this,g,t,n,c,h,f,E,x,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let _=a.getX(m),R=a.getX(m+1),M=a.getX(m+2);s=xa(this,o,t,n,c,h,f,_,R,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),R=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,D=R;M<D;M+=3){let E=M,x=M+1,A=M+2;s=xa(this,g,t,n,c,h,f,E,x,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let _=m,R=m+1,M=m+2;s=xa(this,o,t,n,c,h,f,_,R,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function qd(i,t,e,n,s,r,o,a){let l;if(t.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===As,a),l===null)return null;ga.copy(a),ga.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ga);return c<e.near||c>e.far?null:{distance:c,point:ga.clone(),object:i}}function xa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ca),i.getVertexAttribute("position",l,ha),i.getVertexAttribute("position",c,ua);let h=qd(i,t,e,n,ca,ha,ua,gu);if(h){let f=new rt;wr.getBarycoord(gu,ca,ha,ua,f),s&&(i.getVertexAttribute("uv",a,fa),i.getVertexAttribute("uv",l,da),i.getVertexAttribute("uv",c,pa),h.uv=new de().addScaledVector(fa,f.x).addScaledVector(da,f.y).addScaledVector(pa,f.z)),r&&(i.getVertexAttribute("uv1",a,fa),i.getVertexAttribute("uv1",l,da),i.getVertexAttribute("uv1",c,pa),h.uv1=new de().addScaledVector(fa,f.x).addScaledVector(da,f.y).addScaledVector(pa,f.z)),o&&(i.getVertexAttribute("normal",a,du),i.getVertexAttribute("normal",l,pu),i.getVertexAttribute("normal",c,mu),h.normal=new rt().addScaledVector(du,f.x).addScaledVector(pu,f.y).addScaledVector(mu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new rt,materialIndex:0};wr.getNormal(ca,ha,ua,u.normal),h.face=u,h.barycoord=f}return h}var uo=class extends ri{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Nn,h=Nn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new qe,xu=new qe,_a=[],_u=new vi,Yd=new qe,$r=new Ue,Kr=new rs,oi=class extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),_u.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(_u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Kr.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),xu.multiplyMatrices(n,pr),$r.matrixWorld=xu,$r.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,pl,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Os=new rs,Zd=new de(.5,.5),ya=new rt,_s=class{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],b=r[9],m=r[10],g=r[11],_=r[12],R=r[13],M=r[14],D=r[15];if(s[0].setComponents(c-o,d-h,g-p,D-_).normalize(),s[1].setComponents(c+o,d+h,g+p,D+_).normalize(),s[2].setComponents(c+a,d+f,g+b,D+R).normalize(),s[3].setComponents(c-a,d-f,g-b,D-R).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,d-u,g-m,D-M).normalize();else if(s[4].setComponents(c-l,d-u,g-m,D-M).normalize(),e===yi)s[5].setComponents(c+l,d+u,g+m,D+M).normalize();else if(e===vr)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=Zd.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new qe,Ha=class i{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _s),n[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _s),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var os=class extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vu=new qe,Gc=new ho,va=new rs,Ma=new rt,ys=class extends zn{constructor(t=new hn,e=new os){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;vu.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(vu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,b=d;p<b;p++){let m=c.getX(p);Ma.fromBufferAttribute(f,m),Mu(Ma,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,b=d;p<b;p++)Ma.fromBufferAttribute(f,p),Mu(Ma,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mu(i,t,e,n,s,r,o){let a=Gc.distanceSqToPoint(i);if(a<e){let l=new rt;Gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fo=class extends ri{constructor(t=[],e=hs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ir=class extends ri{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends ri{constructor(t,e,n=Di,s,r,o,a=Nn,l=Nn,c,h=Hi,f=1){if(h!==Hi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},po=class extends as{constructor(t,e=Di,n=hs,s,r,o=Nn,a=Nn,l,c=Hi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mo=class extends ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ln=class i extends hn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2));function p(b,m,g,_,R,M,D,E,x,A,K){let U=M/x,et=D/A,dt=M/2,lt=D/2,At=E/2,ct=x+1,bt=A+1,xt=0,Vt=0,j=new rt;for(let C=0;C<bt;C++){let F=C*et-lt;for(let q=0;q<ct;q++){let $=q*U-dt;j[b]=$*_,j[m]=F*R,j[g]=At,c.push(j.x,j.y,j.z),j[b]=0,j[m]=0,j[g]=E>0?1:-1,h.push(j.x,j.y,j.z),f.push(q/x),f.push(1-C/A),xt+=1}}for(let C=0;C<A;C++)for(let F=0;F<x;F++){let q=u+F+ct*C,$=u+F+ct*(C+1),B=u+(F+1)+ct*(C+1),T=u+(F+1)+ct*C;l.push(q,$,T),l.push($,B,T),Vt+=6}a.addGroup(d,Vt,K),d+=Vt,u+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vs=class i extends hn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,b=s+1,m=new rt,g=new rt;for(let _=0;_<=p;_++){let R=0,M=0,D=0,E=0;if(_<=n){let K=_/n,U=K*Math.PI/2;M=-h-t*Math.cos(U),D=t*Math.sin(U),E=-t*Math.cos(U),R=K*f}else if(_<=n+r){let K=(_-n)/r;M=-h+K*e,D=t,E=0,R=f+K*u}else{let K=(_-n-r)/n,U=K*Math.PI/2;M=h+t*Math.sin(U),D=t*Math.cos(U),E=t*Math.sin(U),R=f+u+K*f}let x=Math.max(0,Math.min(1,R/d)),A=0;_===0?A=-.5/s:_===p&&(A=.5/s);for(let K=0;K<=s;K++){let U=K/s,et=U*Math.PI*2,dt=Math.sin(et),lt=Math.cos(et);g.x=-D*lt,g.y=M,g.z=D*dt,a.push(g.x,g.y,g.z),m.set(-D*lt,E,D*dt),m.normalize(),l.push(m.x,m.y,m.z),c.push(U+A,x)}if(_>0){let K=(_-1)*b;for(let U=0;U<s;U++){let et=K+U,dt=K+U+1,lt=_*b+U,At=_*b+U+1;o.push(et,dt,lt),o.push(dt,At,lt)}}}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ls=class i extends hn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new rt,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ke=class i extends hn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,b=[],m=n/2,g=0;_(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(d,2));function _(){let M=new rt,D=new rt,E=0,x=(e-t)/n;for(let A=0;A<=r;A++){let K=[],U=A/r,et=U*(e-t)+t;for(let dt=0;dt<=s;dt++){let lt=dt/s,At=lt*l+a,ct=Math.sin(At),bt=Math.cos(At);D.x=et*ct,D.y=-U*n+m,D.z=et*bt,f.push(D.x,D.y,D.z),M.set(ct,x,bt).normalize(),u.push(M.x,M.y,M.z),d.push(lt,1-U),K.push(p++)}b.push(K)}for(let A=0;A<s;A++)for(let K=0;K<r;K++){let U=b[K][A],et=b[K+1][A],dt=b[K+1][A+1],lt=b[K][A+1];(t>0||K!==0)&&(h.push(U,et,lt),E+=3),(e>0||K!==r-1)&&(h.push(et,dt,lt),E+=3)}c.addGroup(g,E,0),g+=E}function R(M){let D=p,E=new de,x=new rt,A=0,K=M===!0?t:e,U=M===!0?1:-1;for(let dt=1;dt<=s;dt++)f.push(0,m*U,0),u.push(0,U,0),d.push(.5,.5),p++;let et=p;for(let dt=0;dt<=s;dt++){let At=dt/s*l+a,ct=Math.cos(At),bt=Math.sin(At);x.x=K*bt,x.y=m*U,x.z=K*ct,f.push(x.x,x.y,x.z),u.push(0,U,0),E.x=ct*.5+.5,E.y=bt*.5*U+.5,d.push(E.x,E.y),p++}for(let dt=0;dt<s;dt++){let lt=D+dt,At=et+dt;M===!0?h.push(At,At+1,lt):h.push(At+1,At,lt),A+=3}c.addGroup(g,A,M===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zs=class i extends ke{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=class i extends hn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let R=new rt,M=new rt,D=new rt;for(let E=0;E<e.length;E+=3)d(e[E+0],R),d(e[E+1],M),d(e[E+2],D),l(R,M,D,_)}function l(_,R,M,D){let E=D+1,x=[];for(let A=0;A<=E;A++){x[A]=[];let K=_.clone().lerp(M,A/E),U=R.clone().lerp(M,A/E),et=E-A;for(let dt=0;dt<=et;dt++)dt===0&&A===E?x[A][dt]=K:x[A][dt]=K.clone().lerp(U,dt/et)}for(let A=0;A<E;A++)for(let K=0;K<2*(E-A)-1;K++){let U=Math.floor(K/2);K%2===0?(u(x[A][U+1]),u(x[A+1][U]),u(x[A][U])):(u(x[A][U+1]),u(x[A+1][U+1]),u(x[A+1][U]))}}function c(_){let R=new rt;for(let M=0;M<r.length;M+=3)R.x=r[M+0],R.y=r[M+1],R.z=r[M+2],R.normalize().multiplyScalar(_),r[M+0]=R.x,r[M+1]=R.y,r[M+2]=R.z}function h(){let _=new rt;for(let R=0;R<r.length;R+=3){_.x=r[R+0],_.y=r[R+1],_.z=r[R+2];let M=m(_)/2/Math.PI+.5,D=g(_)/Math.PI+.5;o.push(M,1-D)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let R=o[_+0],M=o[_+2],D=o[_+4],E=Math.max(R,M,D),x=Math.min(R,M,D);E>.9&&x<.1&&(R<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),D<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,R){let M=_*3;R.x=t[M+0],R.y=t[M+1],R.z=t[M+2]}function p(){let _=new rt,R=new rt,M=new rt,D=new rt,E=new de,x=new de,A=new de;for(let K=0,U=0;K<r.length;K+=9,U+=6){_.set(r[K+0],r[K+1],r[K+2]),R.set(r[K+3],r[K+4],r[K+5]),M.set(r[K+6],r[K+7],r[K+8]),E.set(o[U+0],o[U+1]),x.set(o[U+2],o[U+3]),A.set(o[U+4],o[U+5]),D.copy(_).add(R).add(M).divideScalar(3);let et=m(D);b(E,U+0,_,et),b(x,U+2,R,et),b(A,U+4,M,et)}}function b(_,R,M,D){D<0&&_.x===1&&(o[R]=_.x-1),M.x===0&&M.z===0&&(o[R]=D/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Pi=class i extends go{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new de:new rt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new rt,s=[],r=[],o=[],a=new rt,l=new qe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new rt)}r[0]=new rt,o[0]=new rt;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(nn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Pr=class extends mi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new de){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends Pr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Su=new rt,bu=new rt,Dc=new yh,Nc=new yh,Uc=new yh,cs=class extends mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new rt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(bu.subVectors(s[0],s[1]).add(s[0]),c=bu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Su.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Su),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),Dc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,b,m),Nc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,b,m),Uc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Nc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Uc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Dc.calc(l),Nc.calc(l),Uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Jd(i,t){let e=1-i;return e*e*t}function $d(i,t){return 2*(1-i)*i*t}function Kd(i,t){return i*i*t}function jr(i,t,e,n){return Jd(i,t)+$d(i,e)+Kd(i,n)}function Qd(i,t){let e=1-i;return e*e*e*t}function jd(i,t){let e=1-i;return 3*e*e*i*t}function tp(i,t){return 3*(1-i)*i*i*t}function ep(i,t){return i*i*i*t}function to(i,t,e,n,s){return Qd(i,t)+jd(i,e)+tp(i,n)+ep(i,s)}var xo=class extends mi{constructor(t=new de,e=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new de){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends mi{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y),to(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends mi{constructor(t=new de,e=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new de){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new de){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends mi{constructor(t=new rt,e=new rt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends mi{constructor(t=new de,e=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new de){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends mi{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y),jr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new de){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Tu(a,l.x,c.x,h.x,f.x),Tu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new de().fromArray(s))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:cs,CubicBezierCurve:xo,CubicBezierCurve3:Xa,EllipseCurve:Pr,LineCurve:_o,LineCurve3:qa,QuadraticBezierCurve:yo,QuadraticBezierCurve3:vo,SplineCurve:Mo}),Za=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},So=class extends Za{constructor(t){super(),this.type="Path",this.currentPoint=new de,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _o(this.currentPoint.clone(),new de(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yo(this.currentPoint.clone(),new de(t,e),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new xo(this.currentPoint.clone(),new de(t,e),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Pr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ms=class extends So{constructor(t){super(t),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new So().fromJSON(s))}return this}};function np(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ap(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return bo(r,o,e,a,l,c,0),o}function Sf(i,t,e,n,s){let r;if(s===_p(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=wu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=wu(o/n|0,i[o],i[o+1],r);return r&&Lr(r,r.next)&&(wo(r),r=r.next),r}function ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Lr(e,e.next)||Dn(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?sp(i,n,s,r):ip(i)){t.push(l.i,i.i,c.i),wo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rp(ks(i),t),bo(i,t,e,n,s,r,2)):o===2&&op(i,t,e,n,s,r):bo(ks(i),t,e,n,s,r,1);break}}}function ip(i){let t=i.prev,e=i,n=i.next;if(Dn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Qr(s,a,r,l,o,c,p.x,p.y)&&Dn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Dn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),b=Math.max(a,l,c),m=Math.max(h,f,u),g=Vc(d,p,t,e,n),_=Vc(b,m,t,e,n),R=i.prevZ,M=i.nextZ;for(;R&&R.z>=g&&M&&M.z<=_;){if(R.x>=d&&R.x<=b&&R.y>=p&&R.y<=m&&R!==s&&R!==o&&Qr(a,h,l,f,c,u,R.x,R.y)&&Dn(R.prev,R,R.next)>=0||(R=R.prevZ,M.x>=d&&M.x<=b&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Qr(a,h,l,f,c,u,M.x,M.y)&&Dn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;R&&R.z>=g;){if(R.x>=d&&R.x<=b&&R.y>=p&&R.y<=m&&R!==s&&R!==o&&Qr(a,h,l,f,c,u,R.x,R.y)&&Dn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=b&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Qr(a,h,l,f,c,u,M.x,M.y)&&Dn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function rp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Lr(n,s)&&Tf(n,e,e.next,s)&&To(n,s)&&To(s,n)&&(t.push(n.i,e.i,s.i),wo(e),wo(e.next),e=i=s),e=e.next}while(e!==i);return ks(e)}function op(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mp(o,a)){let l=wf(o,a);o=ks(o,o.next),l=ks(l,l.next),bo(o,t,e,n,s,r,0),bo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ap(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Sf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(pp(c))}s.sort(lp);for(let r=0;r<s.length;r++)e=cp(s[r],e);return e}function lp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function cp(i,t){let e=hp(i,t);if(!e)return t;let n=wf(e,i);return ks(n,n.next),ks(e,e.next)}function hp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Lr(i,e))return e;do{if(Lr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);To(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&up(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function up(i,t){return Dn(i.prev,i,t.prev)<0&&Dn(t.next,i,i.next)<0}function fp(i,t,e,n){let s=i;do s.z===0&&(s.z=Vc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Vc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Qr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&bf(i,t,e,n,s,r,o,a)}function mp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gp(i,t)&&(To(i,t)&&To(t,i)&&xp(i,t)&&(Dn(i.prev,i,t.prev)||Dn(i,t.prev,t))||Lr(i,t)&&Dn(i.prev,i,i.next)>0&&Dn(t.prev,t,t.next)>0)}function Dn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Lr(i,t){return i.x===t.x&&i.y===t.y}function Tf(i,t,e,n){let s=ba(Dn(i,t,e)),r=ba(Dn(i,t,n)),o=ba(Dn(e,n,i)),a=ba(Dn(e,n,t));return!!(s!==r&&o!==a||s===0&&Sa(i,e,t)||r===0&&Sa(i,n,t)||o===0&&Sa(e,i,n)||a===0&&Sa(e,t,n))}function Sa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ba(i){return i>0?1:i<0?-1:0}function gp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Tf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function To(i,t){return Dn(i.prev,i,i.next)<0?Dn(i,t,i.next)>=0&&Dn(i,i.prev,t)>=0:Dn(i,t,i.prev)<0||Dn(i,i.next,t)<0}function xp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wf(i,t){let e=Hc(i.i,i.x,i.y),n=Hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wu(i,t,e,n){let s=Hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _p(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wc=class{static triangulate(t,e,n=2){return np(t,e,n)}},Vi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Au(t),Eu(n,t);let o=t.length;e.forEach(Au);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Eu(n,e[l]);let a=Wc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Au(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Eu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ao=class i extends hn{constructor(t=new Ms([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:yp,R,M=!1,D,E,x,A;if(g){R=g.getSpacedPoints(h),M=!0,u=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;D=g.computeFrenetFrames(h,tt),E=new rt,x=new rt,A=new rt}u||(m=0,d=0,p=0,b=0);let K=a.extractPoints(c),U=K.shape,et=K.holes;!Vi.isClockWise(U)&&(U=U.reverse());for(let tt=0,ft=et.length;tt<ft;tt++){let Z=et[tt];Vi.isClockWise(Z)&&(et[tt]=Z.reverse())}function lt(tt){let Z=10000000000000001e-36,Dt=tt[0];for(let wt=1;wt<=tt.length;wt++){let Yt=wt%tt.length,qt=tt[Yt],jt=qt.x-Dt.x,it=qt.y-Dt.y,ut=jt*jt+it*it,L=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Dt.x),Math.abs(Dt.y)),Ft=Z*L*L;if(ut<=Ft){tt.splice(Yt,1),wt--;continue}Dt=qt}}lt(U),et.forEach(lt);let At=et.length,ct=U;for(let tt=0;tt<At;tt++){let ft=et[tt];U=U.concat(ft)}function bt(tt,ft,Z){return ft||Ve("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ft,Z)}let xt=U.length;function Vt(tt,ft,Z){let Dt,wt,Yt,qt=tt.x-ft.x,jt=tt.y-ft.y,it=Z.x-tt.x,ut=Z.y-tt.y,L=qt*qt+jt*jt,Ft=qt*ut-jt*it;if(Math.abs(Ft)>Number.EPSILON){let Et=Math.sqrt(L),Bt=Math.sqrt(it*it+ut*ut),pt=ft.x-jt/Et,_t=ft.y+qt/Et,kt=Z.x-ut/Bt,Jt=Z.y+it/Bt,P=((kt-pt)*ut-(Jt-_t)*it)/(qt*ut-jt*it);Dt=pt+qt*P-tt.x,wt=_t+jt*P-tt.y;let S=Dt*Dt+wt*wt;if(S<=2)return new de(Dt,wt);Yt=Math.sqrt(S/2)}else{let Et=!1;qt>Number.EPSILON?it>Number.EPSILON&&(Et=!0):qt<-Number.EPSILON?it<-Number.EPSILON&&(Et=!0):Math.sign(jt)===Math.sign(ut)&&(Et=!0),Et?(Dt=-jt,wt=qt,Yt=Math.sqrt(L)):(Dt=qt,wt=jt,Yt=Math.sqrt(L/2))}return new de(Dt/Yt,wt/Yt)}let j=[];for(let tt=0,ft=ct.length,Z=ft-1,Dt=tt+1;tt<ft;tt++,Z++,Dt++)Z===ft&&(Z=0),Dt===ft&&(Dt=0),j[tt]=Vt(ct[tt],ct[Z],ct[Dt]);let C=[],F,q=j.concat();for(let tt=0,ft=At;tt<ft;tt++){let Z=et[tt];F=[];for(let Dt=0,wt=Z.length,Yt=wt-1,qt=Dt+1;Dt<wt;Dt++,Yt++,qt++)Yt===wt&&(Yt=0),qt===wt&&(qt=0),F[Dt]=Vt(Z[Dt],Z[Yt],Z[qt]);C.push(F),q=q.concat(F)}let $;if(m===0)$=Vi.triangulateShape(ct,et);else{let tt=[],ft=[];for(let Z=0;Z<m;Z++){let Dt=Z/m,wt=d*Math.cos(Dt*Math.PI/2),Yt=p*Math.sin(Dt*Math.PI/2)+b;for(let qt=0,jt=ct.length;qt<jt;qt++){let it=bt(ct[qt],j[qt],Yt);k(it.x,it.y,-wt),Dt===0&&tt.push(it)}for(let qt=0,jt=At;qt<jt;qt++){let it=et[qt];F=C[qt];let ut=[];for(let L=0,Ft=it.length;L<Ft;L++){let Et=bt(it[L],F[L],Yt);k(Et.x,Et.y,-wt),Dt===0&&ut.push(Et)}Dt===0&&ft.push(ut)}}$=Vi.triangulateShape(tt,ft)}let B=$.length,T=p+b;for(let tt=0;tt<xt;tt++){let ft=u?bt(U[tt],q[tt],T):U[tt];M?(x.copy(D.normals[0]).multiplyScalar(ft.x),E.copy(D.binormals[0]).multiplyScalar(ft.y),A.copy(R[0]).add(x).add(E),k(A.x,A.y,A.z)):k(ft.x,ft.y,0)}for(let tt=1;tt<=h;tt++)for(let ft=0;ft<xt;ft++){let Z=u?bt(U[ft],q[ft],T):U[ft];M?(x.copy(D.normals[tt]).multiplyScalar(Z.x),E.copy(D.binormals[tt]).multiplyScalar(Z.y),A.copy(R[tt]).add(x).add(E),k(A.x,A.y,A.z)):k(Z.x,Z.y,f/h*tt)}for(let tt=m-1;tt>=0;tt--){let ft=tt/m,Z=d*Math.cos(ft*Math.PI/2),Dt=p*Math.sin(ft*Math.PI/2)+b;for(let wt=0,Yt=ct.length;wt<Yt;wt++){let qt=bt(ct[wt],j[wt],Dt);k(qt.x,qt.y,f+Z)}for(let wt=0,Yt=et.length;wt<Yt;wt++){let qt=et[wt];F=C[wt];for(let jt=0,it=qt.length;jt<it;jt++){let ut=bt(qt[jt],F[jt],Dt);M?k(ut.x,ut.y+R[h-1].y,R[h-1].x+Z):k(ut.x,ut.y,f+Z)}}}I(),w();function I(){let tt=s.length/3;if(u){let ft=0,Z=xt*ft;for(let Dt=0;Dt<B;Dt++){let wt=$[Dt];ht(wt[2]+Z,wt[1]+Z,wt[0]+Z)}ft=h+m*2,Z=xt*ft;for(let Dt=0;Dt<B;Dt++){let wt=$[Dt];ht(wt[0]+Z,wt[1]+Z,wt[2]+Z)}}else{for(let ft=0;ft<B;ft++){let Z=$[ft];ht(Z[2],Z[1],Z[0])}for(let ft=0;ft<B;ft++){let Z=$[ft];ht(Z[0]+xt*h,Z[1]+xt*h,Z[2]+xt*h)}}n.addGroup(tt,s.length/3-tt,0)}function w(){let tt=s.length/3,ft=0;N(ct,ft),ft+=ct.length;for(let Z=0,Dt=et.length;Z<Dt;Z++){let wt=et[Z];N(wt,ft),ft+=wt.length}n.addGroup(tt,s.length/3-tt,1)}function N(tt,ft){let Z=tt.length;for(;--Z>=0;){let Dt=Z,wt=Z-1;wt<0&&(wt=tt.length-1);for(let Yt=0,qt=h+m*2;Yt<qt;Yt++){let jt=xt*Yt,it=xt*(Yt+1),ut=ft+Dt+jt,L=ft+wt+jt,Ft=ft+wt+it,Et=ft+Dt+it;ot(ut,L,Ft,Et)}}}function k(tt,ft,Z){l.push(tt),l.push(ft),l.push(Z)}function ht(tt,ft,Z){nt(tt),nt(ft),nt(Z);let Dt=s.length/3,wt=_.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);Mt(wt[0]),Mt(wt[1]),Mt(wt[2])}function ot(tt,ft,Z,Dt){nt(tt),nt(ft),nt(Dt),nt(ft),nt(Z),nt(Dt);let wt=s.length/3,Yt=_.generateSideWallUV(n,s,wt-6,wt-3,wt-2,wt-1);Mt(Yt[0]),Mt(Yt[1]),Mt(Yt[3]),Mt(Yt[1]),Mt(Yt[2]),Mt(Yt[3])}function nt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function Mt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ya[s.type]().fromJSON(s)),new i(n,t.options)}},yp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],b=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-f),new de(u,1-p),new de(b,1-g)]:[new de(a,1-l),new de(h,1-f),new de(d,1-p),new de(m,1-g)]}};function vp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ss=class i extends go{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Eo=class i extends hn{constructor(t=[new de(0,-.5),new de(.5,0),new de(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=nn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new rt,u=new de,d=new rt,p=new rt,b=new rt,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(p)}for(let _=0;_<=e;_++){let R=n+_*h*s,M=Math.sin(R),D=Math.cos(R);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*M,f.y=t[E].y,f.z=t[E].x*D,o.push(f.x,f.y,f.z),u.x=_/e,u.y=E/(t.length-1),a.push(u.x,u.y);let x=l[3*E+0]*M,A=l[3*E+1],K=l[3*E+0]*D;c.push(x,A,K)}}for(let _=0;_<e;_++)for(let R=0;R<t.length-1;R++){let M=R+_*t.length,D=M,E=M+t.length,x=M+t.length+1,A=M+1;r.push(D,E,A),r.push(x,A,E)}this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(a,2)),this.setAttribute("normal",new He(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var En=class i extends hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let _=g*u-o;for(let R=0;R<c;R++){let M=R*f-r;p.push(M,-_,0),b.push(0,0,1),m.push(R/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let R=_+c*g,M=_+c*(g+1),D=_+1+c*(g+1),E=_+1+c*g;d.push(R,M,E),d.push(M,D,E)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ro=class i extends hn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new rt,p=new de;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let b=0;b<s;b++){let m=b*(n+1);for(let g=0;g<n;g++){let _=g+m,R=_,M=_+n+1,D=_+n+2,E=_+1;a.push(R,M,E),a.push(M,D,E)}}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Co=class i extends hn{constructor(t=new Ms([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;Vi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Vi.isClockWise(_)===!0&&(p[m]=_.reverse())}let b=Vi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=b.length;m<g;m++){let _=b[m],R=_[0]+f,M=_[1]+f,D=_[2]+f;n.push(R,M,D),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Mp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Mp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var yn=class i extends hn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new rt,u=new rt,d=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let _=[],R=g/n,M=o+R*a,D=t*Math.cos(M),E=Math.sqrt(t*t-D*D),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let K=A/e,U=s+K*r;f.x=-E*Math.cos(U),f.y=D,f.z=E*Math.sin(U),p.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(K+x,1-R),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let R=h[g][_+1],M=h[g][_],D=h[g+1][_],E=h[g+1][_+1];(g!==0||o>0)&&d.push(R,M,E),(g!==n-1||l<Math.PI)&&d.push(M,D,E)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gs=class i extends hn{constructor(t=new vo(new rt(-1,-1,0),new rt(-1,1,0),new rt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new rt,l=new rt,c=new de,h=new rt,f=[],u=[],d=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(d,2));function b(){for(let R=0;R<e;R++)m(R);m(r===!1?e:0),_(),g()}function m(R){h=t.getPointAt(R/e,h);let M=o.normals[R],D=o.binormals[R];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,A=Math.sin(x),K=-Math.cos(x);l.x=K*M.x+A*D.x,l.y=K*M.y+A*D.y,l.z=K*M.z+A*D.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let R=1;R<=e;R++)for(let M=1;M<=s;M++){let D=(s+1)*(R-1)+(M-1),E=(s+1)*R+(M-1),x=(s+1)*R+M,A=(s+1)*(R-1)+M;p.push(D,E,A),p.push(E,x,A)}}function _(){for(let R=0;R<=e;R++)for(let M=0;M<=s;M++)c.x=R/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ya[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ru(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ru(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qn(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Ru(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:on.workingColorSpace}var Af={clone:Ys,merge:Qn},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends Mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ke=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $a=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zc:r=t,a=2*e-n;break;case kc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zc:o=t,l=2*n-e;break;case kc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),b=p*p,m=b*p,g=-u*m+2*u*b-u*p,_=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*p+1,R=(-1-d)*m+(1.5+d)*b+.5*p,M=d*m-d*b;for(let D=0;D!==a;++D)r[D]=g*o[h+D]+_*o[c+D]+R*o[l+D]+M*o[f+D];return r}},ja=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},tl=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},el=class extends bs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),b=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*b+o[l+m]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let b=o[c+p],m=o[l+p],g=d*u+p*2,_=f[g],R=f[g+1],M=t*u+p*2,D=h[M],E=h[M+1],x=Ap(n,e,_,D,s);r[p]=Ef(x,b,R,E,m)}return r}};function Ef(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ap(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ef(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=wp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var gi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ta(t.settings)&&(n.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new el(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case Oc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ta(this.settings)&&(Cu(this.settings.inTangents,t),Cu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ta(this.settings)&&(Iu(this.settings.inTangents,t),Iu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ve("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ed(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let b=e[f+p];if(b!==e[u+p]||b!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Iu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Ba;var Ts=class extends gi{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=eo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="number";var sl=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Io=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends gi{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=eo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="vector";var ol=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rf=new ol,al=class{constructor(t){this.manager=t!==void 0?t:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Dr=class extends Po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fc=new qe,Pu=new rt,Lu=new rt,ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pu),Lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===vr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wa=new rt,Aa=new Yn,zi=new rt,Lo=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wa,Aa,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Aa,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wa,Aa,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Aa,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gs=new rt,Du=new de,Nu=new de,ii=class extends Lo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Nu),e.subVectors(Nu,Du)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Do=class extends Lo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xc=class extends ll{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new Xc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gr=-90,xr=1,Nr=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ii(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new ii(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new ii(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new ii(gr,xr,t,e);a.layers=this.layers,this.add(a);let l=new ii(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new ii(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cl=class extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",Ep=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",Rp="[^"+Mh.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Sh),Ip=/(WCOD+)?/.source.replace("WCOD",Rp),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),Dp=new RegExp("^"+Cp+Ip+Pp+Lp+"$"),Np=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],qc=class{constructor(t,e,n){let s=n||Tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ep,"")}static parseTrackName(t){let e=Dp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Np.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(n)||Ea.includes(e.objectIndex)||Ea.includes(s)||Ea.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tn.Composite=qc;Tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tn.prototype.GetterByBindingType=[Tn.prototype._getValue_direct,Tn.prototype._getValue_array,Tn.prototype._getValue_arrayElement,Tn.prototype._getValue_toArray];Tn.prototype.SetterByBindingTypeAndVersioning=[[Tn.prototype._setValue_direct,Tn.prototype._setValue_direct_setNeedsUpdate,Tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_array,Tn.prototype._setValue_array_setNeedsUpdate,Tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_arrayElement,Tn.prototype._setValue_arrayElement_setNeedsUpdate,Tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_fromArray,Tn.prototype._setValue_fromArray_setNeedsUpdate,Tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vx=new Float32Array(1);var Yc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function bh(i,t,e,n){let s=Up(n);switch(e){case fh:return i*t;case pl:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case Cs:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case dh:return i*t*3/s.components*s.byteLength;case Ui:return i*t*4/s.components*s.byteLength;case xl:return i*t*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ko:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case _l:case vl:return Math.max(i,8)*Math.max(t,8)/2;case Sl:case bl:case wl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case Vo:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ho:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(i){switch(i){case hi:case lh:return{byteLength:1,components:1};case Fr:case ch:case Ni:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case Di:case ul:case ai:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $f(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gp(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let b=u[d],m=u[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,b=u.length;p<b;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,um=`#define PI 3.141592653589793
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
} // validated`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dm=`#ifdef USE_ANISOTROPY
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,zm=`uniform sampler2D dfgLUT;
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
}`,km=`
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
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
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform float backgroundBlurriness;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,ug=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,yg=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,en={alphahash_fragment:Vp,alphahash_pars_fragment:Hp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:Jp,batching_pars_vertex:$p,batching_vertex:Kp,begin_vertex:Qp,beginnormal_vertex:jp,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:om,color_fragment:am,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:hm,common:um,defaultnormal_vertex:fm,displacementmap_pars_vertex:dm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:xm,colorspace_pars_fragment:_m,envmap_fragment:ym,envmap_common_pars_fragment:vm,envmap_pars_fragment:Mm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Dm,envmap_vertex:bm,fog_vertex:Tm,fog_pars_vertex:wm,fog_fragment:Am,fog_pars_fragment:Em,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Pm,lights_pars_begin:Lm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Um,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:km,lights_fragment_maps:Gm,lights_fragment_end:Vm,lightprobes_pars_fragment:Hm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:$m,map_particle_pars_fragment:Km,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:jm,morphinstance_vertex:t0,morphcolor_vertex:e0,morphnormal_vertex:n0,morphtarget_pars_vertex:i0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:o0,normal_pars_fragment:a0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:x0,project_vertex:_0,dithering_fragment:y0,dithering_pars_fragment:v0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:T0,shadowmap_vertex:w0,shadowmask_pars_fragment:A0,skinbase_vertex:E0,skinning_pars_vertex:R0,skinning_vertex:C0,skinnormal_vertex:I0,specularmap_fragment:P0,specularmap_pars_fragment:L0,tonemapping_fragment:D0,tonemapping_pars_fragment:N0,transmission_fragment:U0,transmission_pars_fragment:F0,uv_pars_fragment:O0,uv_pars_vertex:B0,uv_vertex:z0,worldpos_vertex:k0,background_vert:G0,background_frag:V0,backgroundCube_vert:H0,backgroundCube_frag:W0,cube_vert:X0,cube_frag:q0,depth_vert:Y0,depth_frag:Z0,distance_vert:J0,distance_frag:$0,equirect_vert:K0,equirect_frag:Q0,linedashed_vert:j0,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:og,meshnormal_vert:ag,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:fg,meshtoon_vert:dg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:xg,shadow_frag:_g,sprite_vert:yg,sprite_frag:vg},Yo=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Hs});r.uniforms.tEquirect.value=e;let o=new Ue(s,r),a=e.minFilter;return e.minFilter===Xs&&(e.minFilter=si),new Nr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new Ue(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hs||t.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tc(i,t,e){return new Yo(i,{minFilter:Xs,generateMipmaps:t,type:Ni,colorSpace:no,depthBuffer:e})}function Br(i,t,e){return new Mi({name:i,uniforms:t,vertexShader:en.cube_vert,fragmentShader:e,side:Sn,blending:Hs,depthTest:!1,depthWrite:!1})}function Cf(i){return Br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function If(i){return Br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mg=256,Pf=256,Sg=512,Ah=class{constructor(t){this._cubeMapGenerator=new jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Jl(6/r),16),Mg),a=Math.min(2*o,Pf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=tc(o,!1,!1),n.texture.minFilter=si);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=bg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hs||t.mapping===Rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jl(s),Pf),Sg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function bg(){return Br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ji={basic:{uniforms:Qn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:en.meshbasic_vert,fragmentShader:en.meshbasic_frag},lambert:{uniforms:Qn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:en.meshlambert_vert,fragmentShader:en.meshlambert_frag},phong:{uniforms:Qn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:en.meshphong_vert,fragmentShader:en.meshphong_frag},standard:{uniforms:Qn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag},toon:{uniforms:Qn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ze(0)}}]),vertexShader:en.meshtoon_vert,fragmentShader:en.meshtoon_frag},matcap:{uniforms:Qn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:en.meshmatcap_vert,fragmentShader:en.meshmatcap_frag},points:{uniforms:Qn([Ae.points,Ae.fog]),vertexShader:en.points_vert,fragmentShader:en.points_frag},dashed:{uniforms:Qn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:en.linedashed_vert,fragmentShader:en.linedashed_frag},depth:{uniforms:Qn([Ae.common,Ae.displacementmap]),vertexShader:en.depth_vert,fragmentShader:en.depth_frag},normal:{uniforms:Qn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:en.meshnormal_vert,fragmentShader:en.meshnormal_frag},sprite:{uniforms:Qn([Ae.sprite,Ae.fog]),vertexShader:en.sprite_vert,fragmentShader:en.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:en.background_vert,fragmentShader:en.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:en.backgroundCube_vert,fragmentShader:en.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:en.cube_vert,fragmentShader:en.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:en.equirect_vert,fragmentShader:en.equirect_frag},distance:{uniforms:Qn([Ae.common,Ae.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:en.distance_vert,fragmentShader:en.distance_frag},shadow:{uniforms:Qn([Ae.lights,Ae.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:en.shadow_vert,fragmentShader:en.shadow_frag}};Ji.physical={uniforms:Qn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag};var Kl={r:0,b:0,g:0},Tg=new qe,Kf=new Je;Kf.set(-1,0,0,0,1,0,0,0,1);function wg(i,t,e,n,s,r){let o=new ze(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function b(D){let E=D.isScene===!0?D.background:null;if(E&&E.isTexture){let x=E.mapping;(x===hs||x===Rs||x===Fo||x===Oo)&&D.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(D):E=t.get(E)}return E}function m(D){let E=D.background,x=d.get(D);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(D,x));let A=D.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==A){let K=E.image;if(!(K&&(E.isCubeTexture===!0?K.length===6&&K.includes(void 0)===!1:K.height>0)))return null;p===null&&(p=new Ah(i)),x.renderTarget=p.fromTexture(E,A,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function g(D){let E=!1,x=b(D);x===null?R(o,a):x&&x.isColor&&(R(x,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(D,E){let x=b(E);x&&x.isCubeTexture?(c===void 0&&(c=new Ue(new ln(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Ys(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,K,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kf),c.material.toneMapped=on.getTransfer(x.colorSpace)!==pn,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ue(new En(2,2),new Mi({name:"BackgroundMaterial",uniforms:Ys(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=on.getTransfer(x.colorSpace)!==pn,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function R(D,E){D.getRGB(Kl,vh(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(D,E=1){o.set(D),a=E,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,R(o,a)},render:g,addToRenderList:_,dispose:M}}function Ag(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(et,dt,lt,At,ct){let bt=!1,xt=f(et,At,lt,dt);r!==xt&&(r=xt,c(r.object)),bt=d(et,At,lt,ct),bt&&p(et,At,lt,ct),ct!==null&&t.update(ct,i.ELEMENT_ARRAY_BUFFER),(bt||o)&&(o=!1,M(et,dt,lt,At),ct!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ct).buffer))}function l(){return i.createVertexArray()}function c(et){return i.bindVertexArray(et)}function h(et){return i.deleteVertexArray(et)}function f(et,dt,lt,At){let ct=At.wireframe===!0,bt=n[dt.id];bt===void 0&&(bt={},n[dt.id]=bt);let xt=et.isInstancedMesh===!0?et.id:0,Vt=bt[xt];Vt===void 0&&(Vt={},bt[xt]=Vt);let j=Vt[lt.id];j===void 0&&(j={},Vt[lt.id]=j);let C=j[ct];return C===void 0&&(C=u(l()),j[ct]=C),C}function u(et){let dt=[],lt=[],At=[];for(let ct=0;ct<e;ct++)dt[ct]=0,lt[ct]=0,At[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:dt,enabledAttributes:lt,attributeDivisors:At,object:et,attributes:{},index:null}}function d(et,dt,lt,At){let ct=r.attributes,bt=dt.attributes,xt=0,Vt=lt.getAttributes();for(let j in Vt)if(Vt[j].location>=0){let F=ct[j],q=bt[j];if(q===void 0&&(j==="instanceMatrix"&&et.instanceMatrix&&(q=et.instanceMatrix),j==="instanceColor"&&et.instanceColor&&(q=et.instanceColor)),F===void 0||F.attribute!==q||q&&F.data!==q.data)return!0;xt++}return r.attributesNum!==xt||r.index!==At}function p(et,dt,lt,At){let ct={},bt=dt.attributes,xt=0,Vt=lt.getAttributes();for(let j in Vt)if(Vt[j].location>=0){let F=bt[j];F===void 0&&(j==="instanceMatrix"&&et.instanceMatrix&&(F=et.instanceMatrix),j==="instanceColor"&&et.instanceColor&&(F=et.instanceColor));let q={};q.attribute=F,F&&F.data&&(q.data=F.data),ct[j]=q,xt++}r.attributes=ct,r.attributesNum=xt,r.index=At}function b(){let et=r.newAttributes;for(let dt=0,lt=et.length;dt<lt;dt++)et[dt]=0}function m(et){g(et,0)}function g(et,dt){let lt=r.newAttributes,At=r.enabledAttributes,ct=r.attributeDivisors;lt[et]=1,At[et]===0&&(i.enableVertexAttribArray(et),At[et]=1),ct[et]!==dt&&(i.vertexAttribDivisor(et,dt),ct[et]=dt)}function _(){let et=r.newAttributes,dt=r.enabledAttributes;for(let lt=0,At=dt.length;lt<At;lt++)dt[lt]!==et[lt]&&(i.disableVertexAttribArray(lt),dt[lt]=0)}function R(et,dt,lt,At,ct,bt,xt){xt===!0?i.vertexAttribIPointer(et,dt,lt,ct,bt):i.vertexAttribPointer(et,dt,lt,At,ct,bt)}function M(et,dt,lt,At){b();let ct=At.attributes,bt=lt.getAttributes(),xt=dt.defaultAttributeValues;for(let Vt in bt){let j=bt[Vt];if(j.location>=0){let C=ct[Vt];if(C===void 0&&(Vt==="instanceMatrix"&&et.instanceMatrix&&(C=et.instanceMatrix),Vt==="instanceColor"&&et.instanceColor&&(C=et.instanceColor)),C!==void 0){let F=C.normalized,q=C.itemSize,$=t.get(C);if($===void 0)continue;let B=$.buffer,T=$.type,I=$.bytesPerElement,w=T===i.INT||T===i.UNSIGNED_INT||C.gpuType===ul;if(C.isInterleavedBufferAttribute){let N=C.data,k=N.isInterleavedBuffer===!0?N.stride:N.itemSize,ht=C.offset;if(N.isInstancedInterleavedBuffer||N.isInstancedBufferAttribute){for(let ot=0;ot<j.locationSize;ot++)g(j.location+ot,N.meshPerAttribute);et.isInstancedMesh!==!0&&At._maxInstanceCount===void 0&&(At._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ot=0;ot<j.locationSize;ot++)m(j.location+ot);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ot=0;ot<j.locationSize;ot++)R(j.location+ot,q/j.locationSize,T,F,k*I,(ht+q/j.locationSize*ot)*I,w)}else{if(C.isInstancedBufferAttribute){for(let N=0;N<j.locationSize;N++)g(j.location+N,C.meshPerAttribute);et.isInstancedMesh!==!0&&At._maxInstanceCount===void 0&&(At._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let N=0;N<j.locationSize;N++)m(j.location+N);i.bindBuffer(i.ARRAY_BUFFER,B);for(let N=0;N<j.locationSize;N++)R(j.location+N,q/j.locationSize,T,F,q*I,q/j.locationSize*N*I,w)}}else if(xt!==void 0){let F=xt[Vt];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(j.location,F);break;case 3:i.vertexAttrib3fv(j.location,F);break;case 4:i.vertexAttrib4fv(j.location,F);break;default:i.vertexAttrib1fv(j.location,F)}}}}_()}function D(){K();for(let et in n){let dt=n[et];for(let lt in dt){let At=dt[lt];for(let ct in At){let bt=At[ct];for(let xt in bt)h(bt[xt].object),delete bt[xt];delete At[ct]}}delete n[et]}}function E(et){if(n[et.id]===void 0)return;let dt=n[et.id];for(let lt in dt){let At=dt[lt];for(let ct in At){let bt=At[ct];for(let xt in bt)h(bt[xt].object),delete bt[xt];delete At[ct]}}delete n[et.id]}function x(et){for(let dt in n){let lt=n[dt];for(let At in lt){let ct=lt[At];if(ct[et.id]===void 0)continue;let bt=ct[et.id];for(let xt in bt)h(bt[xt].object),delete bt[xt];delete ct[et.id]}}}function A(et){for(let dt in n){let lt=n[dt],At=et.isInstancedMesh===!0?et.id:0,ct=lt[At];if(ct!==void 0){for(let bt in ct){let xt=ct[bt];for(let Vt in xt)h(xt[Vt].object),delete xt[Vt];delete ct[bt]}delete lt[At],Object.keys(lt).length===0&&delete n[dt]}}}function K(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:K,resetDefaultState:U,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function Eg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Rg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Ui&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==hi&&x!==ai&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:M,maxSamples:D,samples:E}}function Cg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new di,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,R=_*4,M=g.clippingState||null;l.value=M,M=h(p,u,R,d);for(let D=0;D!==R;++D)M[D]=e[D];g.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,p!==!0||m===null){let g=d+b*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let R=0,M=d;R!==b;++R,M+=4)o.copy(f[R]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var Lf=256,Ig=3,Pg=20,Qf=256,jf=16,Lg=3,Dg=new rt,Ng=new ze,ec=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Dg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(Ng));let m=new Nr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lf,Jl(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Rs?this._setSize(t.image.length===0?Lf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tc(t,!1,!1),n=Math.log2(t)-Ig;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ug(),this._integrationMaterial=Fg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Lg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Qf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Og());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ug(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qf}u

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
	`)}function Fg(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function Og(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pg}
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
	`)}function Bg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Fo||d===Oo)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let b=new Yo(p.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Fo||d===Oo,b=d===hs||d===Rs;if(p||b){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ec(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||b&&_&&l(_)?(n===null&&(n=new ec(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===Fo?u.mapping=hs:d===Oo&&(u.mapping=Rs),u}function l(u){let d=0,p=6;for(let b=0;b<p;b++)u[b]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function zg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gi("WebGLRenderer: "+n+" extension not supported."),s}}}function kg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let b=r.get(p);b&&(t.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)t.update(b[m],i.ARRAY_BUFFER)}function f(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=b!==null?b.count:m.count-1,R=m.count>=65535?Er:Ar,M=new R(Math.ceil(_/3)*6,1),D=M.array;if(b!==null){let x=b.array;g=b.version;for(let A=0,K=0;A<_;A+=3){let U=x[A+0],et=x[A+1],dt=x[A+2];D[K++]=U,D[K++]=et,D[K++]=et,D[K++]=dt,D[K++]=dt,D[K++]=U}}else{g=m.version;for(let x=0,A=0;x<_;x+=3){let K=x+0,U=x+1,et=x+2;D[A++]=K,D[A++]=U,D[A++]=U,D[A++]=et,D[A++]=et,D[A++]=K}}M.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,M)}function u(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Gg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let b=0;for(let m=0;m<d;m++)b+=u[m];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Vg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hg(i,t,e){let n=new WeakMap,s=new Mn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let K=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",K)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],R=0;d===!0&&(R=1),p===!0&&(R=2),b===!0&&(R=3);let M=a.attributes.position.count*R,D=1;M>t.maxTextureSize&&(D=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*D*4*f),x=new oo(E,M,D,f);x.type=ai,x.needsUpdate=!0;let A=R*4;for(let U=0;U<f;U++){let et=m[U],dt=g[U],lt=_[U],At=M*D*4*U;for(let ct=0;ct<et.count;ct++){let bt=ct*A;d===!0&&(s.fromBufferAttribute(et,ct),E[At+bt+0]=s.x,E[At+bt+1]=s.y,E[At+bt+2]=s.z,E[At+bt+3]=0),p===!0&&(s.fromBufferAttribute(dt,ct),E[At+bt+4]=s.x,E[At+bt+5]=s.y,E[At+bt+6]=s.z,E[At+bt+7]=0),b===!0&&(s.fromBufferAttribute(lt,ct),E[At+bt+8]=s.x,E[At+bt+9]=s.y,E[At+bt+10]=s.z,E[At+bt+11]=lt.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new de(M,D)},n.set(a,u),a.addEventListener("dispose",K)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Wg(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Xg={[th]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[Uo]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[ih]:"CUSTOM_TONE_MAPPING"};function qg(i,t,e,n,s,r){let o=new pi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new hn;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let f=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ue(h,f),d=new Do(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,_=null,R=[],M=!1,D=performance.now();this.setSize=function(E,x){o.setSize(E,x),a!==null&&a.setSize(E,x),l!==null&&l.setSize(E,x);for(let A=0;A<R.length;A++){let K=R[A];K.setSize&&K.setSize(E,x)}},this.setEffects=function(E){R=E,M=R.length>0&&R[0].isRenderPass===!0;let x=o.width,A=o.height;R.length>0&&a===null&&(a=new pi(x,A,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new pi(x,A,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let K=s===!0&&R.some(U=>U.needsDepthTexture===!0);K!==(o.depthTexture!==null)&&(K===!0&&c===null&&(c=new as(x,A),r===!0&&(c.format=Yi,c.type=qs)),o.dispose(),o.depthTexture=K?c:null,o.resolveDepthBuffer=K,o.storeMultisampledDepthBuffer=K);for(let U=0;U<R.length;U++){let et=R[U];et.setSize&&et.setSize(x,A),K&&et.needsDepthTexture===!0&&et.setDepthTexture&&et.setDepthTexture(c)}},this.begin=function(E,x){if(m||E.toneMapping===qi&&R.length===0)return!1;if(_=x,x!==null){let A=x.width,K=x.height;(o.width!==A||o.height!==K)&&this.setSize(A,K)}return M===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=qi,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=g,m=!0;let x=performance.now(),A=(x-D)/1e3;D=x;let K=o,U=a;for(let et=0;et<R.length;et++){let dt=R[et];dt.enabled!==!1&&(dt.render(E,U,K,A),dt.needsSwap!==!1&&(K=U,U=U===a?l:a))}if(p!==E.outputColorSpace||b!==E.toneMapping){p=E.outputColorSpace,b=E.toneMapping,f.defines={},on.getTransfer(p)===pn&&(f.defines.SRGB_TRANSFER="");let et=Xg[b];et&&(f.defines[et]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=K.texture,E.setRenderTarget(_),E.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var td=new ri,ed=new as(1,1),nd=new po(1),id=new oo,sd=new Va,rd=new fo,Df=[],Nf=[],Uf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function kn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ic(i,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2fv(this.addr,t),Gn(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;i.uniform3fv(this.addr,t),Gn(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4fv(this.addr,t),Gn(e,t)}}function Kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),Gn(e,n)}}function Qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;Ff.set(n),i.uniformMatrix3fv(this.addr,!1,Ff),Gn(e,n)}}function jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;Uf.set(n),i.uniformMatrix4fv(this.addr,!1,Uf),Gn(e,n)}}function t1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2iv(this.addr,t),Gn(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3iv(this.addr,t),Gn(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4iv(this.addr,t),Gn(e,t)}}function s1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2uiv(this.addr,t),Gn(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3uiv(this.addr,t),Gn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4uiv(this.addr,t),Gn(e,t)}}function sc(i){return i.version===0&&(i.compareFunction=gh,i.needsUpdate=!0),i}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sc(ed):r=td,e.setTexture2D(t||r,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sd,s)}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sc(nd):r=rd,e.setTextureCube(t||r,s)}function u1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||id,s)}function f1(i){switch(i){case 5126:return Yg;case 35664:return Zg;case 35665:return Jg;case 35666:return $g;case 35674:return Kg;case 35675:return Qg;case 35676:return jg;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return o1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}function d1(i,t){i.uniform1fv(this.addr,t)}function p1(i,t){let e=zr(t,this.size,2);i.uniform2fv(this.addr,e)}function m1(i,t){let e=zr(t,this.size,3);i.uniform3fv(this.addr,e)}function g1(i,t){let e=zr(t,this.size,4);i.uniform4fv(this.addr,e)}function x1(i,t){let e=zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _1(i,t){let e=zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function y1(i,t){let e=zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function v1(i,t){i.uniform1iv(this.addr,t)}function M1(i,t){i.uniform2iv(this.addr,t)}function S1(i,t){i.uniform3iv(this.addr,t)}function b1(i,t){i.uniform4iv(this.addr,t)}function T1(i,t){i.uniform1uiv(this.addr,t)}function w1(i,t){i.uniform2uiv(this.addr,t)}function A1(i,t){i.uniform3uiv(this.addr,t)}function E1(i,t){i.uniform4uiv(this.addr,t)}function R1(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sc(ed):o=td;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function C1(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sd,r[o])}function I1(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sc(nd):o=rd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function P1(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||id,r[o])}function L1(i){switch(i){case 5126:return d1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return _1;case 35676:return y1;case 5124:case 35670:return v1;case 35667:case 35671:return M1;case 35668:case 35672:return S1;case 35669:case 35673:return b1;case 5125:return T1;case 36294:return w1;case 36295:return A1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return P1}}var Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=f1(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L1(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Bf(i,t){i.seq.push(t),i.map[t.id]=t}function D1(i,t,e){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bf(e,c===void 0?new Eh(a,i,t):new Rh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ch(a),Bf(e,f)),e=f}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);D1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var N1=37297,U1=0;function F1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kf=new Je;function O1(i){on._getMatrix(kf,on.workingColorSpace,i);let t=`mat3( ${kf.elements.map(e=>e.toFixed(4))} )`;switch(on.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case pn:return[t,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+F1(i.getShaderSource(t),a)}else return r}function B1(i,t){let e=O1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z1={[th]:"Linear",[eh]:"Reinhard",[nh]:"Cineon",[Uo]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[ih]:"Custom"};function k1(i,t){let e=z1[t];return e===void 0?(We("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new rt;function G1(){on.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function H1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qo(i){return i!==""}function Vf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(X1,q1)}function q1(i,t){let e=en[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ih(e)}var Y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace(Y1,Z1)}function Z1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var J1={[No]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function $1(i){return J1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K1={[Rs]:"ENVMAP_MODE_REFRACTION"};function Q1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":K1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j1={[jc]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function tx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":j1[i.combine]||"ENVMAP_BLENDING_NONE"}function ex(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q1(e),f=tx(e),u=V1(e),d=H1(r),p=s.createProgram(),b,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qo).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qo).join(`
`),m.length>0&&(m+=`
`)):(b=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),m=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?en.tonemapping_pars_fragment:"",e.toneMapping!==qi?k1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",en.colorspace_pars_fragment,B1("linearToOutputTexel",e.outputColorSpace),G1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),o=Ih(o),o=Vf(o,e),o=Hf(o,e),a=Ih(a),a=Vf(a,e),a=Hf(a,e),o=Wf(o),a=Wf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+b+o,R=g+m+a,M=zf(s,s.VERTEX_SHADER,_),D=zf(s,s.FRAGMENT_SHADER,R);s.attachShader(p,M),s.attachShader(p,D),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(U){if(i.debug.checkShaderErrors){let et=s.getProgramInfoLog(p)||"",dt=s.getShaderInfoLog(M)||"",lt=s.getShaderInfoLog(D)||"",At=et.trim(),ct=dt.trim(),bt=lt.trim(),xt=!0,Vt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(xt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,D);else{let j=Gf(s,M,"vertex"),C=Gf(s,D,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+At+`
`+j+`
`+C)}else At!==""?We("WebGLProgram: Program Info Log:",At):(ct===""||bt==="")&&(Vt=!1);Vt&&(U.diagnostics={runnable:xt,programLog:At,vertexShader:{log:ct,prefix:b},fragmentShader:{log:bt,prefix:m}})}s.deleteShader(M),s.deleteShader(D),x=new Or(s,p),A=W1(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let K=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=s.getProgramParameter(p,N1)),K},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=D,this}var nx=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lh(t),e.set(t,n)),n}},Lh=class{constructor(t){this.id=nx++,this.code=t,this.usedTimes=0}};function ix(i){return i===Cs||i===Vo||i===Ho}function sx(i,t,e,n,s,r){let o=new ao,a=new Ph,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,A,K,U,et,dt){let lt=U.fog,At=et.geometry,ct=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,bt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,xt=t.get(x.envMap||ct,bt),Vt=u[x.type],j=n.precision;x.precision!==null&&(j=n.getMaxPrecision(x.precision),j!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let C=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,F=C!==void 0?C.length:0,q=0;At.morphAttributes.position!==void 0&&(q=1),At.morphAttributes.normal!==void 0&&(q=2),At.morphAttributes.color!==void 0&&(q=3);let $,B,T,I;if(Vt){let be=Ji[Vt];$=be.vertexShader,B=be.fragmentShader}else{$=x.vertexShader,B=x.fragmentShader;let be=a.getVertexShaderStage(x),Xe=a.getFragmentShaderStage(x);a.update(x,be,Xe),T=be.id,I=Xe.id}let w=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),k=et.isInstancedMesh===!0,ht=et.isBatchedMesh===!0,ot=!!x.map,nt=!!x.matcap,Mt=!!xt,tt=Mt&&xt.isPMREMTexture===!0,ft=!!x.aoMap,Z=!!x.lightMap,Dt=!!x.bumpMap&&x.wireframe===!1,wt=!!x.normalMap,Yt=!!x.displacementMap,qt=!!x.emissiveMap,jt=!!x.metalnessMap,it=!!x.roughnessMap,ut=x.anisotropy>0,L=x.clearcoat>0,Ft=x.diffuseRoughness>0,Et=x.dispersion>0,Bt=x.retroreflectivity>0,pt=x.iridescence>0,_t=x.sheen>0,kt=x.transmission>0,Jt=ut&&!!x.anisotropyMap,P=L&&!!x.clearcoatMap,S=L&&!!x.clearcoatNormalMap,W=L&&!!x.clearcoatRoughnessMap,Tt=Ft&&!!x.diffuseRoughnessMap,Nt=pt&&!!x.iridescenceMap,re=pt&&!!x.iridescenceThicknessMap,ie=_t&&!!x.sheenColorMap,gt=_t&&!!x.sheenRoughnessMap,Ct=!!x.specularMap,te=!!x.specularColorMap,oe=!!x.specularIntensityMap,V=kt&&!!x.transmissionMap,Ut=kt&&!!x.thicknessMap,yt=!!x.gradientMap,Gt=!!x.alphaMap,Ht=x.alphaTest>0,Kt=!!x.alphaHash,ve=!!x.extensions,ne=qi;x.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Fe=tt?xt.isCompressedCubeTexture?xt.image[0].mipmaps:xt.mipmaps:null,Ee={shaderID:Vt,shaderType:x.type,shaderName:x.name,vertexShader:$,fragmentShader:B,defines:x.defines,customVertexShaderID:T,customFragmentShaderID:I,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:ht,batchingColor:ht&&et._colorsTexture!==null,instancing:k,instancingColor:k&&et.instanceColor!==null,instancingMorph:k&&et.morphTexture!==null,outputColorSpace:w===null?i.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:on.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ot,matcap:nt,envMap:Mt,envMapMode:Mt&&xt.mapping,envMapPMREM:tt,envMapMaxLod:tt?Fe.length-1:null,envMapSize:tt?Fe[0].width:null,aoMap:ft,lightMap:Z,bumpMap:Dt,normalMap:wt,displacementMap:Yt,emissiveMap:qt,normalMapObjectSpace:wt&&x.normalMapType===af,normalMapTangentSpace:wt&&x.normalMapType===Zl,packedNormalMap:wt&&x.normalMapType===Zl&&ix(x.normalMap.format),metalnessMap:jt,roughnessMap:it,anisotropy:ut,anisotropyMap:Jt,clearcoat:L,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Ft,diffuseRoughnessMap:Tt,dispersion:Et,retroreflection:Bt,iridescence:pt,iridescenceMap:Nt,iridescenceThicknessMap:re,sheen:_t,sheenColorMap:ie,sheenRoughnessMap:gt,specularMap:Ct,specularColorMap:te,specularIntensityMap:oe,transmission:kt,transmissionMap:V,thicknessMap:Ut,gradientMap:yt,opaque:x.transparent===!1&&x.blending===Es&&x.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Ht,alphaHash:Kt,combine:x.combine,mapUv:ot&&d(x.map.channel),aoMapUv:ft&&d(x.aoMap.channel),lightMapUv:Z&&d(x.lightMap.channel),bumpMapUv:Dt&&d(x.bumpMap.channel),normalMapUv:wt&&d(x.normalMap.channel),displacementMapUv:Yt&&d(x.displacementMap.channel),emissiveMapUv:qt&&d(x.emissiveMap.channel),metalnessMapUv:jt&&d(x.metalnessMap.channel),roughnessMapUv:it&&d(x.roughnessMap.channel),anisotropyMapUv:Jt&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Nt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:gt&&d(x.sheenRoughnessMap.channel),specularMapUv:Ct&&d(x.specularMap.channel),specularColorMapUv:te&&d(x.specularColorMap.channel),specularIntensityMapUv:oe&&d(x.specularIntensityMap.channel),transmissionMapUv:V&&d(x.transmissionMap.channel),thicknessMapUv:Ut&&d(x.thicknessMap.channel),alphaMapUv:Gt&&d(x.alphaMap.channel),vertexTangents:!!At.attributes.tangent&&(wt||ut),vertexNormals:!!At.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!At.attributes.uv&&(ot||Gt),fog:!!lt,useFog:x.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||At.attributes.normal===void 0&&wt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:N,skinning:et.isSkinnedMesh===!0,hasPositionAttribute:At.attributes.position!==void 0,morphTargets:At.morphAttributes.position!==void 0,morphNormals:At.morphAttributes.normal!==void 0,morphColors:At.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:q,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:dt.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:ot&&x.map.isVideoTexture===!0&&on.getTransfer(x.map.colorSpace)===pn,decodeVideoTextureEmissive:qt&&x.emissiveMap.isVideoTexture===!0&&on.getTransfer(x.emissiveMap.colorSpace)===pn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pe,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ve&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&x.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function b(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let K in x.defines)A.push(K),A.push(x.defines[K]);return x.isRawShaderMaterial===!1&&(m(A,x),g(A,x)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function g(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let A=u[x.type],K;if(A){let U=Ji[A];K=Af.clone(U.uniforms)}else K=x.uniforms;return K}function R(x,A){let K=h.get(A);return K!==void 0?++K.usedTimes:(K=new ex(i,A,x,s),c.push(K),h.set(A,K)),K}function M(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function D(x){a.remove(x)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:_,acquireProgram:R,releaseProgram:M,releaseShaderCache:D,programs:c,dispose:E}}function rx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ox(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,b,m,g){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:g},i[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=o(u),_.groupOrder=b,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function l(u,d,p,b,m,g,_){_.reversedDepth===!0&&(m=-m);let R=a(u,d,p,b,m,g);p.transmission>0?n.push(R):p.transparent===!0?s.push(R):e.push(R)}function c(u,d,p,b,m,g){let _=a(u,d,p,b,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||ox),n.length>1&&n.sort(d||qf),s.length>1&&s.sort(d||qf)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function ax(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Yf,i.set(n,[o])):s>=r.length?(o=new Yf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new ze};break;case"SpotLight":e={position:new rt,direction:new rt,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new ze,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":e={color:new ze,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hx=0;function ux(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fx(i){let t=new lx,e=cx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new rt,r=new qe,o=new qe;function a(c){let h=0,f=0,u=0,d=0,p=0,b=0,m=0,g=0,_=0,R=0,M=0,D=0,E=0,x=0,A=0,K=0;c.sort(ux);for(let et=0,dt=c.length;et<dt;et++){let lt=c[et],At=lt.color,ct=lt.intensity,bt=lt.distance,xt=null;if(lt.shadow&&lt.shadow.map&&(lt.shadow.map.texture.format===Cs?xt=lt.shadow.map.texture:xt=lt.shadow.map.depthTexture||lt.shadow.map.texture),lt.isAmbientLight)h+=At.r*ct,f+=At.g*ct,u+=At.b*ct;else if(lt.isSunLight){let Vt=t.get(lt);if(Vt.color.copy(lt.color).multiplyScalar(lt.intensity),lt.castShadow){let j=lt.shadow,C=e.get(lt);C.shadowIntensity=j.intensity,C.shadowBias=j.bias,C.shadowNormalBias=j.normalBias,C.shadowRadius=j.radius,C.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=C,n.sunShadowMap[p]=xt;let F=j.getViewportCount();for(let q=0;q<F;q++)n.sunShadowMatrix[b+q]=j.getMatrix(q),n.sunShadowCascade[b+q]=j._cascadeData[q];b+=F,p++}n.sun[d]=Vt,d++}else if(lt.isDirectionalLight){let Vt=t.get(lt);if(Vt.color.copy(lt.color).multiplyScalar(lt.intensity),lt.castShadow){let j=lt.shadow,C=e.get(lt);C.shadowIntensity=j.intensity,C.shadowBias=j.bias,C.shadowNormalBias=j.normalBias,C.shadowRadius=j.radius,C.shadowMapSize=j.mapSize,n.directionalShadow[m]=C,n.directionalShadowMap[m]=xt,n.directionalShadowMatrix[m]=lt.shadow.matrix,D++}n.directional[m]=Vt,m++}else if(lt.isSpotLight){let Vt=t.get(lt);Vt.position.setFromMatrixPosition(lt.matrixWorld),Vt.color.copy(At).multiplyScalar(ct),Vt.distance=bt,Vt.coneCos=Math.cos(lt.angle),Vt.penumbraCos=Math.cos(lt.angle*(1-lt.penumbra)),Vt.decay=lt.decay,n.spot[_]=Vt;let j=lt.shadow;if(lt.map&&(n.spotLightMap[A]=lt.map,A++,j.updateMatrices(lt),lt.castShadow&&K++),n.spotLightMatrix[_]=j.matrix,lt.castShadow){let C=e.get(lt);C.shadowIntensity=j.intensity,C.shadowBias=j.bias,C.shadowNormalBias=j.normalBias,C.shadowRadius=j.radius,C.shadowMapSize=j.mapSize,n.spotShadow[_]=C,n.spotShadowMap[_]=xt,x++}_++}else if(lt.isRectAreaLight){let Vt=t.get(lt);Vt.color.copy(At).multiplyScalar(ct),Vt.halfWidth.set(lt.width*.5,0,0),Vt.halfHeight.set(0,lt.height*.5,0),n.rectArea[R]=Vt,R++}else if(lt.isPointLight){let Vt=t.get(lt);if(Vt.color.copy(lt.color).multiplyScalar(lt.intensity),Vt.distance=lt.distance,Vt.decay=lt.decay,lt.castShadow){let j=lt.shadow,C=e.get(lt);C.shadowIntensity=j.intensity,C.shadowBias=j.bias,C.shadowNormalBias=j.normalBias,C.shadowRadius=j.radius,C.shadowMapSize=j.mapSize,C.shadowCameraNear=j.camera.near,C.shadowCameraFar=j.camera.far,n.pointShadow[g]=C,n.pointShadowMap[g]=xt,n.pointShadowMatrix[g]=lt.shadow.matrix,E++}n.point[g]=Vt,g++}else if(lt.isHemisphereLight){let Vt=t.get(lt);Vt.skyColor.copy(lt.color).multiplyScalar(ct),Vt.groundColor.copy(lt.groundColor).multiplyScalar(ct),n.hemi[M]=Vt,M++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.sunLength!==d||U.directionalLength!==m||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==R||U.hemiLength!==M||U.numSunShadows!==p||U.numDirectionalShadows!==D||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=R,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-K,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=K,U.sunLength=d,U.directionalLength=m,U.pointLength=g,U.spotLength=_,U.rectAreaLength=R,U.hemiLength=M,U.numSunShadows=p,U.numDirectionalShadows=D,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=A,n.version=hx++)}function l(c,h){let f=0,u=0,d=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let _=0,R=c.length;_<R;_++){let M=c[_];if(M.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(M.matrixWorld),D.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let D=n.directional[u];D.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),u++}else if(M.isSpotLight){let D=n.spot[p];D.position.setFromMatrixPosition(M.matrixWorld),D.position.applyMatrix4(g),D.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let D=n.rectArea[b];D.position.setFromMatrixPosition(M.matrixWorld),D.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),D.halfWidth.set(M.width*.5,0,0),D.halfHeight.set(0,M.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),b++}else if(M.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(M.matrixWorld),D.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(M.matrixWorld),D.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Zf(i){let t=new fx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function dx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zf(i),t.set(s,[a])):r>=o.length?(a=new Zf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`,gx=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],xx=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],Jf=new qe,Xo=new rt,wh=new rt;function _x(i,t,e){let n=new _s,s=new de,r=new de,o=new Mn,a=new $a,l=new Ka,c={},h=e.maxTextureSize,f={[As]:Sn,[Sn]:As,[Pe]:Pe},u=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:px,fragmentShader:mx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new hn;p.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ue(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let g=this.type;this.render=function(E,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Ou&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=No);let K=i.getRenderTarget(),U=i.getActiveCubeFace(),et=i.getActiveMipmapLevel(),dt=i.state;dt.setBlending(Hs),dt.buffers.depth.getReversed()===!0?dt.buffers.color.setClear(0,0,0,0):dt.buffers.color.setClear(1,1,1,1),dt.buffers.depth.setTest(!0),dt.setScissorTest(!1);let lt=g!==this.type;lt&&x.traverse(function(At){At.material&&(Array.isArray(At.material)?At.material.forEach(ct=>ct.needsUpdate=!0):At.material.needsUpdate=!0)});for(let At=0,ct=E.length;At<ct;At++){let bt=E[At],xt=bt.shadow;if(xt===void 0){We("WebGLShadowMap:",bt,"has no shadow.");continue}if(xt.autoUpdate===!1&&xt.needsUpdate===!1)continue;s.copy(xt.mapSize);let Vt=xt.getFrameExtents();s.multiply(Vt),r.copy(xt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Vt.x),s.x=r.x*Vt.x,xt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Vt.y),s.y=r.y*Vt.y,xt.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(xt.camera._reversedDepth=j,xt.map===null||lt===!0){if(xt.map!==null&&(xt.map.depthTexture!==null&&(xt.map.depthTexture.dispose(),xt.map.depthTexture=null),xt.map.dispose()),this.type===Ur){if(bt.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}xt.map=new pi(s.x,s.y,{format:Cs,type:Ni,minFilter:si,magFilter:si,generateMipmaps:!1}),xt.map.texture.name=bt.name+".shadowMap",xt.map.depthTexture=new as(s.x,s.y,ai),xt.map.depthTexture.name=bt.name+".shadowMapDepth",xt.map.depthTexture.format=Hi,xt.map.depthTexture.compareFunction=null,xt.map.depthTexture.minFilter=Nn,xt.map.depthTexture.magFilter=Nn}else bt.isPointLight?(xt.map=new Yo(s.x),xt.map.depthTexture=new po(s.x,Di)):(xt.map=new pi(s.x,s.y),xt.map.depthTexture=new as(s.x,s.y,Di)),xt.map.depthTexture.name=bt.name+".shadowMap",xt.map.depthTexture.format=Hi,this.type===No?(xt.map.depthTexture.compareFunction=j?mh:ph,xt.map.depthTexture.minFilter=si,xt.map.depthTexture.magFilter=si):(xt.map.depthTexture.compareFunction=null,xt.map.depthTexture.minFilter=Nn,xt.map.depthTexture.magFilter=Nn);xt.camera.updateProjectionMatrix()}xt.map.isWebGLCubeRenderTarget!==!0&&(xt.map.width!==s.x||xt.map.height!==s.y)&&xt.map.setSize(s.x,s.y);let C=xt.map.isWebGLCubeRenderTarget?6:xt.getViewportCount();bt.isPointLight!==!0&&xt.updateMatrices(bt,A);let F=(xt.camera.layers.mask&4294967294)!==0?xt.camera.layers:A.layers;for(let q=0;q<C;q++){let $=xt.getCamera(q);if(bt.isPointLight){let B=xt.camera,T=xt.matrix,I=bt.distance||B.far;I!==B.far&&(B.far=I,B.updateProjectionMatrix()),Xo.setFromMatrixPosition(bt.matrixWorld),B.position.copy(Xo),wh.copy(B.position),wh.add(gx[q]),B.up.copy(xx[q]),B.lookAt(wh),B.updateMatrixWorld(),T.makeTranslation(-Xo.x,-Xo.y,-Xo.z),Jf.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),xt._frustum.setFromProjectionMatrix(Jf,B.coordinateSystem,B.reversedDepth)}if(xt.map.isWebGLCubeRenderTarget)i.setRenderTarget(xt.map,q),i.clear();else{q===0&&(i.setRenderTarget(xt.map),i.clear());let B=xt.getViewport(q);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),dt.viewport(o)}n=xt.getFrustum(q),M(x,A,$,bt,F,this.type)}xt.isPointLightShadow!==!0&&this.type===Ur&&_(xt,A),xt.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(K,U,et)};function _(E,x){let A=t.update(b);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new pi(s.x,s.y,{format:Cs,type:Ni}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,A,u,b,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,A,d,b,null)}function R(E,x,A,K){let U=null,et=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(et!==void 0)U=et;else if(U=A.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let dt=U.uuid,lt=x.uuid,At=c[dt];At===void 0&&(At={},c[dt]=At);let ct=At[lt];ct===void 0&&(ct=U.clone(),At[lt]=ct,x.addEventListener("dispose",D)),U=ct}if(U.visible=x.visible,U.wireframe=x.wireframe,K===Ur?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:f[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let dt=i.properties.get(U);dt.light=A}return U}function M(E,x,A,K,U,et){if(E.visible===!1)return;if(E.layers.test(U)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&et===Ur)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let At=t.update(E),ct=E.material;if(Array.isArray(ct)){let bt=At.groups;for(let xt=0,Vt=bt.length;xt<Vt;xt++){let j=bt[xt],C=ct[j.materialIndex];if(C&&C.visible){let F=R(E,C,K,et);E.onBeforeShadow(i,E,x,A,At,F,j),i.renderBufferDirect(A,null,At,F,E,j),E.onAfterShadow(i,E,x,A,At,F,j)}}}else if(ct.visible){let bt=R(E,ct,K,et);E.onBeforeShadow(i,E,x,A,At,bt,null),i.renderBufferDirect(A,null,At,bt,E,null),E.onAfterShadow(i,E,x,A,At,bt,null)}}let lt=E.children;for(let At=0,ct=lt.length;At<ct;At++)M(lt[At],x,A,K,U,et)}function D(E){E.target.removeEventListener("dispose",D);for(let A in c){let K=c[A],U=E.target.uuid;U in K&&(K[U].dispose(),delete K[U])}}}function yx(i,t){function e(){let V=!1,Ut=new Mn,yt=null,Gt=new Mn(0,0,0,0);return{setMask:function(Ht){yt!==Ht&&!V&&(i.colorMask(Ht,Ht,Ht,Ht),yt=Ht)},setLocked:function(Ht){V=Ht},setClear:function(Ht,Kt,ve,ne,Fe){Fe===!0&&(Ht*=ne,Kt*=ne,ve*=ne),Ut.set(Ht,Kt,ve,ne),Gt.equals(Ut)===!1&&(i.clearColor(Ht,Kt,ve,ne),Gt.copy(Ut))},reset:function(){V=!1,yt=null,Gt.set(-1,0,0,0)}}}function n(){let V=!1,Ut=!1,yt=null,Gt=null,Ht=null;return{setReversed:function(Kt){if(Ut!==Kt){let ve=t.get("EXT_clip_control");Kt?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),Ut=Kt;let ne=Ht;Ht=null,this.setClear(ne)}},getReversed:function(){return Ut},setTest:function(Kt){Kt?N(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(Kt){yt!==Kt&&!V&&(i.depthMask(Kt),yt=Kt)},setFunc:function(Kt){if(Ut&&(Kt=xf[Kt]),Gt!==Kt){switch(Kt){case Ia:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=Kt}},setLocked:function(Kt){V=Kt},setClear:function(Kt){Ht!==Kt&&(Ht=Kt,Ut&&(Kt=1-Kt),i.clearDepth(Kt))},reset:function(){V=!1,yt=null,Gt=null,Ht=null,Ut=!1}}}function s(){let V=!1,Ut=null,yt=null,Gt=null,Ht=null,Kt=null,ve=null,ne=null,Fe=null;return{setTest:function(Ee){V||(Ee?N(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(Ee){Ut!==Ee&&!V&&(i.stencilMask(Ee),Ut=Ee)},setFunc:function(Ee,be,Xe){(yt!==Ee||Gt!==be||Ht!==Xe)&&(i.stencilFunc(Ee,be,Xe),yt=Ee,Gt=be,Ht=Xe)},setOp:function(Ee,be,Xe){(Kt!==Ee||ve!==be||ne!==Xe)&&(i.stencilOp(Ee,be,Xe),Kt=Ee,ve=be,ne=Xe)},setLocked:function(Ee){V=Ee},setClear:function(Ee){Fe!==Ee&&(i.clearStencil(Ee),Fe=Ee)},reset:function(){V=!1,Ut=null,yt=null,Gt=null,Ht=null,Kt=null,ve=null,ne=null,Fe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],b=null,m=!1,g=null,_=null,R=null,M=null,D=null,E=null,x=null,A=new ze(0,0,0),K=0,U=!1,et=null,dt=null,lt=null,At=null,ct=null,bt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),xt=!1,Vt=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Vt=parseFloat(/^WebGL (\d)/.exec(j)[1]),xt=Vt>=1):j.indexOf("OpenGL ES")!==-1&&(Vt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),xt=Vt>=2);let C=null,F={},q=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),B=new Mn().fromArray(q),T=new Mn().fromArray($);function I(V,Ut,yt,Gt){let Ht=new Uint8Array(4),Kt=i.createTexture();i.bindTexture(V,Kt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ve=0;ve<yt;ve++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,Ht):i.texImage2D(Ut+ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ht);return Kt}let w={};w[i.TEXTURE_2D]=I(i.TEXTURE_2D,i.TEXTURE_2D,1),w[i.TEXTURE_CUBE_MAP]=I(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[i.TEXTURE_2D_ARRAY]=I(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),w[i.TEXTURE_3D]=I(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(i.DEPTH_TEST),o.setFunc(yr),wt(!1),Yt(Zc),N(i.CULL_FACE),Z(Hs);function N(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function k(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function ht(V,Ut){return V===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Ut&&u[i.READ_FRAMEBUFFER]===Ut?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ut),u[i.DRAW_FRAMEBUFFER]=Ut,u[i.READ_FRAMEBUFFER]=Ut,!0):u[V]===Ut?!1:(i.bindFramebuffer(V,Ut),u[V]=Ut,!0)}function ot(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),u[V]||null}function nt(V,Ut){let yt=p,Gt=!1;if(V){yt=d.get(Ut),yt===void 0&&(yt=[],d.set(Ut,yt));let Ht=V.textures;if(yt.length!==Ht.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Kt=0,ve=Ht.length;Kt<ve;Kt++)yt[Kt]=i.COLOR_ATTACHMENT0+Kt;yt.length=Ht.length,Gt=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(yt)}function Mt(V){return b!==V?(i.useProgram(V),b=V,!0):!1}let tt={[Ws]:i.FUNC_ADD,[zu]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};tt[Gu]=i.MIN,tt[Vu]=i.MAX;let ft={[Hu]:i.ZERO,[Wu]:i.ONE,[Xu]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[Ku]:i.SRC_ALPHA_SATURATE,[Ju]:i.DST_COLOR,[Yu]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[Qc]:i.ONE_MINUS_SRC_ALPHA,[$u]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[Qu]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[tf]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(V,Ut,yt,Gt,Ht,Kt,ve,ne,Fe,Ee){if(V===Hs){m===!0&&(k(i.BLEND),m=!1);return}if(m===!1&&(N(i.BLEND),m=!0),V!==Bu){if(V!==g||Ee!==U){if((_!==Ws||D!==Ws)&&(i.blendEquation(i.FUNC_ADD),_=Ws,D=Ws),Ee)switch(V){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Li:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",V);break}else switch(V){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",V);break}R=null,M=null,E=null,x=null,A.set(0,0,0),K=0,g=V,U=Ee}return}Ht=Ht||Ut,Kt=Kt||yt,ve=ve||Gt,(Ut!==_||Ht!==D)&&(i.blendEquationSeparate(tt[Ut],tt[Ht]),_=Ut,D=Ht),(yt!==R||Gt!==M||Kt!==E||ve!==x)&&(i.blendFuncSeparate(ft[yt],ft[Gt],ft[Kt],ft[ve]),R=yt,M=Gt,E=Kt,x=ve),(ne.equals(A)===!1||Fe!==K)&&(i.blendColor(ne.r,ne.g,ne.b,Fe),A.copy(ne),K=Fe),g=V,U=!1}function Dt(V,Ut){V.side===Pe?k(i.CULL_FACE):N(i.CULL_FACE);let yt=V.side===Sn;Ut&&(yt=!yt),wt(yt),V.blending===Es&&V.transparent===!1?Z(Hs):Z(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Gt=V.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),jt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(V){et!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),et=V)}function Yt(V){V!==Uu?(N(i.CULL_FACE),V!==dt&&(V===Zc?i.cullFace(i.BACK):V===Fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),dt=V}function qt(V){V!==lt&&(xt&&i.lineWidth(V),lt=V)}function jt(V,Ut,yt){V?(N(i.POLYGON_OFFSET_FILL),(At!==Ut||ct!==yt)&&(At=Ut,ct=yt,o.getReversed()&&(Ut=-Ut,yt=-yt),i.polygonOffset(Ut,yt))):k(i.POLYGON_OFFSET_FILL)}function it(V){V?N(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function ut(V){V===void 0&&(V=i.TEXTURE0+bt-1),C!==V&&(i.activeTexture(V),C=V)}function L(V,Ut,yt){yt===void 0&&(C===null?yt=i.TEXTURE0+bt-1:yt=C);let Gt=F[yt];Gt===void 0&&(Gt={type:void 0,texture:void 0},F[yt]=Gt),(Gt.type!==V||Gt.texture!==Ut)&&(C!==yt&&(i.activeTexture(yt),C=yt),i.bindTexture(V,Ut||w[V]),Gt.type=V,Gt.texture=Ut)}function Ft(){let V=F[C];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(V){Ve("WebGLState:",V)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(V){Ve("WebGLState:",V)}}function pt(){try{i.texSubImage2D(...arguments)}catch(V){Ve("WebGLState:",V)}}function _t(){try{i.texSubImage3D(...arguments)}catch(V){Ve("WebGLState:",V)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Ve("WebGLState:",V)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Ve("WebGLState:",V)}}function P(){try{i.texStorage2D(...arguments)}catch(V){Ve("WebGLState:",V)}}function S(){try{i.texStorage3D(...arguments)}catch(V){Ve("WebGLState:",V)}}function W(){try{i.texImage2D(...arguments)}catch(V){Ve("WebGLState:",V)}}function Tt(){try{i.texImage3D(...arguments)}catch(V){Ve("WebGLState:",V)}}function Nt(V){return f[V]!==void 0?f[V]:i.getParameter(V)}function re(V,Ut){f[V]!==Ut&&(i.pixelStorei(V,Ut),f[V]=Ut)}function ie(V){B.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),B.copy(V))}function gt(V){T.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),T.copy(V))}function Ct(V,Ut){let yt=c.get(Ut);yt===void 0&&(yt=new WeakMap,c.set(Ut,yt));let Gt=yt.get(V);Gt===void 0&&(Gt=i.getUniformBlockIndex(Ut,V.name),i.uniformBlockBinding(Ut,Gt,Gt),yt.set(V,Gt))}function te(V,Ut,yt){let Ht=c.get(Ut).get(V);l[Ht]!==yt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ht,yt),l[Ht]=yt)}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},C=null,F={},u={},l={},d=new WeakMap,p=[],b=null,m=!1,g=null,_=null,R=null,M=null,D=null,E=null,x=null,A=new ze(0,0,0),K=0,U=!1,et=null,dt=null,lt=null,At=null,ct=null,B.set(0,0,i.canvas.width,i.canvas.height),T.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:k,bindFramebuffer:ht,getBoundFramebuffer:ot,drawBuffers:nt,useProgram:Mt,setBlending:Z,setMaterial:Dt,setFlipSided:wt,setCullFace:Yt,setLineWidth:qt,setPolygonOffset:jt,setScissorTest:it,activeTexture:ut,bindTexture:L,unbindTexture:Ft,compressedTexImage2D:Et,compressedTexImage3D:Bt,texImage2D:W,texImage3D:Tt,pixelStorei:re,getParameter:Nt,updateUBOMapping:Ct,uniformBlockBinding:te,texStorage2D:P,texStorage3D:S,texSubImage2D:pt,texSubImage3D:_t,compressedTexSubImage2D:kt,compressedTexSubImage3D:Jt,scissor:ie,viewport:gt,reset:oe}}function vx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,b=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return m?new OffscreenCanvas(P,S):so("canvas")}function _(P,S,W){let Tt=1,Nt=Jt(P);if((Nt.width>W||Nt.height>W)&&(Tt=W/Math.max(Nt.width,Nt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let re=Math.floor(Tt*Nt.width),ie=Math.floor(Tt*Nt.height);u===void 0&&(u=g(re,ie));let gt=S?g(re,ie):u;return gt.width=re,gt.height=ie,gt.getContext("2d").drawImage(P,0,0,re,ie),We("WebGLRenderer: Texture has been resized from ("+Nt.width+"x"+Nt.height+") to ("+re+"x"+ie+")."),gt}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+Nt.width+"x"+Nt.height+")."),P;return P}function R(P){return P.type===ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function D(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,S,W,Tt,Nt,re=!1){if(P!==null){if(i[P]!==void 0)return i[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ie;Tt&&(ie=t.get("EXT_texture_norm16"),ie||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=S;if(S===i.RED&&(W===i.FLOAT&&(gt=i.R32F),W===i.HALF_FLOAT&&(gt=i.R16F),W===i.UNSIGNED_BYTE&&(gt=i.R8),W===i.UNSIGNED_SHORT&&ie&&(gt=ie.R16_EXT),W===i.SHORT&&ie&&(gt=ie.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(gt=i.R8UI),W===i.UNSIGNED_SHORT&&(gt=i.R16UI),W===i.UNSIGNED_INT&&(gt=i.R32UI),W===i.BYTE&&(gt=i.R8I),W===i.SHORT&&(gt=i.R16I),W===i.INT&&(gt=i.R32I)),S===i.RG&&(W===i.FLOAT&&(gt=i.RG32F),W===i.HALF_FLOAT&&(gt=i.RG16F),W===i.UNSIGNED_BYTE&&(gt=i.RG8),W===i.UNSIGNED_SHORT&&ie&&(gt=ie.RG16_EXT),W===i.SHORT&&ie&&(gt=ie.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(gt=i.RG8UI),W===i.UNSIGNED_SHORT&&(gt=i.RG16UI),W===i.UNSIGNED_INT&&(gt=i.RG32UI),W===i.BYTE&&(gt=i.RG8I),W===i.SHORT&&(gt=i.RG16I),W===i.INT&&(gt=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(gt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(gt=i.RGB16UI),W===i.UNSIGNED_INT&&(gt=i.RGB32UI),W===i.BYTE&&(gt=i.RGB8I),W===i.SHORT&&(gt=i.RGB16I),W===i.INT&&(gt=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(gt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(gt=i.RGBA16UI),W===i.UNSIGNED_INT&&(gt=i.RGBA32UI),W===i.BYTE&&(gt=i.RGBA8I),W===i.SHORT&&(gt=i.RGBA16I),W===i.INT&&(gt=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&ie&&(gt=ie.RGB16_EXT),W===i.SHORT&&ie&&(gt=ie.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(gt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(gt=i.R11F_G11F_B10F)),S===i.RGBA){let Ct=re?io:on.getTransfer(Nt);W===i.FLOAT&&(gt=i.RGBA32F),W===i.HALF_FLOAT&&(gt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(gt=Ct===pn?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ie&&(gt=ie.RGBA16_EXT),W===i.SHORT&&ie&&(gt=ie.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function x(P,S){let W;return P?S===null||S===Di||S===qs?W=i.DEPTH24_STENCIL8:S===ai?W=i.DEPTH32F_STENCIL8:S===Fr&&(W=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Di||S===qs?W=i.DEPTH_COMPONENT24:S===ai?W=i.DEPTH_COMPONENT32F:S===Fr&&(W=i.DEPTH_COMPONENT16),W}function A(P,S){return R(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nn&&P.minFilter!==si?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function K(P){let S=new WeakRef(P);n.get(P).__ref=S,p.add(S),b.register(P,S,S)}function U(P){let S=n.get(P).__ref;S!==void 0&&(p.delete(S),b.unregister(S))}function et(P){lt(P.target)}function dt(P){At(P.target)}function lt(P){P.removeEventListener("dispose",et),U(P),bt(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function At(P){P.removeEventListener("dispose",dt),U(P),Vt(P)}function ct(){for(let P of p){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?At(S):lt(S))}p.clear(),f.clear()}function bt(P){let S=n.get(P);if(S.__webglInit===void 0)return;let W=P.source,Tt=d.get(W);if(Tt){let Nt=Tt[S.__cacheKey];Nt.usedTimes--,Nt.usedTimes===0&&xt(P),Object.keys(Tt).length===0&&d.delete(W)}n.remove(P)}function xt(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let W=P.source,Tt=d.get(W);delete Tt[S.__cacheKey],o.memory.textures--}function Vt(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&lt(W),P.isWebGLCubeRenderTarget)for(let Nt=0;Nt<6;Nt++){if(Array.isArray(S.__webglFramebuffer[Nt]))for(let re=0;re<S.__webglFramebuffer[Nt].length;re++)i.deleteFramebuffer(S.__webglFramebuffer[Nt][re]);else i.deleteFramebuffer(S.__webglFramebuffer[Nt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let Nt=0;Nt<S.__webglFramebuffer.length;Nt++)i.deleteFramebuffer(S.__webglFramebuffer[Nt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Nt=0;Nt<S.__webglColorRenderbuffer.length;Nt++)S.__webglColorRenderbuffer[Nt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Nt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Tt=P.textures;for(let Nt=0,re=Tt.length;Nt<re;Nt++){let ie=n.get(Tt[Nt]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(Tt[Nt])}n.remove(P)}let j=0;function C(){j=0}function F(){return j}function q(P){j=P}function $(){let P=j;return P>=s.maxTextures&&We("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function B(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function T(P,S){let W=n.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let Tt=P.image;if(Tt===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,P,S);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function I(P,S){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Z(W,P,S);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function w(P,S){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Z(W,P,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function N(P,S){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Dt(W,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let k={[An]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},ht={[Nn]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[ah]:i.NEAREST_MIPMAP_LINEAR,[si]:i.LINEAR,[rf]:i.LINEAR_MIPMAP_NEAREST,[Xs]:i.LINEAR_MIPMAP_LINEAR},ot={[cf]:i.NEVER,[gh]:i.ALWAYS,[hf]:i.LESS,[ph]:i.LEQUAL,[uf]:i.EQUAL,[mh]:i.GEQUAL,[ff]:i.GREATER,[df]:i.NOTEQUAL};function nt(P,S){let W=S.magFilter,Tt=S.minFilter;if(S.type===ai&&S.format!==Hi&&S.format!==Yi&&t.has("OES_texture_float_linear")===!1&&((W!==Nn||Tt!==Nn&&Tt!==hl)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Nn,Tt=Tt!==Nn&&Tt!==si&&S.mipmaps.length>0?hl:Nn),i.texParameteri(P,i.TEXTURE_WRAP_S,k[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,k[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,k[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ht[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ht[Tt]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nn||S.minFilter!==ah&&S.minFilter!==Xs||S.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Mt(P,S){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",et),K(S));let Tt=S.source,Nt=d.get(Tt);Nt===void 0&&(Nt={},d.set(Tt,Nt));let re=B(S);if(re!==P.__cacheKey){Nt[re]===void 0&&(Nt[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Nt[re].usedTimes++;let ie=Nt[P.__cacheKey];ie!==void 0&&(Nt[P.__cacheKey].usedTimes--,ie.usedTimes===0&&xt(S)),P.__cacheKey=re,P.__webglTexture=Nt[re].texture}return W}function tt(P,S,W){return Math.floor(Math.floor(P/W)/S)}function ft(P,S,W,Tt){let re=P.updateRanges;if(re.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,Tt,S.data);else{re.sort((oe,V)=>oe.start-V.start);let ie=0;for(let oe=1;oe<re.length;oe++){let V=re[ie],Ut=re[oe],yt=V.start+V.count,Gt=tt(Ut.start,S.width,4),Ht=tt(V.start,S.width,4);Ut.start<=yt+1&&Gt===Ht&&tt(Ut.start+Ut.count-1,S.width,4)===Gt?V.count=Math.max(V.count,Ut.start+Ut.count-V.start):(++ie,re[ie]=Ut)}re.length=ie+1;let gt=e.getParameter(i.UNPACK_ROW_LENGTH),Ct=e.getParameter(i.UNPACK_SKIP_PIXELS),te=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let oe=0,V=re.length;oe<V;oe++){let Ut=re[oe],yt=Math.floor(Ut.start/4),Gt=Math.ceil(Ut.count/4),Ht=yt%S.width,Kt=Math.floor(yt/S.width),ve=Gt,ne=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(i.TEXTURE_2D,0,Ht,Kt,ve,ne,W,Tt,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,gt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,te)}}function Z(P,S,W){let Tt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Tt=i.TEXTURE_3D);let Nt=Mt(P,S),re=S.source;e.bindTexture(Tt,P.__webglTexture,i.TEXTURE0+W);let ie=n.get(re);if(re.version!==ie.__version||Nt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ne=on.getPrimaries(on.workingColorSpace),Fe=S.colorSpace===Fi?null:on.getPrimaries(S.colorSpace),Ee=S.colorSpace===Fi||ne===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Ct=_(S.image,!1,s.maxTextureSize);Ct=kt(S,Ct);let te=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),V=E(S.internalFormat,te,oe,S.normalized,S.colorSpace,S.isVideoTexture);nt(Tt,S);let Ut,yt=S.mipmaps,Gt=S.isVideoTexture!==!0,Ht=ie.__version===void 0||Nt===!0,Kt=re.dataReady,ve=A(S,Ct);if(S.isDepthTexture)V=x(S.format===Yi,S.type),Ht&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,V,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,V,Ct.width,Ct.height,0,te,oe,null));else if(S.isDataTexture)if(yt.length>0){Gt&&Ht&&e.texStorage2D(i.TEXTURE_2D,ve,V,yt[0].width,yt[0].height);for(let ne=0,Fe=yt.length;ne<Fe;ne++)Ut=yt[ne],Gt?Kt&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ut.width,Ut.height,te,oe,Ut.data):e.texImage2D(i.TEXTURE_2D,ne,V,Ut.width,Ut.height,0,te,oe,Ut.data);S.generateMipmaps=!1}else Gt?(Ht&&e.texStorage2D(i.TEXTURE_2D,ve,V,Ct.width,Ct.height),Kt&&ft(S,Ct,te,oe)):e.texImage2D(i.TEXTURE_2D,0,V,Ct.width,Ct.height,0,te,oe,Ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Gt&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ve,V,yt[0].width,yt[0].height,Ct.depth);for(let ne=0,Fe=yt.length;ne<Fe;ne++)if(Ut=yt[ne],S.format!==Ui)if(te!==null)if(Gt){if(Kt)if(S.layerUpdates.size>0){let Ee=bh(Ut.width,Ut.height,S.format,S.type);for(let be of S.layerUpdates){let Xe=Ut.data.subarray(be*Ee/Ut.data.BYTES_PER_ELEMENT,(be+1)*Ee/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,be,Ut.width,Ut.height,1,te,Xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ut.width,Ut.height,Ct.depth,te,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,V,Ut.width,Ut.height,Ct.depth,0,Ut.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?Kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ut.width,Ut.height,Ct.depth,te,oe,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ne,V,Ut.width,Ut.height,Ct.depth,0,te,oe,Ut.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Gt&&Ht&&e.texStorage2D(i.TEXTURE_2D,ve,V,yt[0].width,yt[0].height);for(let ne=0,Fe=yt.length;ne<Fe;ne++)Ut=yt[ne],S.format!==Ui?te!==null?Gt?Kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Ut.width,Ut.height,te,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,ne,V,Ut.width,Ut.height,0,Ut.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?Kt&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ut.width,Ut.height,te,oe,Ut.data):e.texImage2D(i.TEXTURE_2D,ne,V,Ut.width,Ut.height,0,te,oe,Ut.data)}else if(S.isDataArrayTexture)if(Gt){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ve,V,Ct.width,Ct.height,Ct.depth),Kt)if(S.layerUpdates.size>0){let ne=bh(Ct.width,Ct.height,S.format,S.type);for(let Fe of S.layerUpdates){let Ee=Ct.data.subarray(Fe*ne/Ct.data.BYTES_PER_ELEMENT,(Fe+1)*ne/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,Ct.width,Ct.height,1,te,oe,Ee)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,te,oe,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,Ct.width,Ct.height,Ct.depth,0,te,oe,Ct.data);else if(S.isData3DTexture)Gt?(Ht&&e.texStorage3D(i.TEXTURE_3D,ve,V,Ct.width,Ct.height,Ct.depth),Kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,te,oe,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,V,Ct.width,Ct.height,Ct.depth,0,te,oe,Ct.data);else if(S.isFramebufferTexture){if(Ht)if(Gt)e.texStorage2D(i.TEXTURE_2D,ve,V,Ct.width,Ct.height);else{let ne=Ct.width,Fe=Ct.height;for(let Ee=0;Ee<ve;Ee++)e.texImage2D(i.TEXTURE_2D,Ee,V,ne,Fe,0,te,oe,null),ne>>=1,Fe>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Ct.hasAttribute("drawable")||Ct.setAttribute("drawable",""),Ct.parentNode!==ne){ne.appendChild(Ct),f.add(S),ne.onpaint=Xe=>{let gn=Xe.changedElements;for(let Zn of f)gn.includes(Zn.image)&&(Zn.needsUpdate=!0)},ne.requestPaint();return}let Fe;try{Fe=ne.getElementImageDefaultSize(Ct)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;ne.requestPaint();return}let Ee=Math.ceil(Fe.width),be=Math.ceil(Fe.height);if(Ee===0||be===0)return;(Ht||P.__width!==Ee||P.__height!==be)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ee,be,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Ee,P.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ct,{width:Ee,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(Gt&&Ht){let ne=Jt(yt[0]);e.texStorage2D(i.TEXTURE_2D,ve,V,ne.width,ne.height)}for(let ne=0,Fe=yt.length;ne<Fe;ne++)Ut=yt[ne],Gt?Kt&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,te,oe,Ut):e.texImage2D(i.TEXTURE_2D,ne,V,te,oe,Ut);S.generateMipmaps=!1}else if(Gt){if(Ht){let ne=Jt(Ct);e.texStorage2D(i.TEXTURE_2D,ve,V,ne.width,ne.height)}Kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,te,oe,Ct)}else e.texImage2D(i.TEXTURE_2D,0,V,te,oe,Ct);R(S)&&S.mipmapsAutoUpdate===!0&&M(Tt),ie.__version=re.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Dt(P,S,W){if(S.image.length!==6)return;let Tt=Mt(P,S),Nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let re=n.get(Nt);if(Nt.version!==re.__version||Tt===!0){e.activeTexture(i.TEXTURE0+W);let ie=on.getPrimaries(on.workingColorSpace),gt=S.colorSpace===Fi?null:on.getPrimaries(S.colorSpace),Ct=S.colorSpace===Fi||ie===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let te=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,V=[];for(let be=0;be<6;be++)!te&&!oe?V[be]=_(S.image[be],!0,s.maxCubemapSize):V[be]=oe?S.image[be].image:S.image[be],V[be]=kt(S,V[be]);let Ut=V[0],yt=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type),Ht=E(S.internalFormat,yt,Gt,S.normalized,S.colorSpace),Kt=S.isVideoTexture!==!0,ve=re.__version===void 0||Tt===!0,ne=Nt.dataReady,Fe=A(S,Ut);nt(i.TEXTURE_CUBE_MAP,S);let Ee;if(S.isDepthTexture){if(Ht=x(S.format===Yi,S.type),ve)if(Kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ht,Ut.width,Ut.height);else for(let be=0;be<6;be++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ht,Ut.width,Ut.height,0,yt,Gt,null)}else if(te){Kt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Ht,Ut.width,Ut.height);for(let be=0;be<6;be++){Ee=V[be].mipmaps;for(let Xe=0;Xe<Ee.length;Xe++){let gn=Ee[Xe];S.format!==Ui?yt!==null?Kt?ne&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,0,0,gn.width,gn.height,yt,gn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,Ht,gn.width,gn.height,0,gn.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,0,0,gn.width,gn.height,yt,Gt,gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,Ht,gn.width,gn.height,0,yt,Gt,gn.data)}}}else{if(Ee=S.mipmaps,Kt&&ve){Ee.length>0&&Fe++;let be=Jt(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Ht,be.width,be.height)}for(let be=0;be<6;be++)if(oe){Kt?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,V[be].width,V[be].height,yt,Gt,V[be].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ht,V[be].width,V[be].height,0,yt,Gt,V[be].data);for(let Xe=0;Xe<Ee.length;Xe++){let Zn=Ee[Xe].image[be].image;Kt?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,0,0,Zn.width,Zn.height,yt,Gt,Zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,Ht,Zn.width,Zn.height,0,yt,Gt,Zn.data)}}else{Kt?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,yt,Gt,V[be]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ht,yt,Gt,V[be]);for(let Xe=0;Xe<Ee.length;Xe++){let gn=Ee[Xe];Kt?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,0,0,yt,Gt,gn.image[be]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,Ht,yt,Gt,gn.image[be])}}}R(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),re.__version=Nt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function wt(P,S,W,Tt,Nt,re){let ie=r.convert(W.format,W.colorSpace),gt=r.convert(W.type),Ct=E(W.internalFormat,ie,gt,W.normalized,W.colorSpace),te=n.get(S),oe=n.get(W);if(oe.__renderTarget=S,!te.__hasExternalTextures){let V=Math.max(1,S.width>>re),Ut=Math.max(1,S.height>>re);Nt===i.TEXTURE_3D||Nt===i.TEXTURE_2D_ARRAY?e.texImage3D(Nt,re,Ct,V,Ut,S.depth,0,ie,gt,null):e.texImage2D(Nt,re,Ct,V,Ut,0,ie,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,Nt,oe.__webglTexture,0,Bt(S)):(Nt===i.TEXTURE_2D||Nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,Nt,oe.__webglTexture,re),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(P,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let Tt=S.depthTexture,Nt=Tt&&Tt.isDepthTexture?Tt.type:null,re=x(S.stencilBuffer,Nt),ie=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(S),re,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(S),re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,re,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,P)}else{let Tt=S.textures;for(let Nt=0;Nt<Tt.length;Nt++){let re=Tt[Nt],ie=r.convert(re.format,re.colorSpace),gt=r.convert(re.type),Ct=E(re.internalFormat,ie,gt,re.normalized,re.colorSpace);pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(S),Ct,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(S),Ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(P,S,W){let Tt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Nt=n.get(S.depthTexture);Nt.__renderTarget=S;let re=Tt?S.depthTexture.image[0]:S.depthTexture.image;(!Nt.__webglTexture||re.width!==S.width||re.height!==S.height)&&(re.width=S.width,re.height=S.height,S.depthTexture.needsUpdate=!0),Tt?N(S.depthTexture,0):T(S.depthTexture,0);let ie=Nt.__webglTexture,gt=Bt(S),Ct=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,te=S.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Hi)pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Ct,ie,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,te,Ct,ie,0);else if(S.depthTexture.format===Yi)pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Ct,ie,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,te,Ct,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(P){let S=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let Tt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Tt){let Nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Tt.removeEventListener("dispose",Nt)};Tt.addEventListener("dispose",Nt),S.__depthDisposeCallback=Nt}S.__boundDepthTexture=Tt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let Tt=0;Tt<6;Tt++)qt(S.__webglFramebuffer[Tt],P,Tt);else P.texture.mipmaps.length>0?qt(S.__webglFramebuffer[0],P,0):qt(S.__webglFramebuffer,P,0);else if(W){S.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Tt]),S.__webglDepthbuffer[Tt]===void 0)S.__webglDepthbuffer[Tt]=i.createRenderbuffer(),Yt(S.__webglDepthbuffer[Tt],P,!1);else{let Nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,re)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Yt(S.__webglDepthbuffer,P,!1);else{let Nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,re)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(P,S,W){let Tt=n.get(P);S!==void 0&&wt(Tt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&jt(P)}function ut(P){let S=P.texture,W=n.get(P),Tt=n.get(S);P.addEventListener("dispose",dt),K(P);let Nt=P.textures,re=P.isWebGLCubeRenderTarget===!0,ie=Nt.length>1;if(ie||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=S.version,o.memory.textures++),re){W.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(S.mipmaps.length>0){W.__webglFramebuffer[gt]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)W.__webglFramebuffer[gt][Ct]=i.createFramebuffer()}else W.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let gt=0;gt<S.mipmaps.length;gt++)W.__webglFramebuffer[gt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ie)for(let gt=0,Ct=Nt.length;gt<Ct;gt++){let te=n.get(Nt[gt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&pt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let gt=0;gt<Nt.length;gt++){let Ct=Nt[gt];W.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[gt]);let te=r.convert(Ct.format,Ct.colorSpace),oe=r.convert(Ct.type),V=E(Ct.internalFormat,te,oe,Ct.normalized,Ct.colorSpace,P.isXRRenderTarget===!0),Ut=Bt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,V,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,W.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),nt(i.TEXTURE_CUBE_MAP,S);for(let gt=0;gt<6;gt++)if(S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)wt(W.__webglFramebuffer[gt][Ct],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ct);else wt(W.__webglFramebuffer[gt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);R(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ie){for(let gt=0,Ct=Nt.length;gt<Ct;gt++){let te=Nt[gt],oe=n.get(te),V=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(V=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,oe.__webglTexture),nt(V,te),wt(W.__webglFramebuffer,P,te,i.COLOR_ATTACHMENT0+gt,V,0),R(te)&&M(V)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Tt.__webglTexture),nt(gt,S),S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)wt(W.__webglFramebuffer[Ct],P,S,i.COLOR_ATTACHMENT0,gt,Ct);else wt(W.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,gt,0);R(S)?M(gt):S.mipmaps.length>0&&i.texParameteri(gt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&jt(P)}function L(P){let S=P.textures;for(let W=0,Tt=S.length;W<Tt;W++){let Nt=S[W];if(R(Nt)&&Nt.mipmapsAutoUpdate===!0){let re=D(P),ie=n.get(Nt).__webglTexture;e.bindTexture(re,ie),M(re),e.unbindTexture()}}}let Ft=[];function Et(P){if(P.samples>0){if(pt(P)===!1){let S=P.textures,W=P.width,Tt=P.height,Nt=i.COLOR_BUFFER_BIT,re=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(P),gt=S.length>1;if(gt)for(let te=0;te<S.length;te++)e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let te=0;te<S.length;te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Nt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[te]);let oe=n.get(S[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,W,Tt,0,0,W,Tt,Nt,i.NEAREST),l===!0&&(Ft.length=0,Ft.push(i.COLOR_ATTACHMENT0+te),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ft.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let te=0;te<S.length;te++){e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,ie.__webglColorRenderbuffer[te]);let oe=n.get(S[te]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Bt(P){return Math.min(s.maxSamples,P.samples)}function pt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _t(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function kt(P,S){let W=P.colorSpace,Tt=P.format,Nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==no&&W!==Fi&&(on.getTransfer(W)===pn?(Tt!==Ui||Nt!==hi)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",W)),S}function Jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=C,this.getTextureUnits=F,this.setTextureUnits=q,this.setTexture2D=T,this.setTexture2DArray=I,this.setTexture3D=w,this.setTextureCube=N,this.rebindTextures=it,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=pt,this.dispose=ct}function Mx(i,t){function e(n,s=Fi){let r,o=on.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lh)return i.BYTE;if(n===ch)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Ni)return i.HALF_FLOAT;if(n===fh)return i.ALPHA;if(n===dh)return i.RGB;if(n===Ui)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===ko||n===Go)if(o===pn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===yl||n===vl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===bl||n===Tl||n===wl||n===Al||n===Vo||n===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===bl)return o===pn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Hl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return o===pn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===Ho||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Mi({vertexShader:Sx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,b=typeof XRWebGLBinding<"u",m=new Dh,g={},_=e.getContextAttributes(),R=null,M=null,D=[],E=[],x=new de,A=null,K=null,U=new ii;U.viewport=new Mn;let et=new ii;et.viewport=new Mn;let dt=[U,et],lt=new cl,At=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let T=D[B];return T===void 0&&(T=new br,D[B]=T),T.getTargetRaySpace()},this.getControllerGrip=function(B){let T=D[B];return T===void 0&&(T=new br,D[B]=T),T.getGripSpace()},this.getHand=function(B){let T=D[B];return T===void 0&&(T=new br,D[B]=T),T.getHandSpace()};function bt(B){let T=E.indexOf(B.inputSource);if(T===-1)return;let I=D[T];I!==void 0&&(I.update(B.inputSource,B.frame,c||o),I.dispatchEvent({type:B.type,data:B.inputSource}))}function xt(){s.removeEventListener("select",bt),s.removeEventListener("selectstart",bt),s.removeEventListener("selectend",bt),s.removeEventListener("squeeze",bt),s.removeEventListener("squeezestart",bt),s.removeEventListener("squeezeend",bt),s.removeEventListener("end",xt),s.removeEventListener("inputsourceschange",Vt);for(let B=0;B<D.length;B++){let T=E[B];T!==null&&(E[B]=null,D[B].disconnect(T))}At=null,ct=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(R),d=null,u=null,f=null,s=null,M=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(x.width,x.height,!1),K!==null){let B=K.camera;B.fov=K.fov,B.zoom=K.zoom,B.updateProjectionMatrix(),K=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",bt),s.addEventListener("selectstart",bt),s.addEventListener("selectend",bt),s.addEventListener("squeeze",bt),s.addEventListener("squeezestart",bt),s.addEventListener("squeezeend",bt),s.addEventListener("end",xt),s.addEventListener("inputsourceschange",Vt),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let I=null,w=null,N=null;_.depth&&(N=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,I=_.stencil?Yi:Hi,w=_.stencil?qs:Di);let k={colorFormat:e.RGBA8,depthFormat:N,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(k),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new pi(u.textureWidth,u.textureHeight,{format:Ui,type:hi,depthTexture:new as(u.textureWidth,u.textureHeight,w,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let I={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,I),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new pi(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Vt(B){for(let T=0;T<B.removed.length;T++){let I=B.removed[T],w=E.indexOf(I);w>=0&&(E[w]=null,D[w].disconnect(I))}for(let T=0;T<B.added.length;T++){let I=B.added[T],w=E.indexOf(I);if(w===-1){for(let k=0;k<D.length;k++)if(k>=E.length){E.push(I),w=k;break}else if(E[k]===null){E[k]=I,w=k;break}if(w===-1)break}let N=D[w];N&&N.connect(I)}}function j(B,T){T===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(T.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let T=B.near,I=B.far;m.texture!==null&&(m.depthNear>0&&(T=m.depthNear),m.depthFar>0&&(I=m.depthFar)),lt.near=et.near=U.near=T,lt.far=et.far=U.far=I,(At!==lt.near||ct!==lt.far)&&(s.updateRenderState({depthNear:lt.near,depthFar:lt.far}),At=lt.near,ct=lt.far),lt.layers.mask=B.layers.mask|6,U.layers.mask=lt.layers.mask&-5,et.layers.mask=lt.layers.mask&-3;let w=B.parent,N=lt.cameras;j(lt,w);for(let k=0;k<N.length;k++)j(N[k],w);lt.projectionMatrix.copy(U.projectionMatrix),lt.projectionMatrixInverse.copy(U.projectionMatrixInverse),K===null&&B.isPerspectiveCamera&&(K={camera:B,fov:B.fov,zoom:B.zoom}),C(B,lt,w)};function C(B,T,I){I===null?B.matrix.copy(T.matrixWorld):(B.matrix.copy(I.matrixWorld),B.matrix.invert(),B.matrix.multiply(T.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(T.projectionMatrix),B.projectionMatrixInverse.copy(T.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=za*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(lt)},this.getCameraTexture=function(B){return g[B]};let F=null;function q(B,T){if(h=T.getViewerPose(c||o),p=T,h!==null){let I=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let w=!1;I.length!==lt.cameras.length&&(lt.cameras.length=0,w=!0);for(let ot=0;ot<I.length;ot++){let nt=I[ot],Mt=null;if(d!==null)Mt=d.getViewport(nt);else{let ft=f.getViewSubImage(u,nt);Mt=ft.viewport,ot===0&&(t.setRenderTargetTextures(M,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(M))}let tt=dt[ot];tt===void 0&&(tt=new ii,tt.layers.enable(ot),tt.viewport=new Mn,dt[ot]=tt),tt.matrix.fromArray(nt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(nt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),ot===0&&(lt.matrix.copy(tt.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),w===!0&&lt.cameras.push(tt)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let ot=f.getDepthInformation(I[0]);ot&&ot.isValid&&ot.texture&&m.init(ot,s.renderState)}if(N&&N.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let ot=0;ot<I.length;ot++){let nt=I[ot].camera;if(nt){let Mt=g[nt];Mt||(Mt=new mo,g[nt]=Mt);let tt=f.getCameraImage(nt);Mt.sourceTexture=tt}}}}for(let I=0;I<D.length;I++){let w=E[I],N=D[I];w!==null&&N!==void 0&&N.update(w,T,c||o)}F&&F(B,T),T.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:T}),p=null}let $=new $f;$.setAnimationLoop(q),this.setAnimationLoop=function(B){F=B},this.dispose=function(){}}},Tx=new qe,od=new Je;od.set(-1,0,0,0,1,0,0,0,1);function wx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,vh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,R,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,R):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),R=_.envMap,M=_.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(od),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,R){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=R*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ax(i,t,e,n){let s={},r={};function o(_,R){let M=R.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,R){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let D=R.program;n.updateUBOMapping(_,D);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let R=i.createBuffer(),M=_.__size,D=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,M,D),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(_){let R=s[_.id],M=_.uniforms,D=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,x=M.length;E<x;E++){let A=M[E];if(Array.isArray(A))for(let K=0,U=A.length;K<U;K++)h(A[K],E,K,D);else h(A,E,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,R,M,D){if(u(_,R,M,D)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let A=0;for(let K=0;K<x.length;K++){let U=x[K],et=b(U,!0);f(U,_.__data,A),A+=et.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function f(_,R,M){typeof _=="number"||typeof _=="boolean"?R[M]=_:_.isMatrix3?(R[M]=_.elements[0],R[M+1]=_.elements[1],R[M+2]=_.elements[2],R[M+3]=0,R[M+4]=_.elements[3],R[M+5]=_.elements[4],R[M+6]=_.elements[5],R[M+7]=0,R[M+8]=_.elements[6],R[M+9]=_.elements[7],R[M+10]=_.elements[8],R[M+11]=0):ArrayBuffer.isView(_)?R.set(_.subarray(0,R.length-M),M):_.toArray(R,M)}function u(_,R,M,D){let E=_.value,x=R+"_"+M;if(Array.isArray(E)){D[x]===void 0&&(D[x]=[]);let A=D[x],K=!1;for(let U=0;U<E.length;U++)d(E[U],A,U)===!0&&(K=!0);return K}return d(E,D,x)}function d(_,R,M){if(R[M]===void 0)return typeof _=="number"||typeof _=="boolean"?R[M]=_:ArrayBuffer.isView(_)?R[M]=_.slice():R[M]=_.clone(),!0;{let D=R[M];if(typeof _=="number"||typeof _=="boolean"){if(D!==_)return R[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(D.equals(_)===!1)return D.copy(_),!0}}return!1}function p(_){let R=_.uniforms,M=0,D=16;for(let x=0,A=R.length;x<A;x++){let K=Array.isArray(R[x])?R[x]:[R[x]];for(let U=0,et=K.length;U<et;U++){let dt=K[U],lt=Array.isArray(dt.value)?dt.value:[dt.value],At=Array.isArray(R[x])||Array.isArray(dt.value),ct=M;for(let xt=0,Vt=lt.length;xt<Vt;xt++){let j=lt[xt],C=b(j,At),F=M%D,q=F%C.boundary,$=F+q;M+=q,$!==0&&D-$<C.storage&&(M+=D-$),xt===0&&(ct=M),M+=C.storage}let bt=dt.type==="int"?Int32Array:dt.type==="uint"?Uint32Array:Float32Array;dt.__data=new bt((M-ct)/Float32Array.BYTES_PER_ELEMENT),dt.__offset=ct}}let E=M%D;return E>0&&(M+=D-E),_.__size=M,_.__cache={},this}function b(_,R){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):We("WebGLRenderer: Unsupported uniform value type.",_),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let R=_.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function Rx(){return Zi===null&&(Zi=new uo(Ex,16,16,Cs,Ni),Zi.name="DFG_LUT",Zi.minFilter=si,Zi.magFilter=si,Zi.wrapS=ki,Zi.wrapT=ki,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var nc=class{constructor(t={}){let{canvas:e=pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=hi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let b=d,m=new Set([xl,gl,ml]),g=new Set([hi,Di,Fr,qs,fl,dl]),_=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,E=null,x=[],A=[],K=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,et=!1,dt=null,lt=null,At=null,ct=null;this._outputColorSpace=qn;let bt=0,xt=0,Vt=null,j=-1,C=null,F=new Mn,q=new Mn,$=null,B=new ze(0),T=0,I=e.width,w=e.height,N=1,k=null,ht=null,ot=new Mn(0,0,I,w),nt=new Mn(0,0,I,w),Mt=!1,tt=new _s,ft=new Ha,Z=!1,Dt=!1,wt=new qe,Yt=new rt,qt=new Mn,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ut(){return Vt===null?N:1}let L=n;function Ft(y,G){return e.getContext(y,G)}let Et,Bt,pt,_t,kt,Jt,P,S,W,Tt,Nt,re,ie,gt,Ct,te,oe,V,Ut,yt,Gt,Ht,Kt;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Fe,!1),e.addEventListener("webglcontextrestored",Ee,!1),e.addEventListener("webglcontextcreationerror",be,!1),L===null){let G="webgl2";if(L=Ft(G,y),L===null)throw Ft(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(y){throw e.removeEventListener("webglcontextlost",Fe,!1),e.removeEventListener("webglcontextrestored",Ee,!1),e.removeEventListener("webglcontextcreationerror",be,!1),Ve("WebGLRenderer: "+y.message),y}function ve(){Et=new zg(L),Et.init(),Gt=new Mx(L,Et),Bt=new Rg(L,Et,t,Gt),pt=new yx(L,Et),Bt.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),lt=L.createFramebuffer(),At=L.createFramebuffer(),ct=L.createFramebuffer(),_t=new Vg(L),kt=new rx,Jt=new vx(L,Et,pt,kt,Bt,Gt,_t),P=new Bg(U),S=new Gp(L),Ht=new Ag(L,S),W=new kg(L,S,_t,Ht),Tt=new Wg(L,W,S,Ht,_t),V=new Hg(L,Bt,Jt),Ct=new Cg(kt),Nt=new sx(U,P,Et,Bt,Ht,Ct),re=new wx(U,kt),ie=new ax,gt=new dx(Et),oe=new wg(U,P,pt,Tt,p,l),te=new _x(U,Tt,Bt),Kt=new Ax(L,_t,Bt,pt),Ut=new Eg(L,Et,_t),yt=new Gg(L,Et,_t),_t.programs=Nt.programs,U.capabilities=Bt,U.extensions=Et,U.properties=kt,U.renderLists=ie,U.shadowMap=te,U.state=pt,U.info=_t}b!==hi&&(K=new qg(b,e.width,e.height,a,s,r));let ne=new Nh(U,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let y=Et.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Et.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(y){y===void 0||y===N||(N=y,this.setSize(I,w,!1))},this.getSize=function(y){return y.set(I,w)},this.setSize=function(y,G,Rt=!0){if(ne.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}I=y,w=G,e.width=Math.floor(y*N),e.height=Math.floor(G*N),Rt===!0&&(e.style.width=y+"px",e.style.height=G+"px"),K!==null&&K.setSize(e.width,e.height),this.setViewport(0,0,y,G)},this.getDrawingBufferSize=function(y){return y.set(I*N,w*N).floor()},this.setDrawingBufferSize=function(y,G,Rt){I=y,w=G,N=Rt,e.width=Math.floor(y*Rt),e.height=Math.floor(G*Rt),K!==null&&K.setSize(e.width,e.height),this.setViewport(0,0,y,G)},this.setEffects=function(y){if(b===hi){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let G=0;G<y.length;G++)if(y[G].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}K.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(F)},this.getViewport=function(y){return y.copy(ot)},this.setViewport=function(y,G,Rt,St){y.isVector4?ot.set(y.x,y.y,y.z,y.w):ot.set(y,G,Rt,St),pt.viewport(F.copy(ot).multiplyScalar(ut()).round())},this.getScissor=function(y){return y.copy(nt)},this.setScissor=function(y,G,Rt,St){y.isVector4?nt.set(y.x,y.y,y.z,y.w):nt.set(y,G,Rt,St),pt.scissor(q.copy(nt).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(y){pt.setScissorTest(Mt=y)},this.setOpaqueSort=function(y){k=y},this.setTransparentSort=function(y){ht=y},this.getClearColor=function(y){return y.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(y=!0,G=!0,Rt=!0){let St=0;if(y){let It=!1;if(Vt!==null){let he=Vt.texture.format;It=m.has(he)}if(It){let he=Vt.texture.type,ye=g.has(he),_e=oe.getClearColor(),Te=oe.getClearAlpha(),Ne=_e.r,Oe=_e.g,tn=_e.b;ye?(_[0]=Ne,_[1]=Oe,_[2]=tn,_[3]=Te,L.clearBufferuiv(L.COLOR,0,_)):(R[0]=Ne,R[1]=Oe,R[2]=tn,R[3]=Te,L.clearBufferiv(L.COLOR,0,R))}else St|=L.COLOR_BUFFER_BIT}G&&(St|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Rt&&(St|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),St!==0&&L.clear(St)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),dt=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Fe,!1),e.removeEventListener("webglcontextrestored",Ee,!1),e.removeEventListener("webglcontextcreationerror",be,!1),K!==null&&K.dispose(),oe.dispose(),ie.dispose(),gt.dispose(),Jt.dispose(),kt.dispose(),P.dispose(),Tt.dispose(),W.dispose(),Ht.dispose(),Kt.dispose(),Nt.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",st),ne.removeEventListener("sessionend",Q),J.stop()};function Fe(y){y.preventDefault(),ro("WebGLRenderer: Context Lost."),et=!0}function Ee(){ro("WebGLRenderer: Context Restored."),et=!1;let y=_t.autoReset,G=te.enabled,Rt=te.autoUpdate,St=te.needsUpdate,It=te.type;ve(),_t.autoReset=y,te.enabled=G,te.autoUpdate=Rt,te.needsUpdate=St,te.type=It}function be(y){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Xe(y){let G=y.target;G.removeEventListener("dispose",Xe),gn(G)}function gn(y){Zn(y),kt.remove(y)}function Zn(y){let G=kt.get(y).programs;G!==void 0&&(G.forEach(function(Rt){Nt.releaseProgram(Rt)}),(y.isShaderMaterial||y.isNodeMaterial)&&Nt.releaseShaderCache(y))}this.renderBufferDirect=function(y,G,Rt,St,It,he){G===null&&(G=jt);let ye=It.isMesh&&It.matrixWorld.determinantAffine()<0,_e=xe(y,G,Rt,St,It);pt.setMaterial(St,ye);let Te=Rt.index,Ne=1;if(St.wireframe===!0){if(Te=W.getWireframeAttribute(Rt),Te===void 0)return;Ne=2}let Oe=Rt.drawRange,tn=Rt.attributes.position,De=Oe.start*Ne,Qe=(Oe.start+Oe.count)*Ne;he!==null&&(De=Math.max(De,he.start*Ne),Qe=Math.min(Qe,(he.start+he.count)*Ne)),Te!==null?(De=Math.max(De,0),Qe=Math.min(Qe,Te.count)):tn!=null&&(De=Math.max(De,0),Qe=Math.min(Qe,tn.count));let fn=Qe-De;if(fn<0||fn===1/0)return;Ht.setup(It,St,_e,Rt,Te);let un,xn=Ut;if(Te!==null&&(un=S.get(Te),xn=yt,xn.setIndex(un)),It.isMesh)St.wireframe===!0?(pt.setLineWidth(St.wireframeLinewidth*ut()),xn.setMode(L.LINES)):xn.setMode(L.TRIANGLES);else if(It.isLine){let On=St.linewidth;On===void 0&&(On=1),pt.setLineWidth(On*ut()),It.isLineSegments?xn.setMode(L.LINES):It.isLineLoop?xn.setMode(L.LINE_LOOP):xn.setMode(L.LINE_STRIP)}else It.isPoints?xn.setMode(L.POINTS):It.isSprite&&xn.setMode(L.TRIANGLES);if(It.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))xn.renderMultiDraw(It._multiDrawStarts,It._multiDrawCounts,It._multiDrawCount);else{let On=It._multiDrawStarts,Ce=It._multiDrawCounts,an=It._multiDrawCount,Ze=Te?S.get(Te).bytesPerElement:1,ci=kt.get(St).currentProgram.getUniforms();for(let Cn=0;Cn<an;Cn++)ci.setValue(L,"_gl_DrawID",Cn),xn.render(On[Cn]/Ze,Ce[Cn])}else if(It.isInstancedMesh)xn.renderInstances(De,fn,It.count);else if(Rt.isInstancedBufferGeometry){let On=Rt._maxInstanceCount!==void 0?Rt._maxInstanceCount:1/0,Ce=Math.min(Rt.instanceCount,On);xn.renderInstances(De,fn,Ce)}else xn.render(De,fn)};function us(y,G,Rt,St){dt!==null&&y.isNodeMaterial&&dt.setObject(St,y),Z===!0&&Ct.setState(y,Rt,!1),y.transparent===!0&&y.side===Pe&&y.forceSinglePass===!1?(y.side=Sn,y.needsUpdate=!0,me(y,G,St),y.side=As,y.needsUpdate=!0,me(y,G,St),y.side=Pe):me(y,G,St)}this.compile=function(y,G,Rt=null){Rt===null&&(Rt=y),dt!==null&&dt.renderStart(y,G,Rt),E=gt.get(Rt),E.init(G),A.push(E),Rt.traverseVisible(function(It){It.isLight&&It.layers.test(G.layers)&&(E.pushLight(It),It.castShadow&&E.pushShadow(It))}),y!==Rt&&y.traverseVisible(function(It){It.isLight&&It.layers.test(G.layers)&&(E.pushLight(It),It.castShadow&&E.pushShadow(It))}),E.setupLights(),dt!==null&&dt.updateLights(E.state.lightsArray),Dt=this.localClippingEnabled,Z=Ct.init(this.clippingPlanes,Dt),Z===!0&&Ct.setGlobalState(this.clippingPlanes,G),dt!==null&&te.render(E.state.shadowsArray,Rt,G);let St=new Set;return y.traverse(function(It){if(!(It.isMesh||It.isPoints||It.isLine||It.isSprite))return;let he=It.material;if(he)if(Array.isArray(he))for(let ye=0;ye<he.length;ye++){let _e=he[ye];us(_e,Rt,G,It),St.add(_e)}else us(he,Rt,G,It),St.add(he)}),E=A.pop(),dt!==null&&dt.renderEnd(),St},this.compileAsync=function(y,G,Rt=null){let St=this.compile(y,G,Rt);return new Promise(It=>{function he(){if(St.forEach(function(ye){let Te=kt.get(ye).currentProgram;(Te===void 0||Te.isReady())&&St.delete(ye)}),St.size===0){It(y);return}setTimeout(he,10)}Et.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let z=null;function X(y){z&&z(y)}function st(){J.stop()}function Q(){J.start()}let J=new $f;J.setAnimationLoop(X),typeof self<"u"&&J.setContext(self),this.setAnimationLoop=function(y){z=y,ne.setAnimationLoop(y),y===null?J.stop():J.start()},ne.addEventListener("sessionstart",st),ne.addEventListener("sessionend",Q),this.render=function(y,G){if(G!==void 0&&G.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(et===!0)return;dt!==null&&dt.renderStart(y,G);let Rt=ne.enabled===!0&&ne.isPresenting===!0,St=K!==null&&(Vt===null||Rt)&&K.begin(U,Vt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(K===null||K.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(G),G=ne.getCamera()),y.isScene===!0&&y.onBeforeRender(U,y,G,Vt),E=gt.get(y,A.length),E.init(G),E.state.textureUnits=Jt.getTextureUnits(),A.push(E),wt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ft.setFromArrayCamera(G):tt.setFromProjectionMatrix(wt,yi,G.reversedDepth),Dt=this.localClippingEnabled,Z=Ct.init(this.clippingPlanes,Dt),D=ie.get(y,x.length),D.init(),x.push(D),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let ye=U.xr.getDepthSensingMesh();ye!==null&&Ot(ye,G,-1/0,U.sortObjects)}Ot(y,G,0,U.sortObjects),D.finish(),dt!==null&&dt.updateLights(E.state.lightsArray),U.sortObjects===!0&&D.sort(k,ht),it=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,it&&oe.addToRenderList(D,y),this.info.autoReset===!0&&this.info.reset(),Z===!0&&Ct.beginShadows();let It=E.state.shadowsArray;if(te.render(It,y,G),Z===!0&&Ct.endShadows(),(St&&K.hasRenderPass())===!1){let ye=D.opaque,_e=D.transmissive;if(E.setupLights(),G.isArrayCamera){let Te=G.cameras;if(_e.length>0)for(let Ne=0,Oe=Te.length;Ne<Oe;Ne++){let tn=Te[Ne];vt(ye,_e,y,tn)}it&&oe.render(y);for(let Ne=0,Oe=Te.length;Ne<Oe;Ne++){let tn=Te[Ne];ee(D,y,tn,tn.viewport)}}else _e.length>0&&vt(ye,_e,y,G),it&&oe.render(y),ee(D,y,G)}Vt!==null&&xt===0&&(Jt.updateMultisampleRenderTarget(Vt),Jt.updateRenderTargetMipmap(Vt)),St&&K.end(U),y.isScene===!0&&y.onAfterRender(U,y,G),Ht.resetDefaultState(),j=-1,C=null,A.pop(),A.length>0?(E=A[A.length-1],Jt.setTextureUnits(E.state.textureUnits),Z===!0&&Ct.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?D=x[x.length-1]:D=null,dt!==null&&dt.renderEnd()};function Ot(y,G,Rt,St){if(y.visible===!1)return;if(y.layers.test(G.layers)){if(y.isGroup)Rt=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(G);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let ye=G.isArrayCamera?ft:tt;if(!y.frustumCulled||y.intersectsFrustum(ye)){St&&qt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(wt);let _e=Tt.update(y),Te=y.material;Te.visible&&D.push(y,_e,Te,Rt,qt.z,null,G)}}else if(y.isMesh||y.isLine||y.isPoints){let ye=G.isArrayCamera?ft:tt;if(!y.frustumCulled||y.intersectsFrustum(ye)){let _e=Tt.update(y),Te=y.material;if(St&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),qt.copy(y.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),qt.copy(_e.boundingSphere.center)),qt.applyMatrix4(y.matrixWorld).applyMatrix4(wt)),Array.isArray(Te)){let Ne=_e.groups;for(let Oe=0,tn=Ne.length;Oe<tn;Oe++){let De=Ne[Oe],Qe=Te[De.materialIndex];Qe&&Qe.visible&&D.push(y,_e,Qe,Rt,qt.z,De,G)}}else Te.visible&&D.push(y,_e,Te,Rt,qt.z,null,G)}}}let he=y.children;for(let ye=0,_e=he.length;ye<_e;ye++)Ot(he[ye],G,Rt,St)}function ee(y,G,Rt,St){let{opaque:It,transmissive:he,transparent:ye}=y;E.setupLightsView(Rt),Z===!0&&Ct.setGlobalState(U.clippingPlanes,Rt),St&&pt.viewport(F.copy(St)),It.length>0&&pe(It,G,Rt),he.length>0&&pe(he,G,Rt),ye.length>0&&pe(ye,G,Rt),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function vt(y,G,Rt,St){if((Rt.isScene===!0?Rt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[St.id]===void 0){let De=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[St.id]=new pi(1,1,{generateMipmaps:!0,type:De?Ni:hi,minFilter:Xs,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:on.workingColorSpace})}let he=E.state.transmissionRenderTarget[St.id],ye=St.viewport||F;he.setSize(ye.z*U.transmissionResolutionScale,ye.w*U.transmissionResolutionScale);let _e=U.getRenderTarget(),Te=U.getActiveCubeFace(),Ne=U.getActiveMipmapLevel();U.setRenderTarget(he),U.getClearColor(B),T=U.getClearAlpha(),T<1&&U.setClearColor(16777215,.5),U.clear(),it&&oe.render(Rt);let Oe=U.toneMapping;U.toneMapping=qi;let tn=St.viewport;if(St.viewport!==void 0&&(St.viewport=void 0),E.setupLightsView(St),Z===!0&&Ct.setGlobalState(U.clippingPlanes,St),pe(y,Rt,St),Jt.updateMultisampleRenderTarget(he),Jt.updateRenderTargetMipmap(he),Et.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Qe=0,fn=G.length;Qe<fn;Qe++){let un=G[Qe],{object:xn,geometry:On,material:Ce,group:an}=un;if(Ce.side===Pe&&xn.layers.test(St.layers)){let Ze=Ce.side;Ce.side=Sn,Ce.needsUpdate=!0,Qt(xn,Rt,St,On,Ce,an),Ce.side=Ze,Ce.needsUpdate=!0,De=!0}}De===!0&&(Jt.updateMultisampleRenderTarget(he),Jt.updateRenderTargetMipmap(he))}U.setRenderTarget(_e,Te,Ne),U.setClearColor(B,T),tn!==void 0&&(St.viewport=tn),U.toneMapping=Oe}function pe(y,G,Rt){let St=G.isScene===!0?G.overrideMaterial:null;for(let It=0,he=y.length;It<he;It++){let ye=y[It],{object:_e,geometry:Te,group:Ne}=ye,Oe=ye.material;Oe.allowOverride===!0&&St!==null&&(Oe=St),_e.layers.test(Rt.layers)&&Qt(_e,G,Rt,Te,Oe,Ne)}}function Qt(y,G,Rt,St,It,he){dt!==null&&It.isNodeMaterial&&dt.setObject(y,It),y.onBeforeRender(U,G,Rt,St,It,he),y.modelViewMatrix.multiplyMatrices(Rt.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),It.onBeforeRender(U,G,Rt,St,y,he),It.transparent===!0&&It.side===Pe&&It.forceSinglePass===!1?(It.side=Sn,It.needsUpdate=!0,U.renderBufferDirect(Rt,G,St,It,y,he),It.side=As,It.needsUpdate=!0,U.renderBufferDirect(Rt,G,St,It,y,he),It.side=Pe):U.renderBufferDirect(Rt,G,St,It,y,he),y.onAfterRender(U,G,Rt,St,It,he)}function zt(y){let G=0;for(let Rt of y)Rt.texture!==null&&G++;return G}function me(y,G,Rt){G.isScene!==!0&&(G=jt);let St=kt.get(y),It=E.state.lights,he=E.state.shadowsArray,ye=It.state.version,_e=Nt.getParameters(y,It.state,he,G,Rt,E.state.lightProbeGridArray),Te=Nt.getProgramCacheKey(_e),Ne=St.programs;St.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?G.environment:null,St.fog=G.fog;let Oe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;St.envMap=P.get(y.envMap||St.environment,Oe),St.envMapRotation=St.environment!==null&&y.envMap===null?G.environmentRotation:y.envMapRotation,Ne===void 0&&(y.addEventListener("dispose",Xe),Ne=new Map,St.programs=Ne,St.programVariants=new Map);let tn=Ne.get(Te);if(tn!==void 0){if(St.currentProgram===tn&&St.lightsStateVersion===ye)return se(y,_e),tn}else _e.uniforms=Nt.getUniforms(y),dt!==null&&y.isNodeMaterial&&dt.build(y,Rt,_e),y.onBeforeCompile(_e,U),tn=Nt.acquireProgram(_e,Te),Ne.set(Te,tn),St.uniforms=_e.uniforms;let De=St.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(De.clippingPlanes=Ct.uniform),se(y,_e),St.needsLights=Se(y),St.lightsStateVersion=ye,St.needsLights&&(De.ambientLightColor.value=It.state.ambient,De.sunLights.value=It.state.sun,De.sunLightShadows.value=It.state.sunShadow,De.directionalLights.value=It.state.directional,De.directionalLightShadows.value=It.state.directionalShadow,De.spotLights.value=It.state.spot,De.spotLightShadows.value=It.state.spotShadow,De.rectAreaLights.value=It.state.rectArea,De.ltc_1.value=It.state.rectAreaLTC1,De.ltc_2.value=It.state.rectAreaLTC2,De.pointLights.value=It.state.point,De.pointLightShadows.value=It.state.pointShadow,De.hemisphereLights.value=It.state.hemi,De.sunShadowMatrix.value=It.state.sunShadowMatrix,De.sunShadowCascade.value=It.state.sunShadowCascade,De.directionalShadowMatrix.value=It.state.directionalShadowMatrix,De.spotLightMatrix.value=It.state.spotLightMatrix,De.spotLightMap.value=It.state.spotLightMap,De.pointShadowMatrix.value=It.state.pointShadowMatrix),St.numLightProbeGrids=zt(E.state.lightProbeGridArray),St.currentProgram=tn,St.uniformsList=null,tn}function ge(y,G,Rt,St,It){let he=kt.get(y),ye=he.currentProgram.id+","+St+","+It,_e=he.programVariants.get(ye);return _e===void 0?(_e=me(y,G,Rt),he.programVariants.set(ye,_e)):(he.currentProgram=_e,he.uniformsList=null,he.outputColorSpace=St,he.toneMapping=It),_e}function le(y){if(y.uniformsList===null){let G=y.currentProgram.getUniforms();y.uniformsList=Or.seqWithValue(G.seq,y.uniforms)}return y.uniformsList}function se(y,G){let Rt=kt.get(y);Rt.outputColorSpace=G.outputColorSpace,Rt.batching=G.batching,Rt.batchingColor=G.batchingColor,Rt.instancing=G.instancing,Rt.instancingColor=G.instancingColor,Rt.instancingMorph=G.instancingMorph,Rt.skinning=G.skinning,Rt.morphTargets=G.morphTargets,Rt.morphNormals=G.morphNormals,Rt.morphColors=G.morphColors,Rt.morphTargetsCount=G.morphTargetsCount,Rt.numClippingPlanes=G.numClippingPlanes,Rt.numIntersection=G.numClipIntersection,Rt.vertexAlphas=G.vertexAlphas,Rt.vertexTangents=G.vertexTangents,Rt.toneMapping=G.toneMapping}function xe(y,G,Rt,St,It){G.isScene!==!0&&(G=jt),Jt.resetTextureUnits();let he=G.fog,ye=St.isMeshStandardMaterial||St.isMeshLambertMaterial||St.isMeshPhongMaterial?G.environment:null,_e=Vt===null?U.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:on.workingColorSpace,Te=St.isMeshStandardMaterial||St.isMeshLambertMaterial&&!St.envMap||St.isMeshPhongMaterial&&!St.envMap,Ne=P.get(St.envMap||ye,Te),Oe=St.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,tn=!!Rt.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),De=!!Rt.morphAttributes.position,Qe=!!Rt.morphAttributes.normal,fn=!!Rt.morphAttributes.color,un=qi;St.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(un=U.toneMapping);let xn=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,On=xn!==void 0?xn.length:0,Ce=kt.get(St),an=E.state.lights;if(Z===!0&&(Dt===!0||y!==C)){let _n=y===C&&St.id===j;Ct.setState(St,y,_n)}let Ze=!1,ci=!1;St.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==an.state.version||It.isBatchedMesh&&Ce.batching===!1||!It.isBatchedMesh&&Ce.batching===!0||It.isBatchedMesh&&Ce.batchingColor===!0&&It._colorsTexture===null||It.isBatchedMesh&&Ce.batchingColor===!1&&It._colorsTexture!==null||It.isInstancedMesh&&Ce.instancing===!1||!It.isInstancedMesh&&Ce.instancing===!0||It.isSkinnedMesh&&Ce.skinning===!1||!It.isSkinnedMesh&&Ce.skinning===!0||It.isInstancedMesh&&Ce.instancingColor===!0&&It.instanceColor===null||It.isInstancedMesh&&Ce.instancingColor===!1&&It.instanceColor!==null||It.isInstancedMesh&&Ce.instancingMorph===!0&&It.morphTexture===null||It.isInstancedMesh&&Ce.instancingMorph===!1&&It.morphTexture!==null||Ce.envMap!==Ne||St.fog===!0&&Ce.fog!==he||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Ct.numPlanes||Ce.numIntersection!==Ct.numIntersection)||Ce.vertexAlphas!==Oe||Ce.vertexTangents!==tn||Ce.morphTargets!==De||Ce.morphNormals!==Qe||Ce.morphColors!==fn||Ce.morphTargetsCount!==On||Ce.numLightProbeGrids!==zt(E.state.lightProbeGridArray)?Ze=!0:(Ce.outputColorSpace!==_e||Ce.toneMapping!==un)&&(ci=!0):(Ze=!0,Ce.__version=St.version);let Cn=Ce.currentProgram;(Ze===!0||ci===!0)&&(Cn=ci===!0?ge(St,G,It,_e,un):me(St,G,It),dt&&St.isNodeMaterial&&dt.onUpdateProgram(St,Cn,Ce));let wi=!1,Jn=!1,Oi=!1,rn=Cn.getUniforms(),In=Ce.uniforms;if(pt.useProgram(Cn.program)&&(wi=!0,Jn=!0,Oi=!0),St.id!==j&&(j=St.id,Jn=!0),wi||C!==y){pt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),rn.setValue(L,"projectionMatrix",y.projectionMatrix),rn.setValue(L,"viewMatrix",y.matrixWorldInverse);let Pn=rn.map.cameraPosition;Pn!==void 0&&Pn.setValue(L,Yt.setFromMatrixPosition(y.matrixWorld)),Bt.logarithmicDepthBuffer&&rn.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&rn.setValue(L,"isOrthographic",y.isOrthographicCamera===!0),C!==y&&(C=y,Jn=!0,Oi=!0)}if(Ce.needsLights&&(an.state.sunShadowMap.length>0&&rn.setValue(L,"sunShadowMap",an.state.sunShadowMap,Jt),an.state.directionalShadowMap.length>0&&rn.setValue(L,"directionalShadowMap",an.state.directionalShadowMap,Jt),an.state.spotShadowMap.length>0&&rn.setValue(L,"spotShadowMap",an.state.spotShadowMap,Jt),an.state.pointShadowMap.length>0&&rn.setValue(L,"pointShadowMap",an.state.pointShadowMap,Jt)),It.isSkinnedMesh){rn.setOptional(L,It,"bindMatrix"),rn.setOptional(L,It,"bindMatrixInverse");let _n=It.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),rn.setValue(L,"boneTexture",_n.boneTexture,Jt))}It.isBatchedMesh&&(rn.setOptional(L,It,"batchingTexture"),rn.setValue(L,"batchingTexture",It._matricesTexture,Jt),rn.setOptional(L,It,"batchingIdTexture"),rn.setValue(L,"batchingIdTexture",It._indirectTexture,Jt),rn.setOptional(L,It,"batchingColorTexture"),It._colorsTexture!==null&&rn.setValue(L,"batchingColorTexture",It._colorsTexture,Jt));let Xn=Rt.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&V.update(It,Rt,Cn),(Jn||Ce.receiveShadow!==It.receiveShadow)&&(Ce.receiveShadow=It.receiveShadow,rn.setValue(L,"receiveShadow",It.receiveShadow)),(St.isMeshStandardMaterial||St.isMeshLambertMaterial||St.isMeshPhongMaterial)&&St.envMap===null&&G.environment!==null&&(In.envMapIntensity.value=G.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=Rx()),Jn){if(rn.setValue(L,"toneMappingExposure",U.toneMappingExposure),Ce.needsLights&&fe(In,Oi),he&&St.fog===!0&&re.refreshFogUniforms(In,he),re.refreshMaterialUniforms(In,St,N,w,E.state.transmissionRenderTarget[y.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let _n=M,Pn=0;for(let Hn of E.state.lightProbeGridArray)Hn.texture!==null&&(_n.textures[Pn]=Hn.texture,_n.min[Pn]=Hn.boundingBox.min,_n.max[Pn]=Hn.boundingBox.max,_n.resolution[Pn]=Hn.resolution,_n.intensity[Pn]=Hn.intensity,Pn++);for(let Hn in _n)_n[Hn].length=Pn;In.probesSH.value=_n.textures,In.probesMin.value=_n.min,In.probesMax.value=_n.max,In.probesResolution.value=_n.resolution,In.probesIntensity.value=_n.intensity}Or.upload(L,le(Ce),In,Jt)}if(St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&(Or.upload(L,le(Ce),In,Jt),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&rn.setValue(L,"center",It.center),rn.setValue(L,"modelViewMatrix",It.modelViewMatrix),rn.setValue(L,"normalMatrix",It.normalMatrix),rn.setValue(L,"modelMatrix",It.matrixWorld),St.uniformsGroups!==void 0){let _n=St.uniformsGroups;for(let Pn=0,Hn=_n.length;Pn<Hn;Pn++){let fs=_n[Pn];Kt.update(fs,Cn),Kt.bind(fs,Cn)}}return Cn}function fe(y,G){y.ambientLightColor.needsUpdate=G,y.sunLights.needsUpdate=G,y.sunLightShadows.needsUpdate=G,y.directionalLights.needsUpdate=G,y.directionalLightShadows.needsUpdate=G,y.pointLights.needsUpdate=G,y.pointLightShadows.needsUpdate=G,y.spotLights.needsUpdate=G,y.spotLightShadows.needsUpdate=G,y.rectAreaLights.needsUpdate=G,y.hemisphereLights.needsUpdate=G}function Se(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return bt},this.getActiveMipmapLevel=function(){return xt},this.getRenderTarget=function(){return Vt},this.setRenderTargetTextures=function(y,G,Rt){let St=kt.get(y);St.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,St.__autoAllocateDepthBuffer===!1&&(St.__useRenderToTexture=!1),kt.get(y.texture).__webglTexture=G,kt.get(y.depthTexture).__webglTexture=St.__autoAllocateDepthBuffer?void 0:Rt,St.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,G){let Rt=kt.get(y);Rt.__webglFramebuffer=G,Rt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(y,G=0,Rt=0){Vt=y,bt=G,xt=Rt;let St=null,It=!1,he=!1;if(y){let _e=kt.get(y);if(_e.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(L.FRAMEBUFFER,_e.__webglFramebuffer),F.copy(y.viewport),q.copy(y.scissor),$=y.scissorTest,pt.viewport(F),pt.scissor(q),pt.setScissorTest($),j=-1;return}else if(_e.__webglFramebuffer===void 0)Jt.setupRenderTarget(y);else if(_e.__hasExternalTextures)Jt.rebindTextures(y,kt.get(y.texture).__webglTexture,kt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Oe=y.depthTexture;if(_e.__boundDepthTexture!==Oe){if(Oe!==null&&kt.has(Oe)&&(y.width!==Oe.image.width||y.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(y)}}let Te=y.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(he=!0);let Ne=kt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ne[G])?St=Ne[G][Rt]:St=Ne[G],It=!0):y.samples>0&&Jt.useMultisampledRTT(y)===!1?St=kt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ne)?St=Ne[Rt]:St=Ne,F.copy(y.viewport),q.copy(y.scissor),$=y.scissorTest}else F.copy(ot).multiplyScalar(N).round(),q.copy(nt).multiplyScalar(N).round(),$=Mt;if(Rt!==0&&(St=lt),pt.bindFramebuffer(L.FRAMEBUFFER,St)&&pt.drawBuffers(y,St),pt.viewport(F),pt.scissor(q),pt.setScissorTest($),It){let _e=kt.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+G,_e.__webglTexture,Rt)}else if(he){let _e=G;for(let Te=0;Te<y.textures.length;Te++){let Ne=kt.get(y.textures[Te]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Te,Ne.__webglTexture,Rt,_e)}}else if(y!==null&&Rt!==0){let _e=kt.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_e.__webglTexture,Rt)}j=-1};function Ye(y){let G=kt.get(y);return(G.__readFormat!==y.format||G.__readType!==y.type)&&(G.__readFormat=y.format,G.__readType=y.type,G.__formatReadable=Bt.textureFormatReadable(y.format),G.__typeReadable=Bt.textureTypeReadable(y.type)),G}this.readRenderTargetPixels=function(y,G,Rt,St,It,he,ye,_e=0){if(!(y&&y.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=kt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Array.isArray(Te)&&(Te=Te[0]),Te){let Ne=pt.getBoundFramebuffer(L.READ_FRAMEBUFFER);pt.bindFramebuffer(L.READ_FRAMEBUFFER,Te);try{let Oe=y.textures[_e],tn=Oe.format,De=Oe.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_e);let Qe=Ye(Oe);if(Qe.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=y.width-St&&Rt>=0&&Rt<=y.height-It&&L.readPixels(G,Rt,St,It,Gt.convert(tn),Gt.convert(De),he)}finally{pt.bindFramebuffer(L.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(y,G,Rt,St,It,he,ye,_e=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=kt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Array.isArray(Te)&&(Te=Te[0]),Te)if(G>=0&&G<=y.width-St&&Rt>=0&&Rt<=y.height-It){let Ne=pt.getBoundFramebuffer(L.READ_FRAMEBUFFER);pt.bindFramebuffer(L.READ_FRAMEBUFFER,Te);let Oe=y.textures[_e],tn=Oe.format,De=Oe.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_e);let Qe=Ye(Oe);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fn=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,fn),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),L.readPixels(G,Rt,St,It,Gt.convert(tn),Gt.convert(De),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(L.READ_FRAMEBUFFER,Ne);let un=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await gf(L,un,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,fn),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(fn),L.deleteSync(un),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,G=null,Rt=0){let St=Math.pow(2,-Rt),It=Math.floor(y.image.width*St),he=Math.floor(y.image.height*St),ye=G!==null?G.x:0,_e=G!==null?G.y:0;Jt.setTexture2D(y,0),pt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Rt,0,0,ye,_e,It,he),pt.unbindTexture()},this.copyTextureToTexture=function(y,G,Rt=null,St=null,It=0,he=0){let ye,_e,Te,Ne,Oe,tn,De,Qe,fn,un=y.isCompressedTexture?y.mipmaps[he]:y.image;if(Rt!==null)ye=Rt.max.x-Rt.min.x,_e=Rt.max.y-Rt.min.y,Te=Rt.isBox3?Rt.max.z-Rt.min.z:1,Ne=Rt.min.x,Oe=Rt.min.y,tn=Rt.isBox3?Rt.min.z:0;else{let rn=Math.pow(2,-It);ye=Math.floor(y.width*rn),_e=Math.floor(y.height*rn),y.isDataArrayTexture?Te=un.depth:y.isData3DTexture?Te=Math.floor(un.depth*rn):Te=1,Ne=0,Oe=0,tn=0}St!==null?(De=St.x,Qe=St.y,fn=St.z):(De=0,Qe=0,fn=0);let xn=Gt.convert(G.format),On=Gt.convert(G.type),Ce;G.isData3DTexture?(Jt.setTexture3D(G,0),Ce=L.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Jt.setTexture2DArray(G,0),Ce=L.TEXTURE_2D_ARRAY):(Jt.setTexture2D(G,0),Ce=L.TEXTURE_2D),pt.activeTexture(L.TEXTURE0),pt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),pt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),pt.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment);let an=pt.getParameter(L.UNPACK_ROW_LENGTH),Ze=pt.getParameter(L.UNPACK_IMAGE_HEIGHT),ci=pt.getParameter(L.UNPACK_SKIP_PIXELS),Cn=pt.getParameter(L.UNPACK_SKIP_ROWS),wi=pt.getParameter(L.UNPACK_SKIP_IMAGES);pt.pixelStorei(L.UNPACK_ROW_LENGTH,un.width),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,un.height),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,Ne),pt.pixelStorei(L.UNPACK_SKIP_ROWS,Oe),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,tn);let Jn=y.isDataArrayTexture||y.isData3DTexture,Oi=G.isDataArrayTexture||G.isData3DTexture;if(y.isDepthTexture){let rn=kt.get(y),In=kt.get(G),Xn=kt.get(rn.__renderTarget),_n=kt.get(In.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,Xn.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,_n.__webglFramebuffer);for(let Pn=0;Pn<Te;Pn++)Jn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.get(y).__webglTexture,It,tn+Pn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.get(G).__webglTexture,he,fn+Pn)),L.blitFramebuffer(Ne,Oe,Ne+ye,Oe+_e,De,Qe,De+ye,Qe+_e,L.DEPTH_BUFFER_BIT,L.NEAREST);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(It!==0||y.isRenderTargetTexture||kt.has(y)){let rn=kt.get(y),In=kt.get(G);pt.bindFramebuffer(L.READ_FRAMEBUFFER,At),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ct);for(let Xn=0;Xn<Te;Xn++)Jn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rn.__webglTexture,It,tn+Xn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rn.__webglTexture,It),Oi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,In.__webglTexture,he,fn+Xn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,In.__webglTexture,he),It!==0?L.blitFramebuffer(Ne,Oe,Ne+ye,Oe+_e,De,Qe,De+ye,Qe+_e,L.COLOR_BUFFER_BIT,L.NEAREST):Oi?L.copyTexSubImage3D(Ce,he,De,Qe,fn+Xn,Ne,Oe,ye,_e):L.copyTexSubImage2D(Ce,he,De,Qe,Ne,Oe,ye,_e);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Oi?y.isDataTexture||y.isData3DTexture?L.texSubImage3D(Ce,he,De,Qe,fn,ye,_e,Te,xn,On,un.data):G.isCompressedArrayTexture?L.compressedTexSubImage3D(Ce,he,De,Qe,fn,un.width,un.height,Te,xn,un.data):L.texSubImage3D(Ce,he,De,Qe,fn,ye,_e,Te,xn,On,un):y.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,he,De,Qe,ye,_e,xn,On,un.data):y.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,he,De,Qe,un.width,un.height,xn,un.data):L.texSubImage2D(L.TEXTURE_2D,he,De,Qe,ye,_e,xn,On,un);pt.pixelStorei(L.UNPACK_ROW_LENGTH,an),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ze),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,ci),pt.pixelStorei(L.UNPACK_SKIP_ROWS,Cn),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,wi),he===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&L.generateMipmap(Ce),pt.unbindTexture()},this.initRenderTarget=function(y){kt.get(y).__webglFramebuffer===void 0&&Jt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Jt.setTextureCube(y,0):y.isData3DTexture?Jt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Jt.setTexture2DArray(y,0):Jt.setTexture2D(y,0),pt.unbindTexture()},this.resetState=function(){bt=0,xt=0,Vt=null,pt.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=on._getDrawingBufferColorSpace(t),e.unpackColorSpace=on._getUnpackColorSpace()}};function oc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new hn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=ad(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let b=0;b<o[h].length;++b)d.push(o[h][b][u]);let p=ad(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function ad(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?ai:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new wn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let b=h.getComponent(u,p);a.setComponent(u+f,p,b)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Cx=new Float64Array(1),zv=new Int32Array(Cx.buffer);var Si=Math.PI/180,jn=Math.SQRT1_2,ti=200,Rn=(i,t,e=0)=>new rt(i,e,-t),Un=(i,t,e)=>i+(t-i)*e,Ps=(i,t,e)=>Math.max(t,Math.min(e,i)),Uh=(i,t,e)=>{let n=Ps((i-t)/(e-t),0,1);return n*n*(3-2*n)},Zo=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n};function kr(i,t,e=0){let n=[["#121d10","#1f3119","#2f4724","#42602f","#587a3d"],["#111c12","#1c2f1c","#2a4327","#3b5a32","#4f713e"],["#161f10","#27381a","#3a5025","#516a31","#6a823f"]][e%3];return i(448,576,(s,r,o)=>{s.clearRect(0,0,r,o);let a=r/2,l=o*.03,c=o*(.62+t()*.1);s.lineCap="round";let h=(u,d,p,b,m)=>{s.strokeStyle="#4c463e",s.lineWidth=m,s.beginPath(),s.moveTo(u,d),s.quadraticCurveTo(Un(u,p,.25),Un(d,b,.6),p,b),s.stroke()};h(a,o,a+(t()-.5)*14,o*.4,15);for(let u=0;u<7;u++)h(a,o*(.72-u*.04),a+(u%2?1:-1)*r*(.14+t()*.22),o*(.5-t()*.22),6);let f=[];for(let u=0;u<34;u++){let d=t(),p=Un(l+34,c,d),b=r*.5*Math.sin(Math.PI*Ps(.24+d*.66,0,1))**.7-34,m=a+(t()*2-1)*Math.max(8,b),g=26+t()*28;f.push([m,p,g])}f.sort((u,d)=>d[1]-u[1]);for(let[u,d,p]of f)for(let b=0;b<230;b++){let m=t()*6.283,g=Math.sqrt(t())*p,_=Math.cos(m)*g,R=Math.sin(m)*g*.8,M=(-_*.5-R)/p*.5+.4+(1-d/o)*.2+(t()-.5)*.34;s.fillStyle=n[Ps(Math.floor(M*5),0,4)],s.fillRect(u+_,d+R,1.6+t()*3,1.4+t()*2.6)}s.globalCompositeOperation="destination-out";for(let u=0;u<40;u++)s.beginPath(),s.ellipse(t()*r,Un(l,c,t()),1.5+t()*4,1.5+t()*3,0,0,7),s.fill();s.globalCompositeOperation="source-over"})}function Zs(i,t,e=1){return i(384,768,(n,s,r)=>{n.clearRect(0,0,s,r);let o=s/2,a=r*(e?.74:.56);n.lineCap="round";let l=n.createLinearGradient(o-8,0,o+8,0);l.addColorStop(0,"#6b6054"),l.addColorStop(1,"#38302a"),n.fillStyle=l,n.beginPath(),n.moveTo(o-9,r),n.lineTo(o-1.5,r*.03),n.lineTo(o+1.5,r*.03),n.lineTo(o+9,r),n.fill(),n.strokeStyle="#55493f";for(let h=0;h<9;h++){let f=Un(a,r*.93,t()),u=t()<.5?-1:1;n.lineWidth=2,n.beginPath(),n.moveTo(o,f),n.lineTo(o+u*(10+t()*34),f-3+t()*10),n.stroke()}let c=[];for(let h=a;h>r*.035;h-=r*(.017+t()*.03)){let f=1-h/a,u=s*.47*Math.min(1,.26+1.25*(1-f))*(f<.16?.72:1);for(let d of[-1,1]){if(t()<.17)continue;let p=u*(.32+t()**.8*.68),b=p*(.04+t()*.34),m=t()*16-8,g=_=>[o+d*_*p,h+m*_+_*8-_*_*b];n.strokeStyle="#40372f",n.lineWidth=3.4*(1-f*.6),n.beginPath(),n.moveTo(o,h);for(let _=.25;_<=1;_+=.25)n.lineTo(...g(_));n.stroke();for(let _=.16;_<=1;_+=6.5/p){let[R,M]=g(_);c.push([R,M,6+7*Math.sin(Math.PI*Math.min(1,_*.9+.08))])}}c.push([o,h-3,8])}for(let[h,f,u]of c)for(let d=0;d<30;d++){let p=(t()*2-1)*u*1.35,b=(t()*1.1-.8)*u*.8,m=.42-b/u*.5+(t()-.5)*.4-p/u*.08,g=-Math.PI/2+(t()-.5)*1.9;n.strokeStyle=["#13211a","#1e3323","#2b472d","#3b5c39","#527650"][Ps(Math.floor(m*5),0,4)],n.lineWidth=1.5,n.beginPath(),n.moveTo(h+p,f+b),n.lineTo(h+p+Math.cos(g)*6.5,f+b+Math.sin(g)*6.5),n.stroke()}})}function Js(i,t,e,n=.2){return i(192,192,(s,r)=>{s.clearRect(0,0,r,r);let o=Array.from({length:13},()=>1-t()*n),a=l=>{let c=(l/6.2832%1+1)%1*13,h=Math.floor(c);return Un(o[h],o[(h+1)%13],c-h)};for(let l=0;l<5200;l++){let c=t()*6.2832,h=Math.sqrt(t()),f=h*r*.48*a(c),u=Math.sin(c*5+h*7)*.16+Math.cos(c*3-h*11)*.13,d=.56-h*.28+u+Math.cos(c+2.3)*h*.16+(t()-.5)*.3;s.fillStyle=e[Ps(Math.floor(d*5),0,4)],s.fillRect(r/2+Math.cos(c)*f,r/2+Math.sin(c)*f,2+t()*3,2+t()*3)}})}function Fh(i,t,e=62){let n=[[0,0]],s=(o,a)=>[Math.sin(a*Si)*o,Math.cos(a*Si)*o];for(let o of[t*.35,t*.65,t*.98])for(let a=-45;a<=45;a+=7.5)n.push(s(o,a));for(let o of[-1,1])n.push([o*e,26],[o*40,6]);let r=(o,a,l)=>{let c=o.x,h=-o.z,f=Math.atan2(a.x-c,-a.z-h),u=n.map(([p,b])=>[Math.atan2(p-c,b-h),Math.hypot(p-c,b-h)]),d=(p,b)=>Math.abs(((p-b)/Si+540)%360-180);return l.map(([p,b,m])=>{let g=p.x-c,_=-p.z-h,R=Math.hypot(g,_),M=Math.atan2(g,_);if(R<120&&d(M,f)<85||R<b*.9)return!0;let D=Math.atan(b*.5/R)/Si+1.5;return u.some(([E,x])=>R<x&&d(M,E)<D&&o.y*(1-R/x)<p.y+m*.97)})};return o=>{let a=null;return l=>l?r(l.E,l.A,o):a??=i.map(([c,h])=>r(c,h,o)).reduce((c,h)=>c.map((f,u)=>f||h[u]))}}function ld({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,people:a,by:l,many:c,put:h,run:f,link:u,pipe:d,box:p,offOf:b,alongOf:m,later:g,woods:_,cross:R,flagpole:M}){let D=(it,ut={})=>n(it,{side:Pe,...ut}),E=(it,ut)=>[(it-ut)*jn,(it+ut)*jn],x=(it,ut)=>E((945-ut)*.2404,(1012-it)*.2404),A=(it,ut)=>E((1166-ut)*.961,(572-it)*.961),K=(it,ut)=>-10.5*Uh(b(-1,it,ut),41,70)*(1-Uh(m(-1,it,ut),215,290))*(1-Uh(-m(-1,it,ut),16,54)),U=(it,ut,L=0)=>Rn(it,ut,L+K(it,ut)),et=(it,ut)=>[(-112-ut-it)*jn,(-88-ut+it)*jn],dt=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]].map(it=>et(...it)),lt=[[400,-306],[450,-309],[510,-319],[580,-338]].map(it=>et(...it)),At=[[130,690],[195,705],[172,800],[160,900],[160,1045],[135,1045],[95,960],[75,850],[105,760]].map(it=>x(...it)),ct=[[1075,235],[1105,235],[1130,420],[1150,520],[1140,620],[1118,560],[1092,400]].map(it=>x(...it)),bt=(it,ut,L,Ft,Et)=>{let Bt=[];for(let[pt,_t,kt]of[[L-Et,ut+Et,-90],[L-Et,Ft-Et,0],[it+Et,Ft-Et,90],[it+Et,ut+Et,180]])for(let Jt=0;Jt<=8;Jt++){let P=(kt+Jt*11.25)*Si;Bt.push(A(pt+Math.cos(P)*Et,_t+Math.sin(P)*Et))}return Bt},xt=bt(630,852,1030,1256,74),Vt=bt(648,874,1012,1238,58),j=[[1058,770],[1070,860],[1088,960],[1112,1040],[1160,1120]].map(it=>A(...it)),C=(it,ut)=>A(992-ut/.961,1039-it/.961),F=[A(772,1259.5),...bt(626.5,848.5,1033.5,1259.5,77).slice(18),A(802,848.5)],q=[18.2,-56.8],$=(()=>{let it=(ut,L)=>{let Ft=[];for(let Et=1;Et<ut.length;Et++){let[Bt,pt]=[ut[Et-1],ut[Et]],_t=Math.ceil(Math.hypot(pt[0]-Bt[0],pt[1]-Bt[1])*4);Ft.push(Bt);for(let kt=0;kt<=_t;kt++){let Jt=[Un(Bt[0],pt[0],kt/_t),Un(Bt[1],pt[1],kt/_t)];if(Math.hypot(Jt[0]-q[0],Jt[1]-q[1])<L)return Ft.push(Jt),Ft}}return Ft};return[it(F,5),it([...F].reverse(),5)]})(),B=[[70,112,21,10,.3],[118,128,25,10,-.2],[16,138,18,9,.5],[172,108,15,7,.1],[92,164,22,10,-.4],[140,176,16,8,.2]].map(([it,ut,L,Ft,Et])=>{let[Bt,pt]=[-(it+ut)*jn,(it-ut)*jn];return{x:Bt,y:pt,r:L,q:Ft,t:Et}}),T=(it,ut=-45,L=45,Ft=30)=>Array.from({length:Ft+1},(Et,Bt)=>t(it,Un(ut,L,Bt/Ft)));{let Ft=r(2048,2048,(_t,kt)=>{let Jt=kt/1100,P=(gt,Ct)=>[(gt- -550)*Jt,kt-(Ct- -430)*Jt],S=gt=>{_t.beginPath(),gt.forEach((Ct,te)=>_t[te?"lineTo":"moveTo"](...P(...Ct))),_t.closePath()},W=(gt,Ct,te=0)=>{if(S(gt),_t.fillStyle=Ct,_t.fill(),te){_t.strokeStyle=Ct,_t.lineJoin="round";for(let[oe,V]of[[1,.5],[2,.25]])_t.globalAlpha=V,_t.lineWidth=te*oe*Jt,_t.stroke();_t.globalAlpha=1}},Tt=(gt,Ct,te,oe,V,Ut,yt,Gt,Ht)=>{for(let Kt=0;Kt<gt;Kt++){let ve=Un(oe,Ut,o()),ne=Un(V,yt,o());if(Ht&&!Ht(ve,ne))continue;let[Fe,Ee]=P(ve,ne);_t.globalAlpha=te*(.4+o()*.6),_t.fillStyle=Ct[Math.floor(o()*Ct.length)],_t.fillRect(Fe,Ee,(.5+o()*Gt)*Jt,(.5+o()*Gt*.7)*Jt)}_t.globalAlpha=1},Nt=(gt,Ct,te)=>{_t.strokeStyle=Ct,_t.lineWidth=te*Jt,_t.lineCap=_t.lineJoin="round",_t.beginPath(),gt.forEach((oe,V)=>_t[V?"lineTo":"moveTo"](...P(...oe))),_t.stroke()};_t.fillStyle="#465026",_t.fillRect(0,0,kt,kt),Tt(42e3,["#5c6c30","#39441f","#665b38","#4f6330","#75654180"],.6,-550,-430,550,670,3);for(let gt of B){let[Ct,te]=P(gt.x,gt.y);_t.save(),_t.translate(Ct,te),_t.rotate(gt.t);for(let[oe,V]of[[1.5,"rgba(58,48,28,.7)"],[1.22,"rgba(40,40,24,.9)"],[1,"#39453f"],[.8,"#4c5d5c"]])_t.beginPath(),_t.ellipse(0,0,gt.r*oe*Jt,gt.q*oe*Jt,0,0,7),_t.fillStyle=V,_t.fill();_t.restore()}let re=(gt,Ct)=>Ct.map(([te,oe])=>[gt*(te+gt*gt*oe)*jn,(te-oe)*jn]);W([...re(-1,[[24,40],[70,40],[ti,26]]),...T(ti+13),...re(1,[[ti,52],[100,42],[24,38]]),[0,0]],"#566d2e",3),Tt(5e3,["#6d8038","#475c26","#7b7a45"],.4,-190,-20,210,230,2,(gt,Ct)=>Math.hypot(gt,Ct)<230&&Ct>8),W([...re(-1,[[52,21],[52,37],[20,41],[-14,38]]),[-24,-55],[22,-55],...re(1,[[-14,38],[20,42],[50,38],[50,27]]),[0,-10]],"#8b8272",6),Tt(3600,["#a69c8a","#6f6757","#7c7a5a","#978b76"],.5,-80,-60,80,20,1.6,(gt,Ct)=>b(1,gt,Ct)>24&&b(1,gt,Ct)<44&&gt>0||b(-1,gt,Ct)>21&&b(-1,gt,Ct)<42&&gt<0||Ct<-20&&Math.abs(gt)<26),Nt([[6,-50],q,[23,-61]],"#8b8272",11),Nt([[8,-51],q,[23,-61]],"#968c7a",6),W(xt,"#4d4a48"),W(Vt,"#587530"),Tt(5e3,["#6f8a40","#4d6a2c","#7d8748"],.35,40,-300,420,330,4,(gt,Ct)=>Zo(Vt,gt,Ct));for(let gt of[[-207,207],[181,181]])Nt([C(Math.sign(gt[0])*60,60),C(...gt)],"#f1eee2",.9);Nt(j,"#b3a78f",25),Nt(j,"#77756f",15),Nt([[430,268],[560,150],[650,98],[760,62],[900,46],[1120,66]].map(gt=>x(...gt)),"#8f8a5c",11);let ie="#a89b82";Nt(lt,"#8f8571",33),Nt(lt,"#a0978a",25),W(dt,"#978d7b",4);{let gt=dt.map(V=>V[0]),Ct=dt.map(V=>V[1]),te=[Math.min(...gt),Math.min(...Ct),Math.max(...gt),Math.max(...Ct)],oe=(V,Ut)=>Zo(dt,V,Ut);_t.save(),S(dt),_t.clip();for(let V=0;V<90;V++){let[Ut,yt]=P(Un(te[0],te[2],o()),Un(te[1],te[3],o())),Gt=(7+o()*20)*Jt,Ht=_t.createRadialGradient(Ut,yt,0,Ut,yt,Gt),Kt=V%3?"124,108,84":"186,177,162";Ht.addColorStop(0,`rgba(${Kt},.34)`),Ht.addColorStop(1,`rgba(${Kt},0)`),_t.fillStyle=Ht,_t.fillRect(Ut-Gt,yt-Gt,Gt*2,Gt*2)}for(let V of[-9,-3.6,2.2,7.6])Nt([[430,-304+V*.6],[300,-300+V],[215,-292+V],[212+V,-262],[208+V,-220],[214+V,-186]].map(Ut=>et(...Ut)),"rgba(196,188,174,.17)",3.4);_t.restore(),Tt(15e3,["#c9c1b2","#6c6354","#857a68","#b3a998","#554e42"],.5,...te,1.3,oe),Tt(700,["#5f6b34","#77803f"],.5,...te,3,(V,Ut)=>oe(V,Ut)&&!oe(V+7,Ut)|!oe(V-7,Ut)|!oe(V,Ut+7)|!oe(V,Ut-7))}W(At,ie,3),W(ct,"#b09f7f",2.5);for(let gt of[At,ct]){let Ct=gt.map(oe=>oe[0]),te=gt.map(oe=>oe[1]);Tt(2600,["#d9cdb3","#8d8068","#a5977b","#75705f"],.5,Math.min(...Ct),Math.min(...te),Math.max(...Ct),Math.max(...te),1.6,(oe,V)=>Zo(gt,oe,V))}});Ft.anisotropy=8;let Et=150,Bt=new En(1100,1100,Et,Et);Bt.rotateX(-Math.PI/2);let pt=Bt.attributes.position;for(let _t=0;_t<pt.count;_t++){let kt=pt.getX(_t)+-550+550,Jt=-pt.getZ(_t)+-430+1100/2,P=U(kt,Jt,-.25);pt.setXYZ(_t,P.x,P.y,P.z)}Bt.computeVertexNormals(),e(Bt,new Ke({map:Ft,roughness:1}),!1)}{let it=B.map(L=>[U(L.x,L.y,.02),L.r*.97,1,L.q*.97,L.t]),ut=new ls(1,28);ut.rotateX(-Math.PI/2),c(ut,n("#56696b",{roughness:.12,metalness:.55}),it)}{let ut=4.452173913043478,L=r(1024,1024,(W,Tt)=>{let Nt=(Ut,yt)=>[(Ut+115)*ut,Tt-(yt+34)*ut],re=(Ut,yt,Gt,Ht)=>{W.beginPath(),W.arc(...Nt(Ut,yt),Gt*ut,0,7),W.fillStyle=Ht,W.fill()},ie=(Ut,yt,Gt)=>{W.strokeStyle=yt,W.lineWidth=Gt*ut,W.lineCap=W.lineJoin="round",W.beginPath(),Ut.forEach((Ht,Kt)=>W[Kt?"lineTo":"moveTo"](...Nt(...Ht))),W.stroke()},gt="#a08c6e",Ct="#5b7932",oe=11,V=()=>(oe=oe*16807%2147483647)/2147483647;W.clearRect(0,0,Tt,Tt),W.save(),W.beginPath();for(let[Ut,yt]of[[0,-6],[104,98],[104,180],[-104,180],[-104,98]].entries())W[Ut?"lineTo":"moveTo"](...Nt(...yt));W.closePath(),W.clip(),re(0,60.5,91,gt),W.restore(),re(0,0,13,gt),W.save(),W.beginPath();for(let[Ut,yt]of[[0,5],[63.6-5,63.6],[0,2*63.6-5],[5-63.6,63.6]].entries())W[Ut?"lineTo":"moveTo"](...Nt(...yt));W.closePath(),W.fillStyle=Ct,W.fill(),W.clip();for(let Ut of[[0,0],[63.6,63.6],[0,2*63.6],[-63.6,63.6]])re(...Ut,13,gt);W.restore(),re(0,60.5,9,gt),W.globalCompositeOperation="source-atop";for(let Ut=0;Ut<15e3;Ut++)W.fillStyle=["#c0ad8c","#7f6d52","#6f8a40","#4d6a2c"][Ut%4],W.globalAlpha=.1+V()*.16,W.fillRect(V()*Tt,V()*Tt,1+V()*4,1+V()*3);W.globalAlpha=1,W.globalCompositeOperation="source-over";for(let Ut of[-1,1])ie([[Ut*4.5,4.5],[Ut*90,90]],"#f4f1e6",.6),W.strokeStyle="#f4f1e6",W.lineWidth=.4*ut,W.strokeRect(...Nt(Ut>0?1.4:-5.4,3),4*ut,6*ut)});L.anisotropy=8;let Ft=(W,Tt,Nt)=>Rn(...C(W,Tt),Nt),Et=e(s([[Ft(-115,-34,-.12),Ft(115,-34,-.12),Ft(115,196,-.12),Ft(-115,196,-.12)]],()=>[0,0,1,1]),new Ke({map:L,roughness:1,transparent:!0,side:Pe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),!1);Et.renderOrder=-1;let Bt=n("#f6f4ee"),pt=(W,Tt)=>-Math.atan2(Tt.z-W.z,Tt.x-W.x),_t=pt(Ft(0,0,0),Ft(9,9,0));for(let W of[[63.6,63.6],[0,127.3],[-63.6,63.6]])h(Ft(...W,.1),1.4,.3,1.4,_t,Bt);h(Ft(0,.7,-.02),1.4,.1,1.4,_t-Math.PI/4,Bt),h(Ft(0,60.5,.35),2,.12,.5,_t-Math.PI/4,Bt);let kt=n("#c9c6bd"),Jt=n("#8f7a5c"),P=[],S=(W,Tt,Nt,re)=>Ft(W*(Tt+Nt)*jn,(Tt-Nt)*jn,re);for(let W of[-1,1]){let Tt=pt(S(W,0,0,0),S(W,9,0,0));h(S(W,54,29,0),33,.5,8,Tt,kt),h(S(W,54,31,1.75),27,.2,1.3,Tt,Jt),h(S(W,54,31.8,2.75),27,.8,.16,Tt,Jt);for(let Nt of[-12,-4,4,12])P.push([S(W,54+Nt,31.2,1.1),.2,1.6,1,Tt])}c(p,d,P),f([[-19,3],[-9,-14],[9,-14],[19,3]].map(W=>Ft(...W,0)),14,d,.2);for(let W of $)f(W.map(Tt=>Rn(...Tt)),6,d,.32)}f(T(ti+.3).map(it=>Rn(...it)),4,d,.17);let I=(it,ut)=>it>0?28-(ut-1)*.015:25.4-(ut-1)*.1;for(let[it,ut,L]of[[1,21,45],[-1,24,48]]){let Ft=Et=>l(it,Et,I(it,Et));f([Rn(...t(ti+.3,45*it)),Ft(ti),Ft(L)],4,d,.17),f([Ft(ut),Ft(6)],5,d,.17)}c(new ke(1,1,1,8),n("#f0eee4",{emissive:"#55534c",emissiveIntensity:.4}),[-1,1].map(it=>[Rn(...t(ti+.6,45*it),9),.2,18,.2]));{let it=["#f1efe6","#d79a2b","#f1efe6","#2f55a5","#b33a30","#e9e2c8","#2c6a45","#f1efe6","#d9b23c"],ut=it.map(()=>[]),L=96;it.forEach((Ft,Et)=>{L+=9.6;let Bt=I(-1,L)-.35,pt=l(-1,L,Bt,2.1);h(pt,8,3.1,.18,Math.PI*.75,n(Ft,{roughness:.6}),!1);for(let _t=0;_t<2;_t++)ut[Et].push([l(-1,L,Bt-.13,2.6-_t*.95),_t?4.2:6,.34,.06,Math.PI*.75])}),c(p,n("#39424d"),ut.filter((Ft,Et)=>["#f1efe6","#e9e2c8","#d9b23c","#d79a2b"].includes(it[Et])).flat()),c(p,n("#efece0"),ut.filter((Ft,Et)=>["#2f55a5","#b33a30","#2c6a45"].includes(it[Et])).flat())}{let ut=[[-26.4*jn,-24.4*jn],[-10.5,-22.8],[.5,-25.2],[11.5,-24],[29*jn,-27*jn]],L=14,Ft=(Bt,pt,_t,kt=0)=>Rn(Un(ut[Bt][0],ut[Bt+1][0],pt),Un(ut[Bt][1],ut[Bt+1][1],pt)+kt,_t),Et=[];f(ut.map(Bt=>Rn(...Bt)),L,d,.2),f(ut.map(Bt=>Rn(Bt[0],Bt[1])),7,d,.14);for(let Bt=0;Bt<4;Bt++){Et.push([Ft(Bt,0,L),Ft(Bt,1,L),Ft(Bt,1,L+3.2,3.6),Ft(Bt,0,L+3.2,3.6)]);let pt=Ft(Bt,0,.75,.15),_t=Ft(Bt,1,.75,.15),kt=pt.clone().lerp(_t,.5);h(kt,pt.distanceTo(_t),1.5,.2,-Math.atan2(_t.z-pt.z,_t.x-pt.x),n("#7d8a78"))}e(s(Et,()=>[0,0,4,1.6]),u,!1,!1)}let w=(()=>{let it=r(256,64,(ut,L,Ft)=>{ut.fillStyle="#c3c7c4",ut.fillRect(0,0,L,Ft);for(let Et=0;Et<L;Et+=8)ut.fillStyle="rgba(255,255,255,.35)",ut.fillRect(Et,0,2,Ft),ut.fillStyle="rgba(40,48,50,.28)",ut.fillRect(Et+4,0,2,Ft);for(let Et=0;Et<26;Et++)ut.fillStyle=`rgba(120,84,52,${o()*.16})`,ut.fillRect(o()*L,o()*Ft,6+o()*22,2+o()*5)});return it.wrapS=An,new Ke({map:it,side:Pe,roughness:.55,metalness:.35})})();for(let[it,ut,L,Ft]of[[1,21,45,27.4],[-1,24,48,21.6]]){let Et=Ft+8.6,Bt=Math.PI/2-it*Math.PI/4,pt=(Tt,Nt,re)=>l(it,Tt,Nt,re),_t=(Tt,Nt,re,ie,gt,Ct)=>[pt(Tt,re,gt),pt(Nt,ie,gt),pt(Nt,ie,Ct),pt(Tt,re,Ct)],kt=L-ut,Jt=(ut+L)/2;e(s([_t(ut,L,Et,Et,0,6.9)],()=>[0,0,kt/3,2.3]),u,!1,!1),e(s([_t(ut,ut,Ft,Et,0,7.4),_t(L,L,Ft,Et,0,7.4)],()=>[0,0,2.9,2.4]),u,!1,!1),e(s([_t(ut,L-5,Ft,Ft,0,6),_t(ut,L,Ft,Ft,6,7.7)],Tt=>Tt?[0,0,kt/3,.55]:[0,0,kt/3-1.2,2]),u,!1,!1);let P=[],S=4;for(let Tt=0;Tt<=S;Tt++)for(let[Nt,re]of[[Ft,7.8],[Et,7]])P.push([pt(Tt===3&&Nt===Ft?L-5:Un(ut,L,Tt/S),Nt,re/2),.16,re,.16]);c(new ke(1,1,1,7),d,P),c(p,d,[[pt(Jt,Ft,6),kt,.16,.16,Bt],[pt(Jt,Ft,7.7),kt,.18,.18,Bt],[pt(Jt,Et,6.95),kt,.18,.18,Bt],[pt(Jt,Et,3.4),kt,.13,.13,Bt],[pt(ut,(Ft+Et)/2,3.4),.13,.13,8.6,Bt],[pt(L,(Ft+Et)/2,3.4),.13,.13,8.6,Bt]]),e(s([[pt(ut-.9,Ft-1.4,8.15),pt(L+.9,Ft-1.4,8.15),pt(L+.9,Et+.9,6.95),pt(ut-.9,Et+.9,6.95)]],()=>[0,0,3,1]),w,!0),c(p,n("#9aa09e"),[[pt(Jt,Ft-1.4,8.05),kt+1.8,.3,.12,Bt]]),h(pt(Jt,Et-1.5,1.65),kt-2,.22,1.15,Bt,n("#8c7458")),c(p,d,[-.4,-.13,.13,.4].map(Tt=>[pt(Jt+Tt*(kt-2),Et-1.5,.8),.2,1.6,.9,Bt])),h(pt(Jt,(Ft+Et)/2,.06),kt,.12,8.6,Bt,n("#aaa79d"),!1);let W=e(new ke(.75,.75,1.7,14),n("#e4631f",{roughness:.45}),!0);W.position.copy(pt(ut+2,Et-1.4,2.65)),e(new ke(.8,.8,.25,14),n("#f2f2ee"),!1).position.copy(W.position).setY(3.6);for(let Tt=0;Tt<6;Tt++){let Nt=e(new ke(.09,.12,2.6,6),n(["#b9bec2","#2c3f86","#8f2a2a"][Tt%3],{metalness:.5,roughness:.35}),!1);Nt.position.copy(pt(ut+1+Tt*.5,Ft+.35,1.3)),Nt.rotation.z=.12*it}}{let Et=yt=>(yt&&g.push(yt),yt),Bt=(yt,Gt,Ht,Kt,ve,ne,Fe)=>Et(h(Rn(yt,Gt,Ht),Kt,ve,ne,0,Fe)),pt=(yt,Gt,Ht)=>Rn(-1+yt,-36+Gt,Ht),_t=D("#f1f1ec",{roughness:.6}),kt=n("#4f6fae",{roughness:.8}),Jt=n("#8a7660"),P=(()=>{let yt=r(256,256,(Gt,Ht,Kt)=>{Gt.fillStyle="#2c3a72",Gt.fillRect(0,0,Ht,Kt);for(let ve=0;ve<Kt;ve+=16)Gt.fillStyle="rgba(0,0,12,.4)",Gt.fillRect(0,ve,Ht,2.6),Gt.fillStyle="rgba(255,255,255,.06)",Gt.fillRect(0,ve+3,Ht,3)});return new Ke({map:yt,roughness:.75,side:Pe})})();Bt(-1,-36,.5,20,1,11,n("#8b8a86")),Bt(-1,-36,4.4,19,7.4,6.4,kt),Bt(-1,-36,8.2,19.5,.4,10.7,n("#1c2446"));let S=(yt,Gt,Ht,Kt,ve,ne)=>{let Fe=(Ee,be,Xe)=>{let gn=e(Ee,n(be),!0);gn.position.copy(pt(yt,Gt,Xe)),Et(gn)};Fe(new ke(.62,.78,1.9,12),Kt,Ht),Fe(new yn(.52,14,10),ve,Ht+1.45),Fe(new yn(.56,14,8,0,6.3,0,1.45),ne,Ht+1.55)};for(let yt of[1,-1]){let Gt=(Ht,Kt,ve)=>pt(yt*Ht,yt*Kt,ve);for(let Ht of[-1,1])Bt(-1+Ht*7.2,-36+yt*5.2-yt*1,4.4,4.6,7.4,2,kt);Bt(-1,-36+yt*5.2-yt*1,1.95,10,2.5,2,kt),Bt(-1,-36+yt*5.2-yt*1,7.5,10,1.2,2,kt),Bt(-1,-36+yt*5.2-yt*1.85,5,9.8,3.8,.1,new je({color:"#c99a5a"}));{let Ht=["#d8412f","#f0c43a","#3a6fc0","#e8e4d6","#4d9a4f","#e07b2c"],Kt=Ht.map(()=>[]);for(let ve of[4.4,5.9]){Bt(-1,-36+yt*5.2-yt*1.6,ve-.1,9.6,.12,.5,n("#7a5a38"));for(let ne=-4.5;ne<=4.5;ne+=.62)Kt[Math.floor(o()*6)].push([Gt(ne,5.2-1.55,ve+.42),.46,.7+o()*.25,.3])}Kt.forEach((ve,ne)=>Et(c(p,new je({color:new ze(Ht[ne]).multiplyScalar(.75)}),ve)))}Bt(-1,-36+yt*5.2+yt*.5,3.25,11,.25,2,n("#d9d4c4")),Et(e(s([[Gt(-5,5.2+.1,6.95),Gt(5,5.2+.1,6.95),Gt(5,5.2+3.6,7.7),Gt(-5,5.2+3.6,7.7)]]),D("#5b7cbc"),!0)),Bt(-1,-36+yt*5.2+yt*.15,5,.001,.001,.001,_t);for(let Ht of[-1,1])Bt(-1+Ht*5.1,-36+yt*5.2+yt*.05,5,.3,4,.2,_t);Bt(-1,-36+yt*5.2+yt*.05,7,10.4,.3,.2,_t),S(yt*2.2,yt*(5.2-.9),4.2,yt>0?"#3c6e47":"#e9e6dc","#c08a66",yt>0?"#3c6e47":"#b3262c")}{let yt=(Ht,Kt,ve)=>pt(-Ht,-Kt,ve),Gt=r(256,256,(Ht,Kt,ve)=>{Ht.fillStyle="#f3f0e4",Ht.fillRect(0,0,Kt,ve),Ht.fillStyle="#2c3a72",Ht.fillRect(20,16,Kt-40,30),Ht.fillStyle="#55585c";for(let ne=0;ne<7;ne++)Ht.fillRect(24,66+ne*26,90+o()*46,9),Ht.fillRect(200,66+ne*26,34,9)});Et(e(s([[yt(-8.9,5.2+.1,2.8),yt(-5.9,5.2+.1,2.8),yt(-5.9,5.2+.1,6.4),yt(-8.9,5.2+.1,6.4)]]),new Ke({map:Gt}),!1))}let W=8.3,Tt=19,Nt=17.4,re=[[pt(-9.6,5.2,W),pt(9.6,5.2,W),pt(9.6,5.2,Tt),pt(-9.6,5.2,Tt)],[pt(9.6,-5.2,W),pt(-9.6,-5.2,W),pt(-9.6,-5.2,Nt),pt(9.6,-5.2,Nt)],...[-1,1].map(yt=>[pt(yt*9.6,-5.2,W),pt(yt*9.6,5.2,W),pt(yt*9.6,5.2,Tt),pt(yt*9.6,-5.2,Nt)])];Et(e(s(re,yt=>yt<2?[0,0,1.4,1]:[0,0,.8,1]),P,!0));let ie=(yt,Gt,Ht)=>pt(yt,Gt,Ht+(Gt+5.2)/(2*5.2)*(Tt-Nt)+Nt),gt=9.6+.9,Ct=5.2+1.4,te=-5.2-3.4;Et(e(s([[ie(-gt,Ct,.95),ie(gt,Ct,.95),ie(gt,te,.95),ie(-gt,te,.95)]]),D("#4a4d50"),!0)),Et(e(s([[ie(-gt,Ct,-.35),ie(gt,Ct,-.35),ie(gt,Ct,.95),ie(-gt,Ct,.95)],[ie(-gt,te,-.1),ie(gt,te,-.1),ie(gt,te,.95),ie(-gt,te,.95)],...[-1,1].map(yt=>[ie(yt*gt,te,-.1),ie(yt*gt,Ct,-.35),ie(yt*gt,Ct,.95),ie(yt*gt,te,.95)]),[ie(-gt,Ct,-.1),ie(gt,Ct,-.1),ie(gt,te,-.1),ie(-gt,te,-.1)]]),_t,!0));{let yt=r(1024,200,(Gt,Ht,Kt)=>{Gt.fillStyle="#f6f4ec",Gt.fillRect(0,0,Ht,Kt),Gt.strokeStyle="#b3262c",Gt.lineWidth=10,Gt.strokeRect(14,14,Ht-28,Kt-28),Gt.textAlign="center",Gt.textBaseline="middle",Gt.fillStyle="#1f2f78",Gt.font="bold 104px Arial,sans-serif",Gt.fillText("1995 DISTRICT 3 CHAMPS",Ht/2,Kt/2+5,Ht-92)});yt.anisotropy=16,Bt(-1,-36+5.2+.3,10.75,14.6,2.95,.2,_t),Et(e(s([[pt(-7.2,5.2+.42,9.35),pt(7.2,5.2+.42,9.35),pt(7.2,5.2+.42,12.15),pt(-7.2,5.2+.42,12.15)]],()=>[1,0,0,1]),new je({map:yt,side:Pe,color:"#e4e4e0"}),!1))}for(let yt of[-1,1])Bt(-1+yt*3.75,-36+5.2+.1,15.4,6.6,4.2,.2,n("#141a26")),Et(e(s([[pt(yt*3.75-3.3,5.2+.2,17.5),pt(yt*3.75+3.3,5.2+.2,17.5),pt(yt*3.75+3.3,5.2+3,18.3),pt(yt*3.75-3.3,5.2+3,18.3)]]),D("#24305f"),!0)),Bt(-1+yt*7.15,-36+5.2+.2,15.4,.25,4.5,.3,_t),Bt(-1+yt*9.45,-36+5.2+.1,13.6,.3,10.4,.3,_t),Bt(-1+yt*3.75,-36+5.2+.22,13.2,6.8,.25,.5,_t);Bt(-1,-36+5.2+.22,15.4,.55,4.8,.35,_t);for(let[yt,Gt,Ht]of[[-4.9,"#d9d3c2","#c98f6b"],[2.7,"#a83232","#8d5a3c"]])S(yt,5.2+.3,14.3,Gt,Ht,"#24335f"),Bt(-1+yt+.95,-36+5.2+.55,13.9,.1,1.1,.1,n("#1c1f24")),Bt(-1+yt+.95,-36+5.2+.55,14.5,.3,.34,.3,n("#1c1f24"));let oe=-9.6-2.7,V=[],Ut=(yt,Gt,Ht,Kt,ve,ne)=>V.push([pt(yt,Gt,Ht),Kt,ve,ne,0]);Ut(oe,2.2,8.4,5.2,.35,6.2);for(let yt of[oe-2.4,oe+2.4])for(let Gt of[5,-.7])Ut(yt,Gt,4.2,.4,8.4,.4);for(let[yt,Gt,Ht,Kt]of[[oe,5.1,5.2,.25],[oe-2.5,2.2,.25,6]]){Ut(yt,Gt,11.7,Ht,.3,Kt),Ut(yt,Gt,9.2,Ht,.2,Kt);for(let ve=0;ve<=8;ve++)Ut(yt+(Ht>1?(ve/8-.5)*Ht:0),Gt+(Kt>1?(ve/8-.5)*Kt:0),10.2,.16,3,.16)}for(let yt=0;yt<11;yt++){let Gt=-1-yt*.98,Ht=8.4-(yt+1)*.7636;Ut(oe,Gt,Ht+.1,4.2,.2,1.1),Ut(oe-2.2,Gt,Ht+1.75,.16,3.4,.16),Ut(oe+2.2,Gt,Ht+1.75,.16,3.4,.16)}Et(c(p,Jt,V))}let N=(it,ut,L,Ft,Et="#a08c70")=>{let Bt=[],pt=[];for(let _t=0;_t<6;_t++){Bt.push([it(0,_t*2.3,1.2+_t*1.2),L,.25,1.3,ut],[it(0,_t*2.3-1.15,.55+_t*1.2),L,.2,.9,ut]);for(let kt of[-L/2+.4,0,L/2-.4]){let Jt=1.2+_t*1.2;pt.push([it(kt,_t*2.3,Jt/2),.22,Jt,.22,ut])}for(let kt=1.2-L/2;kt<L/2;kt+=2.1)o()<Ft&&a.push(it(kt,_t*2.3,1.3+_t*1.2))}c(p,n(Et,Et[1]==="b"?{metalness:.4,roughness:.4}:{}),Bt),c(p,n("#6f7678",{metalness:.3}),pt)};for(let[it,ut,L]of[[-19,26,.62]])N((Ft,Et,Bt)=>{let[pt,_t]=t(ti+9+Et,it);return Rn(pt+Ft*Math.cos(it*Si),_t-Ft*Math.sin(it*Si),Bt)},-it*Si,ut,L,"#b9bec2");for(let it=84;it<150;it+=6+o()*9)a.push(l(1,it,I(1,it)+3+o()*3));for(let it=80;it<175;it+=7+o()*10)a.push(l(-1,it,I(-1,it)+3+o()*2));for(let it of[-9,-7.6,-3,1.2,2.4,-31,-32.5])a.push(Rn(...t(ti+4+o()*3,it)));for(let[it,ut]of[[-4.2,-45.2],[.6,-44.8],[2.4,-48.6],[6.5,-50.4],[-1.5,-49.5]])a.push(Rn(it,ut));{let[it,ut]=t(ti+15,4),L=[];for(let Ft=0;Ft<16;Ft++){let Et=Ft/16*6.283;L.push([Rn(it+Math.cos(Et)*9,ut+Math.sin(Et)*7,.5),2.6,1.8,2,o()*3])}c(new Pi(.6,0),n("#8b8984",{flatShading:!0}),L),c(new Ss(1,1),n("#3c5a2e",{flatShading:!0}),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([Ft,Et,Bt])=>[Rn(it+Ft,ut+Et,Bt*.6),Bt,Bt,Bt]))}M(...t(ti+7,1),32);{let it=n("#20272e",{roughness:.25,metalness:.4}),ut=n("#17181a"),L=[],Ft=[],Et=(pt,_t,kt,Jt,P)=>[...et(pt,_t),kt,Jt,P],Bt=(pt,_t,kt,Jt)=>[...t(ti+20,pt),_t,kt,Math.PI-pt*Si+Jt];for(let[pt,_t,kt,Jt,P]of[Bt(-4.4,"#8f2f2c",0,.06),Bt(-7.3,"#d9dad6",1,-.05),Bt(-11.4,"#2f4f7d",0,.1),Bt(-27.2,"#9aa3a3",1,-.08),Bt(-30.2,"#5f4a34",2,.07),Et(243,-196,"#7c2430",0,.86),Et(243,-208,"#c8bfa6",1,.74),Et(242,-232,"#2d5a47",2,.8),Et(243,-243,"#3b4a66",0,.7),Et(243,-268,"#b8bcc0",0,.83),Et(118,-310,"#6d2f3a",1,-.7),Et(131,-309,"#41618c",0,-.86),Et(168,-310,"#d6d2c4",2,-.76),Et(204,-311,"#7a6a50",0,-.82),Et(216,-310,"#2c2f35",1,-.72)]){let S=(Ct,te,oe,V,Ut,yt,Gt)=>h(Rn(pt+Ct*Math.cos(P)-te*Math.sin(-P)*-1,_t+Ct*Math.sin(-P)*-1*-1+te*Math.cos(P),oe),V,Ut,yt,P,Gt),W=n(kt,{roughness:.35,metalness:.25}),[Tt,Nt,re,ie,gt]=[[15.4,1.7,7.4,-.7,1.9],[15.8,1.9,10.4,-2.4,1.9],[15.6,2.9,12.4,-1.2,2.3]][Jt];S(0,0,1+gt/2,5.6,gt,Tt,W),S(0,ie,1+gt+Nt/2,5,Nt,re,it),S(0,ie,1+gt+Nt,4.9,.22,re-(Jt?.7:2.2),W);for(let Ct of[-1,1])for(let te of[-Tt*.31,Tt*.31]){let oe=Rn(pt+Ct*2.6*Math.cos(P)+te*Math.sin(-P),_t+Ct*2.6*Math.sin(P)+te*Math.cos(P),1.05);L.push([oe,.5,2.1,2.1,P])}}c(p,ut,L)}let k=r(256,512,(it,ut,L)=>{it.clearRect(0,0,ut,L);let Ft=(Et,Bt,pt,_t,kt,Jt)=>{let P=Et+Math.sin(pt)*_t,S=Bt-Math.cos(pt)*_t;it.strokeStyle=Jt>2?"#a7a096":"#8d867c",it.lineWidth=Math.max(1.6,kt),it.lineCap="round",it.beginPath(),it.moveTo(Et,Bt),it.lineTo(P,S),it.stroke(),Jt&&(Ft(P,S,pt*.5+(o()-.5)*.4,_t*.74,kt*.66,Jt-1),o()<.85&&Ft(Un(Et,P,.7),Un(Bt,S,.7),pt+(o()<.5?-1:1)*(.8+o()*.5),_t*.42,kt*.4,Jt>2?1:0))};Ft(ut/2,L,0,L*.3,13,4)}),ht=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],ot=["#12221a","#1a3023","#24402c","#315538","#42684a"],nt=new En(1,1).rotateX(-Math.PI/2),Mt=(it,ut)=>new je({map:it,alphaTest:.4,side:Pe,color:ut}),tt=[Js(r,o,ht),Js(r,o,ot,.5)],ft=[kr(r,o,0),kr(r,o,1),kr(r,o,2),Zs(r,o,1),Zs(r,o,0),k,Zs(r,o,1)].map((it,ut)=>({l:[],up:ut<3?.6:.5,top:ut===5?null:Mt(tt[ut<3?0:1],"#d6dccd"),m:Mt(it,ut===5?"#cfccc4":ut>2?"#d3dcd2":"#dadfcf")})),Z=(it,ut,L,Ft)=>[[0,0],[Ft,0],[-Ft,0],[0,Ft],[0,-Ft]].some(([Et,Bt])=>Zo(it,ut+Et,L+Bt)),Dt=(it,ut,L=1)=>B.some(Ft=>Math.hypot(it-Ft.x,ut-Ft.y)<Ft.r*L),wt=(it,ut,L)=>j.slice(0,-1).some((Ft,Et)=>{let Bt=j[Et+1],pt=Ps(((it-Ft[0])*(Bt[0]-Ft[0])+(ut-Ft[1])*(Bt[1]-Ft[1]))/((Bt[0]-Ft[0])**2+(Bt[1]-Ft[1])**2),0,1);return Math.hypot(it-Un(Ft[0],Bt[0],pt),ut-Un(Ft[1],Bt[1],pt))<L}),Yt=(it,ut)=>{let L=Math.hypot(it,ut),Ft=Math.atan2(it,ut)/Si,Et=m(1,it,ut),Bt=b(1,it,ut),pt=m(-1,it,ut),_t=b(-1,it,ut);return L<47||Math.abs(Ft)<=45&&L<ti+(Ft>6?27:Ft<-30?13:15)||Bt>-3&&Et>-40&&Et<ti+12&&Bt<(Et<60?35:Et<84?46:58)||_t>-3&&pt>-34&&pt<ti+8&&_t<(pt>40&&pt<86?40:27)||Z(dt,it,ut,8)||lt.some((kt,Jt)=>Jt&&Math.hypot(it-Un(kt[0],lt[Jt-1][0],.5),ut-Un(kt[1],lt[Jt-1][1],.5))<36)||Z(At,it,ut,4)||Z(xt,it,ut,3)||wt(it,ut,17)?!0:Math.abs(it)<22&&ut<-26&&ut>-52},qt=(it,ut,L,Ft)=>{let Et=L*[.76,.72,.7,.48,.45,.5,.54][Ft];ft[Ft].l.push([U(it,ut,-.6),Et,L,Et,o()*6])};for(let it=-480;it<470;it+=12)for(let ut=-400;ut<500;ut+=12){let L=it+o()*10,Ft=ut+o()*10;if(Math.hypot(L,Ft-60)>440||Yt(L,Ft))continue;let Et=b(-1,L,Ft),Bt=m(-1,L,Ft),pt=Et>86&&Et<235&&Bt>-40&&Bt<215,_t=[[26,0],[-26,0],[0,26],[0,-26]].some(([P,S])=>Yt(L+P,Ft+S));if(Dt(L,Ft,1.12)||o()>(_t?.98:pt?.5:.6))continue;if(pt&&o()<.3){qt(L,Ft,26+o()*22,5);continue}let kt=Math.sin(L*.021+1.3)+Math.cos(Ft*.026-.4),Jt=o()<Ps(.58+kt*.24,.22,.9);qt(L,Ft,(Jt?84:58)*(.76+o()*.42)*(pt?.74:1),Jt?[3,4,6][Math.floor(o()*3)]:Math.floor(o()*3))}{let it=77,ut=()=>(it=it*16807%2147483647)/2147483647;for(let L=-8;L>-190;L-=13)for(let Ft=-14;Ft<175;Ft+=13){let Et=L-ut()*9,Bt=Ft+ut()*9,pt=(-Et-Bt)*jn,_t=(Bt-Et)*jn,[kt,Jt]=C(Et,Bt);if(pt<(_t<92?46:24)||[[6,0],[-6,0],[0,6],[0,-6]].some(([Nt,re])=>!Zo(Vt,kt+Nt,Jt+re))||ut()>.8)continue;let P=ut()<.7,S=(P?66:50)*(.74+ut()*.44),W=P?[3,4,6][Math.floor(ut()*3)]:Math.floor(ut()*3),Tt=S*[.76,.72,.7,.48,.45,.5,.54][W];ft[W].l.push([Rn(kt,Jt,-.6),Tt,S,Tt,ut()*6])}}let jt=Fh([[Rn(0,-106,47),Rn(0,66)],[Rn(0,-62,31),Rn(0,105)]],ti);for(let it of ft){it.l.sort((L,Ft)=>L[0].lengthSq()-Ft[0].lengthSq());let ut=jt(it.l);for(let[L,Ft,Et]of[[R,it.m,it.l],...it.top?[[nt,it.top,it.l.map(([Bt,pt,_t,kt,Jt])=>[Bt.clone().setY(Bt.y+_t*it.up),pt*.96,1,kt*.96,Jt])]]:[]]){let Bt=c(L,Ft,Et);Bt&&(Bt.renderOrder=1,Bt.frustumCulled=!1,_.push({m:Bt,hide:L===nt?pt=>pt&&pt.E.y>95?ut(pt):Et.map(()=>!0):ut,at:Et.map(pt=>pt[0]),was:Et.map((pt,_t)=>{let kt=new qe;return Bt.getMatrixAt(_t,kt),kt})}))}}{let it=r(4096,256,(L,Ft,Et)=>{L.clearRect(0,0,Ft,Et);for(let[Bt,pt,_t]of[[120,.94,.42],[190,.74,.16]]){for(let kt=0;kt<Bt;kt++){let Jt=o()<.55?o()<.5?3:6:Math.floor(o()*3),P=Jt>2?.23:.37,S=Et*pt*(Jt>2?.82:.62)*(.82+o()*.38),W=o()*Ft;L.drawImage(ft[Jt].m.map.image,W-S*P,Et-S,S*P*2,S)}L.globalCompositeOperation="source-atop",L.fillStyle=`rgba(150,164,160,${_t})`,L.fillRect(0,0,Ft,Et),L.globalCompositeOperation="source-over"}});it.wrapS=An,it.repeat.x=2;let ut=new Ue(new ke(470,470,82,72,1,!0),new je({map:it,side:Sn,transparent:!0,alphaTest:.3}));ut.position.copy(Rn(0,60,36)),i.add(ut)}{let it=["#22331b","#314624","#425b2f","#55703b","#6a8649"],ut=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],L=(_t,kt,Jt)=>r(256,128,(P,S,W)=>{P.clearRect(0,0,S,W);for(let Tt=0;Tt<kt;Tt++){let Nt=o()*2-1,re=S/2+Nt*S*.48,ie=W*(.06+.8*Math.abs(Nt)**2.6+.1*Math.sin(Nt*9+1)*(1-Nt*Nt)+o()*Jt),gt=Un(ie,W,o()),Ct=.86-(gt-ie)/(W-ie)*.8+(o()-.5)*.45;P.fillStyle=_t[Ps(Math.floor(Ct*5),0,4)],P.fillRect(re,gt,1.6+o()*3.4,1.4+o()*2.6)}}),Ft=r(256,256,(_t,kt,Jt)=>{_t.clearRect(0,0,kt,Jt);for(let P=0;P<90;P++){let S=kt*(.12+o()*.76),W=Jt*(.55+o()*.4),Tt=(o()-.5)*26;_t.strokeStyle=["#5f7440","#76834a","#4c6032","#8a875a"][Math.floor(o()*4)],_t.lineWidth=1.4+o()*1.6,_t.beginPath(),_t.moveTo(S,Jt),_t.quadraticCurveTo(S+Tt*.2,Jt-W*.6,S+Tt,Jt-W),_t.stroke(),P%9===0&&(_t.strokeStyle="#5d4029",_t.lineWidth=6,_t.lineCap="round",_t.beginPath(),_t.moveTo(S+Tt,Jt-W+4),_t.lineTo(S+Tt*.94,Jt-W+28),_t.stroke())}}),Et=[],Bt=[],pt=[];for(let _t=-330;_t<330;_t+=6)for(let kt=-230;kt<330;kt+=6){let Jt=_t+o()*6,P=kt+o()*6;if(Yt(Jt,P)||Dt(Jt,P,.95)||Math.hypot(Jt,P)<58)continue;let S=[[13,0],[-13,0],[0,13],[0,-13]].some(([Tt,Nt])=>Yt(Jt+Tt,P+Nt)),W=o();if(!(W>(S?.62:.3)))if(W>(S?.4:.1)){let Tt=1.5+o()*1.1,Nt=5+o()*5;Bt.push([U(Jt,P,-.15),Nt,Tt,Nt,o()*6])}else{let Tt=2.6+o()*2.8,Nt=Tt*(1.7+o()*.8);Et.push([U(Jt,P,-.2),Nt,Tt,Nt,o()*6])}}for(let _t of B)for(let kt=0;kt<13;kt++){let Jt=o()*6.283,P=.9+o()*.3,S=Math.cos(Jt)*_t.r*P,W=Math.sin(Jt)*_t.q*P*1.15,Tt=3.4+o()*2;pt.push([U(_t.x+S*Math.cos(-_t.t)-W*Math.sin(-_t.t),_t.y+S*Math.sin(-_t.t)+W*Math.cos(-_t.t),-.2),Tt,Tt,Tt,o()*6])}for(let _t of[Et,Bt])for(let kt=_t.length;kt--;)Math.hypot(_t[kt][0].x-q[0],-_t[kt][0].z-q[1])<7+_t[kt][1]/2&&_t.splice(kt,1);for(let[_t,kt,Jt,P]of[[Et,it,2600,.1],[Bt,ut,1900,.3]]){c(R,Mt(L(kt,Jt,P),"#d2d6c6"),_t);let S=Mt(Js(r,o,kt,.34),"#d2d6c6");c(nt,S,_t.flatMap(([W,Tt,Nt,re,ie])=>[[W.clone().setY(W.y+Nt*.34),Tt*1.04,1,re*1.04,ie],[W.clone().setY(W.y+Nt*.84),Tt*.66,1,re*.66,ie+1]]))}c(R,Mt(Ft,"#cfccba"),pt)}}function cd({poly:i,disc:t,F3:e,arcAt:n,g:s,P:r,k:o,pol:a,dirt:l}){let c="#4c6c2a",h=(u,d)=>{s.save(),i(u),s.clip(),d(),s.restore()},f=[[11.5,-23.7],[.5,-24.9],[-10.5,-22.5]];i([...n(-1),e(1,200,25),e(1,1,28),...f,e(-1,1,25.4),e(-1,200,5.5)],c),t(0,46,50,l);for(let u of[-1,1]){let d=u>0?27.6:21,p=u>0?47:50;i([e(u,0,-1),e(u,60,-1),e(u,68.5,2.2),e(u,66.6,4.2),e(u,p,d),e(u,0,u>0?28:25.2)],l)}h([e(1,40,0),e(1,40,28),e(1,1,28),...f,e(-1,1,25.4),e(-1,40,25),e(-1,40,0),[0,40]],()=>{t(0,0,13,l),t(0,-13,19.5,l)}),h([[0,0],a(60,45),[0,84.85],a(60,-45)],()=>{i([[0,3.1*Math.SQRT2],[(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2],[0,84.85-3.1*Math.SQRT2],[-(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2]],"#4f702c")});for(let u of[-1,1])i([e(u,17,6.2),e(u,17,12.2),e(u,50,12.2),e(u,50,6.2)],"#4d6e2b");for(let u of[a(60,45),[0,84.85],a(60,-45)])h(Array.from({length:72},(d,p)=>[Math.cos(p*5*Si)*50,46+Math.sin(p*5*Si)*50]),()=>h([e(1,-4,3.3),e(1,130,3.3),[0,180],e(-1,130,3.3),e(-1,-4,3.3)],()=>t(...u,11,l)));t(0,0,13,l),t(0,46,6.2,l)}var Hv=Math.PI/180,hd=Math.SQRT1_2,Me=2,mn=(i,t,e=0)=>new rt(i,e,-t),Ix=(i,t,e)=>Math.max(t,Math.min(e,i)),Oh=(i,t,e)=>i+(t-i)*e,Bh=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n},ac=.168*Me,$i=(i,t)=>{let e=(i-820)*ac,n=(t-500)*ac;return[e*-.2119+n*-.9773,e*-.9773+n*.2119]},ud=(i,t)=>[820+(i*-.2119+t*-.9773)/ac,500+(i*-.9773+t*.2119)/ac],ei=(i,t,e)=>[i*(t+e)*hd,(t-e)*hd],Vn={[-1]:22,1:20},kh=[[17,-29],[-17,-30]],zh=[[620,40],[1320,350],[1300,655],[1140,655],[1120,965],[1240,975],[1400,1400],[1265,1490],[580,1025],[935,570],[910,440],[500,225]].map(i=>$i(...i));function fd({poly:i,arcAt:t,disc:e,g:n,P:s,k:r,fence:o,pol:a}){let l=[ei(1,o(45),Vn[1]),ei(1,4,Vn[1]),...kh,ei(-1,4,Vn[-1]),ei(-1,o(-45),Vn[-1])];i([...t(-1.5),...l],"#a19c90"),n.save(),i([...t(-1.5),...l]),n.clip();let c=7,h=()=>(c=c*16807%2147483647)/2147483647;for(let f=0;f<60;f++){let[u,d]=a(h()*200,h()*100-50),p=(12+h()*34)*r,[b,m]=s(u,d),g=n.createRadialGradient(b,m,0,b,m,p),_=f%2?"120,112,98":"190,186,176";g.addColorStop(0,`rgba(${_},.2)`),g.addColorStop(1,`rgba(${_},0)`),n.fillStyle=g,n.fillRect(b-p,m-p,p*2,p*2)}e(0,0,13,"#aaa396"),e(0,62,6,"#aca598");for(let f of[a(100,45),[0,141.4],a(100,-45)])e(...f,7,"#aaa396");n.restore(),n.strokeStyle="#f4f1e8",n.lineWidth=Math.max(2.8,.5*r);for(let f of[-1,1])n.beginPath(),n.moveTo(...s(f*7.4,7.4)),n.lineTo(...s(...a(o(45*f),45*f))),n.stroke(),n.strokeRect(...s(f>0?2.1:-7.1,7),5*r,10.4*r)}function dd({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,fence:a,people:l,by:c,many:h,put:f,run:u,link:d,pipe:p,yellow:b,box:m,later:g,woods:_,cross:R}){let M=(j,C={})=>n(j,{side:Pe,...C}),D=Array.from({length:31},(j,C)=>{let F=C*3-45;return t(a(F)+.4,F)}),E=[...D,ei(1,a(45),Vn[1]),ei(1,4,Vn[1]),...kh,ei(-1,4,Vn[-1]),ei(-1,a(-45),Vn[-1])];{let q=r(2048,2048,(T,I)=>{let w=I/1100,N=(ft,Z)=>[(ft- -550)*w,I-(Z- -560)*w],k=(ft,Z,Dt=0)=>{if(T.beginPath(),ft.forEach((wt,Yt)=>T[Yt?"lineTo":"moveTo"](...N(...wt))),T.closePath(),T.fillStyle=Z,T.fill(),Dt){T.strokeStyle=Z,T.lineJoin="round";for(let[wt,Yt]of[[1,.5],[2,.25]])T.globalAlpha=Yt,T.lineWidth=Dt*wt*w,T.stroke();T.globalAlpha=1}},ht=(ft,Z,Dt,wt,Yt)=>{let qt=wt.map(Et=>Et[0]),jt=wt.map(Et=>Et[1]),it=Math.min(...qt),ut=Math.max(...qt),L=Math.min(...jt),Ft=Math.max(...jt);for(let Et=0;Et<ft;Et++){let Bt=Oh(it,ut,o()),pt=Oh(L,Ft,o());if(!Bh(wt,Bt,pt))continue;let[_t,kt]=N(Bt,pt);T.globalAlpha=Dt*(.4+o()*.6),T.fillStyle=Z[Math.floor(o()*Z.length)],T.fillRect(_t,kt,(.6+o()*Yt)*w,(.6+o()*Yt*.7)*w)}T.globalAlpha=1},ot=[[-550,-560],[550,-560],[550,540],[-550,540]],nt=[[700,-900],[2600,-900],[2600,640],[1330,640],[1330,340],[640,20]].map(ft=>$i(...ft)),Mt=[[1322,600],[2700,560],[2700,2600],[1700,1750],[1480,1500],[1340,1e3]].map(ft=>$i(...ft)),tt=[[355,-10],[560,-10],[640,70],[500,225],[395,120],[200,-420],[360,-470]].map(ft=>$i(...ft));k(ot,"#544a30"),ht(46e3,["#6a5a38","#3f3a22","#4d5a2c","#7a6540","#5d6a34"],.6,ot,4),k(nt,"#56692f",6),ht(9e3,["#6b7c3a","#475a27","#7d7a48"],.4,nt,3),k(Mt,"#527030",5),ht(8e3,["#648540","#456127"],.35,Mt,3),k([[430,960],[600,1010],[640,1180],[560,1340],[480,1250],[440,1080]].map(ft=>$i(...ft)),"#b0a384",6),k([...E.map(([ft,Z])=>[ft*1.07,Z*1.07+3])],"#9a906f",5),k(tt,"#7d7a72",4),k(zh,"#958d7e",4),ht(12e3,["#bdb6a8","#6d6557","#847b6b","#a8a091"],.5,zh,1.8)});q.anisotropy=8;let $=new En(1100,1100);$.rotateX(-Math.PI/2),e($,new Ke({map:q,roughness:1}),!1).position.copy(mn(-550+1100/2,-560+1100/2,-.25))}u(D.map(j=>mn(...j)),4*Me,p,.3),u([mn(...D.at(-1)),mn(...ei(1,a(45),Vn[1])),mn(...ei(1,34,Vn[1]))],4*Me,b,.6),u([mn(...D[0]),mn(...ei(-1,a(-45),Vn[-1])),mn(...ei(-1,34,Vn[-1]))],4*Me,b,.6),u([ei(1,34,Vn[1]),ei(1,4,Vn[1]),...kh,ei(-1,4,Vn[-1]),ei(-1,34,Vn[-1])].map(j=>mn(...j)),8*Me,p,.3);let x=n("#8f7a5c");for(let j of[-1,1]){let C=Math.PI/2-j*Math.PI/4,F=Vn[j]-4;f(c(j,58,F,1.5*Me),14*Me,.16*Me,1.1*Me,C,x),f(c(j,58,F+1.6,2.5*Me),14*Me,.9*Me,.14*Me,C,x),h(m,p,[-.42,0,.42].map(q=>[c(j,58+q*14*Me,F,.75*Me),.16*Me,1.5*Me,.9*Me,C]))}{let F=(q,$,B)=>{e(q,n($),!0).position.copy(mn(11,-10,B))};F(new ke(1.5,1.7,.4,5),"#1b1d21",.2),F(new ke(.22,.3,3.8,10),"#2b2e34",2.2),F(new yn(.32,12,10),"#fbfbf6",4.4)}{let j=[],C=-Math.PI*.75,F=(q,$,B)=>c(-1,q,Vn[-1]+10+$,B);for(let q=0;q<3;q++){j.push([F(88,q*4.6,(1.2+q)*Me),14*Me,.16*Me,1*Me,C]);for(let $=-12;$<13;$+=5)o()<.7&&l.push(F(88+$,q*4.6,(1.3+q)*Me))}h(m,n("#b9bec2",{metalness:.4,roughness:.4}),j);for(let[q,$,B]of[[828,716,"#2f62a8"],[800,742,"#2f62a8"],[625,925,"#dfe3e2"]]){let[T,I]=$i(q,$);f(mn(T,I,3.7*Me),3.8*Me,7.4*Me,3.8*Me,.7,n(B)),f(mn(T,I,7.7*Me),4*Me,.7*Me,4*Me,.7,n("#e9ecea"))}}{let[j,C]=$i(1238,800),F=.21,q=22*Me,$=19*Me,B=n("#1f5a3a",{roughness:.8}),T=n("#eef0ea",{roughness:.6}),I=k=>(g.push(k),k);I(f(mn(j,C,.15),34*Me,.3,44*Me,F,n("#a9a49a"),!1)),I(f(mn(j,C,4.5*Me),q,9*Me,$,F,B)),I(f(mn(j,C,9*Me),q*1.1,.7*Me,$*1.14,F,T));{let k=(nt,Mt,tt)=>mn(j+nt*Math.cos(F)+Mt*Math.sin(F),C-nt*Math.sin(F)*-1+Mt*Math.cos(F),tt),ht=q*.56,ot=$*.58;I(e(s([[k(-ht,ot,9.3*Me),k(ht,ot,9.3*Me),k(ht,0,13*Me),k(-ht,0,13*Me)],[k(-ht,0,13*Me),k(ht,0,13*Me),k(ht,-ot,9.3*Me),k(-ht,-ot,9.3*Me)]]),M("#6f7376"),!0))}let[w,N]=$i(1178,800);I(f(mn(w,N,5.4*Me),10.4*Me,4.4*Me,.4,F,T)),I(f(mn(w,N,5.4*Me),9.4*Me,3.6*Me,.8,F,n("#e8c47a",{emissive:"#7a5a20",emissiveIntensity:.4})));for(let[k,ht]of[[1182,706],[1230,706],[1160,770],[1156,866],[1156,912],[1190,938],[1246,938]]){let[ot,nt]=$i(k,ht);I(f(mn(ot,nt,2.4*Me),6*Me,.2*Me,2.6*Me,o()*3,n("#2f5fb8"))),I(f(mn(ot,nt,1.2*Me),5.4*Me,.2*Me,5*Me,o()*3,n("#2a55a6")))}}{let j=n("#20272e",{roughness:.25,metalness:.4}),C=[];for(let[F,q,$,B,T]of[[1e3,590,.5,"#c9ccd0",0],[960,650,.5,"#7c2430",1],[905,720,.6,"#2b2e33",1],[720,985,.7,"#e9e9e4",0],[780,1070,2.3,"#36506e",1],[880,1140,2.3,"#a3a7aa",1],[1e3,1220,2.3,"#23262b",0],[860,250,2.6,"#5c6b52",1],[980,300,2.6,"#dfe0dc",1],[1110,380,2.6,"#8f2f2c",0]]){let[I,w]=$i(F,q),N=n(B,{roughness:.35,metalness:.25}),k=(ht,ot)=>mn(I-ht*Math.sin($),w+ht*Math.cos($),ot);f(k(0,1.9*Me),6*Me,1.8*Me,15*Me,$,N),f(k(-.8*Me,(T?3.9:3.5)*Me),5.3*Me,(T?2.2:1.5)*Me,(T?10:7.5)*Me,$,j),f(k(-.8*Me,(T?5.05:4.3)*Me),5.2*Me,.2*Me,(T?9.4:5.8)*Me,$,N);for(let ht of[-1,1])for(let ot of[-4.7,4.7]){let nt=k(ot*Me,1.1*Me);nt.x+=ht*2.8*Me*Math.cos($),nt.z-=ht*2.8*Me*Math.sin($),C.push([nt,.5*Me,2.2*Me,2.2*Me,$])}}h(m,n("#17181a"),C)}for(let j=40;j<170;j+=14+o()*18)l.push(c(1,j,Vn[1]+6+o()*6));for(let[j,C]of[[-24,-44],[-9,-42],[8,-43],[30,-40]])l.push(mn(j,C));let A=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],K=["#12221a","#1a3023","#24402c","#315538","#42684a"],U=new En(1,1).rotateX(-Math.PI/2),et=(j,C)=>new je({map:j,alphaTest:.4,side:Pe,color:C}),dt=[Js(r,o,A),Js(r,o,K,.5)],lt=[.76,.72,.48,.45,.54],At=[kr(r,o,0),kr(r,o,2),Zs(r,o,1),Zs(r,o,0),Zs(r,o,1)].map((j,C)=>({l:[],up:C<2?.6:.5,top:et(dt[C<2?0:1],"#d6dccd"),m:et(j,C>1?"#d3dcd2":"#dadfcf")})),ct=E.map(([j,C])=>{let F=Math.hypot(j,C)||1;return[j+j/F*9,C+C/F*9]}),bt=(j,C,F,q)=>[[0,0],[q,0],[-q,0],[0,q],[0,-q]].some(([$,B])=>Bh(j,C+$,F+B)),xt=(j,C)=>{if(Bh(ct,j,C)||bt(zh,j,C,10))return!0;let[F,q]=ud(j,C);return F>1130&&q>330&&q<1500||F>1300&&q>-200||F>560&&F<1e3&&q>420&&q<1010&&j<0||q<240&&F>180+(q+470)*.3&&F<420+(q+470)*.42?!0:F>420&&F<660&&q>940&&q<1300};for(let j=-520;j<520;j+=17)for(let C=-540;C<520;C+=17){let F=j+o()*14,q=C+o()*14;if(Math.hypot(F,q-30)>500||xt(F,q))continue;let[$,B]=ud(F,q),T=[[24,0],[-24,0],[0,24],[0,-24]].some(([ot,nt])=>xt(F+ot,q+nt)),I=B<260&&$>640;if(o()>(I?.28:T?.85:.6))continue;let w=o()<.6,N=(w?128:94)*(.76+o()*.46),k=w?2+Math.floor(o()*3):Math.floor(o()*2),ht=N*lt[k];At[k].l.push([mn(F,q,-1),ht,N,ht,o()*6])}let Vt=Fh([[mn(0,-106,47),mn(0,66)],[mn(0,-62,31),mn(0,105)]],200);for(let j of At){j.l.sort((F,q)=>F[0].lengthSq()-q[0].lengthSq());let C=Vt(j.l);for(let[F,q,$]of[[R,j.m,j.l],[U,j.top,j.l.map(([B,T,I,w,N])=>[B.clone().setY(B.y+I*j.up),T*.96,1,w*.96,N])]]){let B=h(F,q,$);B&&(B.renderOrder=1,B.frustumCulled=!1,_.push({m:B,hide:F===U?T=>T&&T.E.y>95?C(T):$.map(()=>!0):C,at:$.map(T=>T[0]),was:$.map((T,I)=>{let w=new qe;return B.getMatrixAt(I,w),w})}))}}{let j=r(4096,256,(F,q,$)=>{F.clearRect(0,0,q,$);for(let[B,T,I]of[[110,.96,.4],[170,.78,.14]]){for(let w=0;w<B;w++){let N=o()<.6?2+Math.floor(o()*3):Math.floor(o()*2),k=N>1?.24:.37,ht=$*T*(N>1?.82:.64)*(.82+o()*.38),ot=o()*q;F.drawImage(At[N].m.map.image,ot-ht*k,$-ht,ht*k*2,ht)}F.globalCompositeOperation="source-atop",F.fillStyle=`rgba(150,164,160,${I})`,F.fillRect(0,0,q,$),F.globalCompositeOperation="source-over"}});j.wrapS=An,j.repeat.x=1;let C=new Ue(new ke(530,530,150,72,1,!0),new je({map:j,side:Sn,transparent:!0,alphaTest:.3}));C.position.copy(mn(0,0,70)),i.add(C)}{let j=["#22331b","#314624","#425b2f","#55703b","#6a8649"],C=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],F=(B,T,I)=>r(256,128,(w,N,k)=>{w.clearRect(0,0,N,k);for(let ht=0;ht<T;ht++){let ot=o()*2-1,nt=N/2+ot*N*.48,Mt=k*(.06+.8*Math.abs(ot)**2.6+.1*Math.sin(ot*9+1)*(1-ot*ot)+o()*I),tt=Oh(Mt,k,o()),ft=.86-(tt-Mt)/(k-Mt)*.8+(o()-.5)*.45;w.fillStyle=B[Ix(Math.floor(ft*5),0,4)],w.fillRect(nt,tt,1.6+o()*3.4,1.4+o()*2.6)}}),q=[],$=[];for(let B=-340;B<340;B+=9)for(let T=-340;T<340;T+=9){let I=B+o()*9,w=T+o()*9;if(xt(I,w))continue;let N=[[16,0],[-16,0],[0,16],[0,-16]].some(([ht,ot])=>xt(I+ht,w+ot)),k=o();if(!(k>(N?.6:.26)))if(k>(N?.4:.1)){let ht=(1.5+o())*Me,ot=(4+o()*4)*Me;$.push([mn(I,w,-.3),ot,ht,ot,o()*6])}else{let ht=(2.4+o()*2.4)*Me,ot=ht*(1.6+o()*.8);q.push([mn(I,w,-.4),ot,ht,ot,o()*6])}}for(let[B,T,I,w]of[[q,j,2600,.1],[$,C,1900,.3]]){h(R,et(F(T,I,w),"#d2d6c6"),B);let N=et(Js(r,o,T,.34),"#d2d6c6");h(U,N,B.flatMap(([k,ht,ot,nt,Mt])=>[[k.clone().setY(k.y+ot*.34),ht*1.04,1,nt*1.04,Mt],[k.clone().setY(k.y+ot*.84),ht*.66,1,nt*.66,Mt+1]]))}}}var bi=20,Ti=11,$s=bi+1,Ls=$s*(Ti+1),xi=1/90,Px=i=>{let t=19+5.5*Math.sin(i*.37+1)+3.5*Math.sin(i*.83+2.4)+2*Math.sin(i*1.9),e=.16+.2*Math.sin(i*.29)+.1*Math.sin(i*.71+1);return[t*Math.cos(e),t*Math.sin(e)]};function Lx(i,t,e=1){let n=new Float32Array(Ls*3),s=new Float32Array(Ls*3),r=new Float32Array(Ls*3),o=new Float32Array(Ls*3).fill(1),a=[],l=[],c=[],h=[],f=i/bi,u=t/Ti,d=(ct,bt)=>bt*$s+ct,p=(ct,bt,xt,Vt)=>{a.push(ct),l.push(bt),c.push(xt),h.push(Vt)};for(let ct=0;ct<=Ti;ct++)for(let bt=0;bt<=bi;bt++){let xt=d(bt,ct);if(n.set([bt*f*.96,-ct*u,Math.sin(bt*.5+ct*.15)*.12*t*bt/bi],xt*3),bt<bi&&p(xt,xt+1,f,1),ct<Ti&&p(xt,xt+$s,u,1),bt<bi&&ct<Ti){let Vt=Math.hypot(f,u);p(xt,xt+$s+1,Vt,.35),p(xt+1,xt+$s,Vt,.35)}bt<bi-1&&p(xt,xt+2,f*2,.06),ct<Ti-1&&p(xt,xt+2*$s,u*2,bt?.06:.3)}s.set(n);let b=a.length,m=[d(0,0),d(0,Ti)],g=m.map(ct=>[n[ct*3],n[ct*3+1],n[ct*3+2]]),_=t/10,R=ct=>ct===m[0]||ct===m[1],M=a.map((ct,bt)=>R(ct)?0:R(l[bt])?1:.5),D=l.map((ct,bt)=>R(ct)?0:R(a[bt])?1:.5),E=e*7.3,x=0,A=0;function K(){for(let ct=0;ct<=Ti;ct++)for(let bt=0;bt<=bi;bt++){let xt=d(Math.max(0,bt-1),ct)*3,Vt=d(Math.min(bi,bt+1),ct)*3,j=d(bt,Math.min(Ti,ct+1))*3,C=d(bt,Math.max(0,ct-1))*3,F=n[Vt]-n[xt],q=n[Vt+1]-n[xt+1],$=n[Vt+2]-n[xt+2],B=n[C]-n[j],T=n[C+1]-n[j+1],I=n[C+2]-n[j+2],w=q*I-$*T,N=$*B-F*I,k=F*T-q*B,ht=Math.hypot(w,N,k)||1,ot=d(bt,ct)*3;r[ot]=w/ht,r[ot+1]=N/ht,r[ot+2]=k/ht}}let U=()=>{for(let ct=0;ct<Ls*3;ct+=3)o[ct]=o[ct+1]=o[ct+2]=Math.max(.42,Math.min(1.12,.42+.78*(-.62*r[ct]+.3*r[ct+1]+.74*r[ct+2])))};function et(){E+=xi;let[ct,bt]=Px(E),xt=-bt,Vt=Math.hypot(ct,xt),j=(x+=Vt*xi)*.2/_;K();for(let C=0;C<Ls;C++){let F=C*3,q=n[F],$=n[F+1],B=n[F+2],T=q/_,I=Vt*(.34+.5*Math.min(1,T/11)),w=I*(Math.sin(T*.72-j+$/_*.22)+.55*Math.sin(T*1.2-j*1.63+$/_*.5+e)),N=Vt*.16*Math.sin(T*.4-j*.8+2+e),k=ct-(q-s[F])/xi,ht=N-($-s[F+1])/xi,ot=xt+w-(B-s[F+2])/xi,nt=Math.min(60,Math.hypot(k,ht,ot)),Mt=k*r[F]+ht*r[F+1]+ot*r[F+2],tt=.62*nt*Mt,ft=.05*nt,Z=tt*r[F]+ft*k,Dt=tt*r[F+1]+ft*ht-13,wt=tt*r[F+2]+ft*ot,Yt=q+(q-s[F])*.996+Z*xi*xi,qt=$+($-s[F+1])*.996+Dt*xi*xi,jt=B+(B-s[F+2])*.996+wt*xi*xi;s[F]=q,s[F+1]=$,s[F+2]=B,n[F]=Yt,n[F+1]=qt,n[F+2]=jt}m.forEach((C,F)=>{n.set(g[F],C*3),s.set(g[F],C*3)});for(let C=0;C<5;C++)for(let F=0;F<b;F++){let q=a[F]*3,$=l[F]*3,B=n[$]-n[q],T=n[$+1]-n[q+1],I=n[$+2]-n[q+2],w=Math.sqrt(B*B+T*T+I*I)||1e-6,N=(w-c[F])/w*h[F],k=N*M[F],ht=N*D[F];n[q]+=B*k,n[q+1]+=T*k,n[q+2]+=I*k,n[$]-=B*ht,n[$+1]-=T*ht,n[$+2]-=I*ht}for(let C=0;C<Ls;C++)n[C*3]<-.02&&(n[C*3]=-.02)}let dt=ct=>{for(A=Math.min(.12,A+(ct>0?ct:0));A>=xi;)et(),A-=xi;K(),U()};for(let ct=0;ct<160;ct++)et();K(),U();let lt=new Float32Array(Ls*2),At=[];for(let ct=0;ct<=Ti;ct++)for(let bt=0;bt<=bi;bt++)if(lt.set([bt/bi,1-ct/Ti],d(bt,ct)*2),bt<bi&&ct<Ti){let xt=d(bt,ct),Vt=xt+$s;At.push(xt,Vt,xt+1,xt+1,Vt,Vt+1)}return{p:n,nm:r,lit:o,uv:lt,ix:At,run:dt,held:m,threads:()=>{let ct=0;for(let bt=0;bt<b;bt++)if(h[bt]===1){let xt=a[bt]*3,Vt=l[bt]*3;ct=Math.max(ct,Math.abs(Math.hypot(n[Vt]-n[xt],n[Vt+1]-n[xt+1],n[Vt+2]-n[xt+2])/c[bt]-1))}return ct}}}var Dx=(i,t,e)=>{let s=t-7,r=e/13;for(let l=0;l<13;l++)i.fillStyle=l%2?"#f4f3ef":"#b3202f",i.fillRect(7,Math.floor(l*r),s,Math.ceil(r)+1);i.fillStyle="#1d2b5c";let o=s*.4,a=r*7;i.fillRect(7,0,o,a),i.fillStyle="#fff";for(let l=0;l<9;l++)for(let c=l%2;c<11;c+=2){let h=7+(c+1)*o/12,f=(l+1)*a/10,u=e*.031;i.beginPath();for(let d=0;d<10;d++){let p=-Math.PI/2+d*Math.PI/5,b=d%2?u*.4:u;i[d?"lineTo":"moveTo"](h+Math.cos(p)*b,f+Math.sin(p)*b)}i.fill()}i.fillStyle="#e9e6dc",i.fillRect(0,0,7,e)};function Gh({V:i,add:t,paper:e},n,s,r,o,a,l,c=.16){let h=Lx(o,a,1+Math.abs(n+s)%5),f=new hn,u=e(512,270,Dx),d=new wn(h.p,3),p=new wn(h.nm,3),b=new wn(h.lit,3),m=l+a*.035;f.setAttribute("position",d.setUsage(Wo)),f.setAttribute("normal",p.setUsage(Wo)),f.setAttribute("color",b.setUsage(Wo)),f.setAttribute("uv",new wn(h.uv,2)),f.setIndex(h.ix);let g=t(f,new Ke({map:u,vertexColors:!0,side:Pe,roughness:.8,emissive:"#fff",emissiveMap:u,emissiveIntensity:c}),!1,!1);g.position.copy(i(n+m,s,r)),g.frustumCulled=!1,g.name="flag";let _=new Ke({color:"#c9ced6",metalness:.5,roughness:.4});for(let R of[0,a])t(new ke(a*.012,a*.012,m,6).rotateZ(Math.PI/2),_,!1,!1).position.copy(i(n+m/2,s,r-R));return R=>{h.run(R),d.needsUpdate=p.needsUpdate=b.needsUpdate=!0}}var $e=Math.PI/180,Le=(i,t,e=0)=>new rt(i,e,-t),sn=(i,t)=>[Math.sin(t*$e)*i,Math.cos(t*$e)*i],pd=i=>()=>(i=i*16807%2147483647)/2147483647,vn=(i,t,e)=>i+(t-i)*e,Ks=i=>i*i*(3-2*i),bn=(i,t,e)=>Math.max(t,Math.min(e,i));function li(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ir(n);return s.colorSpace=qn,s.anisotropy=8,s}function Nx({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:f,bricks:u,steel:d,glow:p,clock:b,mix:m,blown:g}){let _=C=>{let F=0;for(;F<l.length-2&&C>l[F+1].d;)F++;return F},R=C=>!c.seats[_(C)],M=C=>h(C)+(R(C)?12:f(C,c.berm)?50:56),D=new qe,E=new Yn,x=new rt(0,1,0),A=(C,F,q)=>{let $=new oi(C,F,q.length);return q.forEach(([B,T,I,w,N=0],k)=>$.setMatrixAt(k,D.compose(B,E.setFromAxisAngle(x,N),new rt(T,I,w)))),$.castShadow=!1,i.add($),$},K=(C,F,q,$)=>{let B=Math.max(1,Math.round((F-C)*$e*240/q));for(let T=0;T<=B;T++)$(m(C,F,T/B),T)},U=(C,F,q)=>n(new Gs(new cs(C),Math.max(12,C.length*3),F,6),q,!1,!1),et=(C,F=.22)=>s(C,{emissive:C,emissiveIntensity:F}),dt=(C,F,q,$,B,T=30)=>{let I=Math.max(3,Math.round(q/9)),w=Math.max(2,Math.round($/11)),N=(Z,Dt,wt,Yt)=>{for(let qt=0;qt<I;qt++)for(let jt=0;jt<w;jt++){let it=(qt+.3)*Dt/I,ut=(jt+.28)*wt/w,L=Dt/I*.4,Ft=wt/w*.5;Yt(it,ut,L,Ft,(qt*7+jt*13+Math.round(q))%5<3)}},k=o(512,256,(Z,Dt,wt)=>{u(Z,Dt,wt,B,7),N(Z,Dt,wt,(Yt,qt,jt,it,ut)=>{Z.fillStyle="#d8cdb8",Z.fillRect(Yt-3,qt-3,jt+6,it+6),Z.fillStyle=ut?"#ffd99a":"#1c2430",Z.fillRect(Yt,qt,jt,it)}),Z.fillStyle="rgba(0,0,0,.35)",Z.fillRect(0,0,Dt,6)}),ht=o(512,256,(Z,Dt,wt)=>{Z.fillStyle="#150c08",Z.fillRect(0,0,Dt,wt),N(Z,Dt,wt,(Yt,qt,jt,it,ut)=>{ut&&(Z.fillStyle="#ffcf86",Z.fillRect(Yt,qt,jt,it))})}),ot=new Ke({map:k,roughness:.9,emissive:"#fff",emissiveMap:ht,emissiveIntensity:.75}),nt=s("#2b2320"),Mt=new Ue(new ln(q,$,T),[ot,ot,nt,nt,ot,ot]),[tt,ft]=e(F+T/2,C);return Mt.position.copy(t(tt,ft,$/2-.5)),Mt.rotation.y=-C*$e,i.add(Mt),Mt},lt=(C,F,q,$,B=-.2)=>{let T=[];for(let w=C;w<F;w+=3){let N=Math.min(F,w+3),k=(ht,ot)=>t(...e(ht===null?h(Math.max(-45,Math.min(45,ot)))+12:ht,ot),B);T.push([k(q,w),k(q,N),k($,N),k($,w)])}let I=o(256,256,(w,N)=>{w.fillStyle="#16344f",w.fillRect(0,0,N,N);for(let k=0;k<420;k++)w.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][k%3],w.fillRect(a()*N,a()*N,8+a()*34,1.5)});I.wrapS=I.wrapT=An,n(r(T,w=>[w,0,w+1,6]),new Ke({map:I,emissive:"#fff",emissiveMap:I,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Pe}),!1,!1)},At=(C,F,q,$,B,T,I)=>{let w=new hn,N=[],k=[],ht=360,ot=new ze(q),nt=new ze("#c9d3ea"),Mt=null;for(let ft=0;ft<=ht;ft++){let Z=m($,B,ft/ht),Dt=ft/ht*15,wt=F*(.45+.3*Math.sin(Dt*1.7+1)*Math.sin(Dt*.9)+T*(.24*Math.abs(Math.sin(Dt*4.3))+.13*Math.abs(Math.sin(Dt*9.1+2))+.1*a())),Yt=[Z,Math.max(4,wt)];if(Mt){let qt=t(...e(C,Mt[0]),-5),jt=t(...e(C,Z),-5),it=t(...e(C,Mt[0]),Mt[1]),ut=t(...e(C,Z),Yt[1]),L=F*.52,Ft=I?[Math.max(-4,Math.min(Mt[1],L+a()*F*.1)),Math.max(-4,Math.min(Yt[1],L+a()*F*.1))]:[Mt[1],Yt[1]],Et=t(...e(C,Mt[0]),Ft[0]),Bt=t(...e(C,Z),Ft[1]);for(let[pt,_t]of[[[qt,jt,Bt,qt,Bt,Et],ot],[[Et,Bt,ut,Et,ut,it],nt]])for(let kt of pt)N.push(kt.x,kt.y,kt.z),k.push(_t.r,_t.g,_t.b)}Mt=Yt}w.setAttribute("position",new He(N,3)),w.setAttribute("color",new He(k,3));let tt=new Ue(w,new je({vertexColors:!0,side:Pe,fog:!1}));tt.renderOrder=-1,i.add(tt)},ct=(C,F,q)=>{let $=[],B=[];if(K(C,F,q==="palm"?11:q==="pine"?7:11,(I,w)=>{let N=M(I)+3+a()*9,k=I+(a()-.5)*1.2,[ht,ot]=e(N,k),nt=(R(I),0),Mt=!R(I),tt=q==="palm"?(Mt?52:30)+a()*9:q==="pine"?(Mt?46:26)+a()*10:(Mt?42:20)+a()*5;if(q==="pine"){$.push([t(ht,ot,tt*.1),.8,tt*.2,.8]);for(let[ft,Z,Dt]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])B.push([t(ht,ot,tt*ft),tt*Z,tt*Dt,tt*Z,a()*6])}else if(q==="palm"){$.push([t(ht,ot,tt/2),.7,tt,.7]);for(let ft=0;ft<9;ft++)B.push([t(ht,ot,tt),1,1,1,ft*.7+a()*.3])}else{$.push([t(ht,ot,tt*.3),.9,tt*.6,.9]);for(let ft=0;ft<9;ft++)B.push([t(ht+(a()-.5)*13,ot+(a()-.5)*9,tt*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),A(new ke(.8,1,1,6),s(q==="palm"?"#7a6248":"#4b3626"),$),q==="pine")A(new zs(1,1,8),et("#1f4a2a",.28),B);else if(q==="palm"){let I=[];for(let w=0;w<5;w++){let N=w/5,k=(w+1)/5,ht=(ot,nt)=>new rt(ot*9.5,1.6*Math.sin(ot*2.6)-ot*ot*5,nt*1.25*Math.sin(Math.PI*Math.min(.97,ot+.08)));I.push([ht(N,-1),ht(k,-1),ht(k,1),ht(N,1)])}A(r(I),s("#3d7a35",{side:Pe,emissive:"#3d7a35",emissiveIntensity:.3}),B)}else A(new Ss(1,1),et("#e9a3bd",.3),B)},bt=(C,F)=>{let q=et(F,.35),$=420,B=(ot,nt)=>{let[Mt,tt]=e($,C),ft=C*$e;return t(Mt+ot*Math.cos(ft),tt-ot*Math.sin(ft),nt)},T=150;for(let ot of[-60,60])n(new ln(7,92,7),q,!1,!1).position.copy(B(ot,46));let I=ot=>{let nt=Math.abs(ot);return nt<=60?30+60*(nt/60)**2:90-62*((nt-60)/90)},w=[];for(let ot=-T;ot<=T;ot+=10)w.push(B(ot,I(ot)));U(w,1.5,q);let N=n(new ln(T*2,4,9),q,!1,!1);N.position.copy(B(0,26)),N.rotation.y=-C*$e;let k=[],ht=[];for(let ot=-T+8;ot<T;ot+=8){let nt=I(ot)-26;nt>2&&k.push([B(ot,26+nt/2),.5,nt,.5]),ht.push([B(ot,I(ot)+1),1,1,1])}A(new ln(1,1,1),q,k),A(new yn(1,6,5),new je({color:"#ffe2a8",fog:!1}),ht)},xt=[],Vt={hills:C=>At(1250,C*1.5,"#33304a",-178,178,.25),mountains:(C,F="#3a3f63",q=1)=>{At(1500,C*1.7,F,-178,178,1,q),At(1300,C*.62,"#2b2d49",-178,178,.5)},brick:(C,F,q,$,B)=>dt(C,Math.max(F,h(Math.max(-45,Math.min(45,C)))+(R(C)?14:58)),q,$,B),flats:(C,F)=>{let q=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],$=0;K(C,F,40,B=>{let T=48+a()*10,I=h(B)+62;dt(B,I,36,T,q[$++%5],26);let w=[];for(let N=0;N<4;N++){let k=(ht,ot,nt)=>{let[Mt,tt]=e(I+6+ot*4,B),ft=B*$e;return t(Mt+ht*Math.cos(ft),tt-ht*Math.sin(ft),T-.5+nt)};w.push([k(-14,N,N*2.2),k(14,N,N*2.2),k(14,N+1,N*2.2),k(-14,N+1,N*2.2)],[k(-14,N+1,N*2.2),k(14,N+1,N*2.2),k(14,N+1,N*2.2+2.2),k(-14,N+1,N*2.2+2.2)])}n(r(w),s(c.colors.seat,{side:Pe}),!1,!1)})},palms:(C,F)=>ct(C,F,"palm"),pines:(C,F)=>ct(C,F,"pine"),blossoms:(C,F)=>ct(C,F,"blossom"),rocks:C=>{let F=[];for(let $=0;$<46;$++){let B=a(),T=C+(a()-.5)*13,I=M(T)-(R(T)?6:0)+a()*16,w=(R(T)?3:34)+(1-Math.abs(T-C)/6.5)*17*B,N=4+a()*5;F.push([t(...e(I,T),w),N,N*.8,N,a()*6])}A(new Pi(1,0),s("#7d6a58",{flatShading:!0}),F),n(new zs(23,R(C)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(t(...e(M(C)+15,C),R(C)?9:24)),Vt.jet(C,3,R(C)?24:58,0,M(C)-(R(C)?4:2))},jet:(C,F,q,$,B)=>{for(let T=0;T<F;T++){let I=C+(F>1?(T/(F-1)-.5)*($||3.4):0);xt.push([t(...e(B??M(I)+4,I),0),q])}},fountain:(C,F)=>{let q=[];for(let T=C;T<F;T+=2){let I=Math.min(F,T+2),w=3;q.push([t(...e(h(T)+3,T),w),t(...e(h(I)+3,I),w),t(...e(h(I)+34,I),w+2),t(...e(h(T)+34,T),w+2)])}n(r(q),new Ke({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Pe,roughness:.2}),!1,!1);let $=(F-C)*$e*200,B=Math.max(3,Math.round($/9));for(let T=0;T<B;T++){let I=m(C+1,F-1,T/(B-1));xt.push([t(...e(h(I)+14,I),3),17+9*Math.sin(T*1.4)**2])}},water:(C,F)=>lt(C,F,null,900),pool:C=>{let F=h(C),q=j(C)+.3,$=(I,w,N=q)=>t(...e(F+w,C+I),N),B=[[$(-4.4,1.5),$(4.4,1.5),$(4.4,30),$(-4.4,30)]];n(r(B),s("#c9b79a",{side:Pe}),!1),n(r([[$(-3,5,q+.3),$(3,5,q+.3),$(3,17,q+.3),$(-3,17,q+.3)]]),new je({color:"#39c3ee",side:Pe}),!1,!1),n(r([[$(-4.4,30,0),$(4.4,30,0),$(4.4,30,16),$(-4.4,30,16)]]),s("#8d6a4c",{side:Pe}),!1);let T=[];for(let I=0;I<7;I++)T.push([$(-4+I*1.3,22,q+4),2.6,1.3,2.6]);A(new zs(1,1,10),et("#e8ddc4",.3),T)},stacks:C=>{for(let B of[-3,3]){let T=M(C)+16,[I,w]=e(T,C+B);n(new ke(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(t(I,w,31));for(let k of[50,62])n(new ke(4,3.1,4,16),et("#c8423a",.3),!1).position.copy(t(I,w,k))}let[F,q]=e(M(C)+16,C),$=n(new ln(44,13,12),et("#d9d3c4",.25),!0);$.position.copy(t(F,q,7.5)),$.rotation.y=-C*$e},truss:()=>{let C=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),F=(T,I,w)=>{let N=[];for(let k=0;k<=24;k++){let ht=k/24*2-1;N.push(t(ht*250,T-60*ht*ht,46+I*(1-ht*ht)))}return U(N,w,C),N},q=[];for(let T=0;T<4;T++)q.push([F(272+T*22,34+T*9,1.3),F(272+T*22,26+T*9,.8)]);let $=[];for(let[T,I]of q)for(let w=1;w<24;w++){let N=T[w],k=I[w+(w%2?0:-1)],ht=N.distanceTo(k),ot=new Ue(new ke(.5,.5,ht,5),C);ot.position.copy(N).add(k).multiplyScalar(.5),ot.quaternion.setFromUnitVectors(x,N.clone().sub(k).normalize()),i.add(ot)}let B=[];for(let T=0;T<3;T++)for(let I=0;I<24;I++)B.push([q[T][0][I],q[T][0][I+1],q[T+1][0][I+1],q[T+1][0][I]]);n(r(B),s("#3a4658",{side:Pe,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let T of[-1,1])n(new ln(16,58,60),s("#4b5566"),!1,!1).position.copy(t(T*252,240,28))},fan:()=>{let C=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),F=330,q=170,$=[];for(let T=0;T<=30;T++){let I=Math.PI*T/30;$.push(t(Math.cos(I)*q*1.25,F,34+Math.sin(I)*q*.72))}U($,3,C);let B=[];for(let T=0;T<30;T++)B.push([t(0,F+1,34),$[T],$[T+1],t(0,F+1,34)]);n(r(B),new je({color:"#2b3f5c",side:Pe,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let T=0;T<=30;T+=2.5){let I=$[Math.round(T)];U([t(0,F-1,34),t(0,F-1,34).lerp(I,.5),I],1.1,C)}for(let T of[.4,.7])U($.map(I=>t(0,F-1,34).lerp(I,T)),.8,C)},dome:()=>{let C=new Ue(new yn(330,36,14,0,6.284,0,1.5),new je({color:"#8e97a6",side:Sn,fog:!1}));C.scale.y=.58,C.position.copy(t(0,100,0)),i.add(C);let F=new Ue(new yn(327,36,14,0,6.284,0,1.5),new je({color:"#5c6675",wireframe:!0,fog:!1}));F.scale.y=.58,F.position.copy(C.position),i.add(F);let q=new Ue(new ke(322,322,72,48,1,!0),new je({color:"#39424f",side:Sn,fog:!1}));q.position.copy(t(0,100,20)),i.add(q);for(let[$,B]of[[205,118],[150,138]]){let T=[];for(let I=0;I<=48;I++)T.push(t(Math.cos(I/24*Math.PI)*$,100+Math.sin(I/24*Math.PI)*$,B));U(T,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let C=o(256,128,($,B,T)=>{$.clearRect(0,0,B,T),$.fillStyle="#f4f6fa",$.fillRect(0,0,B,26),$.beginPath(),$.moveTo(0,26),$.lineTo(0,120),$.quadraticCurveTo(B*.06,60,B*.25,52),$.quadraticCurveTo(B*.45,46,B*.5,70),$.quadraticCurveTo(B*.55,46,B*.75,52),$.quadraticCurveTo(B*.94,60,B,120),$.lineTo(B,26),$.fill(),$.globalCompositeOperation="destination-out";for(let I=0;I<8;I++)$.fillRect(10+I*31,31,17,13);$.globalCompositeOperation="source-over"});C.wrapS=An;let F=[],q=[];for(let $=-45;$<45;$+=3){let B=(I,w)=>t(...e(h(I)+49,I),w),T=(c.hiTop||34)+21;F.push([B($,T-12),B($+3,T-12),B($+3,T),B($,T)]),q.push([B($,T/2),.6,T,.6])}n(r(F,$=>[$*.5,0,$*.5+.5,1]),new Ke({map:C,transparent:!0,alphaTest:.4,side:Pe,emissive:"#fff",emissiveMap:C,emissiveIntensity:.38}),!1,!1),A(new ln(1,1,1),s("#d9dfe8"),q)},zigzag:(C,F)=>{let q=[],$=Math.round((F-C)/2.6),B=[];for(let T=0;T<$;T++){let I=m(C,F,T/$),w=m(C,F,(T+1)/$),N=ht=>40+(ht%2?6:0),k=(ht,ot,nt)=>t(...e(h(ht)+ot,ht),N(nt)+(ot-22)*.1);q.push([k(I,22,T),k(w,22,T+1),k(w,52,T+1),k(I,52,T)]),T%2===0&&B.push([t(...e(h(I)+47,I),21),.7,42,.7])}n(r(q),s("#e6e9ee",{side:Pe,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),A(new ke(1,1,1,6),s("#c9d0da"),B)},span:bt,arch:C=>{let[F,q]=e(640,C),$=[];for(let B=0;B<=40;B++){let T=B/40*2-1,I=150*(1-(Math.cosh(T*2.1)-1)/(Math.cosh(2.1)-1));$.push(t(F+T*78,q,I))}n(new Gs(new cs($),90,4.2,3),new Ke({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:C=>{let[F,q]=e(620,C),$=et("#b9c0ca",.35),B=(T,I,w,N,k=$)=>{n(new ke(T,I,w,18),k,!1,!1).position.copy(t(F,q,N))};B(2.6,7,116,58),B(11,7,7,117),B(11,11,4,122,new je({color:"#ff6a5a",fog:!1})),B(6,10,5,127),B(1.8,2.6,24,141),B(.4,1.2,28,166)},pins:C=>{let F=c.board[1],q=(c.board[2]||47)+12,$=C*$e,B=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let T=0;T<7;T++){let I=(T-3)*8.4,[w,N]=e(F,C),k=t(w+I*Math.cos($),N-I*Math.sin($),q+8);n(new ke(.3,.3,8,6),d,!1,!1).position.copy(k).setY(q+4);let ot=new Ms;for(let Mt=0;Mt<16;Mt++){let tt=Mt/16*6.283,ft=Mt%2?1.5:3.7;ot[Mt?"lineTo":"moveTo"](Math.cos(tt)*ft,Math.sin(tt)*ft)}let nt=n(new Co(ot),new je({color:B[T],side:Pe,fog:!1}),!1,!1);nt.position.copy(k),nt.rotation.y=-$}}};Object.assign(Vt,{flag:C=>{let[F,q]=e(h(C)+74,C);n(new ke(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(t(F,q,34)),g.push(Gh({V:t,add:n,paper:o},F,q,67,19,10,.4))},pens:(C,F)=>{let q=(c.seats[_((C+F)/2)]?.[0]||11)-.6,$=(k,ht,ot)=>t(...e(h(k)+1.2+(q-1.2)*ht,k),ot),B=(k,ht,ot)=>{let nt=[];for(let Mt=C;Mt<F-.01;Mt+=1.5){let tt=Math.min(F,Mt+1.5);nt.push([$(Mt,k,ot),$(tt,k,ot),$(tt,ht,ot),$(Mt,ht,ot)])}return nt};n(r(B(0,1,.1)),s("#7d5236",{side:Pe}),!1),n(r(B(.3,.72,.18)),s("#356b26",{side:Pe}),!1);let T=(C+F)/2,I=n(r([[$(T,0,0),$(T,1,0),$(T,1,5),$(T,0,2.6)]]),s("#1f5a40",{side:Pe}),!1),w=[];for(let k of[-1,1])for(let ht=0;ht<6;ht++)w.push([$(T+k*(3+ht*.8),.86,.9),1.1,1.8,1]);A(new ke(.42,.5,1,8),s("#e4e8ee"),w);let N=w.map(([k])=>[k.clone().setY(2.1),1,1,1]);A(new yn(.36,8,6),s("#c98f68"),N);for(let k of[-1,1]){let ht=n(new yn(3,16,6,0,7,0,1.2),s("#96633f"),!1);ht.scale.set(1,.12,.8),ht.position.copy($(T+k*5.4,.5,0))}},ladder:()=>{let C=l[0],F=l[1],q=.085,[$,B]=e(C.r,C.d),[T,I]=e(F.r,F.d),w=Math.hypot(T-$,I-B),N=(T-$)/w,k=(I-B)/w,ht=k,ot=-N,nt=ht*-$+ot*-B>0?1:-1,Mt=(wt,Yt)=>t($+N*(w*q+wt)+ht*nt*.35,B+k*(w*q+wt)+ot*nt*.35,Yt),tt=C.h1,ft=[];for(let wt of[-.7,.7])ft.push([Mt(wt,tt*.66),.16,tt*.68,.16]);A(new ln(1,1,1),s("#dfe8e2"),ft);let Z=Math.atan2(k,N),Dt=[];for(let wt=tt*.34;wt<tt;wt+=.95)Dt.push([Mt(0,wt),1.4,.11,.11,Z]);A(new ln(1,1,1),s("#dfe8e2"),Dt)},backwall:(C,F)=>{let q=[],$=[],B=[],T=w=>{let N=c.seats[_(w)];return[h(w)+N[1]+.4,N[3]]};for(let w=C;w<F-.01;w+=1.5){let N=Math.min(F,w+1.5),[k,ht]=T(w),[ot,nt]=T(N-.01),Mt=(tt,ft,Z)=>t(...e(ft,tt),Z);q.push([Mt(w,k,0),Mt(N,ot,0),Mt(N,ot,nt+6),Mt(w,k,ht+6)]),$.push([Mt(w,k-.5,ht+6.05),Mt(N,ot-.5,nt+6.05),Mt(N,ot+.7,nt+6.05),Mt(w,k+.7,ht+6.05)]),B.push([Mt(w,k-.15,ht+3),.35,6,.35,w*$e])}n(r(q),s("#35705a",{side:Pe,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r($),s("#5d9a80",{side:Pe}),!1),A(new ln(1,1,1),s("#2b5a48"),B);let I=(w,N,k,ht,ot,nt=512)=>{let[Mt,tt]=T(w),ft=o(nt,Math.round(nt*k/N),ot),Z=new Fn,Dt=new Ue(new ln(N+.8,k+.8,1),s("#1b3a2e")),wt=new Ue(new En(N,k),new je({map:ft,fog:!1}));wt.position.z=.56,Z.add(Dt,wt),Z.position.copy(t(...e(Mt+3,w),tt+6+ht+k/2)),Z.lookAt(t(0,0,30)),i.add(Z);for(let Yt of[-N*.36,N*.36]){let[qt,jt]=e(Mt+3.6,w),it=w*$e;n(new ke(.4,.5,tt+6+ht,8),d,!1,!1).position.copy(t(qt+Yt*Math.cos(it),jt-Yt*Math.sin(it),(tt+6+ht)/2))}};I(-4.6,22,11,3.5,(w,N,k)=>{w.fillStyle="#071224",w.fillRect(0,0,N,k),w.textBaseline="middle",w.fillStyle="#f5a623",w.font=`400 ${k*.2}px 'Bebas Neue',Impact,sans-serif`,w.textAlign="center",w.fillText("LINE SCORE",N/2,k*.15),w.fillStyle="#fff",["GUEST","HOME"].forEach((ht,ot)=>{let nt=k*(.46+ot*.3);w.font=`400 ${k*.22}px 'Bebas Neue',Impact,sans-serif`,w.textAlign="left",w.fillText(ht,N*.06,nt),w.textAlign="center",["3 7 0","4 8 1"][ot].split(" ").forEach((Mt,tt)=>{w.fillStyle=tt?"#fff":"#f5a623",w.fillText(Mt,N*(.62+tt*.14),nt),w.fillStyle="#fff"})})}),I(20.5,17,7,1.2,(w,N,k)=>{w.fillStyle="#0d1f3c",w.fillRect(0,0,N,k),w.strokeStyle="#f5a623",w.lineWidth=9,w.strokeRect(9,9,N-18,k-18),w.textAlign="center",w.textBaseline="middle",w.font=`400 ${k*.58}px 'Bebas Neue',Impact,sans-serif`,w.fillStyle="#fff",w.fillText("CAGE NIGHT",N/2,k*.54)}),I(29.5,17,7,1.2,(w,N,k)=>{w.fillStyle="#f2efe2",w.fillRect(0,0,N,k),w.fillStyle="#b0273a",w.textAlign="center",w.textBaseline="middle",w.font=`400 ${k*.58}px 'Bebas Neue',Impact,sans-serif`,w.fillText("HIT IT HERE",N/2,k*.54)})},redseat:C=>{let F=c.seats[_(C)];if(!F)return;let q=.62,$=n(new ln(1.7,1.9,1.5),new je({color:"#e0202c"}),!1,!1);$.position.copy(t(...e(h(C)+m(F[0],F[1],q),C),m(F[2],F[3],q)+1.1)),$.rotation.y=-C*$e}});let j=C=>{let F=_(C);return Math.max(l[F].h1,l[F+1].h0)};for(let[C,...F]of c.props)Vt[C]?.(...F);if(xt.length){let C=new je({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:Li});C.onBeforeCompile=$=>{$.uniforms.clock=b,$.vertexShader=`uniform float clock;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let F=new ke(.35,1,1,8,6,!0);F.translate(0,.5,0),A(F,C,xt.map(([$,B])=>[$,1.1,B,1.1]));let q=xt.map(([$,B])=>{let T=new Bs(new xs({map:p,color:"#9fd4ff",transparent:!0,opacity:.32,blending:Li,depthWrite:!1}));return T.scale.set(11,B*.9,1),T.position.copy($),T.position.y+=B*.55,T});i.add(...q)}}function Ux({S:i,V:t,pol:e,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(nt=>nt[0]==="dome"))return h;let f=pd((a.seed||11)+77),u=a.city??.7,d=(a.props||[]).filter(nt=>nt[0]==="water"),p=(a.props||[]).filter(nt=>nt[0]==="brick"||nt[0]==="flats"),b=(a.props||[]).filter(nt=>nt[0]==="span"),m=(a.props||[]).filter(nt=>nt[0]==="arch"||nt[0]==="needle"),g=.32,_=Math.cos(g),R=Math.sin(g),M=132,D=88,E=24,x={clippingPlanes:[c]},A=[[o[0],-45],[o.at(-1),45]].map(([nt,Mt])=>e(nt.r*1.12,Mt)),K=(nt,Mt,[tt,ft])=>{let Z=bn((nt*tt+Mt*ft)/(tt*tt+ft*ft),0,1);return Math.hypot(nt-tt*Z,Mt-ft*Z)},U=(nt,Mt,tt=0)=>{let ft=Math.hypot(nt,Mt),Z=Math.atan2(nt,Mt)/$e,Dt=Math.abs(Z),wt=a.boston&&Z>-37&&Z<-9;return ft>1130||!wt&&A.some(Yt=>K(nt,Mt,Yt)<150+tt)||Dt<=50&&ft<l(bn(Z,-45,45))+(wt?34:80)+tt||wt&&[[-128,158],[-62,232]].some(([Yt,qt])=>Math.hypot(nt-Yt,Mt-qt)<19)||d.some(([,Yt,qt])=>Z>Yt-1&&Z<qt+1&&ft<915)||p.some(([Yt,qt,jt])=>Yt==="flats"?Z>qt-4&&Z<jt+4&&ft<l(bn(Z,-45,45))+116:Dt<=60&&Math.abs(Z-qt)<22&&ft<370)||m.some(Yt=>{let[qt,jt]=e(Yt[0]==="arch"?640:620,Yt[1]);return Math.hypot(nt-qt,Mt-jt)<(Yt[0]==="arch"?96:34)})?!1:!b.some(Yt=>Math.abs(Z-Yt[1])<24&&Math.abs(ft-420)<34)},et=new qe,dt=new Yn,lt=new rt(0,1,0),At=new ze,ct=(nt,Mt)=>[nt*_-Mt*R,nt*R+Mt*_],bt=(nt,Mt,tt,ft)=>{if(!tt.length)return;let Z=new oi(nt,Mt,tt.length);tt.forEach(([Dt,wt,Yt,qt,jt,it,ut,L],Ft)=>{Z.setMatrixAt(Ft,et.compose(t(Dt,wt,Yt),dt.setFromAxisAngle(lt,ut),new rt(qt,jt,it))),ft&&Z.setColorAt(Ft,At.set(L))}),i.add(Z),tt.close&&h.push(Z)},xt=[],Vt=[],j=[],C=[],F=[],q=9,$=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],B=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let nt=-q;nt<=q;nt++)for(let Mt=-13;Mt<=13;Mt++){let tt=f()<.05+.1*(1-u),ft=4,Z=2,Dt=(M-E)/ft,wt=(D-E)/Z;for(let Yt=0;Yt<ft;Yt++)for(let qt=0;qt<Z;qt++){let[jt,it]=ct(nt*M+(Yt+.5)*Dt-(M-E)/2,Mt*D+(qt+.5)*wt-(D-E)/2),ut=Math.hypot(jt,it);if(!U(jt,it)){f();continue}if(tt||f()<.1*(1.4-u)){for(let _t=0;_t<3;_t++){let kt=5+f()*4;C.push([jt+(f()-.5)*Dt,it+(f()-.5)*wt,kt*.95+2,kt,kt*1.05,kt,f()*6,["#24482b","#2c5530","#1d3d28"][_t]])}continue}let L=bn((ut-420)/560,0,1),Ft=f()<.1+L*(.25+.6*u),Et=Ft?30+f()**1.8*(26+74*L*(.35+u)):15+f()*13,Bt=Dt-1.5-f()*3,pt=wt-3-f()*5;(Ft?Vt:xt).push([jt,it,Et/2-.5,Bt,Et,pt,g,(Ft?B:$)[Math.floor(f()*(Ft?5:7))]]),!Ft&&f()<.62&&j.push([jt,it,Et-.5,Bt+1.4,5+f()*4,pt+1.4,g,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(f()*4)]])}for(let[Yt,qt]of[[-M/2,-D/2],[0,-D/2],[-M/2,0],[M/4,-D/2],[-M/4,-D/2]]){let[jt,it]=ct(nt*M+Yt,Mt*D+qt);if(U(jt,it,6)&&(F.push(t(jt,it,11)),f()<.75)){let ut=4.2+f()*3,[L,Ft]=ct(nt*M+Yt+9,Mt*D+qt+9);C.push([L,Ft,ut+2.5,ut,ut*1.1,ut,0,"#28502e"])}}}let T=(nt,Mt,tt)=>r(256,256,(ft,Z)=>{ft.fillStyle="#000",ft.fillRect(0,0,Z,Z);for(let Dt=0;Dt<Mt;Dt++)for(let wt=0;wt<nt;wt++)f()<tt&&(ft.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(f()**1.5*4)],ft.globalAlpha=.35+f()*.65,ft.fillRect((wt+.28)*Z/nt,(Dt+.26)*Z/Mt,Z/nt*.44,Z/Mt*.5));ft.globalAlpha=1}),I=(nt,Mt,tt,ft)=>new Ke({roughness:.9,emissive:"#fff",emissiveMap:T(nt,Mt,tt),emissiveIntensity:ft,...x}),w=new Ke({color:"#8b8794",roughness:1,...x}),N=new ln(1,1,1),k=nt=>[nt,nt,w,w,nt,nt],ht=([nt,Mt])=>{let tt=Math.atan2(nt,Mt)/$e;return!!a.boston&&tt>-40&&tt<-6&&Math.hypot(nt,Mt)<l(tt)+96},ot=(nt,Mt,tt)=>{bt(nt,Mt,tt.filter(Z=>!ht(Z)),!0);let ft=tt.filter(ht);ft.close=!0,bt(nt,Mt,ft,!0)};ot(N,k(I(4,3,.5,.8)),xt),ot(N,k(I(7,11,.34,.6)),Vt);{let nt=new hn,Mt=[-.5,0,.5],tt=[.5,0,.5],ft=[.5,0,-.5],Z=[-.5,0,-.5],Dt=[-.5,1,0],wt=[.5,1,0];nt.setAttribute("position",new He([Mt,tt,wt,Mt,wt,Dt,ft,Z,Dt,ft,Dt,wt,tt,ft,wt,Z,Mt,Dt].flat(),3)),nt.computeVertexNormals(),ot(nt,new Ke({roughness:.95,...x}),j)}ot(new Ss(1,1),new Ke({roughness:1,emissive:"#16301c",emissiveIntensity:.5,...x}),C),F.length&&i.add(new ys(new hn().setFromPoints(F),new os({color:"#ffc67a",size:7,map:Fx(r),transparent:!0,depthWrite:!1,blending:Li,...x})));{let nt=r(528,352,(Z,Dt,wt)=>{let Yt=Dt/M;Z.fillStyle="#262a36",Z.fillRect(0,0,Dt,wt),Z.fillStyle="#39403c",Z.fillRect(E/2*Yt,E/2*Yt,Dt-E*Yt,wt-E*Yt),Z.strokeStyle="#5a5d68",Z.lineWidth=6,Z.strokeRect(E/2*Yt,E/2*Yt,Dt-E*Yt,wt-E*Yt),Z.fillStyle="rgba(240,205,130,.5)";for(let qt=0;qt<12;qt++)Z.fillRect(qt*Dt/12,-1,Dt/26,3),Z.fillRect(-1,qt*wt/12,3,wt/26);for(let[qt,jt]of[[0,0],[Dt/2,0],[Dt/4,0],[Dt*.75,0],[0,wt/2]])for(let[it,ut]of[[0,0],[Dt,0],[0,wt],[Dt,wt]]){let L=Z.createRadialGradient(qt+it,jt+ut,0,qt+it,jt+ut,70);L.addColorStop(0,"rgba(255,196,120,.55)"),L.addColorStop(1,"rgba(255,196,120,0)"),Z.fillStyle=L,Z.fillRect(0,0,Dt,wt)}});nt.wrapS=nt.wrapT=An;let Mt=new En(2640,2640),tt=Mt.attributes.uv;for(let Z=0;Z<tt.count;Z++)tt.setXY(Z,tt.getX(Z)*2640/M+.5,tt.getY(Z)*2640/D+.5);Mt.rotateX(-Math.PI/2);let ft=n(Mt,new Ke({map:nt,emissive:"#fff",emissiveMap:nt,emissiveIntensity:.35,roughness:1}),!1,!1);ft.rotation.y=g,ft.position.y=-.4}{let nt=r(4096,256,(tt,ft,Z)=>{tt.clearRect(0,0,ft,Z);for(let[Dt,wt,Yt]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let qt=0;qt<ft;){let jt=Yt*(.4+f()),it=Z*wt*(.22+f()**2.2*.7*(.35+.65*u)+.08);tt.fillStyle=Dt,tt.fillRect(qt,Z-it,jt+1,it),tt.fillStyle="#ffd9a0";for(let ut=0;ut<jt*it/260;ut++)tt.globalAlpha=.25+f()*.6,tt.fillRect(qt+2+f()*(jt-4),Z-it+4+f()*(it-6),2,2);tt.globalAlpha=1,qt+=jt}}),Mt=new Ue(new ke(1190,1190,150,96,1,!0),new je({map:nt,side:Sn,transparent:!0,alphaTest:.5,fog:!1}));nt.wrapS=An,nt.repeat.x=2,Mt.position.y=70,i.add(Mt)}return h}var Fx=i=>i(64,64,(t,e)=>{let n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)});function Ox({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h,blown:f}){let u=new qe,d=new Yn,p=new rt(0,1,0),b=[],m=[],g=200,_=new ln(1,1,1),R=(z,X,st,Q=0)=>{let[J,Ot]=e(X,45*z);return t(J+z*st*Math.SQRT1_2,Ot-st*Math.SQRT1_2,Q)},M=(z,X,st)=>{if(!st.length)return;let Q=new oi(z,X,st.length);return st.forEach(([J,Ot,ee,vt,pe=0],Qt)=>Q.setMatrixAt(Qt,u.compose(J,d.setFromAxisAngle(p,pe),new rt(Ot,ee,vt)))),i.add(Q),Q},D=(z,X,st,Q,J,Ot,ee=!0)=>{let vt=n(_,Ot,ee);return vt.scale.set(X,st,Q),vt.position.copy(z),vt.rotation.y=J,vt},E=(z,X,st)=>Ks(bn((z-X)/(st-X),0,1)),x=(z,X,st)=>(z*X-st)*Math.SQRT1_2,A=(z,X,st)=>(z*X+st)*Math.SQRT1_2,K=o(256,256,(z,X)=>{z.clearRect(0,0,X,X),z.strokeStyle="rgba(196,203,206,.85)",z.lineWidth=5;for(let st=-8;st<=8;st++)z.beginPath(),z.moveTo(st*32,0),z.lineTo(st*32+X,X),z.stroke(),z.beginPath(),z.moveTo(st*32+X,0),z.lineTo(st*32,X),z.stroke()});K.wrapS=K.wrapT=An;let U=new Ke({map:K,transparent:!0,side:Pe,depthWrite:!1,roughness:.6,metalness:.2}),et=s("#aeb6ba",{metalness:.5,roughness:.45}),dt=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),lt=(z,X,st,Q=.3)=>{let J=[],Ot=[],ee=[],vt=[];z.slice(0,-1).forEach((Qt,zt)=>{let me=z[zt+1],ge=Qt.distanceTo(me),le=Math.max(1,Math.round(ge/9)),se=-Math.atan2(me.z-Qt.z,me.x-Qt.x);J.push([Qt,me,me.clone().setY(me.y+X),Qt.clone().setY(Qt.y+X)]),Ot.push(ge);for(let fe=0;fe<=le;fe++)ee.push([Qt.clone().lerp(me,fe/le).add(new rt(0,X/2,0)),.17,X,.17]);let xe=Qt.clone().lerp(me,.5);xe.y+=X,vt.push(new qe().compose(xe,new Yn().setFromEuler(new Ii(0,se,Math.atan2(me.y-Qt.y,Math.hypot(me.x-Qt.x,me.z-Qt.z)),"YXZ")),new rt(ge+.1,Q,Q)))});let pe=new oi(_,st,vt.length);vt.forEach((Qt,zt)=>pe.setMatrixAt(zt,Qt)),i.add(pe),n(r(J,Qt=>[0,0,Ot[Qt]/3,X/3]),U,!1,!1),M(new ke(1,1,1,6),et,ee)},At=new qe().makeScale(0,0,0),ct=z=>{b.forEach(st=>{st.visible=!!z});let X=z&&z.A.clone().sub(z.E).setY(0).normalize();for(let st of m){let Q=st.hide?.(z);st.at.forEach((J,Ot)=>st.m.setMatrixAt(Ot,(Q?Q[Ot]:X&&J.clone().sub(z.E).dot(X)<215)?At:st.was[Ot])),st.m.instanceMatrix.needsUpdate=!0}};ct.all=z=>{b.forEach(st=>{st.visible=!0});let X=z.map(st=>st.A.clone().sub(st.E).setY(0).normalize());for(let st of m){let Q=z.map(J=>st.hide?.(J));st.at.forEach((J,Ot)=>st.m.setMatrixAt(Ot,z.some((ee,vt)=>Q[vt]?Q[vt][Ot]:J.clone().sub(ee.E).dot(X[vt])<150)?At:st.was[Ot])),st.m.instanceMatrix.needsUpdate=!0}};let bt=z=>o(256,512,(X,st,Q)=>{if(X.clearRect(0,0,st,Q),z==="pine"){X.fillStyle="#4b3a2c",X.fillRect(st/2-4,Q*.1,8,Q*.9);for(let vt=Q*.04,pe=0;vt<Q*.86;vt+=Q*.033,pe++){let Qt=(8+vt/Q*118)*(.72+a()*.42);for(let zt of[-1,1])for(let me=0;me<26;me++){let ge=a(),le=st/2+zt*ge*Qt,se=vt+ge*12+(a()-.5)*17;X.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],X.globalAlpha=.9,X.beginPath(),X.ellipse(le,se,5+a()*9,2+a()*3,zt*.35,0,7),X.fill()}}X.globalAlpha=1;return}let J=z==="birch",Ot=J?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],ee=(vt,pe,Qt,zt,me,ge)=>{let le=vt+Math.sin(Qt)*zt,se=pe-Math.cos(Qt)*zt;if(X.strokeStyle=Ot[ge>3?0:1],X.lineWidth=Math.max(1.1,me),X.lineCap="round",X.beginPath(),X.moveTo(vt,pe),X.quadraticCurveTo((vt+le)/2+(a()-.5)*zt*.16,(pe+se)/2,le,se),X.stroke(),!ge){if(z==="oak")for(let fe=0;fe<2;fe++)a()<.5&&(X.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],X.fillRect(le+a()*6-3,se+a()*6-3,4,3));return}let xe=ge>4?2:2+(a()<.55?1:0);for(let fe=0;fe<xe;fe++)ee(le,se,Qt*.82+(fe-(xe-1)/2)*(.52+a()*.28)+(a()-.5)*.16,zt*(.68+a()*.16),me*.64,ge-1);ge>2&&ee(vn(vt,le,.6),vn(pe,se,.6),Qt+(a()<.5?-1:1)*(.6+a()*.35),zt*.6,me*.45,ge-2)};ee(st/2,Q,(a()-.5)*.1,Q*(J?.3:.27),J?9:15,6)}),xt=(()=>{let z=new En(1,1),X=z.clone().rotateY(Math.PI/2),st=oc([z,X]);return st.translate(0,.5,0),st})(),Vt=(z,X,st,Q=0)=>{n(new ke(.16,.3,st,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(t(z,X,Q+st/2)),n(new yn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(t(z,X,Q+st+.2)),f.push(Gh({V:t,add:n,paper:o},z,X,Q+st-.7,9.5,5.2,.18))};if(l.own===2)return Bx({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:M,put:D,run:lt,link:U,pipe:et,yellow:dt,box:_,offOf:x,alongOf:A,later:b,woods:m,paintTree:bt,cross:xt,flagpole:Vt}),ct;if(l.own===4)return ld({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,people:h,by:R,many:M,put:D,run:lt,link:U,pipe:et,box:_,offOf:x,alongOf:A,later:b,woods:m,cross:xt,flagpole:Vt}),ct;if(l.own===5)return dd({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:M,put:D,run:lt,link:U,pipe:et,yellow:dt,box:_,later:b,woods:m,cross:xt}),ct;let j=l.own===3,C=Math.SQRT1_2,F=(z,X={})=>s(z,{side:Pe,...X}),q=11,$=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],B=z=>{let X=0;for(;X<$.length-2&&z>$[X+1][0];)X++;let[st,Q,J]=$[X],[Ot,ee,vt]=$[X+1],pe=E(z,st,Ot);return[vn(Q,ee,pe),vn(J,vt,pe)]},T=(z,X)=>Math.max(q*E(-X,...B(z)),8*E(-(z+X)*C,31,58)*(1-E((X-z)*C,45,120)))*(1-.72*E(-z,74,126)*E(-X,-40,20)),I=(z,X)=>11*E(Math.max(-z-17,Math.hypot(z,X)-g-7),0,50)*E(X,118,165)*(1-E(z,50,130)),w=(z,X,st=0)=>{let Q=T(z,X)-I(z,X)+st-(j?q:0),J=-100-X,Ot=z+12;return j?t((J-Ot)*C,(J+Ot)*C,Q):t((z-X)*C,(z+X)*C,Q)},N=(z,X)=>j?[(X-z)*C-12,-100-(z+X)*C]:[(z+X)*C,(X-z)*C],k=(z,X)=>({P:z,turn:X,by:(st,Q,J,Ot=0)=>{let[ee,vt]=e(Q,45*st);return z(ee+st*J*C,vt-J*C,Ot)}}),ht=k((z,X,st=0)=>w((z+X)*C,(X-z)*C,st),j?Math.PI/2:0),ot=k((z,X,st=0)=>w((X-z)*C-12,-100-(z+X)*C,st),j?0:-Math.PI/2),nt=j?Math.PI*.75:Math.PI/4,Mt=(z,X,st)=>{let Q=!1;for(let J=0,Ot=z.length-1;J<z.length;Ot=J++){let[ee,vt]=z[J],[pe,Qt]=z[Ot];vt>st!=Qt>st&&X<(pe-ee)*(st-vt)/(Qt-vt)+ee&&(Q=!Q)}return Q},tt=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],ft=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],Z=(z,X)=>{let st=new cs(z.map(([Ot,ee])=>new rt(Ot,0,ee))).getPoints(28),Q=[],J=[];return st.forEach((Ot,ee)=>{let vt=st[Math.max(0,ee-1)],pe=st[Math.min(st.length-1,ee+1)],Qt=Math.hypot(pe.x-vt.x,pe.z-vt.z),zt=-(pe.z-vt.z)/Qt*X/2,me=(pe.x-vt.x)/Qt*X/2;Q.push([Ot.x+zt,Ot.z+me]),J.unshift([Ot.x-zt,Ot.z-me])}),[...Q,...J]},Dt=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],wt=Dt.map((z,X)=>Z(z,X>1?26:21)),Yt=Dt.map((z,X)=>Z(z,X>1?33:28)),qt=[271,-36],jt=(z,X)=>[qt[0]+z*Math.cos(X*$e),qt[1]+z*Math.sin(X*$e)],it=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(z,X)=>jt(86,48-X*8))],ut=[[196,-27],[230,-27],[230,28],[196,28]],L=[[256,-174],[256,-136],[314,-146],[316,-180]],Ft=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],Et=(z,X)=>{let[st,Q]=e(z,X);return[(st+Q)*C,(Q-st)*C]},Bt=(z,X)=>{let[st,Q]=e(z,X);return[(Q-st)*C-12,-100-(st+Q)*C]},pt=(z,X,st=-45,Q=45)=>Array.from({length:31},(J,Ot)=>z(X,vn(st,Q,Ot/30))),_t=(z,X,st)=>z>0?[X,-st]:[-st,X],kt=(z,X,st)=>z>0?[st-12,-100-X].map((Q,J)=>J?Q:-st-12):[X-12,-100+st];{let X=o(2048,2048,(vt,pe)=>{let Qt=pe/1040,zt=(fe,Se)=>{vt.beginPath(),fe.forEach((Ye,y)=>vt[y?"lineTo":"moveTo"](...Ye)),vt.closePath(),vt.fillStyle=Se,vt.fill()},me=(fe,Se,Ye,y,G,Rt,St,It=1.6,he)=>{for(let ye=0;ye<fe;ye++){let _e=vn(y,Rt,a()),Te=vn(G,St,a());he&&!he(_e,Te)||(vt.globalAlpha=Ye*(.4+a()*.6),vt.fillStyle=Se[Math.floor(a()*Se.length)],vt.fillRect(_e,Te,.5+a()*It,.5+a()*It*.7))}vt.globalAlpha=1};vt.setTransform(Qt,0,0,Qt,460*Qt,520*Qt),vt.fillStyle="#6a5037",vt.fillRect(-460,-520,1040,1040),me(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),zt(Ft,"#526f30"),me(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(fe,Se)=>Mt(Ft,fe,Se));{let[fe,Se]=[-398,-161],Ye="#97846f",y=(Rt,St)=>[fe+(Rt+St)*C,Se+(Rt-St)*C],G=(Rt,St,It,he)=>{vt.beginPath(),vt.arc(Rt,St,It,0,6.2832),vt.fillStyle=he,vt.fill()};vt.save(),zt([y(-6,-6),y(240,-6),y(240,240),y(-6,240)],"rgba(0,0,0,0)"),vt.clip(),G(fe+60,Se,95,Ye),vt.restore(),zt([y(7,7),y(84,7),y(84,84),y(7,84)],"#526f30"),G(fe,Se,14,Ye),G(fe+60,Se,9,Ye),vt.strokeStyle="#efece2",vt.lineWidth=.6;for(let Rt of[y(300,0),y(0,300)])vt.beginPath(),vt.moveTo(fe,Se),vt.lineTo(...Rt),vt.stroke()}zt([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),zt([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let fe of[-16,-21.5])zt([[92,fe],[92,fe-1.6],[199,fe-5.6],[199,fe-3.6]],"rgba(118,104,76,.55)");zt([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[fe,Se]of[[118,6.5],[165,6]])vt.beginPath(),vt.arc(fe,-36,Se,0,6.2832),vt.fillStyle="#96765f",vt.fill();me(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),me(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),zt([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),me(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),zt([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let fe of Yt)zt(fe,"#857d6c");for(let[fe,Se]of[...wt.map(Ye=>[Ye,"#737477"]),[tt,"#978d7b"],[ft,"#7e7d7b"],[ut,"#85837e"],[it,"#8f8e8a"],[L,"#a08a68"]]){zt(fe,Se);let Ye=fe.map(G=>G[0]),y=fe.map(G=>G[1]);me(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...Ye),Math.min(...y),Math.max(...Ye),Math.max(...y),1,(G,Rt)=>Mt(fe,G,Rt))}{let fe=(Se,Ye,y)=>{vt.beginPath(),vt.arc(...Se,Ye,0,6.2832),vt.fillStyle=y,vt.fill()};vt.save(),zt([jt(-4,0),jt(86,-45),jt(110,0),jt(86,45)],"rgba(0,0,0,0)"),vt.clip(),fe(jt(30,0),40,"#9b8f7d"),vt.restore(),fe(jt(0,0),7,"#9b8f7d"),fe(jt(32,0),3,"#b3a893"),vt.strokeStyle="#f2efe6",vt.lineWidth=.7;for(let Se of[-45,45])vt.beginPath(),vt.moveTo(...jt(1,Se)),vt.lineTo(...jt(85,Se)),vt.stroke()}{let fe=5,Se=()=>(fe=fe*16807%2147483647)/2147483647;for(let Ye=0;Ye<14e3;Ye++){let y=69+Se()*351,G=-325+Se()*164;Mt(tt,y,G)&&(vt.globalAlpha=.2+Se()*.3,vt.fillStyle=["#c9c1b2","#6c6354","#857a68","#b3a998"][Ye%4],vt.fillRect(y,G,.5+Se()*1.2,.5+Se()*.9))}vt.globalAlpha=1}{let fe=vt.createLinearGradient(-97,0,-46,0);fe.addColorStop(0,"rgba(106,80,55,1)"),fe.addColorStop(.25,"rgba(106,80,55,1)"),fe.addColorStop(1,"rgba(106,80,55,0)"),vt.fillStyle=fe,vt.fillRect(-97,-81,52,56),me(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let ge=fe=>{vt.save(),vt.beginPath(),[fe(0,0),...pt(fe,200)].forEach((Se,Ye)=>vt[Ye?"lineTo":"moveTo"](...Se)),vt.clip();for(let Se=-45;Se<60;Se++)vt.fillStyle=Se&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",vt.fillRect(-440,Se*9.5,880,9.5),vt.fillRect(Se*9.5,-440,9.5,880);vt.restore()},le="#4b6b2c",se="#96765f",xe="#6d6e69";zt([...pt(Et,201),_t(1,200,7),_t(1,80,14),_t(1,40,24),_t(1,0,24),[-24,-14],[-24,0],_t(-1,40,24),_t(-1,80,14),_t(-1,200,7)],le),ge(Et),zt([[-20,-20],[58,-19],...pt((fe,Se)=>{let[Ye,y]=e(fe,Se);return[(Ye+y+50)*C,(y+50-Ye)*C]},59,-78,78).reverse(),[-19,58]],se),zt([[6,6],[64,4],[66,66],[4,64]],le);{let[fe,Se]=Et(50,0);vt.beginPath(),vt.arc(fe,Se,5.6,0,6.2832),vt.fillStyle=se,vt.fill()}zt([...pt(Bt,201),kt(1,200,25),kt(1,0,28),kt(-1,0,25),kt(-1,200,5.5)],le),ge(Bt);{let[fe,Se]=Bt(43,0);vt.beginPath(),vt.arc(fe,Se,58,0,6.2832),vt.fillStyle=xe,vt.fill(),zt([kt(1,48,27.4),kt(1,-3,28.4),kt(-1,-3,25.8),kt(-1,51,20.4),[fe,Se]],xe)}vt.strokeStyle="#efece2",vt.lineWidth=.5;for(let[fe,Se]of[[Et,45],[Et,-45],[Bt,45],[Bt,-45]])vt.beginPath(),vt.moveTo(...fe(2,Se)),vt.lineTo(...fe(200,Se)),vt.stroke()});X.anisotropy=8;let st=188,Q=1130,J=new En(Q,Q,st,st);J.rotateX(-Math.PI/2);let Ot=J.attributes.position,ee=J.attributes.uv;for(let vt=0;vt<Ot.count;vt++){let pe=Ot.getX(vt)+45,Qt=-Ot.getZ(vt)-12,zt=w(pe,Qt,-.25);Ot.setXYZ(vt,zt.x,zt.y,zt.z),ee.setXY(vt,bn((pe+460)/1040,.004,.996),bn(1-(Qt+520)/1040,.004,.996))}J.computeVertexNormals(),n(J,new Ke({map:X,roughness:1}),!1)}let Jt=F("#1b5a3f",{roughness:.85}),P=F("#17181b",{roughness:1}),S=z=>{let X=[];for(let st=-45;st<=45;st+=3)X.push(z.P(...e(g+.3,st)));return X},W=(z,X,st)=>{let Q=[],J=(Ot,ee)=>z.P(...e(g-.1,Ot),ee);for(let Ot=0;Ot<6;Ot++){let ee=vn(X,st,Ot/6),vt=vn(X,st,(Ot+1)/6);Q.push([J(ee,.15),J(vt,.15),J(vt,3.7),J(ee,3.7)])}n(r(Q),Jt,!0)};lt(S(ht),4,dt,.4),lt(S(ot),4,dt,.4),W(ht,-9,4),W(ot,-10,-.8),W(ot,.4,9),lt([ht.by(1,68,19),ht.by(1,130,12),ht.by(1,g,7),ht.P(...e(g+.3,45))],4,dt,.3),lt([ht.by(-1,75,19),ht.by(-1,140,12),ht.by(-1,g,7),ht.P(...e(g+.3,-45))],4,et,.22);for(let z of[-1,1])lt([ht.by(z,6,25),ht.by(z,42,20)],5,et,.2);let Tt=(z,X)=>z>0?28-(X-1)*.015:25.4-(X-1)*.1;for(let[z,X,st,Q]of[[1,21,45,60],[-1,24,48,76]]){let J=Ot=>ot.by(z,Ot,Tt(z,Ot));lt([ot.P(...e(g+.3,45*z)),J(g),J(Q)],4,dt,.3),lt([J(Q),J(st)],5,et,.2),lt([J(X),J(6)],5,et,.2)}for(let z of[ht,ot])M(new ke(1,1,1,8),s("#f2c81e"),[-1,1].map(X=>[z.P(...e(g+.6,45*X),6),.3,12,.3]));let Nt=()=>{let z=ot,X=14,st=(vt,pe,Qt)=>[(vt*pe+vt*Qt)*C,(pe-Qt)*C],Q=[st(-1,1,Tt(-1,1)),[-10.5,-22.8],[.5,-25.2],[11.5,-24],st(1,1,Tt(1,1))],J=(vt,pe,Qt,zt=0)=>{let[me,ge]=Q[vt],[le,se]=Q[vt+1];return z.P(vn(me,le,pe),vn(ge,se,pe)+zt,Qt)},Ot=[],ee=[];lt(Q.map(vt=>z.P(...vt)),X,et,.2);for(let vt=0;vt<4;vt++){Ot.push([J(vt,0,X),J(vt,1,X),J(vt,1,X+3.2,3.6),J(vt,0,X+3.2,3.6)]);let pe=vt?0:.3,Qt=vt<3?1:.97;ee.push([J(vt,pe,.1,.3),J(vt,Qt,.1,.3),J(vt,Qt,4.7,.3),J(vt,pe,4.7,.3)])}n(r(Ot,()=>[0,0,4,1.6]),U,!1,!1),n(r(ee),P,!0)};((z,X,st,Q,J)=>{lt([z.by(-1,4,26),z.P(-X,st),z.P(X,st),z.by(1,4,26)],Q,et,.2),n(r([[z.P(-X,st,Q),z.P(X,st,Q),z.P(X,st+4,Q+3.5),z.P(-X,st+4,Q+3.5)]],()=>[0,0,9,2]),U,!1,!1),n(r([[z.P(-J,st+.3,.1),z.P(J,st+.3,.1),z.P(J,st+.3,4.6),z.P(-J,st+.3,4.6)]]),P,!0)})(ht,14,-25,13,11),Nt();{let z=ht,X=(J,Ot,ee,vt,pe,Qt,zt)=>{let me=z.P(J,Ot,0);return me.y=z.P(J,-45,0).y+ee,D(me,vt,pe,Qt,z.turn,zt)};X(2,-45,4.6,10,9.6,8,s("#23914c")),X(2,-45,9.7,11.4,.6,9.6,s("#17633a")),X(2,-40.9,6.4,5,3,.25,s("#1a743c")),X(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let st=[],Q=[z.by(-1,46,28),z.by(-1,8,32),z.P(-15,-30),z.P(15,-30),z.by(1,8,32),z.by(1,40,28)];Q.slice(0,-1).forEach((J,Ot)=>{let ee=Q[Ot+1],vt=J.distanceTo(ee),pe=Math.atan2(-(ee.z-J.z),ee.x-J.x);for(let Qt=0;Qt<vt;Qt+=1.75)for(let zt=0;zt<3;zt++)st.push([J.clone().lerp(ee,(Qt+zt%2*.8)/vt).setY(j?-q+.5+zt*.95:.5+zt*.95),1.9+a()*.8,1.1,1.5,pe+a()*.25])}),M(new Pi(.62,0),s("#74757a",{flatShading:!0}),st)}let ie=(()=>{let z=o(256,256,(X,st,Q)=>{X.fillStyle="#27315c",X.fillRect(0,0,st,Q);for(let J=0;J<Q;J+=16)X.fillStyle="rgba(0,0,12,.4)",X.fillRect(0,J,st,2.6),X.fillStyle="rgba(255,255,255,.05)",X.fillRect(0,J+3,st,3)});return new Ke({map:z,roughness:.75,side:Pe})})(),gt=F("#f1f1ec",{roughness:.6}),Ct=s("#8b8a86");{let z=ot,X=-2,st=-36,Q=9.6,J=5.2,Ot=zt=>(zt&&b.push(zt),zt),ee=(zt,me,ge,le,se,xe,fe)=>Ot(D(z.P(zt,me,ge),le,se,xe,z.turn,fe)),vt=s("#4f6fae",{roughness:.8}),pe=s("#8a7660"),Qt=(zt,me,ge)=>z.P(X+zt,st+me,ge);ee(X,st,.5,20,1,11,Ct),ee(X,st,4.4,19,7.4,10.2,vt);for(let zt of[-1,1])ee(X+zt*6.4,st+J+.1,4.6,5.4,6.4,.3,s("#456099"));ee(X,st+J+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),ee(X,st,8.2,19.5,.4,10.7,s("#1c2446"));{let le=[[Qt(-Q,J,8.3),Qt(Q,J,8.3),Qt(Q,J,19),Qt(-Q,J,19)],[Qt(Q,-J,8.3),Qt(-Q,-J,8.3),Qt(-Q,-J,17.4),Qt(Q,-J,17.4)],...[-1,1].map(xe=>[Qt(xe*Q,-J,8.3),Qt(xe*Q,J,8.3),Qt(xe*Q,J,19),Qt(xe*Q,-J,17.4)])];Ot(n(r(le,xe=>xe<2?[0,0,1.4,1]:[0,0,.8,1]),ie,!0));let se=(xe,fe,Se)=>Qt(xe,fe,Se+(fe+J)/(2*J)*(19-17.4)+17.4);Ot(n(r([[se(-Q-.9,J+1.4,.95),se(Q+.9,J+1.4,.95),se(Q+.9,-J-3.4,.95),se(-Q-.9,-J-3.4,.95)]]),F("#4a4d50"),!0)),Ot(n(r([[se(-Q-.9,J+1.4,-.35),se(Q+.9,J+1.4,-.35),se(Q+.9,J+1.4,.95),se(-Q-.9,J+1.4,.95)],[se(-Q-.9,-J-3.4,-.1),se(Q+.9,-J-3.4,-.1),se(Q+.9,-J-3.4,.95),se(-Q-.9,-J-3.4,.95)],...[-1,1].map(xe=>[se(xe*(Q+.9),-J-3.4,-.1),se(xe*(Q+.9),J+1.4,-.35),se(xe*(Q+.9),J+1.4,.95),se(xe*(Q+.9),-J-3.4,.95)]),[se(-Q-.9,J+1.4,-.1),se(Q+.9,J+1.4,-.1),se(Q+.9,-J-3.4,-.1),se(-Q-.9,-J-3.4,-.1)]]),gt,!0))}for(let zt of[-1,1])ee(X+zt*3.75,st+J+.15,15.6,6.6,4.4,.25,s("#1f2850")),ee(X+zt*7.15,st+J+.2,15.6,.25,4.5,.3,gt),ee(X+zt*9.45,st+J+.1,13.6,.3,10.4,.3,gt),ee(X+zt*3.75,st+J+.22,13.3,6.8,.2,.3,gt);ee(X,st+J+.22,15.6,.55,4.8,.35,s("#e9e4c9")),ee(X,st+J+.2,11.2,9.4,2.4,.25,gt);{let Ye=function(y){Ot(M(_,pe,y))},zt=-Q-2.7,me=[],ge=(y,G,Rt,St,It,he)=>me.push([Qt(y,G,Rt),St,It,he,z.turn]);ge(zt,2.2,8.4,5.2,.35,6.2);for(let y of[zt-2.4,zt+2.4])for(let G of[5,-.7])ge(y,G,4.2,.4,8.4,.4);for(let[y,G,Rt,St]of[[zt,5.1,5.2,.25],[zt-2.5,2.2,.25,6]]){ge(y,G,11.7,Rt,.3,St),ge(y,G,9.2,Rt,.2,St);let It=8;for(let he=0;he<=It;he++)ge(y+(Rt>1?(he/It-.5)*Rt:0),G+(St>1?(he/It-.5)*St:0),10.2,.16,3,.16)}let le=11,se=-1,xe=.98,fe=8.4/le;for(let y=0;y<le;y++){let G=se-y*xe,Rt=8.4-(y+1)*fe;ge(zt,G,Rt+.1,4.2,.2,1.1),ge(zt-2.2,G,Rt+1.75,.16,3.4,.16),ge(zt+2.2,G,Rt+1.75,.16,3.4,.16)}Ye(me);let Se=[];for(let y of[zt-2.2,zt+2.2])for(let[G,Rt]of[[3.45,.3],[.1,.7]])Se.push([Qt(y,se+.5,8.4+G-.4),Qt(y,se-le*xe+.4,G),Qt(y,se-le*xe+.4,G+Rt),Qt(y,se+.5,8.4+G+Rt-.4)]);Ot(n(r(Se),F("#8a7660"),!0)),ee(X-Q-.1,st+1.6,11.9,.25,6.6,3,gt)}}let te=o(512,128,(z,X,st)=>{z.fillStyle="#d3ad77",z.fillRect(0,0,X,st);for(let Q=0;Q<170;Q++){z.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,z.lineWidth=1+a()*2;let J=a()*st;z.beginPath(),z.moveTo(0,J),z.bezierCurveTo(X*.3,J+a()*14-7,X*.6,J+a()*14-7,X,J),z.stroke()}z.fillStyle="rgba(70,40,15,.45)";for(let Q=0;Q<8;Q++)z.fillRect(Q*64,0,1.8,st)}),oe=new Ke({map:te,roughness:.85,side:Pe}),V=F("#4b372b"),Ut=F("#4a4d50"),yt=s("#c59d64"),Gt=(z,X,st,Q,J,Ot,ee,vt,pe)=>{let Qt=J+Ot,zt=Math.PI/2-X*Math.PI/4+z.turn,me=(y,G,Rt)=>z.by(X,y,G,Rt),ge=(y,G,Rt,St,It,he,ye=he)=>[me(y,Rt,It),me(G,St,It),me(G,St,ye),me(y,Rt,he)],le=ie,se=ee?1:0,xe=(st+Q)/2,fe=Q-st;n(r([ge(st,Q,Qt,Qt,se,7.9),ge(st,st,J,Qt,se,9,7.9),ge(Q,Q,J,Qt,se,9,7.9)],y=>y?[0,0,.5,1]:[0,0,3,1]),le,!0),n(r([ge(st+.2,Q-.2,Qt-.15,Qt-.15,se,7.8),ge(st+.15,st+.15,J+.5,Qt,se,8.8,7.8),ge(Q-.15,Q-.15,J+.5,Qt,se,8.8,7.8)],y=>y?[0,0,.5,1]:[0,0,1,1]),ee?V:oe,!1),ee&&D(me(xe,(J+Qt)/2,.5),fe,1,Ot,zt,Ct),n(r([[me(st-1,J-1.8,9.9),me(Q+1,J-1.8,9.9),me(Q+1,Qt+1,8.1),me(st-1,Qt+1,8.1)]]),Ut,!0),n(r([ge(st-1,Q+1,J-1.85,J-1.85,8.8,9.95),ge(st-1.05,st-1.05,J-1.8,Qt+1,9.1,9.95,8.15).map((y,G)=>G===1?me(st-1.05,Qt+1,7.3):y),ge(Q+1.05,Q+1.05,J-1.8,Qt+1,9.1,9.95,8.15).map((y,G)=>G===1?me(Q+1.05,Qt+1,7.3):y),ge(st-1,Q+1,Qt+1.05,Qt+1.05,7.4,8.15)]),gt,!1);let Se=[],Ye=s("#24272b");for(let y=0;y<5;y++)Se.push([me(vn(st+.3,Q-.3,y/4),J,4.5),y%4?.35:.8,9,y%4?.35:.8,zt]);if(M(_,gt,Se.filter((y,G)=>!(G%4)||!ee)),ee&&M(_,Ye,Se.filter((y,G)=>G%4)),ee||M(_,gt,[st,Q].map(y=>[me(y,Qt,4),.8,8,.8,zt])),D(me(xe,Qt-1.6,se+1.6),fe-2,.3,1.5,zt,ee?s("#4a608c"):yt),D(me(xe,Qt-.5,se+2.9),fe-2,1.2,.3,zt,ee?s("#4a608c"):yt),pe&&(n(r([ge(Q-5,Q,J-.1,J-.1,0,9)],()=>[0,0,.5,1]),ie,!0),n(r([ge(Q-4.9,Q-.1,J+.1,J+.1,0,8.9)],()=>[0,0,.3,1]),oe,!1),M(_,gt,[[me(Q-5,J-.1,4.5),.5,9,.5,zt]])),n(r([ge(st,Q-(pe?9:5),J,J,0,ee?6:pe?8.6:3.8)],()=>[0,0,fe/3,1.6]),U,!1,!1),ee){let y=[],G=[];for(let ye of[-.3,0,.3])for(let _e of[Qt+.1,Qt-.3])y.push([me(xe+ye*fe,_e,6.2),2.9,1.7,.25,zt]),G.push([me(xe+ye*fe,_e+(_e>Qt?.1:-.1),6.2),2.3,1.1,.3,zt]);M(_,gt,y),M(_,s("#2b3440"),G),n(new ke(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(me(X<0?Q-2.4:st+2.4,J+3,2.5));let St=o(512,64,(ye,_e,Te)=>{ye.fillStyle="#f4f5f2",ye.fillRect(0,0,_e,Te),ye.fillStyle="#27407c",ye.font="bold 50px Arial",ye.textAlign="center",ye.textBaseline="middle",[...vt].forEach((Ne,Oe)=>ye.fillText(Ne,_e/2+(Oe-(vt.length-1)/2)*50,Te/2+3))}),It=J-2,he=(ye,_e)=>me(xe-X*ye,It,_e);n(r([[he(-4.4,8.75),he(4.4,8.75),he(4.4,9.95),he(-4.4,9.95)]],()=>[0,0,1,1]),new Ke({map:St,side:Pe}),!1,!1)}};Gt(ht,1,42,68,18,10,!1,"",!0),Gt(ht,-1,46,74,18,10,!1),Gt(ot,1,21,45,27.4,10,!0,"VISITORS"),Gt(ot,-1,24,48,21.6,10,!0,"HOME");let Ht=(z,X)=>M(_,X,z.flatMap(([st,Q])=>{let J=(Ot,ee,vt)=>st.clone().add(new rt(Ot*Math.cos(Q)+vt*Math.sin(Q),ee,-Ot*Math.sin(Q)+vt*Math.cos(Q)));return[[J(0,2.5,0),6.4,.25,2.6,Q],[J(0,1.5,2.4),6.4,.2,.9,Q],[J(0,1.5,-2.4),6.4,.2,.9,Q],[J(-2,1.2,0),.3,2.4,3.6,Q],[J(2,1.2,0),.3,2.4,3.6,Q]]}));Ht([[ot.by(-1,15,29.5),nt],[ot.by(1,12,34),nt+Math.PI/2],[w(133,-25.5),nt],[w(144,-26),nt]],s("#2b56a8")),Ht([[ot.by(-1,58,25),nt],[w(155,-26.5),nt],[w(214,-20),nt],[w(214,23),nt]],s("#6b5a49"));{let st=Math.cos(nt+Math.PI/2),Q=Math.sin(nt+Math.PI/2),J=w(140,-76),Ot=(y,G,Rt)=>new rt(J.x+y*st+Rt*Q,J.y+G,J.z-y*Q+Rt*st),ee=[],vt=["#77736c","#8a857b","#625f5a","#7f7566"].map(y=>s(y,{flatShading:!0})),pe=[[],[],[],[]],Qt=nt+Math.PI/2;D(Ot(0,1.35,0),6,2.9,3.5,Qt,s("#4a4742"));for(let y=0;y<5;y++){let G=.28+y*.6,Rt=y%2*.55;for(let St of[-1,1]){for(let It=-3.2+Rt;It<3.3;It+=1.08)pe[Math.floor(a()*4)].push([Ot(It+a()*.2,G,St*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,Qt+a()*.2-.1]);for(let It=-1.5+Rt;It<1.6;It+=1.05)pe[Math.floor(a()*4)].push([Ot(St*(3.12+a()*.22),G,It),.7,.56+a()*.1,.95+a()*.25,Qt+a()*.2-.1])}}pe.forEach((y,G)=>M(new Pi(.62,0),vt[G],y.map(([Rt,St,It,he,ye])=>[Rt,St,It,he,ye])));let zt=13,me=Array.from({length:zt},(y,G)=>{let Rt=G/zt*6.2832,St=.9+a()*.2;return[Math.cos(Rt)*5.3*St,Math.sin(Rt)*3.2*St]}),ge=[],le=(y,G,Rt)=>me.map(([St,It],he)=>Ot(St*y,G+Math.sin(he*2.3+Rt)*.08,It*y)),se=le(.9,2.85,0),xe=le(1,3.3,1),fe=le(.97,3.85,2),Se=le(.6,4.02,3),Ye=Ot(0,4.05,0);for(let y=0;y<zt;y++){let G=(y+1)%zt;ge.push([se[G],se[y],xe[y],xe[G]],[xe[G],xe[y],fe[y],fe[G]],[fe[G],fe[y],Se[y],Se[G]],[Se[G],Se[y],Ye,Ye],[se[y],se[G],Ot(0,2.85,0),Ot(0,2.85,0)])}n(r(ge),F("#8b8a84",{flatShading:!0}),!0)}D(w(272,58,2.8),9,4.6,6,nt-.3,s("#b3282a")),D(w(272,58,5.3),9.4,.4,6.4,nt-.3,s("#2a2c30"));{let z=[];for(let J=-48;J<106;J+=6)z.push([w(J,-60.5,.3),5.8,1.5,1.6,nt]);M(_,s("#86857f"),z);let[X,st]=[177,-51];D(w(X,st,4),20,8.4,8,nt,s("#d9d8cd"));let Q=[];for(let J=-9;J<=9;J++)for(let Ot of[-4.05,4.05])Q.push([w(X+J,st+Ot,4),.25,7.8,.2,nt]);M(_,s("#bfbeb2"),Q)}lt([[198,-44],[150,-44],[104,-43],[103,-25]].map(([z,X])=>w(z,X)),8,et,.2);{let z=n(new yn(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);z.scale.set(1,.13,1),z.position.copy(w(118,-36,-.15)),M(_,s("#f2efe6"),[[w(118,-36,.5),.45,.16,1.9,nt],[w(165,-36,.06),1.4,.2,1.4,nt+Math.PI/4]])}{let z=new Fn,X=s("#1f5a3a",{roughness:.8}),st=s("#eef0ea",{roughness:.6}),Q=o(256,128,(zt,me,ge)=>{zt.fillStyle="#6f7376",zt.fillRect(0,0,me,ge);for(let le=0;le<12;le++)for(let se=-1;se<18;se++)zt.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,zt.fillRect(se*16+le%2*8,le*ge/12,15,ge/12-1)}),J=new Ke({map:Q,roughness:.95,side:Pe});z.position.copy(w(213,4)),z.rotation.y=(j?Math.PI/2:0)-Math.PI/4,i.add(z);let Ot=(zt,me,ge,le,se,xe,fe)=>{let Se=new Ue(_,fe);return Se.scale.set(zt,me,ge),Se.position.set(le,se,xe),Se.castShadow=Se.receiveShadow=!0,z.add(Se),Se};Ot(22,9,11,0,4.5,-1,X);for(let zt of[-10.8,10.8])Ot(.9,9,.9,zt,4.5,7.2,st),Ot(.7,9,.7,zt,4.5,4.5,st);Ot(10.5,4.6,.3,.6,5.6,4.6,st),Ot(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let zt=1;zt<6;zt++)Ot(9.7,.08,.35,.6,3.7+zt*.63,4.75,s("#b9bab3"));Ot(11.4,.35,1.6,.6,3.3,5.2,st),Ot(2.2,2.6,.3,-7.8,5.6,4.6,st),Ot(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let zt=0;zt<4;zt++)Ot(2.2,.6,.2,8.6,7.2-zt*.85,4.6,st);let ee=(zt,me,ge)=>new rt(zt,me,ge),vt=new Ue(r([[ee(-12.2,9.1,8.6),ee(12.2,9.1,8.6),ee(12.2,13,-1),ee(-12.2,13,-1)],[ee(-12.2,13,-1),ee(12.2,13,-1),ee(12.2,9.1,-8),ee(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),J);vt.castShadow=!0,z.add(vt),Ot(24.6,.8,.4,0,8.9,8.6,st);for(let zt of[-11.05,11.05]){let me=new Ue(r([[ee(zt,9,7.6),ee(zt,9,-7),ee(zt,12.8,-1),ee(zt,12.8,-.9)]]),F("#1f5a3a"));z.add(me)}for(let zt of[13,21.4]){let me=new Ue(new ke(1,1,3,10),s("#191b1e"));me.position.set(zt,1.5,2.6),z.add(me)}let pe=[],Qt=(zt,me,ge,le,se)=>{for(let xe=0;xe<se;xe++)pe.push([w(vn(zt,ge,xe/(se-1)),vn(me,le,xe/(se-1)),.7),3.4,1.7,1.8,nt+a()*.3])};Qt(203,-28,228,-28,5),Qt(230,-22,230,24,7),Qt(203,29,228,29,5),M(_,s("#5d5e60"),pe)}Vt(...(z=>[z.x,-z.z])(ht.P(...e(g+4,-3.7))),34,ht.P(...e(g+4,-3.7)).y),n(new ke(.14,.22,30,7),et,!1).position.copy(ot.P(...e(g+7,1),15));{let z=[],X=[];for(let[le,se]of[[-17,24],[-26,14]]){let xe=fe=>-fe*$e+ot.turn;for(let fe=0;fe<5;fe++){let Se=Ye=>{let[y,G]=e(g+9+fe*2.3,le);return ot.P(y+Ye*Math.cos(le*$e),G-Ye*Math.sin(le*$e),1.2+fe*1.2)};z.push([Se(0),se,.28,1.4,xe(le)]);for(let Ye of[-se/2+.2,0,se/2-.2]){let y=Se(Ye),G=1.2+fe*1.2;y.y-=G/2,X.push([y,.2,G,.2,xe(le)])}}}M(_,s("#b9bec2",{metalness:.4,roughness:.4}),z),M(_,s("#6f767b"),X);let[st,Q]=e(g+15,4),J=[];for(let le=0;le<16;le++){let se=le/16*6.283;J.push([ot.P(st+Math.cos(se)*9,Q+Math.sin(se)*7,.5),2.6,1.8,2,a()*3])}M(new Pi(.6,0),s("#8b8984",{flatShading:!0}),J),M(new yn(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([le,se,xe])=>[ot.P(st+le,Q+se,xe*.6),xe,xe,xe]));let Ot=(le,se,xe)=>ot.by(1,le,se,xe),ee=[],vt=[],pe=Math.PI/4+ot.turn;for(let[le,se,xe,fe]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])ee.push([Ot(le,xe,0),Ot(se,fe,0),Ot(se,fe,11),Ot(le,xe,11)]);ee.push([Ot(100,45,11),Ot(168,45,11),Ot(168,59,11),Ot(100,59,11)]),n(r(ee,le=>le===2||le===3?[0,0,5,4]:[0,0,22,le===4?5:4]),U,!1,!1);for(let le of[100,117,134,151,168]){for(let se of[45,59])vt.push([Ot(le,se,5.5),.3,11,.3,pe]);vt.push([Ot(le,52,11),.3,.3,14,pe])}for(let le of[45,59])vt.push([Ot(134,le,11),68,.3,.3,pe]);M(_,et,vt);let Qt=s("#e0a92a"),zt=s("#2f62b5"),me=s("#b8402f"),ge=(le,se,xe,fe,Se,Ye,y,G=0)=>D(w(le,se,xe),fe,Se,Ye,nt+G,y);for(let le of[268,288]){ge(le,-154,5,.6,10,.6,zt);for(let se of[-1,1]){let xe=ge(le,-154+se*2,5,.45,10.6,.45,zt);xe.rotation.order="YXZ",xe.rotation.x=se*.38}}ge(278,-154,10,21,.5,.5,zt);for(let le of[274,282])ge(le,-154,2,2,.3,1,s("#22252a")),ge(le,-154,6,.1,8,.1,et);ge(302,-157,5,8,.5,8,Qt);for(let[le,se]of[[298,-161],[306,-161],[298,-153],[306,-153]])ge(le,se,5.5,.6,11,.6,zt);ge(302,-157,11.2,9.4,.6,9.4,me);{let le=ge(293,-157,2.7,12,.3,3,Qt);le.rotation.order="YXZ",le.rotation.z=.46;for(let se of[-1.5,1.5]){let xe=ge(293,-157+se,3,12,.9,.2,me);xe.rotation.order="YXZ",xe.rotation.z=.46}ge(308,-157,2.8,.3,5.6,2.6,zt)}for(let[le,se]of[[259,-214],[259,-206],[279,-6]])D(w(le,se,4),4,8,4,nt,s("#2f7a4b")),D(w(le,se,8.2),4.4,.5,4.4,nt,s("#e9ecea"));lt([jt(26,72),...Array.from({length:13},(le,se)=>jt(85,48-se*8)),jt(26,-72)].map(([le,se])=>w(le,se)),3.4,dt,.35),lt([jt(18,84),jt(-9,40),jt(-9,-40),jt(18,-84)].map(([le,se])=>w(le,se)),8,et,.2),M(_,s("#fff"),[jt(50,-45),jt(70.7,0),jt(50,45)].map(([le,se])=>[w(le,se,.15),1.3,.25,1.3,nt]))}{let[z,X]=[-398,-161],st=s("#3d4348"),Q=s("#b9ad97"),J=j?0:-Math.PI/2;for(let Ot of[-1,1])D(w(z+14,X+Ot*62,3.6),30,7.2,9,J+Ot*Math.PI/4*-1+Math.PI/4*1,Q),D(w(z+14,X+Ot*62,7.6),33,.8,12,J+Ot*Math.PI/4*-1+Math.PI/4,st);lt([w(z+6,X-40),w(z-22,X-14),w(z-22,X+14),w(z+6,X+40)],16,et,.3),M(_,s("#fff"),[[z+127,X],[z+64,X-64],[z+64,X+64]].map(([Ot,ee])=>[w(Ot,ee,.2),1.4,.3,1.4,nt]))}{let z=j?ht:ot,X=o(512,j?300:256,(ge,le,se)=>{ge.fillStyle="#f4f5f2",ge.fillRect(0,0,le,se);let xe=j?74:8;ge.fillStyle="#2446a4",ge.fillRect(8,xe,le-16,se-xe-8),ge.textAlign="center",ge.font="bold 40px Arial",ge.fillStyle="#f4f5f2",ge.fillText("HOME",92,xe+46),ge.fillText("GUEST",le-96,xe+46),ge.font="bold 30px Arial",ge.fillText("INN",256,xe+140);for(let[fe,Se]of[["BALL",96],["STRIKE",256],["OUT",le-96]])ge.fillText(fe,Se,se-44);ge.fillStyle="#15181c",ge.fillRect(48,xe+58,88,66),ge.fillRect(le-140,xe+58,88,66),ge.fillRect(232,xe+24,48,78)}),[st,Q,J,Ot,ee]=j?[123,20,15,8.8,12]:[168,22,14,7,17],vt=z.by(-1,st,Q,ee),pe=new Fn,Qt=s(j?"#6a5a48":"#3b3a3c");pe.position.copy(vt),pe.lookAt(z.P(0,30,ee-3));let zt=new Ue(_,s("#83898d")),me=new Ue(new En(J,Ot),new je({map:X,color:"#c9c9c9"}));zt.scale.set(J+.4,Ot+.4,.8),zt.castShadow=!0,me.position.z=.45,pe.add(zt,me);for(let ge of[-J*.25,J*.25]){let le=new Ue(_,Qt);le.scale.set(1.1,ee,.9),le.position.set(ge,-ee/2-1,-.7),pe.add(le)}i.add(pe)}let Kt=["oak","oak","bare","bare","bare","birch","pine","pine"].map(z=>({k:z,l:[],m:new je({map:bt(z),alphaTest:.32,side:Pe,color:z==="pine"?"#b9c5b2":"#cfcdca"})})),ve=(z,X,st,Q)=>[[0,0],[Q,0],[-Q,0],[0,Q],[0,-Q]].some(([J,Ot])=>Mt(z,X+J,st+Ot)),ne=(z,X,st,Q)=>{let J=Math.hypot(z,X),Ot=Math.atan2(z,X)/$e,ee=x(1,z,X),vt=x(-1,z,X),pe=A(1,z,X),Qt=A(-1,z,X);return Math.abs(Ot)<=47&&J<g+9||pe>-34&&pe<g+12&&ee>-2&&ee<st(pe)||Qt>-34&&Qt<g+12&&vt>-2&&vt<Q(Qt)||J<52},Fe=(z,X)=>{if([tt,ut].some(J=>ve(J,z,X,5))||ve(ft,z,X,12)||Yt.some(J=>ve(J,z,X,6))||[it,L,Ft].some(J=>ve(J,z,X,4))||z>150&&z<200&&X<-24&&X>-96||z>-64&&z<200&&X<-20&&X>-104||ne((z-X)*C,(z+X)*C,()=>30,J=>J<78?36:J<130?27:12))return!0;let st=-100-X,Q=z+12;return!!ne((st-Q)*C,(st+Q)*C,J=>J>88&&J<176?66:40,()=>30)},Ee=w(45,-12),be=(z,X,st,Q,J)=>{let Ot=J??(Q?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),ee=Ot>5?.48:.7;Kt[Ot].l.push([w(z,X,-.5),st*ee,st,st*ee,a()*6])};for(let z=-500;z<560;z+=10)for(let X=-520;X<460;X+=10){let st=z+a()*9,Q=X+a()*9,J=w(st,Q),Ot=I(st,Q);if(Ot>.1&&Ot<7.5||Math.hypot(J.x-Ee.x,J.z-Ee.z)>432||Fe(st,Q))continue;let ee=[[34,0],[-34,0],[0,34],[0,-34]].some(([pe,Qt])=>Fe(st+pe,Q+Qt));if(a()>(ee?.97:.46))continue;let vt=a()<(Q<-230&&st<40&&st>-110?.75:Q<-100?.3:.24);be(st,Q,(vt?50:43)*(.72+a()*.5),vt)}for(let[z,X,st,Q]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])be(z,X,st,Q>5,Q);let Xe=[[0,0]];for(let z of[70,130,196])for(let X=-45;X<=45;X+=7.5)Xe.push(e(z,X));for(let z of[-1,1])Xe.push([z*62,26],[z*40,6]);let gn=(z,X,st)=>{let Q=z.x,J=-z.z,Ot=Math.atan2(X.x-Q,-X.z-J),ee=Xe.map(([pe,Qt])=>[Math.atan2(pe-Q,Qt-J),Math.hypot(pe-Q,Qt-J)]),vt=(pe,Qt)=>Math.abs(((pe-Qt)/$e+540)%360-180);return st.map(([pe,Qt,zt])=>{let me=pe.x-Q,ge=-pe.z-J,le=Math.hypot(me,ge),se=Math.atan2(me,ge);if(le<120&&vt(se,Ot)<85||le<Qt*.9)return!0;let xe=Math.atan(Qt*.5/le)/$e+1.5;return ee.some(([fe,Se])=>le<Se&&vt(se,fe)<xe&&z.y*(1-le/Se)<pe.y+zt*.97)})},Zn=[[t(0,j?-106:-124,j?47:54),t(0,66)],[t(0,-62,31),t(0,105)]];for(let z of Kt)z.l.sort((X,st)=>X[0].lengthSq()-st[0].lengthSq());for(let z of Kt){let X=M(xt,z.m,z.l);X&&(X.renderOrder=1,X.frustumCulled=!1,m.push({m:X,hide:(st=>Q=>Q?gn(Q.E,Q.A,z.l):st??=Zn.map(([J,Ot])=>gn(J,Ot,z.l)).reduce((J,Ot)=>J.map((ee,vt)=>ee||Ot[vt])))(null),at:z.l.map(st=>st[0]),was:z.l.map((st,Q)=>{let J=new qe;return X.getMatrixAt(Q,J),J})}))}{let z=o(4096,256,(st,Q,J)=>{st.clearRect(0,0,Q,J);for(let[Ot,ee,vt]of[[100,.92,.5],[160,.74,.22]]){for(let pe=0;pe<Ot;pe++){let Qt=J*ee*(.72+a()*.28),zt=a()*Q;st.drawImage(Kt[a()<.3?6:Math.floor(a()*5)].m.map.image,zt-Qt*.36,J-Qt,Qt*.72,Qt)}st.globalCompositeOperation="source-atop",st.fillStyle=`rgba(170,162,158,${vt})`,st.fillRect(0,0,Q,J),st.globalCompositeOperation="source-over"}});z.wrapS=An;let X=new Ue(new ke(465,465,86,72,1,!0),new je({map:z,side:Sn,transparent:!0,alphaTest:.3}));z.repeat.x=2,X.position.set(Ee.x,j?31:40,Ee.z),i.add(X)}{let z=o(256,128,(st,Q,J)=>{st.clearRect(0,0,Q,J);for(let Ot=0;Ot<230;Ot++){let ee=Q*(.5+(a()-.5)*.5),vt=(ee-Q/2)/Q*2.4+(a()-.5)*.8,pe=J*(.35+a()*.6);st.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],st.lineWidth=1+a()*1.8,st.beginPath(),st.moveTo(ee,J),st.quadraticCurveTo(ee+vt*pe*.3,J-pe*.6,ee+vt*pe*.8,J-pe),st.stroke(),a()<.5&&(st.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],st.fillRect(ee+vt*pe*.7,J-pe*.9,5,4))}}),X=[];for(let st=-330;st<420;st+=8)for(let Q=-400;Q<340;Q+=8){let J=st+a()*7,Ot=Q+a()*7,ee=Math.hypot(J-(j?0:60),Ot-(j?-190:60));if(ee>330||Fe(J,Ot)||a()>(ee<210?.85:.3))continue;let vt=4+a()*5;X.push([w(J,Ot,-.3),vt*1.9,vt,vt*1.9,a()*6])}M(xt,new je({map:z,alphaTest:.4,side:Pe,color:"#c9bda9"}),X)}{let z=o(512,128,(Q,J,Ot)=>{Q.clearRect(0,0,J,Ot);for(let ee=0;ee<900;ee++){let vt=a()*J,pe=Ot*(.25+a()*.6);Q.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],Q.lineWidth=1+a()*1.6,Q.beginPath(),Q.moveTo(vt,Ot),Q.quadraticCurveTo(vt+a()*14-7,Ot-pe*.6,vt+a()*34-17,Ot-pe),Q.stroke()}}),X=[],st=(Q,J)=>Q.slice(0,-1).forEach((Ot,ee)=>{let vt=Q[ee+1];X.push([Ot,vt,vt.clone().setY(vt.y+J),Ot.clone().setY(Ot.y+J)])});z.wrapS=An;for(let Q of[5,12,20]){let J=[];for(let Ot=-45;Ot<=9;Ot+=3)J.push(ht.P(...e(g+Q+a()*2,Ot)));st(J,5+Q*.2)}for(let Q of[13,21,30]){let J=[];for(let Ot=80;Ot<=206;Ot+=9)J.push(ht.by(-1,Ot,(Ot<130?8:0)+Q+a()*3));st(J,5+Q*.14)}for(let Q of[5,12]){let J=[];for(let Ot=26;Ot<=45;Ot+=3)J.push(ot.P(...e(g+Q,Ot)));st(J,5+Q*.2)}n(r(X,Q=>[Q*.31,0,Q*.31+.31,1]),new je({map:z,alphaTest:.35,side:Pe,color:"#ded3c0"}),!1,!1)}let us=j?ot:ht;for(let z of j?[-1,1]:[1])for(let X=78;X<(j?170:104);X+=7+a()*12)h.push(us.by(z,X,(j&&z>0?34:24)+a()*4));for(let z=0;z<7;z++)h.push(w(201-a()*1.5,-12+z*4+a()*2));for(let z=0;z<9;z++)h.push(w(66+z*4.4+a()*3,j?-66-a()*6:-46-a()*10));return ct.thin=z=>{for(let X of m)X.m.count=Math.ceil(X.at.length*(.25+.75*z))},ct}function Bx({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:f,put:u,run:d,link:p,pipe:b,yellow:m,box:g,offOf:_,alongOf:R,later:M,woods:D,paintTree:E,cross:x,flagpole:A}){let K=[21.8,230.5],U=74/99.6,et=-66.6/99.6,dt=(T,I,w=0)=>t(K[0]+U*T-et*I,K[1]+et*T+U*I,w),lt=(T,I)=>(T-K[0])*-et+(I-K[1])*U,At=Math.atan2(-et,U)*-1,ct=(T,I)=>{let w=Math.atan2(T,I)/$e,N=Math.hypot(T,I);return w>-46&&w<-9&&N>207+Math.max(0,w+20)*1.6&&N<330&&lt(T,I)<-13},bt=(T,I={})=>s(T,{side:Pe,...I});{let w=new En(1300,1300,170,170);w.rotateX(-Math.PI/2),w.translate(0,0,-60);let N=w.attributes.position,k=[],ht=new ze,ot=new ze("#5f7236"),nt=new ze("#7d7a45"),Mt=new ze("#97928b"),tt=new ze("#6b5239");for(let Z=0;Z<N.count;Z++){let Dt=N.getX(Z),wt=-N.getZ(Z),Yt=Math.hypot(Dt,wt),qt=Math.atan2(Dt,wt)/$e,jt=Yt<212&&Math.abs(qt)<70||Math.max(Math.abs(Dt),Math.abs(wt))<60;N.setY(Z,jt?-.8:-.25),ht.copy(ot).lerp(nt,a()*.9),(_(1,Dt,wt)>38&&R(1,Dt,wt)<175&&(wt>-60||Dt>40)||Yt>345&&qt<0&&qt>-75)&&ht.lerp(tt,.55+a()*.4),ct(Dt,wt)&&ht.copy(Mt).multiplyScalar(.9+a()*.16),k.push(ht.r,ht.g,ht.b)}w.setAttribute("color",new He(k,3)),w.computeVertexNormals();let ft=o(512,512,(Z,Dt)=>{Z.fillStyle="#fff",Z.fillRect(0,0,Dt,Dt);for(let wt=0;wt<9e3;wt++)Z.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],Z.globalAlpha=.2+a()*.4,Z.fillRect(a()*Dt,a()*Dt,1+a()*3,1+a()*3)});ft.wrapS=ft.wrapT=An,ft.repeat.set(30,30),n(w,new Ke({vertexColors:!0,map:ft,roughness:1}),!1).receiveShadow=!1}n(r([[dt(-420,-11,.06),dt(520,-11,.06),dt(520,11,.06),dt(-420,11,.06)]]),bt("#6e6e73"),!1);{let T=[];for(let I=-300;I<420;I+=26)T.push([dt(I,-.25,.12),dt(I+12,-.25,.12),dt(I+12,.25,.12),dt(I,.25,.12)]);n(r(T),bt("#cfc27a"),!1)}{let T=[],I=[];for(let w of[-250,-150,-58,34,200])T.push([dt(w,14,16),.9,32,.9,0]),I.push([dt(w,14,29),7,.5,.5,At+Math.PI/2]);f(new ke(.42,.55,1,7),s("#6d5a48"),T),f(g,s("#5d4c3d"),I)}{let T=[];for(let N=-45;N<=45;N+=3)T.push(t(...e(l(N)+.3,N)));d(T,4,m,.34);let I=[],w=(N,k)=>t(...e(l(N)-.1,N),k);for(let[N,k]of[[-12,-4],[-2.4,14.6]])for(let ht=0,ot=6;ht<ot;ht++){let nt=vn(N,k,ht/ot),Mt=vn(N,k,(ht+1)/ot);I.push([w(nt,.25),w(Mt,.25),w(Mt,3.75),w(nt,3.75)])}n(r(I),bt("#1d5f45",{roughness:.85}),!0),f(new ke(1,1,1,7),b,[-4,-3.2,-2.4].map(N=>[w(N,2.3),.24,4.6,.24]))}d([t(...e(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,b,.22),d([t(...e(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,b,.22);{let T=[h(-1,14,27),t(-15,-20),t(12,-20),h(1,14,24)],I=s("#8a7862");d(T,14,b,.22),d(T,7,b,.16),M.push(n(r([[t(-15,-20,14),t(12,-20,14),t(12,-15.5,18),t(-15,-15.5,18)]],()=>[0,0,9,2]),p,!1,!1));for(let w=0;w<3;w++){let N=T[w].clone().lerp(T[w+1],.5),k=T[w+1].clone().sub(T[w]);N.y=.5,u(N,k.length(),1,.5,-Math.atan2(k.z,k.x),I)}n(r([[t(-13,-20.3,1.4),t(9.5,-20.3,1.4),t(9.5,-20.3,6.2),t(-13,-20.3,6.2)]]),bt("#174f3a",{roughness:1}),!0)}M.push(u(t(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[T,I,w,N]of[[-1,17,39,24],[1,14,34,20]]){let k=(Z,Dt,wt)=>h(T,Z,Dt,wt),ht=N+9,ot=s("#1f3a2c"),nt=(Z,Dt,wt,Yt,qt,jt)=>[k(Z,wt,qt),k(Dt,Yt,qt),k(Dt,Yt,jt),k(Z,wt,jt)],Mt=Math.PI/2-T*Math.PI/4;T<0?n(r([nt(I,w,ht,ht,.6,6.6),nt(I,I,N,ht,.6,6.8),nt(w,w,N+3,ht,.6,6.8)]),bt("#1f7152",{roughness:.9}),!0):n(r([nt(I,I,N,ht,0,7),nt(w,w,N,ht,0,7)],()=>[0,0,3,2.3]),p,!1,!1),n(r([[k(I-1.4,N-2,8.8),k(w+1.4,N-2,8.8),k(w+1.4,ht+1,7.3),k(I-1.4,ht+1,7.3)]]),bt("#33423b"),!0),n(r([nt(I-1.4,w+1.4,N-2,N-2,7.7,8.7),nt(I-1.4,w+1.4,ht+1,ht+1,6.4,7.25)]),bt("#1a2f24"),!1),n(r([nt(I-1.4,w+1.4,N-2.05,N-2.05,8.68,8.92)]),bt("#c9d2cf"),!1),u(k((I+w)/2,ht-1.6,1.7),w-I-2,.25,1.4,Mt,s("#b9bdb8")),u(k((I+w)/2,ht-.3,3),w-I,.5,.3,Mt,ot),u(k((I+w)/2,N,.5),w-I,1,.4,Mt,ot);let tt=[],ft=4;for(let Z=0;Z<=ft;Z++)for(let Dt of[N,ht])tt.push([k(vn(I+.3,w-.3,Z/ft),Dt,Dt===N?3.8:3.4),.5,Dt===N?7.6:6.8,.5,Mt]);f(g,ot,tt);for(let Z=0;Z<=ft;Z++)for(let Dt of[-1,1]){let wt=vn(I+.3,w-.3,Z/ft),Yt=k(wt,N,5.6),qt=k(bn(wt+Dt*2.3,I,w),N,7.7),jt=Yt.distanceTo(qt);if(jt<2.4)continue;let it=n(new ke(.2,.2,jt,5),ot,!1);it.position.copy(Yt).lerp(qt,.5),it.quaternion.setFromUnitVectors(new rt(0,1,0),qt.clone().sub(Yt).normalize())}if(n(r([nt(I,w-3.5,N,N,1,6.6)],()=>[0,0,6,1.9]),p,!1,!1),n(new ke(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(k(w-2,N+3,1.5)),T<0){let Z=o(256,64,(Yt,qt,jt)=>{Yt.fillStyle="#e9ebe6",Yt.fillRect(0,0,qt,jt),Yt.fillStyle="#2a62b8",Yt.font="bold 50px Arial",Yt.textAlign="center",Yt.textBaseline="middle",[..."HOME"].forEach((it,ut)=>Yt.fillText(it,qt*(.16+ut*.227),jt/2+3))}),Dt=N-2.15,wt=(I+w)/2;n(r([[k(wt+3,Dt,7.5),k(wt-3,Dt,7.5),k(wt-3,Dt,8.65),k(wt+3,Dt,8.65)]],()=>[1,0,0,1]),new je({map:Z,side:Pe}),!1,!1)}}let xt=(T,I,w,N,k)=>{let ht=[],ot=[];for(let nt=0;nt<5;nt++)ht.push([T(0,nt*2.3,1.2+nt*1.25-(N==="#f0f2f0"?.3:0)),w,N==="#f0f2f0"?.9:.28,1.5,I]),ot.push([T(0,nt*2.3-1.1,.5+nt*1.2),w,.2,.9,I]);f(g,s(N,{roughness:.5}),ht);for(let nt of[-w/2+.2,w/2-.2])for(let Mt=0;Mt<5;Mt++)ot.push([T(nt,Mt*2.3,(4+Mt*1.25)/2),.18,4+Mt*1.25,.18,I]);ot.push([T(0,10.4,9.2),w,.2,.2,I],[T(0,10.4,7.6),w,.2,.2,I]),f(g,s(N==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),ot);for(let nt=0;nt<5;nt++)for(let Mt=1.5-w/2;Mt<w/2;Mt+=2.4)a()<k&&c.push(T(Mt,nt*2.3,1.2+nt*1.25))};for(let[T,I,w]of[[-1,66,33],[1,52,30]])xt((N,k,ht)=>h(T,I+N,w+k,ht),Math.PI/2-T*Math.PI/4,17,"#2b63c9",.45);{let T=16.3*$e;xt((I,w,N)=>{let[k,ht]=e(l(-16.3)+5+w,-16.3);return t(k+I*Math.cos(T),ht+I*Math.sin(T),N)},T,22,"#f0f2f0",.3)}A(...e(214,-8.3),27);{let[T,I]=e(200,-2.2),w=2.2*$e,N=s("#e6e9e4");u(t(T,I,4.4),17,8.8,11,w,s("#23402f")),u(t(T,I,9),19,.5,13,w,N),u(t(T+4,I-5.6,5.4),4.6,3,.3,w,s("#141a17")),u(t(T-4.6,I-5.6,3.6),3,6.8,.3,w,N)}{let T=[];for(let w=-40;w<-20;w+=1.9+a()*2.4){let N=1.5+a()*1.7;T.push([t(...e(l(w)+11+a()*5,w),N*.35),N*1.3,N*.85,N,a()*3])}f(new Pi(1,0),s("#96938c",{flatShading:!0}),T);let I=s("#6b5a49");for(let w of[-35.5,-27]){let N=t(...e(l(w)+23,w)),k=-w*$e,ht=Math.cos(k),ot=Math.sin(k),nt=(Mt,tt)=>N.clone().add(new rt(Mt*ot,tt,Mt*ht));u(nt(0,2.5),6,.25,2.5,k,I),u(nt(2.3,1.5),6,.2,.9,k,I),u(nt(-2.3,1.5),6,.2,.9,k,I),u(nt(0,1.2),4.4,2.3,.3,k,I)}}{let[T,I]=e(187,-48.5);u(t(T,I,4),4.2,8,4.2,.6,s("#e9ecea")),u(t(T,I,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let Vt=(T,I,w,N,k,ht,ot,nt=.32)=>{let Mt=new Fn;Mt.position.copy(T),Mt.rotation.y=k;let tt=new Ue(g,ht);tt.scale.set(I,N,w),tt.position.y=N/2,tt.castShadow=!0,Mt.add(tt);let ft=(jt,it,ut)=>new rt(jt,it,ut),Z=I/2+1,Dt=w/2+1,wt=N+I*nt,Yt=new Ue(r([[ft(-Z,N,Dt),ft(-Z,N,-Dt),ft(0,wt,-Dt),ft(0,wt,Dt)],[ft(Z,N,-Dt),ft(Z,N,Dt),ft(0,wt,Dt),ft(0,wt,-Dt)]]),ot);Yt.castShadow=!0;let qt=new Ue(r([[ft(-I/2,N,w/2),ft(I/2,N,w/2),ft(0,wt-.4,w/2),ft(0,wt-.4,w/2)],[ft(-I/2,N,-w/2),ft(I/2,N,-w/2),ft(0,wt-.4,-w/2),ft(0,wt-.4,-w/2)]]),ht);return Mt.add(Yt,qt),i.add(Mt),Mt},j=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],C=new je({color:"#39434d"}),F=s("#f7f7f3"),q=[[],[]];j.forEach(([T,I,w,N,k,ht,ot],nt)=>{let Mt=Vt(dt(T,I),k,ht,ot,At+(nt%2?0:Math.PI/2),bt(w),bt(N),.3);for(let tt of[-1,1])for(let ft of[-1,0,1])for(let Z of["z","x"]){let Dt=ft*(Z==="z"?k:ht)*.31;for(let[wt,Yt,qt]of[[q[0],1,.16],[q[1],.74,.26]]){let jt=new zn;jt.scale.set(Z==="z"?3.4*Yt:qt,4.6*(Yt+.06),Z==="z"?qt:3.4*Yt),jt.position.set(Z==="z"?Dt:tt*(k/2+.05),ot*.55,Z==="z"?tt*(ht/2+.05):Dt),Mt.add(jt),wt.push(jt)}}}),[F,C].forEach((T,I)=>{i.updateMatrixWorld(!0);let w=q[I],N=new oi(g,T,w.length);w.forEach((k,ht)=>N.setMatrixAt(ht,k.matrixWorld)),i.add(N)});{let T=Vt(dt(122,32),22,44,9,At+Math.PI/2,bt("#d9d8cf"),bt("#8a938f"),.2),I=(w,N,k,ht,ot,nt,Mt)=>{let tt=new Ue(g,Mt);tt.scale.set(w,N,k),tt.position.set(ht,ot,nt),T.add(tt)};for(let w of[-1,1])I(.3,7,11,w*11.1,3.6,-14,F),I(.3,7.4,24,w*11.1,3.8,7,s("#2a2d30"))}{let T=(I,w,N,k,ht)=>{let ot=new Fn;ot.position.copy(t(I,w)),ot.rotation.y=ht;let nt=o(1024,256,(qt,jt,it)=>{qt.fillStyle="#cbbd9f",qt.fillRect(0,0,jt,it),qt.fillStyle="rgba(90,75,50,.12)";for(let ut=0;ut<it;ut+=7)qt.fillRect(0,ut,jt,1.5);for(let ut=0;ut<14;ut++)for(let L=0;L<3;L++){let Ft=(ut+.32)*jt/14,Et=(L+.24)*it/3;qt.fillStyle="#f3f0e6",qt.fillRect(Ft-3,Et-3,32,46),qt.fillStyle=(ut*5+L*3)%7<2?"#ffdf9e":"#3a4650",qt.fillRect(Ft,Et,26,40)}}),Mt=new Ke({map:nt,roughness:.9}),tt=bt("#3f444c"),ft=new Ue(g,Mt);ft.scale.set(N,30,k),ft.position.y=15,ot.add(ft);let Z=(qt,jt,it)=>new rt(qt,jt,it),Dt=N/2+2,wt=k/2+2,Yt=N/2-k*.42;ot.add(new Ue(r([[Z(-Dt,30,wt),Z(Dt,30,wt),Z(Yt,46,0),Z(-Yt,46,0)],[Z(Dt,30,-wt),Z(-Dt,30,-wt),Z(-Yt,46,0),Z(Yt,46,0)],[Z(Dt,30,wt),Z(Dt,30,-wt),Z(Yt,46,0),Z(Yt,46,0)],[Z(-Dt,30,-wt),Z(-Dt,30,wt),Z(-Yt,46,0),Z(-Yt,46,0)]]),tt)),i.add(ot)};T(-12,-185,118,56,.16),T(-205,-330,118,56,-.3)}let $=["oak","bare","bare","bare","pine","pine"].map(T=>({k:T,l:[],m:new je({map:E(T),alphaTest:.32,side:Pe,color:T==="pine"?"#aebba9":"#c4c2c0"})})),B=(T,I,w,N,k)=>{let ht=Math.atan2(T,I)/$e,ot=Math.hypot(T,I);if(!k){if(ct(T,I)||Math.abs(lt(T,I))<20||Math.abs(ht)<=46&&ot<l(bn(ht,-45,45))+34||I>-150&&ot<190&&Math.abs(T)<(I+126)*.6+26||T<0&&_(-1,T,I)<90&&R(-1,T,I)>-20&&R(-1,T,I)<235)return;for(let[Z,Dt]of[...j,[122,32]]){let wt=dt(Z,Dt);if(Math.hypot(wt.x-T,-wt.z-I)<34)return}if(ot<62||Math.abs(T+12)<92&&I<-128&&I>-260||Math.hypot(T+205,I+330)<90||T<-40&&I<-20&&I>-300&&a()<.85)return;let tt=_(1,T,I),ft=R(1,T,I);if(ft>10&&ft<160&&tt>-5&&tt<45)return}let nt=N?4+(a()<.5?0:1):Math.floor(a()*4),Mt=N?.5:.72;$[nt].l.push([t(T,I,-.5),w*Mt,w,w*Mt,a()*6])};for(let[T,I,w,N]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])B(...e(T,I),w,N,!0);for(let T=140;T>-60;T-=13)for(let I of[47,66,90,118]){let w=h(1,T+a()*9,I+a()*9);B(w.x,-w.z,46+a()*24,a()<.55)}for(let T=-62;T<-13;T+=1.5)for(let I of[348,372,398])B(...e(I+a()*14,T+a()),44+a()*18,a()<.55);for(let T=0;T<480;T++){let I=a()*360-180,w=80+a()**.7*330;I<-52&&I>-118&&w<300||I>-52&&I<3&&w<335||I>=3&&I<62&&a()<.35||B(...e(w,I),36+a()*20,a()<(I>60?.4:.12))}for(let T of $){let I=f(x,T.m,T.l);I&&(I.renderOrder=1,I.frustumCulled=!1,D.push({m:I,at:T.l.map(w=>w[0]),was:T.l.map((w,N)=>{let k=new qe;return I.getMatrixAt(N,k),k})}))}{let T=o(4096,256,(w,N,k)=>{w.clearRect(0,0,N,k);for(let[ht,ot,nt]of[[110,.9,.5],[170,.72,.22]]){for(let Mt=0;Mt<ht;Mt++){let tt=k*ot*(.72+a()*.28),ft=a()*N;w.drawImage($[a()<.28?4:Math.floor(a()*4)].m.map.image,ft-tt*.36,k-tt,tt*.72,tt)}w.globalCompositeOperation="source-atop",w.fillStyle=`rgba(166,162,164,${nt})`,w.fillRect(0,0,N,k),w.globalCompositeOperation="source-over"}});T.wrapS=An;let I=new Ue(new ke(455,455,72,72,1,!0),new je({map:T,side:Sn,transparent:!0,alphaTest:.3}));T.repeat.x=2,I.position.y=33,i.add(I)}for(let T=84;T<170;T+=6+a()*11)c.push(h(-1,T,(T>98?38:31)+a()*4));for(let T=66;T<108;T+=7+a()*9)c.push(h(1,T,28+a()*4));for(let[T,I]of[[-25,197],[-31,195],[-5.5,193]])c.push(t(...e(I,T)))}function zx(i,t){let e=new nc({canvas:i,antialias:!0,powerPreference:"high-performance"});e.outputColorSpace=qn,e.toneMapping=Uo,e.toneMappingExposure=1.12,e.shadowMap.enabled=!0,e.shadowMap.autoUpdate=!1;let n=new lo,s=new ii(40,1.78,.5,2600),r=pd(t.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:t.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},t.colors),a=[],l=!!t.own,c=t.own===2,h=t.own===3,f=t.own===4,u=t.own===5,d=u?62:c||f?46:h?40:l?50:t.base*.67;n.fog=l?new Tr("#c9b9a8",260,1300):new Tr("#6a5577",300,1500);let p=t.wall,b=v=>{let H=bn(v,-45,45),O=0;for(;O<p.length-2&&H>p[O+1].d;)O++;let at=p[O],Y=p[O+1],[mt,Pt]=sn(at.r,at.d),[Lt,$t]=sn(Y.r,Y.d),[ue,Ge]=sn(1,H);return(mt*($t-Pt)-Pt*(Lt-mt))/(ue*($t-Pt)-Ge*(Lt-mt))},m=(v,H,O,at=!0)=>{let Y=new Ue(v,H);return Y.castShadow=!!O,Y.receiveShadow=at,n.add(Y),Y},g=(v,H={})=>new Ke({color:v,roughness:.85,...H}),_=(v,H)=>{let O=[],at=[];v.forEach((mt,Pt)=>{let Lt=H?H(Pt):[0,0,1,1],$t=[[Lt[0],Lt[1]],[Lt[2],Lt[1]],[Lt[2],Lt[3]],[Lt[0],Lt[3]]];for(let ue of[0,1,2,0,2,3])O.push(mt[ue].x,mt[ue].y,mt[ue].z),at.push(...$t[ue])});let Y=new hn;return Y.setAttribute("position",new He(O,3)),Y.setAttribute("uv",new He(at,2)),Y.computeVertexNormals(),Y},R={value:1};if(n.add(new Ue(new yn(1900,32,20),new Mi({uniforms:{dusk:R},side:Sn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(l?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!l){let v=[];for(let O=0;O<420;O++){let at=r()*6.283,Y=.32+r()*1.1;v.push(Math.cos(at)*Math.cos(Y)*1700,Math.sin(Y)*1700,Math.sin(at)*Math.cos(Y)*1700)}let H=new hn;H.setAttribute("position",new He(v,3)),n.add(new ys(H,new os({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!l){let v=Math.round(130*(t.city??1)),H=Math.round(v*1.6),O=li(256,512,(mt,Pt,Lt)=>{mt.fillStyle="#000",mt.fillRect(0,0,Pt,Lt);for(let $t=6;$t<Lt;$t+=9)for(let ue=4;ue<Pt;ue+=11)r()<.27&&(mt.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],mt.globalAlpha=.15+r()**2*.85,mt.fillRect(ue,$t,5,4))}),at=new oi(new ln(1,1,1),new Ke({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:O,emissiveIntensity:.7}),Math.max(1,H)),Y=new qe;for(let mt=0;mt<H;mt++){let Pt=mt<v?-85+r()*170:95+r()*170,Lt=620+r()*420,$t=22+r()**2.4*(t.city==null?105:40+100*t.city),[ue,Ge]=sn(Lt,Pt);Y.compose(Le(ue,Ge,$t/2-4),new Yn().setFromAxisAngle(new rt(0,1,0),r()*.5),new rt(28+r()*42,$t,28+r()*42)),at.setMatrixAt(mt,Y)}H&&n.add(at)}n.add(l?new Dr("#bcd2ff","#6b5a3c",1.05):new Dr("#8fa8ee","#2b3a22",.62));let M=new Vs(l?"#ffe2b4":"#fff4dc",l?3:2.7);M.position.copy(l?Le(-190,-40,190):Le(70,-70,260)),M.target.position.copy(Le(0,105)),M.castShadow=!0,M.shadow.mapSize.set(2048,2048),M.shadow.bias=-4e-4,M.shadow.normalBias=.35,Object.assign(M.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(M,M.target);let D=new Vs("#dfeaff",.9);D.position.copy(Le(-150,40,120)),n.add(D);let E=new Vs("#cfe0ff",.8);E.position.copy(Le(30,330,120)),n.add(E);let x=(v,H)=>{let[O,at]=sn((v<0?p[0]:p.at(-1)).r*H,45*v),Y=1-Math.min(1,H*H);return{x:O,y:at,nx:v*Math.SQRT1_2,ny:-Math.SQRT1_2,u:Y,o:9+17*Y,b:v>0?135:225}},A=[];{let v=(H,O)=>({...x(H,1.02),nx:Math.sin(O*$e),ny:Math.cos(O*$e),b:O,corner:!0});for(let H of[54,70,86,102,118])A.push(v(1,H));for(let H=1.02;H>.03;H-=.11)A.push(x(1,H));for(let H=135;H<=225;H+=7.5)A.push({x:0,y:0,nx:Math.sin(H*$e),ny:Math.cos(H*$e),u:1,o:26,b:H});for(let H=.03;H<1.03;H+=.11)A.push(x(-1,H));for(let H of[242,258,274,290,306])A.push(v(-1,H))}let K=-150,U=-50,et=300,dt=t.base,lt=li(2048,2048,(v,H)=>{let O=H/et,at=(Wt,ce)=>[(Wt-K)*O,H-(ce-U)*O],Y=(Wt,ce)=>{v.beginPath(),Wt.forEach((Zt,Ie)=>v[Ie?"lineTo":"moveTo"](...at(...Zt))),v.closePath(),ce&&(v.fillStyle=ce,v.fill())},mt=(Wt,ce,Zt,Ie)=>{v.beginPath(),v.arc(...at(Wt,ce),Zt*O,0,6.2832),v.fillStyle=Ie,v.fill()},Pt=u?"#a19c90":f?"#a3988a":c?"#77777b":h?"#6d6e69":l?"#96765f":"#8f5d3a",Lt=Wt=>{let ce=[];for(let Zt=-45;Zt<=45;Zt+=.5)ce.push(sn(b(Zt)-Wt,Zt));return ce};v.fillStyle=c?"#62743a":l?"#6f573b":"#23401f",v.fillRect(0,0,H,H),l&&!c&&v.clearRect(0,0,H,H);let $t=Wt=>A.filter(ce=>!ce.corner).map(ce=>{let Zt=Math.max(0,ce.o-Wt);return[ce.x+ce.nx*Zt,ce.y+ce.ny*Zt]});if(!(f||u))if(c){Y([...Array.from({length:23},(ce,Zt)=>sn(212+Math.max(0,Zt*2-34)*1.2,Zt*1.6-46)),sn(330,-10),sn(360,-46)],"#97928b");let Wt=(ce,Zt,Ie)=>[(ce*Zt+ce*Ie)*Math.SQRT1_2,(Zt-Ie)*Math.SQRT1_2];Y([[0,0],...Lt(0)],"#5d7a33"),Y([[0,0],Wt(-1,0,4),Wt(-1,42,17),Wt(-1,44,24),[-22,-16],[-14,-19],[12,-19],Wt(1,16,20),Wt(1,36,20),Wt(1,32,14),Wt(1,8,9)],Pt),v.strokeStyle=Pt,v.lineJoin="round",v.lineWidth=4*O,v.stroke()}else if(l){let Wt=(Xt,we,Be)=>[(Xt*we+Xt*Be)*Math.SQRT1_2,(we-Be)*Math.SQRT1_2],ce=h?{[-1]:[[200,5.5],[1,25.4]],1:[[200,25],[1,28]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},Zt=h?11:14,Ie=-25;Y([...Lt(-1),...ce[1].map(Xt=>Wt(1,...Xt)),[Zt,Ie],[-Zt,Ie],...ce[-1].reverse().map(Xt=>Wt(-1,...Xt))],"#4b6b2c"),Y(h?[Wt(1,48,27.2),Wt(1,1,27.9),[Zt,Ie],[-Zt,Ie],Wt(-1,1,25.2),Wt(-1,51,20.2),[0,60]]:[Wt(1,68,17.8),Wt(1,4,25.8),[Zt,Ie],[-Zt,Ie],Wt(-1,4,25.8),Wt(-1,75,17.8),[0,60]],Pt),h&&mt(0,43,58,Pt)}else Y([...Lt(-1),...$t(-3)],Pt),Y([[0,0],...$t(7).filter((Wt,ce,Zt)=>ce&&ce<Zt.length-1)],"#356b26"),Y([[0,0],...Lt(8)],"#356b26");if(f&&cd({poly:Y,disc:mt,F3:(Wt,ce,Zt)=>[(Wt*ce+Wt*Zt)*Math.SQRT1_2,(ce-Zt)*Math.SQRT1_2],arcAt:Lt,g:v,pol:sn,dirt:Pt}),u)fd({poly:Y,disc:mt,arcAt:Lt,g:v,P:at,k:O,fence:b,pol:sn});else{v.save(),Y([[0,0],...Lt(l?0:8)]),v.clip(),l&&(v.globalAlpha=.28),v.translate(...at(0,0)),v.rotate(-Math.PI/4);for(let Wt=-40;Wt<40;Wt++)for(let ce of[0,1]){v.fillStyle=Wt&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let Zt=9.5*O;ce?v.fillRect(Wt*Zt,-400*O,Zt,800*O):v.fillRect(-400*O,Wt*Zt,800*O,Zt)}v.restore()}v.save();{let Wt=1.7*Math.SQRT1_2,[ce,Zt]=sn(dt*2.4,45);Y([[0,-1.7/Math.SQRT1_2],[-ce-Wt,Zt-Wt],[0,dt*3.6],[ce+Wt,Zt-Wt]])}v.clip(),f||u||(c?mt(0,46,50,Pt):h?mt(0,43,58,Pt):l?mt(0,50,59,Pt):mt(0,dt*.67,dt*1.055,Pt)),v.restore();let ue=4.4;if(!(f||u)){h||Y([[0,ue*1.5],sn(dt-ue*.6,41.6),[0,dt*1.414-ue*1.1],sn(dt-ue*.6,-41.6)],c?"#4f7d2e":l?"#4f702f":"#3a7229"),mt(0,0,c||h?12:l?10:8.2,Pt),v.strokeStyle=Pt,v.lineWidth=3.4*O;for(let Wt of[-1,1])v.beginPath(),v.moveTo(...at(0,0)),v.lineTo(...at(...sn(dt,45*Wt))),v.stroke(),mt(Wt*14,-10,1.8,Pt);c&&Y([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),h?(v.strokeStyle="rgba(240,238,230,.55)",v.lineWidth=.3*O,v.beginPath(),v.arc(...at(0,d),8*O,0,6.2832),v.stroke()):mt(0,d,l?5.6:4.4,c?"#8e8e93":l?"#9d7d66":"#96633f")}if(!u)if(t.own){let Wt=[4.3,.33,3.3,6.4,.71],ce=Math.max(2.6,.34*O);v.strokeStyle="#f4f1e8",v.lineWidth=ce;for(let Zt of[-1,1])v.beginPath(),v.moveTo(...at(Zt*Wt[0],Wt[0])),v.lineTo(...at(...sn(b(45*Zt),45*Zt))),v.stroke(),v.strokeRect(...at(Zt>0?.71+Wt[1]:-.71-Wt[1]-Wt[2],Wt[4]+Wt[3]/2),Wt[2]*O,Wt[3]*O)}else{v.lineWidth=Math.max(2.4,.28*O),v.strokeStyle="#f4f1e8";for(let Wt of[-1,1])v.beginPath(),v.moveTo(...at(Wt*1.6,1.6)),v.lineTo(...at(...sn(b(45*Wt),45*Wt))),v.stroke(),v.lineWidth=1.7,v.strokeRect(...at(Wt>0?.7:-2.7,1.6),2*O,3.1*O),v.lineWidth=Math.max(2.4,.28*O)}let Ge=v.getImageData(0,0,H,H),Re=Ge.data,ae=5;for(let Wt=0;Wt<Re.length;Wt+=4){ae=ae*16807%2147483647;let ce=ae%100/100-.5,Zt=Re[Wt]>Re[Wt+1]?17:26;Re[Wt]+=ce*Zt,Re[Wt+1]+=ce*Zt,Re[Wt+2]+=ce*Zt*.7}v.putImageData(Ge,0,0);for(let Wt=0;Wt<260;Wt++){let[ce,Zt]=[K+r()*et,U+r()*et],Ie=(4+r()*16)*O,[Xt,we]=at(ce,Zt),Be=v.createRadialGradient(Xt,we,0,Xt,we,Ie);Be.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Be.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=Be,v.fillRect(Xt-Ie,we-Ie,2*Ie,2*Ie)}}),At=li(256,256,(v,H)=>{let O=v.createImageData(H,H);for(let at=0;at<O.data.length;at+=4){let Y=90+r()*165;O.data[at]=O.data[at+1]=O.data[at+2]=Y,O.data[at+3]=255}v.putImageData(O,0,0)});At.wrapS=At.wrapT=An,At.repeat.set(70,70),At.colorSpace=Fi;{let v=new En(et,et);v.rotateX(-Math.PI/2);let H=m(v,new Ke({map:lt,bumpMap:At,bumpScale:1.1,roughness:.96}));H.position.copy(Le(K+et/2,U+et/2)),l&&(H.material.transparent=!0,H.material.alphaTest=.5);let O=new ls(1500,40);O.rotateX(-Math.PI/2),m(O,g(c?"#4b6a2c":l?"#6d5238":"#161d29",{roughness:1})).position.y=h?-23:c?-1.4:l?-12:-.6}{let v=m(new yn(4.4,28,10,0,7,0,1.2),g(f?"#b0a596":c?"#8e8e93":l?"#9d7d66":"#96633f",{bumpMap:At,bumpScale:1}),!1);v.scale.set(1,.09,1),v.position.copy(Le(0,d,h||u?-1:-.1)),m(new ln(1,.12,.3),g("#fff"),!1).position.copy(Le(0,d,h||u?.07:.42));for(let[O,at]of[sn(dt,45),[0,dt*1.414],sn(dt,-45)]){let Y=m(new ln(.9,.22,.9),g("#fff",{roughness:.5}),!0);Y.position.copy(Le(O,at,.12)),Y.rotation.y=Math.PI/4,a.push(Y)}m(new ke(.62,.62,.06,5),g("#fff"),!1).position.copy(Le(0,.2,.06))}let ct=li(2048,512,(v,H,O)=>{v.fillStyle=o.wall,v.fillRect(0,0,H,O);for(let Lt=0;Lt<26;Lt++)for(let $t=0;$t<4;$t++)v.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,v.fillRect(Lt*H/26,$t*O/4,H/26,O/4),v.strokeStyle="rgba(0,0,0,.35)",v.lineWidth=2,v.strokeRect(Lt*H/26,$t*O/4,H/26,O/4);for(let Lt=0;Lt<500;Lt++){let $t=r()*H,ue=O*.35+r()*O*.6;v.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,v.beginPath(),v.arc($t,ue,1.5+r()*3,0,6.2832),v.fill()}let at=H*.26,Y=H*.48,mt=O*.56,Pt=O*.38;v.fillStyle="#123524",v.fillRect(at,mt,Y,Pt),v.strokeStyle="#d9e3da",v.lineWidth=3,v.strokeRect(at,mt,Y,Pt),v.font="bold 40px Arial",v.textAlign="center",v.textBaseline="middle";for(let Lt=0;Lt<3;Lt++){v.fillStyle="#e8eee6",v.textAlign="left",v.fillText(["INNING","GUEST","HOME"][Lt],at+24,mt+Pt*(Lt+.5)/3+2),v.textAlign="center";for(let $t=0;$t<12;$t++){let ue=at+254+$t*58+($t>8?22:0),Ge=mt+Pt*(Lt+.5)/3;v.fillStyle="#0b2417",v.fillRect(ue-25,Ge-25,50,50),v.fillStyle=Lt?"#f4f6f0":"#f7c948",v.fillText(Lt?$t<6?String([0,1,0,2,0,0,0,3,0,0,1,0][$t+Lt*6-6]):$t>8?String([[3,7,0],[4,8,1]][Lt-1][$t-9]):"":$t<9?String($t+1):"RHE"[$t-9],ue,Ge+2)}}v.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([Lt,$t,ue,Ge],Re)=>{let ae=mt+Pt*(Re+.5)/3;v.fillStyle="#e8eee6",v.textAlign="right",v.fillText(Lt,at-122,ae+2);for(let Wt=0;Wt<$t;Wt++)v.fillStyle=Wt<Ge?ue:"#0b2417",v.beginPath(),v.arc(at-98+Wt*32,ae,11,0,6.2832),v.fill()})}),bt=li(512,128,(v,H,O)=>{v.fillStyle=o.wall,v.fillRect(0,0,H,O);for(let at=0;at<8;at++){let Y=v.createLinearGradient(at*64,0,at*64+64,0);Y.addColorStop(0,"rgba(0,0,0,.4)"),Y.addColorStop(.12,"rgba(255,255,255,.09)"),Y.addColorStop(.88,"rgba(0,0,0,.02)"),Y.addColorStop(1,"rgba(0,0,0,.4)"),v.fillStyle=Y,v.fillRect(at*64,0,64,O)}v.fillStyle=o.line,v.fillRect(0,0,H,9)});bt.wrapS=An;let xt=t.boston?li(2048,256,(v,H,O)=>{v.fillStyle=o.wall,v.fillRect(0,0,H,O);for(let Y=0;Y<9;Y++)v.fillStyle=`rgba(${Y&1?"0,0,0":"255,255,255"},.03)`,v.fillRect(Y*H/9,0,H/9,O),v.fillStyle="rgba(0,0,0,.28)",v.fillRect(Y*H/9,0,2,O);v.fillStyle="rgba(255,255,255,.10)",v.fillRect(0,0,H,10),v.fillStyle="rgba(0,0,0,.18)",v.fillRect(0,10,H,4),v.fillRect(0,O-14,H,14);let at=(Y,mt,Pt,Lt,$t)=>{v.fillStyle="#16382b",v.fillRect(Y-6,mt-6,Pt+12,Lt+12),v.fillStyle=$t,v.fillRect(Y,mt,Pt,Lt)};at(H*.47,O*.3,190,O*.7,"#24483a"),v.strokeStyle="rgba(0,0,0,.35)",v.lineWidth=3;for(let Y=1;Y<6;Y++)v.beginPath(),v.moveTo(H*.47,O*(.3+Y*.7/6)),v.lineTo(H*.47+190,O*(.3+Y*.7/6)),v.stroke();at(H*.78,O*.24,150,O*.76,"#2b5a48"),v.fillStyle="rgba(0,0,0,.4)",v.fillRect(H*.78+74,O*.24,3,O*.76),v.fillStyle="#f2efe2",v.font="bold 74px Arial",v.textAlign="center",v.textBaseline="middle",v.fillText(String(Math.round(p[1].r*(t.size||1))),H*.045,O*.62),v.fillText(String(Math.round(p[2].r*(t.size||1))),H*.945,O*.62);for(let Y=0;Y<260;Y++)v.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,v.beginPath(),v.arc(r()*H,O*(.35+r()*.6),1.5+r()*2.5,0,6.2832),v.fill()}):null,Vt=(v,H,O,at,Y=8)=>{v.fillStyle=at,v.fillRect(0,0,H,O);for(let mt=0,Pt=0;mt<O;mt+=Y,Pt++)for(let Lt=Pt%2?-Y*1.3:0;Lt<H;Lt+=Y*2.6)v.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,v.fillRect(Lt+1,mt+1,Y*2.6-2,Y-2),v.fillStyle="rgba(30,20,15,.35)",v.fillRect(Lt,mt,Y*2.6,1),v.fillRect(Lt,mt,1,Y)},j=t.tex?li(512,256,(v,H,O)=>{if(Vt(v,H,O,"#8a4b38",14),t.tex==="ivy")for(let at=0;at<5200;at++){let Y=r()*H,mt=r()**1.25*O;v.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],v.globalAlpha=.85,v.beginPath(),v.ellipse(Y,mt,3+r()*6,2+r()*4,r()*3,0,7),v.fill()}v.globalAlpha=1}):null;j&&(j.wrapS=An);let C=v=>j&&(t.tex==="ivy"||p[v].d>=17);if(l||p.slice(0,-1).forEach((v,H)=>{let O=p[H+1],[at,Y]=sn(v.r,v.d),[mt,Pt]=sn(O.r,O.d),[Lt,$t]=sn(v.r+1.1,v.d),[ue,Ge]=sn(O.r+1.1,O.d),Re=Math.hypot(mt-at,Pt-Y),ae=H===t.tall,Wt=t.boston&&(H===1||H===2)?H:0;if(m(_([[Le(at,Y,0),Le(mt,Pt,0),Le(mt,Pt,O.h0),Le(at,Y,v.h1)]],()=>Wt===2?[.12,0,.42,1]:[0,0,ae||Wt?1:Re/24,1]),new Ke({map:ae?ct:Wt?xt:C(H)?j:bt,roughness:C(H)?.95:.72}),!0),m(_([[Le(at,Y,v.h1),Le(mt,Pt,O.h0),Le(ue,Ge,O.h0),Le(Lt,$t,v.h1)]]),g(ae?"#a33428":Wt?"#5d9a80":o.line,{roughness:.6}),!1),Wt){let ce=(Zt,Ie)=>{let[Xt,we]=sn(Zt.r+1.1,Zt.d);return Le(Xt,we,Ie)};m(_([[ce(v,v.h1),ce(O,O.h0),ce(O,O.h0+1),ce(v,v.h1+1)]]),g("#3f8067",{side:Pe}),!1)}}),!f&&!u)for(let[v,H]of[[p[0],-1],[p.at(-1),1]]){let[O,at]=sn(v.r,v.d),Y=l?16:Math.max(24,v.h1+12);m(new ke(.28,.28,Y,10),g("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(Le(O,at,Y/2)),m(new En(1.4,Y-9),new Ke({color:"#ffcf33",transparent:!0,opacity:.45,side:Pe}),!1).position.copy(Le(O-H*.9,at,Y/2+4))}let F=[],q=[],$=[],B=F,T=[],I=[],w=0;function N(v,H,O=.86,at=B){for(let Y=0;Y<v.length-1;Y++){let mt=v[Y],Pt=v[Y+1],Lt=(Re,ae,Wt)=>Le(vn(Re[0],Re[2],ae),vn(Re[1],Re[3],ae),Wt),$t=(Re,ae)=>vn(Re[4],Re[5],ae/H);$.push([Lt(mt,0,mt[6]||0),Lt(Pt,0,Pt[6]||0),Lt(Pt,0,Pt[4]),Lt(mt,0,mt[4])]);for(let Re=0;Re<H;Re++){let ae=Re/H,Wt=(Re+1)/H,ce=$t(mt,Re),Zt=$t(Pt,Re),Ie=$t(mt,Re+1),Xt=$t(Pt,Re+1);at.push([Lt(mt,ae,ce),Lt(Pt,ae,Zt),Lt(Pt,Wt,Zt),Lt(mt,Wt,ce)],[Lt(mt,Wt,ce),Lt(Pt,Wt,Zt),Lt(Pt,Wt,Xt+w),Lt(mt,Wt,Ie+w)]);let we=Lt(mt,ae+.45/H,ce),Be=Lt(Pt,ae+.45/H,Zt),cn=Math.floor(we.distanceTo(Be)/.98);for(let Wn=0;Wn<cn;Wn++){let Ln=(Wn+.5)/cn;r()<O&&(Wn+Y*7)%21>1&&q.push(we.clone().lerp(Be,Ln))}}for(let[Re,ae]of[[mt,!Y],[Pt,Y===v.length-2]])if(ae){let Wt=Re[4]>25?Re[4]-3:0;$.push([Lt(Re,0,Wt),Lt(Re,1,Wt),Lt(Re,1,Re[5]+1.5),Lt(Re,0,Re[4]+1.5)])}let ue=Le(Pt[2],Pt[3],Pt[5]),Ge=Le(mt[2],mt[3],mt[5]);mt[7]!==0&&$.push([Le(mt[2],mt[3],0),Ge,ue,Le(Pt[2],Pt[3],0)])}}let k=[],ht=(v,H)=>(H||[]).some(([O,at])=>v>O&&v<at);if(p.slice(0,-1).forEach((v,H)=>{let O=p[H+1],at=t.seats[H];if(!at)return;if(ht((v.d+O.d)/2,t.berm)){let Pt=Math.max(v.h1,O.h0)-.6,Lt=(ue,Ge,Re)=>{let[ae,Wt]=sn(ue.r+Ge,ue.d);return Le(ae,Wt,Re)};k.push([Lt(v,1,Pt),Lt(O,1,Pt),Lt(O,42,Pt+13),Lt(v,42,Pt+13)],[Lt(v,42,Pt+13),Lt(O,42,Pt+13),Lt(O,70,-1),Lt(v,70,-1)]);let $t=Math.round(Lt(v,20,0).distanceTo(Lt(O,20,0))*1.1);for(let ue=0;ue<$t;ue++){let Ge=r(),Re=4+r()*34,ae=Lt(v,Re,0).lerp(Lt(O,Re,0),Ge);ae.y=Pt-.5+Re/42*13,q.push(ae)}return}let Y=Math.max(1,Math.round((O.d-v.d)/9)),mt=[];for(let Pt=0;Pt<=Y;Pt++){let Lt=Pt/Y,[$t,ue]=sn(v.r,v.d),[Ge,Re]=sn(O.r,O.d),ae=vn($t,Ge,Lt),Wt=vn(ue,Re,Lt),ce=Math.hypot(ae,Wt);mt.push([ae*(1+at[0]/ce),Wt*(1+at[0]/ce),ae*(1+at[1]/ce),Wt*(1+at[1]/ce),at[2],at[3]])}N(mt,Math.max(3,Math.round((at[1]-at[0])/3)))}),w=.65,!l){let v=!!t.boston,H=(Xt,we)=>A.map(Be=>[Be.x+Be.nx*Xt(Be),Be.y+Be.ny*Xt(Be),Be.x+Be.nx*(Xt(Be)+we),Be.y+Be.ny*(Xt(Be)+we)]),O=A.filter(Xt=>!Xt.corner),at=(Xt,we,Be)=>Le(Xt.x+Xt.nx*we,Xt.y+Xt.ny*we,Be),Y=(Xt,we,Be,cn,Wn)=>Xt.slice(0,-1).map((Ln,js)=>{let Qi=Xt[js+1];return[at(Ln,Ln.o+we(Ln),Be),at(Qi,Qi.o+we(Qi),Be),at(Qi,Qi.o+cn(Qi),Wn),at(Ln,Ln.o+cn(Ln),Wn)]}),mt=Xt=>36+10*Xt.u,Pt=Xt=>()=>Xt,Lt=(Xt,we)=>H(Be=>Be.o+44*Xt,44*(we-Xt)).map(Be=>[...Be,vn(2.4,23,Xt),vn(2.4,23,we),Xt?vn(2.4,23,Xt)-.4:0]);v?(N(Lt(0,11/15),11,.88,T),N(Lt(11/15,1),4,.86,I)):N(Lt(0,1),15,.86),N(O.map(Xt=>{let we=Xt.o+mt(Xt);return[Xt.x+Xt.nx*we,Xt.y+Xt.ny*we,Xt.x+Xt.nx*(we+30),Xt.y+Xt.ny*(we+30),31,48,26]}),9,.74,v?T:B);let $t=g(v?"#1c4a36":o.roof,{side:Pe,roughness:.7}),ue=li(1024,64,(Xt,we,Be)=>{Xt.fillStyle=v?"#16392b":"#1b2636",Xt.fillRect(0,0,we,Be);for(let cn=0;cn<16;cn++){let Wn=Xt.createLinearGradient(0,0,0,Be),Ln=r()<.8;if(Wn.addColorStop(0,Ln?"#e9b566":"#33475a"),Wn.addColorStop(1,Ln?"#6d4a26":"#1b2836"),Xt.fillStyle=Wn,Xt.globalAlpha=.6+r()*.4,Xt.fillRect(cn*64+4,8,56,Be-16),Ln){Xt.fillStyle="#1a1410",Xt.globalAlpha=.7;for(let js=0;js<3;js++)if(r()<.6){let Qi=cn*64+12+r()*40;Xt.beginPath(),Xt.arc(Qi,34,4,0,6.2832),Xt.fill(),Xt.fillRect(Qi-6,38,12,22)}}}Xt.globalAlpha=1});ue.wrapS=An;let Ge=new Ke({map:ue,side:Pe,roughness:.3,emissive:"#fff",emissiveMap:ue,emissiveIntensity:.45}),Re=Xt=>mt(Xt)-.25;m(_(Y(O,Re,25.6,Re,32.4)),$t,!1),m(_(Y(O,Xt=>mt(Xt)-.4,26.7,Xt=>mt(Xt)-.4,30),Xt=>[Xt/4,0,(Xt+1)/4,1]),Ge,!1),m(_(Y(A,Pt(44.1),22,Pt(44.1),26)),$t,!1);let ae=Xt=>mt(Xt)+9,Wt=Xt=>mt(Xt)+33;m(_(Y(O,ae,62,Wt,59)),$t,!1),m(_(Y(O,ae,62,ae,64.4)),$t,!1),m(_(Y(O,ae,64.4,Wt,60.5)),$t,!1),m(_(Y(O,Xt=>mt(Xt)+30.4,47,Xt=>mt(Xt)+30.4,54)),$t,!1);let ce=[];O.forEach((Xt,we)=>{if(!(we%2))for(let[Be,cn,Wn]of[[mt(Xt)+24,44,60.4],[40,0,27]])ce.push([at(Xt,Xt.o+Be,(cn+Wn)/2),.9,Wn-cn,.9])});{let Xt=new oi(new ln(1,1,1),$t,ce.length),we=new qe;ce.forEach(([Be,cn,Wn,Ln],js)=>Xt.setMatrixAt(js,we.compose(Be,new Yn,new rt(cn,Wn,Ln)))),n.add(Xt)}let Zt=O.filter(Xt=>Xt.b>146&&Xt.b<214),Ie=Xt=>mt(Xt)+13;m(_(Y(Zt,Ie,41.5,Ie,45)),$t,!1),m(_(Y(Zt,Ie,45,Xt=>Ie(Xt)-1.6,54),Xt=>[Xt/8,0,(Xt+1)/8,1]),Ge,!1),m(_(Y(Zt,Xt=>Ie(Xt)-1.7,54,Xt=>Ie(Xt)-1.7,62.2)),$t,!1);for(let Xt of[Zt[0],Zt.at(-1)])m(_([[at(Xt,Xt.o+Ie(Xt),41),at(Xt,Xt.o+Ie(Xt)+18,41),at(Xt,Xt.o+Ie(Xt)+18,62),at(Xt,Xt.o+Ie(Xt)-1.6,62)]]),$t,!1);for(let Xt of[-1,1]){let we=(Xt<0?p[0]:p.at(-1)).r,Be=[.2,.27,.34,.41].map(cn=>x(Xt,cn));m(_(Y(Be,Pt(-3),0,Pt(-3),3.1)),g("#0a0f14",{side:Pe}),!1),m(_([...Y(Be,Pt(-3.4),3.1,Pt(2),3.9),...Y(Be,Pt(-3.4),2.5,Pt(-3.4),3.15)]),g(v?"#1f5a40":o.wall,{side:Pe,roughness:.6}),!0);for(let cn of[Be[0],Be[3]])m(_([[at(cn,cn.o-3.2,0),at(cn,cn.o+1,0),at(cn,cn.o+1,3.6),at(cn,cn.o-3.2,3.1)]]),$t,!1)}}k.length&&m(_(k),g("#33601f",{side:Pe,bumpMap:At,bumpScale:.6}),!1);for(let[v,H]of[[T,"#8e2430"],[I,"#23406b"]])v.length&&m(_(v),g(H,{side:Pe,roughness:.8}),!0);F.length&&m(_(F),g(o.seat,{side:Pe,roughness:.8}),!0),$.length&&m(_($),g(t.boston?"#1f5a42":"#2b3a47",{side:Pe}),!0);let ot=[],nt=new di(new rt(0,1,0),1e5),Mt=l?Ox({S:n,V:Le,pol:sn,add:m,std:g,sheet:_,paper:li,rnd:r,spec:t,fence:b,people:q,blown:ot}):null,tt={value:0},ft={value:0},Z=v=>(v.onBeforeCompile=H=>{H.uniforms.hype=tt,H.uniforms.clock=ft,H.vertexShader=`uniform float hype;uniform float clock;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},v);for(let v=q.length-1;v>0;v--){let H=Math.floor(r()*(v+1));[q[v],q[H]]=[q[H],q[v]]}let Dt=q.length,wt=new Eo([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(v=>new de(...v)),7),Yt=new yn(.24,7,5),qt=new qe,jt=new ze,it=t.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],ut=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],L=Z(g("#fff")),Ft=Z(g("#fff",{roughness:.7})),Et=v=>{let H=new oi(wt,L,v.length),O=new oi(Yt,Ft,v.length);return v.forEach((at,Y)=>{let mt=.88+r()*.26,Pt=(l?1.5:1)*(t.grow||1),Lt=(l?2.5:1)*(t.grow||1),$t=at.x+(r()-.5)*.3;qt.makeScale(mt*Pt,mt*Lt,mt*Pt).setPosition($t,at.y+(l?1.5:.85)*mt,at.z),H.setMatrixAt(Y,qt),H.setColorAt(Y,jt.set(it[Math.floor(r()*it.length)]).multiplyScalar(.75+r()*.4)),qt.makeScale(mt*Pt,mt*Pt,mt*Pt).setPosition($t,at.y+(l?3.15:1.62)*mt,at.z),O.setMatrixAt(Y,qt),O.setColorAt(Y,jt.set(ut[Math.floor(r()*5)]))}),H.receiveShadow=O.receiveShadow=!0,H.frustumCulled=O.frustumCulled=!1,n.add(H,O),{n:v.length,m:[H,O]}},Bt=[Et(q.filter(v=>v.z<=60)),Et(q.filter(v=>v.z>60))],pt=li(128,128,(v,H)=>{let O=v.createRadialGradient(64,64,0,64,64,64);O.addColorStop(0,"rgba(255,250,230,1)"),O.addColorStop(.18,"rgba(255,244,214,.5)"),O.addColorStop(.5,"rgba(255,236,200,.12)"),O.addColorStop(1,"rgba(255,230,190,0)"),v.fillStyle=O,v.fillRect(0,0,H,H)}),_t=[],kt=[],Jt=g("#3b4756",{metalness:.5,roughness:.5});for(let[v,H,O]of l?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!t.boston){let Pt=Math.atan2(v,H)/$e;Math.abs(Pt)<45&&([v,H]=sn(b(Pt)+56,Pt))}for(let Pt of[-2.4,2.4]){let Lt=m(new ke(.6,1,O,8),Jt,!1);Lt.position.copy(Le(v+Pt,H,O/2)),_t.push([Lt,v,H])}let at=new Fn;_t.push([at,v,H]),at.position.copy(Le(v,H,O)),at.lookAt(Le(0,70,0));let Y=new Ue(new ln(17,9.6,1),Jt);at.add(Y);for(let Pt=0;Pt<4;Pt++)for(let Lt=0;Lt<7;Lt++){let $t=new zn;$t.position.set(-7.2+Lt*2.4,-3.4+Pt*2.27,.7),at.add($t),kt.push($t)}n.add(at),at.updateMatrixWorld(!0);let mt=new Bs(new xs({map:pt,blending:Li,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));mt.scale.set(64,50,1),mt.position.copy(Le(v*.985,H*.985,O)),n.add(mt),_t.push([mt,v,H])}{let v=new oi(new yn(.82,10,8),new je({color:new ze(6,5.6,4.8),fog:!1}),Math.max(1,kt.length));v.visible=kt.length>0,kt.forEach((H,O)=>v.setMatrixAt(O,H.matrixWorld)),n.add(v),_t.bulbs=v}let P=n.children.length;t.props&&Nx({S:n,V:Le,pol:sn,add:m,std:g,sheet:_,paper:li,rnd:r,W:p,spec:t,fence:b,within:ht,bricks:Vt,steel:Jt,glow:pt,clock:ft,mix:vn,blown:ot}),n.children.slice(P).forEach(v=>v.traverse(H=>{if(!H.material||H===M)return;let O=H.isInstancedMesh?(H.computeBoundingBox(),H.boundingBox):H.geometry?.boundingBox||(H.geometry?.computeBoundingBox?.(),H.geometry?.boundingBox);O&&O.max.y+H.position.y>24&&[].concat(H.material).forEach(at=>{at.clippingPlanes=[nt]})})),e.localClippingEnabled=!0;let S=l?[]:Ux({S:n,V:Le,pol:sn,add:m,std:g,paper:li,W:p,spec:t,fence:b,veil:nt}),W=document.createElement("canvas");W.width=768,W.height=c?548:320;let Tt=new Ir(W);Tt.colorSpace=qn;function Nt(v,H){let O=W.getContext("2d");if(c)return gt(O);if(h||f)return ie(O);if(l)return re(O,H);O.fillStyle="#050b18",O.fillRect(0,0,768,320),O.textAlign="center",O.fillStyle="#f5a623",O.font="400 92px 'Bebas Neue',Impact,sans-serif",O.fillText(v,384,112,700),O.fillStyle="#fff",O.font="400 170px 'Bebas Neue',Impact,sans-serif",O.fillText(H,384,280,700),O.fillStyle="rgba(0,0,0,.28)";for(let at=0;at<320;at+=4)O.fillRect(0,at,768,1.4);Tt.needsUpdate=!0}function re(v,H){v.fillStyle="#f4f5f2",v.fillRect(0,0,768,320),v.fillStyle="#1c3fa0",v.fillRect(12,84,744,224),v.textAlign="center",v.fillStyle="#1c3fa0",v.font="400 78px 'Bebas Neue',Impact,sans-serif",v.fillText(t.name||"HOME FIELD",384,70,720),v.fillStyle="#0a1330",v.fillRect(150,100,468,130),v.fillStyle="#ffb52e",v.font="400 132px 'Bebas Neue',Impact,sans-serif",v.fillText(H,384,214,440),v.fillStyle="#fff",v.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[O,at,Y]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])v.fillText(O,at,Y);v.fillStyle="#0a1330",v.fillRect(48,142,68,84),v.fillRect(652,142,68,84),v.fillStyle="#ff5a3a",v.font="400 78px 'Bebas Neue',Impact,sans-serif",v.fillText("0",82,212),v.fillText("0",686,212),Tt.needsUpdate=!0}function ie(v){let at=(mt,Pt,Lt,$t)=>{v.fillStyle="#12151a",v.fillRect(mt,Pt,Lt,$t)},Y=(mt,Pt,Lt,$t)=>{v.fillStyle="#f4f6f8",v.font=`bold ${$t}px Arial,sans-serif`,v.fillText(mt,Pt,Lt)};v.fillStyle="#e9ecef",v.fillRect(0,0,768,320),v.fillStyle="#2446a4",v.fillRect(8,8,752,304),v.textAlign="center",v.textBaseline="alphabetic",Y("HOME",150,66,58),Y("GUEST",618,66,58),at(92,82,116,100),at(560,82,116,100),at(352,26,64,104),Y("INN",384,178,46),Y("BALL",150,244,40),Y("STRIKE",384,244,40),Y("OUT",618,244,40),at(96,260,108,32),at(346,260,76,32),at(580,260,76,32),Tt.needsUpdate=!0}function gt(v){let O=(Y,mt,Pt,Lt)=>{v.fillStyle="#23282c",v.fillRect(Y,mt,Pt,Lt),v.fillStyle="#1a0d10",v.fillRect(Y+6,mt+6,Pt-12,Lt-12)},at=(Y,mt,Pt,Lt)=>{v.fillStyle="#f3f5f6",v.font=`bold ${Lt}px Georgia,'Times New Roman',serif`,v.fillText(Y,mt,Pt)};v.fillStyle="#f3f5f6",v.fillRect(0,0,768,548),v.fillStyle="#2c5bb0",v.fillRect(9,9,750,530),v.fillStyle="#f3f5f6",v.fillRect(9,262,750,9),v.fillRect(9,376,750,9),v.fillRect(272,270,7,108),v.fillRect(508,270,7,108),v.textAlign="center",v.textBaseline="alphabetic",at("HOME",134,62,58),at("INN",384,62,58),at("GUEST",634,62,58),O(24,74,220,168),O(328,74,112,168),O(524,74,220,168),at("BALL",141,318,46),at("STRIKE",393,318,46),at("OUT",634,318,46),O(42,326,198,44),O(326,326,134,44),O(566,326,136,44),O(26,428,66,60),at("HIT",154,476,46),at("ERROR",582,476,46),O(676,428,66,60),Tt.needsUpdate=!0}let Ct,te=[0,1];if(c){let v=new Fn,H=(Lt,$t)=>[(Lt+$t)*Math.SQRT1_2,(Lt-$t)*Math.SQRT1_2],[O,at]=H(128,25),Y=-133*$e,mt=Ct=new Ue(new En(12.4,8.85),new je({map:Tt,fog:!1})),Pt=new Ue(new ln(12.7,9.1,.7),g("#26479a"));v.position.copy(Le(O,at,11.4)),v.rotation.y=Y,mt.position.z=.4,Pt.castShadow=!0,v.add(Pt,mt);for(let Lt of[-3.4,3.4]){let $t=new Ue(new ln(1.1,11.4,.8),g("#b9ab93"));$t.position.set(Lt,-5.7,-.5),$t.castShadow=!0,v.add($t)}n.add(v),v.updateMatrixWorld(!0)}else if(l){let v=h||f,H=new Fn,[O,at]=v?[-134.4,103.2]:[-101,73],Y=v?.28:.3,mt=v?17:12;H.position.copy(Le(O,at,mt)),H.lookAt(v?Le(0,30,13):Le(8,6,9));let Pt=new Ue(new ln(52*Y,22.3*Y,.8),g("#83898d")),Lt=Ct=new Ue(new En(51,21.3),new je({map:Tt,fog:!1}));Lt.scale.setScalar(Y),Lt.position.z=.45,Pt.castShadow=!0,H.add(Pt,Lt),n.add(H),H.updateMatrixWorld(!0),u&&n.remove(H);for(let $t of[-3.8,3.8]){let ue=new Ue(new ln(1.1,mt+1,.9),g(v?"#3b3a3c":"#6a5a48"));ue.position.set($t,-mt/2-(v?4:1),-.8),ue.castShadow=!0,H.add(ue)}}else{let[v,H]=sn(t.board?.[1]||262,t.board?.[0]??4),O=new Fn,at=t.board?.[2]||47;O.position.copy(Le(v,H,at)),O.lookAt(Le(0,0,32));let Y=new Ue(new ln(54,24,2),g("#1a2433",{metalness:.3})),mt=Ct=new Ue(new En(51,21.3),new je({map:Tt,toneMapped:!1,fog:!1}));mt.position.z=1.1,O.add(Y,mt),n.add(O),O.updateMatrixWorld(!0);for(let Pt of[-18,18])m(new ke(.8,.8,at-11,8),Jt,!1).position.copy(Le(v+Pt,H+1,(at-11)/2-.5))}Nt("CAGE NIGHT","PLAY BALL");let oe=[];function V(v){let H=JSON.stringify(v)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(H!==oe.key){oe.forEach(O=>{n.remove(O.g),O.g.traverse(at=>{at.geometry?.dispose();for(let Y of[].concat(at.material||[]))Y.map?.dispose(),Y.dispose()})}),oe=[],oe.key=H;for(let O of v){let at=O.id==="ramp",Y=256,mt=Math.round(Y*O.w/(at?16:O.tall)),Pt=li(Math.min(1024,mt),Y,(ae,Wt,ce)=>{ae.fillStyle=at?"#b45309":"#1740a8",ae.fillRect(0,0,Wt,ce);let Zt=ae.createLinearGradient(0,0,0,ce);if(Zt.addColorStop(0,"rgba(255,255,255,.16)"),Zt.addColorStop(1,"rgba(0,0,0,.25)"),ae.fillStyle=Zt,ae.fillRect(0,0,Wt,ce),ae.strokeStyle="#fff",ae.lineWidth=14,ae.strokeRect(7,7,Wt-14,ce-14),at){ae.fillStyle="rgba(255,255,255,.9)";for(let Xt of[.62,.74,.86])ae.beginPath(),ae.moveTo(Wt*.3,ce*(Xt+.06)),ae.lineTo(Wt*.5,ce*(Xt-.03)),ae.lineTo(Wt*.7,ce*(Xt+.06)),ae.lineTo(Wt*.7,ce*(Xt+.02)),ae.lineTo(Wt*.5,ce*(Xt-.07)),ae.lineTo(Wt*.3,ce*(Xt+.02)),ae.fill()}let Ie=Math.min(ce*(at?.5:.84),Wt*.52);ae.fillStyle="#fff",ae.font=`400 ${Ie}px 'Bebas Neue',Impact,sans-serif`,ae.textAlign="center",ae.textBaseline="middle",ae.fillText(O.pts,Wt/2,ce*(at?.3:.5)+Ie*.06,Wt-40)}),Lt=new Fn;Lt.position.copy(Le(O.x,O.y,0)),Lt.rotation.y=-O.deg*$e;let $t=new Ke({map:Pt,roughness:.6,emissive:"#fff",emissiveMap:Pt,emissiveIntensity:.32}),ue=g("#1a2433"),Ge=new Fn;Lt.add(Ge);let Re=(ae,Wt,ce,Zt,Ie,Xt=Ge)=>{let we=new Ue(ae,Wt);return we.position.set(ce,Zt,Ie),we.castShadow=we.receiveShadow=!0,Xt.add(we),we};if(at){let ae=Math.atan2(O.tall,16),Wt=Re(new ln(O.w,.4,16/Math.cos(ae)),[ue,ue,$t,ue,ue,ue],0,O.tall/2,0);Wt.rotation.x=ae;let ce=new Ms([new de(-8,0),new de(8,0),new de(8,O.tall)]),Zt=new Ue(new Ao(ce,{depth:O.w-.4,bevelEnabled:!1}),ue);Zt.rotation.y=Math.PI/2,Zt.position.set(-O.w/2+.2,-.15,0),Zt.castShadow=!0,Ge.add(Zt)}else{Ge.position.y=O.up,Re(new ln(O.w,O.tall,.5),[ue,ue,ue,ue,$t,ue],0,O.tall/2,0);for(let ae of[-.36,.36])O.up&&Re(new ke(.28,.28,O.up,8),Jt,ae*O.w,O.up/2,-.1,Lt)}n.add(Lt),oe.push({id:O.id,g:Lt,tip:Ge,lit:$t,ramp:at,at:-1})}e.shadowMap.needsUpdate=!0}}let Ut=null,yt="";function Gt(v,H){let O=[v,H,!!document.fonts?.check?.("20px 'Bebas Neue'")].join();if(O===yt||(yt=O,Ut&&(n.remove(Ut),Ut.traverse(Zt=>{Zt.geometry?.dispose();for(let Ie of[].concat(Zt.material||[]))Ie.map?.dispose(),Ie.dispose()}),Ut=null),e.shadowMap.needsUpdate=!0,!v))return;let at=Ut=new Fn,Y=4,mt=[],Pt=[],Lt=[],$t=Zt=>v<b(Zt)-2,ue=(Zt,Ie,Xt=0)=>Le(...sn(v+Xt,Zt),Ie),Ge=1.5;for(let Zt=-45;Zt<45-.01;Zt+=Ge)!$t(Zt)||!$t(Zt+Ge)||(mt.push([ue(Zt,.1),ue(Zt+Ge,.1),ue(Zt+Ge,Y),ue(Zt,Y)]),Pt.push([ue(Zt,Y-.1,-.3),ue(Zt+Ge,Y-.1,-.3),ue(Zt+Ge,Y+.32,0),ue(Zt,Y+.32,0)]));for(let Zt=-45;Zt<=45;Zt+=10/v/$e)$t(Zt)&&Lt.push(ue(Zt,Y/2,.12));let Re=li(256,128,(Zt,Ie,Xt)=>{Zt.clearRect(0,0,Ie,Xt),Zt.fillStyle="rgba(255,106,19,.45)",Zt.fillRect(0,0,Ie,Xt),Zt.strokeStyle="rgba(255,122,40,.95)",Zt.lineWidth=5;for(let we=0;we<=Ie;we+=32)Zt.beginPath(),Zt.moveTo(we,0),Zt.lineTo(we,Xt),Zt.stroke();for(let we=0;we<=Xt;we+=32)Zt.beginPath(),Zt.moveTo(0,we),Zt.lineTo(Ie,we),Zt.stroke()});Re.wrapS=An;let ae=(Zt,Ie,Xt)=>{let we=new Ue(Zt,Ie);return we.castShadow=!!Xt,at.add(we),we};if(!mt.length){n.add(at);return}ae(_(mt,Zt=>[Zt*.33,0,Zt*.33+.33,1]),new Ke({map:Re,transparent:!0,depthWrite:!1,side:Pe,roughness:.9,emissive:"#ff6a13",emissiveIntensity:.3}),!0).renderOrder=1,ae(_(Pt),new Ke({color:"#ffd21f",side:Pe,roughness:.6,emissive:"#ffd21f",emissiveIntensity:.25}));let Wt=new oi(new ke(.11,.11,Y+.5,6),g("#f4f4f4"),Lt.length),ce=new qe;Lt.forEach((Zt,Ie)=>Wt.setMatrixAt(Ie,ce.makeTranslation(Zt.x,Zt.y,Zt.z))),at.add(Wt);for(let Zt of[-27,0,27])if($t(Zt-3)&&$t(Zt+3)){let Ie=li(256,96,(we,Be,cn)=>{we.fillStyle="#12306f",we.fillRect(0,0,Be,cn),we.strokeStyle="#ffd21f",we.lineWidth=8,we.strokeRect(4,4,Be-8,cn-8),we.fillStyle="#fff",we.font="400 88px 'Bebas Neue',Impact,sans-serif",we.textAlign="center",we.textBaseline="middle",we.fillText(H,Be/2,cn/2+6)}),Xt=ae(new En(9.6,3.6),new Ke({map:Ie,side:Pe,roughness:.7,emissive:"#fff",emissiveMap:Ie,emissiveIntensity:.35}));Xt.position.copy(ue(Zt,2.1,-.35)),Xt.rotation.y=-Zt*$e}n.add(at)}let Ht=[],Kt=(v,H,O,at,Y)=>{let mt=v.index?v.toNonIndexed():v;mt.translate(O,at,Y),mt.deleteAttribute("uv");let Pt=new ze(H),Lt=mt.attributes.position.count,$t=new Float32Array(Lt*3);for(let ue=0;ue<Lt;ue++)$t.set([Pt.r,Pt.g,Pt.b],ue*3);return mt.setAttribute("color",new wn($t,3)),mt},ve=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],ne=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],Fe={},Ee=()=>Fe.m||=new Ke({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),be=()=>Fe.d||=new je({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),Xe=new ls(1,16).rotateX(-Math.PI/2);function gn({shirt:v,hat:H,skin:O,hair:at,long:Y,glove:mt,helmet:Pt,pants:Lt="#dfe4ec"}){let $t=(Xt,we)=>Kt(new vs(.17,1.3,3,6).rotateZ(Xt>0?.55:-.55).rotateX(-.5),we?O:v,Xt,3.35,.3),ue=[Kt(new ke(.62,.52,1.9,10),v,0,3.35,0),Kt(new yn(.42,10,8),O,0,4.72,0),Kt(new ke(.54,.54,.16,10),H,0,2.42,0),$t(.82),$t(-.82),Kt(new yn(.2,7,5),O,1.2,2.72,.66)];Pt?ue.push(Kt(new yn(.52,12,8,0,7,0,1.75),H,0,4.78,0),Kt(new ke(.44,.44,.08,10),H,0,4.86,.34)):ue.push(Kt(new yn(.45,10,6,0,7,0,1.5),H,0,4.8,0),Kt(new ke(.42,.42,.07,10),H,0,4.86,.3)),at&&ue.push(Kt(new yn(.4,8,6),at,0,4.6,-.12)),Y&&ue.push(Kt(new vs(.17,.7,3,6),at,0,4.05,-.45)),mt?ue.push(Kt(new yn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):ue.push(Kt(new yn(.2,7,5),O,-1.2,2.72,.66));let Ge=oc([Kt(new vs(.24,1.6,3,7),Lt,0,-1.05,0),Kt(new vs(.2,.5,3,6),H,0,-1.6,.02),Kt(new ln(.4,.26,.8),"#14181f",0,-2.2,.14)]),Re=oc(ue),ae=new Fn,Wt=new Fn,ce=new Ue(Re,Ee()),Zt=[-.3,.3].map(Xt=>{let we=new Ue(Ge,Ee());return we.position.set(Xt,2.35,0),we}),Ie=new Ue(Xe,be());return Ie.position.y=.1,Ie.scale.setScalar(1.1),Wt.add(ce,...Zt),ae.add(Wt,Ie),n.add(ae),{g:ae,up:Wt,l:Zt,own:[Re,Ge]}}let Zn=v=>{n.remove(v.g),v.own.forEach(H=>H.dispose())},us=1.45*(t.grow||1);function z(v,H){let O=v.map(mt=>[mt.tall,mt.look].join()).join("/")+H;if(Ht.key===O&&Ht.length===v.length){Ht.forEach((mt,Pt)=>{mt.home=v[Pt]});return}Ht.forEach(Zn),Ht=[],Ht.key=O;let[at,Y]=H||["#e9edf4","#17305e"];for(let mt of v){let Pt=mt.look>=0,Lt=gn({shirt:at,hat:Y,skin:Pt?ve[mt.look%9]:"#c98f68",hair:Pt?ne[mt.look%9]:null,long:Pt&&[3,6,8].includes(mt.look),glove:!0,pants:H?"#eceff4":"#dfe4ec"}),$t=us*(mt.tall||58)/58,ue=mt.wide||1;Lt.g.scale.set($t*ue,$t,$t*ue),mt.name==="the catcher"&&Lt.g.scale.set(1.2*ue,.8*$t/us,1.2*ue),Lt.home=mt,Ht.push(Lt)}}let X=(v,H,O,at,Y,mt,Pt,Lt)=>{v.g.position.copy(Le(H,O,0));let $t=Math.atan2(Math.sin(Y-v.g.rotation.y),Math.cos(Y-v.g.rotation.y));v.g.rotation.y+=$t*.25;let ue=Math.sin(mt*15+Pt);v.l[0].rotation.x=at?ue*.85:-.22,v.l[1].rotation.x=at?-ue*.85:.1,v.up.position.y=at?Math.abs(ue)*.16:0,v.up.rotation.x=at?Lt:.1};function st(v,H){Ht.forEach((O,at)=>{let Y=zt?.men?.[at];Y?.b&&v>Y.b.t0&&(Y={x0:Y.x1,y0:Y.y1,...Y.b});let mt=Y?bn((v-Y.t0)/Math.max(.01,Y.t1-Y.t0),0,1):0,Pt=Y?vn(Y.x0,Y.x1,mt):O.home.x,Lt=Y?vn(Y.y0,Y.y1,mt):O.home.y,$t=!!Y&&mt>0&&mt<1&&Math.hypot(Y.x1-Y.x0,Y.y1-Y.y0)>2,ue=Ot.visible?Ot.position:null;X(O,Pt,Lt,$t,$t?Math.atan2(Y.x1-Y.x0,-(Y.y1-Y.y0)):ue?Math.atan2(ue.x-Pt,ue.z+Lt):Math.atan2(-Pt,Lt),H,at,.2)})}let Q=[];function J(v,H=ye){v.forEach((O,at)=>{let Y=O.kit.join();if(Q[at]?.kit!==Y){Q[at]&&Zn(Q[at]);let mt=gn({shirt:O.kit[0],hat:O.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});mt.kit=Y,mt.g.scale.setScalar(us),mt.g.position.copy(Le(O.x,O.y)),mt.g.rotation.y=Math.atan2(O.dx||0,-(O.dy||1)),Q[at]=mt}Q[at].g.visible=!0,X(Q[at],O.x,O.y,O.go,O.go?Math.atan2(O.dx,-O.dy):Math.atan2(-O.x,O.y),H,at*2,.28)});for(let O=v.length;O<Q.length;O++)Q[O]&&(Q[O].g.visible=!1)}let Ot=new Ue(new yn(1,20,14),new Ke({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),ee=new Bs(new xs({map:pt,blending:Li,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),vt=new Ue(new ls(1,20).rotateX(-Math.PI/2),new je({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),pe=new Ue(new Ro(1.6,2.2,36).rotateX(-Math.PI/2),new je({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Pe}));n.add(Ot,ee,vt,pe),Ot.visible=ee.visible=vt.visible=pe.visible=!1;let Qt=!1,zt=null,me=[],ge=null,le=null,se=null,xe=!1,fe=3200,Se=new Float32Array(fe*3),Ye=new Float32Array(fe*3),y=new Float32Array(fe*3),G=new Float32Array(fe).fill(-9),Rt=new hn;Rt.setAttribute("position",new wn(Se,3)),Rt.setAttribute("color",new wn(Ye,3));let St=new ys(Rt,new os({size:9.5,map:pt,vertexColors:!0,transparent:!0,blending:Li,depthWrite:!1,toneMapped:!1,fog:!1}));St.frustumCulled=!1,St.visible=!1,n.add(St);let It=0,he=0,ye=0,_e=0;function Te(v){let O=Math.atan2(Ze.x,-Ze.z)/$e,[at,Y]=sn(250+Math.random()*40,O+(Math.random()-.5)*30),mt=62+Math.random()*44,Pt=jt.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),Lt=Le(at,Y,mt);for(let $t=0;$t<190;$t++){let ue=_e++%fe,Ge=Math.random()*6.283,Re=Math.random()*2-1,ae=(26+($t%3===0?9:0))*(.8+Math.random()*.3),Wt=Math.sqrt(1-Re*Re);Se.set([Lt.x,Lt.y,Lt.z],ue*3),y.set([Math.cos(Ge)*Wt*ae,Re*ae,Math.sin(Ge)*Wt*ae],ue*3),Ye.set([Pt.r*1.5+.08,Pt.g*1.5+.08,Pt.b*1.5+.08],ue*3),G[ue]=v}}let Ne=90,Oe=new Float32Array(Ne*3).fill(-999),tn=new Float32Array(Ne*3),De=new Float32Array(Ne*3),Qe=new hn;Qe.setAttribute("position",new wn(Oe,3)),Qe.setAttribute("color",new wn(De,3));let fn=new ys(Qe,new os({size:3.4,vertexColors:!0,fog:!1}));fn.frustumCulled=!1,fn.visible=!1,n.add(fn);let un=!1;function xn(v){un=fn.visible=!0;for(let H=0;H<Ne;H++){Oe.set([v.x+(Math.random()-.5)*16,v.y+(Math.random()-.5)*14,v.z+(Math.random()-.5)*16],H*3),tn.set([(Math.random()-.5)*26,Math.random()*16-3,(Math.random()-.5)*26],H*3);let O=jt.set(["#6f8f45","#4d6e33","#8fa85a","#7a5a38"][H%4]);De.set([O.r,O.g,O.b],H*3)}Qe.attributes.color.needsUpdate=!0}let On=Le(0,-62,31),Ce=Le(0,105,15),an=On.clone(),Ze=Ce.clone(),ci=new rt,Cn=new rt,wi=0,Jn=0,Oi=0,rn=40,In=1,Xn=null,_n=0,Pn=1,Hn=0,fs=0,Vh=new rt;function Hh(v){let H=1-Math.exp(-v*2.6);In+=((zt&&Gr?xe?1.04:dn?1.2:1.24:!zt&&l&&!xe?Ht.length?1.2:1.3:!zt&&Ht.length&&!xe?1.16:1)-In)*H,Xn+=(_n-Xn)*H,s.fov=Math.min(104,rn*In),s.setViewOffset(wi,Jn,0,Xn*Jn,wi,Jn),s.updateProjectionMatrix(),St.material.size=3.9/Math.tan(s.fov*$e/2)}let Gr=!1,dn=null;function Wh(v){me.forEach(H=>{n.remove(H),H.geometry.dispose()}),me=[];for(let[H,O,at]of[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]]){let Y=H*v,mt=new Ue(new Gs(le,160,Y,7),new je({color:at,transparent:O<1,opacity:O,depthWrite:O===1,blending:O<1?Li:Es,toneMapped:!1,fog:!1}));mt.geometry.setDrawRange(0,0),me.push(mt),n.add(mt)}}let Xh=4.4,md=2.6,qh=v=>!!v&&v.call==="over"&&v.pts.length>20,Yh=Math.max(0,...t.seats.map(v=>v?(v[3]-29.6)*1.9:0));function gd(){let v=zt.pts.filter((ae,Wt)=>Wt%8===0||Wt===zt.pts.length-1).map(ae=>Le(...ae)),H=v.at(-1),O=H.x<=0?1:-1,[at,Y]=sn((O<0?p[0]:p.at(-1)).r,45*O),mt=Le(at,Y),Pt=Le(H.x/2,-H.z/2),Lt=mt.clone().sub(Pt).setY(0).normalize().multiplyScalar(.45).addScaledVector(mt.clone().normalize(),.55).normalize(),$t=new rt,ue=rn*(xe?1.04:1.2)*$e/2,Ge=Math.atan(Math.tan(ue)*wi/Jn),Re=null;for(let ae=26;ae<=170;ae+=8){$t.copy(mt).addScaledVector(Lt,ae),$t.y=33+ae*.235+Yh;let Wt=[...v,...xe?[]:[Le(0,-40)]].map(Ln=>Math.atan2((Ln.x-$t.x)*Lt.z-(Ln.z-$t.z)*Lt.x,-(Ln.x-$t.x)*Lt.x-(Ln.z-$t.z)*Lt.z)),ce=v.map(Ln=>Math.atan2(Ln.y-$t.y,Math.hypot(Ln.x-$t.x,Ln.z-$t.z))),Zt=Math.min(...Wt),Ie=Math.max(...Wt),Xt=Math.min(...ce),we=Math.max(...ce),Be=(Zt+Ie)/2,cn=(Xt+we)/2,Wn=new rt(-Lt.x*Math.cos(Be)+Lt.z*Math.sin(Be),0,-Lt.z*Math.cos(Be)-Lt.x*Math.sin(Be));if(Re={E:$t.clone(),A:$t.clone().addScaledVector(Wn,150).setY($t.y+Math.tan(cn)*150),mid:Pt},(Ie-Zt)/2<Ge*.88&&(we-Xt)/2<ue*.74)break}return Re}let Vr=l?0:null;function xd(){if(Vr===dn)return;if(Vr==="all")for(let O of Zh.splice(0))O.visible=!0;Vr=dn,Mt&&Mt(dn);for(let O of S)O.visible=!(dn&&dn.E.x<0);if(dn){let O=dn.A.clone().sub(dn.E).setY(0).normalize();nt.setFromNormalAndCoplanarPoint(O,dn.E.clone().addScaledVector(O,125))}else nt.set(new rt(0,1,0),1e5);let v=_t.map(([O,at,Y])=>{let mt=!!dn&&Math.hypot(at-dn.E.x,-Y-dn.E.z)<105;return O.visible=!mt,mt}),H=new qe().makeScale(0,0,0);kt.forEach((O,at)=>_t.bulbs.setMatrixAt(at,v[_t.findIndex(Y=>Y[0]===O.parent)]?H:O.matrixWorld)),_t.bulbs.instanceMatrix.needsUpdate=!0}let Qs={from:-19,to:-66,r:232,h:l?74:66},Zh=[],Jh=v=>{let H=(Qs.from+(Qs.to-Qs.from)*v)*$e;return{E:Le(Math.cos(H)*Qs.r,80-Math.sin(H)*Qs.r,Qs.h+Yh*.7+v*6),A:Le(0,88-v*14,10)}};function _d(){if(Vr==="all")return;Vr="all";let v=[0,.2,.4,.6,.8,1].map(Jh);Mt?.all(v);for(let at of S)at.visible=!1;if(!l){let at=new vi,Y=new rt,mt=new rt;for(let Pt of n.children){if(!Pt.visible||Pt.isInstancedMesh||Pt.isLight||Pt.isSprite||(at.setFromObject(Pt),at.isEmpty()))continue;at.getCenter(Y),at.getSize(mt);let Lt=Math.atan2(Y.x,-Y.z)/$e;Math.max(mt.x,mt.z)<80&&at.max.y>24&&Math.hypot(Y.x,Y.z)>165&&Math.hypot(Y.x,Y.z)<330&&Lt>-32&&Lt<75&&(Pt.visible=!1,Zh.push(Pt))}}let H=_t.map(([at,Y,mt])=>{let Pt=v.some(Lt=>Math.hypot(Y-Lt.E.x,-mt-Lt.E.z)<125);return at.visible=!Pt,Pt}),O=new qe().makeScale(0,0,0);kt.forEach((at,Y)=>_t.bulbs.setMatrixAt(Y,H[_t.findIndex(mt=>mt[0]===at.parent)]?O:at.matrixWorld)),_t.bulbs.instanceMatrix.needsUpdate=!0}let Ki={bags(v){[sn(v,45),[0,v*1.414],sn(v,-45)].forEach(([H,O],at)=>a[at]?.position.copy(Le(H,O,.12)))},targets:V,fence:Gt,men:z,runners:J,crowd(v){for(let H of Bt)for(let O of H.m)O.count=Math.round(H.n*v);Mt?.thin?.(v)},renderer:e,scene:n,camera:s,count:()=>({people:Dt,tris:e.info.render.triangles,calls:e.info.render.calls}),ballAt(){let v=Ot.position.clone().project(s);return[(v.x+1)/2,(1-v.y)/2]},size(v,H,O=1,at){(v!==wi||H!==Jn||O!==Oi)&&(e.setPixelRatio(O),e.setSize(v,H,!1),e.shadowMap.needsUpdate=!0),wi=v,Jn=H,Oi=O,s.aspect=v/H;let Y=at||{y:0,h:H};te=[Y.left??0,Y.right??1],s.fov=rn=bn(2*Math.atan(Math.tan(23.5*$e)*(H/v)*(v/H<1?1.35:1.16))/$e,24,100),xe=v/H<1,Pn=Y.h/H,_n=(H/2-(Y.y+Y.h/2))*.92/H,Xn===null&&(Xn=_n),Hh(0)},play(v,H){if(zt=v,me.forEach(Pt=>{n.remove(Pt),Pt.geometry.dispose()}),me=[],tt.value=0,It=0,he=0,Hn=fs=0,dn=null,R.value=1,pe.visible=!1,St.visible=!1,G.fill(-9),Se.fill(-999),an.copy(On),Ze.copy(Ce),Ot.visible=ee.visible=vt.visible=!!v,Qt=!1,un=fn.visible=!1,oe.forEach(Pt=>{Pt.at=-1,Pt.tip.rotation.x=0,Pt.lit.emissiveIntensity=.32,Pt.lit.emissive.set("#fff")}),Nt("CAGE NIGHT",H||"PLAY BALL"),!v||v.pts.length<3){zt=null;return}let O=Math.max(1,Math.floor(v.pts.length/220)),at=v.pts.filter((Pt,Lt)=>Lt%O===0||Lt===v.pts.length-1).map(Pt=>Le(Pt[0],Pt[1],Math.max(.35,Pt[2]))),Y=Pt=>{let Lt=new cs(Pt);return Lt.getPointAt=($t,ue)=>Lt.getPoint($t,ue),Lt.getTangentAt=($t,ue)=>Lt.getTangent($t,ue),Lt};ge=Y(at);let mt=[at[0]];se=[0];for(let Pt=1;Pt<at.length;Pt++)at[Pt].distanceTo(mt.at(-1))>.02&&mt.push(at[Pt]),se.push(mt.length-1);le=mt.length===at.length||mt.length<4?ge:Y(mt),le===ge&&(se=null),Wh(1)},again:v=>qh(v)&&!Ki.calm?v.secs+Xh:1/0,length:v=>v.secs+(qh(v)&&!Ki.calm?Xh+v.secs+md:0),frame(v,H,O=H){let at=bn(O-ye,0,.1);ye=O,ft.value=O%1e3;for(let Y of ot)Y(at);if(zt&&H>=Ki.again(zt)&&(H-=Ki.again(zt),v=Math.min(1,H/zt.secs),dn||(dn=gd(),un=fn.visible=!1,Wh(2.6),St.visible=!1,G.fill(-9),It=99,R.value=.8,Hn=fs=0,xe||(In=1.2))),zt){let Y=bn(v,.004,1),mt=ge.getPoint(Y),Pt=mt.distanceTo(s.position);me.forEach(ae=>ae.geometry.setDrawRange(0,Math.ceil((se?se[Math.round(Y*(se.length-1))]/se.at(-1):Y)*160)*42)),Ot.position.copy(mt),Ot.scale.setScalar(bn(Pt*.0062,.5,dn?2.3:1.6)),ee.position.copy(mt),ee.scale.setScalar(bn(Pt*.06,4,15));let Lt=zt.cut<1/0&&Y*zt.pts.length>zt.cut;vt.visible=!Lt&&mt.y>.5,vt.position.set(mt.x,.12,mt.z),vt.scale.setScalar(1+mt.y*.012);for(let ae of dn?[]:zt.marks||[])if(Y*zt.pts.length>ae.i){let Wt=oe.find(Zt=>Zt.id===ae.id);if(!Wt)continue;Wt.at<0&&(Wt.at=H,tt.value=Math.max(tt.value,.7));let ce=H-Wt.at;Wt.lit.emissive.set("#ffc24a"),Wt.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(ce*14))*Math.exp(-ce*1.2),Wt.ramp||(Wt.tip.rotation.x=-.85*(1-Math.exp(-ce*5)*Math.cos(ce*9)))}let $t=Ks(Math.min(1,Y*1.25)),ue=zt.call==="over"?1:.8;if(ci.copy(On).lerp(Le(mt.x*.3,-mt.z*.24-40,20+mt.y*.07),$t*ue),Cn.copy(Ce).lerp(mt,(xe?.3:.42)*$t),Cn.x=mt.x*(xe?.28:.72)*$t,zt.call==="over"&&v>=1){let ae=Ks(bn((H-zt.secs)/1.6,0,1));ci.lerp(Le(mt.x*.16,-57,24),ae),Cn.lerp(Le(mt.x*(xe?.55:.62),130,xe?24:36),ae)}if(v>=1){let ae=zt.call==="over"?0:Ks(bn((H-zt.secs)/3,0,1));ci.lerp(Le(mt.x*.12,-52,26),ae*.7),Cn.lerp(Ce,ae*.55),pe.visible=zt.call!=="over"||mt.y<1,pe.position.set(mt.x,Math.max(.2,mt.y-.3),mt.z),pe.scale.setScalar(1+.25*Math.sin(H*5))}if(zt.ump&&!dn){let ae=Ks(bn((H-zt.ump.at+1.5)/1.1,0,1))*(1-Ks(bn((H-zt.ump.at-1.9)/1.2,0,1))),[Wt,ce]=sn(dt,45);ci.lerp(Le(Wt*(xe?.7:.52),ce*.2-26,15),ae),Cn.lerp(Le(Wt,ce,4),ae)}dn?(an.copy(dn.E).lerp(dn.mid,.05*Ks(bn(H/(zt.secs+2),0,1))),an.y=dn.E.y,Ze.copy(dn.A)):(an.lerp(ci,1-Math.exp(-at*3.2)),Ze.lerp(Cn,1-Math.exp(-at*4)));let Ge=zt.call==="over",Re=v>=1;if(Gr=!!dn||!Re&&!Ki.calm&&H>0,Ge&&Re&&!Ki.calm&&!dn&&(R.value=Math.max(.28,R.value-at*.9)),tt.value=Ge&&Lt&&!Ki.calm?Math.min(1,tt.value+at*1.6):Math.max(0,tt.value-at*.2),zt.leaf>=0&&!un&&Y*zt.pts.length>zt.leaf&&xn(mt),fn.visible){for(let ae=0;ae<Ne;ae++){for(let Wt of[0,2])tn[ae*3+Wt]*=Math.exp(-at*1.8),Oe[ae*3+Wt]+=(tn[ae*3+Wt]+Math.sin(O*5+ae)*3)*at;tn[ae*3+1]=Math.max(-13,tn[ae*3+1]-30*at),Oe[ae*3+1]=Math.max(.2,Oe[ae*3+1]+tn[ae*3+1]*at)}Qe.attributes.position.needsUpdate=!0}Ge&&Lt&&!Qt&&(Qt=!0,Nt("WAY BACK","GONE!")),Ge&&Re&&!Ki.calm&&!dn&&(St.visible=!0,(H>he||!It)&&(It<18&&Te(H),It++,he=H+(It<5?.1:.22)+Math.random()*.18))}else Ht.length?(Gr=!1,an.set(Math.sin(O*.12)*7,(c||h||f||u?47:l?54:37)+Math.sin(O*.09)*2,c||h||f||u?106:l?124:76),Ze.copy(Le(0,l?66:70,5))):(Gr=!1,an.set(Math.sin(O*.12)*16,31+Math.sin(O*.09)*3,62),Ze.copy(Ce));if(St.visible){for(let Y=0;Y<fe;Y++){let mt=H-G[Y];if(mt>2.2||mt<-.05){Se[Y*3+1]=-999;continue}let Pt=Math.exp(-at*1.5);for(let $t=0;$t<3;$t++)y[Y*3+$t]*=Pt,Se[Y*3+$t]+=y[Y*3+$t]*at;y[Y*3+1]-=9*at;let Lt=Math.exp(-at*(mt>1.2?2.6:.35));Ye[Y*3]*=Lt,Ye[Y*3+1]*=Lt,Ye[Y*3+2]*=Lt}Rt.attributes.position.needsUpdate=Rt.attributes.color.needsUpdate=!0}Ht.length&&st(zt?Math.min(H,zt.secs):0,O),Hh(at);for(let Y of Bt[1].m)Y.visible=!!dn;xd();{let Y=ce=>Math.hypot(ce.x-an.x,ce.z-an.z),mt=ce=>Math.atan2(ce.y-an.y,Y(ce)),Pt=ce=>Math.atan2(ce.x-an.x,an.z-ce.z),Lt=s.fov*$e/2,$t=Math.atan(Math.tan(Lt)*wi/Jn),ue=0,Ge=0;if(zt){let ce=Ot.position,Zt=mt(ce)-mt(Ze),Ie=Pt(ce)-Pt(Ze),Xt=Lt*Pn*(dn?.86:.7),we=$t*(dn?.9:xe?.6:.72);ue=bn(0,Zt-Xt,Zt+Xt),Ge=Ie>we?Ie-we:Ie<-we?Ie+we:0}let Re=(ce,Zt)=>ce+(Zt-ce)*(1-Math.exp(-at*(Math.abs(Zt)>Math.abs(ce)?14:Gr?.5:2)));if(Hn=Re(Hn,ue),zt){let ce=mt(Ot.position)-mt(Ze),Zt=Lt*Pn*.74;Hn=bn(Hn,ce-Zt,ce+Zt)}fs=Re(fs,Ge);let ae=mt(Ze)+Hn,Wt=Pt(Ze)+fs;Vh.set(an.x+Math.sin(Wt)*Math.cos(ae)*100,an.y+Math.sin(ae)*100,an.z-Math.cos(Wt)*Math.cos(ae)*100)}s.position.copy(an),s.lookAt(Vh),s.updateMatrixWorld();{let Y=Lt=>(ci.set(Lt,0,0).applyMatrix4(Ct.matrixWorld).project(s).x+1)/2,mt=Y(-26)>te[0]&&Y(26)<te[1]||l,Pt=Ct.material.color;Pt.setScalar(bn(Pt.r+(mt?1:-1)*Math.max(at,.016)*5,0,1))}e.render(n,s)},tour(v,H=0){let O=bn(H-ye,0,.1);ye=H,ft.value=H%1e3;for(let Pt of ot)Pt(O);Ot.visible=ee.visible=vt.visible=pe.visible=St.visible=!1,R.value=1,_d();for(let Pt of Bt[1].m)Pt.visible=!0;let at=bn(v,0,1),Y=Jh(at*at*(3-2*at)*.5+at*.5);xe&&Y.E.sub(Y.A).multiplyScalar(1.08).add(Y.A);let mt=Y.A.clone().sub(Y.E).setY(0).normalize();an.copy(Y.E),Ze.copy(Y.A),nt.setFromNormalAndCoplanarPoint(mt,an.clone().addScaledVector(mt,l?60:110)),s.fov=Math.min(84,rn*(xe?1.05:1.12)),s.clearViewOffset(),s.updateProjectionMatrix(),s.position.copy(an),s.lookAt(Ze),s.updateMatrixWorld(),Ct.material.color.setScalar(1),e.render(n,s)},stop(){me.forEach(v=>v.geometry.dispose()),n.traverse(v=>{v.geometry?.dispose();for(let H of[].concat(v.material||[])){for(let O in H)H[O]?.isTexture&&H[O].dispose();H.dispose()}}),e.dispose()}};return Ki}return Td(kx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
