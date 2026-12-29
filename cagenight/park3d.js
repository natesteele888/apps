var Park3D=(()=>{var Lc=Object.defineProperty;var jd=Object.getOwnPropertyDescriptor;var tp=Object.getOwnPropertyNames;var ep=Object.prototype.hasOwnProperty;var np=(i,t)=>{for(var e in t)Lc(i,e,{get:t[e],enumerable:!0})},ip=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of tp(t))!ep.call(i,s)&&s!==e&&Lc(i,s,{get:()=>t[s],enumerable:!(n=jd(t,s))||n.enumerable});return i};var sp=i=>ip(Lc({},"__esModule",{value:!0}),i);var b_={};np(b_,{stadium:()=>S_});var df=0,yh=1,pf=2;var Qo=1,mf=2,Wr=3,Ds=0,En=1,Ue=2,Ks=0,_s=1,_i=2,Mh=3,vh=4,gf=5;var Qs=100,xf=101,_f=102,yf=103,Mf=104,vf=200,Sf=201,bf=202,Tf=203,Sh=204,bh=205,wf=206,Af=207,Ef=208,Rf=209,Cf=210,If=211,Pf=212,Lf=213,Df=214,tl=0,el=1,nl=2,Er=3,il=4,sl=5,rl=6,ol=7,Th=0,Nf=1,Uf=2,ts=0,wh=1,Ah=2,Eh=3,jo=4,Rh=5,Ch=6,Ih=7;var Ph=300,ys=301,Ns=302,ta=303,ea=304,In=1e3,qi=1001,al=1002,Nn=1003,Ll=1004;var Lh=1005;var oi=1006,Ff=1007;var js=1008;var ci=1009,Dh=1010,Nh=1011,Xr=1012,Dl=1013,Bi=1014,li=1015,zi=1016,Nl=1017,Ul=1018,tr=1020,Uh=35902,Fh=35899,Oh=1021,Bh=1022,ki=1023,Ji=1026,es=1027,Fl=1028,Ol=1029,Us=1030,Bl=1031;var zl=1033,na=33776,ia=33777,sa=33778,ra=33779,kl=35840,Gl=35841,Vl=35842,Hl=35843,Wl=36196,Xl=37492,ql=37496,Yl=37488,Zl=37489,oa=37490,Jl=37491,$l=37808,Kl=37809,Ql=37810,jl=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,hc=36492,uc=36494,fc=36495,dc=36283,pc=36284,aa=36285,mc=36286;var _o=2300,ll=2301,Qa=2302,ah=2303,lh=2400,ch=2401,hh=2402;var Of=3200;var gc=0,Bf=1,Gi="",Yn="srgb",yo="srgb-linear",Mo="linear",mn="srgb";var ja=7680;var zf=519,kf=512,Gf=513,Vf=514,zh=515,Hf=516,Wf=517,kh=518,Gh=519,Vh=35044,la=35048;var Hh="300 es",vi=2e3,Rr=2001;function rp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var op={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(op.Float16Array=Float16Array);function ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){let i=vo("canvas");return i.style.display="block",i}var Eu={},Cr=null;function So(...i){let t="THREE."+i.shift();Cr?Cr("log",t,...i):console.log(t,...i)}function qf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=qf(i);let t="THREE."+i.shift();if(Cr)Cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ve(...i){i=qf(i);let t="THREE."+i.shift();if(Cr)Cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yi(...i){let t=i.join(" ");t in Eu||(Eu[t]=!0,Ze(...i))}function Yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zf={[tl]:tl,[nl]:rl,[il]:il,[Er]:sl,[el]:el,[rl]:nl,[ol]:ol,[sl]:Er},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dc=Math.PI/180,bo=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function an(i,t,e){return Math.max(t,Math.min(e,i))}function lp(i,t){return(i%t+t)%t}function Nc(i,t,e){return(1-e)*i+e*t}function xc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $f(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var me=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=an(this.x,t.x,e.x),this.y=an(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=an(this.x,t,e),this.y=an(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],g=r[o+1],d=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==g||h!==d){let p=l*u+c*g+h*d+f*v;p<0&&(u=-u,g=-g,d=-d,v=-v,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),R=Math.sin(_);m=Math.sin(m*_)/R,a=Math.sin(a*_)/R,l=l*m+u*a,c=c*m+g*a,h=h*m+d*a,f=f*m+v*a}else{l=l*m+u*a,c=c*m+g*a,h=h*m+d*a,f=f*m+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],g=r[o+2],d=r[o+3];return t[e]=a*d+h*f+l*g-c*u,t[e+1]=l*d+h*u+c*f-a*g,t[e+2]=c*d+h*g+a*u-l*f,t[e+3]=h*d-a*f-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),g=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*g*d,this._y=c*g*f-u*h*d,this._z=c*h*d+u*g*f,this._w=c*h*f-u*g*d;break;case"YXZ":this._x=u*h*f+c*g*d,this._y=c*g*f-u*h*d,this._z=c*h*d-u*g*f,this._w=c*h*f+u*g*d;break;case"ZXY":this._x=u*h*f-c*g*d,this._y=c*g*f+u*h*d,this._z=c*h*d+u*g*f,this._w=c*h*f-u*g*d;break;case"ZYX":this._x=u*h*f-c*g*d,this._y=c*g*f+u*h*d,this._z=c*h*d-u*g*f,this._w=c*h*f+u*g*d;break;case"YZX":this._x=u*h*f+c*g*d,this._y=c*g*f+u*h*d,this._z=c*h*d-u*g*f,this._w=c*h*f-u*g*d;break;case"XZY":this._x=u*h*f-c*g*d,this._y=c*g*f-u*h*d,this._z=c*h*d+u*g*f,this._w=c*h*f+u*g*d;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>f){let g=2*Math.sqrt(1+n-a-f);this._w=(h-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>f){let g=2*Math.sqrt(1+a-n-f);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+f-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=an(this.x,t.x,e.x),this.y=an(this.y,t.y,e.y),this.z=an(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=an(this.x,t,e),this.y=an(this.y,t,e),this.z=an(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new nt,Ru=new Gn,$e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],g=n[5],d=n[8],v=s[0],p=s[3],m=s[6],_=s[1],R=s[4],b=s[7],D=s[2],E=s[5],x=s[8];return r[0]=o*v+a*_+l*D,r[3]=o*p+a*R+l*E,r[6]=o*m+a*b+l*x,r[1]=c*v+h*_+f*D,r[4]=c*p+h*R+f*E,r[7]=c*m+h*b+f*x,r[2]=u*v+g*_+d*D,r[5]=u*p+g*R+d*E,r[8]=u*m+g*b+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,g=c*r-o*l,d=e*f+n*u+s*g;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=g*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new $e,Cu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let i={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mn&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mn&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?Mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yo]:{primaries:t,whitePoint:n,transfer:Mo,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:t,whitePoint:n,transfer:mn,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),i}var ln=cp();function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=vo("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hp=0,Ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var up=0,Bc=new nt,ai=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qi,s=qi,r=oi,o=js,a=ki,l=ci,c=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Fs(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ze(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ze(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case In:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case In:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Ph;ai.DEFAULT_ANISOTROPY=1;var An=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=an(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],g=l[5],d=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(d+p)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,b=(g+1)/2,D=(m+1)/2,E=(h+u)/4,x=(f+v)/4,A=(d+p)/4;return R>b&&R>D?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=E/n,r=x/n):b>D?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=A/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=x/r,s=A/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-d)*(p-d)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-d)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=an(this.x,t.x,e.x),this.y=an(this.y,t.y,e.y),this.z=an(this.z,t.z,e.z),this.w=an(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=an(this.x,t,e),this.y=an(this.y,t,e),this.z=an(this.z,t,e),this.w=an(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new An(0,0,t,e),this.scissorTest=!1,this.viewport=new An(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},To=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var He=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,g,d,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,g,d,v,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,g,d,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=g,m[7]=d,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,g=o*f,d=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=g+d*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=d+g*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,g=l*f,d=c*h,v=c*f;e[0]=u+v*a,e[4]=d*a-g,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=g*a-d,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,g=l*f,d=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=d+g*a,e[1]=g+d*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,g=o*f,d=a*h,v=a*f;e[0]=l*h,e[4]=d*c-g,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=g*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,g=o*c,d=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=d*f+g,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*f+d,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,g=o*c,d=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=g*f-d,e[2]=d*f-g,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,dp)}lookAt(t,e,n){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),vs.crossVectors(n,ui),vs.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),vs.crossVectors(n,ui)),vs.normalize(),ya.crossVectors(ui,vs),s[0]=vs.x,s[4]=ya.x,s[8]=ui.x,s[1]=vs.y,s[5]=ya.y,s[9]=ui.y,s[2]=vs.z,s[6]=ya.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],g=n[13],d=n[2],v=n[6],p=n[10],m=n[14],_=n[3],R=n[7],b=n[11],D=n[15],E=s[0],x=s[4],A=s[8],Q=s[12],U=s[1],ot=s[5],xt=s[9],ft=s[13],Pt=s[2],ct=s[6],vt=s[10],_t=s[14],Vt=s[3],st=s[7],P=s[11],O=s[15];return r[0]=o*E+a*U+l*Pt+c*Vt,r[4]=o*x+a*ot+l*ct+c*st,r[8]=o*A+a*xt+l*vt+c*P,r[12]=o*Q+a*ft+l*_t+c*O,r[1]=h*E+f*U+u*Pt+g*Vt,r[5]=h*x+f*ot+u*ct+g*st,r[9]=h*A+f*xt+u*vt+g*P,r[13]=h*Q+f*ft+u*_t+g*O,r[2]=d*E+v*U+p*Pt+m*Vt,r[6]=d*x+v*ot+p*ct+m*st,r[10]=d*A+v*xt+p*vt+m*P,r[14]=d*Q+v*ft+p*_t+m*O,r[3]=_*E+R*U+b*Pt+D*Vt,r[7]=_*x+R*ot+b*ct+D*st,r[11]=_*A+R*xt+b*vt+D*P,r[15]=_*Q+R*ft+b*_t+D*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],g=t[14],d=t[3],v=t[7],p=t[11],m=t[15],_=l*g-c*u,R=a*g-c*f,b=a*u-l*f,D=o*g-c*h,E=o*u-l*h,x=o*f-a*h;return e*(v*_-p*R+m*b)-n*(d*_-p*D+m*E)+s*(d*R-v*D+m*x)-r*(d*b-v*E+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],g=t[11],d=t[12],v=t[13],p=t[14],m=t[15],_=e*a-n*o,R=e*l-s*o,b=e*c-r*o,D=n*l-s*a,E=n*c-r*a,x=s*c-r*l,A=h*v-f*d,Q=h*p-u*d,U=h*m-g*d,ot=f*p-u*v,xt=f*m-g*v,ft=u*m-g*p,Pt=_*ft-R*xt+b*ot+D*U-E*Q+x*A;if(Pt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ct=1/Pt;return t[0]=(a*ft-l*xt+c*ot)*ct,t[1]=(s*xt-n*ft-r*ot)*ct,t[2]=(v*x-p*E+m*D)*ct,t[3]=(u*E-f*x-g*D)*ct,t[4]=(l*U-o*ft-c*Q)*ct,t[5]=(e*ft-s*U+r*Q)*ct,t[6]=(p*b-d*x-m*R)*ct,t[7]=(h*x-u*b+g*R)*ct,t[8]=(o*xt-a*U+c*A)*ct,t[9]=(n*U-e*xt-r*A)*ct,t[10]=(d*E-v*b+m*_)*ct,t[11]=(f*b-h*E-g*_)*ct,t[12]=(a*Q-o*ot-l*A)*ct,t[13]=(e*ot-n*Q+s*A)*ct,t[14]=(v*R-d*D-p*_)*ct,t[15]=(h*D-f*R+u*_)*ct,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,g=r*h,d=r*f,v=o*h,p=o*f,m=a*f,_=l*c,R=l*h,b=l*f,D=n.x,E=n.y,x=n.z;return s[0]=(1-(v+m))*D,s[1]=(g+b)*D,s[2]=(d-R)*D,s[3]=0,s[4]=(g-b)*E,s[5]=(1-(u+m))*E,s[6]=(p+_)*E,s[7]=0,s[8]=(d+R)*x,s[9]=(p-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=cr.set(s[0],s[1],s[2]).length(),a=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,h=1/a,f=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=f,Pi.elements[9]*=f,Pi.elements[10]*=f,e.setFromRotationMatrix(Pi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=vi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===vi)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Rr)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===vi)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===Rr)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},cr=new nt,Pi=new He,fp=new nt(0,0,0),dp=new nt(1,1,1),vs=new nt,ya=new nt,ui=new nt,Pu=new He,Lu=new Gn,Ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pp=0,Du=new nt,hr=new Gn,ls=new He,Ma=new nt,ro=new nt,mp=new nt,gp=new Gn,Nu=new nt(1,0,0),Uu=new nt(0,1,0),Fu=new nt(0,0,1),Ou={type:"added"},xp={type:"removed"},ur={type:"childadded",child:null},zc={type:"childremoved",child:null},kc=!0,Gc=!0,zn=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new Ui,n=new Gn,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new $e}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=kc,this.matrixWorldAutoUpdate=Gc,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Nu,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(Fu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nu,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(Fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ma.copy(t):Ma.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(ro,Ma,this.up):ls.lookAt(Ma,ro,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(ls),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ou),ur.child=t,this.dispatchEvent(ur),ur.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),zc.child=t,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ou),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),g=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gc=t}};zn.DEFAULT_UP=new nt(0,1,0);var Bn=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_p={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),g=.02,d=.005;c.inputState.pinching&&u>g+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function Vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ke=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ln.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ln.workingColorSpace){return this.r=t,this.g=e,this.b=n,ln.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ln.workingColorSpace){if(t=lp(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Vc(o,r,t+1/3),this.g=Vc(o,r,t),this.b=Vc(o,r,t-1/3)}return ln.colorSpaceToWorking(this,s),this}setStyle(t,e=Yn){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ze("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ze("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){let n=Kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ze("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return ln.workingToColorSpace(Kn.copy(this),t),Math.round(an(Kn.r*255,0,255))*65536+Math.round(an(Kn.g*255,0,255))*256+Math.round(an(Kn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ln.workingColorSpace){ln.workingToColorSpace(Kn.copy(this),e);let n=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ln.workingColorSpace){return ln.workingToColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=Yn){ln.workingToColorSpace(Kn.copy(this),t);let e=Kn.r,n=Kn.g,s=Kn.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(Vs),Li.s===0&&(Li.h=Vs.h),Vs.s===0&&(Vs.h=Li.h);let n=Nc(Li.h,Vs.h,e),s=Nc(Li.s,Vs.s,e),r=Nc(Li.l,Vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new ke;ke.NAMES=Kf;var Lr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ao=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new nt,cs=new nt,Hc=new nt,hs=new nt,fr=new nt,dr=new nt,Bu=new nt,Wc=new nt,Xc=new nt,qc=new nt,Yc=new An,Zc=new An,Jc=new An,Dr=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Di.subVectors(t,e),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Di.subVectors(s,e),cs.subVectors(n,e),Hc.subVectors(t,e);let o=Di.dot(Di),a=Di.dot(cs),l=Di.dot(Hc),c=cs.dot(cs),h=cs.dot(Hc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,g=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-g-d,d,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(o,hs.y),l.addScaledVector(a,hs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yc.setScalar(0),Zc.setScalar(0),Jc.setScalar(0),Yc.fromBufferAttribute(t,e),Zc.fromBufferAttribute(t,n),Jc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(t,e,n,s){return Di.subVectors(n,e),cs.subVectors(t,e),Di.cross(cs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Di.cross(cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,n),dr.subVectors(r,n),Wc.subVectors(t,n);let l=fr.dot(Wc),c=dr.dot(Wc);if(l<=0&&c<=0)return e.copy(n);Xc.subVectors(t,s);let h=fr.dot(Xc),f=dr.dot(Xc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(fr,o);qc.subVectors(t,r);let g=fr.dot(qc),d=dr.dot(qc);if(d>=0&&g<=d)return e.copy(r);let v=g*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(dr,a);let p=h*d-g*f;if(p<=0&&f-h>=0&&g-d>=0)return Bu.subVectors(r,s),a=(f-h)/(f-h+(g-d)),e.copy(s).addScaledVector(Bu,a);let m=1/(p+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(fr,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(oo),Sa.subVectors(this.max,oo),pr.subVectors(t.a,oo),mr.subVectors(t.b,oo),gr.subVectors(t.c,oo),!$c(yp,pr,mr,gr,Sa)))return!1;Ss.subVectors(mr,pr),bs.subVectors(gr,mr),Hs.subVectors(pr,gr);let e=[0,-Ss.z,Ss.y,0,-bs.z,bs.y,0,-Hs.z,Hs.y,Ss.z,0,-Ss.x,bs.z,0,-bs.x,Hs.z,0,-Hs.x,-Ss.y,Ss.x,0,-bs.y,bs.x,0,-Hs.y,Hs.x,0];return $c(e,pr,mr,gr,Sa)?(ba.crossVectors(Ss,bs),e=[ba.x,ba.y,ba.z],$c(e,pr,mr,gr,Sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},us=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ni=new nt,va=new mi,pr=new nt,mr=new nt,gr=new nt,Ss=new nt,bs=new nt,Hs=new nt,oo=new nt,Sa=new nt,ba=new nt,Ws=new nt,yp=[1,0,0,0,1,0,0,0,1];function $c(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ws.fromArray(i,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),h=n.dot(Ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var kn=new nt,Ta=new me,Mp=0,wn=class extends $i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vh,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?_c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix3(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$f(t,this.array)}};var Nr=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ur=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},vp=new mi,ao=new nt,Kc=new nt,ps=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ao.subVectors(t,this.center);let e=ao.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ao,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ao.copy(t.center).add(Kc)),this.expandByPoint(ao.copy(t.center).sub(Kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sp=0,Mi=new He,Qc=new zn,xr=new nt,fi=new mi,lo=new mi,Wi=new nt,wa=new nt,Aa=new nt,un=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rp(t)?Ur:Nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(wa.addVectors(this.boundingBox.min,fi.min),Aa.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(wa),this.boundingBox.expandByPoint(Aa)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(wa.addVectors(fi.min,lo.min),Aa.addVectors(fi.max,lo.max),fi.expandByPoint(wa),fi.expandByPoint(Aa)):(fi.expandByPoint(lo.min),fi.expandByPoint(lo.max))}fi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Wi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wi.fromBufferAttribute(a,c),l&&(xr.fromBufferAttribute(t,c),Wi.add(xr)),s=Math.max(s,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)a[Q]=new nt,l[Q]=new nt;let h=new nt,f=new nt,u=new nt,g=new me,d=new me,v=new me,p=new nt,m=new nt;function _(Q,U,ot){c[Q]=c[U]=c[ot]=1,h.fromBufferAttribute(n,Q),f.fromBufferAttribute(n,U),u.fromBufferAttribute(n,ot),g.fromBufferAttribute(r,Q),d.fromBufferAttribute(r,U),v.fromBufferAttribute(r,ot),f.sub(h),u.sub(h),d.sub(g),v.sub(g);let xt=1/(d.x*v.y-v.x*d.y);isFinite(xt)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(xt),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-v.x).multiplyScalar(xt),a[Q].add(p),a[U].add(p),a[ot].add(p),l[Q].add(m),l[U].add(m),l[ot].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let Q=0,U=R.length;Q<U;++Q){let ot=R[Q],xt=ot.start,ft=ot.count;for(let Pt=xt,ct=Math.min(t.count,xt+ft);Pt<ct;Pt+=3)_(t.getX(Pt+0),t.getX(Pt+1),t.getX(Pt+2))}let b=new nt,D=new nt,E=new nt,x=new nt;function A(Q){E.fromBufferAttribute(s,Q),x.copy(E);let U=a[Q];b.copy(U),b.sub(E.multiplyScalar(E.dot(U))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),D.crossVectors(x,U);let xt=D.dot(l[Q])<0?-1:1;o.setXYZW(Q,b.x,b.y,b.z,xt)}for(let Q=0,U=n.count;Q<U;++Q)c[Q]&&A(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new nt,r=new nt,o=new nt,a=new nt,l=new nt,c=new nt,h=new nt,f=new nt;if(t)for(let u=0,g=t.count;u<g;u+=3){let d=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),g=0,d=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?g=l[v]*a.data.stride+a.offset:g=l[v]*h;for(let m=0;m<h;m++)u[d++]=c[g++]}return new wn(u,h,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let g=c[f];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,g=f.length;u<g;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vh,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ri=new nt,Fr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?_c(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){So("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){So("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$f(t,this.data.array)}},jc=new nt,bp=new nt,Tp=new $e,di=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jc.subVectors(n,e).cross(bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tp.getNormalMatrix(t),s=this.coplanarPoint(jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wp=0,Ki=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=_s,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=bh,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ja,this.stencilZFail=ja,this.stencilZPass=ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ze(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ze(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ms=class extends Ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_r,co=new nt,yr=new nt,Mr=new nt,vr=new me,ho=new me,Qf=new He,Ea=new nt,uo=new nt,Ra=new nt,ku=new me,th=new me,Gu=new me,ws=class extends zn{constructor(t=new ms){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Eo(e,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Fr(n,3,0,!1)),_r.setAttribute("uv",new Fr(n,2,3,!1))}this.geometry=_r,this.material=t,this.center=new me(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yr.setFromMatrixScale(this.matrixWorld),Qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yr.multiplyScalar(-Mr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ca(Ea.set(-.5,-.5,0),Mr,o,yr,s,r),Ca(uo.set(.5,-.5,0),Mr,o,yr,s,r),Ca(Ra.set(.5,.5,0),Mr,o,yr,s,r),ku.set(0,0),th.set(1,0),Gu.set(1,1);let a=t.ray.intersectTriangle(Ea,uo,Ra,!1,co);if(a===null&&(Ca(uo.set(-.5,.5,0),Mr,o,yr,s,r),th.set(0,1),a=t.ray.intersectTriangle(Ea,Ra,uo,!1,co),a===null))return;let l=t.ray.origin.distanceTo(co);l<t.near||l>t.far||e.push({distance:l,point:co.clone(),uv:Dr.getInterpolation(co,Ea,uo,Ra,ku,th,Gu,new me),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ca(i,t,e,n,s,r){vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ho.x=r*vr.x-s*vr.y,ho.y=s*vr.x+r*vr.y):ho.copy(vr),i.copy(t),i.x+=ho.x,i.y+=ho.y,i.applyMatrix4(Qf)}var fs=new nt,eh=new nt,Ia=new nt,Pa=new nt,Ro=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){eh.copy(t).add(e).multiplyScalar(.5),Ia.copy(e).sub(t).normalize(),Pa.copy(this.origin).sub(eh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ia),a=Pa.dot(this.direction),l=-Pa.dot(Ia),c=Pa.lengthSq(),h=Math.abs(1-o*o),f,u,g,d;if(h>0)if(f=o*l-a,u=o*a-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let v=1/h;f*=v,u*=v,g=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),g=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),g=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),g=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(eh).addScaledVector(Ia,u),g}intersectSphere(t,e){if(t.radius<0)return null;fs.subVectors(t.center,this.origin);let n=fs.dot(this.direction),s=fs.dot(fs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,g=t.z-o.z,d=e.x-o.x,v=e.y-o.y,p=e.z-o.z,m=n.x-o.x,_=n.y-o.y,R=n.z-o.z,b=Math.abs(l),D=Math.abs(c),E=Math.abs(h),x,A,Q,U,ot,xt,ft,Pt,ct,vt,_t,Vt;if(b>=D&&b>=E?(Q=l,xt=f,ct=d,Vt=m,l>=0?(x=c,A=h,U=u,ot=g,ft=v,Pt=p,vt=_,_t=R):(x=h,A=c,U=g,ot=u,ft=p,Pt=v,vt=R,_t=_)):D>=E?(Q=c,xt=u,ct=v,Vt=_,c>=0?(x=h,A=l,U=g,ot=f,ft=p,Pt=d,vt=R,_t=m):(x=l,A=h,U=f,ot=g,ft=d,Pt=p,vt=m,_t=R)):(Q=h,xt=g,ct=p,Vt=R,h>=0?(x=l,A=c,U=f,ot=u,ft=d,Pt=v,vt=m,_t=_):(x=c,A=l,U=u,ot=f,ft=v,Pt=d,vt=_,_t=m)),Q===0)return null;let st=x/Q,P=A/Q,O=1/Q,K=U-st*xt,j=ot-P*xt,k=ft-st*ct,T=Pt-P*ct,C=vt-st*Vt,w=_t-P*Vt,F=C*T-w*k,G=K*w-j*C,pt=k*j-T*K;if(s){if(F<0||G<0||pt<0)return null}else if((F<0||G<0||pt<0)&&(F>0||G>0||pt>0))return null;let ht=F+G+pt;if(ht===0)return null;let it=O*(F*xt+G*ct+pt*Vt);return(ht>0?it<0:it>0)?null:this.at(it/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vu=new He,Xs=new Ro,La=new ps,Hu=new nt,Da=new nt,Na=new nt,Ua=new nt,Wu=new nt,Xu=new nt,qu=new nt,Fa=new me,Oa=new me,Ba=new me,nh=new An,za=new An,Yu=new nt,ka=new nt,Oe=class extends zn{constructor(t=new un,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){za.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(nh.fromBufferAttribute(o[c],e),a?za.addScaledVector(nh,f):za.addScaledVector(nh.sub(n),f))}n.add(za)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(La.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(La,Hu)===null||Xs.origin.distanceToSquared(Hu)>(t.far-t.near)**2))&&(Vu.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=u.length;d<v;d++){let p=u[d],m=o[p.materialIndex],_=Math.max(p.start,g.start),R=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let b=_,D=R;b<D;b+=3){let E=a.getX(b),x=a.getX(b+1),A=a.getX(b+2);s=Ga(this,m,t,n,c,h,f,E,x,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,g.start),v=Math.min(a.count,g.start+g.count);for(let p=d,m=v;p<m;p+=3){let _=a.getX(p),R=a.getX(p+1),b=a.getX(p+2);s=Ga(this,o,t,n,c,h,f,_,R,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=u.length;d<v;d++){let p=u[d],m=o[p.materialIndex],_=Math.max(p.start,g.start),R=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let b=_,D=R;b<D;b+=3){let E=b,x=b+1,A=b+2;s=Ga(this,m,t,n,c,h,f,E,x,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let p=d,m=v;p<m;p+=3){let _=p,R=p+1,b=p+2;s=Ga(this,o,t,n,c,h,f,_,R,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ap(i,t,e,n,s,r,o,a){let l;if(t.side===En?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ds,a),l===null)return null;ka.copy(a),ka.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ka);return c<e.near||c>e.far?null:{distance:c,point:ka.clone(),object:i}}function Ga(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Da),i.getVertexAttribute("position",l,Na),i.getVertexAttribute("position",c,Ua);let h=Ap(i,t,e,n,Da,Na,Ua,Yu);if(h){let f=new nt;Dr.getBarycoord(Yu,Da,Na,Ua,f),s&&(i.getVertexAttribute("uv",a,Fa),i.getVertexAttribute("uv",l,Oa),i.getVertexAttribute("uv",c,Ba),h.uv=new me().addScaledVector(Fa,f.x).addScaledVector(Oa,f.y).addScaledVector(Ba,f.z)),r&&(i.getVertexAttribute("uv1",a,Fa),i.getVertexAttribute("uv1",l,Oa),i.getVertexAttribute("uv1",c,Ba),h.uv1=new me().addScaledVector(Fa,f.x).addScaledVector(Oa,f.y).addScaledVector(Ba,f.z)),o&&(i.getVertexAttribute("normal",a,Wu),i.getVertexAttribute("normal",l,Xu),i.getVertexAttribute("normal",c,qu),h.normal=new nt().addScaledVector(Wu,f.x).addScaledVector(Xu,f.y).addScaledVector(qu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new nt,materialIndex:0};Dr.getNormal(Da,Na,Ua,u.normal),h.face=u,h.barycoord=f}return h}var Co=class extends ai{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Nn,h=Nn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new He,Zu=new He,Va=[],Ju=new mi,Ep=new He,fo=new Oe,po=new ps,jn=class extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ep)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Ju.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),po.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Zu.multiplyMatrices(n,Sr),fo.matrixWorld=Zu,fo.raycast(t,Va);for(let o=0,a=Va.length;o<a;o++){let l=Va[o];l.instanceId=r,l.object=this,e.push(l)}Va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Co(new Float32Array(s*this.count),s,this.count,Fl,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qs=new ps,Rp=new me(.5,.5),Ha=new nt,As=class{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],g=r[7],d=r[8],v=r[9],p=r[10],m=r[11],_=r[12],R=r[13],b=r[14],D=r[15];if(s[0].setComponents(c-o,g-h,m-d,D-_).normalize(),s[1].setComponents(c+o,g+h,m+d,D+_).normalize(),s[2].setComponents(c+a,g+f,m+v,D+R).normalize(),s[3].setComponents(c-a,g-f,m-v,D-R).normalize(),n)s[4].setComponents(l,u,p,b).normalize(),s[5].setComponents(c-l,g-u,m-p,D-b).normalize();else if(s[4].setComponents(c-l,g-u,m-p,D-b).normalize(),e===vi)s[5].setComponents(c+l,g+u,m+p,D+b).normalize();else if(e===Rr)s[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=Rp.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ha.x=s.normal.x>0?t.max.x:t.min.x,Ha.y=s.normal.y>0?t.max.y:t.min.y,Ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$u=new He,fl=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix($u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new As),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Fi=class extends Ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ku=new He,uh=new Ro,Wa=new ps,Xa=new nt,Qi=class extends zn{constructor(t=new un,e=new Fi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,t.ray.intersectsSphere(Wa)===!1)return;Ku.copy(s).invert(),uh.copy(t.ray).applyMatrix4(Ku);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let d=u,v=g;d<v;d++){let p=c.getX(d);Xa.fromBufferAttribute(f,p),Qu(Xa,p,l,s,t,e,this)}}else{let u=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let d=u,v=g;d<v;d++)Xa.fromBufferAttribute(f,d),Qu(Xa,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qu(i,t,e,n,s,r,o){let a=uh.distanceSqToPoint(i);if(a<e){let l=new nt;uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Io=class extends ai{constructor(t=[],e=ys,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Br=class extends ai{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends ai{constructor(t,e,n=Bi,s,r,o,a=Nn,l=Nn,c,h=Ji,f=1){if(h!==Ji&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Po=class extends gs{constructor(t,e=Bi,n=ys,s,r,o=Nn,a=Nn,l,c=Ji){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lo=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fn=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,g=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function d(v,p,m,_,R,b,D,E,x,A,Q){let U=b/x,ot=D/A,xt=b/2,ft=D/2,Pt=E/2,ct=x+1,vt=A+1,_t=0,Vt=0,st=new nt;for(let P=0;P<vt;P++){let O=P*ot-ft;for(let K=0;K<ct;K++){let j=K*U-xt;st[v]=j*_,st[p]=O*R,st[m]=Pt,c.push(st.x,st.y,st.z),st[v]=0,st[p]=0,st[m]=E>0?1:-1,h.push(st.x,st.y,st.z),f.push(K/x),f.push(1-P/A),_t+=1}}for(let P=0;P<A;P++)for(let O=0;O<x;O++){let K=u+O+ct*P,j=u+O+ct*(P+1),k=u+(O+1)+ct*(P+1),T=u+(O+1)+ct*P;l.push(K,j,T),l.push(j,k,T),Vt+=6}a.addGroup(g,Vt,Q),g+=Vt,u+=_t}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Es=class i extends un{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,g=2*f+u,d=n*2+r,v=s+1,p=new nt,m=new nt;for(let _=0;_<=d;_++){let R=0,b=0,D=0,E=0;if(_<=n){let Q=_/n,U=Q*Math.PI/2;b=-h-t*Math.cos(U),D=t*Math.sin(U),E=-t*Math.cos(U),R=Q*f}else if(_<=n+r){let Q=(_-n)/r;b=-h+Q*e,D=t,E=0,R=f+Q*u}else{let Q=(_-n-r)/n,U=Q*Math.PI/2;b=h+t*Math.sin(U),D=t*Math.cos(U),E=t*Math.sin(U),R=f+u+Q*f}let x=Math.max(0,Math.min(1,R/g)),A=0;_===0?A=-.5/s:_===d&&(A=.5/s);for(let Q=0;Q<=s;Q++){let U=Q/s,ot=U*Math.PI*2,xt=Math.sin(ot),ft=Math.cos(ot);m.x=-D*ft,m.y=b,m.z=D*xt,a.push(m.x,m.y,m.z),p.set(-D*ft,E,D*xt),p.normalize(),l.push(p.x,p.y,p.z),c.push(U+A,x)}if(_>0){let Q=(_-1)*v;for(let U=0;U<s;U++){let ot=Q+U,xt=Q+U+1,ft=_*v+U,Pt=_*v+U+1;o.push(ot,xt,ft),o.push(xt,Pt,ft)}}}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ji=class i extends un{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new nt,h=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let g=n+f/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ge=class i extends un{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],g=[],d=0,v=[],p=n/2,m=0;_(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(g,2));function _(){let b=new nt,D=new nt,E=0,x=(e-t)/n;for(let A=0;A<=r;A++){let Q=[],U=A/r,ot=U*(e-t)+t;for(let xt=0;xt<=s;xt++){let ft=xt/s,Pt=ft*l+a,ct=Math.sin(Pt),vt=Math.cos(Pt);D.x=ot*ct,D.y=-U*n+p,D.z=ot*vt,f.push(D.x,D.y,D.z),b.set(ct,x,vt).normalize(),u.push(b.x,b.y,b.z),g.push(ft,1-U),Q.push(d++)}v.push(Q)}for(let A=0;A<s;A++)for(let Q=0;Q<r;Q++){let U=v[Q][A],ot=v[Q+1][A],xt=v[Q+1][A+1],ft=v[Q][A+1];(t>0||Q!==0)&&(h.push(U,ot,ft),E+=3),(e>0||Q!==r-1)&&(h.push(ot,xt,ft),E+=3)}c.addGroup(m,E,0),m+=E}function R(b){let D=d,E=new me,x=new nt,A=0,Q=b===!0?t:e,U=b===!0?1:-1;for(let xt=1;xt<=s;xt++)f.push(0,p*U,0),u.push(0,U,0),g.push(.5,.5),d++;let ot=d;for(let xt=0;xt<=s;xt++){let Pt=xt/s*l+a,ct=Math.cos(Pt),vt=Math.sin(Pt);x.x=Q*vt,x.y=p*U,x.z=Q*ct,f.push(x.x,x.y,x.z),u.push(0,U,0),E.x=ct*.5+.5,E.y=vt*.5*U+.5,g.push(E.x,E.y),d++}for(let xt=0;xt<s;xt++){let ft=D+xt,Pt=ot+xt;b===!0?h.push(Pt,Pt+1,ft):h.push(Pt+1,Pt,ft),A+=3}c.addGroup(m,A,b===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ys=class i extends Ge{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Do=class i extends un{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let R=new nt,b=new nt,D=new nt;for(let E=0;E<e.length;E+=3)g(e[E+0],R),g(e[E+1],b),g(e[E+2],D),l(R,b,D,_)}function l(_,R,b,D){let E=D+1,x=[];for(let A=0;A<=E;A++){x[A]=[];let Q=_.clone().lerp(b,A/E),U=R.clone().lerp(b,A/E),ot=E-A;for(let xt=0;xt<=ot;xt++)xt===0&&A===E?x[A][xt]=Q:x[A][xt]=Q.clone().lerp(U,xt/ot)}for(let A=0;A<E;A++)for(let Q=0;Q<2*(E-A)-1;Q++){let U=Math.floor(Q/2);Q%2===0?(u(x[A][U+1]),u(x[A+1][U]),u(x[A][U])):(u(x[A][U+1]),u(x[A+1][U+1]),u(x[A+1][U]))}}function c(_){let R=new nt;for(let b=0;b<r.length;b+=3)R.x=r[b+0],R.y=r[b+1],R.z=r[b+2],R.normalize().multiplyScalar(_),r[b+0]=R.x,r[b+1]=R.y,r[b+2]=R.z}function h(){let _=new nt;for(let R=0;R<r.length;R+=3){_.x=r[R+0],_.y=r[R+1],_.z=r[R+2];let b=p(_)/2/Math.PI+.5,D=m(_)/Math.PI+.5;o.push(b,1-D)}d(),f()}function f(){for(let _=0;_<o.length;_+=6){let R=o[_+0],b=o[_+2],D=o[_+4],E=Math.max(R,b,D),x=Math.min(R,b,D);E>.9&&x<.1&&(R<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),D<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function g(_,R){let b=_*3;R.x=t[b+0],R.y=t[b+1],R.z=t[b+2]}function d(){let _=new nt,R=new nt,b=new nt,D=new nt,E=new me,x=new me,A=new me;for(let Q=0,U=0;Q<r.length;Q+=9,U+=6){_.set(r[Q+0],r[Q+1],r[Q+2]),R.set(r[Q+3],r[Q+4],r[Q+5]),b.set(r[Q+6],r[Q+7],r[Q+8]),E.set(o[U+0],o[U+1]),x.set(o[U+2],o[U+3]),A.set(o[U+4],o[U+5]),D.copy(_).add(R).add(b).divideScalar(3);let ot=p(D);v(E,U+0,_,ot),v(x,U+2,R,ot),v(A,U+4,b,ot)}}function v(_,R,b,D){D<0&&_.x===1&&(o[R]=_.x-1),b.x===0&&b.z===0&&(o[R]=D/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Oi=class i extends Do{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,g=(o-h)/u;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new me:new nt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new nt,s=[],r=[],o=[],a=new nt,l=new He;for(let g=0;g<=t;g++){let d=g/t;s[g]=this.getTangentAt(d,new nt)}r[0]=new nt,o[0]=new nt;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(an(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,d))}o[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(an(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(g=-g);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],g*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zr=class extends gi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new me){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,g=c-this.aY;l=u*h-g*f+this.aX,c=u*f+g*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends zr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,g=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,g*=h,s(o,a,u,g)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ju=new nt,tf=new nt,ih=new Wh,sh=new Wh,rh=new Wh,xs=class extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new nt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(tf.subVectors(s[0],s[1]).add(s[0]),c=tf);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ju.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ju),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),g),v=Math.pow(f.distanceToSquared(u),g),p=Math.pow(u.distanceToSquared(h),g);v<1e-4&&(v=1),d<1e-4&&(d=v),p<1e-4&&(p=v),ih.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,v,p),sh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,v,p),rh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,v,p)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),sh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),rh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(ih.calc(l),sh.calc(l),rh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ef(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Cp(i,t){let e=1-i;return e*e*t}function Ip(i,t){return 2*(1-i)*i*t}function Pp(i,t){return i*i*t}function go(i,t,e,n){return Cp(i,t)+Ip(i,e)+Pp(i,n)}function Lp(i,t){let e=1-i;return e*e*e*t}function Dp(i,t){let e=1-i;return 3*e*e*i*t}function Np(i,t){return 3*(1-i)*i*i*t}function Up(i,t){return i*i*i*t}function xo(i,t,e,n,s){return Lp(i,t)+Dp(i,e)+Np(i,n)+Up(i,s)}var No=class extends gi{constructor(t=new me,e=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new me){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends gi{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y),xo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uo=class extends gi{constructor(t=new me,e=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new me){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new me){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends gi{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends gi{constructor(t=new me,e=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new me){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends gi{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y),go(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new me){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(ef(a,l.x,c.x,h.x,f.x),ef(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new me().fromArray(s))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:xs,CubicBezierCurve:No,CubicBezierCurve3:pl,EllipseCurve:zr,LineCurve:Uo,LineCurve3:ml,QuadraticBezierCurve:Fo,QuadraticBezierCurve3:Oo,SplineCurve:Bo}),xl=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},zo=class extends xl{constructor(t){super(),this.type="Path",this.currentPoint=new me,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Uo(this.currentPoint.clone(),new me(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Fo(this.currentPoint.clone(),new me(t,e),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new No(this.currentPoint.clone(),new me(t,e),new me(n,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Bo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new zr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Rs=class extends zo{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new zo().fromJSON(s))}return this}};function Fp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Gp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let g=i[u],d=i[u+1];g<a&&(a=g),d<l&&(l=d),g>h&&(h=g),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ko(r,o,e,a,l,c,0),o}function jf(i,t,e,n,s){let r;if(s===Qp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=nf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=nf(o/n|0,i[o],i[o+1],r);return r&&kr(r,r.next)&&(Vo(r),r=r.next),r}function Zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(kr(e,e.next)||Dn(e.prev,e,e.next)===0)){if(Vo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ko(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bp(i,n,s,r):Op(i)){t.push(l.i,i.i,c.i),Vo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zp(Zs(i),t),ko(i,t,e,n,s,r,2)):o===2&&kp(i,t,e,n,s,r):ko(Zs(i),t,e,n,s,r,1);break}}}function Op(i){let t=i.prev,e=i,n=i.next;if(Dn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),g=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=g&&mo(s,a,r,l,o,c,d.x,d.y)&&Dn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Bp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Dn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,g=Math.min(a,l,c),d=Math.min(h,f,u),v=Math.max(a,l,c),p=Math.max(h,f,u),m=fh(g,d,t,e,n),_=fh(v,p,t,e,n),R=i.prevZ,b=i.nextZ;for(;R&&R.z>=m&&b&&b.z<=_;){if(R.x>=g&&R.x<=v&&R.y>=d&&R.y<=p&&R!==s&&R!==o&&mo(a,h,l,f,c,u,R.x,R.y)&&Dn(R.prev,R,R.next)>=0||(R=R.prevZ,b.x>=g&&b.x<=v&&b.y>=d&&b.y<=p&&b!==s&&b!==o&&mo(a,h,l,f,c,u,b.x,b.y)&&Dn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;R&&R.z>=m;){if(R.x>=g&&R.x<=v&&R.y>=d&&R.y<=p&&R!==s&&R!==o&&mo(a,h,l,f,c,u,R.x,R.y)&&Dn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;b&&b.z<=_;){if(b.x>=g&&b.x<=v&&b.y>=d&&b.y<=p&&b!==s&&b!==o&&mo(a,h,l,f,c,u,b.x,b.y)&&Dn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function zp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!kr(n,s)&&ed(n,e,e.next,s)&&Go(n,s)&&Go(s,n)&&(t.push(n.i,e.i,s.i),Vo(e),Vo(e.next),e=i=s),e=e.next}while(e!==i);return Zs(e)}function kp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jp(o,a)){let l=nd(o,a);o=Zs(o,o.next),l=Zs(l,l.next),ko(o,t,e,n,s,r,0),ko(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=jf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zp(c))}s.sort(Vp);for(let r=0;r<s.length;r++)e=Hp(s[r],e);return e}function Vp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hp(i,t){let e=Wp(i,t);if(!e)return t;let n=nd(e,i);return Zs(n,n.next),Zs(e,e.next)}function Wp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(kr(i,e))return e;do{if(kr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&td(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Go(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Xp(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Xp(i,t){return Dn(i.prev,i,t.prev)<0&&Dn(t.next,i,i.next)<0}function qp(i,t,e,n){let s=i;do s.z===0&&(s.z=fh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yp(s)}function Yp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function fh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function td(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function mo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&td(i,t,e,n,s,r,o,a)}function Jp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$p(i,t)&&(Go(i,t)&&Go(t,i)&&Kp(i,t)&&(Dn(i.prev,i,t.prev)||Dn(i,t.prev,t))||kr(i,t)&&Dn(i.prev,i,i.next)>0&&Dn(t.prev,t,t.next)>0)}function Dn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function kr(i,t){return i.x===t.x&&i.y===t.y}function ed(i,t,e,n){let s=Ya(Dn(i,t,e)),r=Ya(Dn(i,t,n)),o=Ya(Dn(e,n,i)),a=Ya(Dn(e,n,t));return!!(s!==r&&o!==a||s===0&&qa(i,e,t)||r===0&&qa(i,n,t)||o===0&&qa(e,i,n)||a===0&&qa(e,t,n))}function qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function $p(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ed(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Go(i,t){return Dn(i.prev,i,i.next)<0?Dn(i,t,i.next)>=0&&Dn(i,i.prev,t)>=0:Dn(i,t,i.prev)<0||Dn(i,i.next,t)<0}function Kp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function nd(i,t){let e=dh(i.i,i.x,i.y),n=dh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function nf(i,t,e,n){let s=dh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ph=class{static triangulate(t,e,n=2){return Fp(t,e,n)}},Zi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];sf(t),rf(n,t);let o=t.length;e.forEach(sf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,rf(n,e[l]);let a=ph.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ho=class i extends un{constructor(t=new Rs([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:g-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:jp,R,b=!1,D,E,x,A;if(m){R=m.getSpacedPoints(h),b=!0,u=!1;let at=m.isCatmullRomCurve3?m.closed:!1;D=m.computeFrenetFrames(h,at),E=new nt,x=new nt,A=new nt}u||(p=0,g=0,d=0,v=0);let Q=a.extractPoints(c),U=Q.shape,ot=Q.holes;!Zi.isClockWise(U)&&(U=U.reverse());for(let at=0,mt=ot.length;at<mt;at++){let q=ot[at];Zi.isClockWise(q)&&(ot[at]=q.reverse())}function ft(at){let q=10000000000000001e-36,Dt=at[0];for(let Tt=1;Tt<=at.length;Tt++){let Zt=Tt%at.length,Jt=at[Zt],he=Jt.x-Dt.x,lt=Jt.y-Dt.y,rt=he*he+lt*lt,L=Math.max(Math.abs(Jt.x),Math.abs(Jt.y),Math.abs(Dt.x),Math.abs(Dt.y)),Ut=q*L*L;if(rt<=Ut){at.splice(Zt,1),Tt--;continue}Dt=Jt}}ft(U),ot.forEach(ft);let Pt=ot.length,ct=U;for(let at=0;at<Pt;at++){let mt=ot[at];U=U.concat(mt)}function vt(at,mt,q){return mt||Ve("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(mt,q)}let _t=U.length;function Vt(at,mt,q){let Dt,Tt,Zt,Jt=at.x-mt.x,he=at.y-mt.y,lt=q.x-at.x,rt=q.y-at.y,L=Jt*Jt+he*he,Ut=Jt*rt-he*lt;if(Math.abs(Ut)>Number.EPSILON){let Lt=Math.sqrt(L),Bt=Math.sqrt(lt*lt+rt*rt),gt=mt.x-he/Lt,At=mt.y+Jt/Lt,Ht=q.x-rt/Bt,$t=q.y+lt/Bt,I=((Ht-gt)*rt-($t-At)*lt)/(Jt*rt-he*lt);Dt=gt+Jt*I-at.x,Tt=At+he*I-at.y;let S=Dt*Dt+Tt*Tt;if(S<=2)return new me(Dt,Tt);Zt=Math.sqrt(S/2)}else{let Lt=!1;Jt>Number.EPSILON?lt>Number.EPSILON&&(Lt=!0):Jt<-Number.EPSILON?lt<-Number.EPSILON&&(Lt=!0):Math.sign(he)===Math.sign(rt)&&(Lt=!0),Lt?(Dt=-he,Tt=Jt,Zt=Math.sqrt(L)):(Dt=Jt,Tt=he,Zt=Math.sqrt(L/2))}return new me(Dt/Zt,Tt/Zt)}let st=[];for(let at=0,mt=ct.length,q=mt-1,Dt=at+1;at<mt;at++,q++,Dt++)q===mt&&(q=0),Dt===mt&&(Dt=0),st[at]=Vt(ct[at],ct[q],ct[Dt]);let P=[],O,K=st.concat();for(let at=0,mt=Pt;at<mt;at++){let q=ot[at];O=[];for(let Dt=0,Tt=q.length,Zt=Tt-1,Jt=Dt+1;Dt<Tt;Dt++,Zt++,Jt++)Zt===Tt&&(Zt=0),Jt===Tt&&(Jt=0),O[Dt]=Vt(q[Dt],q[Zt],q[Jt]);P.push(O),K=K.concat(O)}let j;if(p===0)j=Zi.triangulateShape(ct,ot);else{let at=[],mt=[];for(let q=0;q<p;q++){let Dt=q/p,Tt=g*Math.cos(Dt*Math.PI/2),Zt=d*Math.sin(Dt*Math.PI/2)+v;for(let Jt=0,he=ct.length;Jt<he;Jt++){let lt=vt(ct[Jt],st[Jt],Zt);G(lt.x,lt.y,-Tt),Dt===0&&at.push(lt)}for(let Jt=0,he=Pt;Jt<he;Jt++){let lt=ot[Jt];O=P[Jt];let rt=[];for(let L=0,Ut=lt.length;L<Ut;L++){let Lt=vt(lt[L],O[L],Zt);G(Lt.x,Lt.y,-Tt),Dt===0&&rt.push(Lt)}Dt===0&&mt.push(rt)}}j=Zi.triangulateShape(at,mt)}let k=j.length,T=d+v;for(let at=0;at<_t;at++){let mt=u?vt(U[at],K[at],T):U[at];b?(x.copy(D.normals[0]).multiplyScalar(mt.x),E.copy(D.binormals[0]).multiplyScalar(mt.y),A.copy(R[0]).add(x).add(E),G(A.x,A.y,A.z)):G(mt.x,mt.y,0)}for(let at=1;at<=h;at++)for(let mt=0;mt<_t;mt++){let q=u?vt(U[mt],K[mt],T):U[mt];b?(x.copy(D.normals[at]).multiplyScalar(q.x),E.copy(D.binormals[at]).multiplyScalar(q.y),A.copy(R[at]).add(x).add(E),G(A.x,A.y,A.z)):G(q.x,q.y,f/h*at)}for(let at=p-1;at>=0;at--){let mt=at/p,q=g*Math.cos(mt*Math.PI/2),Dt=d*Math.sin(mt*Math.PI/2)+v;for(let Tt=0,Zt=ct.length;Tt<Zt;Tt++){let Jt=vt(ct[Tt],st[Tt],Dt);G(Jt.x,Jt.y,f+q)}for(let Tt=0,Zt=ot.length;Tt<Zt;Tt++){let Jt=ot[Tt];O=P[Tt];for(let he=0,lt=Jt.length;he<lt;he++){let rt=vt(Jt[he],O[he],Dt);b?G(rt.x,rt.y+R[h-1].y,R[h-1].x+q):G(rt.x,rt.y,f+q)}}}C(),w();function C(){let at=s.length/3;if(u){let mt=0,q=_t*mt;for(let Dt=0;Dt<k;Dt++){let Tt=j[Dt];pt(Tt[2]+q,Tt[1]+q,Tt[0]+q)}mt=h+p*2,q=_t*mt;for(let Dt=0;Dt<k;Dt++){let Tt=j[Dt];pt(Tt[0]+q,Tt[1]+q,Tt[2]+q)}}else{for(let mt=0;mt<k;mt++){let q=j[mt];pt(q[2],q[1],q[0])}for(let mt=0;mt<k;mt++){let q=j[mt];pt(q[0]+_t*h,q[1]+_t*h,q[2]+_t*h)}}n.addGroup(at,s.length/3-at,0)}function w(){let at=s.length/3,mt=0;F(ct,mt),mt+=ct.length;for(let q=0,Dt=ot.length;q<Dt;q++){let Tt=ot[q];F(Tt,mt),mt+=Tt.length}n.addGroup(at,s.length/3-at,1)}function F(at,mt){let q=at.length;for(;--q>=0;){let Dt=q,Tt=q-1;Tt<0&&(Tt=at.length-1);for(let Zt=0,Jt=h+p*2;Zt<Jt;Zt++){let he=_t*Zt,lt=_t*(Zt+1),rt=mt+Dt+he,L=mt+Tt+he,Ut=mt+Tt+lt,Lt=mt+Dt+lt;ht(rt,L,Ut,Lt)}}}function G(at,mt,q){l.push(at),l.push(mt),l.push(q)}function pt(at,mt,q){it(at),it(mt),it(q);let Dt=s.length/3,Tt=_.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);wt(Tt[0]),wt(Tt[1]),wt(Tt[2])}function ht(at,mt,q,Dt){it(at),it(mt),it(Dt),it(mt),it(q),it(Dt);let Tt=s.length/3,Zt=_.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);wt(Zt[0]),wt(Zt[1]),wt(Zt[3]),wt(Zt[1]),wt(Zt[2]),wt(Zt[3])}function it(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function wt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gl[s.type]().fromJSON(s)),new i(n,t.options)}},jp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new me(r,o),new me(a,l),new me(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],g=t[s*3+1],d=t[s*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-f),new me(u,1-d),new me(v,1-m)]:[new me(a,1-l),new me(h,1-f),new me(g,1-d),new me(p,1-m)]}};function tm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cs=class i extends Do{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Wo=class i extends un{constructor(t=[new me(0,-.5),new me(.5,0),new me(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new nt,u=new me,g=new nt,d=new nt,v=new nt,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,g.x=m*1,g.y=-p,g.z=m*0,v.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,g.x=m*1,g.y=-p,g.z=m*0,d.copy(g),g.x+=v.x,g.y+=v.y,g.z+=v.z,g.normalize(),l.push(g.x,g.y,g.z),v.copy(d)}for(let _=0;_<=e;_++){let R=n+_*h*s,b=Math.sin(R),D=Math.cos(R);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*b,f.y=t[E].y,f.z=t[E].x*D,o.push(f.x,f.y,f.z),u.x=_/e,u.y=E/(t.length-1),a.push(u.x,u.y);let x=l[3*E+0]*b,A=l[3*E+1],Q=l[3*E+0]*D;c.push(x,A,Q)}}for(let _=0;_<e;_++)for(let R=0;R<t.length-1;R++){let b=R+_*t.length,D=b,E=b+t.length,x=b+t.length+1,A=b+1;r.push(D,E,A),r.push(x,A,E)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Pn=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,g=[],d=[],v=[],p=[];for(let m=0;m<h;m++){let _=m*u-o;for(let R=0;R<c;R++){let b=R*f-r;d.push(b,-_,0),v.push(0,0,1),p.push(R/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let R=_+c*m,b=_+c*(m+1),D=_+1+c*(m+1),E=_+1+c*m;g.push(R,b,E),g.push(b,D,E)}this.setIndex(g),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Xo=class i extends un{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,g=new nt,d=new me;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let m=r+p/n*o;g.x=f*Math.cos(m),g.y=f*Math.sin(m),l.push(g.x,g.y,g.z),c.push(0,0,1),d.x=(g.x/e+1)/2,d.y=(g.y/e+1)/2,h.push(d.x,d.y)}f+=u}for(let v=0;v<s;v++){let p=v*(n+1);for(let m=0;m<n;m++){let _=m+p,R=_,b=_+n+1,D=_+n+2,E=_+1;a.push(R,b,E),a.push(b,D,E)}}this.setIndex(a),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},qo=class i extends un{constructor(t=new Rs([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),g=u.shape,d=u.holes;Zi.isClockWise(g)===!1&&(g=g.reverse());for(let p=0,m=d.length;p<m;p++){let _=d[p];Zi.isClockWise(_)===!0&&(d[p]=_.reverse())}let v=Zi.triangulateShape(g,d);for(let p=0,m=d.length;p<m;p++){let _=d[p];g=g.concat(_)}for(let p=0,m=g.length;p<m;p++){let _=g[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=v.length;p<m;p++){let _=v[p],R=_[0]+f,b=_[1]+f,D=_[2]+f;n.push(R,b,D),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return em(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function em(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Tn=class i extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new nt,u=new nt,g=[],d=[],v=[],p=[];for(let m=0;m<=n;m++){let _=[],R=m/n,b=o+R*a,D=t*Math.cos(b),E=Math.sqrt(t*t-D*D),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let Q=A/e,U=s+Q*r;f.x=-E*Math.cos(U),f.y=D,f.z=E*Math.sin(U),d.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),p.push(Q+x,1-R),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let R=h[m][_+1],b=h[m][_],D=h[m+1][_],E=h[m+1][_+1];(m!==0||o>0)&&g.push(R,b,E),(m!==n-1||l<Math.PI)&&g.push(b,D,E)}this.setIndex(g),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Js=class i extends un{constructor(t=new Oo(new nt(-1,-1,0),new nt(-1,1,0),new nt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new nt,l=new nt,c=new me,h=new nt,f=[],u=[],g=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(g,2));function v(){for(let R=0;R<e;R++)p(R);p(r===!1?e:0),_(),m()}function p(R){h=t.getPointAt(R/e,h);let b=o.normals[R],D=o.binormals[R];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,A=Math.sin(x),Q=-Math.cos(x);l.x=Q*b.x+A*D.x,l.y=Q*b.y+A*D.y,l.z=Q*b.z+A*D.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let R=1;R<=e;R++)for(let b=1;b<=s;b++){let D=(s+1)*(R-1)+(b-1),E=(s+1)*R+(b-1),x=(s+1)*R+b,A=(s+1)*(R-1)+b;d.push(D,E,A),d.push(E,x,A)}}function _(){for(let R=0;R<=e;R++)for(let b=0;b<=s;b++)c.x=R/e,c.y=b/s,g.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(of(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(of(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ti(i){let t={};for(let e=0;e<i.length;e++){let n=er(i[e]);for(let s in n)t[s]=n[s]}return t}function of(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ln.workingColorSpace}var id={clone:er,merge:ti},im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=im,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new An().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new He().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_l=class extends Si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qe=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var yl=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ml=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vl=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ch:r=t,a=2*e-n;break;case hh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:o=t,l=2*n-e;break;case hh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,g=this._weightNext,d=(n-e)/(s-e),v=d*d,p=v*d,m=-u*p+2*u*v-u*d,_=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*d+1,R=(-1-g)*p+(1.5+g)*v+.5*d,b=g*p-g*v;for(let D=0;D!==a;++D)r[D]=m*o[h+D]+_*o[c+D]+R*o[l+D]+b*o[f+D];return r}},Sl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},bl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tl=class extends Is{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(s-e),v=1-d;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*d;return r}let u=a*2,g=t-1;for(let d=0;d!==a;++d){let v=o[c+d],p=o[l+d],m=g*u+d*2,_=f[m],R=f[m+1],b=t*u+d*2,D=h[b],E=h[b+1],x=om(n,e,_,D,s);r[d]=sd(x,v,R,E,p)}return r}};function sd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function rm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function om(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=sd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=rm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Za(t.settings)&&(n.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break;case ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Za(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Za(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ve("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ap(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,g=f+n;for(let d=0;d!==n;++d){let v=e[f+d];if(v!==e[u+d]||v!==e[g+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let g=0;g!==n;++g)e[u+g]=e[f+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=ll;var Ps=class extends xi{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=_o;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}};wl.prototype.ValueTypeName="color";var Al=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}};Al.prototype.ValueTypeName="number";var El=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yo=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends xi{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=_o;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}};Rl.prototype.ValueTypeName="vector";var Cl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let g=c[f],d=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new Cl,Il=class{constructor(t){this.manager=t!==void 0?t:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vr=class extends Gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},oh=new He,cf=new nt,hf=new nt,Zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new An(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(oh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Rr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ja=new nt,$a=new Gn,Xi=new nt,Jo=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ja,$a,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,$a,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ja,$a,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,$a,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ts=new nt,uf=new me,ff=new me,Qn=class extends Jo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,uf,ff),e.subVectors(ff,uf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mh=class extends Zo{constructor(){super(new Qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=bo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},$o=class extends Gr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Ko=class extends Jo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gh=class extends Zo{constructor(){super(new Ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Tr=-90,wr=1,Hr=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(Tr,wr,t,e);s.layers=this.layers,this.add(s);let r=new Qn(Tr,wr,t,e);r.layers=this.layers,this.add(r);let o=new Qn(Tr,wr,t,e);o.layers=this.layers,this.add(o);let a=new Qn(Tr,wr,t,e);a.layers=this.layers,this.add(a);let l=new Qn(Tr,wr,t,e);l.layers=this.layers,this.add(l);let c=new Qn(Tr,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,g),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Pl=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qh="\\[\\]\\.:\\/",am=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",lm="[^"+qh.replace("\\.","")+"]",cm=/((?:WC+[\/:])*)/.source.replace("WC",Yh),hm=/(WCOD+)?/.source.replace("WCOD",lm),um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),dm=new RegExp("^"+cm+hm+um+fm+"$"),pm=["material","materials","bones","map"],Ka=["__proto__","constructor","prototype"],xh=class{constructor(t,e,n){let s=n||Rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Rn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(am,"")}static parseTrackName(t){let e=dm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ka.includes(n)||Ka.includes(e.objectIndex)||Ka.includes(s)||Ka.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rn.Composite=xh;Rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rn.prototype.GetterByBindingType=[Rn.prototype._getValue_direct,Rn.prototype._getValue_array,Rn.prototype._getValue_arrayElement,Rn.prototype._getValue_toArray];Rn.prototype.SetterByBindingTypeAndVersioning=[[Rn.prototype._setValue_direct,Rn.prototype._setValue_direct_setNeedsUpdate,Rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rn.prototype._setValue_array,Rn.prototype._setValue_array_setNeedsUpdate,Rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rn.prototype._setValue_arrayElement,Rn.prototype._setValue_arrayElement_setNeedsUpdate,Rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rn.prototype._setValue_fromArray,Rn.prototype._setValue_fromArray_setNeedsUpdate,Rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);var _h=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Zh(i,t,e,n){let s=mm(n);switch(e){case Oh:return i*t;case Fl:return i*t/s.components*s.byteLength;case Ol:return i*t/s.components*s.byteLength;case Us:return i*t*2/s.components*s.byteLength;case Bl:return i*t*2/s.components*s.byteLength;case Bh:return i*t*3/s.components*s.byteLength;case ki:return i*t*4/s.components*s.byteLength;case zl:return i*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Hl:return Math.max(i,16)*Math.max(t,8)/4;case kl:case Vl:return Math.max(i,8)*Math.max(t,8)/2;case Wl:case Xl:case Yl:case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ql:case oa:case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hc:case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mm(i){switch(i){case ci:case Dh:return{byteLength:1,components:1};case Xr:case Nh:case zi:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case Bi:case Dl:case li:return{byteLength:4,components:1};case Uh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ed(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vm(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let g=0;for(let d=1;d<u.length;d++){let v=u[g],p=u[d];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++g,u[g]=p)}u.length=g+1;for(let d=0,v=u.length;d<v;d++){let p=u[d];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,qm=`vec3 transformedNormal = objectNormal;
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
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d0=`#ifdef USE_ANISOTROPY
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,y0=`uniform sampler2D dfgLUT;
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
}`,M0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,L0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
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
#endif`,F0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform float backgroundBlurriness;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,zg=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Vg=`#define NORMAL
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
}`,Hg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,jg=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,sn={alphahash_fragment:Sm,alphahash_pars_fragment:bm,alphamap_fragment:Tm,alphamap_pars_fragment:wm,alphatest_fragment:Am,alphatest_pars_fragment:Em,aomap_fragment:Rm,aomap_pars_fragment:Cm,batching_pars_vertex:Im,batching_vertex:Pm,begin_vertex:Lm,beginnormal_vertex:Dm,bsdfs:Nm,iridescence_fragment:Um,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:zm,clipping_planes_vertex:km,color_fragment:Gm,color_pars_fragment:Vm,color_pars_vertex:Hm,color_vertex:Wm,common:Xm,defaultnormal_vertex:qm,displacementmap_pars_vertex:Ym,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:$m,colorspace_fragment:Km,colorspace_pars_fragment:Qm,envmap_fragment:jm,envmap_common_pars_fragment:t0,envmap_pars_fragment:e0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:d0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:o0,fog_pars_fragment:a0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:c0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:u0,lights_pars_begin:f0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:x0,lights_physical_fragment:_0,lights_physical_pars_fragment:y0,lights_fragment_begin:M0,lights_fragment_maps:v0,lights_fragment_end:S0,lightprobes_pars_fragment:b0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:E0,map_fragment:R0,map_pars_fragment:C0,map_particle_fragment:I0,map_particle_pars_fragment:P0,metalnessmap_fragment:L0,metalnessmap_pars_fragment:D0,morphinstance_vertex:N0,morphcolor_vertex:U0,morphnormal_vertex:F0,morphtarget_pars_vertex:O0,morphtarget_vertex:B0,normal_fragment_begin:z0,normal_fragment_maps:k0,normal_pars_fragment:G0,normal_pars_vertex:V0,normal_vertex:H0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:Z0,opaque_fragment:J0,packing:$0,premultiplied_alpha_fragment:K0,project_vertex:Q0,dithering_fragment:j0,dithering_pars_fragment:tg,roughnessmap_fragment:eg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:og,skinbase_vertex:ag,skinning_pars_vertex:lg,skinning_vertex:cg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:fg,tonemapping_fragment:dg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:xg,uv_pars_vertex:_g,uv_vertex:yg,worldpos_vertex:Mg,background_vert:vg,background_frag:Sg,backgroundCube_vert:bg,backgroundCube_frag:Tg,cube_vert:wg,cube_frag:Ag,depth_vert:Eg,depth_frag:Rg,distance_vert:Cg,distance_frag:Ig,equirect_vert:Pg,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Ng,meshbasic_vert:Ug,meshbasic_frag:Fg,meshlambert_vert:Og,meshlambert_frag:Bg,meshmatcap_vert:zg,meshmatcap_frag:kg,meshnormal_vert:Gg,meshnormal_frag:Vg,meshphong_vert:Hg,meshphong_frag:Wg,meshphysical_vert:Xg,meshphysical_frag:qg,meshtoon_vert:Yg,meshtoon_frag:Zg,points_vert:Jg,points_frag:$g,shadow_vert:Kg,shadow_frag:Qg,sprite_vert:jg,sprite_frag:t1},ua=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Ks});r.uniforms.tEquirect.value=e;let o=new Oe(s,r),a=e.minFilter;return e.minFilter===js&&(e.minFilter=oi),new Hr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},vc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new Oe(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ys||t.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=od(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sc(i,t,e){return new ua(i,{minFilter:js,generateMipmaps:t,type:zi,colorSpace:yo,depthBuffer:e})}function Yr(i,t,e){return new Si({name:i,uniforms:t,vertexShader:sn.cube_vert,fragmentShader:e,side:En,blending:Ks,depthTest:!1,depthWrite:!1})}function od(i){return Yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ad(i){return Yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var e1=256,ld=256,n1=512,Kh=class{constructor(t){this._cubeMapGenerator=new vc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(xc(6/r),16),e1),a=Math.min(2*o,ld),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Sc(o,!1,!1),n.texture.minFilter=oi);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=i1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ys||t.mapping===Ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xc(s),ld),n1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function i1(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},is={basic:{uniforms:ti([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:sn.meshbasic_vert,fragmentShader:sn.meshbasic_frag},lambert:{uniforms:ti([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:sn.meshlambert_vert,fragmentShader:sn.meshlambert_frag},phong:{uniforms:ti([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:sn.meshphong_vert,fragmentShader:sn.meshphong_frag},standard:{uniforms:ti([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:sn.meshphysical_vert,fragmentShader:sn.meshphysical_frag},toon:{uniforms:ti([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ke(0)}}]),vertexShader:sn.meshtoon_vert,fragmentShader:sn.meshtoon_frag},matcap:{uniforms:ti([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:sn.meshmatcap_vert,fragmentShader:sn.meshmatcap_frag},points:{uniforms:ti([Re.points,Re.fog]),vertexShader:sn.points_vert,fragmentShader:sn.points_frag},dashed:{uniforms:ti([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:sn.linedashed_vert,fragmentShader:sn.linedashed_frag},depth:{uniforms:ti([Re.common,Re.displacementmap]),vertexShader:sn.depth_vert,fragmentShader:sn.depth_frag},normal:{uniforms:ti([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:sn.meshnormal_vert,fragmentShader:sn.meshnormal_frag},sprite:{uniforms:ti([Re.sprite,Re.fog]),vertexShader:sn.sprite_vert,fragmentShader:sn.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:sn.background_vert,fragmentShader:sn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:sn.backgroundCube_vert,fragmentShader:sn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:sn.cube_vert,fragmentShader:sn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:sn.equirect_vert,fragmentShader:sn.equirect_frag},distance:{uniforms:ti([Re.common,Re.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:sn.distance_vert,fragmentShader:sn.distance_frag},shadow:{uniforms:ti([Re.lights,Re.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:sn.shadow_vert,fragmentShader:sn.shadow_frag}};is.physical={uniforms:ti([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:sn.meshphysical_vert,fragmentShader:sn.meshphysical_frag};var yc={r:0,b:0,g:0},s1=new He,Rd=new $e;Rd.set(-1,0,0,0,1,0,0,0,1);function r1(i,t,e,n,s,r){let o=new ke(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,g=new WeakMap,d=null;function v(D){let E=D.isScene===!0?D.background:null;if(E&&E.isTexture){let x=E.mapping;(x===ys||x===Ns||x===ta||x===ea)&&D.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(D):E=t.get(E)}return E}function p(D){let E=D.background,x=g.get(D);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},g.set(D,x));let A=D.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==A){let Q=E.image;if(!(Q&&(E.isCubeTexture===!0?Q.length===6&&Q.includes(void 0)===!1:Q.height>0)))return null;d===null&&(d=new Kh(i)),x.renderTarget=d.fromTexture(E,A,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function m(D){let E=!1,x=v(D);x===null?R(o,a):x&&x.isColor&&(R(x,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(D,E){let x=v(E);x&&x.isCubeTexture?(c===void 0&&(c=new Oe(new fn(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:er(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,Q,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rd),c.material.toneMapped=ln.getTransfer(x.colorSpace)!==mn,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Oe(new Pn(2,2),new Si({name:"BackgroundMaterial",uniforms:er(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ln.getTransfer(x.colorSpace)!==mn,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function R(D,E){D.getRGB(yc,Xh(i)),e.buffers.color.setClear(yc.r,yc.g,yc.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(D,E=1){o.set(D),a=E,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,R(o,a)},render:m,addToRenderList:_,dispose:b}}function o1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(ot,xt,ft,Pt,ct){let vt=!1,_t=f(ot,Pt,ft,xt);r!==_t&&(r=_t,c(r.object)),vt=g(ot,Pt,ft,ct),vt&&d(ot,Pt,ft,ct),ct!==null&&t.update(ct,i.ELEMENT_ARRAY_BUFFER),(vt||o)&&(o=!1,b(ot,xt,ft,Pt),ct!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ct).buffer))}function l(){return i.createVertexArray()}function c(ot){return i.bindVertexArray(ot)}function h(ot){return i.deleteVertexArray(ot)}function f(ot,xt,ft,Pt){let ct=Pt.wireframe===!0,vt=n[xt.id];vt===void 0&&(vt={},n[xt.id]=vt);let _t=ot.isInstancedMesh===!0?ot.id:0,Vt=vt[_t];Vt===void 0&&(Vt={},vt[_t]=Vt);let st=Vt[ft.id];st===void 0&&(st={},Vt[ft.id]=st);let P=st[ct];return P===void 0&&(P=u(l()),st[ct]=P),P}function u(ot){let xt=[],ft=[],Pt=[];for(let ct=0;ct<e;ct++)xt[ct]=0,ft[ct]=0,Pt[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:xt,enabledAttributes:ft,attributeDivisors:Pt,object:ot,attributes:{},index:null}}function g(ot,xt,ft,Pt){let ct=r.attributes,vt=xt.attributes,_t=0,Vt=ft.getAttributes();for(let st in Vt)if(Vt[st].location>=0){let O=ct[st],K=vt[st];if(K===void 0&&(st==="instanceMatrix"&&ot.instanceMatrix&&(K=ot.instanceMatrix),st==="instanceColor"&&ot.instanceColor&&(K=ot.instanceColor)),O===void 0||O.attribute!==K||K&&O.data!==K.data)return!0;_t++}return r.attributesNum!==_t||r.index!==Pt}function d(ot,xt,ft,Pt){let ct={},vt=xt.attributes,_t=0,Vt=ft.getAttributes();for(let st in Vt)if(Vt[st].location>=0){let O=vt[st];O===void 0&&(st==="instanceMatrix"&&ot.instanceMatrix&&(O=ot.instanceMatrix),st==="instanceColor"&&ot.instanceColor&&(O=ot.instanceColor));let K={};K.attribute=O,O&&O.data&&(K.data=O.data),ct[st]=K,_t++}r.attributes=ct,r.attributesNum=_t,r.index=Pt}function v(){let ot=r.newAttributes;for(let xt=0,ft=ot.length;xt<ft;xt++)ot[xt]=0}function p(ot){m(ot,0)}function m(ot,xt){let ft=r.newAttributes,Pt=r.enabledAttributes,ct=r.attributeDivisors;ft[ot]=1,Pt[ot]===0&&(i.enableVertexAttribArray(ot),Pt[ot]=1),ct[ot]!==xt&&(i.vertexAttribDivisor(ot,xt),ct[ot]=xt)}function _(){let ot=r.newAttributes,xt=r.enabledAttributes;for(let ft=0,Pt=xt.length;ft<Pt;ft++)xt[ft]!==ot[ft]&&(i.disableVertexAttribArray(ft),xt[ft]=0)}function R(ot,xt,ft,Pt,ct,vt,_t){_t===!0?i.vertexAttribIPointer(ot,xt,ft,ct,vt):i.vertexAttribPointer(ot,xt,ft,Pt,ct,vt)}function b(ot,xt,ft,Pt){v();let ct=Pt.attributes,vt=ft.getAttributes(),_t=xt.defaultAttributeValues;for(let Vt in vt){let st=vt[Vt];if(st.location>=0){let P=ct[Vt];if(P===void 0&&(Vt==="instanceMatrix"&&ot.instanceMatrix&&(P=ot.instanceMatrix),Vt==="instanceColor"&&ot.instanceColor&&(P=ot.instanceColor)),P!==void 0){let O=P.normalized,K=P.itemSize,j=t.get(P);if(j===void 0)continue;let k=j.buffer,T=j.type,C=j.bytesPerElement,w=T===i.INT||T===i.UNSIGNED_INT||P.gpuType===Dl;if(P.isInterleavedBufferAttribute){let F=P.data,G=F.isInterleavedBuffer===!0?F.stride:F.itemSize,pt=P.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let ht=0;ht<st.locationSize;ht++)m(st.location+ht,F.meshPerAttribute);ot.isInstancedMesh!==!0&&Pt._maxInstanceCount===void 0&&(Pt._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ht=0;ht<st.locationSize;ht++)p(st.location+ht);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ht=0;ht<st.locationSize;ht++)R(st.location+ht,K/st.locationSize,T,O,G*C,(pt+K/st.locationSize*ht)*C,w)}else{if(P.isInstancedBufferAttribute){for(let F=0;F<st.locationSize;F++)m(st.location+F,P.meshPerAttribute);ot.isInstancedMesh!==!0&&Pt._maxInstanceCount===void 0&&(Pt._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let F=0;F<st.locationSize;F++)p(st.location+F);i.bindBuffer(i.ARRAY_BUFFER,k);for(let F=0;F<st.locationSize;F++)R(st.location+F,K/st.locationSize,T,O,K*C,K/st.locationSize*F*C,w)}}else if(_t!==void 0){let O=_t[Vt];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(st.location,O);break;case 3:i.vertexAttrib3fv(st.location,O);break;case 4:i.vertexAttrib4fv(st.location,O);break;default:i.vertexAttrib1fv(st.location,O)}}}}_()}function D(){Q();for(let ot in n){let xt=n[ot];for(let ft in xt){let Pt=xt[ft];for(let ct in Pt){let vt=Pt[ct];for(let _t in vt)h(vt[_t].object),delete vt[_t];delete Pt[ct]}}delete n[ot]}}function E(ot){if(n[ot.id]===void 0)return;let xt=n[ot.id];for(let ft in xt){let Pt=xt[ft];for(let ct in Pt){let vt=Pt[ct];for(let _t in vt)h(vt[_t].object),delete vt[_t];delete Pt[ct]}}delete n[ot.id]}function x(ot){for(let xt in n){let ft=n[xt];for(let Pt in ft){let ct=ft[Pt];if(ct[ot.id]===void 0)continue;let vt=ct[ot.id];for(let _t in vt)h(vt[_t].object),delete vt[_t];delete ct[ot.id]}}}function A(ot){for(let xt in n){let ft=n[xt],Pt=ot.isInstancedMesh===!0?ot.id:0,ct=ft[Pt];if(ct!==void 0){for(let vt in ct){let _t=ct[vt];for(let Vt in _t)h(_t[Vt].object),delete _t[Vt];delete ct[vt]}delete ft[Pt],Object.keys(ft).length===0&&delete n[xt]}}}function Q(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:Q,resetDefaultState:U,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function a1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function l1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ki&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ci&&x!==li&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:b,maxSamples:D,samples:E}}function c1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new di,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||n!==0||s;return s=u,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,g){let d=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||d===null||d.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,R=_*4,b=m.clippingState||null;l.value=b,b=h(d,u,R,g);for(let D=0;D!==R;++D)b[D]=e[D];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,g,d){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,d!==!0||p===null){let m=g+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,b=g;R!==v;++R,b+=4)o.copy(f[R]).applyMatrix4(_,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var cd=256,h1=3,u1=20,Cd=256,Id=16,f1=3,d1=new nt,p1=new ke,bc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=d1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(p1));let p=new Hr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=d,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cd,xc(t))}_fromTexture(t,e){t.mapping===ys||t.mapping===Ns?this._setSize(t.image.length===0?cd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Sc(t,!1,!1),n=Math.log2(t)-h1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=m1(),this._integrationMaterial=g1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Id);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-f1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Cd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=x1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function m1(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cd}u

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
	`)}function g1(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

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
	`)}function x1(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u1}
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
	`)}function _1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?o(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===ta||g===ea)if(t.has(u)){let d=t.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let v=new ua(d.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,d=g===ta||g===ea,v=g===ys||g===Ns;if(d||v){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new bc(i)),p=d?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return d&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new bc(i)),p=d?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,g){return g===ta?u.mapping=ys:g===ea&&(u.mapping=Ns),u}function l(u){let g=0,d=6;for(let v=0;v<d;v++)u[v]!==void 0&&g++;return g===d}function c(u){let g=u.target;g.removeEventListener("dispose",c);let d=t.get(g);d!==void 0&&(t.delete(g),d.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let d=e.get(g);d!==void 0&&(e.delete(g),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function y1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yi("WebGLRenderer: "+n+" extension not supported."),s}}}function M1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(d){let v=d.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function f(d){let v=d.index,p=d.attributes.position,m=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,R=p.count>=65535?Ur:Nr,b=new R(Math.ceil(_/3)*6,1),D=b.array;if(v!==null){let x=v.array;m=v.version;for(let A=0,Q=0;A<_;A+=3){let U=x[A+0],ot=x[A+1],xt=x[A+2];D[Q++]=U,D[Q++]=ot,D[Q++]=ot,D[Q++]=xt,D[Q++]=xt,D[Q++]=U}}else{m=p.version;for(let x=0,A=0;x<_;x+=3){let Q=x+0,U=x+1,ot=x+2;D[A++]=Q,D[A++]=U,D[A++]=U,D[A++]=ot,D[A++]=ot,D[A++]=Q}}b.version=m;let E=r.get(d);E&&t.remove(E),r.set(d,b)}function u(d){let v=r.get(d);if(v){let p=d.index;p!==null&&v.version<p.version&&f(d)}else f(d);return r.get(d)}function g(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function v1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*o,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let v=0;for(let p=0;p<g;p++)v+=u[p];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function b1(i,t,e){let n=new WeakMap,s=new An;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let Q=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",Q)};u!==void 0&&u.texture.dispose();let g=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],R=0;g===!0&&(R=1),d===!0&&(R=2),v===!0&&(R=3);let b=a.attributes.position.count*R,D=1;b>t.maxTextureSize&&(D=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*D*4*f),x=new To(E,b,D,f);x.type=li,x.needsUpdate=!0;let A=R*4;for(let U=0;U<f;U++){let ot=p[U],xt=m[U],ft=_[U],Pt=b*D*4*U;for(let ct=0;ct<ot.count;ct++){let vt=ct*A;g===!0&&(s.fromBufferAttribute(ot,ct),E[Pt+vt+0]=s.x,E[Pt+vt+1]=s.y,E[Pt+vt+2]=s.z,E[Pt+vt+3]=0),d===!0&&(s.fromBufferAttribute(xt,ct),E[Pt+vt+4]=s.x,E[Pt+vt+5]=s.y,E[Pt+vt+6]=s.z,E[Pt+vt+7]=0),v===!0&&(s.fromBufferAttribute(ft,ct),E[Pt+vt+8]=s.x,E[Pt+vt+9]=s.y,E[Pt+vt+10]=s.z,E[Pt+vt+11]=ft.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new me(b,D)},n.set(a,u),a.addEventListener("dispose",Q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];let d=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function T1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var w1={[wh]:"LINEAR_TONE_MAPPING",[Ah]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[jo]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Ih]:"NEUTRAL_TONE_MAPPING",[Rh]:"CUSTOM_TONE_MAPPING"};function A1(i,t,e,n,s,r){let o=new pi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new un;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let f=new _l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Oe(h,f),g=new Ko(-1,1,1,-1,0,1),d=null,v=null,p=!1,m,_=null,R=[],b=!1,D=performance.now();this.setSize=function(E,x){o.setSize(E,x),a!==null&&a.setSize(E,x),l!==null&&l.setSize(E,x);for(let A=0;A<R.length;A++){let Q=R[A];Q.setSize&&Q.setSize(E,x)}},this.setEffects=function(E){R=E,b=R.length>0&&R[0].isRenderPass===!0;let x=o.width,A=o.height;R.length>0&&a===null&&(a=new pi(x,A,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new pi(x,A,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let Q=s===!0&&R.some(U=>U.needsDepthTexture===!0);Q!==(o.depthTexture!==null)&&(Q===!0&&c===null&&(c=new gs(x,A),r===!0&&(c.format=es,c.type=tr)),o.dispose(),o.depthTexture=Q?c:null,o.resolveDepthBuffer=Q,o.storeMultisampledDepthBuffer=Q);for(let U=0;U<R.length;U++){let ot=R[U];ot.setSize&&ot.setSize(x,A),Q&&ot.needsDepthTexture===!0&&ot.setDepthTexture&&ot.setDepthTexture(c)}},this.begin=function(E,x){if(p||E.toneMapping===ts&&R.length===0)return!1;if(_=x,x!==null){let A=x.width,Q=x.height;(o.width!==A||o.height!==Q)&&this.setSize(A,Q)}return b===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=ts,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=m,p=!0;let x=performance.now(),A=(x-D)/1e3;D=x;let Q=o,U=a;for(let ot=0;ot<R.length;ot++){let xt=R[ot];xt.enabled!==!1&&(xt.render(E,U,Q,A),xt.needsSwap!==!1&&(Q=U,U=U===a?l:a))}if(d!==E.outputColorSpace||v!==E.toneMapping){d=E.outputColorSpace,v=E.toneMapping,f.defines={},ln.getTransfer(d)===mn&&(f.defines.SRGB_TRANSFER="");let ot=w1[v];ot&&(f.defines[ot]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=Q.texture,E.setRenderTarget(_),E.render(u,g),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Pd=new ai,Ld=new gs(1,1),Dd=new Po(1),Nd=new To,Ud=new ul,Fd=new Io,hd=[],ud=[],fd=new Float32Array(16),dd=new Float32Array(9),pd=new Float32Array(4);function Zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hd[s];if(r===void 0&&(r=new Float32Array(s),hd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wc(i,t){let e=ud[t];e===void 0&&(e=new Int32Array(t),ud[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function E1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2fv(this.addr,t),Hn(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Vn(e,t))return;i.uniform3fv(this.addr,t),Hn(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4fv(this.addr,t),Hn(e,t)}}function P1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),Hn(e,n)}}function L1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,n))return;dd.set(n),i.uniformMatrix3fv(this.addr,!1,dd),Hn(e,n)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,n))return;fd.set(n),i.uniformMatrix4fv(this.addr,!1,fd),Hn(e,n)}}function N1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2iv(this.addr,t),Hn(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3iv(this.addr,t),Hn(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4iv(this.addr,t),Hn(e,t)}}function B1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2uiv(this.addr,t),Hn(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3uiv(this.addr,t),Hn(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4uiv(this.addr,t),Hn(e,t)}}function Ac(i){return i.version===0&&(i.compareFunction=Gh,i.needsUpdate=!0),i}function V1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ac(Ld):r=Pd,e.setTexture2D(t||r,s)}function H1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ud,s)}function W1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ac(Dd):r=Fd,e.setTextureCube(t||r,s)}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nd,s)}function q1(i){switch(i){case 5126:return E1;case 35664:return R1;case 35665:return C1;case 35666:return I1;case 35674:return P1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return N1;case 35667:case 35671:return U1;case 35668:case 35672:return F1;case 35669:case 35673:return O1;case 5125:return B1;case 36294:return z1;case 36295:return k1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return X1}}function Y1(i,t){i.uniform1fv(this.addr,t)}function Z1(i,t){let e=Zr(t,this.size,2);i.uniform2fv(this.addr,e)}function J1(i,t){let e=Zr(t,this.size,3);i.uniform3fv(this.addr,e)}function $1(i,t){let e=Zr(t,this.size,4);i.uniform4fv(this.addr,e)}function K1(i,t){let e=Zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q1(i,t){let e=Zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function j1(i,t){let e=Zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tx(i,t){i.uniform1iv(this.addr,t)}function ex(i,t){i.uniform2iv(this.addr,t)}function nx(i,t){i.uniform3iv(this.addr,t)}function ix(i,t){i.uniform4iv(this.addr,t)}function sx(i,t){i.uniform1uiv(this.addr,t)}function rx(i,t){i.uniform2uiv(this.addr,t)}function ox(i,t){i.uniform3uiv(this.addr,t)}function ax(i,t){i.uniform4uiv(this.addr,t)}function lx(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ac(Ld):o=Pd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function cx(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ud,r[o])}function hx(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ac(Dd):o=Fd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ux(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nd,r[o])}function fx(i){switch(i){case 5126:return Y1;case 35664:return Z1;case 35665:return J1;case 35666:return $1;case 35674:return K1;case 35675:return Q1;case 35676:return j1;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}var Qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=q1(e.type)}},jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fx(e.type)}},tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function md(i,t){i.seq.push(t),i.map[t.id]=t}function dx(i,t,e){let n=i.name,s=n.length;for(Jh.lastIndex=0;;){let r=Jh.exec(n),o=Jh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){md(e,c===void 0?new Qh(a,i,t):new jh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new tu(a),md(e,f)),e=f}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);dx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function gd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var px=37297,mx=0;function gx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var xd=new $e;function xx(i){ln._getMatrix(xd,ln.workingColorSpace,i);let t=`mat3( ${xd.elements.map(e=>e.toFixed(4))} )`;switch(ln.getTransfer(i)){case Mo:return[t,"LinearTransferOETF"];case mn:return[t,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _d(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gx(i.getShaderSource(t),a)}else return r}function _x(i,t){let e=xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yx={[wh]:"Linear",[Ah]:"Reinhard",[Eh]:"Cineon",[jo]:"ACESFilmic",[Ch]:"AgX",[Ih]:"Neutral",[Rh]:"Custom"};function Mx(i,t){let e=yx[t];return e===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mc=new nt;function vx(){ln.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),t=Mc.y.toFixed(4),e=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function bx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ha(i){return i!==""}function yd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(wx,Ax)}function Ax(i,t){let e=sn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return eu(e)}var Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(i){return i.replace(Ex,Rx)}function Rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Cx={[Qo]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function Ix(i){return Cx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Px={[Ns]:"ENVMAP_MODE_REFRACTION"};function Lx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Px[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dx={[Th]:"ENVMAP_BLENDING_MULTIPLY",[Nf]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function Nx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ux(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ix(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lx(e),f=Nx(e),u=Sx(e),g=bx(r),d=s.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ha).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ha).join(`
`),p.length>0&&(p+=`
`)):(v=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),p=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ts?"#define TONE_MAPPING":"",e.toneMapping!==ts?sn.tonemapping_pars_fragment:"",e.toneMapping!==ts?Mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",sn.colorspace_pars_fragment,_x("linearToOutputTexel",e.outputColorSpace),vx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=eu(o),o=yd(o,e),o=Md(o,e),a=eu(a),a=yd(a,e),a=Md(a,e),o=vd(o),a=vd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+v+o,R=m+p+a,b=gd(s,s.VERTEX_SHADER,_),D=gd(s,s.FRAGMENT_SHADER,R);s.attachShader(d,b),s.attachShader(d,D),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function E(U){if(i.debug.checkShaderErrors){let ot=s.getProgramInfoLog(d)||"",xt=s.getShaderInfoLog(b)||"",ft=s.getShaderInfoLog(D)||"",Pt=ot.trim(),ct=xt.trim(),vt=ft.trim(),_t=!0,Vt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(_t=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,b,D);else{let st=_d(s,b,"vertex"),P=_d(s,D,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Pt+`
`+st+`
`+P)}else Pt!==""?Ze("WebGLProgram: Program Info Log:",Pt):(ct===""||vt==="")&&(Vt=!1);Vt&&(U.diagnostics={runnable:_t,programLog:Pt,vertexShader:{log:ct,prefix:v},fragmentShader:{log:vt,prefix:p}})}s.deleteShader(b),s.deleteShader(D),x=new qr(s,d),A=Tx(s,d)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(d,px)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=D,this}var Fx=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new iu(t),e.set(t,n)),n}},iu=class{constructor(t){this.id=Fx++,this.code=t,this.usedTimes=0}};function Ox(i){return i===Us||i===oa||i===aa}function Bx(i,t,e,n,s,r){let o=new wo,a=new nu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,A,Q,U,ot,xt){let ft=U.fog,Pt=ot.geometry,ct=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,vt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,_t=t.get(x.envMap||ct,vt),Vt=u[x.type],st=n.precision;x.precision!==null&&(st=n.getMaxPrecision(x.precision),st!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",st,"instead."));let P=Pt.morphAttributes.position||Pt.morphAttributes.normal||Pt.morphAttributes.color,O=P!==void 0?P.length:0,K=0;Pt.morphAttributes.position!==void 0&&(K=1),Pt.morphAttributes.normal!==void 0&&(K=2),Pt.morphAttributes.color!==void 0&&(K=3);let j,k,T,C;if(Vt){let ye=is[Vt];j=ye.vertexShader,k=ye.fragmentShader}else{j=x.vertexShader,k=x.fragmentShader;let ye=a.getVertexShaderStage(x),qe=a.getFragmentShaderStage(x);a.update(x,ye,qe),T=ye.id,C=qe.id}let w=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),G=ot.isInstancedMesh===!0,pt=ot.isBatchedMesh===!0,ht=!!x.map,it=!!x.matcap,wt=!!_t,at=wt&&_t.isPMREMTexture===!0,mt=!!x.aoMap,q=!!x.lightMap,Dt=!!x.bumpMap&&x.wireframe===!1,Tt=!!x.normalMap,Zt=!!x.displacementMap,Jt=!!x.emissiveMap,he=!!x.metalnessMap,lt=!!x.roughnessMap,rt=x.anisotropy>0,L=x.clearcoat>0,Ut=x.diffuseRoughness>0,Lt=x.dispersion>0,Bt=x.retroreflectivity>0,gt=x.iridescence>0,At=x.sheen>0,Ht=x.transmission>0,$t=rt&&!!x.anisotropyMap,I=L&&!!x.clearcoatMap,S=L&&!!x.clearcoatNormalMap,X=L&&!!x.clearcoatRoughnessMap,It=Ut&&!!x.diffuseRoughnessMap,Nt=gt&&!!x.iridescenceMap,re=gt&&!!x.iridescenceThicknessMap,ie=At&&!!x.sheenColorMap,yt=At&&!!x.sheenRoughnessMap,Rt=!!x.specularMap,Qt=!!x.specularColorMap,fe=!!x.specularIntensityMap,H=Ht&&!!x.transmissionMap,Ft=Ht&&!!x.thicknessMap,Mt=!!x.gradientMap,Wt=!!x.alphaMap,qt=x.alphaTest>0,ae=!!x.alphaHash,be=!!x.extensions,ne=ts;x.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ne=i.toneMapping);let ze=at?_t.isCompressedCubeTexture?_t.image[0].mipmaps:_t.mipmaps:null,Ee={shaderID:Vt,shaderType:x.type,shaderName:x.name,vertexShader:j,fragmentShader:k,defines:x.defines,customVertexShaderID:T,customFragmentShaderID:C,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:st,batching:pt,batchingColor:pt&&ot._colorsTexture!==null,instancing:G,instancingColor:G&&ot.instanceColor!==null,instancingMorph:G&&ot.morphTexture!==null,outputColorSpace:w===null?i.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ln.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ht,matcap:it,envMap:wt,envMapMode:wt&&_t.mapping,envMapPMREM:at,envMapMaxLod:at?ze.length-1:null,envMapSize:at?ze[0].width:null,aoMap:mt,lightMap:q,bumpMap:Dt,normalMap:Tt,displacementMap:Zt,emissiveMap:Jt,normalMapObjectSpace:Tt&&x.normalMapType===Bf,normalMapTangentSpace:Tt&&x.normalMapType===gc,packedNormalMap:Tt&&x.normalMapType===gc&&Ox(x.normalMap.format),metalnessMap:he,roughnessMap:lt,anisotropy:rt,anisotropyMap:$t,clearcoat:L,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:X,diffuseRoughness:Ut,diffuseRoughnessMap:It,dispersion:Lt,retroreflection:Bt,iridescence:gt,iridescenceMap:Nt,iridescenceThicknessMap:re,sheen:At,sheenColorMap:ie,sheenRoughnessMap:yt,specularMap:Rt,specularColorMap:Qt,specularIntensityMap:fe,transmission:Ht,transmissionMap:H,thicknessMap:Ft,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===_s&&x.alphaToCoverage===!1,alphaMap:Wt,alphaTest:qt,alphaHash:ae,combine:x.combine,mapUv:ht&&g(x.map.channel),aoMapUv:mt&&g(x.aoMap.channel),lightMapUv:q&&g(x.lightMap.channel),bumpMapUv:Dt&&g(x.bumpMap.channel),normalMapUv:Tt&&g(x.normalMap.channel),displacementMapUv:Zt&&g(x.displacementMap.channel),emissiveMapUv:Jt&&g(x.emissiveMap.channel),metalnessMapUv:he&&g(x.metalnessMap.channel),roughnessMapUv:lt&&g(x.roughnessMap.channel),anisotropyMapUv:$t&&g(x.anisotropyMap.channel),clearcoatMapUv:I&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:It&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:Nt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:yt&&g(x.sheenRoughnessMap.channel),specularMapUv:Rt&&g(x.specularMap.channel),specularColorMapUv:Qt&&g(x.specularColorMap.channel),specularIntensityMapUv:fe&&g(x.specularIntensityMap.channel),transmissionMapUv:H&&g(x.transmissionMap.channel),thicknessMapUv:Ft&&g(x.thicknessMap.channel),alphaMapUv:Wt&&g(x.alphaMap.channel),vertexTangents:!!Pt.attributes.tangent&&(Tt||rt),vertexNormals:!!Pt.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Pt.attributes.color&&Pt.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!Pt.attributes.uv&&(ht||Wt),fog:!!ft,useFog:x.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Pt.attributes.normal===void 0&&Tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:F,skinning:ot.isSkinnedMesh===!0,hasPositionAttribute:Pt.attributes.position!==void 0,morphTargets:Pt.morphAttributes.position!==void 0,morphNormals:Pt.morphAttributes.normal!==void 0,morphColors:Pt.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:K,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:xt.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:ht&&x.map.isVideoTexture===!0&&ln.getTransfer(x.map.colorSpace)===mn,decodeVideoTextureEmissive:Jt&&x.emissiveMap.isVideoTexture===!0&&ln.getTransfer(x.emissiveMap.colorSpace)===mn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ue,flipSided:x.side===En,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:be&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&x.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function v(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let Q in x.defines)A.push(Q),A.push(x.defines[Q]);return x.isRawShaderMaterial===!1&&(p(A,x),m(A,x)),A.push(x.customProgramCacheKey),A.join()}function p(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function m(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let A=u[x.type],Q;if(A){let U=is[A];Q=id.clone(U.uniforms)}else Q=x.uniforms;return Q}function R(x,A){let Q=h.get(A);return Q!==void 0?++Q.usedTimes:(Q=new Ux(i,A,x,s),c.push(Q),h.set(A,Q)),Q}function b(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function D(x){a.remove(x)}function E(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:_,acquireProgram:R,releaseProgram:b,releaseShaderCache:D,programs:c,dispose:E}}function zx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function a(u,g,d,v,p,m){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:g,material:d,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},i[t]=_):(_.id=u.id,_.object=u,_.geometry=g,_.material=d,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=p,_.group=m),t++,_}function l(u,g,d,v,p,m,_){_.reversedDepth===!0&&(p=-p);let R=a(u,g,d,v,p,m);d.transmission>0?n.push(R):d.transparent===!0?s.push(R):e.push(R)}function c(u,g,d,v,p,m){let _=a(u,g,d,v,p,m);d.transmission>0?n.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,g){e.length>1&&e.sort(u||kx),n.length>1&&n.sort(g||bd),s.length>1&&s.sort(g||bd)}function f(){for(let u=t,g=i.length;u<g;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Gx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Td,i.set(n,[o])):s>=r.length?(o=new Td,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new ke};break;case"SpotLight":e={position:new nt,direction:new nt,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new ke,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":e={color:new ke,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function Hx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Wx=0;function Xx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qx(i){let t=new Vx,e=Hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new nt,r=new He,o=new He;function a(c){let h=0,f=0,u=0,g=0,d=0,v=0,p=0,m=0,_=0,R=0,b=0,D=0,E=0,x=0,A=0,Q=0;c.sort(Xx);for(let ot=0,xt=c.length;ot<xt;ot++){let ft=c[ot],Pt=ft.color,ct=ft.intensity,vt=ft.distance,_t=null;if(ft.shadow&&ft.shadow.map&&(ft.shadow.map.texture.format===Us?_t=ft.shadow.map.texture:_t=ft.shadow.map.depthTexture||ft.shadow.map.texture),ft.isAmbientLight)h+=Pt.r*ct,f+=Pt.g*ct,u+=Pt.b*ct;else if(ft.isSunLight){let Vt=t.get(ft);if(Vt.color.copy(ft.color).multiplyScalar(ft.intensity),ft.castShadow){let st=ft.shadow,P=e.get(ft);P.shadowIntensity=st.intensity,P.shadowBias=st.bias,P.shadowNormalBias=st.normalBias,P.shadowRadius=st.radius,P.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[d]=P,n.sunShadowMap[d]=_t;let O=st.getViewportCount();for(let K=0;K<O;K++)n.sunShadowMatrix[v+K]=st.getMatrix(K),n.sunShadowCascade[v+K]=st._cascadeData[K];v+=O,d++}n.sun[g]=Vt,g++}else if(ft.isDirectionalLight){let Vt=t.get(ft);if(Vt.color.copy(ft.color).multiplyScalar(ft.intensity),ft.castShadow){let st=ft.shadow,P=e.get(ft);P.shadowIntensity=st.intensity,P.shadowBias=st.bias,P.shadowNormalBias=st.normalBias,P.shadowRadius=st.radius,P.shadowMapSize=st.mapSize,n.directionalShadow[p]=P,n.directionalShadowMap[p]=_t,n.directionalShadowMatrix[p]=ft.shadow.matrix,D++}n.directional[p]=Vt,p++}else if(ft.isSpotLight){let Vt=t.get(ft);Vt.position.setFromMatrixPosition(ft.matrixWorld),Vt.color.copy(Pt).multiplyScalar(ct),Vt.distance=vt,Vt.coneCos=Math.cos(ft.angle),Vt.penumbraCos=Math.cos(ft.angle*(1-ft.penumbra)),Vt.decay=ft.decay,n.spot[_]=Vt;let st=ft.shadow;if(ft.map&&(n.spotLightMap[A]=ft.map,A++,st.updateMatrices(ft),ft.castShadow&&Q++),n.spotLightMatrix[_]=st.matrix,ft.castShadow){let P=e.get(ft);P.shadowIntensity=st.intensity,P.shadowBias=st.bias,P.shadowNormalBias=st.normalBias,P.shadowRadius=st.radius,P.shadowMapSize=st.mapSize,n.spotShadow[_]=P,n.spotShadowMap[_]=_t,x++}_++}else if(ft.isRectAreaLight){let Vt=t.get(ft);Vt.color.copy(Pt).multiplyScalar(ct),Vt.halfWidth.set(ft.width*.5,0,0),Vt.halfHeight.set(0,ft.height*.5,0),n.rectArea[R]=Vt,R++}else if(ft.isPointLight){let Vt=t.get(ft);if(Vt.color.copy(ft.color).multiplyScalar(ft.intensity),Vt.distance=ft.distance,Vt.decay=ft.decay,ft.castShadow){let st=ft.shadow,P=e.get(ft);P.shadowIntensity=st.intensity,P.shadowBias=st.bias,P.shadowNormalBias=st.normalBias,P.shadowRadius=st.radius,P.shadowMapSize=st.mapSize,P.shadowCameraNear=st.camera.near,P.shadowCameraFar=st.camera.far,n.pointShadow[m]=P,n.pointShadowMap[m]=_t,n.pointShadowMatrix[m]=ft.shadow.matrix,E++}n.point[m]=Vt,m++}else if(ft.isHemisphereLight){let Vt=t.get(ft);Vt.skyColor.copy(ft.color).multiplyScalar(ct),Vt.groundColor.copy(ft.groundColor).multiplyScalar(ct),n.hemi[b]=Vt,b++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.sunLength!==g||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==_||U.rectAreaLength!==R||U.hemiLength!==b||U.numSunShadows!==d||U.numDirectionalShadows!==D||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==A)&&(n.sun.length=g,n.directional.length=p,n.spot.length=_,n.rectArea.length=R,n.point.length=m,n.hemi.length=b,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-Q,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=Q,U.sunLength=g,U.directionalLength=p,U.pointLength=m,U.spotLength=_,U.rectAreaLength=R,U.hemiLength=b,U.numSunShadows=d,U.numDirectionalShadows=D,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=A,n.version=Wx++)}function l(c,h){let f=0,u=0,g=0,d=0,v=0,p=0,m=h.matrixWorldInverse;for(let _=0,R=c.length;_<R;_++){let b=c[_];if(b.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let D=n.directional[u];D.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(m),u++}else if(b.isSpotLight){let D=n.spot[d];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(m),D.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let D=n.rectArea[v];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),D.halfWidth.set(b.width*.5,0,0),D.halfHeight.set(0,b.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let D=n.point[g];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(m),g++}else if(b.isHemisphereLight){let D=n.hemi[p];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function wd(i){let t=new qx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Yx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wd(i),t.set(s,[a])):r>=o.length?(a=new wd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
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
}`,$x=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],Kx=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],Ad=new He,ca=new nt,$h=new nt;function Qx(i,t,e){let n=new As,s=new me,r=new me,o=new An,a=new yl,l=new Ml,c={},h=e.maxTextureSize,f={[Ds]:En,[En]:Ds,[Ue]:Ue},u=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let d=new un;d.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Oe(d,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qo;let m=this.type;this.render=function(E,x,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===mf&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qo);let Q=i.getRenderTarget(),U=i.getActiveCubeFace(),ot=i.getActiveMipmapLevel(),xt=i.state;xt.setBlending(Ks),xt.buffers.depth.getReversed()===!0?xt.buffers.color.setClear(0,0,0,0):xt.buffers.color.setClear(1,1,1,1),xt.buffers.depth.setTest(!0),xt.setScissorTest(!1);let ft=m!==this.type;ft&&x.traverse(function(Pt){Pt.material&&(Array.isArray(Pt.material)?Pt.material.forEach(ct=>ct.needsUpdate=!0):Pt.material.needsUpdate=!0)});for(let Pt=0,ct=E.length;Pt<ct;Pt++){let vt=E[Pt],_t=vt.shadow;if(_t===void 0){Ze("WebGLShadowMap:",vt,"has no shadow.");continue}if(_t.autoUpdate===!1&&_t.needsUpdate===!1)continue;s.copy(_t.mapSize);let Vt=_t.getFrameExtents();s.multiply(Vt),r.copy(_t.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Vt.x),s.x=r.x*Vt.x,_t.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Vt.y),s.y=r.y*Vt.y,_t.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if(_t.camera._reversedDepth=st,_t.map===null||ft===!0){if(_t.map!==null&&(_t.map.depthTexture!==null&&(_t.map.depthTexture.dispose(),_t.map.depthTexture=null),_t.map.dispose()),this.type===Wr){if(vt.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}_t.map=new pi(s.x,s.y,{format:Us,type:zi,minFilter:oi,magFilter:oi,generateMipmaps:!1}),_t.map.texture.name=vt.name+".shadowMap",_t.map.depthTexture=new gs(s.x,s.y,li),_t.map.depthTexture.name=vt.name+".shadowMapDepth",_t.map.depthTexture.format=Ji,_t.map.depthTexture.compareFunction=null,_t.map.depthTexture.minFilter=Nn,_t.map.depthTexture.magFilter=Nn}else vt.isPointLight?(_t.map=new ua(s.x),_t.map.depthTexture=new Po(s.x,Bi)):(_t.map=new pi(s.x,s.y),_t.map.depthTexture=new gs(s.x,s.y,Bi)),_t.map.depthTexture.name=vt.name+".shadowMap",_t.map.depthTexture.format=Ji,this.type===Qo?(_t.map.depthTexture.compareFunction=st?kh:zh,_t.map.depthTexture.minFilter=oi,_t.map.depthTexture.magFilter=oi):(_t.map.depthTexture.compareFunction=null,_t.map.depthTexture.minFilter=Nn,_t.map.depthTexture.magFilter=Nn);_t.camera.updateProjectionMatrix()}_t.map.isWebGLCubeRenderTarget!==!0&&(_t.map.width!==s.x||_t.map.height!==s.y)&&_t.map.setSize(s.x,s.y);let P=_t.map.isWebGLCubeRenderTarget?6:_t.getViewportCount();vt.isPointLight!==!0&&_t.updateMatrices(vt,A);let O=(_t.camera.layers.mask&4294967294)!==0?_t.camera.layers:A.layers;for(let K=0;K<P;K++){let j=_t.getCamera(K);if(vt.isPointLight){let k=_t.camera,T=_t.matrix,C=vt.distance||k.far;C!==k.far&&(k.far=C,k.updateProjectionMatrix()),ca.setFromMatrixPosition(vt.matrixWorld),k.position.copy(ca),$h.copy(k.position),$h.add($x[K]),k.up.copy(Kx[K]),k.lookAt($h),k.updateMatrixWorld(),T.makeTranslation(-ca.x,-ca.y,-ca.z),Ad.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),_t._frustum.setFromProjectionMatrix(Ad,k.coordinateSystem,k.reversedDepth)}if(_t.map.isWebGLCubeRenderTarget)i.setRenderTarget(_t.map,K),i.clear();else{K===0&&(i.setRenderTarget(_t.map),i.clear());let k=_t.getViewport(K);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),xt.viewport(o)}n=_t.getFrustum(K),b(x,A,j,vt,O,this.type)}_t.isPointLightShadow!==!0&&this.type===Wr&&_(_t,A),_t.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(Q,U,ot)};function _(E,x){let A=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new pi(s.x,s.y,{format:Us,type:zi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,A,u,v,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,A,g,v,null)}function R(E,x,A,Q){let U=null,ot=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(ot!==void 0)U=ot;else if(U=A.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let xt=U.uuid,ft=x.uuid,Pt=c[xt];Pt===void 0&&(Pt={},c[xt]=Pt);let ct=Pt[ft];ct===void 0&&(ct=U.clone(),Pt[ft]=ct,x.addEventListener("dispose",D)),U=ct}if(U.visible=x.visible,U.wireframe=x.wireframe,Q===Wr?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:f[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let xt=i.properties.get(U);xt.light=A}return U}function b(E,x,A,Q,U,ot){if(E.visible===!1)return;if(E.layers.test(U)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&ot===Wr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let Pt=t.update(E),ct=E.material;if(Array.isArray(ct)){let vt=Pt.groups;for(let _t=0,Vt=vt.length;_t<Vt;_t++){let st=vt[_t],P=ct[st.materialIndex];if(P&&P.visible){let O=R(E,P,Q,ot);E.onBeforeShadow(i,E,x,A,Pt,O,st),i.renderBufferDirect(A,null,Pt,O,E,st),E.onAfterShadow(i,E,x,A,Pt,O,st)}}}else if(ct.visible){let vt=R(E,ct,Q,ot);E.onBeforeShadow(i,E,x,A,Pt,vt,null),i.renderBufferDirect(A,null,Pt,vt,E,null),E.onAfterShadow(i,E,x,A,Pt,vt,null)}}let ft=E.children;for(let Pt=0,ct=ft.length;Pt<ct;Pt++)b(ft[Pt],x,A,Q,U,ot)}function D(E){E.target.removeEventListener("dispose",D);for(let A in c){let Q=c[A],U=E.target.uuid;U in Q&&(Q[U].dispose(),delete Q[U])}}}function jx(i,t){function e(){let H=!1,Ft=new An,Mt=null,Wt=new An(0,0,0,0);return{setMask:function(qt){Mt!==qt&&!H&&(i.colorMask(qt,qt,qt,qt),Mt=qt)},setLocked:function(qt){H=qt},setClear:function(qt,ae,be,ne,ze){ze===!0&&(qt*=ne,ae*=ne,be*=ne),Ft.set(qt,ae,be,ne),Wt.equals(Ft)===!1&&(i.clearColor(qt,ae,be,ne),Wt.copy(Ft))},reset:function(){H=!1,Mt=null,Wt.set(-1,0,0,0)}}}function n(){let H=!1,Ft=!1,Mt=null,Wt=null,qt=null;return{setReversed:function(ae){if(Ft!==ae){let be=t.get("EXT_clip_control");ae?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),Ft=ae;let ne=qt;qt=null,this.setClear(ne)}},getReversed:function(){return Ft},setTest:function(ae){ae?F(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(ae){Mt!==ae&&!H&&(i.depthMask(ae),Mt=ae)},setFunc:function(ae){if(Ft&&(ae=Zf[ae]),Wt!==ae){switch(ae){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Wt=ae}},setLocked:function(ae){H=ae},setClear:function(ae){qt!==ae&&(qt=ae,Ft&&(ae=1-ae),i.clearDepth(ae))},reset:function(){H=!1,Mt=null,Wt=null,qt=null,Ft=!1}}}function s(){let H=!1,Ft=null,Mt=null,Wt=null,qt=null,ae=null,be=null,ne=null,ze=null;return{setTest:function(Ee){H||(Ee?F(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(Ee){Ft!==Ee&&!H&&(i.stencilMask(Ee),Ft=Ee)},setFunc:function(Ee,ye,qe){(Mt!==Ee||Wt!==ye||qt!==qe)&&(i.stencilFunc(Ee,ye,qe),Mt=Ee,Wt=ye,qt=qe)},setOp:function(Ee,ye,qe){(ae!==Ee||be!==ye||ne!==qe)&&(i.stencilOp(Ee,ye,qe),ae=Ee,be=ye,ne=qe)},setLocked:function(Ee){H=Ee},setClear:function(Ee){ze!==Ee&&(i.clearStencil(Ee),ze=Ee)},reset:function(){H=!1,Ft=null,Mt=null,Wt=null,qt=null,ae=null,be=null,ne=null,ze=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},g=new WeakMap,d=[],v=null,p=!1,m=null,_=null,R=null,b=null,D=null,E=null,x=null,A=new ke(0,0,0),Q=0,U=!1,ot=null,xt=null,ft=null,Pt=null,ct=null,vt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_t=!1,Vt=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(Vt=parseFloat(/^WebGL (\d)/.exec(st)[1]),_t=Vt>=1):st.indexOf("OpenGL ES")!==-1&&(Vt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),_t=Vt>=2);let P=null,O={},K=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),k=new An().fromArray(K),T=new An().fromArray(j);function C(H,Ft,Mt,Wt){let qt=new Uint8Array(4),ae=i.createTexture();i.bindTexture(H,ae),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<Mt;be++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,qt):i.texImage2D(Ft+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qt);return ae}let w={};w[i.TEXTURE_2D]=C(i.TEXTURE_2D,i.TEXTURE_2D,1),w[i.TEXTURE_CUBE_MAP]=C(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[i.TEXTURE_2D_ARRAY]=C(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),w[i.TEXTURE_3D]=C(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(Er),Tt(!1),Zt(yh),F(i.CULL_FACE),q(Ks);function F(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function G(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function pt(H,Ft){return H===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Ft&&u[i.READ_FRAMEBUFFER]===Ft?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ft),u[i.DRAW_FRAMEBUFFER]=Ft,u[i.READ_FRAMEBUFFER]=Ft,!0):u[H]===Ft?!1:(i.bindFramebuffer(H,Ft),u[H]=Ft,!0)}function ht(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),u[H]||null}function it(H,Ft){let Mt=d,Wt=!1;if(H){Mt=g.get(Ft),Mt===void 0&&(Mt=[],g.set(Ft,Mt));let qt=H.textures;if(Mt.length!==qt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,be=qt.length;ae<be;ae++)Mt[ae]=i.COLOR_ATTACHMENT0+ae;Mt.length=qt.length,Wt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Wt=!0);Wt&&i.drawBuffers(Mt)}function wt(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let at={[Qs]:i.FUNC_ADD,[xf]:i.FUNC_SUBTRACT,[_f]:i.FUNC_REVERSE_SUBTRACT};at[yf]=i.MIN,at[Mf]=i.MAX;let mt={[vf]:i.ZERO,[Sf]:i.ONE,[bf]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[Cf]:i.SRC_ALPHA_SATURATE,[Ef]:i.DST_COLOR,[wf]:i.DST_ALPHA,[Tf]:i.ONE_MINUS_SRC_COLOR,[bh]:i.ONE_MINUS_SRC_ALPHA,[Rf]:i.ONE_MINUS_DST_COLOR,[Af]:i.ONE_MINUS_DST_ALPHA,[If]:i.CONSTANT_COLOR,[Pf]:i.ONE_MINUS_CONSTANT_COLOR,[Lf]:i.CONSTANT_ALPHA,[Df]:i.ONE_MINUS_CONSTANT_ALPHA};function q(H,Ft,Mt,Wt,qt,ae,be,ne,ze,Ee){if(H===Ks){p===!0&&(G(i.BLEND),p=!1);return}if(p===!1&&(F(i.BLEND),p=!0),H!==gf){if(H!==m||Ee!==U){if((_!==Qs||D!==Qs)&&(i.blendEquation(i.FUNC_ADD),_=Qs,D=Qs),Ee)switch(H){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",H);break}else switch(H){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mh:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",H);break}R=null,b=null,E=null,x=null,A.set(0,0,0),Q=0,m=H,U=Ee}return}qt=qt||Ft,ae=ae||Mt,be=be||Wt,(Ft!==_||qt!==D)&&(i.blendEquationSeparate(at[Ft],at[qt]),_=Ft,D=qt),(Mt!==R||Wt!==b||ae!==E||be!==x)&&(i.blendFuncSeparate(mt[Mt],mt[Wt],mt[ae],mt[be]),R=Mt,b=Wt,E=ae,x=be),(ne.equals(A)===!1||ze!==Q)&&(i.blendColor(ne.r,ne.g,ne.b,ze),A.copy(ne),Q=ze),m=H,U=!1}function Dt(H,Ft){H.side===Ue?G(i.CULL_FACE):F(i.CULL_FACE);let Mt=H.side===En;Ft&&(Mt=!Mt),Tt(Mt),H.blending===_s&&H.transparent===!1?q(Ks):q(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Wt=H.stencilWrite;a.setTest(Wt),Wt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),he(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(H){ot!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),ot=H)}function Zt(H){H!==df?(F(i.CULL_FACE),H!==xt&&(H===yh?i.cullFace(i.BACK):H===pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),xt=H}function Jt(H){H!==ft&&(_t&&i.lineWidth(H),ft=H)}function he(H,Ft,Mt){H?(F(i.POLYGON_OFFSET_FILL),(Pt!==Ft||ct!==Mt)&&(Pt=Ft,ct=Mt,o.getReversed()&&(Ft=-Ft,Mt=-Mt),i.polygonOffset(Ft,Mt))):G(i.POLYGON_OFFSET_FILL)}function lt(H){H?F(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function rt(H){H===void 0&&(H=i.TEXTURE0+vt-1),P!==H&&(i.activeTexture(H),P=H)}function L(H,Ft,Mt){Mt===void 0&&(P===null?Mt=i.TEXTURE0+vt-1:Mt=P);let Wt=O[Mt];Wt===void 0&&(Wt={type:void 0,texture:void 0},O[Mt]=Wt),(Wt.type!==H||Wt.texture!==Ft)&&(P!==Mt&&(i.activeTexture(Mt),P=Mt),i.bindTexture(H,Ft||w[H]),Wt.type=H,Wt.texture=Ft)}function Ut(){let H=O[P];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function gt(){try{i.texSubImage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function At(){try{i.texSubImage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function I(){try{i.texStorage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function S(){try{i.texStorage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function X(){try{i.texImage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function It(){try{i.texImage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function Nt(H){return f[H]!==void 0?f[H]:i.getParameter(H)}function re(H,Ft){f[H]!==Ft&&(i.pixelStorei(H,Ft),f[H]=Ft)}function ie(H){k.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),k.copy(H))}function yt(H){T.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),T.copy(H))}function Rt(H,Ft){let Mt=c.get(Ft);Mt===void 0&&(Mt=new WeakMap,c.set(Ft,Mt));let Wt=Mt.get(H);Wt===void 0&&(Wt=i.getUniformBlockIndex(Ft,H.name),i.uniformBlockBinding(Ft,Wt,Wt),Mt.set(H,Wt))}function Qt(H,Ft,Mt){let qt=c.get(Ft).get(H);l[qt]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,qt,Mt),l[qt]=Mt)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},P=null,O={},u={},l={},g=new WeakMap,d=[],v=null,p=!1,m=null,_=null,R=null,b=null,D=null,E=null,x=null,A=new ke(0,0,0),Q=0,U=!1,ot=null,xt=null,ft=null,Pt=null,ct=null,k.set(0,0,i.canvas.width,i.canvas.height),T.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:G,bindFramebuffer:pt,getBoundFramebuffer:ht,drawBuffers:it,useProgram:wt,setBlending:q,setMaterial:Dt,setFlipSided:Tt,setCullFace:Zt,setLineWidth:Jt,setPolygonOffset:he,setScissorTest:lt,activeTexture:rt,bindTexture:L,unbindTexture:Ut,compressedTexImage2D:Lt,compressedTexImage3D:Bt,texImage2D:X,texImage3D:It,pixelStorei:re,getParameter:Nt,updateUBOMapping:Rt,uniformBlockBinding:Qt,texStorage2D:I,texStorage3D:S,texSubImage2D:gt,texSubImage3D:At,compressedTexSubImage2D:Ht,compressedTexSubImage3D:$t,scissor:ie,viewport:yt,reset:fe}}function t_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,f=new Set,u,g=new WeakMap,d=new Set,v=new FinalizationRegistry(I=>d.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,S){return p?new OffscreenCanvas(I,S):vo("canvas")}function _(I,S,X){let It=1,Nt=$t(I);if((Nt.width>X||Nt.height>X)&&(It=X/Math.max(Nt.width,Nt.height)),It<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let re=Math.floor(It*Nt.width),ie=Math.floor(It*Nt.height);u===void 0&&(u=m(re,ie));let yt=S?m(re,ie):u;return yt.width=re,yt.height=ie,yt.getContext("2d").drawImage(I,0,0,re,ie),Ze("WebGLRenderer: Texture has been resized from ("+Nt.width+"x"+Nt.height+") to ("+re+"x"+ie+")."),yt}else return"data"in I&&Ze("WebGLRenderer: Image in DataTexture is too big ("+Nt.width+"x"+Nt.height+")."),I;return I}function R(I){return I.type===li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,S,X,It,Nt,re=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ie;It&&(ie=t.get("EXT_texture_norm16"),ie||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let yt=S;if(S===i.RED&&(X===i.FLOAT&&(yt=i.R32F),X===i.HALF_FLOAT&&(yt=i.R16F),X===i.UNSIGNED_BYTE&&(yt=i.R8),X===i.UNSIGNED_SHORT&&ie&&(yt=ie.R16_EXT),X===i.SHORT&&ie&&(yt=ie.R16_SNORM_EXT)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(yt=i.R8UI),X===i.UNSIGNED_SHORT&&(yt=i.R16UI),X===i.UNSIGNED_INT&&(yt=i.R32UI),X===i.BYTE&&(yt=i.R8I),X===i.SHORT&&(yt=i.R16I),X===i.INT&&(yt=i.R32I)),S===i.RG&&(X===i.FLOAT&&(yt=i.RG32F),X===i.HALF_FLOAT&&(yt=i.RG16F),X===i.UNSIGNED_BYTE&&(yt=i.RG8),X===i.UNSIGNED_SHORT&&ie&&(yt=ie.RG16_EXT),X===i.SHORT&&ie&&(yt=ie.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(yt=i.RG8UI),X===i.UNSIGNED_SHORT&&(yt=i.RG16UI),X===i.UNSIGNED_INT&&(yt=i.RG32UI),X===i.BYTE&&(yt=i.RG8I),X===i.SHORT&&(yt=i.RG16I),X===i.INT&&(yt=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),X===i.UNSIGNED_INT&&(yt=i.RGB32UI),X===i.BYTE&&(yt=i.RGB8I),X===i.SHORT&&(yt=i.RGB16I),X===i.INT&&(yt=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),X===i.UNSIGNED_INT&&(yt=i.RGBA32UI),X===i.BYTE&&(yt=i.RGBA8I),X===i.SHORT&&(yt=i.RGBA16I),X===i.INT&&(yt=i.RGBA32I)),S===i.RGB&&(X===i.UNSIGNED_SHORT&&ie&&(yt=ie.RGB16_EXT),X===i.SHORT&&ie&&(yt=ie.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(yt=i.R11F_G11F_B10F)),S===i.RGBA){let Rt=re?Mo:ln.getTransfer(Nt);X===i.FLOAT&&(yt=i.RGBA32F),X===i.HALF_FLOAT&&(yt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(yt=Rt===mn?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ie&&(yt=ie.RGBA16_EXT),X===i.SHORT&&ie&&(yt=ie.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function x(I,S){let X;return I?S===null||S===Bi||S===tr?X=i.DEPTH24_STENCIL8:S===li?X=i.DEPTH32F_STENCIL8:S===Xr&&(X=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Bi||S===tr?X=i.DEPTH_COMPONENT24:S===li?X=i.DEPTH_COMPONENT32F:S===Xr&&(X=i.DEPTH_COMPONENT16),X}function A(I,S){return R(I)===!0||I.isFramebufferTexture&&I.minFilter!==Nn&&I.minFilter!==oi?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function Q(I){let S=new WeakRef(I);n.get(I).__ref=S,d.add(S),v.register(I,S,S)}function U(I){let S=n.get(I).__ref;S!==void 0&&(d.delete(S),v.unregister(S))}function ot(I){ft(I.target)}function xt(I){Pt(I.target)}function ft(I){I.removeEventListener("dispose",ot),U(I),vt(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function Pt(I){I.removeEventListener("dispose",xt),U(I),Vt(I)}function ct(){for(let I of d){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?Pt(S):ft(S))}d.clear(),f.clear()}function vt(I){let S=n.get(I);if(S.__webglInit===void 0)return;let X=I.source,It=g.get(X);if(It){let Nt=It[S.__cacheKey];Nt.usedTimes--,Nt.usedTimes===0&&_t(I),Object.keys(It).length===0&&g.delete(X)}n.remove(I)}function _t(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let X=I.source,It=g.get(X);delete It[S.__cacheKey],o.memory.textures--}function Vt(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&ft(X),I.isWebGLCubeRenderTarget)for(let Nt=0;Nt<6;Nt++){if(Array.isArray(S.__webglFramebuffer[Nt]))for(let re=0;re<S.__webglFramebuffer[Nt].length;re++)i.deleteFramebuffer(S.__webglFramebuffer[Nt][re]);else i.deleteFramebuffer(S.__webglFramebuffer[Nt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let Nt=0;Nt<S.__webglFramebuffer.length;Nt++)i.deleteFramebuffer(S.__webglFramebuffer[Nt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Nt=0;Nt<S.__webglColorRenderbuffer.length;Nt++)S.__webglColorRenderbuffer[Nt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Nt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let It=I.textures;for(let Nt=0,re=It.length;Nt<re;Nt++){let ie=n.get(It[Nt]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(It[Nt])}n.remove(I)}let st=0;function P(){st=0}function O(){return st}function K(I){st=I}function j(){let I=st;return I>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,I}function k(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function T(I,S){let X=n.get(I);if(I.isVideoTexture&&At(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let It=I.image;if(It===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(It.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{q(X,I,S);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function C(I,S){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){q(X,I,S);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function w(I,S){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){q(X,I,S);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function F(I,S){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Dt(X,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}let G={[In]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},pt={[Nn]:i.NEAREST,[Ll]:i.NEAREST_MIPMAP_NEAREST,[Lh]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[Ff]:i.LINEAR_MIPMAP_NEAREST,[js]:i.LINEAR_MIPMAP_LINEAR},ht={[kf]:i.NEVER,[Gh]:i.ALWAYS,[Gf]:i.LESS,[zh]:i.LEQUAL,[Vf]:i.EQUAL,[kh]:i.GEQUAL,[Hf]:i.GREATER,[Wf]:i.NOTEQUAL};function it(I,S){let X=S.magFilter,It=S.minFilter;if(S.type===li&&S.format!==Ji&&S.format!==es&&t.has("OES_texture_float_linear")===!1&&((X!==Nn||It!==Nn&&It!==Ll)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Nn,It=It!==Nn&&It!==oi&&S.mipmaps.length>0?Ll:Nn),i.texParameteri(I,i.TEXTURE_WRAP_S,G[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,G[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,G[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,pt[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,pt[It]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nn||S.minFilter!==Lh&&S.minFilter!==js||S.type===li&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function wt(I,S){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",ot),Q(S));let It=S.source,Nt=g.get(It);Nt===void 0&&(Nt={},g.set(It,Nt));let re=k(S);if(re!==I.__cacheKey){Nt[re]===void 0&&(Nt[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),Nt[re].usedTimes++;let ie=Nt[I.__cacheKey];ie!==void 0&&(Nt[I.__cacheKey].usedTimes--,ie.usedTimes===0&&_t(S)),I.__cacheKey=re,I.__webglTexture=Nt[re].texture}return X}function at(I,S,X){return Math.floor(Math.floor(I/X)/S)}function mt(I,S,X,It){let re=I.updateRanges;if(re.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,X,It,S.data);else{re.sort((fe,H)=>fe.start-H.start);let ie=0;for(let fe=1;fe<re.length;fe++){let H=re[ie],Ft=re[fe],Mt=H.start+H.count,Wt=at(Ft.start,S.width,4),qt=at(H.start,S.width,4);Ft.start<=Mt+1&&Wt===qt&&at(Ft.start+Ft.count-1,S.width,4)===Wt?H.count=Math.max(H.count,Ft.start+Ft.count-H.start):(++ie,re[ie]=Ft)}re.length=ie+1;let yt=e.getParameter(i.UNPACK_ROW_LENGTH),Rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Qt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let fe=0,H=re.length;fe<H;fe++){let Ft=re[fe],Mt=Math.floor(Ft.start/4),Wt=Math.ceil(Ft.count/4),qt=Mt%S.width,ae=Math.floor(Mt/S.width),be=Wt,ne=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ae),e.texSubImage2D(i.TEXTURE_2D,0,qt,ae,be,ne,X,It,S.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,yt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Qt)}}function q(I,S,X){let It=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(It=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(It=i.TEXTURE_3D);let Nt=wt(I,S),re=S.source;e.bindTexture(It,I.__webglTexture,i.TEXTURE0+X);let ie=n.get(re);if(re.version!==ie.__version||Nt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ne=ln.getPrimaries(ln.workingColorSpace),ze=S.colorSpace===Gi?null:ln.getPrimaries(S.colorSpace),Ee=S.colorSpace===Gi||ne===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Rt=_(S.image,!1,s.maxTextureSize);Rt=Ht(S,Rt);let Qt=r.convert(S.format,S.colorSpace),fe=r.convert(S.type),H=E(S.internalFormat,Qt,fe,S.normalized,S.colorSpace,S.isVideoTexture);it(It,S);let Ft,Mt=S.mipmaps,Wt=S.isVideoTexture!==!0,qt=ie.__version===void 0||Nt===!0,ae=re.dataReady,be=A(S,Rt);if(S.isDepthTexture)H=x(S.format===es,S.type),qt&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,H,Rt.width,Rt.height):e.texImage2D(i.TEXTURE_2D,0,H,Rt.width,Rt.height,0,Qt,fe,null));else if(S.isDataTexture)if(Mt.length>0){Wt&&qt&&e.texStorage2D(i.TEXTURE_2D,be,H,Mt[0].width,Mt[0].height);for(let ne=0,ze=Mt.length;ne<ze;ne++)Ft=Mt[ne],Wt?ae&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ft.width,Ft.height,Qt,fe,Ft.data):e.texImage2D(i.TEXTURE_2D,ne,H,Ft.width,Ft.height,0,Qt,fe,Ft.data);S.generateMipmaps=!1}else Wt?(qt&&e.texStorage2D(i.TEXTURE_2D,be,H,Rt.width,Rt.height),ae&&mt(S,Rt,Qt,fe)):e.texImage2D(i.TEXTURE_2D,0,H,Rt.width,Rt.height,0,Qt,fe,Rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Wt&&qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,be,H,Mt[0].width,Mt[0].height,Rt.depth);for(let ne=0,ze=Mt.length;ne<ze;ne++)if(Ft=Mt[ne],S.format!==ki)if(Qt!==null)if(Wt){if(ae)if(S.layerUpdates.size>0){let Ee=Zh(Ft.width,Ft.height,S.format,S.type);for(let ye of S.layerUpdates){let qe=Ft.data.subarray(ye*Ee/Ft.data.BYTES_PER_ELEMENT,(ye+1)*Ee/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ye,Ft.width,Ft.height,1,Qt,qe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ft.width,Ft.height,Rt.depth,Qt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,H,Ft.width,Ft.height,Rt.depth,0,Ft.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?ae&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ft.width,Ft.height,Rt.depth,Qt,fe,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ne,H,Ft.width,Ft.height,Rt.depth,0,Qt,fe,Ft.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Wt&&qt&&e.texStorage2D(i.TEXTURE_2D,be,H,Mt[0].width,Mt[0].height);for(let ne=0,ze=Mt.length;ne<ze;ne++)Ft=Mt[ne],S.format!==ki?Qt!==null?Wt?ae&&e.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Ft.width,Ft.height,Qt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,ne,H,Ft.width,Ft.height,0,Ft.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?ae&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ft.width,Ft.height,Qt,fe,Ft.data):e.texImage2D(i.TEXTURE_2D,ne,H,Ft.width,Ft.height,0,Qt,fe,Ft.data)}else if(S.isDataArrayTexture)if(Wt){if(qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,be,H,Rt.width,Rt.height,Rt.depth),ae)if(S.layerUpdates.size>0){let ne=Zh(Rt.width,Rt.height,S.format,S.type);for(let ze of S.layerUpdates){let Ee=Rt.data.subarray(ze*ne/Rt.data.BYTES_PER_ELEMENT,(ze+1)*ne/Rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,Rt.width,Rt.height,1,Qt,fe,Ee)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Qt,fe,Rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,Rt.width,Rt.height,Rt.depth,0,Qt,fe,Rt.data);else if(S.isData3DTexture)Wt?(qt&&e.texStorage3D(i.TEXTURE_3D,be,H,Rt.width,Rt.height,Rt.depth),ae&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Qt,fe,Rt.data)):e.texImage3D(i.TEXTURE_3D,0,H,Rt.width,Rt.height,Rt.depth,0,Qt,fe,Rt.data);else if(S.isFramebufferTexture){if(qt)if(Wt)e.texStorage2D(i.TEXTURE_2D,be,H,Rt.width,Rt.height);else{let ne=Rt.width,ze=Rt.height;for(let Ee=0;Ee<be;Ee++)e.texImage2D(i.TEXTURE_2D,Ee,H,ne,ze,0,Qt,fe,null),ne>>=1,ze>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Rt.hasAttribute("drawable")||Rt.setAttribute("drawable",""),Rt.parentNode!==ne){ne.appendChild(Rt),f.add(S),ne.onpaint=qe=>{let yn=qe.changedElements;for(let Xn of f)yn.includes(Xn.image)&&(Xn.needsUpdate=!0)},ne.requestPaint();return}let ze;try{ze=ne.getElementImageDefaultSize(Rt)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;ne.requestPaint();return}let Ee=Math.ceil(ze.width),ye=Math.ceil(ze.height);if(Ee===0||ye===0)return;(qt||I.__width!==Ee||I.__height!==ye)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ee,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ee,I.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Rt,{width:Ee,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(Wt&&qt){let ne=$t(Mt[0]);e.texStorage2D(i.TEXTURE_2D,be,H,ne.width,ne.height)}for(let ne=0,ze=Mt.length;ne<ze;ne++)Ft=Mt[ne],Wt?ae&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Qt,fe,Ft):e.texImage2D(i.TEXTURE_2D,ne,H,Qt,fe,Ft);S.generateMipmaps=!1}else if(Wt){if(qt){let ne=$t(Rt);e.texStorage2D(i.TEXTURE_2D,be,H,ne.width,ne.height)}ae&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Qt,fe,Rt)}else e.texImage2D(i.TEXTURE_2D,0,H,Qt,fe,Rt);R(S)&&S.mipmapsAutoUpdate===!0&&b(It),ie.__version=re.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Dt(I,S,X){if(S.image.length!==6)return;let It=wt(I,S),Nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let re=n.get(Nt);if(Nt.version!==re.__version||It===!0){e.activeTexture(i.TEXTURE0+X);let ie=ln.getPrimaries(ln.workingColorSpace),yt=S.colorSpace===Gi?null:ln.getPrimaries(S.colorSpace),Rt=S.colorSpace===Gi||ie===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Qt=S.isCompressedTexture||S.image[0].isCompressedTexture,fe=S.image[0]&&S.image[0].isDataTexture,H=[];for(let ye=0;ye<6;ye++)!Qt&&!fe?H[ye]=_(S.image[ye],!0,s.maxCubemapSize):H[ye]=fe?S.image[ye].image:S.image[ye],H[ye]=Ht(S,H[ye]);let Ft=H[0],Mt=r.convert(S.format,S.colorSpace),Wt=r.convert(S.type),qt=E(S.internalFormat,Mt,Wt,S.normalized,S.colorSpace),ae=S.isVideoTexture!==!0,be=re.__version===void 0||It===!0,ne=Nt.dataReady,ze=A(S,Ft);it(i.TEXTURE_CUBE_MAP,S);let Ee;if(S.isDepthTexture){if(qt=x(S.format===es,S.type),be)if(ae)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,qt,Ft.width,Ft.height);else for(let ye=0;ye<6;ye++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,qt,Ft.width,Ft.height,0,Mt,Wt,null)}else if(Qt){ae&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ze,qt,Ft.width,Ft.height);for(let ye=0;ye<6;ye++){Ee=H[ye].mipmaps;for(let qe=0;qe<Ee.length;qe++){let yn=Ee[qe];S.format!==ki?Mt!==null?ae?ne&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,0,0,yn.width,yn.height,Mt,yn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,qt,yn.width,yn.height,0,yn.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,0,0,yn.width,yn.height,Mt,Wt,yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,qt,yn.width,yn.height,0,Mt,Wt,yn.data)}}}else{if(Ee=S.mipmaps,ae&&be){Ee.length>0&&ze++;let ye=$t(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ze,qt,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(fe){ae?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,H[ye].width,H[ye].height,Mt,Wt,H[ye].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,qt,H[ye].width,H[ye].height,0,Mt,Wt,H[ye].data);for(let qe=0;qe<Ee.length;qe++){let Xn=Ee[qe].image[ye].image;ae?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,0,0,Xn.width,Xn.height,Mt,Wt,Xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,qt,Xn.width,Xn.height,0,Mt,Wt,Xn.data)}}else{ae?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Mt,Wt,H[ye]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,qt,Mt,Wt,H[ye]);for(let qe=0;qe<Ee.length;qe++){let yn=Ee[qe];ae?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,0,0,Mt,Wt,yn.image[ye]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,qt,Mt,Wt,yn.image[ye])}}}R(S)&&S.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),re.__version=Nt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Tt(I,S,X,It,Nt,re){let ie=r.convert(X.format,X.colorSpace),yt=r.convert(X.type),Rt=E(X.internalFormat,ie,yt,X.normalized,X.colorSpace),Qt=n.get(S),fe=n.get(X);if(fe.__renderTarget=S,!Qt.__hasExternalTextures){let H=Math.max(1,S.width>>re),Ft=Math.max(1,S.height>>re);Nt===i.TEXTURE_3D||Nt===i.TEXTURE_2D_ARRAY?e.texImage3D(Nt,re,Rt,H,Ft,S.depth,0,ie,yt,null):e.texImage2D(Nt,re,Rt,H,Ft,0,ie,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,Nt,fe.__webglTexture,0,Bt(S)):(Nt===i.TEXTURE_2D||Nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,It,Nt,fe.__webglTexture,re),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(I,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let It=S.depthTexture,Nt=It&&It.isDepthTexture?It.type:null,re=x(S.stencilBuffer,Nt),ie=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(S),re,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(S),re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,re,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,I)}else{let It=S.textures;for(let Nt=0;Nt<It.length;Nt++){let re=It[Nt],ie=r.convert(re.format,re.colorSpace),yt=r.convert(re.type),Rt=E(re.internalFormat,ie,yt,re.normalized,re.colorSpace);gt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(S),Rt,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(S),Rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(I,S,X){let It=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Nt=n.get(S.depthTexture);Nt.__renderTarget=S;let re=It?S.depthTexture.image[0]:S.depthTexture.image;(!Nt.__webglTexture||re.width!==S.width||re.height!==S.height)&&(re.width=S.width,re.height=S.height,S.depthTexture.needsUpdate=!0),It?F(S.depthTexture,0):T(S.depthTexture,0);let ie=Nt.__webglTexture,yt=Bt(S),Rt=It?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Qt=S.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ji)gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Qt,Rt,ie,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Qt,Rt,ie,0);else if(S.depthTexture.format===es)gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Qt,Rt,ie,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Qt,Rt,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(I){let S=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let It=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),It){let Nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,It.removeEventListener("dispose",Nt)};It.addEventListener("dispose",Nt),S.__depthDisposeCallback=Nt}S.__boundDepthTexture=It}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let It=0;It<6;It++)Jt(S.__webglFramebuffer[It],I,It);else I.texture.mipmaps.length>0?Jt(S.__webglFramebuffer[0],I,0):Jt(S.__webglFramebuffer,I,0);else if(X){S.__webglDepthbuffer=[];for(let It=0;It<6;It++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[It]),S.__webglDepthbuffer[It]===void 0)S.__webglDepthbuffer[It]=i.createRenderbuffer(),Zt(S.__webglDepthbuffer[It],I,!1);else{let Nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[It];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,re)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Zt(S.__webglDepthbuffer,I,!1);else{let Nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,re)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(I,S,X){let It=n.get(I);S!==void 0&&Tt(It.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&he(I)}function rt(I){let S=I.texture,X=n.get(I),It=n.get(S);I.addEventListener("dispose",xt),Q(I);let Nt=I.textures,re=I.isWebGLCubeRenderTarget===!0,ie=Nt.length>1;if(ie||(It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture()),It.__version=S.version,o.memory.textures++),re){X.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(S.mipmaps.length>0){X.__webglFramebuffer[yt]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)X.__webglFramebuffer[yt][Rt]=i.createFramebuffer()}else X.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){X.__webglFramebuffer=[];for(let yt=0;yt<S.mipmaps.length;yt++)X.__webglFramebuffer[yt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ie)for(let yt=0,Rt=Nt.length;yt<Rt;yt++){let Qt=n.get(Nt[yt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&gt(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let yt=0;yt<Nt.length;yt++){let Rt=Nt[yt];X.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[yt]);let Qt=r.convert(Rt.format,Rt.colorSpace),fe=r.convert(Rt.type),H=E(Rt.internalFormat,Qt,fe,Rt.normalized,Rt.colorSpace,I.isXRRenderTarget===!0),Ft=Bt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,H,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,X.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){e.bindTexture(i.TEXTURE_CUBE_MAP,It.__webglTexture),it(i.TEXTURE_CUBE_MAP,S);for(let yt=0;yt<6;yt++)if(S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)Tt(X.__webglFramebuffer[yt][Rt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Rt);else Tt(X.__webglFramebuffer[yt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);R(S)?b(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ie){for(let yt=0,Rt=Nt.length;yt<Rt;yt++){let Qt=Nt[yt],fe=n.get(Qt),H=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(H=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,fe.__webglTexture),it(H,Qt),Tt(X.__webglFramebuffer,I,Qt,i.COLOR_ATTACHMENT0+yt,H,0),R(Qt)&&b(H)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(yt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,It.__webglTexture),it(yt,S),S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)Tt(X.__webglFramebuffer[Rt],I,S,i.COLOR_ATTACHMENT0,yt,Rt);else Tt(X.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,yt,0);R(S)?b(yt):S.mipmaps.length>0&&i.texParameteri(yt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&he(I)}function L(I){let S=I.textures;for(let X=0,It=S.length;X<It;X++){let Nt=S[X];if(R(Nt)&&Nt.mipmapsAutoUpdate===!0){let re=D(I),ie=n.get(Nt).__webglTexture;e.bindTexture(re,ie),b(re),e.unbindTexture()}}}let Ut=[];function Lt(I){if(I.samples>0){if(gt(I)===!1){let S=I.textures,X=I.width,It=I.height,Nt=i.COLOR_BUFFER_BIT,re=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(I),yt=S.length>1;if(yt)for(let Qt=0;Qt<S.length;Qt++)e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Qt=0;Qt<S.length;Qt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Nt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Nt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Qt]);let fe=n.get(S[Qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,X,It,0,0,X,It,Nt,i.NEAREST),l===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+Qt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ut.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Qt=0;Qt<S.length;Qt++){e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Qt]);let fe=n.get(S[Qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.TEXTURE_2D,fe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Bt(I){return Math.min(s.maxSamples,I.samples)}function gt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Ht(I,S){let X=I.colorSpace,It=I.format,Nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==yo&&X!==Gi&&(ln.getTransfer(X)===mn?(It!==ki||Nt!==ci)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",X)),S}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=P,this.getTextureUnits=O,this.setTextureUnits=K,this.setTexture2D=T,this.setTexture2DArray=C,this.setTexture3D=w,this.setTextureCube=F,this.rebindTextures=lt,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=gt,this.dispose=ct}function e_(i,t){function e(n,s=Gi){let r,o=ln.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return i.BYTE;if(n===Nh)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===Oh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===ki)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===mn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Gl||n===Vl||n===Hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===oa||n===Jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===Xl)return o===mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ql)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yl)return r.COMPRESSED_R11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$l||n===Kl||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$l)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===uc||n===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return o===mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===pc||n===aa||n===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Si({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,g=null,d=null,v=typeof XRWebGLBinding<"u",p=new su,m={},_=e.getContextAttributes(),R=null,b=null,D=[],E=[],x=new me,A=null,Q=null,U=new Qn;U.viewport=new An;let ot=new Qn;ot.viewport=new An;let xt=[U,ot],ft=new Pl,Pt=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let T=D[k];return T===void 0&&(T=new Pr,D[k]=T),T.getTargetRaySpace()},this.getControllerGrip=function(k){let T=D[k];return T===void 0&&(T=new Pr,D[k]=T),T.getGripSpace()},this.getHand=function(k){let T=D[k];return T===void 0&&(T=new Pr,D[k]=T),T.getHandSpace()};function vt(k){let T=E.indexOf(k.inputSource);if(T===-1)return;let C=D[T];C!==void 0&&(C.update(k.inputSource,k.frame,c||o),C.dispatchEvent({type:k.type,data:k.inputSource}))}function _t(){s.removeEventListener("select",vt),s.removeEventListener("selectstart",vt),s.removeEventListener("selectend",vt),s.removeEventListener("squeeze",vt),s.removeEventListener("squeezestart",vt),s.removeEventListener("squeezeend",vt),s.removeEventListener("end",_t),s.removeEventListener("inputsourceschange",Vt);for(let k=0;k<D.length;k++){let T=E[k];T!==null&&(E[k]=null,D[k].disconnect(T))}Pt=null,ct=null,p.reset();for(let k in m)delete m[k];if(t.setRenderTarget(R),g=null,u=null,f=null,s=null,b=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(x.width,x.height,!1),Q!==null){let k=Q.camera;k.fov=Q.fov,k.zoom=Q.zoom,k.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",vt),s.addEventListener("selectstart",vt),s.addEventListener("selectend",vt),s.addEventListener("squeeze",vt),s.addEventListener("squeezestart",vt),s.addEventListener("squeezeend",vt),s.addEventListener("end",_t),s.addEventListener("inputsourceschange",Vt),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let C=null,w=null,F=null;_.depth&&(F=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,C=_.stencil?es:Ji,w=_.stencil?tr:Bi);let G={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(G),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new pi(u.textureWidth,u.textureHeight,{format:ki,type:ci,depthTexture:new gs(u.textureWidth,u.textureHeight,w,void 0,void 0,void 0,void 0,void 0,void 0,C),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let C={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,C),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new pi(g.framebufferWidth,g.framebufferHeight,{format:ki,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Vt(k){for(let T=0;T<k.removed.length;T++){let C=k.removed[T],w=E.indexOf(C);w>=0&&(E[w]=null,D[w].disconnect(C))}for(let T=0;T<k.added.length;T++){let C=k.added[T],w=E.indexOf(C);if(w===-1){for(let G=0;G<D.length;G++)if(G>=E.length){E.push(C),w=G;break}else if(E[G]===null){E[G]=C,w=G;break}if(w===-1)break}let F=D[w];F&&F.connect(C)}}function st(k,T){T===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(T.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let T=k.near,C=k.far;p.texture!==null&&(p.depthNear>0&&(T=p.depthNear),p.depthFar>0&&(C=p.depthFar)),ft.near=ot.near=U.near=T,ft.far=ot.far=U.far=C,(Pt!==ft.near||ct!==ft.far)&&(s.updateRenderState({depthNear:ft.near,depthFar:ft.far}),Pt=ft.near,ct=ft.far),ft.layers.mask=k.layers.mask|6,U.layers.mask=ft.layers.mask&-5,ot.layers.mask=ft.layers.mask&-3;let w=k.parent,F=ft.cameras;st(ft,w);for(let G=0;G<F.length;G++)st(F[G],w);ft.projectionMatrix.copy(U.projectionMatrix),ft.projectionMatrixInverse.copy(U.projectionMatrixInverse),Q===null&&k.isPerspectiveCamera&&(Q={camera:k,fov:k.fov,zoom:k.zoom}),P(k,ft,w)};function P(k,T,C){C===null?k.matrix.copy(T.matrixWorld):(k.matrix.copy(C.matrixWorld),k.matrix.invert(),k.matrix.multiply(T.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=bo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return ft},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(ft)},this.getCameraTexture=function(k){return m[k]};let O=null;function K(k,T){if(h=T.getViewerPose(c||o),d=T,h!==null){let C=h.views;g!==null&&(t.setRenderTargetFramebuffer(b,g.framebuffer),t.setRenderTarget(b));let w=!1;C.length!==ft.cameras.length&&(ft.cameras.length=0,w=!0);for(let ht=0;ht<C.length;ht++){let it=C[ht],wt=null;if(g!==null)wt=g.getViewport(it);else{let mt=f.getViewSubImage(u,it);wt=mt.viewport,ht===0&&(t.setRenderTargetTextures(b,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(b))}let at=xt[ht];at===void 0&&(at=new Qn,at.layers.enable(ht),at.viewport=new An,xt[ht]=at),at.matrix.fromArray(it.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(it.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(wt.x,wt.y,wt.width,wt.height),ht===0&&(ft.matrix.copy(at.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale)),w===!0&&ft.cameras.push(at)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let ht=f.getDepthInformation(C[0]);ht&&ht.isValid&&ht.texture&&p.init(ht,s.renderState)}if(F&&F.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let ht=0;ht<C.length;ht++){let it=C[ht].camera;if(it){let wt=m[it];wt||(wt=new Lo,m[it]=wt);let at=f.getCameraImage(it);wt.sourceTexture=at}}}}for(let C=0;C<D.length;C++){let w=E[C],F=D[C];w!==null&&F!==void 0&&F.update(w,T,c||o)}O&&O(k,T),T.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:T}),d=null}let j=new Ed;j.setAnimationLoop(K),this.setAnimationLoop=function(k){O=k},this.dispose=function(){}}},s_=new He,Od=new $e;Od.set(-1,0,0,0,1,0,0,0,1);function r_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Xh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,R,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&g(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),d(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,R):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===En&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===En&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),R=_.envMap,b=_.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Od),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=R*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o_(i,t,e,n){let s={},r={};function o(_,R){let b=R.program;n.uniformBlockBinding(_,b,s[_.id])}function a(_,R){let b=s[_.id];b===void 0&&(d(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",p));let D=R.program;n.updateUBOMapping(_,D);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let R=i.createBuffer(),b=_.__size,D=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,b,D),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(_){let R=s[_.id],b=_.uniforms,D=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,x=b.length;E<x;E++){let A=b[E];if(Array.isArray(A))for(let Q=0,U=A.length;Q<U;Q++)h(A[Q],E,Q,D);else h(A,E,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,R,b,D){if(u(_,R,b,D)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let A=0;for(let Q=0;Q<x.length;Q++){let U=x[Q],ot=v(U,!0);f(U,_.__data,A),A+=ot.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function f(_,R,b){typeof _=="number"||typeof _=="boolean"?R[b]=_:_.isMatrix3?(R[b]=_.elements[0],R[b+1]=_.elements[1],R[b+2]=_.elements[2],R[b+3]=0,R[b+4]=_.elements[3],R[b+5]=_.elements[4],R[b+6]=_.elements[5],R[b+7]=0,R[b+8]=_.elements[6],R[b+9]=_.elements[7],R[b+10]=_.elements[8],R[b+11]=0):ArrayBuffer.isView(_)?R.set(_.subarray(0,R.length-b),b):_.toArray(R,b)}function u(_,R,b,D){let E=_.value,x=R+"_"+b;if(Array.isArray(E)){D[x]===void 0&&(D[x]=[]);let A=D[x],Q=!1;for(let U=0;U<E.length;U++)g(E[U],A,U)===!0&&(Q=!0);return Q}return g(E,D,x)}function g(_,R,b){if(R[b]===void 0)return typeof _=="number"||typeof _=="boolean"?R[b]=_:ArrayBuffer.isView(_)?R[b]=_.slice():R[b]=_.clone(),!0;{let D=R[b];if(typeof _=="number"||typeof _=="boolean"){if(D!==_)return R[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(D.equals(_)===!1)return D.copy(_),!0}}return!1}function d(_){let R=_.uniforms,b=0,D=16;for(let x=0,A=R.length;x<A;x++){let Q=Array.isArray(R[x])?R[x]:[R[x]];for(let U=0,ot=Q.length;U<ot;U++){let xt=Q[U],ft=Array.isArray(xt.value)?xt.value:[xt.value],Pt=Array.isArray(R[x])||Array.isArray(xt.value),ct=b;for(let _t=0,Vt=ft.length;_t<Vt;_t++){let st=ft[_t],P=v(st,Pt),O=b%D,K=O%P.boundary,j=O+K;b+=K,j!==0&&D-j<P.storage&&(b+=D-j),_t===0&&(ct=b),b+=P.storage}let vt=xt.type==="int"?Int32Array:xt.type==="uint"?Uint32Array:Float32Array;xt.__data=new vt((b-ct)/Float32Array.BYTES_PER_ELEMENT),xt.__offset=ct}}let E=b%D;return E>0&&(b+=D-E),_.__size=b,_.__cache={},this}function v(_,R){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),R===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(_){let R=_.target;R.removeEventListener("dispose",p),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function l_(){return ns===null&&(ns=new Co(a_,16,16,Us,zi),ns.name="DFG_LUT",ns.minFilter=oi,ns.magFilter=oi,ns.wrapS=qi,ns.wrapT=qi,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var Tc=class{constructor(t={}){let{canvas:e=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:g=ci}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=g,p=new Set([zl,Bl,Ol]),m=new Set([ci,Bi,Xr,tr,Nl,Ul]),_=new Uint32Array(4),R=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,E=null,x=[],A=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,ot=!1,xt=null,ft=null,Pt=null,ct=null;this._outputColorSpace=Yn;let vt=0,_t=0,Vt=null,st=-1,P=null,O=new An,K=new An,j=null,k=new ke(0),T=0,C=e.width,w=e.height,F=1,G=null,pt=null,ht=new An(0,0,C,w),it=new An(0,0,C,w),wt=!1,at=new As,mt=new fl,q=!1,Dt=!1,Tt=new He,Zt=new nt,Jt=new An,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function rt(){return Vt===null?F:1}let L=n;function Ut(M,Z){return e.getContext(M,Z)}let Lt,Bt,gt,At,Ht,$t,I,S,X,It,Nt,re,ie,yt,Rt,Qt,fe,H,Ft,Mt,Wt,qt,ae;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ze,!1),e.addEventListener("webglcontextrestored",Ee,!1),e.addEventListener("webglcontextcreationerror",ye,!1),L===null){let Z="webgl2";if(L=Ut(Z,M),L===null)throw Ut(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(M){throw e.removeEventListener("webglcontextlost",ze,!1),e.removeEventListener("webglcontextrestored",Ee,!1),e.removeEventListener("webglcontextcreationerror",ye,!1),Ve("WebGLRenderer: "+M.message),M}function be(){Lt=new y1(L),Lt.init(),Wt=new e_(L,Lt),Bt=new l1(L,Lt,t,Wt),gt=new jx(L,Lt),Bt.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),ft=L.createFramebuffer(),Pt=L.createFramebuffer(),ct=L.createFramebuffer(),At=new S1(L),Ht=new zx,$t=new t_(L,Lt,gt,Ht,Bt,Wt,At),I=new _1(U),S=new vm(L),qt=new o1(L,S),X=new M1(L,S,At,qt),It=new T1(L,X,S,qt,At),H=new b1(L,Bt,$t),Rt=new c1(Ht),Nt=new Bx(U,I,Lt,Bt,qt,Rt),re=new r_(U,Ht),ie=new Gx,yt=new Yx(Lt),fe=new r1(U,I,gt,It,d,l),Qt=new Qx(U,It,Bt),ae=new o_(L,At,Bt,gt),Ft=new a1(L,Lt,At),Mt=new v1(L,Lt,At),At.programs=Nt.programs,U.capabilities=Bt,U.extensions=Lt,U.properties=Ht,U.renderLists=ie,U.shadowMap=Qt,U.state=gt,U.info=At}v!==ci&&(Q=new A1(v,e.width,e.height,a,s,r));let ne=new ru(U,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=Lt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Lt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(M){M===void 0||M===F||(F=M,this.setSize(C,w,!1))},this.getSize=function(M){return M.set(C,w)},this.setSize=function(M,Z,$=!0){if(ne.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}C=M,w=Z,e.width=Math.floor(M*F),e.height=Math.floor(Z*F),$===!0&&(e.style.width=M+"px",e.style.height=Z+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,M,Z)},this.getDrawingBufferSize=function(M){return M.set(C*F,w*F).floor()},this.setDrawingBufferSize=function(M,Z,$){C=M,w=Z,F=$,e.width=Math.floor(M*$),e.height=Math.floor(Z*$),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,M,Z)},this.setEffects=function(M){if(v===ci){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let Z=0;Z<M.length;Z++)if(M[Z].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(O)},this.getViewport=function(M){return M.copy(ht)},this.setViewport=function(M,Z,$,ut){M.isVector4?ht.set(M.x,M.y,M.z,M.w):ht.set(M,Z,$,ut),gt.viewport(O.copy(ht).multiplyScalar(rt()).round())},this.getScissor=function(M){return M.copy(it)},this.setScissor=function(M,Z,$,ut){M.isVector4?it.set(M.x,M.y,M.z,M.w):it.set(M,Z,$,ut),gt.scissor(K.copy(it).multiplyScalar(rt()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(M){gt.setScissorTest(wt=M)},this.setOpaqueSort=function(M){G=M},this.setTransparentSort=function(M){pt=M},this.getClearColor=function(M){return M.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(M=!0,Z=!0,$=!0){let ut=0;if(M){let bt=!1;if(Vt!==null){let le=Vt.texture.format;bt=p.has(le)}if(bt){let le=Vt.texture.type,Se=m.has(le),ue=fe.getClearColor(),ve=fe.getClearAlpha(),Pe=ue.r,Be=ue.g,Je=ue.b;Se?(_[0]=Pe,_[1]=Be,_[2]=Je,_[3]=ve,L.clearBufferuiv(L.COLOR,0,_)):(R[0]=Pe,R[1]=Be,R[2]=Je,R[3]=ve,L.clearBufferiv(L.COLOR,0,R))}else ut|=L.COLOR_BUFFER_BIT}Z&&(ut|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(ut|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&L.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),xt=M},this.dispose=function(){e.removeEventListener("webglcontextlost",ze,!1),e.removeEventListener("webglcontextrestored",Ee,!1),e.removeEventListener("webglcontextcreationerror",ye,!1),Q!==null&&Q.dispose(),fe.dispose(),ie.dispose(),yt.dispose(),$t.dispose(),Ht.dispose(),I.dispose(),It.dispose(),X.dispose(),qt.dispose(),ae.dispose(),Nt.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",z),ne.removeEventListener("sessionend",V),tt.stop()};function ze(M){M.preventDefault(),So("WebGLRenderer: Context Lost."),ot=!0}function Ee(){So("WebGLRenderer: Context Restored."),ot=!1;let M=At.autoReset,Z=Qt.enabled,$=Qt.autoUpdate,ut=Qt.needsUpdate,bt=Qt.type;be(),At.autoReset=M,Qt.enabled=Z,Qt.autoUpdate=$,Qt.needsUpdate=ut,Qt.type=bt}function ye(M){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function qe(M){let Z=M.target;Z.removeEventListener("dispose",qe),yn(Z)}function yn(M){Xn(M),Ht.remove(M)}function Xn(M){let Z=Ht.get(M).programs;Z!==void 0&&(Z.forEach(function($){Nt.releaseProgram($)}),(M.isShaderMaterial||M.isNodeMaterial)&&Nt.releaseShaderCache(M))}this.renderBufferDirect=function(M,Z,$,ut,bt,le){Z===null&&(Z=he);let Se=bt.isMesh&&bt.matrixWorld.determinantAffine()<0,ue=kt(M,Z,$,ut,bt);gt.setMaterial(ut,Se);let ve=$.index,Pe=1;if(ut.wireframe===!0){if(ve=X.getWireframeAttribute($),ve===void 0)return;Pe=2}let Be=$.drawRange,Je=$.attributes.position,Le=Be.start*Pe,en=(Be.start+Be.count)*Pe;le!==null&&(Le=Math.max(Le,le.start*Pe),en=Math.min(en,(le.start+le.count)*Pe)),ve!==null?(Le=Math.max(Le,0),en=Math.min(en,ve.count)):Je!=null&&(Le=Math.max(Le,0),en=Math.min(en,Je.count));let Mn=en-Le;if(Mn<0||Mn===1/0)return;qt.setup(bt,ut,ue,$,ve);let vn,xn=Ft;if(ve!==null&&(vn=S.get(ve),xn=Mt,xn.setIndex(vn)),bt.isMesh)ut.wireframe===!0?(gt.setLineWidth(ut.wireframeLinewidth*rt()),xn.setMode(L.LINES)):xn.setMode(L.TRIANGLES);else if(bt.isLine){let Fn=ut.linewidth;Fn===void 0&&(Fn=1),gt.setLineWidth(Fn*rt()),bt.isLineSegments?xn.setMode(L.LINES):bt.isLineLoop?xn.setMode(L.LINE_LOOP):xn.setMode(L.LINE_STRIP)}else bt.isPoints?xn.setMode(L.POINTS):bt.isSprite&&xn.setMode(L.TRIANGLES);if(bt.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))xn.renderMultiDraw(bt._multiDrawStarts,bt._multiDrawCounts,bt._multiDrawCount);else{let Fn=bt._multiDrawStarts,De=bt._multiDrawCounts,On=bt._multiDrawCount,cn=ve?S.get(ve).bytesPerElement:1,hi=Ht.get(ut).currentProgram.getUniforms();for(let Cn=0;Cn<On;Cn++)hi.setValue(L,"_gl_DrawID",Cn),xn.render(Fn[Cn]/cn,De[Cn])}else if(bt.isInstancedMesh)xn.renderInstances(Le,Mn,bt.count);else if($.isInstancedBufferGeometry){let Fn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,De=Math.min($.instanceCount,Fn);xn.renderInstances(Le,Mn,De)}else xn.render(Le,Mn)};function Ms(M,Z,$,ut){xt!==null&&M.isNodeMaterial&&xt.setObject(ut,M),q===!0&&Rt.setState(M,$,!1),M.transparent===!0&&M.side===Ue&&M.forceSinglePass===!1?(M.side=En,M.needsUpdate=!0,jt(M,Z,ut),M.side=Ds,M.needsUpdate=!0,jt(M,Z,ut),M.side=Ue):jt(M,Z,ut)}this.compile=function(M,Z,$=null){$===null&&($=M),xt!==null&&xt.renderStart(M,Z,$),E=yt.get($),E.init(Z),A.push(E),$.traverseVisible(function(bt){bt.isLight&&bt.layers.test(Z.layers)&&(E.pushLight(bt),bt.castShadow&&E.pushShadow(bt))}),M!==$&&M.traverseVisible(function(bt){bt.isLight&&bt.layers.test(Z.layers)&&(E.pushLight(bt),bt.castShadow&&E.pushShadow(bt))}),E.setupLights(),xt!==null&&xt.updateLights(E.state.lightsArray),Dt=this.localClippingEnabled,q=Rt.init(this.clippingPlanes,Dt),q===!0&&Rt.setGlobalState(this.clippingPlanes,Z),xt!==null&&Qt.render(E.state.shadowsArray,$,Z);let ut=new Set;return M.traverse(function(bt){if(!(bt.isMesh||bt.isPoints||bt.isLine||bt.isSprite))return;let le=bt.material;if(le)if(Array.isArray(le))for(let Se=0;Se<le.length;Se++){let ue=le[Se];Ms(ue,$,Z,bt),ut.add(ue)}else Ms(le,$,Z,bt),ut.add(le)}),E=A.pop(),xt!==null&&xt.renderEnd(),ut},this.compileAsync=function(M,Z,$=null){let ut=this.compile(M,Z,$);return new Promise(bt=>{function le(){if(ut.forEach(function(Se){let ve=Ht.get(Se).currentProgram;(ve===void 0||ve.isReady())&&ut.delete(Se)}),ut.size===0){bt(M);return}setTimeout(le,10)}Lt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let zs=null;function $r(M){zs&&zs(M)}function z(){tt.stop()}function V(){tt.start()}let tt=new Ed;tt.setAnimationLoop($r),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(M){zs=M,ne.setAnimationLoop(M),M===null?tt.stop():tt.start()},ne.addEventListener("sessionstart",z),ne.addEventListener("sessionend",V),this.render=function(M,Z){if(Z!==void 0&&Z.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ot===!0)return;xt!==null&&xt.renderStart(M,Z);let $=ne.enabled===!0&&ne.isPresenting===!0,ut=Q!==null&&(Vt===null||$)&&Q.begin(U,Vt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(Z),Z=ne.getCamera()),M.isScene===!0&&M.onBeforeRender(U,M,Z,Vt),E=yt.get(M,A.length),E.init(Z),E.state.textureUnits=$t.getTextureUnits(),A.push(E),Tt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?mt.setFromArrayCamera(Z):at.setFromProjectionMatrix(Tt,vi,Z.reversedDepth),Dt=this.localClippingEnabled,q=Rt.init(this.clippingPlanes,Dt),D=ie.get(M,x.length),D.init(),x.push(D),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Se=U.xr.getDepthSensingMesh();Se!==null&&et(Se,Z,-1/0,U.sortObjects)}et(M,Z,0,U.sortObjects),D.finish(),xt!==null&&xt.updateLights(E.state.lightsArray),U.sortObjects===!0&&D.sort(G,pt),lt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,lt&&fe.addToRenderList(D,M),this.info.autoReset===!0&&this.info.reset(),q===!0&&Rt.beginShadows();let bt=E.state.shadowsArray;if(Qt.render(bt,M,Z),q===!0&&Rt.endShadows(),(ut&&Q.hasRenderPass())===!1){let Se=D.opaque,ue=D.transmissive;if(E.setupLights(),Z.isArrayCamera){let ve=Z.cameras;if(ue.length>0)for(let Pe=0,Be=ve.length;Pe<Be;Pe++){let Je=ve[Pe];zt(Se,ue,M,Je)}lt&&fe.render(M);for(let Pe=0,Be=ve.length;Pe<Be;Pe++){let Je=ve[Pe];J(D,M,Je,Je.viewport)}}else ue.length>0&&zt(Se,ue,M,Z),lt&&fe.render(M),J(D,M,Z)}Vt!==null&&_t===0&&($t.updateMultisampleRenderTarget(Vt),$t.updateRenderTargetMipmap(Vt)),ut&&Q.end(U),M.isScene===!0&&M.onAfterRender(U,M,Z),qt.resetDefaultState(),st=-1,P=null,A.pop(),A.length>0?(E=A[A.length-1],$t.setTextureUnits(E.state.textureUnits),q===!0&&Rt.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?D=x[x.length-1]:D=null,xt!==null&&xt.renderEnd()};function et(M,Z,$,ut){if(M.visible===!1)return;if(M.layers.test(Z.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(Z);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Se=Z.isArrayCamera?mt:at;if(!M.frustumCulled||M.intersectsFrustum(Se)){ut&&Jt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Tt);let ue=It.update(M),ve=M.material;ve.visible&&D.push(M,ue,ve,$,Jt.z,null,Z)}}else if(M.isMesh||M.isLine||M.isPoints){let Se=Z.isArrayCamera?mt:at;if(!M.frustumCulled||M.intersectsFrustum(Se)){let ue=It.update(M),ve=M.material;if(ut&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Jt.copy(M.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Jt.copy(ue.boundingSphere.center)),Jt.applyMatrix4(M.matrixWorld).applyMatrix4(Tt)),Array.isArray(ve)){let Pe=ue.groups;for(let Be=0,Je=Pe.length;Be<Je;Be++){let Le=Pe[Be],en=ve[Le.materialIndex];en&&en.visible&&D.push(M,ue,en,$,Jt.z,Le,Z)}}else ve.visible&&D.push(M,ue,ve,$,Jt.z,null,Z)}}}let le=M.children;for(let Se=0,ue=le.length;Se<ue;Se++)et(le[Se],Z,$,ut)}function J(M,Z,$,ut){let{opaque:bt,transmissive:le,transparent:Se}=M;E.setupLightsView($),q===!0&&Rt.setGlobalState(U.clippingPlanes,$),ut&&gt.viewport(O.copy(ut)),bt.length>0&&te(bt,Z,$),le.length>0&&te(le,Z,$),Se.length>0&&te(Se,Z,$),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function zt(M,Z,$,ut){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ut.id]===void 0){let Le=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ut.id]=new pi(1,1,{generateMipmaps:!0,type:Le?zi:ci,minFilter:js,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ln.workingColorSpace})}let le=E.state.transmissionRenderTarget[ut.id],Se=ut.viewport||O;le.setSize(Se.z*U.transmissionResolutionScale,Se.w*U.transmissionResolutionScale);let ue=U.getRenderTarget(),ve=U.getActiveCubeFace(),Pe=U.getActiveMipmapLevel();U.setRenderTarget(le),U.getClearColor(k),T=U.getClearAlpha(),T<1&&U.setClearColor(16777215,.5),U.clear(),lt&&fe.render($);let Be=U.toneMapping;U.toneMapping=ts;let Je=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),E.setupLightsView(ut),q===!0&&Rt.setGlobalState(U.clippingPlanes,ut),te(M,$,ut),$t.updateMultisampleRenderTarget(le),$t.updateRenderTargetMipmap(le),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let en=0,Mn=Z.length;en<Mn;en++){let vn=Z[en],{object:xn,geometry:Fn,material:De,group:On}=vn;if(De.side===Ue&&xn.layers.test(ut.layers)){let cn=De.side;De.side=En,De.needsUpdate=!0,Et(xn,$,ut,Fn,De,On),De.side=cn,De.needsUpdate=!0,Le=!0}}Le===!0&&($t.updateMultisampleRenderTarget(le),$t.updateRenderTargetMipmap(le))}U.setRenderTarget(ue,ve,Pe),U.setClearColor(k,T),Je!==void 0&&(ut.viewport=Je),U.toneMapping=Be}function te(M,Z,$){let ut=Z.isScene===!0?Z.overrideMaterial:null;for(let bt=0,le=M.length;bt<le;bt++){let Se=M[bt],{object:ue,geometry:ve,group:Pe}=Se,Be=Se.material;Be.allowOverride===!0&&ut!==null&&(Be=ut),ue.layers.test($.layers)&&Et(ue,Z,$,ve,Be,Pe)}}function Et(M,Z,$,ut,bt,le){xt!==null&&bt.isNodeMaterial&&xt.setObject(M,bt),M.onBeforeRender(U,Z,$,ut,bt,le),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),bt.onBeforeRender(U,Z,$,ut,M,le),bt.transparent===!0&&bt.side===Ue&&bt.forceSinglePass===!1?(bt.side=En,bt.needsUpdate=!0,U.renderBufferDirect($,Z,ut,bt,M,le),bt.side=Ds,bt.needsUpdate=!0,U.renderBufferDirect($,Z,ut,bt,M,le),bt.side=Ue):U.renderBufferDirect($,Z,ut,bt,M,le),M.onAfterRender(U,Z,$,ut,bt,le)}function de(M){let Z=0;for(let $ of M)$.texture!==null&&Z++;return Z}function jt(M,Z,$){Z.isScene!==!0&&(Z=he);let ut=Ht.get(M),bt=E.state.lights,le=E.state.shadowsArray,Se=bt.state.version,ue=Nt.getParameters(M,bt.state,le,Z,$,E.state.lightProbeGridArray),ve=Nt.getProgramCacheKey(ue),Pe=ut.programs;ut.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?Z.environment:null,ut.fog=Z.fog;let Be=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;ut.envMap=I.get(M.envMap||ut.environment,Be),ut.envMapRotation=ut.environment!==null&&M.envMap===null?Z.environmentRotation:M.envMapRotation,Pe===void 0&&(M.addEventListener("dispose",qe),Pe=new Map,ut.programs=Pe,ut.programVariants=new Map);let Je=Pe.get(ve);if(Je!==void 0){if(ut.currentProgram===Je&&ut.lightsStateVersion===Se)return xe(M,ue),Je}else ue.uniforms=Nt.getUniforms(M),xt!==null&&M.isNodeMaterial&&xt.build(M,$,ue),M.onBeforeCompile(ue,U),Je=Nt.acquireProgram(ue,ve),Pe.set(ve,Je),ut.uniforms=ue.uniforms;let Le=ut.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Le.clippingPlanes=Rt.uniform),xe(M,ue),ut.needsLights=Te(M),ut.lightsStateVersion=Se,ut.needsLights&&(Le.ambientLightColor.value=bt.state.ambient,Le.sunLights.value=bt.state.sun,Le.sunLightShadows.value=bt.state.sunShadow,Le.directionalLights.value=bt.state.directional,Le.directionalLightShadows.value=bt.state.directionalShadow,Le.spotLights.value=bt.state.spot,Le.spotLightShadows.value=bt.state.spotShadow,Le.rectAreaLights.value=bt.state.rectArea,Le.ltc_1.value=bt.state.rectAreaLTC1,Le.ltc_2.value=bt.state.rectAreaLTC2,Le.pointLights.value=bt.state.point,Le.pointLightShadows.value=bt.state.pointShadow,Le.hemisphereLights.value=bt.state.hemi,Le.sunShadowMatrix.value=bt.state.sunShadowMatrix,Le.sunShadowCascade.value=bt.state.sunShadowCascade,Le.directionalShadowMatrix.value=bt.state.directionalShadowMatrix,Le.spotLightMatrix.value=bt.state.spotLightMatrix,Le.spotLightMap.value=bt.state.spotLightMap,Le.pointShadowMatrix.value=bt.state.pointShadowMatrix),ut.numLightProbeGrids=de(E.state.lightProbeGridArray),ut.currentProgram=Je,ut.uniformsList=null,Je}function Kt(M,Z,$,ut,bt){let le=Ht.get(M),Se=le.currentProgram.id+","+ut+","+bt,ue=le.programVariants.get(Se);return ue===void 0?(ue=jt(M,Z,$),le.programVariants.set(Se,ue)):(le.currentProgram=ue,le.uniformsList=null,le.outputColorSpace=ut,le.toneMapping=bt),ue}function Me(M){if(M.uniformsList===null){let Z=M.currentProgram.getUniforms();M.uniformsList=qr.seqWithValue(Z.seq,M.uniforms)}return M.uniformsList}function xe(M,Z){let $=Ht.get(M);$.outputColorSpace=Z.outputColorSpace,$.batching=Z.batching,$.batchingColor=Z.batchingColor,$.instancing=Z.instancing,$.instancingColor=Z.instancingColor,$.instancingMorph=Z.instancingMorph,$.skinning=Z.skinning,$.morphTargets=Z.morphTargets,$.morphNormals=Z.morphNormals,$.morphColors=Z.morphColors,$.morphTargetsCount=Z.morphTargetsCount,$.numClippingPlanes=Z.numClippingPlanes,$.numIntersection=Z.numClipIntersection,$.vertexAlphas=Z.vertexAlphas,$.vertexTangents=Z.vertexTangents,$.toneMapping=Z.toneMapping}function kt(M,Z,$,ut,bt){Z.isScene!==!0&&(Z=he),$t.resetTextureUnits();let le=Z.fog,Se=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?Z.environment:null,ue=Vt===null?U.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:ln.workingColorSpace,ve=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,Pe=I.get(ut.envMap||Se,ve),Be=ut.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Je=!!$.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Le=!!$.morphAttributes.position,en=!!$.morphAttributes.normal,Mn=!!$.morphAttributes.color,vn=ts;ut.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(vn=U.toneMapping);let xn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Fn=xn!==void 0?xn.length:0,De=Ht.get(ut),On=E.state.lights;if(q===!0&&(Dt===!0||M!==P)){let hn=M===P&&ut.id===st;Rt.setState(ut,M,hn)}let cn=!1,hi=!1;ut.version===De.__version?De.needsLights&&De.lightsStateVersion!==On.state.version||bt.isBatchedMesh&&De.batching===!1||!bt.isBatchedMesh&&De.batching===!0||bt.isBatchedMesh&&De.batchingColor===!0&&bt._colorsTexture===null||bt.isBatchedMesh&&De.batchingColor===!1&&bt._colorsTexture!==null||bt.isInstancedMesh&&De.instancing===!1||!bt.isInstancedMesh&&De.instancing===!0||bt.isSkinnedMesh&&De.skinning===!1||!bt.isSkinnedMesh&&De.skinning===!0||bt.isInstancedMesh&&De.instancingColor===!0&&bt.instanceColor===null||bt.isInstancedMesh&&De.instancingColor===!1&&bt.instanceColor!==null||bt.isInstancedMesh&&De.instancingMorph===!0&&bt.morphTexture===null||bt.isInstancedMesh&&De.instancingMorph===!1&&bt.morphTexture!==null||De.envMap!==Pe||ut.fog===!0&&De.fog!==le||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Rt.numPlanes||De.numIntersection!==Rt.numIntersection)||De.vertexAlphas!==Be||De.vertexTangents!==Je||De.morphTargets!==Le||De.morphNormals!==en||De.morphColors!==Mn||De.morphTargetsCount!==Fn||De.numLightProbeGrids!==de(E.state.lightProbeGridArray)?cn=!0:(De.outputColorSpace!==ue||De.toneMapping!==vn)&&(hi=!0):(cn=!0,De.__version=ut.version);let Cn=De.currentProgram;(cn===!0||hi===!0)&&(Cn=hi===!0?Kt(ut,Z,bt,ue,vn):jt(ut,Z,bt),xt&&ut.isNodeMaterial&&xt.onUpdateProgram(ut,Cn,De));let rs=!1,Vi=!1,Ei=!1,rn=Cn.getUniforms(),je=De.uniforms;if(gt.useProgram(Cn.program)&&(rs=!0,Vi=!0,Ei=!0),ut.id!==st&&(st=ut.id,Vi=!0),rs||P!==M){gt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),rn.setValue(L,"projectionMatrix",M.projectionMatrix),rn.setValue(L,"viewMatrix",M.matrixWorldInverse);let bn=rn.map.cameraPosition;bn!==void 0&&bn.setValue(L,Zt.setFromMatrixPosition(M.matrixWorld)),Bt.logarithmicDepthBuffer&&rn.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&rn.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),P!==M&&(P=M,Vi=!0,Ei=!0)}if(De.needsLights&&(On.state.sunShadowMap.length>0&&rn.setValue(L,"sunShadowMap",On.state.sunShadowMap,$t),On.state.directionalShadowMap.length>0&&rn.setValue(L,"directionalShadowMap",On.state.directionalShadowMap,$t),On.state.spotShadowMap.length>0&&rn.setValue(L,"spotShadowMap",On.state.spotShadowMap,$t),On.state.pointShadowMap.length>0&&rn.setValue(L,"pointShadowMap",On.state.pointShadowMap,$t)),bt.isSkinnedMesh){rn.setOptional(L,bt,"bindMatrix"),rn.setOptional(L,bt,"bindMatrixInverse");let hn=bt.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),rn.setValue(L,"boneTexture",hn.boneTexture,$t))}bt.isBatchedMesh&&(rn.setOptional(L,bt,"batchingTexture"),rn.setValue(L,"batchingTexture",bt._matricesTexture,$t),rn.setOptional(L,bt,"batchingIdTexture"),rn.setValue(L,"batchingIdTexture",bt._indirectTexture,$t),rn.setOptional(L,bt,"batchingColorTexture"),bt._colorsTexture!==null&&rn.setValue(L,"batchingColorTexture",bt._colorsTexture,$t));let Sn=$.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&H.update(bt,$,Cn),(Vi||De.receiveShadow!==bt.receiveShadow)&&(De.receiveShadow=bt.receiveShadow,rn.setValue(L,"receiveShadow",bt.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&Z.environment!==null&&(je.envMapIntensity.value=Z.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=l_()),Vi){if(rn.setValue(L,"toneMappingExposure",U.toneMappingExposure),De.needsLights&&oe(je,Ei),le&&ut.fog===!0&&re.refreshFogUniforms(je,le),re.refreshMaterialUniforms(je,ut,F,w,E.state.transmissionRenderTarget[M.id]),De.needsLights&&De.numLightProbeGrids>0){let hn=b,bn=0;for(let qn of E.state.lightProbeGridArray)qn.texture!==null&&(hn.textures[bn]=qn.texture,hn.min[bn]=qn.boundingBox.min,hn.max[bn]=qn.boundingBox.max,hn.resolution[bn]=qn.resolution,hn.intensity[bn]=qn.intensity,bn++);for(let qn in hn)hn[qn].length=bn;je.probesSH.value=hn.textures,je.probesMin.value=hn.min,je.probesMax.value=hn.max,je.probesResolution.value=hn.resolution,je.probesIntensity.value=hn.intensity}qr.upload(L,Me(De),je,$t)}if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(qr.upload(L,Me(De),je,$t),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&rn.setValue(L,"center",bt.center),rn.setValue(L,"modelViewMatrix",bt.modelViewMatrix),rn.setValue(L,"normalMatrix",bt.normalMatrix),rn.setValue(L,"modelMatrix",bt.matrixWorld),ut.uniformsGroups!==void 0){let hn=ut.uniformsGroups;for(let bn=0,qn=hn.length;bn<qn;bn++){let Ri=hn[bn];ae.update(Ri,Cn),ae.bind(Ri,Cn)}}return Cn}function oe(M,Z){M.ambientLightColor.needsUpdate=Z,M.sunLights.needsUpdate=Z,M.sunLightShadows.needsUpdate=Z,M.directionalLights.needsUpdate=Z,M.directionalLightShadows.needsUpdate=Z,M.pointLights.needsUpdate=Z,M.pointLightShadows.needsUpdate=Z,M.spotLights.needsUpdate=Z,M.spotLightShadows.needsUpdate=Z,M.rectAreaLights.needsUpdate=Z,M.hemisphereLights.needsUpdate=Z}function Te(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return vt},this.getActiveMipmapLevel=function(){return _t},this.getRenderTarget=function(){return Vt},this.setRenderTargetTextures=function(M,Z,$){let ut=Ht.get(M);ut.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Ht.get(M.texture).__webglTexture=Z,Ht.get(M.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:$,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,Z){let $=Ht.get(M);$.__webglFramebuffer=Z,$.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(M,Z=0,$=0){Vt=M,vt=Z,_t=$;let ut=null,bt=!1,le=!1;if(M){let ue=Ht.get(M);if(ue.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(L.FRAMEBUFFER,ue.__webglFramebuffer),O.copy(M.viewport),K.copy(M.scissor),j=M.scissorTest,gt.viewport(O),gt.scissor(K),gt.setScissorTest(j),st=-1;return}else if(ue.__webglFramebuffer===void 0)$t.setupRenderTarget(M);else if(ue.__hasExternalTextures)$t.rebindTextures(M,Ht.get(M.texture).__webglTexture,Ht.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Be=M.depthTexture;if(ue.__boundDepthTexture!==Be){if(Be!==null&&Ht.has(Be)&&(M.width!==Be.image.width||M.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(M)}}let ve=M.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(le=!0);let Pe=Ht.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Pe[Z])?ut=Pe[Z][$]:ut=Pe[Z],bt=!0):M.samples>0&&$t.useMultisampledRTT(M)===!1?ut=Ht.get(M).__webglMultisampledFramebuffer:Array.isArray(Pe)?ut=Pe[$]:ut=Pe,O.copy(M.viewport),K.copy(M.scissor),j=M.scissorTest}else O.copy(ht).multiplyScalar(F).round(),K.copy(it).multiplyScalar(F).round(),j=wt;if($!==0&&(ut=ft),gt.bindFramebuffer(L.FRAMEBUFFER,ut)&&gt.drawBuffers(M,ut),gt.viewport(O),gt.scissor(K),gt.setScissorTest(j),bt){let ue=Ht.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue.__webglTexture,$)}else if(le){let ue=Z;for(let ve=0;ve<M.textures.length;ve++){let Pe=Ht.get(M.textures[ve]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ve,Pe.__webglTexture,$,ue)}}else if(M!==null&&$!==0){let ue=Ht.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ue.__webglTexture,$)}st=-1};function pe(M){let Z=Ht.get(M);return(Z.__readFormat!==M.format||Z.__readType!==M.type)&&(Z.__readFormat=M.format,Z.__readType=M.type,Z.__formatReadable=Bt.textureFormatReadable(M.format),Z.__typeReadable=Bt.textureTypeReadable(M.type)),Z}this.readRenderTargetPixels=function(M,Z,$,ut,bt,le,Se,ue=0){if(!(M&&M.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se]),Array.isArray(ve)&&(ve=ve[0]),ve){let Pe=gt.getBoundFramebuffer(L.READ_FRAMEBUFFER);gt.bindFramebuffer(L.READ_FRAMEBUFFER,ve);try{let Be=M.textures[ue],Je=Be.format,Le=Be.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ue);let en=pe(Be);if(en.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(en.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=M.width-ut&&$>=0&&$<=M.height-bt&&L.readPixels(Z,$,ut,bt,Wt.convert(Je),Wt.convert(Le),le)}finally{gt.bindFramebuffer(L.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(M,Z,$,ut,bt,le,Se,ue=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se]),Array.isArray(ve)&&(ve=ve[0]),ve)if(Z>=0&&Z<=M.width-ut&&$>=0&&$<=M.height-bt){let Pe=gt.getBoundFramebuffer(L.READ_FRAMEBUFFER);gt.bindFramebuffer(L.READ_FRAMEBUFFER,ve);let Be=M.textures[ue],Je=Be.format,Le=Be.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ue);let en=pe(Be);if(en.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(en.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mn=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Mn),L.bufferData(L.PIXEL_PACK_BUFFER,le.byteLength,L.STREAM_READ),L.readPixels(Z,$,ut,bt,Wt.convert(Je),Wt.convert(Le),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(L.READ_FRAMEBUFFER,Pe);let vn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Yf(L,vn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Mn),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,le),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Mn),L.deleteSync(vn),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,Z=null,$=0){let ut=Math.pow(2,-$),bt=Math.floor(M.image.width*ut),le=Math.floor(M.image.height*ut),Se=Z!==null?Z.x:0,ue=Z!==null?Z.y:0;$t.setTexture2D(M,0),gt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,Se,ue,bt,le),gt.unbindTexture()},this.copyTextureToTexture=function(M,Z,$=null,ut=null,bt=0,le=0){let Se,ue,ve,Pe,Be,Je,Le,en,Mn,vn=M.isCompressedTexture?M.mipmaps[le]:M.image;if($!==null)Se=$.max.x-$.min.x,ue=$.max.y-$.min.y,ve=$.isBox3?$.max.z-$.min.z:1,Pe=$.min.x,Be=$.min.y,Je=$.isBox3?$.min.z:0;else{let rn=Math.pow(2,-bt);Se=Math.floor(M.width*rn),ue=Math.floor(M.height*rn),M.isDataArrayTexture?ve=vn.depth:M.isData3DTexture?ve=Math.floor(vn.depth*rn):ve=1,Pe=0,Be=0,Je=0}ut!==null?(Le=ut.x,en=ut.y,Mn=ut.z):(Le=0,en=0,Mn=0);let xn=Wt.convert(Z.format),Fn=Wt.convert(Z.type),De;Z.isData3DTexture?($t.setTexture3D(Z,0),De=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?($t.setTexture2DArray(Z,0),De=L.TEXTURE_2D_ARRAY):($t.setTexture2D(Z,0),De=L.TEXTURE_2D),gt.activeTexture(L.TEXTURE0),gt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),gt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),gt.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);let On=gt.getParameter(L.UNPACK_ROW_LENGTH),cn=gt.getParameter(L.UNPACK_IMAGE_HEIGHT),hi=gt.getParameter(L.UNPACK_SKIP_PIXELS),Cn=gt.getParameter(L.UNPACK_SKIP_ROWS),rs=gt.getParameter(L.UNPACK_SKIP_IMAGES);gt.pixelStorei(L.UNPACK_ROW_LENGTH,vn.width),gt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vn.height),gt.pixelStorei(L.UNPACK_SKIP_PIXELS,Pe),gt.pixelStorei(L.UNPACK_SKIP_ROWS,Be),gt.pixelStorei(L.UNPACK_SKIP_IMAGES,Je);let Vi=M.isDataArrayTexture||M.isData3DTexture,Ei=Z.isDataArrayTexture||Z.isData3DTexture;if(M.isDepthTexture){let rn=Ht.get(M),je=Ht.get(Z),Sn=Ht.get(rn.__renderTarget),hn=Ht.get(je.__renderTarget);gt.bindFramebuffer(L.READ_FRAMEBUFFER,Sn.__webglFramebuffer),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let bn=0;bn<ve;bn++)Vi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.get(M).__webglTexture,bt,Je+bn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.get(Z).__webglTexture,le,Mn+bn)),L.blitFramebuffer(Pe,Be,Pe+Se,Be+ue,Le,en,Le+Se,en+ue,L.DEPTH_BUFFER_BIT,L.NEAREST);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(bt!==0||M.isRenderTargetTexture||Ht.has(M)){let rn=Ht.get(M),je=Ht.get(Z);gt.bindFramebuffer(L.READ_FRAMEBUFFER,Pt),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ct);for(let Sn=0;Sn<ve;Sn++)Vi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rn.__webglTexture,bt,Je+Sn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rn.__webglTexture,bt),Ei?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,je.__webglTexture,le,Mn+Sn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,je.__webglTexture,le),bt!==0?L.blitFramebuffer(Pe,Be,Pe+Se,Be+ue,Le,en,Le+Se,en+ue,L.COLOR_BUFFER_BIT,L.NEAREST):Ei?L.copyTexSubImage3D(De,le,Le,en,Mn+Sn,Pe,Be,Se,ue):L.copyTexSubImage2D(De,le,Le,en,Pe,Be,Se,ue);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ei?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(De,le,Le,en,Mn,Se,ue,ve,xn,Fn,vn.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D(De,le,Le,en,Mn,vn.width,vn.height,ve,xn,vn.data):L.texSubImage3D(De,le,Le,en,Mn,Se,ue,ve,xn,Fn,vn):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,le,Le,en,Se,ue,xn,Fn,vn.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,le,Le,en,vn.width,vn.height,xn,vn.data):L.texSubImage2D(L.TEXTURE_2D,le,Le,en,Se,ue,xn,Fn,vn);gt.pixelStorei(L.UNPACK_ROW_LENGTH,On),gt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,cn),gt.pixelStorei(L.UNPACK_SKIP_PIXELS,hi),gt.pixelStorei(L.UNPACK_SKIP_ROWS,Cn),gt.pixelStorei(L.UNPACK_SKIP_IMAGES,rs),le===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&L.generateMipmap(De),gt.unbindTexture()},this.initRenderTarget=function(M){Ht.get(M).__webglFramebuffer===void 0&&$t.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?$t.setTextureCube(M,0):M.isData3DTexture?$t.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?$t.setTexture2DArray(M,0):$t.setTexture2D(M,0),gt.unbindTexture()},this.resetState=function(){vt=0,_t=0,Vt=null,gt.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ln._getDrawingBufferColorSpace(t),e.unpackColorSpace=ln._getUnpackColorSpace()}};function Rc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new un;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,g=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let g=i[u].index;for(let d=0;d<g.count;++d)f.push(g.getX(d)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Bd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let g=[];for(let v=0;v<o[h].length;++v)g.push(o[h][v][u]);let d=Bd(g);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Bd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?li:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new wn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,g=h.count;u<g;u++)for(let d=0;d<e;d++){let v=h.getComponent(u,d);a.setComponent(u+f,d,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var c_=new Float64Array(1),vv=new Int32Array(c_.buffer);var bi=Math.PI/180,ei=Math.SQRT1_2,ni=200,Ln=(i,t,e=0)=>new nt(i,e,-t),Un=(i,t,e)=>i+(t-i)*e,Os=(i,t,e)=>Math.max(t,Math.min(e,i)),ou=(i,t,e)=>{let n=Os((i-t)/(e-t),0,1);return n*n*(3-2*n)},fa=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n};function Jr(i,t,e=0){let n=[["#121d10","#1f3119","#2f4724","#42602f","#587a3d"],["#111c12","#1c2f1c","#2a4327","#3b5a32","#4f713e"],["#161f10","#27381a","#3a5025","#516a31","#6a823f"]][e%3];return i(448,576,(s,r,o)=>{s.clearRect(0,0,r,o);let a=r/2,l=o*.03,c=o*(.62+t()*.1);s.lineCap="round";let h=(u,g,d,v,p)=>{s.strokeStyle="#4c463e",s.lineWidth=p,s.beginPath(),s.moveTo(u,g),s.quadraticCurveTo(Un(u,d,.25),Un(g,v,.6),d,v),s.stroke()};h(a,o,a+(t()-.5)*14,o*.4,15);for(let u=0;u<7;u++)h(a,o*(.72-u*.04),a+(u%2?1:-1)*r*(.14+t()*.22),o*(.5-t()*.22),6);let f=[];for(let u=0;u<34;u++){let g=t(),d=Un(l+34,c,g),v=r*.5*Math.sin(Math.PI*Os(.24+g*.66,0,1))**.7-34,p=a+(t()*2-1)*Math.max(8,v),m=26+t()*28;f.push([p,d,m])}f.sort((u,g)=>g[1]-u[1]);for(let[u,g,d]of f)for(let v=0;v<230;v++){let p=t()*6.283,m=Math.sqrt(t())*d,_=Math.cos(p)*m,R=Math.sin(p)*m*.8,b=(-_*.5-R)/d*.5+.4+(1-g/o)*.2+(t()-.5)*.34;s.fillStyle=n[Os(Math.floor(b*5),0,4)],s.fillRect(u+_,g+R,1.6+t()*3,1.4+t()*2.6)}s.globalCompositeOperation="destination-out";for(let u=0;u<40;u++)s.beginPath(),s.ellipse(t()*r,Un(l,c,t()),1.5+t()*4,1.5+t()*3,0,0,7),s.fill();s.globalCompositeOperation="source-over"})}function nr(i,t,e=1){return i(384,768,(n,s,r)=>{n.clearRect(0,0,s,r);let o=s/2,a=r*(e?.74:.56);n.lineCap="round";let l=n.createLinearGradient(o-8,0,o+8,0);l.addColorStop(0,"#6b6054"),l.addColorStop(1,"#38302a"),n.fillStyle=l,n.beginPath(),n.moveTo(o-9,r),n.lineTo(o-1.5,r*.03),n.lineTo(o+1.5,r*.03),n.lineTo(o+9,r),n.fill(),n.strokeStyle="#55493f";for(let h=0;h<9;h++){let f=Un(a,r*.93,t()),u=t()<.5?-1:1;n.lineWidth=2,n.beginPath(),n.moveTo(o,f),n.lineTo(o+u*(10+t()*34),f-3+t()*10),n.stroke()}let c=[];for(let h=a;h>r*.035;h-=r*(.017+t()*.03)){let f=1-h/a,u=s*.47*Math.min(1,.26+1.25*(1-f))*(f<.16?.72:1);for(let g of[-1,1]){if(t()<.17)continue;let d=u*(.32+t()**.8*.68),v=d*(.04+t()*.34),p=t()*16-8,m=_=>[o+g*_*d,h+p*_+_*8-_*_*v];n.strokeStyle="#40372f",n.lineWidth=3.4*(1-f*.6),n.beginPath(),n.moveTo(o,h);for(let _=.25;_<=1;_+=.25)n.lineTo(...m(_));n.stroke();for(let _=.16;_<=1;_+=6.5/d){let[R,b]=m(_);c.push([R,b,6+7*Math.sin(Math.PI*Math.min(1,_*.9+.08))])}}c.push([o,h-3,8])}for(let[h,f,u]of c)for(let g=0;g<30;g++){let d=(t()*2-1)*u*1.35,v=(t()*1.1-.8)*u*.8,p=.42-v/u*.5+(t()-.5)*.4-d/u*.08,m=-Math.PI/2+(t()-.5)*1.9;n.strokeStyle=["#13211a","#1e3323","#2b472d","#3b5c39","#527650"][Os(Math.floor(p*5),0,4)],n.lineWidth=1.5,n.beginPath(),n.moveTo(h+d,f+v),n.lineTo(h+d+Math.cos(m)*6.5,f+v+Math.sin(m)*6.5),n.stroke()}})}function ir(i,t,e,n=.2){return i(192,192,(s,r)=>{s.clearRect(0,0,r,r);let o=Array.from({length:13},()=>1-t()*n),a=l=>{let c=(l/6.2832%1+1)%1*13,h=Math.floor(c);return Un(o[h],o[(h+1)%13],c-h)};for(let l=0;l<5200;l++){let c=t()*6.2832,h=Math.sqrt(t()),f=h*r*.48*a(c),u=Math.sin(c*5+h*7)*.16+Math.cos(c*3-h*11)*.13,g=.56-h*.28+u+Math.cos(c+2.3)*h*.16+(t()-.5)*.3;s.fillStyle=e[Os(Math.floor(g*5),0,4)],s.fillRect(r/2+Math.cos(c)*f,r/2+Math.sin(c)*f,2+t()*3,2+t()*3)}})}function au(i,t,e=62){let n=[[0,0]],s=(o,a)=>[Math.sin(a*bi)*o,Math.cos(a*bi)*o];for(let o of[t*.35,t*.65,t*.98])for(let a=-45;a<=45;a+=7.5)n.push(s(o,a));for(let o of[-1,1])n.push([o*e,26],[o*40,6]);let r=(o,a,l)=>{let c=o.x,h=-o.z,f=Math.atan2(a.x-c,-a.z-h),u=n.map(([d,v])=>[Math.atan2(d-c,v-h),Math.hypot(d-c,v-h)]),g=(d,v)=>Math.abs(((d-v)/bi+540)%360-180);return l.map(([d,v,p])=>{let m=d.x-c,_=-d.z-h,R=Math.hypot(m,_),b=Math.atan2(m,_);if(R<120&&g(b,f)<85||R<v*.9)return!0;let D=Math.atan(v*.5/R)/bi+1.5;return u.some(([E,x])=>R<x&&g(b,E)<D&&o.y*(1-R/x)<d.y+p*.97)})};return o=>{let a=null;return l=>l?r(l.E,l.A,o):a??=i.map(([c,h])=>r(c,h,o)).reduce((c,h)=>c.map((f,u)=>f||h[u]))}}function zd({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,people:a,by:l,many:c,put:h,run:f,link:u,pipe:g,box:d,offOf:v,alongOf:p,later:m,woods:_,cross:R,flagpole:b}){let D=(lt,rt={})=>n(lt,{side:Ue,...rt}),E=(lt,rt)=>[(lt-rt)*ei,(lt+rt)*ei],x=(lt,rt)=>E((945-rt)*.2404,(1012-lt)*.2404),A=(lt,rt)=>E((1166-rt)*.961,(572-lt)*.961),Q=(lt,rt)=>-10.5*ou(v(-1,lt,rt),41,70)*(1-ou(p(-1,lt,rt),215,290))*(1-ou(-p(-1,lt,rt),16,54)),U=(lt,rt,L=0)=>Ln(lt,rt,L+Q(lt,rt)),ot=(lt,rt)=>[(-112-rt-lt)*ei,(-88-rt+lt)*ei],xt=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]].map(lt=>ot(...lt)),ft=[[400,-306],[450,-309],[510,-319],[580,-338]].map(lt=>ot(...lt)),Pt=[[130,690],[195,705],[172,800],[160,900],[160,1045],[135,1045],[95,960],[75,850],[105,760]].map(lt=>x(...lt)),ct=[[1075,235],[1105,235],[1130,420],[1150,520],[1140,620],[1118,560],[1092,400]].map(lt=>x(...lt)),vt=(lt,rt,L,Ut,Lt)=>{let Bt=[];for(let[gt,At,Ht]of[[L-Lt,rt+Lt,-90],[L-Lt,Ut-Lt,0],[lt+Lt,Ut-Lt,90],[lt+Lt,rt+Lt,180]])for(let $t=0;$t<=8;$t++){let I=(Ht+$t*11.25)*bi;Bt.push(A(gt+Math.cos(I)*Lt,At+Math.sin(I)*Lt))}return Bt},_t=vt(630,852,1030,1256,74),Vt=vt(648,874,1012,1238,58),st=[[1058,770],[1070,860],[1088,960],[1112,1040],[1160,1120]].map(lt=>A(...lt)),P=(lt,rt)=>A(992-rt/.961,1039-lt/.961),O=[A(772,1259.5),...vt(626.5,848.5,1033.5,1259.5,77).slice(18),A(802,848.5)],K=[18.2,-56.8],j=(()=>{let lt=(rt,L)=>{let Ut=[];for(let Lt=1;Lt<rt.length;Lt++){let[Bt,gt]=[rt[Lt-1],rt[Lt]],At=Math.ceil(Math.hypot(gt[0]-Bt[0],gt[1]-Bt[1])*4);Ut.push(Bt);for(let Ht=0;Ht<=At;Ht++){let $t=[Un(Bt[0],gt[0],Ht/At),Un(Bt[1],gt[1],Ht/At)];if(Math.hypot($t[0]-K[0],$t[1]-K[1])<L)return Ut.push($t),Ut}}return Ut};return[lt(O,5),lt([...O].reverse(),5)]})(),k=[[70,112,21,10,.3],[118,128,25,10,-.2],[16,138,18,9,.5],[172,108,15,7,.1],[92,164,22,10,-.4],[140,176,16,8,.2]].map(([lt,rt,L,Ut,Lt])=>{let[Bt,gt]=[-(lt+rt)*ei,(lt-rt)*ei];return{x:Bt,y:gt,r:L,q:Ut,t:Lt}}),T=(lt,rt=-45,L=45,Ut=30)=>Array.from({length:Ut+1},(Lt,Bt)=>t(lt,Un(rt,L,Bt/Ut)));{let Ut=r(2048,2048,(At,Ht)=>{let $t=Ht/1100,I=(yt,Rt)=>[(yt- -550)*$t,Ht-(Rt- -430)*$t],S=yt=>{At.beginPath(),yt.forEach((Rt,Qt)=>At[Qt?"lineTo":"moveTo"](...I(...Rt))),At.closePath()},X=(yt,Rt,Qt=0)=>{if(S(yt),At.fillStyle=Rt,At.fill(),Qt){At.strokeStyle=Rt,At.lineJoin="round";for(let[fe,H]of[[1,.5],[2,.25]])At.globalAlpha=H,At.lineWidth=Qt*fe*$t,At.stroke();At.globalAlpha=1}},It=(yt,Rt,Qt,fe,H,Ft,Mt,Wt,qt)=>{for(let ae=0;ae<yt;ae++){let be=Un(fe,Ft,o()),ne=Un(H,Mt,o());if(qt&&!qt(be,ne))continue;let[ze,Ee]=I(be,ne);At.globalAlpha=Qt*(.4+o()*.6),At.fillStyle=Rt[Math.floor(o()*Rt.length)],At.fillRect(ze,Ee,(.5+o()*Wt)*$t,(.5+o()*Wt*.7)*$t)}At.globalAlpha=1},Nt=(yt,Rt,Qt)=>{At.strokeStyle=Rt,At.lineWidth=Qt*$t,At.lineCap=At.lineJoin="round",At.beginPath(),yt.forEach((fe,H)=>At[H?"lineTo":"moveTo"](...I(...fe))),At.stroke()};At.fillStyle="#465026",At.fillRect(0,0,Ht,Ht),It(42e3,["#5c6c30","#39441f","#665b38","#4f6330","#75654180"],.6,-550,-430,550,670,3);for(let yt of k){let[Rt,Qt]=I(yt.x,yt.y);At.save(),At.translate(Rt,Qt),At.rotate(yt.t);for(let[fe,H]of[[1.5,"rgba(58,48,28,.7)"],[1.22,"rgba(40,40,24,.9)"],[1,"#39453f"],[.8,"#4c5d5c"]])At.beginPath(),At.ellipse(0,0,yt.r*fe*$t,yt.q*fe*$t,0,0,7),At.fillStyle=H,At.fill();At.restore()}let re=(yt,Rt)=>Rt.map(([Qt,fe])=>[yt*(Qt+yt*yt*fe)*ei,(Qt-fe)*ei]);X([...re(-1,[[24,40],[70,40],[ni,26]]),...T(ni+13),...re(1,[[ni,52],[100,42],[24,38]]),[0,0]],"#566d2e",3),It(5e3,["#6d8038","#475c26","#7b7a45"],.4,-190,-20,210,230,2,(yt,Rt)=>Math.hypot(yt,Rt)<230&&Rt>8),X([...re(-1,[[52,21],[52,37],[20,41],[-14,38]]),[-24,-55],[22,-55],...re(1,[[-14,38],[20,42],[50,38],[50,27]]),[0,-10]],"#8b8272",6),It(3600,["#a69c8a","#6f6757","#7c7a5a","#978b76"],.5,-80,-60,80,20,1.6,(yt,Rt)=>v(1,yt,Rt)>24&&v(1,yt,Rt)<44&&yt>0||v(-1,yt,Rt)>21&&v(-1,yt,Rt)<42&&yt<0||Rt<-20&&Math.abs(yt)<26),Nt([[6,-50],K,[23,-61]],"#8b8272",11),Nt([[8,-51],K,[23,-61]],"#968c7a",6),X(_t,"#4d4a48"),X(Vt,"#587530"),It(5e3,["#6f8a40","#4d6a2c","#7d8748"],.35,40,-300,420,330,4,(yt,Rt)=>fa(Vt,yt,Rt));for(let yt of[[-207,207],[181,181]])Nt([P(Math.sign(yt[0])*60,60),P(...yt)],"#f1eee2",.9);Nt(st,"#b3a78f",25),Nt(st,"#77756f",15),Nt([[430,268],[560,150],[650,98],[760,62],[900,46],[1120,66]].map(yt=>x(...yt)),"#8f8a5c",11);let ie="#a89b82";Nt(ft,"#8f8571",33),Nt(ft,"#a0978a",25),X(xt,"#978d7b",4);{let yt=xt.map(H=>H[0]),Rt=xt.map(H=>H[1]),Qt=[Math.min(...yt),Math.min(...Rt),Math.max(...yt),Math.max(...Rt)],fe=(H,Ft)=>fa(xt,H,Ft);At.save(),S(xt),At.clip();for(let H=0;H<90;H++){let[Ft,Mt]=I(Un(Qt[0],Qt[2],o()),Un(Qt[1],Qt[3],o())),Wt=(7+o()*20)*$t,qt=At.createRadialGradient(Ft,Mt,0,Ft,Mt,Wt),ae=H%3?"124,108,84":"186,177,162";qt.addColorStop(0,`rgba(${ae},.34)`),qt.addColorStop(1,`rgba(${ae},0)`),At.fillStyle=qt,At.fillRect(Ft-Wt,Mt-Wt,Wt*2,Wt*2)}for(let H of[-9,-3.6,2.2,7.6])Nt([[430,-304+H*.6],[300,-300+H],[215,-292+H],[212+H,-262],[208+H,-220],[214+H,-186]].map(Ft=>ot(...Ft)),"rgba(196,188,174,.17)",3.4);At.restore(),It(15e3,["#c9c1b2","#6c6354","#857a68","#b3a998","#554e42"],.5,...Qt,1.3,fe),It(700,["#5f6b34","#77803f"],.5,...Qt,3,(H,Ft)=>fe(H,Ft)&&!fe(H+7,Ft)|!fe(H-7,Ft)|!fe(H,Ft+7)|!fe(H,Ft-7))}X(Pt,ie,3),X(ct,"#b09f7f",2.5);for(let yt of[Pt,ct]){let Rt=yt.map(fe=>fe[0]),Qt=yt.map(fe=>fe[1]);It(2600,["#d9cdb3","#8d8068","#a5977b","#75705f"],.5,Math.min(...Rt),Math.min(...Qt),Math.max(...Rt),Math.max(...Qt),1.6,(fe,H)=>fa(yt,fe,H))}});Ut.anisotropy=8;let Lt=150,Bt=new Pn(1100,1100,Lt,Lt);Bt.rotateX(-Math.PI/2);let gt=Bt.attributes.position;for(let At=0;At<gt.count;At++){let Ht=gt.getX(At)+-550+550,$t=-gt.getZ(At)+-430+1100/2,I=U(Ht,$t,-.25);gt.setXYZ(At,I.x,I.y,I.z)}Bt.computeVertexNormals(),e(Bt,new Qe({map:Ut,roughness:1}),!1)}{let lt=k.map(L=>[U(L.x,L.y,.02),L.r*.97,1,L.q*.97,L.t]),rt=new ji(1,28);rt.rotateX(-Math.PI/2),c(rt,n("#56696b",{roughness:.12,metalness:.55}),lt)}{let rt=4.452173913043478,L=r(1024,1024,(X,It)=>{let Nt=(Ft,Mt)=>[(Ft+115)*rt,It-(Mt+34)*rt],re=(Ft,Mt,Wt,qt)=>{X.beginPath(),X.arc(...Nt(Ft,Mt),Wt*rt,0,7),X.fillStyle=qt,X.fill()},ie=(Ft,Mt,Wt)=>{X.strokeStyle=Mt,X.lineWidth=Wt*rt,X.lineCap=X.lineJoin="round",X.beginPath(),Ft.forEach((qt,ae)=>X[ae?"lineTo":"moveTo"](...Nt(...qt))),X.stroke()},yt="#a08c6e",Rt="#5b7932",fe=11,H=()=>(fe=fe*16807%2147483647)/2147483647;X.clearRect(0,0,It,It),X.save(),X.beginPath();for(let[Ft,Mt]of[[0,-6],[104,98],[104,180],[-104,180],[-104,98]].entries())X[Ft?"lineTo":"moveTo"](...Nt(...Mt));X.closePath(),X.clip(),re(0,60.5,91,yt),X.restore(),re(0,0,13,yt),X.save(),X.beginPath();for(let[Ft,Mt]of[[0,5],[63.6-5,63.6],[0,2*63.6-5],[5-63.6,63.6]].entries())X[Ft?"lineTo":"moveTo"](...Nt(...Mt));X.closePath(),X.fillStyle=Rt,X.fill(),X.clip();for(let Ft of[[0,0],[63.6,63.6],[0,2*63.6],[-63.6,63.6]])re(...Ft,13,yt);X.restore(),re(0,60.5,9,yt),X.globalCompositeOperation="source-atop";for(let Ft=0;Ft<15e3;Ft++)X.fillStyle=["#c0ad8c","#7f6d52","#6f8a40","#4d6a2c"][Ft%4],X.globalAlpha=.1+H()*.16,X.fillRect(H()*It,H()*It,1+H()*4,1+H()*3);X.globalAlpha=1,X.globalCompositeOperation="source-over";for(let Ft of[-1,1])ie([[Ft*4.5,4.5],[Ft*90,90]],"#f4f1e6",.6),X.strokeStyle="#f4f1e6",X.lineWidth=.4*rt,X.strokeRect(...Nt(Ft>0?1.4:-5.4,3),4*rt,6*rt)});L.anisotropy=8;let Ut=(X,It,Nt)=>Ln(...P(X,It),Nt),Lt=e(s([[Ut(-115,-34,-.12),Ut(115,-34,-.12),Ut(115,196,-.12),Ut(-115,196,-.12)]],()=>[0,0,1,1]),new Qe({map:L,roughness:1,transparent:!0,side:Ue,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),!1);Lt.renderOrder=-1;let Bt=n("#f6f4ee"),gt=(X,It)=>-Math.atan2(It.z-X.z,It.x-X.x),At=gt(Ut(0,0,0),Ut(9,9,0));for(let X of[[63.6,63.6],[0,127.3],[-63.6,63.6]])h(Ut(...X,.1),1.4,.3,1.4,At,Bt);h(Ut(0,.7,-.02),1.4,.1,1.4,At-Math.PI/4,Bt),h(Ut(0,60.5,.35),2,.12,.5,At-Math.PI/4,Bt);let Ht=n("#c9c6bd"),$t=n("#8f7a5c"),I=[],S=(X,It,Nt,re)=>Ut(X*(It+Nt)*ei,(It-Nt)*ei,re);for(let X of[-1,1]){let It=gt(S(X,0,0,0),S(X,9,0,0));h(S(X,54,29,0),33,.5,8,It,Ht),h(S(X,54,31,1.75),27,.2,1.3,It,$t),h(S(X,54,31.8,2.75),27,.8,.16,It,$t);for(let Nt of[-12,-4,4,12])I.push([S(X,54+Nt,31.2,1.1),.2,1.6,1,It])}c(d,g,I),f([[-19,3],[-9,-14],[9,-14],[19,3]].map(X=>Ut(...X,0)),14,g,.2);for(let X of j)f(X.map(It=>Ln(...It)),6,g,.32)}f(T(ni+.3).map(lt=>Ln(...lt)),4,g,.17);let C=(lt,rt)=>lt>0?28-(rt-1)*.015:25.4-(rt-1)*.1;for(let[lt,rt,L]of[[1,21,45],[-1,24,48]]){let Ut=Lt=>l(lt,Lt,C(lt,Lt));f([Ln(...t(ni+.3,45*lt)),Ut(ni),Ut(L)],4,g,.17),f([Ut(rt),Ut(6)],5,g,.17)}c(new Ge(1,1,1,8),n("#f0eee4",{emissive:"#55534c",emissiveIntensity:.4}),[-1,1].map(lt=>[Ln(...t(ni+.6,45*lt),9),.2,18,.2]));{let lt=["#f1efe6","#d79a2b","#f1efe6","#2f55a5","#b33a30","#e9e2c8","#2c6a45","#f1efe6","#d9b23c"],rt=lt.map(()=>[]),L=96;lt.forEach((Ut,Lt)=>{L+=9.6;let Bt=C(-1,L)-.35,gt=l(-1,L,Bt,2.1);h(gt,8,3.1,.18,Math.PI*.75,n(Ut,{roughness:.6}),!1);for(let At=0;At<2;At++)rt[Lt].push([l(-1,L,Bt-.13,2.6-At*.95),At?4.2:6,.34,.06,Math.PI*.75])}),c(d,n("#39424d"),rt.filter((Ut,Lt)=>["#f1efe6","#e9e2c8","#d9b23c","#d79a2b"].includes(lt[Lt])).flat()),c(d,n("#efece0"),rt.filter((Ut,Lt)=>["#2f55a5","#b33a30","#2c6a45"].includes(lt[Lt])).flat())}{let rt=[[-26.4*ei,-24.4*ei],[-10.5,-22.8],[.5,-25.2],[11.5,-24],[29*ei,-27*ei]],L=14,Ut=(Bt,gt,At,Ht=0)=>Ln(Un(rt[Bt][0],rt[Bt+1][0],gt),Un(rt[Bt][1],rt[Bt+1][1],gt)+Ht,At),Lt=[];f(rt.map(Bt=>Ln(...Bt)),L,g,.2),f(rt.map(Bt=>Ln(Bt[0],Bt[1])),7,g,.14);for(let Bt=0;Bt<4;Bt++){Lt.push([Ut(Bt,0,L),Ut(Bt,1,L),Ut(Bt,1,L+3.2,3.6),Ut(Bt,0,L+3.2,3.6)]);let gt=Ut(Bt,0,.75,.15),At=Ut(Bt,1,.75,.15),Ht=gt.clone().lerp(At,.5);h(Ht,gt.distanceTo(At),1.5,.2,-Math.atan2(At.z-gt.z,At.x-gt.x),n("#7d8a78"))}e(s(Lt,()=>[0,0,4,1.6]),u,!1,!1)}let w=(()=>{let lt=r(256,64,(rt,L,Ut)=>{rt.fillStyle="#c3c7c4",rt.fillRect(0,0,L,Ut);for(let Lt=0;Lt<L;Lt+=8)rt.fillStyle="rgba(255,255,255,.35)",rt.fillRect(Lt,0,2,Ut),rt.fillStyle="rgba(40,48,50,.28)",rt.fillRect(Lt+4,0,2,Ut);for(let Lt=0;Lt<26;Lt++)rt.fillStyle=`rgba(120,84,52,${o()*.16})`,rt.fillRect(o()*L,o()*Ut,6+o()*22,2+o()*5)});return lt.wrapS=In,new Qe({map:lt,side:Ue,roughness:.55,metalness:.35})})();for(let[lt,rt,L,Ut]of[[1,21,45,27.4],[-1,24,48,21.6]]){let Lt=Ut+8.6,Bt=Math.PI/2-lt*Math.PI/4,gt=(It,Nt,re)=>l(lt,It,Nt,re),At=(It,Nt,re,ie,yt,Rt)=>[gt(It,re,yt),gt(Nt,ie,yt),gt(Nt,ie,Rt),gt(It,re,Rt)],Ht=L-rt,$t=(rt+L)/2;e(s([At(rt,L,Lt,Lt,0,6.9)],()=>[0,0,Ht/3,2.3]),u,!1,!1),e(s([At(rt,rt,Ut,Lt,0,7.4),At(L,L,Ut,Lt,0,7.4)],()=>[0,0,2.9,2.4]),u,!1,!1),e(s([At(rt,L-5,Ut,Ut,0,6),At(rt,L,Ut,Ut,6,7.7)],It=>It?[0,0,Ht/3,.55]:[0,0,Ht/3-1.2,2]),u,!1,!1);let I=[],S=4;for(let It=0;It<=S;It++)for(let[Nt,re]of[[Ut,7.8],[Lt,7]])I.push([gt(It===3&&Nt===Ut?L-5:Un(rt,L,It/S),Nt,re/2),.16,re,.16]);c(new Ge(1,1,1,7),g,I),c(d,g,[[gt($t,Ut,6),Ht,.16,.16,Bt],[gt($t,Ut,7.7),Ht,.18,.18,Bt],[gt($t,Lt,6.95),Ht,.18,.18,Bt],[gt($t,Lt,3.4),Ht,.13,.13,Bt],[gt(rt,(Ut+Lt)/2,3.4),.13,.13,8.6,Bt],[gt(L,(Ut+Lt)/2,3.4),.13,.13,8.6,Bt]]),e(s([[gt(rt-.9,Ut-1.4,8.15),gt(L+.9,Ut-1.4,8.15),gt(L+.9,Lt+.9,6.95),gt(rt-.9,Lt+.9,6.95)]],()=>[0,0,3,1]),w,!0),c(d,n("#9aa09e"),[[gt($t,Ut-1.4,8.05),Ht+1.8,.3,.12,Bt]]),h(gt($t,Lt-1.5,1.65),Ht-2,.22,1.15,Bt,n("#8c7458")),c(d,g,[-.4,-.13,.13,.4].map(It=>[gt($t+It*(Ht-2),Lt-1.5,.8),.2,1.6,.9,Bt])),h(gt($t,(Ut+Lt)/2,.06),Ht,.12,8.6,Bt,n("#aaa79d"),!1);let X=e(new Ge(.75,.75,1.7,14),n("#e4631f",{roughness:.45}),!0);X.position.copy(gt(rt+2,Lt-1.4,2.65)),e(new Ge(.8,.8,.25,14),n("#f2f2ee"),!1).position.copy(X.position).setY(3.6);for(let It=0;It<6;It++){let Nt=e(new Ge(.09,.12,2.6,6),n(["#b9bec2","#2c3f86","#8f2a2a"][It%3],{metalness:.5,roughness:.35}),!1);Nt.position.copy(gt(rt+1+It*.5,Ut+.35,1.3)),Nt.rotation.z=.12*lt}}{let Lt=Mt=>(Mt&&m.push(Mt),Mt),Bt=(Mt,Wt,qt,ae,be,ne,ze)=>Lt(h(Ln(Mt,Wt,qt),ae,be,ne,0,ze)),gt=(Mt,Wt,qt)=>Ln(-1+Mt,-36+Wt,qt),At=D("#f1f1ec",{roughness:.6}),Ht=n("#4f6fae",{roughness:.8}),$t=n("#8a7660"),I=(()=>{let Mt=r(256,256,(Wt,qt,ae)=>{Wt.fillStyle="#2c3a72",Wt.fillRect(0,0,qt,ae);for(let be=0;be<ae;be+=16)Wt.fillStyle="rgba(0,0,12,.4)",Wt.fillRect(0,be,qt,2.6),Wt.fillStyle="rgba(255,255,255,.06)",Wt.fillRect(0,be+3,qt,3)});return new Qe({map:Mt,roughness:.75,side:Ue})})();Bt(-1,-36,.5,20,1,11,n("#8b8a86")),Bt(-1,-36,4.4,19,7.4,6.4,Ht),Bt(-1,-36,8.2,19.5,.4,10.7,n("#1c2446"));let S=(Mt,Wt,qt,ae,be,ne)=>{let ze=(Ee,ye,qe)=>{let yn=e(Ee,n(ye),!0);yn.position.copy(gt(Mt,Wt,qe)),Lt(yn)};ze(new Ge(.62,.78,1.9,12),ae,qt),ze(new Tn(.52,14,10),be,qt+1.45),ze(new Tn(.56,14,8,0,6.3,0,1.45),ne,qt+1.55)};for(let Mt of[1,-1]){let Wt=(qt,ae,be)=>gt(Mt*qt,Mt*ae,be);for(let qt of[-1,1])Bt(-1+qt*7.2,-36+Mt*5.2-Mt*1,4.4,4.6,7.4,2,Ht);Bt(-1,-36+Mt*5.2-Mt*1,1.95,10,2.5,2,Ht),Bt(-1,-36+Mt*5.2-Mt*1,7.5,10,1.2,2,Ht),Bt(-1,-36+Mt*5.2-Mt*1.85,5,9.8,3.8,.1,new tn({color:"#c99a5a"}));{let qt=["#d8412f","#f0c43a","#3a6fc0","#e8e4d6","#4d9a4f","#e07b2c"],ae=qt.map(()=>[]);for(let be of[4.4,5.9]){Bt(-1,-36+Mt*5.2-Mt*1.6,be-.1,9.6,.12,.5,n("#7a5a38"));for(let ne=-4.5;ne<=4.5;ne+=.62)ae[Math.floor(o()*6)].push([Wt(ne,5.2-1.55,be+.42),.46,.7+o()*.25,.3])}ae.forEach((be,ne)=>Lt(c(d,new tn({color:new ke(qt[ne]).multiplyScalar(.75)}),be)))}Bt(-1,-36+Mt*5.2+Mt*.5,3.25,11,.25,2,n("#d9d4c4")),Lt(e(s([[Wt(-5,5.2+.1,6.95),Wt(5,5.2+.1,6.95),Wt(5,5.2+3.6,7.7),Wt(-5,5.2+3.6,7.7)]]),D("#5b7cbc"),!0)),Bt(-1,-36+Mt*5.2+Mt*.15,5,.001,.001,.001,At);for(let qt of[-1,1])Bt(-1+qt*5.1,-36+Mt*5.2+Mt*.05,5,.3,4,.2,At);Bt(-1,-36+Mt*5.2+Mt*.05,7,10.4,.3,.2,At),S(Mt*2.2,Mt*(5.2-.9),4.2,Mt>0?"#3c6e47":"#e9e6dc","#c08a66",Mt>0?"#3c6e47":"#b3262c")}{let Mt=(qt,ae,be)=>gt(-qt,-ae,be),Wt=r(256,256,(qt,ae,be)=>{qt.fillStyle="#f3f0e4",qt.fillRect(0,0,ae,be),qt.fillStyle="#2c3a72",qt.fillRect(20,16,ae-40,30),qt.fillStyle="#55585c";for(let ne=0;ne<7;ne++)qt.fillRect(24,66+ne*26,90+o()*46,9),qt.fillRect(200,66+ne*26,34,9)});Lt(e(s([[Mt(-8.9,5.2+.1,2.8),Mt(-5.9,5.2+.1,2.8),Mt(-5.9,5.2+.1,6.4),Mt(-8.9,5.2+.1,6.4)]]),new Qe({map:Wt}),!1))}let X=8.3,It=19,Nt=17.4,re=[[gt(-9.6,5.2,X),gt(9.6,5.2,X),gt(9.6,5.2,It),gt(-9.6,5.2,It)],[gt(9.6,-5.2,X),gt(-9.6,-5.2,X),gt(-9.6,-5.2,Nt),gt(9.6,-5.2,Nt)],...[-1,1].map(Mt=>[gt(Mt*9.6,-5.2,X),gt(Mt*9.6,5.2,X),gt(Mt*9.6,5.2,It),gt(Mt*9.6,-5.2,Nt)])];Lt(e(s(re,Mt=>Mt<2?[0,0,1.4,1]:[0,0,.8,1]),I,!0));let ie=(Mt,Wt,qt)=>gt(Mt,Wt,qt+(Wt+5.2)/(2*5.2)*(It-Nt)+Nt),yt=9.6+.9,Rt=5.2+1.4,Qt=-5.2-3.4;Lt(e(s([[ie(-yt,Rt,.95),ie(yt,Rt,.95),ie(yt,Qt,.95),ie(-yt,Qt,.95)]]),D("#4a4d50"),!0)),Lt(e(s([[ie(-yt,Rt,-.35),ie(yt,Rt,-.35),ie(yt,Rt,.95),ie(-yt,Rt,.95)],[ie(-yt,Qt,-.1),ie(yt,Qt,-.1),ie(yt,Qt,.95),ie(-yt,Qt,.95)],...[-1,1].map(Mt=>[ie(Mt*yt,Qt,-.1),ie(Mt*yt,Rt,-.35),ie(Mt*yt,Rt,.95),ie(Mt*yt,Qt,.95)]),[ie(-yt,Rt,-.1),ie(yt,Rt,-.1),ie(yt,Qt,-.1),ie(-yt,Qt,-.1)]]),At,!0));{let Mt=r(1024,200,(Wt,qt,ae)=>{Wt.fillStyle="#f6f4ec",Wt.fillRect(0,0,qt,ae),Wt.strokeStyle="#b3262c",Wt.lineWidth=10,Wt.strokeRect(14,14,qt-28,ae-28),Wt.textAlign="center",Wt.textBaseline="middle",Wt.fillStyle="#1f2f78",Wt.font="bold 104px Arial,sans-serif",Wt.fillText("1995 DISTRICT 3 CHAMPS",qt/2,ae/2+5,qt-92)});Mt.anisotropy=16,Bt(-1,-36+5.2+.3,10.75,14.6,2.95,.2,At),Lt(e(s([[gt(-7.2,5.2+.42,9.35),gt(7.2,5.2+.42,9.35),gt(7.2,5.2+.42,12.15),gt(-7.2,5.2+.42,12.15)]],()=>[1,0,0,1]),new tn({map:Mt,side:Ue,color:"#e4e4e0"}),!1))}for(let Mt of[-1,1])Bt(-1+Mt*3.75,-36+5.2+.1,15.4,6.6,4.2,.2,n("#141a26")),Lt(e(s([[gt(Mt*3.75-3.3,5.2+.2,17.5),gt(Mt*3.75+3.3,5.2+.2,17.5),gt(Mt*3.75+3.3,5.2+3,18.3),gt(Mt*3.75-3.3,5.2+3,18.3)]]),D("#24305f"),!0)),Bt(-1+Mt*7.15,-36+5.2+.2,15.4,.25,4.5,.3,At),Bt(-1+Mt*9.45,-36+5.2+.1,13.6,.3,10.4,.3,At),Bt(-1+Mt*3.75,-36+5.2+.22,13.2,6.8,.25,.5,At);Bt(-1,-36+5.2+.22,15.4,.55,4.8,.35,At);for(let[Mt,Wt,qt]of[[-4.9,"#d9d3c2","#c98f6b"],[2.7,"#a83232","#8d5a3c"]])S(Mt,5.2+.3,14.3,Wt,qt,"#24335f"),Bt(-1+Mt+.95,-36+5.2+.55,13.9,.1,1.1,.1,n("#1c1f24")),Bt(-1+Mt+.95,-36+5.2+.55,14.5,.3,.34,.3,n("#1c1f24"));let fe=-9.6-2.7,H=[],Ft=(Mt,Wt,qt,ae,be,ne)=>H.push([gt(Mt,Wt,qt),ae,be,ne,0]);Ft(fe,2.2,8.4,5.2,.35,6.2);for(let Mt of[fe-2.4,fe+2.4])for(let Wt of[5,-.7])Ft(Mt,Wt,4.2,.4,8.4,.4);for(let[Mt,Wt,qt,ae]of[[fe,5.1,5.2,.25],[fe-2.5,2.2,.25,6]]){Ft(Mt,Wt,11.7,qt,.3,ae),Ft(Mt,Wt,9.2,qt,.2,ae);for(let be=0;be<=8;be++)Ft(Mt+(qt>1?(be/8-.5)*qt:0),Wt+(ae>1?(be/8-.5)*ae:0),10.2,.16,3,.16)}for(let Mt=0;Mt<11;Mt++){let Wt=-1-Mt*.98,qt=8.4-(Mt+1)*.7636;Ft(fe,Wt,qt+.1,4.2,.2,1.1),Ft(fe-2.2,Wt,qt+1.75,.16,3.4,.16),Ft(fe+2.2,Wt,qt+1.75,.16,3.4,.16)}Lt(c(d,$t,H))}let F=(lt,rt,L,Ut,Lt="#a08c70")=>{let Bt=[],gt=[];for(let At=0;At<6;At++){Bt.push([lt(0,At*2.3,1.2+At*1.2),L,.25,1.3,rt],[lt(0,At*2.3-1.15,.55+At*1.2),L,.2,.9,rt]);for(let Ht of[-L/2+.4,0,L/2-.4]){let $t=1.2+At*1.2;gt.push([lt(Ht,At*2.3,$t/2),.22,$t,.22,rt])}for(let Ht=1.2-L/2;Ht<L/2;Ht+=2.1)o()<Ut&&a.push(lt(Ht,At*2.3,1.3+At*1.2))}c(d,n(Lt,Lt[1]==="b"?{metalness:.4,roughness:.4}:{}),Bt),c(d,n("#6f7678",{metalness:.3}),gt)};for(let[lt,rt,L]of[[-19,26,.62]])F((Ut,Lt,Bt)=>{let[gt,At]=t(ni+9+Lt,lt);return Ln(gt+Ut*Math.cos(lt*bi),At-Ut*Math.sin(lt*bi),Bt)},-lt*bi,rt,L,"#b9bec2");for(let lt=84;lt<150;lt+=6+o()*9)a.push(l(1,lt,C(1,lt)+3+o()*3));for(let lt=80;lt<175;lt+=7+o()*10)a.push(l(-1,lt,C(-1,lt)+3+o()*2));for(let lt of[-9,-7.6,-3,1.2,2.4,-31,-32.5])a.push(Ln(...t(ni+4+o()*3,lt)));for(let[lt,rt]of[[-4.2,-45.2],[.6,-44.8],[2.4,-48.6],[6.5,-50.4],[-1.5,-49.5]])a.push(Ln(lt,rt));{let[lt,rt]=t(ni+15,4),L=[];for(let Ut=0;Ut<16;Ut++){let Lt=Ut/16*6.283;L.push([Ln(lt+Math.cos(Lt)*9,rt+Math.sin(Lt)*7,.5),2.6,1.8,2,o()*3])}c(new Oi(.6,0),n("#8b8984",{flatShading:!0}),L),c(new Cs(1,1),n("#3c5a2e",{flatShading:!0}),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([Ut,Lt,Bt])=>[Ln(lt+Ut,rt+Lt,Bt*.6),Bt,Bt,Bt]))}b(...t(ni+7,1),32);{let lt=n("#20272e",{roughness:.25,metalness:.4}),rt=n("#17181a"),L=[],Ut=[],Lt=(gt,At,Ht,$t,I)=>[...ot(gt,At),Ht,$t,I],Bt=(gt,At,Ht,$t)=>[...t(ni+20,gt),At,Ht,Math.PI-gt*bi+$t];for(let[gt,At,Ht,$t,I]of[Bt(-4.4,"#8f2f2c",0,.06),Bt(-7.3,"#d9dad6",1,-.05),Bt(-11.4,"#2f4f7d",0,.1),Bt(-27.2,"#9aa3a3",1,-.08),Bt(-30.2,"#5f4a34",2,.07),Lt(243,-196,"#7c2430",0,.86),Lt(243,-208,"#c8bfa6",1,.74),Lt(242,-232,"#2d5a47",2,.8),Lt(243,-243,"#3b4a66",0,.7),Lt(243,-268,"#b8bcc0",0,.83),Lt(118,-310,"#6d2f3a",1,-.7),Lt(131,-309,"#41618c",0,-.86),Lt(168,-310,"#d6d2c4",2,-.76),Lt(204,-311,"#7a6a50",0,-.82),Lt(216,-310,"#2c2f35",1,-.72)]){let S=(Rt,Qt,fe,H,Ft,Mt,Wt)=>h(Ln(gt+Rt*Math.cos(I)-Qt*Math.sin(-I)*-1,At+Rt*Math.sin(-I)*-1*-1+Qt*Math.cos(I),fe),H,Ft,Mt,I,Wt),X=n(Ht,{roughness:.35,metalness:.25}),[It,Nt,re,ie,yt]=[[15.4,1.7,7.4,-.7,1.9],[15.8,1.9,10.4,-2.4,1.9],[15.6,2.9,12.4,-1.2,2.3]][$t];S(0,0,1+yt/2,5.6,yt,It,X),S(0,ie,1+yt+Nt/2,5,Nt,re,lt),S(0,ie,1+yt+Nt,4.9,.22,re-($t?.7:2.2),X);for(let Rt of[-1,1])for(let Qt of[-It*.31,It*.31]){let fe=Ln(gt+Rt*2.6*Math.cos(I)+Qt*Math.sin(-I),At+Rt*2.6*Math.sin(I)+Qt*Math.cos(I),1.05);L.push([fe,.5,2.1,2.1,I])}}c(d,rt,L)}let G=r(256,512,(lt,rt,L)=>{lt.clearRect(0,0,rt,L);let Ut=(Lt,Bt,gt,At,Ht,$t)=>{let I=Lt+Math.sin(gt)*At,S=Bt-Math.cos(gt)*At;lt.strokeStyle=$t>2?"#a7a096":"#8d867c",lt.lineWidth=Math.max(1.6,Ht),lt.lineCap="round",lt.beginPath(),lt.moveTo(Lt,Bt),lt.lineTo(I,S),lt.stroke(),$t&&(Ut(I,S,gt*.5+(o()-.5)*.4,At*.74,Ht*.66,$t-1),o()<.85&&Ut(Un(Lt,I,.7),Un(Bt,S,.7),gt+(o()<.5?-1:1)*(.8+o()*.5),At*.42,Ht*.4,$t>2?1:0))};Ut(rt/2,L,0,L*.3,13,4)}),pt=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],ht=["#12221a","#1a3023","#24402c","#315538","#42684a"],it=new Pn(1,1).rotateX(-Math.PI/2),wt=(lt,rt)=>new tn({map:lt,alphaTest:.4,side:Ue,color:rt}),at=[ir(r,o,pt),ir(r,o,ht,.5)],mt=[Jr(r,o,0),Jr(r,o,1),Jr(r,o,2),nr(r,o,1),nr(r,o,0),G,nr(r,o,1)].map((lt,rt)=>({l:[],up:rt<3?.6:.5,top:rt===5?null:wt(at[rt<3?0:1],"#d6dccd"),m:wt(lt,rt===5?"#cfccc4":rt>2?"#d3dcd2":"#dadfcf")})),q=(lt,rt,L,Ut)=>[[0,0],[Ut,0],[-Ut,0],[0,Ut],[0,-Ut]].some(([Lt,Bt])=>fa(lt,rt+Lt,L+Bt)),Dt=(lt,rt,L=1)=>k.some(Ut=>Math.hypot(lt-Ut.x,rt-Ut.y)<Ut.r*L),Tt=(lt,rt,L)=>st.slice(0,-1).some((Ut,Lt)=>{let Bt=st[Lt+1],gt=Os(((lt-Ut[0])*(Bt[0]-Ut[0])+(rt-Ut[1])*(Bt[1]-Ut[1]))/((Bt[0]-Ut[0])**2+(Bt[1]-Ut[1])**2),0,1);return Math.hypot(lt-Un(Ut[0],Bt[0],gt),rt-Un(Ut[1],Bt[1],gt))<L}),Zt=(lt,rt)=>{let L=Math.hypot(lt,rt),Ut=Math.atan2(lt,rt)/bi,Lt=p(1,lt,rt),Bt=v(1,lt,rt),gt=p(-1,lt,rt),At=v(-1,lt,rt);return L<47||Math.abs(Ut)<=45&&L<ni+(Ut>6?27:Ut<-30?13:15)||Bt>-3&&Lt>-40&&Lt<ni+12&&Bt<(Lt<60?35:Lt<84?46:58)||At>-3&&gt>-34&&gt<ni+8&&At<(gt>40&&gt<86?40:27)||q(xt,lt,rt,8)||ft.some((Ht,$t)=>$t&&Math.hypot(lt-Un(Ht[0],ft[$t-1][0],.5),rt-Un(Ht[1],ft[$t-1][1],.5))<36)||q(Pt,lt,rt,4)||q(_t,lt,rt,3)||Tt(lt,rt,17)?!0:Math.abs(lt)<22&&rt<-26&&rt>-52},Jt=(lt,rt,L,Ut)=>{let Lt=L*[.76,.72,.7,.48,.45,.5,.54][Ut];mt[Ut].l.push([U(lt,rt,-.6),Lt,L,Lt,o()*6])};for(let lt=-480;lt<470;lt+=12)for(let rt=-400;rt<500;rt+=12){let L=lt+o()*10,Ut=rt+o()*10;if(Math.hypot(L,Ut-60)>440||Zt(L,Ut))continue;let Lt=v(-1,L,Ut),Bt=p(-1,L,Ut),gt=Lt>86&&Lt<235&&Bt>-40&&Bt<215,At=[[26,0],[-26,0],[0,26],[0,-26]].some(([I,S])=>Zt(L+I,Ut+S));if(Dt(L,Ut,1.12)||o()>(At?.98:gt?.5:.6))continue;if(gt&&o()<.3){Jt(L,Ut,26+o()*22,5);continue}let Ht=Math.sin(L*.021+1.3)+Math.cos(Ut*.026-.4),$t=o()<Os(.58+Ht*.24,.22,.9);Jt(L,Ut,($t?84:58)*(.76+o()*.42)*(gt?.74:1),$t?[3,4,6][Math.floor(o()*3)]:Math.floor(o()*3))}{let lt=77,rt=()=>(lt=lt*16807%2147483647)/2147483647;for(let L=-8;L>-190;L-=13)for(let Ut=-14;Ut<175;Ut+=13){let Lt=L-rt()*9,Bt=Ut+rt()*9,gt=(-Lt-Bt)*ei,At=(Bt-Lt)*ei,[Ht,$t]=P(Lt,Bt);if(gt<(At<92?46:24)||[[6,0],[-6,0],[0,6],[0,-6]].some(([Nt,re])=>!fa(Vt,Ht+Nt,$t+re))||rt()>.8)continue;let I=rt()<.7,S=(I?66:50)*(.74+rt()*.44),X=I?[3,4,6][Math.floor(rt()*3)]:Math.floor(rt()*3),It=S*[.76,.72,.7,.48,.45,.5,.54][X];mt[X].l.push([Ln(Ht,$t,-.6),It,S,It,rt()*6])}}let he=au([[Ln(0,-106,47),Ln(0,66)],[Ln(0,-62,31),Ln(0,105)]],ni);for(let lt of mt){lt.l.sort((L,Ut)=>L[0].lengthSq()-Ut[0].lengthSq());let rt=he(lt.l);for(let[L,Ut,Lt]of[[R,lt.m,lt.l],...lt.top?[[it,lt.top,lt.l.map(([Bt,gt,At,Ht,$t])=>[Bt.clone().setY(Bt.y+At*lt.up),gt*.96,1,Ht*.96,$t])]]:[]]){let Bt=c(L,Ut,Lt);Bt&&(Bt.renderOrder=1,Bt.frustumCulled=!1,_.push({m:Bt,hide:L===it?gt=>gt&&gt.E.y>95?rt(gt):Lt.map(()=>!0):rt,at:Lt.map(gt=>gt[0]),was:Lt.map((gt,At)=>{let Ht=new He;return Bt.getMatrixAt(At,Ht),Ht})}))}}{let lt=r(4096,256,(L,Ut,Lt)=>{L.clearRect(0,0,Ut,Lt);for(let[Bt,gt,At]of[[120,.94,.42],[190,.74,.16]]){for(let Ht=0;Ht<Bt;Ht++){let $t=o()<.55?o()<.5?3:6:Math.floor(o()*3),I=$t>2?.23:.37,S=Lt*gt*($t>2?.82:.62)*(.82+o()*.38),X=o()*Ut;L.drawImage(mt[$t].m.map.image,X-S*I,Lt-S,S*I*2,S)}L.globalCompositeOperation="source-atop",L.fillStyle=`rgba(150,164,160,${At})`,L.fillRect(0,0,Ut,Lt),L.globalCompositeOperation="source-over"}});lt.wrapS=In,lt.repeat.x=2;let rt=new Oe(new Ge(470,470,82,72,1,!0),new tn({map:lt,side:En,transparent:!0,alphaTest:.3}));rt.position.copy(Ln(0,60,36)),i.add(rt)}{let lt=["#22331b","#314624","#425b2f","#55703b","#6a8649"],rt=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],L=(At,Ht,$t)=>r(256,128,(I,S,X)=>{I.clearRect(0,0,S,X);for(let It=0;It<Ht;It++){let Nt=o()*2-1,re=S/2+Nt*S*.48,ie=X*(.06+.8*Math.abs(Nt)**2.6+.1*Math.sin(Nt*9+1)*(1-Nt*Nt)+o()*$t),yt=Un(ie,X,o()),Rt=.86-(yt-ie)/(X-ie)*.8+(o()-.5)*.45;I.fillStyle=At[Os(Math.floor(Rt*5),0,4)],I.fillRect(re,yt,1.6+o()*3.4,1.4+o()*2.6)}}),Ut=r(256,256,(At,Ht,$t)=>{At.clearRect(0,0,Ht,$t);for(let I=0;I<90;I++){let S=Ht*(.12+o()*.76),X=$t*(.55+o()*.4),It=(o()-.5)*26;At.strokeStyle=["#5f7440","#76834a","#4c6032","#8a875a"][Math.floor(o()*4)],At.lineWidth=1.4+o()*1.6,At.beginPath(),At.moveTo(S,$t),At.quadraticCurveTo(S+It*.2,$t-X*.6,S+It,$t-X),At.stroke(),I%9===0&&(At.strokeStyle="#5d4029",At.lineWidth=6,At.lineCap="round",At.beginPath(),At.moveTo(S+It,$t-X+4),At.lineTo(S+It*.94,$t-X+28),At.stroke())}}),Lt=[],Bt=[],gt=[];for(let At=-330;At<330;At+=6)for(let Ht=-230;Ht<330;Ht+=6){let $t=At+o()*6,I=Ht+o()*6;if(Zt($t,I)||Dt($t,I,.95)||Math.hypot($t,I)<58)continue;let S=[[13,0],[-13,0],[0,13],[0,-13]].some(([It,Nt])=>Zt($t+It,I+Nt)),X=o();if(!(X>(S?.62:.3)))if(X>(S?.4:.1)){let It=1.5+o()*1.1,Nt=5+o()*5;Bt.push([U($t,I,-.15),Nt,It,Nt,o()*6])}else{let It=2.6+o()*2.8,Nt=It*(1.7+o()*.8);Lt.push([U($t,I,-.2),Nt,It,Nt,o()*6])}}for(let At of k)for(let Ht=0;Ht<13;Ht++){let $t=o()*6.283,I=.9+o()*.3,S=Math.cos($t)*At.r*I,X=Math.sin($t)*At.q*I*1.15,It=3.4+o()*2;gt.push([U(At.x+S*Math.cos(-At.t)-X*Math.sin(-At.t),At.y+S*Math.sin(-At.t)+X*Math.cos(-At.t),-.2),It,It,It,o()*6])}for(let At of[Lt,Bt])for(let Ht=At.length;Ht--;)Math.hypot(At[Ht][0].x-K[0],-At[Ht][0].z-K[1])<7+At[Ht][1]/2&&At.splice(Ht,1);for(let[At,Ht,$t,I]of[[Lt,lt,2600,.1],[Bt,rt,1900,.3]]){c(R,wt(L(Ht,$t,I),"#d2d6c6"),At);let S=wt(ir(r,o,Ht,.34),"#d2d6c6");c(it,S,At.flatMap(([X,It,Nt,re,ie])=>[[X.clone().setY(X.y+Nt*.34),It*1.04,1,re*1.04,ie],[X.clone().setY(X.y+Nt*.84),It*.66,1,re*.66,ie+1]]))}c(R,wt(Ut,"#cfccba"),gt)}}function kd({poly:i,disc:t,F3:e,arcAt:n,g:s,P:r,k:o,pol:a,dirt:l}){let c="#4c6c2a",h=(u,g)=>{s.save(),i(u),s.clip(),g(),s.restore()},f=[[11.5,-23.7],[.5,-24.9],[-10.5,-22.5]];i([...n(-1),e(1,200,25),e(1,1,28),...f,e(-1,1,25.4),e(-1,200,5.5)],c),t(0,46,50,l);for(let u of[-1,1]){let g=u>0?27.6:21,d=u>0?47:50;i([e(u,0,-1),e(u,60,-1),e(u,68.5,2.2),e(u,66.6,4.2),e(u,d,g),e(u,0,u>0?28:25.2)],l)}h([e(1,40,0),e(1,40,28),e(1,1,28),...f,e(-1,1,25.4),e(-1,40,25),e(-1,40,0),[0,40]],()=>{t(0,0,13,l),t(0,-13,19.5,l)}),h([[0,0],a(60,45),[0,84.85],a(60,-45)],()=>{i([[0,3.1*Math.SQRT2],[(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2],[0,84.85-3.1*Math.SQRT2],[-(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2]],"#4f702c")});for(let u of[-1,1])i([e(u,17,6.2),e(u,17,12.2),e(u,50,12.2),e(u,50,6.2)],"#4d6e2b");for(let u of[a(60,45),[0,84.85],a(60,-45)])h(Array.from({length:72},(g,d)=>[Math.cos(d*5*bi)*50,46+Math.sin(d*5*bi)*50]),()=>h([e(1,-4,3.3),e(1,130,3.3),[0,180],e(-1,130,3.3),e(-1,-4,3.3)],()=>t(...u,11,l)));t(0,0,13,l),t(0,46,6.2,l)}var wv=Math.PI/180,Gd=Math.SQRT1_2,we=2,gn=(i,t,e=0)=>new nt(i,e,-t),h_=(i,t,e)=>Math.max(t,Math.min(e,i)),lu=(i,t,e)=>i+(t-i)*e,cu=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n},Cc=.168*we,ss=(i,t)=>{let e=(i-820)*Cc,n=(t-500)*Cc;return[e*-.2119+n*-.9773,e*-.9773+n*.2119]},Vd=(i,t)=>[820+(i*-.2119+t*-.9773)/Cc,500+(i*-.9773+t*.2119)/Cc],ii=(i,t,e)=>[i*(t+e)*Gd,(t-e)*Gd],Wn={[-1]:22,1:20},uu=[[17,-29],[-17,-30]],hu=[[620,40],[1320,350],[1300,655],[1140,655],[1120,965],[1240,975],[1400,1400],[1265,1490],[580,1025],[935,570],[910,440],[500,225]].map(i=>ss(...i));function Hd({poly:i,arcAt:t,disc:e,g:n,P:s,k:r,fence:o,pol:a}){let l=[ii(1,o(45),Wn[1]),ii(1,4,Wn[1]),...uu,ii(-1,4,Wn[-1]),ii(-1,o(-45),Wn[-1])];i([...t(-1.5),...l],"#a19c90"),n.save(),i([...t(-1.5),...l]),n.clip();let c=7,h=()=>(c=c*16807%2147483647)/2147483647;for(let f=0;f<60;f++){let[u,g]=a(h()*200,h()*100-50),d=(12+h()*34)*r,[v,p]=s(u,g),m=n.createRadialGradient(v,p,0,v,p,d),_=f%2?"120,112,98":"190,186,176";m.addColorStop(0,`rgba(${_},.2)`),m.addColorStop(1,`rgba(${_},0)`),n.fillStyle=m,n.fillRect(v-d,p-d,d*2,d*2)}e(0,0,13,"#aaa396"),e(0,62,6,"#aca598");for(let f of[a(100,45),[0,141.4],a(100,-45)])e(...f,7,"#aaa396");n.restore(),n.strokeStyle="#f4f1e8",n.lineWidth=Math.max(2.8,.5*r);for(let f of[-1,1])n.beginPath(),n.moveTo(...s(f*7.4,7.4)),n.lineTo(...s(...a(o(45*f),45*f))),n.stroke(),n.strokeRect(...s(f>0?2.1:-7.1,7),5*r,10.4*r)}function Wd({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,fence:a,people:l,by:c,many:h,put:f,run:u,link:g,pipe:d,yellow:v,box:p,later:m,woods:_,cross:R}){let b=(st,P={})=>n(st,{side:Ue,...P}),D=Array.from({length:31},(st,P)=>{let O=P*3-45;return t(a(O)+.4,O)}),E=[...D,ii(1,a(45),Wn[1]),ii(1,4,Wn[1]),...uu,ii(-1,4,Wn[-1]),ii(-1,a(-45),Wn[-1])];{let K=r(2048,2048,(T,C)=>{let w=C/1100,F=(mt,q)=>[(mt- -550)*w,C-(q- -560)*w],G=(mt,q,Dt=0)=>{if(T.beginPath(),mt.forEach((Tt,Zt)=>T[Zt?"lineTo":"moveTo"](...F(...Tt))),T.closePath(),T.fillStyle=q,T.fill(),Dt){T.strokeStyle=q,T.lineJoin="round";for(let[Tt,Zt]of[[1,.5],[2,.25]])T.globalAlpha=Zt,T.lineWidth=Dt*Tt*w,T.stroke();T.globalAlpha=1}},pt=(mt,q,Dt,Tt,Zt)=>{let Jt=Tt.map(Lt=>Lt[0]),he=Tt.map(Lt=>Lt[1]),lt=Math.min(...Jt),rt=Math.max(...Jt),L=Math.min(...he),Ut=Math.max(...he);for(let Lt=0;Lt<mt;Lt++){let Bt=lu(lt,rt,o()),gt=lu(L,Ut,o());if(!cu(Tt,Bt,gt))continue;let[At,Ht]=F(Bt,gt);T.globalAlpha=Dt*(.4+o()*.6),T.fillStyle=q[Math.floor(o()*q.length)],T.fillRect(At,Ht,(.6+o()*Zt)*w,(.6+o()*Zt*.7)*w)}T.globalAlpha=1},ht=[[-550,-560],[550,-560],[550,540],[-550,540]],it=[[700,-900],[2600,-900],[2600,640],[1330,640],[1330,340],[640,20]].map(mt=>ss(...mt)),wt=[[1322,600],[2700,560],[2700,2600],[1700,1750],[1480,1500],[1340,1e3]].map(mt=>ss(...mt)),at=[[355,-10],[560,-10],[640,70],[500,225],[395,120],[200,-420],[360,-470]].map(mt=>ss(...mt));G(ht,"#544a30"),pt(46e3,["#6a5a38","#3f3a22","#4d5a2c","#7a6540","#5d6a34"],.6,ht,4),G(it,"#56692f",6),pt(9e3,["#6b7c3a","#475a27","#7d7a48"],.4,it,3),G(wt,"#527030",5),pt(8e3,["#648540","#456127"],.35,wt,3),G([[430,960],[600,1010],[640,1180],[560,1340],[480,1250],[440,1080]].map(mt=>ss(...mt)),"#b0a384",6),G([...E.map(([mt,q])=>[mt*1.07,q*1.07+3])],"#9a906f",5),G(at,"#7d7a72",4),G(hu,"#958d7e",4),pt(12e3,["#bdb6a8","#6d6557","#847b6b","#a8a091"],.5,hu,1.8)});K.anisotropy=8;let j=new Pn(1100,1100);j.rotateX(-Math.PI/2),e(j,new Qe({map:K,roughness:1}),!1).position.copy(gn(-550+1100/2,-560+1100/2,-.25))}u(D.map(st=>gn(...st)),4*we,d,.3),u([gn(...D.at(-1)),gn(...ii(1,a(45),Wn[1])),gn(...ii(1,34,Wn[1]))],4*we,v,.6),u([gn(...D[0]),gn(...ii(-1,a(-45),Wn[-1])),gn(...ii(-1,34,Wn[-1]))],4*we,v,.6),u([ii(1,34,Wn[1]),ii(1,4,Wn[1]),...uu,ii(-1,4,Wn[-1]),ii(-1,34,Wn[-1])].map(st=>gn(...st)),8*we,d,.3);let x=n("#8f7a5c");for(let st of[-1,1]){let P=Math.PI/2-st*Math.PI/4,O=Wn[st]-4;f(c(st,58,O,1.5*we),14*we,.16*we,1.1*we,P,x),f(c(st,58,O+1.6,2.5*we),14*we,.9*we,.14*we,P,x),h(p,d,[-.42,0,.42].map(K=>[c(st,58+K*14*we,O,.75*we),.16*we,1.5*we,.9*we,P]))}{let O=(K,j,k)=>{e(K,n(j),!0).position.copy(gn(11,-10,k))};O(new Ge(1.5,1.7,.4,5),"#1b1d21",.2),O(new Ge(.22,.3,3.8,10),"#2b2e34",2.2),O(new Tn(.32,12,10),"#fbfbf6",4.4)}{let st=[],P=-Math.PI*.75,O=(K,j,k)=>c(-1,K,Wn[-1]+10+j,k);for(let K=0;K<3;K++){st.push([O(88,K*4.6,(1.2+K)*we),14*we,.16*we,1*we,P]);for(let j=-12;j<13;j+=5)o()<.7&&l.push(O(88+j,K*4.6,(1.3+K)*we))}h(p,n("#b9bec2",{metalness:.4,roughness:.4}),st);for(let[K,j,k]of[[828,716,"#2f62a8"],[800,742,"#2f62a8"],[625,925,"#dfe3e2"]]){let[T,C]=ss(K,j);f(gn(T,C,3.7*we),3.8*we,7.4*we,3.8*we,.7,n(k)),f(gn(T,C,7.7*we),4*we,.7*we,4*we,.7,n("#e9ecea"))}}{let[st,P]=ss(1238,800),O=.21,K=22*we,j=19*we,k=n("#1f5a3a",{roughness:.8}),T=n("#eef0ea",{roughness:.6}),C=G=>(m.push(G),G);C(f(gn(st,P,.15),34*we,.3,44*we,O,n("#a9a49a"),!1)),C(f(gn(st,P,4.5*we),K,9*we,j,O,k)),C(f(gn(st,P,9*we),K*1.1,.7*we,j*1.14,O,T));{let G=(it,wt,at)=>gn(st+it*Math.cos(O)+wt*Math.sin(O),P-it*Math.sin(O)*-1+wt*Math.cos(O),at),pt=K*.56,ht=j*.58;C(e(s([[G(-pt,ht,9.3*we),G(pt,ht,9.3*we),G(pt,0,13*we),G(-pt,0,13*we)],[G(-pt,0,13*we),G(pt,0,13*we),G(pt,-ht,9.3*we),G(-pt,-ht,9.3*we)]]),b("#6f7376"),!0))}let[w,F]=ss(1178,800);C(f(gn(w,F,5.4*we),10.4*we,4.4*we,.4,O,T)),C(f(gn(w,F,5.4*we),9.4*we,3.6*we,.8,O,n("#e8c47a",{emissive:"#7a5a20",emissiveIntensity:.4})));for(let[G,pt]of[[1182,706],[1230,706],[1160,770],[1156,866],[1156,912],[1190,938],[1246,938]]){let[ht,it]=ss(G,pt);C(f(gn(ht,it,2.4*we),6*we,.2*we,2.6*we,o()*3,n("#2f5fb8"))),C(f(gn(ht,it,1.2*we),5.4*we,.2*we,5*we,o()*3,n("#2a55a6")))}}{let st=n("#20272e",{roughness:.25,metalness:.4}),P=[];for(let[O,K,j,k,T]of[[1e3,590,.5,"#c9ccd0",0],[960,650,.5,"#7c2430",1],[905,720,.6,"#2b2e33",1],[720,985,.7,"#e9e9e4",0],[780,1070,2.3,"#36506e",1],[880,1140,2.3,"#a3a7aa",1],[1e3,1220,2.3,"#23262b",0],[860,250,2.6,"#5c6b52",1],[980,300,2.6,"#dfe0dc",1],[1110,380,2.6,"#8f2f2c",0]]){let[C,w]=ss(O,K),F=n(k,{roughness:.35,metalness:.25}),G=(pt,ht)=>gn(C-pt*Math.sin(j),w+pt*Math.cos(j),ht);f(G(0,1.9*we),6*we,1.8*we,15*we,j,F),f(G(-.8*we,(T?3.9:3.5)*we),5.3*we,(T?2.2:1.5)*we,(T?10:7.5)*we,j,st),f(G(-.8*we,(T?5.05:4.3)*we),5.2*we,.2*we,(T?9.4:5.8)*we,j,F);for(let pt of[-1,1])for(let ht of[-4.7,4.7]){let it=G(ht*we,1.1*we);it.x+=pt*2.8*we*Math.cos(j),it.z-=pt*2.8*we*Math.sin(j),P.push([it,.5*we,2.2*we,2.2*we,j])}}h(p,n("#17181a"),P)}for(let st=40;st<170;st+=14+o()*18)l.push(c(1,st,Wn[1]+6+o()*6));for(let[st,P]of[[-24,-44],[-9,-42],[8,-43],[30,-40]])l.push(gn(st,P));let A=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],Q=["#12221a","#1a3023","#24402c","#315538","#42684a"],U=new Pn(1,1).rotateX(-Math.PI/2),ot=(st,P)=>new tn({map:st,alphaTest:.4,side:Ue,color:P}),xt=[ir(r,o,A),ir(r,o,Q,.5)],ft=[.76,.72,.48,.45,.54],Pt=[Jr(r,o,0),Jr(r,o,2),nr(r,o,1),nr(r,o,0),nr(r,o,1)].map((st,P)=>({l:[],up:P<2?.6:.5,top:ot(xt[P<2?0:1],"#d6dccd"),m:ot(st,P>1?"#d3dcd2":"#dadfcf")})),ct=E.map(([st,P])=>{let O=Math.hypot(st,P)||1;return[st+st/O*9,P+P/O*9]}),vt=(st,P,O,K)=>[[0,0],[K,0],[-K,0],[0,K],[0,-K]].some(([j,k])=>cu(st,P+j,O+k)),_t=(st,P)=>{if(cu(ct,st,P)||vt(hu,st,P,10))return!0;let[O,K]=Vd(st,P);return O>1130&&K>330&&K<1500||O>1300&&K>-200||O>560&&O<1e3&&K>420&&K<1010&&st<0||K<240&&O>180+(K+470)*.3&&O<420+(K+470)*.42?!0:O>420&&O<660&&K>940&&K<1300};for(let st=-520;st<520;st+=17)for(let P=-540;P<520;P+=17){let O=st+o()*14,K=P+o()*14;if(Math.hypot(O,K-30)>500||_t(O,K))continue;let[j,k]=Vd(O,K),T=[[24,0],[-24,0],[0,24],[0,-24]].some(([ht,it])=>_t(O+ht,K+it)),C=k<260&&j>640;if(o()>(C?.28:T?.85:.6))continue;let w=o()<.6,F=(w?128:94)*(.76+o()*.46),G=w?2+Math.floor(o()*3):Math.floor(o()*2),pt=F*ft[G];Pt[G].l.push([gn(O,K,-1),pt,F,pt,o()*6])}let Vt=au([[gn(0,-106,47),gn(0,66)],[gn(0,-62,31),gn(0,105)]],200);for(let st of Pt){st.l.sort((O,K)=>O[0].lengthSq()-K[0].lengthSq());let P=Vt(st.l);for(let[O,K,j]of[[R,st.m,st.l],[U,st.top,st.l.map(([k,T,C,w,F])=>[k.clone().setY(k.y+C*st.up),T*.96,1,w*.96,F])]]){let k=h(O,K,j);k&&(k.renderOrder=1,k.frustumCulled=!1,_.push({m:k,hide:O===U?T=>T&&T.E.y>95?P(T):j.map(()=>!0):P,at:j.map(T=>T[0]),was:j.map((T,C)=>{let w=new He;return k.getMatrixAt(C,w),w})}))}}{let st=r(4096,256,(O,K,j)=>{O.clearRect(0,0,K,j);for(let[k,T,C]of[[110,.96,.4],[170,.78,.14]]){for(let w=0;w<k;w++){let F=o()<.6?2+Math.floor(o()*3):Math.floor(o()*2),G=F>1?.24:.37,pt=j*T*(F>1?.82:.64)*(.82+o()*.38),ht=o()*K;O.drawImage(Pt[F].m.map.image,ht-pt*G,j-pt,pt*G*2,pt)}O.globalCompositeOperation="source-atop",O.fillStyle=`rgba(150,164,160,${C})`,O.fillRect(0,0,K,j),O.globalCompositeOperation="source-over"}});st.wrapS=In,st.repeat.x=1;let P=new Oe(new Ge(530,530,150,72,1,!0),new tn({map:st,side:En,transparent:!0,alphaTest:.3}));P.position.copy(gn(0,0,70)),i.add(P)}{let st=["#22331b","#314624","#425b2f","#55703b","#6a8649"],P=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],O=(k,T,C)=>r(256,128,(w,F,G)=>{w.clearRect(0,0,F,G);for(let pt=0;pt<T;pt++){let ht=o()*2-1,it=F/2+ht*F*.48,wt=G*(.06+.8*Math.abs(ht)**2.6+.1*Math.sin(ht*9+1)*(1-ht*ht)+o()*C),at=lu(wt,G,o()),mt=.86-(at-wt)/(G-wt)*.8+(o()-.5)*.45;w.fillStyle=k[h_(Math.floor(mt*5),0,4)],w.fillRect(it,at,1.6+o()*3.4,1.4+o()*2.6)}}),K=[],j=[];for(let k=-340;k<340;k+=9)for(let T=-340;T<340;T+=9){let C=k+o()*9,w=T+o()*9;if(_t(C,w))continue;let F=[[16,0],[-16,0],[0,16],[0,-16]].some(([pt,ht])=>_t(C+pt,w+ht)),G=o();if(!(G>(F?.6:.26)))if(G>(F?.4:.1)){let pt=(1.5+o())*we,ht=(4+o()*4)*we;j.push([gn(C,w,-.3),ht,pt,ht,o()*6])}else{let pt=(2.4+o()*2.4)*we,ht=pt*(1.6+o()*.8);K.push([gn(C,w,-.4),ht,pt,ht,o()*6])}}for(let[k,T,C,w]of[[K,st,2600,.1],[j,P,1900,.3]]){h(R,ot(O(T,C,w),"#d2d6c6"),k);let F=ot(ir(r,o,T,.34),"#d2d6c6");h(U,F,k.flatMap(([G,pt,ht,it,wt])=>[[G.clone().setY(G.y+ht*.34),pt*1.04,1,it*1.04,wt],[G.clone().setY(G.y+ht*.84),pt*.66,1,it*.66,wt+1]]))}}}var Ti=20,wi=11,sr=Ti+1,Bs=sr*(wi+1),yi=1/90,u_=i=>{let t=19+5.5*Math.sin(i*.37+1)+3.5*Math.sin(i*.83+2.4)+2*Math.sin(i*1.9),e=.16+.2*Math.sin(i*.29)+.1*Math.sin(i*.71+1);return[t*Math.cos(e),t*Math.sin(e)]};function f_(i,t,e=1){let n=new Float32Array(Bs*3),s=new Float32Array(Bs*3),r=new Float32Array(Bs*3),o=new Float32Array(Bs*3).fill(1),a=[],l=[],c=[],h=[],f=i/Ti,u=t/wi,g=(ct,vt)=>vt*sr+ct,d=(ct,vt,_t,Vt)=>{a.push(ct),l.push(vt),c.push(_t),h.push(Vt)};for(let ct=0;ct<=wi;ct++)for(let vt=0;vt<=Ti;vt++){let _t=g(vt,ct);if(n.set([vt*f*.96,-ct*u,Math.sin(vt*.5+ct*.15)*.12*t*vt/Ti],_t*3),vt<Ti&&d(_t,_t+1,f,1),ct<wi&&d(_t,_t+sr,u,1),vt<Ti&&ct<wi){let Vt=Math.hypot(f,u);d(_t,_t+sr+1,Vt,.35),d(_t+1,_t+sr,Vt,.35)}vt<Ti-1&&d(_t,_t+2,f*2,.06),ct<wi-1&&d(_t,_t+2*sr,u*2,vt?.06:.3)}s.set(n);let v=a.length,p=[g(0,0),g(0,wi)],m=p.map(ct=>[n[ct*3],n[ct*3+1],n[ct*3+2]]),_=t/10,R=ct=>ct===p[0]||ct===p[1],b=a.map((ct,vt)=>R(ct)?0:R(l[vt])?1:.5),D=l.map((ct,vt)=>R(ct)?0:R(a[vt])?1:.5),E=e*7.3,x=0,A=0;function Q(){for(let ct=0;ct<=wi;ct++)for(let vt=0;vt<=Ti;vt++){let _t=g(Math.max(0,vt-1),ct)*3,Vt=g(Math.min(Ti,vt+1),ct)*3,st=g(vt,Math.min(wi,ct+1))*3,P=g(vt,Math.max(0,ct-1))*3,O=n[Vt]-n[_t],K=n[Vt+1]-n[_t+1],j=n[Vt+2]-n[_t+2],k=n[P]-n[st],T=n[P+1]-n[st+1],C=n[P+2]-n[st+2],w=K*C-j*T,F=j*k-O*C,G=O*T-K*k,pt=Math.hypot(w,F,G)||1,ht=g(vt,ct)*3;r[ht]=w/pt,r[ht+1]=F/pt,r[ht+2]=G/pt}}let U=()=>{for(let ct=0;ct<Bs*3;ct+=3)o[ct]=o[ct+1]=o[ct+2]=Math.max(.42,Math.min(1.12,.42+.78*(-.62*r[ct]+.3*r[ct+1]+.74*r[ct+2])))};function ot(){E+=yi;let[ct,vt]=u_(E),_t=-vt,Vt=Math.hypot(ct,_t),st=(x+=Vt*yi)*.2/_;Q();for(let P=0;P<Bs;P++){let O=P*3,K=n[O],j=n[O+1],k=n[O+2],T=K/_,C=Vt*(.34+.5*Math.min(1,T/11)),w=C*(Math.sin(T*.72-st+j/_*.22)+.55*Math.sin(T*1.2-st*1.63+j/_*.5+e)),F=Vt*.16*Math.sin(T*.4-st*.8+2+e),G=ct-(K-s[O])/yi,pt=F-(j-s[O+1])/yi,ht=_t+w-(k-s[O+2])/yi,it=Math.min(60,Math.hypot(G,pt,ht)),wt=G*r[O]+pt*r[O+1]+ht*r[O+2],at=.62*it*wt,mt=.05*it,q=at*r[O]+mt*G,Dt=at*r[O+1]+mt*pt-13,Tt=at*r[O+2]+mt*ht,Zt=K+(K-s[O])*.996+q*yi*yi,Jt=j+(j-s[O+1])*.996+Dt*yi*yi,he=k+(k-s[O+2])*.996+Tt*yi*yi;s[O]=K,s[O+1]=j,s[O+2]=k,n[O]=Zt,n[O+1]=Jt,n[O+2]=he}p.forEach((P,O)=>{n.set(m[O],P*3),s.set(m[O],P*3)});for(let P=0;P<5;P++)for(let O=0;O<v;O++){let K=a[O]*3,j=l[O]*3,k=n[j]-n[K],T=n[j+1]-n[K+1],C=n[j+2]-n[K+2],w=Math.sqrt(k*k+T*T+C*C)||1e-6,F=(w-c[O])/w*h[O],G=F*b[O],pt=F*D[O];n[K]+=k*G,n[K+1]+=T*G,n[K+2]+=C*G,n[j]-=k*pt,n[j+1]-=T*pt,n[j+2]-=C*pt}for(let P=0;P<Bs;P++)n[P*3]<-.02&&(n[P*3]=-.02)}let xt=ct=>{for(A=Math.min(.12,A+(ct>0?ct:0));A>=yi;)ot(),A-=yi;Q(),U()};for(let ct=0;ct<160;ct++)ot();Q(),U();let ft=new Float32Array(Bs*2),Pt=[];for(let ct=0;ct<=wi;ct++)for(let vt=0;vt<=Ti;vt++)if(ft.set([vt/Ti,1-ct/wi],g(vt,ct)*2),vt<Ti&&ct<wi){let _t=g(vt,ct),Vt=_t+sr;Pt.push(_t,Vt,_t+1,_t+1,Vt,Vt+1)}return{p:n,nm:r,lit:o,uv:ft,ix:Pt,run:xt,held:p,threads:()=>{let ct=0;for(let vt=0;vt<v;vt++)if(h[vt]===1){let _t=a[vt]*3,Vt=l[vt]*3;ct=Math.max(ct,Math.abs(Math.hypot(n[Vt]-n[_t],n[Vt+1]-n[_t+1],n[Vt+2]-n[_t+2])/c[vt]-1))}return ct}}}var d_=(i,t,e)=>{let s=t-7,r=e/13;for(let l=0;l<13;l++)i.fillStyle=l%2?"#f4f3ef":"#b3202f",i.fillRect(7,Math.floor(l*r),s,Math.ceil(r)+1);i.fillStyle="#1d2b5c";let o=s*.4,a=r*7;i.fillRect(7,0,o,a),i.fillStyle="#fff";for(let l=0;l<9;l++)for(let c=l%2;c<11;c+=2){let h=7+(c+1)*o/12,f=(l+1)*a/10,u=e*.031;i.beginPath();for(let g=0;g<10;g++){let d=-Math.PI/2+g*Math.PI/5,v=g%2?u*.4:u;i[g?"lineTo":"moveTo"](h+Math.cos(d)*v,f+Math.sin(d)*v)}i.fill()}i.fillStyle="#e9e6dc",i.fillRect(0,0,7,e)};function fu({V:i,add:t,paper:e},n,s,r,o,a,l,c=.16){let h=f_(o,a,1+Math.abs(n+s)%5),f=new un,u=e(512,270,d_),g=new wn(h.p,3),d=new wn(h.nm,3),v=new wn(h.lit,3),p=l+a*.035;f.setAttribute("position",g.setUsage(la)),f.setAttribute("normal",d.setUsage(la)),f.setAttribute("color",v.setUsage(la)),f.setAttribute("uv",new wn(h.uv,2)),f.setIndex(h.ix);let m=t(f,new Qe({map:u,vertexColors:!0,side:Ue,roughness:.8,emissive:"#fff",emissiveMap:u,emissiveIntensity:c}),!1,!1);m.position.copy(i(n+p,s,r)),m.frustumCulled=!1,m.name="flag";let _=new Qe({color:"#c9ced6",metalness:.5,roughness:.4});for(let R of[0,a])t(new Ge(a*.012,a*.012,p,6).rotateZ(Math.PI/2),_,!1,!1).position.copy(i(n+p/2,s,r-R));return R=>{h.run(R),g.needsUpdate=d.needsUpdate=v.needsUpdate=!0}}var Xe=Math.PI/180,Ce=(i,t,e=0)=>new nt(i,e,-t),nn=(i,t)=>[Math.sin(t*Xe)*i,Math.cos(t*Xe)*i],Xd=i=>()=>(i=i*16807%2147483647)/2147483647,_n=(i,t,e)=>i+(t-i)*e,Ai=i=>i*i*(3-2*i),dn=(i,t,e)=>Math.max(t,Math.min(e,i));function Zn(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Br(n);return s.colorSpace=Yn,s.anisotropy=8,s}function p_({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:f,bricks:u,steel:g,glow:d,clock:v,mix:p,blown:m}){let _=P=>{let O=0;for(;O<l.length-2&&P>l[O+1].d;)O++;return O},R=P=>!c.seats[_(P)],b=P=>h(P)+(R(P)?12:f(P,c.berm)?50:56),D=new He,E=new Gn,x=new nt(0,1,0),A=(P,O,K)=>{let j=new jn(P,O,K.length);return K.forEach(([k,T,C,w,F=0],G)=>j.setMatrixAt(G,D.compose(k,E.setFromAxisAngle(x,F),new nt(T,C,w)))),j.castShadow=!1,i.add(j),j},Q=(P,O,K,j)=>{let k=Math.max(1,Math.round((O-P)*Xe*240/K));for(let T=0;T<=k;T++)j(p(P,O,T/k),T)},U=(P,O,K)=>n(new Js(new xs(P),Math.max(12,P.length*3),O,6),K,!1,!1),ot=(P,O=.22)=>s(P,{emissive:P,emissiveIntensity:O}),xt=(P,O,K,j,k,T=30)=>{let C=Math.max(3,Math.round(K/9)),w=Math.max(2,Math.round(j/11)),F=(q,Dt,Tt,Zt)=>{for(let Jt=0;Jt<C;Jt++)for(let he=0;he<w;he++){let lt=(Jt+.3)*Dt/C,rt=(he+.28)*Tt/w,L=Dt/C*.4,Ut=Tt/w*.5;Zt(lt,rt,L,Ut,(Jt*7+he*13+Math.round(K))%5<3)}},G=o(512,256,(q,Dt,Tt)=>{u(q,Dt,Tt,k,7),F(q,Dt,Tt,(Zt,Jt,he,lt,rt)=>{q.fillStyle="#d8cdb8",q.fillRect(Zt-3,Jt-3,he+6,lt+6),q.fillStyle=rt?"#ffd99a":"#1c2430",q.fillRect(Zt,Jt,he,lt)}),q.fillStyle="rgba(0,0,0,.35)",q.fillRect(0,0,Dt,6)}),pt=o(512,256,(q,Dt,Tt)=>{q.fillStyle="#150c08",q.fillRect(0,0,Dt,Tt),F(q,Dt,Tt,(Zt,Jt,he,lt,rt)=>{rt&&(q.fillStyle="#ffcf86",q.fillRect(Zt,Jt,he,lt))})}),ht=new Qe({map:G,roughness:.9,emissive:"#fff",emissiveMap:pt,emissiveIntensity:.75}),it=s("#2b2320"),wt=new Oe(new fn(K,j,T),[ht,ht,it,it,ht,ht]),[at,mt]=e(O+T/2,P);return wt.position.copy(t(at,mt,j/2-.5)),wt.rotation.y=-P*Xe,i.add(wt),wt},ft=(P,O,K,j,k=-.2)=>{let T=[];for(let w=P;w<O;w+=3){let F=Math.min(O,w+3),G=(pt,ht)=>t(...e(pt===null?h(Math.max(-45,Math.min(45,ht)))+12:pt,ht),k);T.push([G(K,w),G(K,F),G(j,F),G(j,w)])}let C=o(256,256,(w,F)=>{w.fillStyle="#16344f",w.fillRect(0,0,F,F);for(let G=0;G<420;G++)w.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][G%3],w.fillRect(a()*F,a()*F,8+a()*34,1.5)});C.wrapS=C.wrapT=In,n(r(T,w=>[w,0,w+1,6]),new Qe({map:C,emissive:"#fff",emissiveMap:C,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Ue}),!1,!1)},Pt=(P,O,K,j,k,T,C)=>{let w=new un,F=[],G=[],pt=360,ht=new ke(K),it=new ke("#c9d3ea"),wt=null;for(let mt=0;mt<=pt;mt++){let q=p(j,k,mt/pt),Dt=mt/pt*15,Tt=O*(.45+.3*Math.sin(Dt*1.7+1)*Math.sin(Dt*.9)+T*(.24*Math.abs(Math.sin(Dt*4.3))+.13*Math.abs(Math.sin(Dt*9.1+2))+.1*a())),Zt=[q,Math.max(4,Tt)];if(wt){let Jt=t(...e(P,wt[0]),-5),he=t(...e(P,q),-5),lt=t(...e(P,wt[0]),wt[1]),rt=t(...e(P,q),Zt[1]),L=O*.52,Ut=C?[Math.max(-4,Math.min(wt[1],L+a()*O*.1)),Math.max(-4,Math.min(Zt[1],L+a()*O*.1))]:[wt[1],Zt[1]],Lt=t(...e(P,wt[0]),Ut[0]),Bt=t(...e(P,q),Ut[1]);for(let[gt,At]of[[[Jt,he,Bt,Jt,Bt,Lt],ht],[[Lt,Bt,rt,Lt,rt,lt],it]])for(let Ht of gt)F.push(Ht.x,Ht.y,Ht.z),G.push(At.r,At.g,At.b)}wt=Zt}w.setAttribute("position",new We(F,3)),w.setAttribute("color",new We(G,3));let at=new Oe(w,new tn({vertexColors:!0,side:Ue,fog:!1}));at.renderOrder=-1,i.add(at)},ct=(P,O,K)=>{let j=[],k=[];if(Q(P,O,K==="palm"?11:K==="pine"?7:11,(C,w)=>{let F=b(C)+3+a()*9,G=C+(a()-.5)*1.2,[pt,ht]=e(F,G),it=(R(C),0),wt=!R(C),at=K==="palm"?(wt?52:30)+a()*9:K==="pine"?(wt?46:26)+a()*10:(wt?42:20)+a()*5;if(K==="pine"){j.push([t(pt,ht,at*.1),.8,at*.2,.8]);for(let[mt,q,Dt]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])k.push([t(pt,ht,at*mt),at*q,at*Dt,at*q,a()*6])}else if(K==="palm"){j.push([t(pt,ht,at/2),.7,at,.7]);for(let mt=0;mt<9;mt++)k.push([t(pt,ht,at),1,1,1,mt*.7+a()*.3])}else{j.push([t(pt,ht,at*.3),.9,at*.6,.9]);for(let mt=0;mt<9;mt++)k.push([t(pt+(a()-.5)*13,ht+(a()-.5)*9,at*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),A(new Ge(.8,1,1,6),s(K==="palm"?"#7a6248":"#4b3626"),j),K==="pine")A(new Ys(1,1,8),ot("#1f4a2a",.28),k);else if(K==="palm"){let C=[];for(let w=0;w<5;w++){let F=w/5,G=(w+1)/5,pt=(ht,it)=>new nt(ht*9.5,1.6*Math.sin(ht*2.6)-ht*ht*5,it*1.25*Math.sin(Math.PI*Math.min(.97,ht+.08)));C.push([pt(F,-1),pt(G,-1),pt(G,1),pt(F,1)])}A(r(C),s("#3d7a35",{side:Ue,emissive:"#3d7a35",emissiveIntensity:.3}),k)}else A(new Cs(1,1),ot("#e9a3bd",.3),k)},vt=(P,O)=>{let K=ot(O,.35),j=420,k=(ht,it)=>{let[wt,at]=e(j,P),mt=P*Xe;return t(wt+ht*Math.cos(mt),at-ht*Math.sin(mt),it)},T=150;for(let ht of[-60,60])n(new fn(7,92,7),K,!1,!1).position.copy(k(ht,46));let C=ht=>{let it=Math.abs(ht);return it<=60?30+60*(it/60)**2:90-62*((it-60)/90)},w=[];for(let ht=-T;ht<=T;ht+=10)w.push(k(ht,C(ht)));U(w,1.5,K);let F=n(new fn(T*2,4,9),K,!1,!1);F.position.copy(k(0,26)),F.rotation.y=-P*Xe;let G=[],pt=[];for(let ht=-T+8;ht<T;ht+=8){let it=C(ht)-26;it>2&&G.push([k(ht,26+it/2),.5,it,.5]),pt.push([k(ht,C(ht)+1),1,1,1])}A(new fn(1,1,1),K,G),A(new Tn(1,6,5),new tn({color:"#ffe2a8",fog:!1}),pt)},_t=[],Vt={hills:P=>Pt(1250,P*1.5,"#33304a",-178,178,.25),mountains:(P,O="#3a3f63",K=1)=>{Pt(1500,P*1.7,O,-178,178,1,K),Pt(1300,P*.62,"#2b2d49",-178,178,.5)},brick:(P,O,K,j,k)=>xt(P,Math.max(O,h(Math.max(-45,Math.min(45,P)))+(R(P)?14:58)),K,j,k),flats:(P,O)=>{let K=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],j=0;Q(P,O,40,k=>{let T=48+a()*10,C=h(k)+62;xt(k,C,36,T,K[j++%5],26);let w=[];for(let F=0;F<4;F++){let G=(pt,ht,it)=>{let[wt,at]=e(C+6+ht*4,k),mt=k*Xe;return t(wt+pt*Math.cos(mt),at-pt*Math.sin(mt),T-.5+it)};w.push([G(-14,F,F*2.2),G(14,F,F*2.2),G(14,F+1,F*2.2),G(-14,F+1,F*2.2)],[G(-14,F+1,F*2.2),G(14,F+1,F*2.2),G(14,F+1,F*2.2+2.2),G(-14,F+1,F*2.2+2.2)])}n(r(w),s(c.colors.seat,{side:Ue}),!1,!1)})},palms:(P,O)=>ct(P,O,"palm"),pines:(P,O)=>ct(P,O,"pine"),blossoms:(P,O)=>ct(P,O,"blossom"),rocks:P=>{let O=[];for(let j=0;j<46;j++){let k=a(),T=P+(a()-.5)*13,C=b(T)-(R(T)?6:0)+a()*16,w=(R(T)?3:34)+(1-Math.abs(T-P)/6.5)*17*k,F=4+a()*5;O.push([t(...e(C,T),w),F,F*.8,F,a()*6])}A(new Oi(1,0),s("#7d6a58",{flatShading:!0}),O),n(new Ys(23,R(P)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(t(...e(b(P)+15,P),R(P)?9:24)),Vt.jet(P,3,R(P)?24:58,0,b(P)-(R(P)?4:2))},jet:(P,O,K,j,k)=>{for(let T=0;T<O;T++){let C=P+(O>1?(T/(O-1)-.5)*(j||3.4):0);_t.push([t(...e(k??b(C)+4,C),0),K])}},fountain:(P,O)=>{let K=[];for(let T=P;T<O;T+=2){let C=Math.min(O,T+2),w=3;K.push([t(...e(h(T)+3,T),w),t(...e(h(C)+3,C),w),t(...e(h(C)+34,C),w+2),t(...e(h(T)+34,T),w+2)])}n(r(K),new Qe({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Ue,roughness:.2}),!1,!1);let j=(O-P)*Xe*200,k=Math.max(3,Math.round(j/9));for(let T=0;T<k;T++){let C=p(P+1,O-1,T/(k-1));_t.push([t(...e(h(C)+14,C),3),17+9*Math.sin(T*1.4)**2])}},water:(P,O)=>ft(P,O,null,900),pool:P=>{let O=h(P),K=st(P)+.3,j=(C,w,F=K)=>t(...e(O+w,P+C),F),k=[[j(-4.4,1.5),j(4.4,1.5),j(4.4,30),j(-4.4,30)]];n(r(k),s("#c9b79a",{side:Ue}),!1),n(r([[j(-3,5,K+.3),j(3,5,K+.3),j(3,17,K+.3),j(-3,17,K+.3)]]),new tn({color:"#39c3ee",side:Ue}),!1,!1),n(r([[j(-4.4,30,0),j(4.4,30,0),j(4.4,30,16),j(-4.4,30,16)]]),s("#8d6a4c",{side:Ue}),!1);let T=[];for(let C=0;C<7;C++)T.push([j(-4+C*1.3,22,K+4),2.6,1.3,2.6]);A(new Ys(1,1,10),ot("#e8ddc4",.3),T)},stacks:P=>{for(let k of[-3,3]){let T=b(P)+16,[C,w]=e(T,P+k);n(new Ge(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(t(C,w,31));for(let G of[50,62])n(new Ge(4,3.1,4,16),ot("#c8423a",.3),!1).position.copy(t(C,w,G))}let[O,K]=e(b(P)+16,P),j=n(new fn(44,13,12),ot("#d9d3c4",.25),!0);j.position.copy(t(O,K,7.5)),j.rotation.y=-P*Xe},truss:()=>{let P=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),O=(T,C,w)=>{let F=[];for(let G=0;G<=24;G++){let pt=G/24*2-1;F.push(t(pt*250,T-60*pt*pt,46+C*(1-pt*pt)))}return U(F,w,P),F},K=[];for(let T=0;T<4;T++)K.push([O(272+T*22,34+T*9,1.3),O(272+T*22,26+T*9,.8)]);let j=[];for(let[T,C]of K)for(let w=1;w<24;w++){let F=T[w],G=C[w+(w%2?0:-1)],pt=F.distanceTo(G),ht=new Oe(new Ge(.5,.5,pt,5),P);ht.position.copy(F).add(G).multiplyScalar(.5),ht.quaternion.setFromUnitVectors(x,F.clone().sub(G).normalize()),i.add(ht)}let k=[];for(let T=0;T<3;T++)for(let C=0;C<24;C++)k.push([K[T][0][C],K[T][0][C+1],K[T+1][0][C+1],K[T+1][0][C]]);n(r(k),s("#3a4658",{side:Ue,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let T of[-1,1])n(new fn(16,58,60),s("#4b5566"),!1,!1).position.copy(t(T*252,240,28))},fan:()=>{let P=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),O=330,K=170,j=[];for(let T=0;T<=30;T++){let C=Math.PI*T/30;j.push(t(Math.cos(C)*K*1.25,O,34+Math.sin(C)*K*.72))}U(j,3,P);let k=[];for(let T=0;T<30;T++)k.push([t(0,O+1,34),j[T],j[T+1],t(0,O+1,34)]);n(r(k),new tn({color:"#2b3f5c",side:Ue,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let T=0;T<=30;T+=2.5){let C=j[Math.round(T)];U([t(0,O-1,34),t(0,O-1,34).lerp(C,.5),C],1.1,P)}for(let T of[.4,.7])U(j.map(C=>t(0,O-1,34).lerp(C,T)),.8,P)},dome:()=>{let P=new Oe(new Tn(330,36,14,0,6.284,0,1.5),new tn({color:"#8e97a6",side:En,fog:!1}));P.scale.y=.58,P.position.copy(t(0,100,0)),i.add(P);let O=new Oe(new Tn(327,36,14,0,6.284,0,1.5),new tn({color:"#5c6675",wireframe:!0,fog:!1}));O.scale.y=.58,O.position.copy(P.position),i.add(O);let K=new Oe(new Ge(322,322,72,48,1,!0),new tn({color:"#39424f",side:En,fog:!1}));K.position.copy(t(0,100,20)),i.add(K);for(let[j,k]of[[205,118],[150,138]]){let T=[];for(let C=0;C<=48;C++)T.push(t(Math.cos(C/24*Math.PI)*j,100+Math.sin(C/24*Math.PI)*j,k));U(T,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let P=o(256,128,(j,k,T)=>{j.clearRect(0,0,k,T),j.fillStyle="#f4f6fa",j.fillRect(0,0,k,26),j.beginPath(),j.moveTo(0,26),j.lineTo(0,120),j.quadraticCurveTo(k*.06,60,k*.25,52),j.quadraticCurveTo(k*.45,46,k*.5,70),j.quadraticCurveTo(k*.55,46,k*.75,52),j.quadraticCurveTo(k*.94,60,k,120),j.lineTo(k,26),j.fill(),j.globalCompositeOperation="destination-out";for(let C=0;C<8;C++)j.fillRect(10+C*31,31,17,13);j.globalCompositeOperation="source-over"});P.wrapS=In;let O=[],K=[];for(let j=-45;j<45;j+=3){let k=(C,w)=>t(...e(h(C)+49,C),w),T=(c.hiTop||34)+21;O.push([k(j,T-12),k(j+3,T-12),k(j+3,T),k(j,T)]),K.push([k(j,T/2),.6,T,.6])}n(r(O,j=>[j*.5,0,j*.5+.5,1]),new Qe({map:P,transparent:!0,alphaTest:.4,side:Ue,emissive:"#fff",emissiveMap:P,emissiveIntensity:.38}),!1,!1),A(new fn(1,1,1),s("#d9dfe8"),K)},zigzag:(P,O)=>{let K=[],j=Math.round((O-P)/2.6),k=[];for(let T=0;T<j;T++){let C=p(P,O,T/j),w=p(P,O,(T+1)/j),F=pt=>40+(pt%2?6:0),G=(pt,ht,it)=>t(...e(h(pt)+ht,pt),F(it)+(ht-22)*.1);K.push([G(C,22,T),G(w,22,T+1),G(w,52,T+1),G(C,52,T)]),T%2===0&&k.push([t(...e(h(C)+47,C),21),.7,42,.7])}n(r(K),s("#e6e9ee",{side:Ue,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),A(new Ge(1,1,1,6),s("#c9d0da"),k)},span:vt,arch:P=>{let[O,K]=e(640,P),j=[];for(let k=0;k<=40;k++){let T=k/40*2-1,C=150*(1-(Math.cosh(T*2.1)-1)/(Math.cosh(2.1)-1));j.push(t(O+T*78,K,C))}n(new Js(new xs(j),90,4.2,3),new Qe({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:P=>{let[O,K]=e(620,P),j=ot("#b9c0ca",.35),k=(T,C,w,F,G=j)=>{n(new Ge(T,C,w,18),G,!1,!1).position.copy(t(O,K,F))};k(2.6,7,116,58),k(11,7,7,117),k(11,11,4,122,new tn({color:"#ff6a5a",fog:!1})),k(6,10,5,127),k(1.8,2.6,24,141),k(.4,1.2,28,166)},pins:P=>{let O=c.board[1],K=(c.board[2]||47)+12,j=P*Xe,k=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let T=0;T<7;T++){let C=(T-3)*8.4,[w,F]=e(O,P),G=t(w+C*Math.cos(j),F-C*Math.sin(j),K+8);n(new Ge(.3,.3,8,6),g,!1,!1).position.copy(G).setY(K+4);let ht=new Rs;for(let wt=0;wt<16;wt++){let at=wt/16*6.283,mt=wt%2?1.5:3.7;ht[wt?"lineTo":"moveTo"](Math.cos(at)*mt,Math.sin(at)*mt)}let it=n(new qo(ht),new tn({color:k[T],side:Ue,fog:!1}),!1,!1);it.position.copy(G),it.rotation.y=-j}}};Object.assign(Vt,{flag:P=>{let[O,K]=e(h(P)+74,P);n(new Ge(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(t(O,K,34)),m.push(fu({V:t,add:n,paper:o},O,K,67,19,10,.4))},pens:(P,O)=>{let K=(c.seats[_((P+O)/2)]?.[0]||11)-.6,j=(G,pt,ht)=>t(...e(h(G)+1.2+(K-1.2)*pt,G),ht),k=(G,pt,ht)=>{let it=[];for(let wt=P;wt<O-.01;wt+=1.5){let at=Math.min(O,wt+1.5);it.push([j(wt,G,ht),j(at,G,ht),j(at,pt,ht),j(wt,pt,ht)])}return it};n(r(k(0,1,.1)),s("#7d5236",{side:Ue}),!1),n(r(k(.3,.72,.18)),s("#356b26",{side:Ue}),!1);let T=(P+O)/2,C=n(r([[j(T,0,0),j(T,1,0),j(T,1,5),j(T,0,2.6)]]),s("#1f5a40",{side:Ue}),!1),w=[];for(let G of[-1,1])for(let pt=0;pt<6;pt++)w.push([j(T+G*(3+pt*.8),.86,.9),1.1,1.8,1]);A(new Ge(.42,.5,1,8),s("#e4e8ee"),w);let F=w.map(([G])=>[G.clone().setY(2.1),1,1,1]);A(new Tn(.36,8,6),s("#c98f68"),F);for(let G of[-1,1]){let pt=n(new Tn(3,16,6,0,7,0,1.2),s("#96633f"),!1);pt.scale.set(1,.12,.8),pt.position.copy(j(T+G*5.4,.5,0))}},ladder:()=>{let P=l[0],O=l[1],K=.085,[j,k]=e(P.r,P.d),[T,C]=e(O.r,O.d),w=Math.hypot(T-j,C-k),F=(T-j)/w,G=(C-k)/w,pt=G,ht=-F,it=pt*-j+ht*-k>0?1:-1,wt=(Tt,Zt)=>t(j+F*(w*K+Tt)+pt*it*.35,k+G*(w*K+Tt)+ht*it*.35,Zt),at=P.h1,mt=[];for(let Tt of[-.7,.7])mt.push([wt(Tt,at*.66),.16,at*.68,.16]);A(new fn(1,1,1),s("#dfe8e2"),mt);let q=Math.atan2(G,F),Dt=[];for(let Tt=at*.34;Tt<at;Tt+=.95)Dt.push([wt(0,Tt),1.4,.11,.11,q]);A(new fn(1,1,1),s("#dfe8e2"),Dt)},backwall:(P,O)=>{let K=[],j=[],k=[],T=w=>{let F=c.seats[_(w)];return[h(w)+F[1]+.4,F[3]]};for(let w=P;w<O-.01;w+=1.5){let F=Math.min(O,w+1.5),[G,pt]=T(w),[ht,it]=T(F-.01),wt=(at,mt,q)=>t(...e(mt,at),q);K.push([wt(w,G,0),wt(F,ht,0),wt(F,ht,it+6),wt(w,G,pt+6)]),j.push([wt(w,G-.5,pt+6.05),wt(F,ht-.5,it+6.05),wt(F,ht+.7,it+6.05),wt(w,G+.7,pt+6.05)]),k.push([wt(w,G-.15,pt+3),.35,6,.35,w*Xe])}n(r(K),s("#35705a",{side:Ue,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(j),s("#5d9a80",{side:Ue}),!1),A(new fn(1,1,1),s("#2b5a48"),k);let C=(w,F,G,pt,ht,it=512)=>{let[wt,at]=T(w),mt=o(it,Math.round(it*G/F),ht),q=new Bn,Dt=new Oe(new fn(F+.8,G+.8,1),s("#1b3a2e")),Tt=new Oe(new Pn(F,G),new tn({map:mt,fog:!1}));Tt.position.z=.56,q.add(Dt,Tt),q.position.copy(t(...e(wt+3,w),at+6+pt+G/2)),q.lookAt(t(0,0,30)),i.add(q);for(let Zt of[-F*.36,F*.36]){let[Jt,he]=e(wt+3.6,w),lt=w*Xe;n(new Ge(.4,.5,at+6+pt,8),g,!1,!1).position.copy(t(Jt+Zt*Math.cos(lt),he-Zt*Math.sin(lt),(at+6+pt)/2))}};C(-4.6,22,11,3.5,(w,F,G)=>{w.fillStyle="#071224",w.fillRect(0,0,F,G),w.textBaseline="middle",w.fillStyle="#f5a623",w.font=`400 ${G*.2}px 'Bebas Neue',Impact,sans-serif`,w.textAlign="center",w.fillText("LINE SCORE",F/2,G*.15),w.fillStyle="#fff",["GUEST","HOME"].forEach((pt,ht)=>{let it=G*(.46+ht*.3);w.font=`400 ${G*.22}px 'Bebas Neue',Impact,sans-serif`,w.textAlign="left",w.fillText(pt,F*.06,it),w.textAlign="center",["3 7 0","4 8 1"][ht].split(" ").forEach((wt,at)=>{w.fillStyle=at?"#fff":"#f5a623",w.fillText(wt,F*(.62+at*.14),it),w.fillStyle="#fff"})})}),C(20.5,17,7,1.2,(w,F,G)=>{w.fillStyle="#0d1f3c",w.fillRect(0,0,F,G),w.strokeStyle="#f5a623",w.lineWidth=9,w.strokeRect(9,9,F-18,G-18),w.textAlign="center",w.textBaseline="middle",w.font=`400 ${G*.58}px 'Bebas Neue',Impact,sans-serif`,w.fillStyle="#fff",w.fillText("CAGE NIGHT",F/2,G*.54)}),C(29.5,17,7,1.2,(w,F,G)=>{w.fillStyle="#f2efe2",w.fillRect(0,0,F,G),w.fillStyle="#b0273a",w.textAlign="center",w.textBaseline="middle",w.font=`400 ${G*.58}px 'Bebas Neue',Impact,sans-serif`,w.fillText("HIT IT HERE",F/2,G*.54)})},redseat:P=>{let O=c.seats[_(P)];if(!O)return;let K=.62,j=n(new fn(1.7,1.9,1.5),new tn({color:"#e0202c"}),!1,!1);j.position.copy(t(...e(h(P)+p(O[0],O[1],K),P),p(O[2],O[3],K)+1.1)),j.rotation.y=-P*Xe}});let st=P=>{let O=_(P);return Math.max(l[O].h1,l[O+1].h0)};for(let[P,...O]of c.props)Vt[P]?.(...O);if(_t.length){let P=new tn({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:_i});P.onBeforeCompile=j=>{j.uniforms.clock=v,j.vertexShader=`uniform float clock;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let O=new Ge(.35,1,1,8,6,!0);O.translate(0,.5,0),A(O,P,_t.map(([j,k])=>[j,1.1,k,1.1]));let K=_t.map(([j,k])=>{let T=new ws(new ms({map:d,color:"#9fd4ff",transparent:!0,opacity:.32,blending:_i,depthWrite:!1}));return T.scale.set(11,k*.9,1),T.position.copy(j),T.position.y+=k*.55,T});i.add(...K)}}function m_({S:i,V:t,pol:e,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(it=>it[0]==="dome"))return h;let f=Xd((a.seed||11)+77),u=a.city??.7,g=(a.props||[]).filter(it=>it[0]==="water"),d=(a.props||[]).filter(it=>it[0]==="brick"||it[0]==="flats"),v=(a.props||[]).filter(it=>it[0]==="span"),p=(a.props||[]).filter(it=>it[0]==="arch"||it[0]==="needle"),m=.32,_=Math.cos(m),R=Math.sin(m),b=132,D=88,E=24,x={clippingPlanes:[c]},A=[[o[0],-45],[o.at(-1),45]].map(([it,wt])=>e(it.r*1.12,wt)),Q=(it,wt,[at,mt])=>{let q=dn((it*at+wt*mt)/(at*at+mt*mt),0,1);return Math.hypot(it-at*q,wt-mt*q)},U=(it,wt,at=0)=>{let mt=Math.hypot(it,wt),q=Math.atan2(it,wt)/Xe,Dt=Math.abs(q),Tt=a.boston&&q>-37&&q<-9;return mt>1130||!Tt&&A.some(Zt=>Q(it,wt,Zt)<150+at)||Dt<=50&&mt<l(dn(q,-45,45))+(Tt?34:80)+at||Tt&&[[-128,158],[-62,232]].some(([Zt,Jt])=>Math.hypot(it-Zt,wt-Jt)<19)||g.some(([,Zt,Jt])=>q>Zt-1&&q<Jt+1&&mt<915)||d.some(([Zt,Jt,he])=>Zt==="flats"?q>Jt-4&&q<he+4&&mt<l(dn(q,-45,45))+116:Dt<=60&&Math.abs(q-Jt)<22&&mt<370)||p.some(Zt=>{let[Jt,he]=e(Zt[0]==="arch"?640:620,Zt[1]);return Math.hypot(it-Jt,wt-he)<(Zt[0]==="arch"?96:34)})?!1:!v.some(Zt=>Math.abs(q-Zt[1])<24&&Math.abs(mt-420)<34)},ot=new He,xt=new Gn,ft=new nt(0,1,0),Pt=new ke,ct=(it,wt)=>[it*_-wt*R,it*R+wt*_],vt=(it,wt,at,mt)=>{if(!at.length)return;let q=new jn(it,wt,at.length);at.forEach(([Dt,Tt,Zt,Jt,he,lt,rt,L],Ut)=>{q.setMatrixAt(Ut,ot.compose(t(Dt,Tt,Zt),xt.setFromAxisAngle(ft,rt),new nt(Jt,he,lt))),mt&&q.setColorAt(Ut,Pt.set(L))}),i.add(q),at.close&&h.push(q)},_t=[],Vt=[],st=[],P=[],O=[],K=9,j=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],k=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let it=-K;it<=K;it++)for(let wt=-13;wt<=13;wt++){let at=f()<.05+.1*(1-u),mt=4,q=2,Dt=(b-E)/mt,Tt=(D-E)/q;for(let Zt=0;Zt<mt;Zt++)for(let Jt=0;Jt<q;Jt++){let[he,lt]=ct(it*b+(Zt+.5)*Dt-(b-E)/2,wt*D+(Jt+.5)*Tt-(D-E)/2),rt=Math.hypot(he,lt);if(!U(he,lt)){f();continue}if(at||f()<.1*(1.4-u)){for(let At=0;At<3;At++){let Ht=5+f()*4;P.push([he+(f()-.5)*Dt,lt+(f()-.5)*Tt,Ht*.95+2,Ht,Ht*1.05,Ht,f()*6,["#24482b","#2c5530","#1d3d28"][At]])}continue}let L=dn((rt-420)/560,0,1),Ut=f()<.1+L*(.25+.6*u),Lt=Ut?30+f()**1.8*(26+74*L*(.35+u)):15+f()*13,Bt=Dt-1.5-f()*3,gt=Tt-3-f()*5;(Ut?Vt:_t).push([he,lt,Lt/2-.5,Bt,Lt,gt,m,(Ut?k:j)[Math.floor(f()*(Ut?5:7))]]),!Ut&&f()<.62&&st.push([he,lt,Lt-.5,Bt+1.4,5+f()*4,gt+1.4,m,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(f()*4)]])}for(let[Zt,Jt]of[[-b/2,-D/2],[0,-D/2],[-b/2,0],[b/4,-D/2],[-b/4,-D/2]]){let[he,lt]=ct(it*b+Zt,wt*D+Jt);if(U(he,lt,6)&&(O.push(t(he,lt,11)),f()<.75)){let rt=4.2+f()*3,[L,Ut]=ct(it*b+Zt+9,wt*D+Jt+9);P.push([L,Ut,rt+2.5,rt,rt*1.1,rt,0,"#28502e"])}}}let T=(it,wt,at)=>r(256,256,(mt,q)=>{mt.fillStyle="#000",mt.fillRect(0,0,q,q);for(let Dt=0;Dt<wt;Dt++)for(let Tt=0;Tt<it;Tt++)f()<at&&(mt.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(f()**1.5*4)],mt.globalAlpha=.35+f()*.65,mt.fillRect((Tt+.28)*q/it,(Dt+.26)*q/wt,q/it*.44,q/wt*.5));mt.globalAlpha=1}),C=(it,wt,at,mt)=>new Qe({roughness:.9,emissive:"#fff",emissiveMap:T(it,wt,at),emissiveIntensity:mt,userData:{grid:[it,wt]},...x}),w=new Qe({color:"#8b8794",roughness:1,...x}),F=new fn(1,1,1),G=it=>[it,it,w,w,it,it],pt=([it,wt])=>{let at=Math.atan2(it,wt)/Xe;return!!a.boston&&at>-40&&at<-6&&Math.hypot(it,wt)<l(at)+96},ht=(it,wt,at)=>{vt(it,wt,at.filter(q=>!pt(q)),!0);let mt=at.filter(pt);mt.close=!0,vt(it,wt,mt,!0)};ht(F,G(C(4,3,.5,.8)),_t),ht(F,G(C(7,11,.34,.6)),Vt);{let it=new un,wt=[-.5,0,.5],at=[.5,0,.5],mt=[.5,0,-.5],q=[-.5,0,-.5],Dt=[-.5,1,0],Tt=[.5,1,0];it.setAttribute("position",new We([wt,at,Tt,wt,Tt,Dt,mt,q,Dt,mt,Dt,Tt,at,mt,Tt,q,wt,Dt].flat(),3)),it.computeVertexNormals(),ht(it,new Qe({roughness:.95,...x}),st)}ht(new Cs(1,1),new Qe({roughness:1,emissive:"#16301c",emissiveIntensity:.5,...x}),P),O.length&&i.add(new Qi(new un().setFromPoints(O),new Fi({color:"#ffc67a",size:7,map:g_(r),transparent:!0,depthWrite:!1,blending:_i,...x})));{let it=r(528,352,(q,Dt,Tt)=>{let Zt=Dt/b;q.fillStyle="#262a36",q.fillRect(0,0,Dt,Tt),q.fillStyle="#39403c",q.fillRect(E/2*Zt,E/2*Zt,Dt-E*Zt,Tt-E*Zt),q.strokeStyle="#5a5d68",q.lineWidth=6,q.strokeRect(E/2*Zt,E/2*Zt,Dt-E*Zt,Tt-E*Zt),q.fillStyle="rgba(240,205,130,.5)";for(let Jt=0;Jt<12;Jt++)q.fillRect(Jt*Dt/12,-1,Dt/26,3),q.fillRect(-1,Jt*Tt/12,3,Tt/26);for(let[Jt,he]of[[0,0],[Dt/2,0],[Dt/4,0],[Dt*.75,0],[0,Tt/2]])for(let[lt,rt]of[[0,0],[Dt,0],[0,Tt],[Dt,Tt]]){let L=q.createRadialGradient(Jt+lt,he+rt,0,Jt+lt,he+rt,70);L.addColorStop(0,"rgba(255,196,120,.55)"),L.addColorStop(1,"rgba(255,196,120,0)"),q.fillStyle=L,q.fillRect(0,0,Dt,Tt)}});it.wrapS=it.wrapT=In;let wt=new Pn(2640,2640),at=wt.attributes.uv;for(let q=0;q<at.count;q++)at.setXY(q,at.getX(q)*2640/b+.5,at.getY(q)*2640/D+.5);wt.rotateX(-Math.PI/2);let mt=n(wt,new Qe({map:it,emissive:"#fff",emissiveMap:it,emissiveIntensity:.35,roughness:1}),!1,!1);mt.rotation.y=m,mt.position.y=-.4}{let it=r(4096,256,(at,mt,q)=>{at.clearRect(0,0,mt,q);for(let[Dt,Tt,Zt]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let Jt=0;Jt<mt;){let he=Zt*(.4+f()),lt=q*Tt*(.22+f()**2.2*.7*(.35+.65*u)+.08);at.fillStyle=Dt,at.fillRect(Jt,q-lt,he+1,lt),at.fillStyle="#ffd9a0";for(let rt=0;rt<he*lt/260;rt++)at.globalAlpha=.25+f()*.6,at.fillRect(Jt+2+f()*(he-4),q-lt+4+f()*(lt-6),2,2);at.globalAlpha=1,Jt+=he}}),wt=new Oe(new Ge(1190,1190,150,96,1,!0),new tn({map:it,side:En,transparent:!0,alphaTest:.5,fog:!1}));it.wrapS=In,it.repeat.x=2,wt.position.y=70,i.add(wt)}return h}var g_=i=>i(64,64,(t,e)=>{let n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)});function x_({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h,blown:f}){let u=new He,g=new Gn,d=new nt(0,1,0),v=[],p=[],m=200,_=new fn(1,1,1),R=(z,V,tt,et=0)=>{let[J,zt]=e(V,45*z);return t(J+z*tt*Math.SQRT1_2,zt-tt*Math.SQRT1_2,et)},b=(z,V,tt)=>{if(!tt.length)return;let et=new jn(z,V,tt.length);return tt.forEach(([J,zt,te,Et,de=0],jt)=>et.setMatrixAt(jt,u.compose(J,g.setFromAxisAngle(d,de),new nt(zt,te,Et)))),i.add(et),et},D=(z,V,tt,et,J,zt,te=!0)=>{let Et=n(_,zt,te);return Et.scale.set(V,tt,et),Et.position.copy(z),Et.rotation.y=J,Et},E=(z,V,tt)=>Ai(dn((z-V)/(tt-V),0,1)),x=(z,V,tt)=>(z*V-tt)*Math.SQRT1_2,A=(z,V,tt)=>(z*V+tt)*Math.SQRT1_2,Q=o(256,256,(z,V)=>{z.clearRect(0,0,V,V),z.strokeStyle="rgba(196,203,206,.85)",z.lineWidth=5;for(let tt=-8;tt<=8;tt++)z.beginPath(),z.moveTo(tt*32,0),z.lineTo(tt*32+V,V),z.stroke(),z.beginPath(),z.moveTo(tt*32+V,0),z.lineTo(tt*32,V),z.stroke()});Q.wrapS=Q.wrapT=In;let U=new Qe({map:Q,transparent:!0,side:Ue,depthWrite:!1,roughness:.6,metalness:.2}),ot=s("#aeb6ba",{metalness:.5,roughness:.45}),xt=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),ft=(z,V,tt,et=.3)=>{let J=[],zt=[],te=[],Et=[];z.slice(0,-1).forEach((jt,Kt)=>{let Me=z[Kt+1],xe=jt.distanceTo(Me),kt=Math.max(1,Math.round(xe/9)),oe=-Math.atan2(Me.z-jt.z,Me.x-jt.x);J.push([jt,Me,Me.clone().setY(Me.y+V),jt.clone().setY(jt.y+V)]),zt.push(xe);for(let pe=0;pe<=kt;pe++)te.push([jt.clone().lerp(Me,pe/kt).add(new nt(0,V/2,0)),.17,V,.17]);let Te=jt.clone().lerp(Me,.5);Te.y+=V,Et.push(new He().compose(Te,new Gn().setFromEuler(new Ui(0,oe,Math.atan2(Me.y-jt.y,Math.hypot(Me.x-jt.x,Me.z-jt.z)),"YXZ")),new nt(xe+.1,et,et)))});let de=new jn(_,tt,Et.length);Et.forEach((jt,Kt)=>de.setMatrixAt(Kt,jt)),i.add(de),n(r(J,jt=>[0,0,zt[jt]/3,V/3]),U,!1,!1),b(new Ge(1,1,1,6),ot,te)},Pt=new He().makeScale(0,0,0),ct=z=>{v.forEach(tt=>{tt.visible=!!z});let V=z&&z.A.clone().sub(z.E).setY(0).normalize();for(let tt of p){let et=tt.hide?.(z);tt.at.forEach((J,zt)=>tt.m.setMatrixAt(zt,(et?et[zt]:V&&J.clone().sub(z.E).dot(V)<215)?Pt:tt.was[zt])),tt.m.instanceMatrix.needsUpdate=!0}};ct.all=z=>{v.forEach(tt=>{tt.visible=!0});let V=z.map(tt=>tt.A.clone().sub(tt.E).setY(0).normalize());for(let tt of p){let et=z.map(J=>tt.hide?.(J));tt.at.forEach((J,zt)=>tt.m.setMatrixAt(zt,z.some((te,Et)=>et[Et]?et[Et][zt]:J.clone().sub(te.E).dot(V[Et])<150)?Pt:tt.was[zt])),tt.m.instanceMatrix.needsUpdate=!0}};let vt=z=>o(256,512,(V,tt,et)=>{if(V.clearRect(0,0,tt,et),z==="pine"){V.fillStyle="#4b3a2c",V.fillRect(tt/2-4,et*.1,8,et*.9);for(let Et=et*.04,de=0;Et<et*.86;Et+=et*.033,de++){let jt=(8+Et/et*118)*(.72+a()*.42);for(let Kt of[-1,1])for(let Me=0;Me<26;Me++){let xe=a(),kt=tt/2+Kt*xe*jt,oe=Et+xe*12+(a()-.5)*17;V.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],V.globalAlpha=.9,V.beginPath(),V.ellipse(kt,oe,5+a()*9,2+a()*3,Kt*.35,0,7),V.fill()}}V.globalAlpha=1;return}let J=z==="birch",zt=J?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],te=(Et,de,jt,Kt,Me,xe)=>{let kt=Et+Math.sin(jt)*Kt,oe=de-Math.cos(jt)*Kt;if(V.strokeStyle=zt[xe>3?0:1],V.lineWidth=Math.max(1.1,Me),V.lineCap="round",V.beginPath(),V.moveTo(Et,de),V.quadraticCurveTo((Et+kt)/2+(a()-.5)*Kt*.16,(de+oe)/2,kt,oe),V.stroke(),!xe){if(z==="oak")for(let pe=0;pe<2;pe++)a()<.5&&(V.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],V.fillRect(kt+a()*6-3,oe+a()*6-3,4,3));return}let Te=xe>4?2:2+(a()<.55?1:0);for(let pe=0;pe<Te;pe++)te(kt,oe,jt*.82+(pe-(Te-1)/2)*(.52+a()*.28)+(a()-.5)*.16,Kt*(.68+a()*.16),Me*.64,xe-1);xe>2&&te(_n(Et,kt,.6),_n(de,oe,.6),jt+(a()<.5?-1:1)*(.6+a()*.35),Kt*.6,Me*.45,xe-2)};te(tt/2,et,(a()-.5)*.1,et*(J?.3:.27),J?9:15,6)}),_t=(()=>{let z=new Pn(1,1),V=z.clone().rotateY(Math.PI/2),tt=Rc([z,V]);return tt.translate(0,.5,0),tt})(),Vt=(z,V,tt,et=0)=>{n(new Ge(.16,.3,tt,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(t(z,V,et+tt/2)),n(new Tn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(t(z,V,et+tt+.2)),f.push(fu({V:t,add:n,paper:o},z,V,et+tt-.7,9.5,5.2,.18))};if(l.own===2)return __({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:b,put:D,run:ft,link:U,pipe:ot,yellow:xt,box:_,offOf:x,alongOf:A,later:v,woods:p,paintTree:vt,cross:_t,flagpole:Vt}),ct;if(l.own===4)return zd({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,people:h,by:R,many:b,put:D,run:ft,link:U,pipe:ot,box:_,offOf:x,alongOf:A,later:v,woods:p,cross:_t,flagpole:Vt}),ct;if(l.own===5)return Wd({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:b,put:D,run:ft,link:U,pipe:ot,yellow:xt,box:_,later:v,woods:p,cross:_t}),ct;let st=l.own===3,P=Math.SQRT1_2,O=(z,V={})=>s(z,{side:Ue,...V}),K=11,j=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],k=z=>{let V=0;for(;V<j.length-2&&z>j[V+1][0];)V++;let[tt,et,J]=j[V],[zt,te,Et]=j[V+1],de=E(z,tt,zt);return[_n(et,te,de),_n(J,Et,de)]},T=(z,V)=>Math.max(K*E(-V,...k(z)),8*E(-(z+V)*P,31,58)*(1-E((V-z)*P,45,120)))*(1-.72*E(-z,74,126)*E(-V,-40,20)),C=(z,V)=>11*E(Math.max(-z-17,Math.hypot(z,V)-m-7),0,50)*E(V,118,165)*(1-E(z,50,130)),w=(z,V,tt=0)=>{let et=T(z,V)-C(z,V)+tt-(st?K:0),J=-100-V,zt=z+12;return st?t((J-zt)*P,(J+zt)*P,et):t((z-V)*P,(z+V)*P,et)},F=(z,V)=>st?[(V-z)*P-12,-100-(z+V)*P]:[(z+V)*P,(V-z)*P],G=(z,V)=>({P:z,turn:V,by:(tt,et,J,zt=0)=>{let[te,Et]=e(et,45*tt);return z(te+tt*J*P,Et-J*P,zt)}}),pt=G((z,V,tt=0)=>w((z+V)*P,(V-z)*P,tt),st?Math.PI/2:0),ht=G((z,V,tt=0)=>w((V-z)*P-12,-100-(z+V)*P,tt),st?0:-Math.PI/2),it=st?Math.PI*.75:Math.PI/4,wt=z=>z.box||=[Math.min(...z.map(V=>V[0])),Math.max(...z.map(V=>V[0])),Math.min(...z.map(V=>V[1])),Math.max(...z.map(V=>V[1]))],at=(z,V,tt,et=0)=>{let J=wt(z);return V<J[0]-et||V>J[1]+et||tt<J[2]-et||tt>J[3]+et},mt=(z,V,tt)=>{if(at(z,V,tt))return!1;let et=!1;for(let J=0,zt=z.length-1;J<z.length;zt=J++){let[te,Et]=z[J],[de,jt]=z[zt];Et>tt!=jt>tt&&V<(de-te)*(tt-Et)/(jt-Et)+te&&(et=!et)}return et},q=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],Dt=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],Tt=(z,V)=>{let tt=new xs(z.map(([zt,te])=>new nt(zt,0,te))).getPoints(28),et=[],J=[];return tt.forEach((zt,te)=>{let Et=tt[Math.max(0,te-1)],de=tt[Math.min(tt.length-1,te+1)],jt=Math.hypot(de.x-Et.x,de.z-Et.z),Kt=-(de.z-Et.z)/jt*V/2,Me=(de.x-Et.x)/jt*V/2;et.push([zt.x+Kt,zt.z+Me]),J.unshift([zt.x-Kt,zt.z-Me])}),[...et,...J]},Zt=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],Jt=Zt.map((z,V)=>Tt(z,V>1?26:21)),he=Zt.map((z,V)=>Tt(z,V>1?33:28)),lt=[271,-36],rt=(z,V)=>[lt[0]+z*Math.cos(V*Xe),lt[1]+z*Math.sin(V*Xe)],L=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(z,V)=>rt(86,48-V*8))],Ut=[[196,-27],[230,-27],[230,28],[196,28]],Lt=[[256,-174],[256,-136],[314,-146],[316,-180]],Bt=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],gt=(z,V)=>{let[tt,et]=e(z,V);return[(tt+et)*P,(et-tt)*P]},At=(z,V)=>{let[tt,et]=e(z,V);return[(et-tt)*P-12,-100-(tt+et)*P]},Ht=(z,V,tt=-45,et=45)=>Array.from({length:31},(J,zt)=>z(V,_n(tt,et,zt/30))),$t=(z,V,tt)=>z>0?[V,-tt]:[-tt,V],I=(z,V,tt)=>z>0?[tt-12,-100-V].map((et,J)=>J?et:-tt-12):[V-12,-100+tt];{let V=o(2048,2048,(Et,de)=>{let jt=de/1040,Kt=(pe,M)=>{Et.beginPath(),pe.forEach((Z,$)=>Et[$?"lineTo":"moveTo"](...Z)),Et.closePath(),Et.fillStyle=M,Et.fill()},Me=(pe,M,Z,$,ut,bt,le,Se=1.6,ue)=>{for(let ve=0;ve<pe;ve++){let Pe=_n($,bt,a()),Be=_n(ut,le,a());ue&&!ue(Pe,Be)||(Et.globalAlpha=Z*(.4+a()*.6),Et.fillStyle=M[Math.floor(a()*M.length)],Et.fillRect(Pe,Be,.5+a()*Se,.5+a()*Se*.7))}Et.globalAlpha=1};Et.setTransform(jt,0,0,jt,460*jt,520*jt),Et.fillStyle="#6a5037",Et.fillRect(-460,-520,1040,1040),Me(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),Kt(Bt,"#526f30"),Me(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(pe,M)=>mt(Bt,pe,M));{let[pe,M]=[-398,-161],Z="#97846f",$=(bt,le)=>[pe+(bt+le)*P,M+(bt-le)*P],ut=(bt,le,Se,ue)=>{Et.beginPath(),Et.arc(bt,le,Se,0,6.2832),Et.fillStyle=ue,Et.fill()};Et.save(),Kt([$(-6,-6),$(240,-6),$(240,240),$(-6,240)],"rgba(0,0,0,0)"),Et.clip(),ut(pe+60,M,95,Z),Et.restore(),Kt([$(7,7),$(84,7),$(84,84),$(7,84)],"#526f30"),ut(pe,M,14,Z),ut(pe+60,M,9,Z),Et.strokeStyle="#efece2",Et.lineWidth=.6;for(let bt of[$(300,0),$(0,300)])Et.beginPath(),Et.moveTo(pe,M),Et.lineTo(...bt),Et.stroke()}Kt([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),Kt([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let pe of[-16,-21.5])Kt([[92,pe],[92,pe-1.6],[199,pe-5.6],[199,pe-3.6]],"rgba(118,104,76,.55)");Kt([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[pe,M]of[[118,6.5],[165,6]])Et.beginPath(),Et.arc(pe,-36,M,0,6.2832),Et.fillStyle="#96765f",Et.fill();Me(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),Me(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),Kt([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),Me(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),Kt([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let pe of he)Kt(pe,"#857d6c");for(let[pe,M]of[...Jt.map(Z=>[Z,"#737477"]),[q,"#978d7b"],[Dt,"#7e7d7b"],[Ut,"#85837e"],[L,"#8f8e8a"],[Lt,"#a08a68"]]){Kt(pe,M);let Z=pe.map(ut=>ut[0]),$=pe.map(ut=>ut[1]);Me(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...Z),Math.min(...$),Math.max(...Z),Math.max(...$),1,(ut,bt)=>mt(pe,ut,bt))}{let pe=(M,Z,$)=>{Et.beginPath(),Et.arc(...M,Z,0,6.2832),Et.fillStyle=$,Et.fill()};Et.save(),Kt([rt(-4,0),rt(86,-45),rt(110,0),rt(86,45)],"rgba(0,0,0,0)"),Et.clip(),pe(rt(30,0),40,"#9b8f7d"),Et.restore(),pe(rt(0,0),7,"#9b8f7d"),pe(rt(32,0),3,"#b3a893"),Et.strokeStyle="#f2efe6",Et.lineWidth=.7;for(let M of[-45,45])Et.beginPath(),Et.moveTo(...rt(1,M)),Et.lineTo(...rt(85,M)),Et.stroke()}{let pe=5,M=()=>(pe=pe*16807%2147483647)/2147483647;for(let Z=0;Z<14e3;Z++){let $=69+M()*351,ut=-325+M()*164;mt(q,$,ut)&&(Et.globalAlpha=.2+M()*.3,Et.fillStyle=["#c9c1b2","#6c6354","#857a68","#b3a998"][Z%4],Et.fillRect($,ut,.5+M()*1.2,.5+M()*.9))}Et.globalAlpha=1}{let pe=Et.createLinearGradient(-97,0,-46,0);pe.addColorStop(0,"rgba(106,80,55,1)"),pe.addColorStop(.25,"rgba(106,80,55,1)"),pe.addColorStop(1,"rgba(106,80,55,0)"),Et.fillStyle=pe,Et.fillRect(-97,-81,52,56),Me(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let xe=pe=>{Et.save(),Et.beginPath(),[pe(0,0),...Ht(pe,200)].forEach((M,Z)=>Et[Z?"lineTo":"moveTo"](...M)),Et.clip();for(let M=-45;M<60;M++)Et.fillStyle=M&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",Et.fillRect(-440,M*9.5,880,9.5),Et.fillRect(M*9.5,-440,9.5,880);Et.restore()},kt="#4b6b2c",oe="#96765f",Te="#6d6e69";Kt([...Ht(gt,201),$t(1,200,7),$t(1,80,14),$t(1,40,24),$t(1,0,24),[-24,-14],[-24,0],$t(-1,40,24),$t(-1,80,14),$t(-1,200,7)],kt),xe(gt),Kt([[-20,-20],[58,-19],...Ht((pe,M)=>{let[Z,$]=e(pe,M);return[(Z+$+50)*P,($+50-Z)*P]},59,-78,78).reverse(),[-19,58]],oe),Kt([[6,6],[64,4],[66,66],[4,64]],kt);{let[pe,M]=gt(50,0);Et.beginPath(),Et.arc(pe,M,5.6,0,6.2832),Et.fillStyle=oe,Et.fill()}Kt([...Ht(At,201),I(1,200,25),I(1,0,28),I(-1,0,25),I(-1,200,5.5)],kt),xe(At);{let[pe,M]=At(43,0);Et.beginPath(),Et.arc(pe,M,58,0,6.2832),Et.fillStyle=Te,Et.fill(),Kt([I(1,48,27.4),I(1,-3,28.4),I(-1,-3,25.8),I(-1,51,20.4),[pe,M]],Te)}Et.strokeStyle="#efece2",Et.lineWidth=.5;for(let[pe,M]of[[gt,45],[gt,-45],[At,45],[At,-45]])Et.beginPath(),Et.moveTo(...pe(2,M)),Et.lineTo(...pe(200,M)),Et.stroke()});V.anisotropy=8;let tt=188,et=1130,J=new Pn(et,et,tt,tt);J.rotateX(-Math.PI/2);let zt=J.attributes.position,te=J.attributes.uv;for(let Et=0;Et<zt.count;Et++){let de=zt.getX(Et)+45,jt=-zt.getZ(Et)-12,Kt=w(de,jt,-.25);zt.setXYZ(Et,Kt.x,Kt.y,Kt.z),te.setXY(Et,dn((de+460)/1040,.004,.996),dn(1-(jt+520)/1040,.004,.996))}J.computeVertexNormals(),n(J,new Qe({map:V,roughness:1}),!1)}let S=O("#1b5a3f",{roughness:.85}),X=O("#17181b",{roughness:1}),It=z=>{let V=[];for(let tt=-45;tt<=45;tt+=3)V.push(z.P(...e(m+.3,tt)));return V},Nt=(z,V,tt)=>{let et=[],J=(zt,te)=>z.P(...e(m-.1,zt),te);for(let zt=0;zt<6;zt++){let te=_n(V,tt,zt/6),Et=_n(V,tt,(zt+1)/6);et.push([J(te,.15),J(Et,.15),J(Et,3.7),J(te,3.7)])}n(r(et),S,!0)};ft(It(pt),4,xt,.4),ft(It(ht),4,xt,.4),Nt(pt,-9,4),Nt(ht,-10,-.8),Nt(ht,.4,9),ft([pt.by(1,68,19),pt.by(1,130,12),pt.by(1,m,7),pt.P(...e(m+.3,45))],4,xt,.3),ft([pt.by(-1,75,19),pt.by(-1,140,12),pt.by(-1,m,7),pt.P(...e(m+.3,-45))],4,ot,.22);for(let z of[-1,1])ft([pt.by(z,6,25),pt.by(z,42,20)],5,ot,.2);let re=(z,V)=>z>0?28-(V-1)*.015:25.4-(V-1)*.1;for(let[z,V,tt,et]of[[1,21,45,60],[-1,24,48,76]]){let J=zt=>ht.by(z,zt,re(z,zt));ft([ht.P(...e(m+.3,45*z)),J(m),J(et)],4,xt,.3),ft([J(et),J(tt)],5,ot,.2),ft([J(V),J(6)],5,ot,.2)}for(let z of[pt,ht])b(new Ge(1,1,1,8),s("#f2c81e"),[-1,1].map(V=>[z.P(...e(m+.6,45*V),6),.3,12,.3]));let ie=()=>{let z=ht,V=14,tt=(Et,de,jt)=>[(Et*de+Et*jt)*P,(de-jt)*P],et=[tt(-1,1,re(-1,1)),[-10.5,-22.8],[.5,-25.2],[11.5,-24],tt(1,1,re(1,1))],J=(Et,de,jt,Kt=0)=>{let[Me,xe]=et[Et],[kt,oe]=et[Et+1];return z.P(_n(Me,kt,de),_n(xe,oe,de)+Kt,jt)},zt=[],te=[];ft(et.map(Et=>z.P(...Et)),V,ot,.2);for(let Et=0;Et<4;Et++){zt.push([J(Et,0,V),J(Et,1,V),J(Et,1,V+3.2,3.6),J(Et,0,V+3.2,3.6)]);let de=Et?0:.3,jt=Et<3?1:.97;te.push([J(Et,de,.1,.3),J(Et,jt,.1,.3),J(Et,jt,4.7,.3),J(Et,de,4.7,.3)])}n(r(zt,()=>[0,0,4,1.6]),U,!1,!1),n(r(te),X,!0)};((z,V,tt,et,J)=>{ft([z.by(-1,4,26),z.P(-V,tt),z.P(V,tt),z.by(1,4,26)],et,ot,.2),n(r([[z.P(-V,tt,et),z.P(V,tt,et),z.P(V,tt+4,et+3.5),z.P(-V,tt+4,et+3.5)]],()=>[0,0,9,2]),U,!1,!1),n(r([[z.P(-J,tt+.3,.1),z.P(J,tt+.3,.1),z.P(J,tt+.3,4.6),z.P(-J,tt+.3,4.6)]]),X,!0)})(pt,14,-25,13,11),ie();{let z=pt,V=(J,zt,te,Et,de,jt,Kt)=>{let Me=z.P(J,zt,0);return Me.y=z.P(J,-45,0).y+te,D(Me,Et,de,jt,z.turn,Kt)};V(2,-45,4.6,10,9.6,8,s("#23914c")),V(2,-45,9.7,11.4,.6,9.6,s("#17633a")),V(2,-40.9,6.4,5,3,.25,s("#1a743c")),V(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let tt=[],et=[z.by(-1,46,28),z.by(-1,8,32),z.P(-15,-30),z.P(15,-30),z.by(1,8,32),z.by(1,40,28)];et.slice(0,-1).forEach((J,zt)=>{let te=et[zt+1],Et=J.distanceTo(te),de=Math.atan2(-(te.z-J.z),te.x-J.x);for(let jt=0;jt<Et;jt+=1.75)for(let Kt=0;Kt<3;Kt++)tt.push([J.clone().lerp(te,(jt+Kt%2*.8)/Et).setY(st?-K+.5+Kt*.95:.5+Kt*.95),1.9+a()*.8,1.1,1.5,de+a()*.25])}),b(new Oi(.62,0),s("#74757a",{flatShading:!0}),tt)}let Rt=(()=>{let z=o(256,256,(V,tt,et)=>{V.fillStyle="#27315c",V.fillRect(0,0,tt,et);for(let J=0;J<et;J+=16)V.fillStyle="rgba(0,0,12,.4)",V.fillRect(0,J,tt,2.6),V.fillStyle="rgba(255,255,255,.05)",V.fillRect(0,J+3,tt,3)});return new Qe({map:z,roughness:.75,side:Ue})})(),Qt=O("#f1f1ec",{roughness:.6}),fe=s("#8b8a86");{let z=ht,V=-2,tt=-36,et=9.6,J=5.2,zt=Kt=>(Kt&&v.push(Kt),Kt),te=(Kt,Me,xe,kt,oe,Te,pe)=>zt(D(z.P(Kt,Me,xe),kt,oe,Te,z.turn,pe)),Et=s("#4f6fae",{roughness:.8}),de=s("#8a7660"),jt=(Kt,Me,xe)=>z.P(V+Kt,tt+Me,xe);te(V,tt,.5,20,1,11,fe),te(V,tt,4.4,19,7.4,10.2,Et);for(let Kt of[-1,1])te(V+Kt*6.4,tt+J+.1,4.6,5.4,6.4,.3,s("#456099"));te(V,tt+J+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),te(V,tt,8.2,19.5,.4,10.7,s("#1c2446"));{let kt=[[jt(-et,J,8.3),jt(et,J,8.3),jt(et,J,19),jt(-et,J,19)],[jt(et,-J,8.3),jt(-et,-J,8.3),jt(-et,-J,17.4),jt(et,-J,17.4)],...[-1,1].map(Te=>[jt(Te*et,-J,8.3),jt(Te*et,J,8.3),jt(Te*et,J,19),jt(Te*et,-J,17.4)])];zt(n(r(kt,Te=>Te<2?[0,0,1.4,1]:[0,0,.8,1]),Rt,!0));let oe=(Te,pe,M)=>jt(Te,pe,M+(pe+J)/(2*J)*(19-17.4)+17.4);zt(n(r([[oe(-et-.9,J+1.4,.95),oe(et+.9,J+1.4,.95),oe(et+.9,-J-3.4,.95),oe(-et-.9,-J-3.4,.95)]]),O("#4a4d50"),!0)),zt(n(r([[oe(-et-.9,J+1.4,-.35),oe(et+.9,J+1.4,-.35),oe(et+.9,J+1.4,.95),oe(-et-.9,J+1.4,.95)],[oe(-et-.9,-J-3.4,-.1),oe(et+.9,-J-3.4,-.1),oe(et+.9,-J-3.4,.95),oe(-et-.9,-J-3.4,.95)],...[-1,1].map(Te=>[oe(Te*(et+.9),-J-3.4,-.1),oe(Te*(et+.9),J+1.4,-.35),oe(Te*(et+.9),J+1.4,.95),oe(Te*(et+.9),-J-3.4,.95)]),[oe(-et-.9,J+1.4,-.1),oe(et+.9,J+1.4,-.1),oe(et+.9,-J-3.4,-.1),oe(-et-.9,-J-3.4,-.1)]]),Qt,!0))}for(let Kt of[-1,1])te(V+Kt*3.75,tt+J+.15,15.6,6.6,4.4,.25,s("#1f2850")),te(V+Kt*7.15,tt+J+.2,15.6,.25,4.5,.3,Qt),te(V+Kt*9.45,tt+J+.1,13.6,.3,10.4,.3,Qt),te(V+Kt*3.75,tt+J+.22,13.3,6.8,.2,.3,Qt);te(V,tt+J+.22,15.6,.55,4.8,.35,s("#e9e4c9")),te(V,tt+J+.2,11.2,9.4,2.4,.25,Qt);{let Z=function($){zt(b(_,de,$))},Kt=-et-2.7,Me=[],xe=($,ut,bt,le,Se,ue)=>Me.push([jt($,ut,bt),le,Se,ue,z.turn]);xe(Kt,2.2,8.4,5.2,.35,6.2);for(let $ of[Kt-2.4,Kt+2.4])for(let ut of[5,-.7])xe($,ut,4.2,.4,8.4,.4);for(let[$,ut,bt,le]of[[Kt,5.1,5.2,.25],[Kt-2.5,2.2,.25,6]]){xe($,ut,11.7,bt,.3,le),xe($,ut,9.2,bt,.2,le);let Se=8;for(let ue=0;ue<=Se;ue++)xe($+(bt>1?(ue/Se-.5)*bt:0),ut+(le>1?(ue/Se-.5)*le:0),10.2,.16,3,.16)}let kt=11,oe=-1,Te=.98,pe=8.4/kt;for(let $=0;$<kt;$++){let ut=oe-$*Te,bt=8.4-($+1)*pe;xe(Kt,ut,bt+.1,4.2,.2,1.1),xe(Kt-2.2,ut,bt+1.75,.16,3.4,.16),xe(Kt+2.2,ut,bt+1.75,.16,3.4,.16)}Z(Me);let M=[];for(let $ of[Kt-2.2,Kt+2.2])for(let[ut,bt]of[[3.45,.3],[.1,.7]])M.push([jt($,oe+.5,8.4+ut-.4),jt($,oe-kt*Te+.4,ut),jt($,oe-kt*Te+.4,ut+bt),jt($,oe+.5,8.4+ut+bt-.4)]);zt(n(r(M),O("#8a7660"),!0)),te(V-et-.1,tt+1.6,11.9,.25,6.6,3,Qt)}}let H=o(512,128,(z,V,tt)=>{z.fillStyle="#d3ad77",z.fillRect(0,0,V,tt);for(let et=0;et<170;et++){z.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,z.lineWidth=1+a()*2;let J=a()*tt;z.beginPath(),z.moveTo(0,J),z.bezierCurveTo(V*.3,J+a()*14-7,V*.6,J+a()*14-7,V,J),z.stroke()}z.fillStyle="rgba(70,40,15,.45)";for(let et=0;et<8;et++)z.fillRect(et*64,0,1.8,tt)}),Ft=new Qe({map:H,roughness:.85,side:Ue}),Mt=O("#4b372b"),Wt=O("#4a4d50"),qt=s("#c59d64"),ae=(z,V,tt,et,J,zt,te,Et,de)=>{let jt=J+zt,Kt=Math.PI/2-V*Math.PI/4+z.turn,Me=($,ut,bt)=>z.by(V,$,ut,bt),xe=($,ut,bt,le,Se,ue,ve=ue)=>[Me($,bt,Se),Me(ut,le,Se),Me(ut,le,ve),Me($,bt,ue)],kt=Rt,oe=te?1:0,Te=(tt+et)/2,pe=et-tt;n(r([xe(tt,et,jt,jt,oe,7.9),xe(tt,tt,J,jt,oe,9,7.9),xe(et,et,J,jt,oe,9,7.9)],$=>$?[0,0,.5,1]:[0,0,3,1]),kt,!0),n(r([xe(tt+.2,et-.2,jt-.15,jt-.15,oe,7.8),xe(tt+.15,tt+.15,J+.5,jt,oe,8.8,7.8),xe(et-.15,et-.15,J+.5,jt,oe,8.8,7.8)],$=>$?[0,0,.5,1]:[0,0,1,1]),te?Mt:Ft,!1),te&&D(Me(Te,(J+jt)/2,.5),pe,1,zt,Kt,fe),n(r([[Me(tt-1,J-1.8,9.9),Me(et+1,J-1.8,9.9),Me(et+1,jt+1,8.1),Me(tt-1,jt+1,8.1)]]),Wt,!0),n(r([xe(tt-1,et+1,J-1.85,J-1.85,8.8,9.95),xe(tt-1.05,tt-1.05,J-1.8,jt+1,9.1,9.95,8.15).map(($,ut)=>ut===1?Me(tt-1.05,jt+1,7.3):$),xe(et+1.05,et+1.05,J-1.8,jt+1,9.1,9.95,8.15).map(($,ut)=>ut===1?Me(et+1.05,jt+1,7.3):$),xe(tt-1,et+1,jt+1.05,jt+1.05,7.4,8.15)]),Qt,!1);let M=[],Z=s("#24272b");for(let $=0;$<5;$++)M.push([Me(_n(tt+.3,et-.3,$/4),J,4.5),$%4?.35:.8,9,$%4?.35:.8,Kt]);if(b(_,Qt,M.filter(($,ut)=>!(ut%4)||!te)),te&&b(_,Z,M.filter(($,ut)=>ut%4)),te||b(_,Qt,[tt,et].map($=>[Me($,jt,4),.8,8,.8,Kt])),D(Me(Te,jt-1.6,oe+1.6),pe-2,.3,1.5,Kt,te?s("#4a608c"):qt),D(Me(Te,jt-.5,oe+2.9),pe-2,1.2,.3,Kt,te?s("#4a608c"):qt),de&&(n(r([xe(et-5,et,J-.1,J-.1,0,9)],()=>[0,0,.5,1]),Rt,!0),n(r([xe(et-4.9,et-.1,J+.1,J+.1,0,8.9)],()=>[0,0,.3,1]),Ft,!1),b(_,Qt,[[Me(et-5,J-.1,4.5),.5,9,.5,Kt]])),n(r([xe(tt,et-(de?9:5),J,J,0,te?6:de?8.6:3.8)],()=>[0,0,pe/3,1.6]),U,!1,!1),te){let $=[],ut=[];for(let ve of[-.3,0,.3])for(let Pe of[jt+.1,jt-.3])$.push([Me(Te+ve*pe,Pe,6.2),2.9,1.7,.25,Kt]),ut.push([Me(Te+ve*pe,Pe+(Pe>jt?.1:-.1),6.2),2.3,1.1,.3,Kt]);b(_,Qt,$),b(_,s("#2b3440"),ut),n(new Ge(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(Me(V<0?et-2.4:tt+2.4,J+3,2.5));let le=o(512,64,(ve,Pe,Be)=>{ve.fillStyle="#f4f5f2",ve.fillRect(0,0,Pe,Be),ve.fillStyle="#27407c",ve.font="bold 50px Arial",ve.textAlign="center",ve.textBaseline="middle",[...Et].forEach((Je,Le)=>ve.fillText(Je,Pe/2+(Le-(Et.length-1)/2)*50,Be/2+3))}),Se=J-2,ue=(ve,Pe)=>Me(Te-V*ve,Se,Pe);n(r([[ue(-4.4,8.75),ue(4.4,8.75),ue(4.4,9.95),ue(-4.4,9.95)]],()=>[0,0,1,1]),new Qe({map:le,side:Ue}),!1,!1)}};ae(pt,1,42,68,18,10,!1,"",!0),ae(pt,-1,46,74,18,10,!1),ae(ht,1,21,45,27.4,10,!0,"VISITORS"),ae(ht,-1,24,48,21.6,10,!0,"HOME");let be=(z,V)=>b(_,V,z.flatMap(([tt,et])=>{let J=(zt,te,Et)=>tt.clone().add(new nt(zt*Math.cos(et)+Et*Math.sin(et),te,-zt*Math.sin(et)+Et*Math.cos(et)));return[[J(0,2.5,0),6.4,.25,2.6,et],[J(0,1.5,2.4),6.4,.2,.9,et],[J(0,1.5,-2.4),6.4,.2,.9,et],[J(-2,1.2,0),.3,2.4,3.6,et],[J(2,1.2,0),.3,2.4,3.6,et]]}));be([[ht.by(-1,15,29.5),it],[ht.by(1,12,34),it+Math.PI/2],[w(133,-25.5),it],[w(144,-26),it]],s("#2b56a8")),be([[ht.by(-1,58,25),it],[w(155,-26.5),it],[w(214,-20),it],[w(214,23),it]],s("#6b5a49"));{let tt=Math.cos(it+Math.PI/2),et=Math.sin(it+Math.PI/2),J=w(140,-76),zt=($,ut,bt)=>new nt(J.x+$*tt+bt*et,J.y+ut,J.z-$*et+bt*tt),te=[],Et=["#77736c","#8a857b","#625f5a","#7f7566"].map($=>s($,{flatShading:!0})),de=[[],[],[],[]],jt=it+Math.PI/2;D(zt(0,1.35,0),6,2.9,3.5,jt,s("#4a4742"));for(let $=0;$<5;$++){let ut=.28+$*.6,bt=$%2*.55;for(let le of[-1,1]){for(let Se=-3.2+bt;Se<3.3;Se+=1.08)de[Math.floor(a()*4)].push([zt(Se+a()*.2,ut,le*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,jt+a()*.2-.1]);for(let Se=-1.5+bt;Se<1.6;Se+=1.05)de[Math.floor(a()*4)].push([zt(le*(3.12+a()*.22),ut,Se),.7,.56+a()*.1,.95+a()*.25,jt+a()*.2-.1])}}de.forEach(($,ut)=>b(new Oi(.62,0),Et[ut],$.map(([bt,le,Se,ue,ve])=>[bt,le,Se,ue,ve])));let Kt=13,Me=Array.from({length:Kt},($,ut)=>{let bt=ut/Kt*6.2832,le=.9+a()*.2;return[Math.cos(bt)*5.3*le,Math.sin(bt)*3.2*le]}),xe=[],kt=($,ut,bt)=>Me.map(([le,Se],ue)=>zt(le*$,ut+Math.sin(ue*2.3+bt)*.08,Se*$)),oe=kt(.9,2.85,0),Te=kt(1,3.3,1),pe=kt(.97,3.85,2),M=kt(.6,4.02,3),Z=zt(0,4.05,0);for(let $=0;$<Kt;$++){let ut=($+1)%Kt;xe.push([oe[ut],oe[$],Te[$],Te[ut]],[Te[ut],Te[$],pe[$],pe[ut]],[pe[ut],pe[$],M[$],M[ut]],[M[ut],M[$],Z,Z],[oe[$],oe[ut],zt(0,2.85,0),zt(0,2.85,0)])}n(r(xe),O("#8b8a84",{flatShading:!0}),!0)}D(w(272,58,2.8),9,4.6,6,it-.3,s("#b3282a")),D(w(272,58,5.3),9.4,.4,6.4,it-.3,s("#2a2c30"));{let z=[];for(let J=-48;J<106;J+=6)z.push([w(J,-60.5,.3),5.8,1.5,1.6,it]);b(_,s("#86857f"),z);let[V,tt]=[177,-51];D(w(V,tt,4),20,8.4,8,it,s("#d9d8cd"));let et=[];for(let J=-9;J<=9;J++)for(let zt of[-4.05,4.05])et.push([w(V+J,tt+zt,4),.25,7.8,.2,it]);b(_,s("#bfbeb2"),et)}ft([[198,-44],[150,-44],[104,-43],[103,-25]].map(([z,V])=>w(z,V)),8,ot,.2);{let z=n(new Tn(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);z.scale.set(1,.13,1),z.position.copy(w(118,-36,-.15)),b(_,s("#f2efe6"),[[w(118,-36,.5),.45,.16,1.9,it],[w(165,-36,.06),1.4,.2,1.4,it+Math.PI/4]])}{let z=new Bn,V=s("#1f5a3a",{roughness:.8}),tt=s("#eef0ea",{roughness:.6}),et=o(256,128,(Kt,Me,xe)=>{Kt.fillStyle="#6f7376",Kt.fillRect(0,0,Me,xe);for(let kt=0;kt<12;kt++)for(let oe=-1;oe<18;oe++)Kt.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,Kt.fillRect(oe*16+kt%2*8,kt*xe/12,15,xe/12-1)}),J=new Qe({map:et,roughness:.95,side:Ue});z.position.copy(w(213,4)),z.rotation.y=(st?Math.PI/2:0)-Math.PI/4,i.add(z);let zt=(Kt,Me,xe,kt,oe,Te,pe)=>{let M=new Oe(_,pe);return M.scale.set(Kt,Me,xe),M.position.set(kt,oe,Te),M.castShadow=M.receiveShadow=!0,z.add(M),M};zt(22,9,11,0,4.5,-1,V);for(let Kt of[-10.8,10.8])zt(.9,9,.9,Kt,4.5,7.2,tt),zt(.7,9,.7,Kt,4.5,4.5,tt);zt(10.5,4.6,.3,.6,5.6,4.6,tt),zt(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let Kt=1;Kt<6;Kt++)zt(9.7,.08,.35,.6,3.7+Kt*.63,4.75,s("#b9bab3"));zt(11.4,.35,1.6,.6,3.3,5.2,tt),zt(2.2,2.6,.3,-7.8,5.6,4.6,tt),zt(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let Kt=0;Kt<4;Kt++)zt(2.2,.6,.2,8.6,7.2-Kt*.85,4.6,tt);let te=(Kt,Me,xe)=>new nt(Kt,Me,xe),Et=new Oe(r([[te(-12.2,9.1,8.6),te(12.2,9.1,8.6),te(12.2,13,-1),te(-12.2,13,-1)],[te(-12.2,13,-1),te(12.2,13,-1),te(12.2,9.1,-8),te(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),J);Et.castShadow=!0,z.add(Et),zt(24.6,.8,.4,0,8.9,8.6,tt);for(let Kt of[-11.05,11.05]){let Me=new Oe(r([[te(Kt,9,7.6),te(Kt,9,-7),te(Kt,12.8,-1),te(Kt,12.8,-.9)]]),O("#1f5a3a"));z.add(Me)}for(let Kt of[13,21.4]){let Me=new Oe(new Ge(1,1,3,10),s("#191b1e"));Me.position.set(Kt,1.5,2.6),z.add(Me)}let de=[],jt=(Kt,Me,xe,kt,oe)=>{for(let Te=0;Te<oe;Te++)de.push([w(_n(Kt,xe,Te/(oe-1)),_n(Me,kt,Te/(oe-1)),.7),3.4,1.7,1.8,it+a()*.3])};jt(203,-28,228,-28,5),jt(230,-22,230,24,7),jt(203,29,228,29,5),b(_,s("#5d5e60"),de)}Vt(...(z=>[z.x,-z.z])(pt.P(...e(m+4,-3.7))),34,pt.P(...e(m+4,-3.7)).y),n(new Ge(.14,.22,30,7),ot,!1).position.copy(ht.P(...e(m+7,1),15));{let z=[],V=[];for(let[kt,oe]of[[-17,24],[-26,14]]){let Te=pe=>-pe*Xe+ht.turn;for(let pe=0;pe<5;pe++){let M=Z=>{let[$,ut]=e(m+9+pe*2.3,kt);return ht.P($+Z*Math.cos(kt*Xe),ut-Z*Math.sin(kt*Xe),1.2+pe*1.2)};z.push([M(0),oe,.28,1.4,Te(kt)]);for(let Z of[-oe/2+.2,0,oe/2-.2]){let $=M(Z),ut=1.2+pe*1.2;$.y-=ut/2,V.push([$,.2,ut,.2,Te(kt)])}}}b(_,s("#b9bec2",{metalness:.4,roughness:.4}),z),b(_,s("#6f767b"),V);let[tt,et]=e(m+15,4),J=[];for(let kt=0;kt<16;kt++){let oe=kt/16*6.283;J.push([ht.P(tt+Math.cos(oe)*9,et+Math.sin(oe)*7,.5),2.6,1.8,2,a()*3])}b(new Oi(.6,0),s("#8b8984",{flatShading:!0}),J),b(new Tn(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([kt,oe,Te])=>[ht.P(tt+kt,et+oe,Te*.6),Te,Te,Te]));let zt=(kt,oe,Te)=>ht.by(1,kt,oe,Te),te=[],Et=[],de=Math.PI/4+ht.turn;for(let[kt,oe,Te,pe]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])te.push([zt(kt,Te,0),zt(oe,pe,0),zt(oe,pe,11),zt(kt,Te,11)]);te.push([zt(100,45,11),zt(168,45,11),zt(168,59,11),zt(100,59,11)]),n(r(te,kt=>kt===2||kt===3?[0,0,5,4]:[0,0,22,kt===4?5:4]),U,!1,!1);for(let kt of[100,117,134,151,168]){for(let oe of[45,59])Et.push([zt(kt,oe,5.5),.3,11,.3,de]);Et.push([zt(kt,52,11),.3,.3,14,de])}for(let kt of[45,59])Et.push([zt(134,kt,11),68,.3,.3,de]);b(_,ot,Et);let jt=s("#e0a92a"),Kt=s("#2f62b5"),Me=s("#b8402f"),xe=(kt,oe,Te,pe,M,Z,$,ut=0)=>D(w(kt,oe,Te),pe,M,Z,it+ut,$);for(let kt of[268,288]){xe(kt,-154,5,.6,10,.6,Kt);for(let oe of[-1,1]){let Te=xe(kt,-154+oe*2,5,.45,10.6,.45,Kt);Te.rotation.order="YXZ",Te.rotation.x=oe*.38}}xe(278,-154,10,21,.5,.5,Kt);for(let kt of[274,282])xe(kt,-154,2,2,.3,1,s("#22252a")),xe(kt,-154,6,.1,8,.1,ot);xe(302,-157,5,8,.5,8,jt);for(let[kt,oe]of[[298,-161],[306,-161],[298,-153],[306,-153]])xe(kt,oe,5.5,.6,11,.6,Kt);xe(302,-157,11.2,9.4,.6,9.4,Me);{let kt=xe(293,-157,2.7,12,.3,3,jt);kt.rotation.order="YXZ",kt.rotation.z=.46;for(let oe of[-1.5,1.5]){let Te=xe(293,-157+oe,3,12,.9,.2,Me);Te.rotation.order="YXZ",Te.rotation.z=.46}xe(308,-157,2.8,.3,5.6,2.6,Kt)}for(let[kt,oe]of[[259,-214],[259,-206],[279,-6]])D(w(kt,oe,4),4,8,4,it,s("#2f7a4b")),D(w(kt,oe,8.2),4.4,.5,4.4,it,s("#e9ecea"));ft([rt(26,72),...Array.from({length:13},(kt,oe)=>rt(85,48-oe*8)),rt(26,-72)].map(([kt,oe])=>w(kt,oe)),3.4,xt,.35),ft([rt(18,84),rt(-9,40),rt(-9,-40),rt(18,-84)].map(([kt,oe])=>w(kt,oe)),8,ot,.2),b(_,s("#fff"),[rt(50,-45),rt(70.7,0),rt(50,45)].map(([kt,oe])=>[w(kt,oe,.15),1.3,.25,1.3,it]))}{let[z,V]=[-398,-161],tt=s("#3d4348"),et=s("#b9ad97"),J=st?0:-Math.PI/2;for(let zt of[-1,1])D(w(z+14,V+zt*62,3.6),30,7.2,9,J+zt*Math.PI/4*-1+Math.PI/4*1,et),D(w(z+14,V+zt*62,7.6),33,.8,12,J+zt*Math.PI/4*-1+Math.PI/4,tt);ft([w(z+6,V-40),w(z-22,V-14),w(z-22,V+14),w(z+6,V+40)],16,ot,.3),b(_,s("#fff"),[[z+127,V],[z+64,V-64],[z+64,V+64]].map(([zt,te])=>[w(zt,te,.2),1.4,.3,1.4,it]))}{let z=st?pt:ht,V=o(512,st?300:256,(xe,kt,oe)=>{xe.fillStyle="#f4f5f2",xe.fillRect(0,0,kt,oe);let Te=st?74:8;xe.fillStyle="#2446a4",xe.fillRect(8,Te,kt-16,oe-Te-8),xe.textAlign="center",xe.font="bold 40px Arial",xe.fillStyle="#f4f5f2",xe.fillText("HOME",92,Te+46),xe.fillText("GUEST",kt-96,Te+46),xe.font="bold 30px Arial",xe.fillText("INN",256,Te+140);for(let[pe,M]of[["BALL",96],["STRIKE",256],["OUT",kt-96]])xe.fillText(pe,M,oe-44);xe.fillStyle="#15181c",xe.fillRect(48,Te+58,88,66),xe.fillRect(kt-140,Te+58,88,66),xe.fillRect(232,Te+24,48,78)}),[tt,et,J,zt,te]=st?[123,20,15,8.8,12]:[168,22,14,7,17],Et=z.by(-1,tt,et,te),de=new Bn,jt=s(st?"#6a5a48":"#3b3a3c");de.position.copy(Et),de.lookAt(z.P(0,30,te-3));let Kt=new Oe(_,s("#83898d")),Me=new Oe(new Pn(J,zt),new tn({map:V,color:"#c9c9c9"}));Kt.scale.set(J+.4,zt+.4,.8),Kt.castShadow=!0,Me.position.z=.45,de.add(Kt,Me);for(let xe of[-J*.25,J*.25]){let kt=new Oe(_,jt);kt.scale.set(1.1,te,.9),kt.position.set(xe,-te/2-1,-.7),de.add(kt)}i.add(de)}let ne=["oak","oak","bare","bare","bare","birch","pine","pine"].map(z=>({k:z,l:[],m:new tn({map:vt(z),alphaTest:.32,side:Ue,color:z==="pine"?"#b9c5b2":"#cfcdca"})})),ze=(z,V,tt,et)=>!at(z,V,tt,et)&&[[0,0],[et,0],[-et,0],[0,et],[0,-et]].some(([J,zt])=>mt(z,V+J,tt+zt)),Ee=(z,V,tt,et)=>{let J=Math.hypot(z,V),zt=Math.atan2(z,V)/Xe,te=x(1,z,V),Et=x(-1,z,V),de=A(1,z,V),jt=A(-1,z,V);return Math.abs(zt)<=47&&J<m+9||de>-34&&de<m+12&&te>-2&&te<tt(de)||jt>-34&&jt<m+12&&Et>-2&&Et<et(jt)||J<52},ye=(z,V)=>{if([q,Ut].some(J=>ze(J,z,V,5))||ze(Dt,z,V,12)||he.some(J=>ze(J,z,V,6))||[L,Lt,Bt].some(J=>ze(J,z,V,4))||z>150&&z<200&&V<-24&&V>-96||z>-64&&z<200&&V<-20&&V>-104||Ee((z-V)*P,(z+V)*P,()=>30,J=>J<78?36:J<130?27:12))return!0;let tt=-100-V,et=z+12;return!!Ee((tt-et)*P,(tt+et)*P,J=>J>88&&J<176?66:40,()=>30)},qe=w(45,-12),yn=(z,V,tt,et,J)=>{let zt=J??(et?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),te=zt>5?.48:.7;ne[zt].l.push([w(z,V,-.5),tt*te,tt,tt*te,a()*6])};for(let z=-500;z<560;z+=10)for(let V=-520;V<460;V+=10){let tt=z+a()*9,et=V+a()*9,J=w(tt,et),zt=C(tt,et);if(zt>.1&&zt<7.5||Math.hypot(J.x-qe.x,J.z-qe.z)>432||ye(tt,et))continue;let te=[[34,0],[-34,0],[0,34],[0,-34]].some(([de,jt])=>ye(tt+de,et+jt));if(a()>(te?.97:.46))continue;let Et=a()<(et<-230&&tt<40&&tt>-110?.75:et<-100?.3:.24);yn(tt,et,(Et?50:43)*(.72+a()*.5),Et)}for(let[z,V,tt,et]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])yn(z,V,tt,et>5,et);let Xn=[[0,0]];for(let z of[70,130,196])for(let V=-45;V<=45;V+=7.5)Xn.push(e(z,V));for(let z of[-1,1])Xn.push([z*62,26],[z*40,6]);let Ms=(z,V,tt)=>{let et=z.x,J=-z.z,zt=Math.atan2(V.x-et,-V.z-J),te=Xn.map(([de,jt])=>[Math.atan2(de-et,jt-J),Math.hypot(de-et,jt-J)]),Et=(de,jt)=>Math.abs(((de-jt)/Xe+540)%360-180);return tt.map(([de,jt,Kt])=>{let Me=de.x-et,xe=-de.z-J,kt=Math.hypot(Me,xe),oe=Math.atan2(Me,xe);if(kt<120&&Et(oe,zt)<85||kt<jt*.9)return!0;let Te=Math.atan(jt*.5/kt)/Xe+1.5;return te.some(([pe,M])=>kt<M&&Et(oe,pe)<Te&&z.y*(1-kt/M)<de.y+Kt*.97)})},zs=[[t(0,st?-106:-124,st?47:54),t(0,66)],[t(0,-62,31),t(0,105)]];for(let z of ne)z.l.sort((V,tt)=>V[0].lengthSq()-tt[0].lengthSq());for(let z of ne){let V=b(_t,z.m,z.l);V&&(V.renderOrder=1,V.frustumCulled=!1,p.push({m:V,hide:(tt=>et=>et?Ms(et.E,et.A,z.l):tt??=zs.map(([J,zt])=>Ms(J,zt,z.l)).reduce((J,zt)=>J.map((te,Et)=>te||zt[Et])))(null),at:z.l.map(tt=>tt[0]),was:z.l.map((tt,et)=>{let J=new He;return V.getMatrixAt(et,J),J})}))}{let z=o(4096,256,(tt,et,J)=>{tt.clearRect(0,0,et,J);for(let[zt,te,Et]of[[100,.92,.5],[160,.74,.22]]){for(let de=0;de<zt;de++){let jt=J*te*(.72+a()*.28),Kt=a()*et;tt.drawImage(ne[a()<.3?6:Math.floor(a()*5)].m.map.image,Kt-jt*.36,J-jt,jt*.72,jt)}tt.globalCompositeOperation="source-atop",tt.fillStyle=`rgba(170,162,158,${Et})`,tt.fillRect(0,0,et,J),tt.globalCompositeOperation="source-over"}});z.wrapS=In;let V=new Oe(new Ge(465,465,86,72,1,!0),new tn({map:z,side:En,transparent:!0,alphaTest:.3}));z.repeat.x=2,V.position.set(qe.x,st?31:40,qe.z),i.add(V)}{let z=o(256,128,(tt,et,J)=>{tt.clearRect(0,0,et,J);for(let zt=0;zt<230;zt++){let te=et*(.5+(a()-.5)*.5),Et=(te-et/2)/et*2.4+(a()-.5)*.8,de=J*(.35+a()*.6);tt.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],tt.lineWidth=1+a()*1.8,tt.beginPath(),tt.moveTo(te,J),tt.quadraticCurveTo(te+Et*de*.3,J-de*.6,te+Et*de*.8,J-de),tt.stroke(),a()<.5&&(tt.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],tt.fillRect(te+Et*de*.7,J-de*.9,5,4))}}),V=[];for(let tt=-330;tt<420;tt+=8)for(let et=-400;et<340;et+=8){let J=tt+a()*7,zt=et+a()*7,te=Math.hypot(J-(st?0:60),zt-(st?-190:60));if(te>330||ye(J,zt)||a()>(te<210?.85:.3))continue;let Et=4+a()*5;V.push([w(J,zt,-.3),Et*1.9,Et,Et*1.9,a()*6])}b(_t,new tn({map:z,alphaTest:.4,side:Ue,color:"#c9bda9"}),V)}{let z=o(512,128,(et,J,zt)=>{et.clearRect(0,0,J,zt);for(let te=0;te<900;te++){let Et=a()*J,de=zt*(.25+a()*.6);et.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],et.lineWidth=1+a()*1.6,et.beginPath(),et.moveTo(Et,zt),et.quadraticCurveTo(Et+a()*14-7,zt-de*.6,Et+a()*34-17,zt-de),et.stroke()}}),V=[],tt=(et,J)=>et.slice(0,-1).forEach((zt,te)=>{let Et=et[te+1];V.push([zt,Et,Et.clone().setY(Et.y+J),zt.clone().setY(zt.y+J)])});z.wrapS=In;for(let et of[5,12,20]){let J=[];for(let zt=-45;zt<=9;zt+=3)J.push(pt.P(...e(m+et+a()*2,zt)));tt(J,5+et*.2)}for(let et of[13,21,30]){let J=[];for(let zt=80;zt<=206;zt+=9)J.push(pt.by(-1,zt,(zt<130?8:0)+et+a()*3));tt(J,5+et*.14)}for(let et of[5,12]){let J=[];for(let zt=26;zt<=45;zt+=3)J.push(ht.P(...e(m+et,zt)));tt(J,5+et*.2)}n(r(V,et=>[et*.31,0,et*.31+.31,1]),new tn({map:z,alphaTest:.35,side:Ue,color:"#ded3c0"}),!1,!1)}let $r=st?ht:pt;for(let z of st?[-1,1]:[1])for(let V=78;V<(st?170:104);V+=7+a()*12)h.push($r.by(z,V,(st&&z>0?34:24)+a()*4));for(let z=0;z<7;z++)h.push(w(201-a()*1.5,-12+z*4+a()*2));for(let z=0;z<9;z++)h.push(w(66+z*4.4+a()*3,st?-66-a()*6:-46-a()*10));return ct.thin=z=>{for(let V of p)V.m.count=Math.ceil(V.at.length*(.25+.75*z))},ct}function __({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:f,put:u,run:g,link:d,pipe:v,yellow:p,box:m,offOf:_,alongOf:R,later:b,woods:D,paintTree:E,cross:x,flagpole:A}){let Q=[21.8,230.5],U=74/99.6,ot=-66.6/99.6,xt=(T,C,w=0)=>t(Q[0]+U*T-ot*C,Q[1]+ot*T+U*C,w),ft=(T,C)=>(T-Q[0])*-ot+(C-Q[1])*U,Pt=Math.atan2(-ot,U)*-1,ct=(T,C)=>{let w=Math.atan2(T,C)/Xe,F=Math.hypot(T,C);return w>-46&&w<-9&&F>207+Math.max(0,w+20)*1.6&&F<330&&ft(T,C)<-13},vt=(T,C={})=>s(T,{side:Ue,...C});{let w=new Pn(1300,1300,170,170);w.rotateX(-Math.PI/2),w.translate(0,0,-60);let F=w.attributes.position,G=[],pt=new ke,ht=new ke("#5f7236"),it=new ke("#7d7a45"),wt=new ke("#97928b"),at=new ke("#6b5239");for(let q=0;q<F.count;q++){let Dt=F.getX(q),Tt=-F.getZ(q),Zt=Math.hypot(Dt,Tt),Jt=Math.atan2(Dt,Tt)/Xe,he=Zt<212&&Math.abs(Jt)<70||Math.max(Math.abs(Dt),Math.abs(Tt))<60;F.setY(q,he?-.8:-.25),pt.copy(ht).lerp(it,a()*.9),(_(1,Dt,Tt)>38&&R(1,Dt,Tt)<175&&(Tt>-60||Dt>40)||Zt>345&&Jt<0&&Jt>-75)&&pt.lerp(at,.55+a()*.4),ct(Dt,Tt)&&pt.copy(wt).multiplyScalar(.9+a()*.16),G.push(pt.r,pt.g,pt.b)}w.setAttribute("color",new We(G,3)),w.computeVertexNormals();let mt=o(512,512,(q,Dt)=>{q.fillStyle="#fff",q.fillRect(0,0,Dt,Dt);for(let Tt=0;Tt<9e3;Tt++)q.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],q.globalAlpha=.2+a()*.4,q.fillRect(a()*Dt,a()*Dt,1+a()*3,1+a()*3)});mt.wrapS=mt.wrapT=In,mt.repeat.set(30,30),n(w,new Qe({vertexColors:!0,map:mt,roughness:1}),!1).receiveShadow=!1}n(r([[xt(-420,-11,.06),xt(520,-11,.06),xt(520,11,.06),xt(-420,11,.06)]]),vt("#6e6e73"),!1);{let T=[];for(let C=-300;C<420;C+=26)T.push([xt(C,-.25,.12),xt(C+12,-.25,.12),xt(C+12,.25,.12),xt(C,.25,.12)]);n(r(T),vt("#cfc27a"),!1)}{let T=[],C=[];for(let w of[-250,-150,-58,34,200])T.push([xt(w,14,16),.9,32,.9,0]),C.push([xt(w,14,29),7,.5,.5,Pt+Math.PI/2]);f(new Ge(.42,.55,1,7),s("#6d5a48"),T),f(m,s("#5d4c3d"),C)}{let T=[];for(let F=-45;F<=45;F+=3)T.push(t(...e(l(F)+.3,F)));g(T,4,p,.34);let C=[],w=(F,G)=>t(...e(l(F)-.1,F),G);for(let[F,G]of[[-12,-4],[-2.4,14.6]])for(let pt=0,ht=6;pt<ht;pt++){let it=_n(F,G,pt/ht),wt=_n(F,G,(pt+1)/ht);C.push([w(it,.25),w(wt,.25),w(wt,3.75),w(it,3.75)])}n(r(C),vt("#1d5f45",{roughness:.85}),!0),f(new Ge(1,1,1,7),v,[-4,-3.2,-2.4].map(F=>[w(F,2.3),.24,4.6,.24]))}g([t(...e(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,v,.22),g([t(...e(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,v,.22);{let T=[h(-1,14,27),t(-15,-20),t(12,-20),h(1,14,24)],C=s("#8a7862");g(T,14,v,.22),g(T,7,v,.16),b.push(n(r([[t(-15,-20,14),t(12,-20,14),t(12,-15.5,18),t(-15,-15.5,18)]],()=>[0,0,9,2]),d,!1,!1));for(let w=0;w<3;w++){let F=T[w].clone().lerp(T[w+1],.5),G=T[w+1].clone().sub(T[w]);F.y=.5,u(F,G.length(),1,.5,-Math.atan2(G.z,G.x),C)}n(r([[t(-13,-20.3,1.4),t(9.5,-20.3,1.4),t(9.5,-20.3,6.2),t(-13,-20.3,6.2)]]),vt("#174f3a",{roughness:1}),!0)}b.push(u(t(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[T,C,w,F]of[[-1,17,39,24],[1,14,34,20]]){let G=(q,Dt,Tt)=>h(T,q,Dt,Tt),pt=F+9,ht=s("#1f3a2c"),it=(q,Dt,Tt,Zt,Jt,he)=>[G(q,Tt,Jt),G(Dt,Zt,Jt),G(Dt,Zt,he),G(q,Tt,he)],wt=Math.PI/2-T*Math.PI/4;T<0?n(r([it(C,w,pt,pt,.6,6.6),it(C,C,F,pt,.6,6.8),it(w,w,F+3,pt,.6,6.8)]),vt("#1f7152",{roughness:.9}),!0):n(r([it(C,C,F,pt,0,7),it(w,w,F,pt,0,7)],()=>[0,0,3,2.3]),d,!1,!1),n(r([[G(C-1.4,F-2,8.8),G(w+1.4,F-2,8.8),G(w+1.4,pt+1,7.3),G(C-1.4,pt+1,7.3)]]),vt("#33423b"),!0),n(r([it(C-1.4,w+1.4,F-2,F-2,7.7,8.7),it(C-1.4,w+1.4,pt+1,pt+1,6.4,7.25)]),vt("#1a2f24"),!1),n(r([it(C-1.4,w+1.4,F-2.05,F-2.05,8.68,8.92)]),vt("#c9d2cf"),!1),u(G((C+w)/2,pt-1.6,1.7),w-C-2,.25,1.4,wt,s("#b9bdb8")),u(G((C+w)/2,pt-.3,3),w-C,.5,.3,wt,ht),u(G((C+w)/2,F,.5),w-C,1,.4,wt,ht);let at=[],mt=4;for(let q=0;q<=mt;q++)for(let Dt of[F,pt])at.push([G(_n(C+.3,w-.3,q/mt),Dt,Dt===F?3.8:3.4),.5,Dt===F?7.6:6.8,.5,wt]);f(m,ht,at);for(let q=0;q<=mt;q++)for(let Dt of[-1,1]){let Tt=_n(C+.3,w-.3,q/mt),Zt=G(Tt,F,5.6),Jt=G(dn(Tt+Dt*2.3,C,w),F,7.7),he=Zt.distanceTo(Jt);if(he<2.4)continue;let lt=n(new Ge(.2,.2,he,5),ht,!1);lt.position.copy(Zt).lerp(Jt,.5),lt.quaternion.setFromUnitVectors(new nt(0,1,0),Jt.clone().sub(Zt).normalize())}if(n(r([it(C,w-3.5,F,F,1,6.6)],()=>[0,0,6,1.9]),d,!1,!1),n(new Ge(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(G(w-2,F+3,1.5)),T<0){let q=o(256,64,(Zt,Jt,he)=>{Zt.fillStyle="#e9ebe6",Zt.fillRect(0,0,Jt,he),Zt.fillStyle="#2a62b8",Zt.font="bold 50px Arial",Zt.textAlign="center",Zt.textBaseline="middle",[..."HOME"].forEach((lt,rt)=>Zt.fillText(lt,Jt*(.16+rt*.227),he/2+3))}),Dt=F-2.15,Tt=(C+w)/2;n(r([[G(Tt+3,Dt,7.5),G(Tt-3,Dt,7.5),G(Tt-3,Dt,8.65),G(Tt+3,Dt,8.65)]],()=>[1,0,0,1]),new tn({map:q,side:Ue}),!1,!1)}}let _t=(T,C,w,F,G)=>{let pt=[],ht=[];for(let it=0;it<5;it++)pt.push([T(0,it*2.3,1.2+it*1.25-(F==="#f0f2f0"?.3:0)),w,F==="#f0f2f0"?.9:.28,1.5,C]),ht.push([T(0,it*2.3-1.1,.5+it*1.2),w,.2,.9,C]);f(m,s(F,{roughness:.5}),pt);for(let it of[-w/2+.2,w/2-.2])for(let wt=0;wt<5;wt++)ht.push([T(it,wt*2.3,(4+wt*1.25)/2),.18,4+wt*1.25,.18,C]);ht.push([T(0,10.4,9.2),w,.2,.2,C],[T(0,10.4,7.6),w,.2,.2,C]),f(m,s(F==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),ht);for(let it=0;it<5;it++)for(let wt=1.5-w/2;wt<w/2;wt+=2.4)a()<G&&c.push(T(wt,it*2.3,1.2+it*1.25))};for(let[T,C,w]of[[-1,66,33],[1,52,30]])_t((F,G,pt)=>h(T,C+F,w+G,pt),Math.PI/2-T*Math.PI/4,17,"#2b63c9",.45);{let T=16.3*Xe;_t((C,w,F)=>{let[G,pt]=e(l(-16.3)+5+w,-16.3);return t(G+C*Math.cos(T),pt+C*Math.sin(T),F)},T,22,"#f0f2f0",.3)}A(...e(214,-8.3),27);{let[T,C]=e(200,-2.2),w=2.2*Xe,F=s("#e6e9e4");u(t(T,C,4.4),17,8.8,11,w,s("#23402f")),u(t(T,C,9),19,.5,13,w,F),u(t(T+4,C-5.6,5.4),4.6,3,.3,w,s("#141a17")),u(t(T-4.6,C-5.6,3.6),3,6.8,.3,w,F)}{let T=[];for(let w=-40;w<-20;w+=1.9+a()*2.4){let F=1.5+a()*1.7;T.push([t(...e(l(w)+11+a()*5,w),F*.35),F*1.3,F*.85,F,a()*3])}f(new Oi(1,0),s("#96938c",{flatShading:!0}),T);let C=s("#6b5a49");for(let w of[-35.5,-27]){let F=t(...e(l(w)+23,w)),G=-w*Xe,pt=Math.cos(G),ht=Math.sin(G),it=(wt,at)=>F.clone().add(new nt(wt*ht,at,wt*pt));u(it(0,2.5),6,.25,2.5,G,C),u(it(2.3,1.5),6,.2,.9,G,C),u(it(-2.3,1.5),6,.2,.9,G,C),u(it(0,1.2),4.4,2.3,.3,G,C)}}{let[T,C]=e(187,-48.5);u(t(T,C,4),4.2,8,4.2,.6,s("#e9ecea")),u(t(T,C,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let Vt=(T,C,w,F,G,pt,ht,it=.32)=>{let wt=new Bn;wt.position.copy(T),wt.rotation.y=G;let at=new Oe(m,pt);at.scale.set(C,F,w),at.position.y=F/2,at.castShadow=!0,wt.add(at);let mt=(he,lt,rt)=>new nt(he,lt,rt),q=C/2+1,Dt=w/2+1,Tt=F+C*it,Zt=new Oe(r([[mt(-q,F,Dt),mt(-q,F,-Dt),mt(0,Tt,-Dt),mt(0,Tt,Dt)],[mt(q,F,-Dt),mt(q,F,Dt),mt(0,Tt,Dt),mt(0,Tt,-Dt)]]),ht);Zt.castShadow=!0;let Jt=new Oe(r([[mt(-C/2,F,w/2),mt(C/2,F,w/2),mt(0,Tt-.4,w/2),mt(0,Tt-.4,w/2)],[mt(-C/2,F,-w/2),mt(C/2,F,-w/2),mt(0,Tt-.4,-w/2),mt(0,Tt-.4,-w/2)]]),pt);return wt.add(Zt,Jt),i.add(wt),wt},st=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],P=new tn({color:"#39434d"}),O=s("#f7f7f3"),K=[[],[]];st.forEach(([T,C,w,F,G,pt,ht],it)=>{let wt=Vt(xt(T,C),G,pt,ht,Pt+(it%2?0:Math.PI/2),vt(w),vt(F),.3);for(let at of[-1,1])for(let mt of[-1,0,1])for(let q of["z","x"]){let Dt=mt*(q==="z"?G:pt)*.31;for(let[Tt,Zt,Jt]of[[K[0],1,.16],[K[1],.74,.26]]){let he=new zn;he.scale.set(q==="z"?3.4*Zt:Jt,4.6*(Zt+.06),q==="z"?Jt:3.4*Zt),he.position.set(q==="z"?Dt:at*(G/2+.05),ht*.55,q==="z"?at*(pt/2+.05):Dt),wt.add(he),Tt.push(he)}}}),[O,P].forEach((T,C)=>{i.updateMatrixWorld(!0);let w=K[C],F=new jn(m,T,w.length);w.forEach((G,pt)=>F.setMatrixAt(pt,G.matrixWorld)),i.add(F)});{let T=Vt(xt(122,32),22,44,9,Pt+Math.PI/2,vt("#d9d8cf"),vt("#8a938f"),.2),C=(w,F,G,pt,ht,it,wt)=>{let at=new Oe(m,wt);at.scale.set(w,F,G),at.position.set(pt,ht,it),T.add(at)};for(let w of[-1,1])C(.3,7,11,w*11.1,3.6,-14,O),C(.3,7.4,24,w*11.1,3.8,7,s("#2a2d30"))}{let T=(C,w,F,G,pt)=>{let ht=new Bn;ht.position.copy(t(C,w)),ht.rotation.y=pt;let it=o(1024,256,(Jt,he,lt)=>{Jt.fillStyle="#cbbd9f",Jt.fillRect(0,0,he,lt),Jt.fillStyle="rgba(90,75,50,.12)";for(let rt=0;rt<lt;rt+=7)Jt.fillRect(0,rt,he,1.5);for(let rt=0;rt<14;rt++)for(let L=0;L<3;L++){let Ut=(rt+.32)*he/14,Lt=(L+.24)*lt/3;Jt.fillStyle="#f3f0e6",Jt.fillRect(Ut-3,Lt-3,32,46),Jt.fillStyle=(rt*5+L*3)%7<2?"#ffdf9e":"#3a4650",Jt.fillRect(Ut,Lt,26,40)}}),wt=new Qe({map:it,roughness:.9}),at=vt("#3f444c"),mt=new Oe(m,wt);mt.scale.set(F,30,G),mt.position.y=15,ht.add(mt);let q=(Jt,he,lt)=>new nt(Jt,he,lt),Dt=F/2+2,Tt=G/2+2,Zt=F/2-G*.42;ht.add(new Oe(r([[q(-Dt,30,Tt),q(Dt,30,Tt),q(Zt,46,0),q(-Zt,46,0)],[q(Dt,30,-Tt),q(-Dt,30,-Tt),q(-Zt,46,0),q(Zt,46,0)],[q(Dt,30,Tt),q(Dt,30,-Tt),q(Zt,46,0),q(Zt,46,0)],[q(-Dt,30,-Tt),q(-Dt,30,Tt),q(-Zt,46,0),q(-Zt,46,0)]]),at)),i.add(ht)};T(-12,-185,118,56,.16),T(-205,-330,118,56,-.3)}let j=["oak","bare","bare","bare","pine","pine"].map(T=>({k:T,l:[],m:new tn({map:E(T),alphaTest:.32,side:Ue,color:T==="pine"?"#aebba9":"#c4c2c0"})})),k=(T,C,w,F,G)=>{let pt=Math.atan2(T,C)/Xe,ht=Math.hypot(T,C);if(!G){if(ct(T,C)||Math.abs(ft(T,C))<20||Math.abs(pt)<=46&&ht<l(dn(pt,-45,45))+34||C>-150&&ht<190&&Math.abs(T)<(C+126)*.6+26||T<0&&_(-1,T,C)<90&&R(-1,T,C)>-20&&R(-1,T,C)<235)return;for(let[q,Dt]of[...st,[122,32]]){let Tt=xt(q,Dt);if(Math.hypot(Tt.x-T,-Tt.z-C)<34)return}if(ht<62||Math.abs(T+12)<92&&C<-128&&C>-260||Math.hypot(T+205,C+330)<90||T<-40&&C<-20&&C>-300&&a()<.85)return;let at=_(1,T,C),mt=R(1,T,C);if(mt>10&&mt<160&&at>-5&&at<45)return}let it=F?4+(a()<.5?0:1):Math.floor(a()*4),wt=F?.5:.72;j[it].l.push([t(T,C,-.5),w*wt,w,w*wt,a()*6])};for(let[T,C,w,F]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])k(...e(T,C),w,F,!0);for(let T=140;T>-60;T-=13)for(let C of[47,66,90,118]){let w=h(1,T+a()*9,C+a()*9);k(w.x,-w.z,46+a()*24,a()<.55)}for(let T=-62;T<-13;T+=1.5)for(let C of[348,372,398])k(...e(C+a()*14,T+a()),44+a()*18,a()<.55);for(let T=0;T<480;T++){let C=a()*360-180,w=80+a()**.7*330;C<-52&&C>-118&&w<300||C>-52&&C<3&&w<335||C>=3&&C<62&&a()<.35||k(...e(w,C),36+a()*20,a()<(C>60?.4:.12))}for(let T of j){let C=f(x,T.m,T.l);C&&(C.renderOrder=1,C.frustumCulled=!1,D.push({m:C,at:T.l.map(w=>w[0]),was:T.l.map((w,F)=>{let G=new He;return C.getMatrixAt(F,G),G})}))}{let T=o(4096,256,(w,F,G)=>{w.clearRect(0,0,F,G);for(let[pt,ht,it]of[[110,.9,.5],[170,.72,.22]]){for(let wt=0;wt<pt;wt++){let at=G*ht*(.72+a()*.28),mt=a()*F;w.drawImage(j[a()<.28?4:Math.floor(a()*4)].m.map.image,mt-at*.36,G-at,at*.72,at)}w.globalCompositeOperation="source-atop",w.fillStyle=`rgba(166,162,164,${it})`,w.fillRect(0,0,F,G),w.globalCompositeOperation="source-over"}});T.wrapS=In;let C=new Oe(new Ge(455,455,72,72,1,!0),new tn({map:T,side:En,transparent:!0,alphaTest:.3}));T.repeat.x=2,C.position.y=33,i.add(C)}for(let T=84;T<170;T+=6+a()*11)c.push(h(-1,T,(T>98?38:31)+a()*4));for(let T=66;T<108;T+=7+a()*9)c.push(h(1,T,28+a()*4));for(let[T,C]of[[-25,197],[-31,195],[-5.5,193]])c.push(t(...e(C,T)))}function y_({S:i,V:t,paper:e,sky:n,air:s,key:r,side:o,back:a,near:l,city:c,stars:h,props:f}){i.fog.color.set("#b7c9dc"),i.fog.near=420,i.fog.far=1750,n.material.fragmentShader=n.material.fragmentShader.replace(/void main[^]*?float s=[^;]*;/,"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.56,.68,.80),vec3(.27,.46,.76),smoothstep(0.,.16,h));c=mix(c,vec3(.09,.25,.60),smoothstep(.10,.45,h));c=mix(c,vec3(.04,.14,.42),smoothstep(.4,.9,h));float s=.92+.08*max(0.,-p.z);"),s.color.set("#c4d8ff"),s.groundColor.set("#6d6a4c"),s.intensity=2,r.color.set("#fff1d6"),r.intensity=2.9,r.position.copy(t(-150,-60,250)),o.intensity=.8,a.intensity=.5,h.visible=!1,l.bulbs.material.color.setRGB(.62,.66,.7);for(let[d]of l)d.isSprite&&(d.material.opacity=0);let u=(d,v)=>e(256,256,(p,m)=>{p.fillStyle="#fff",p.fillRect(0,0,m,m),p.fillStyle="#56657c";for(let _=0;_<v;_++)for(let R=0;R<d;R++)p.fillRect((R+.26)*m/d,(_+.24)*m/v,m/d*.48,m/v*.5)});for(let d of f)d.traverse(v=>{for(let p of[].concat(v.material||[]))if(p.emissiveMap)p.emissiveIntensity*=.15;else if(p.isMeshBasicMaterial&&p.vertexColors){let m=v.geometry.attributes.color;for(let _=0;_<m.count;_++)m.getX(_)>.3?m.setXYZ(_,.78,.84,.92):m.setXYZ(_,m.getX(_)*4,m.getY(_)*6,m.getZ(_)*3.6)}});let g=new Set;for(let d of c)d.traverse(v=>{v.isPoints&&(v.visible=!1);for(let p of[].concat(v.material||[]))g.has(p)||(g.add(p),p.isMeshBasicMaterial?p.color.setRGB(3,5.2,3.2):p.emissiveMap&&(p.emissiveIntensity=0,p.userData.grid&&(p.map=u(...p.userData.grid)),p.color.multiplyScalar(v.instanceColor?1.9:3)))})}var M_=i=>[...[-31,31].map(t=>[...nn(i(t)+16,t),68]),...[-1,1].map(t=>[t*122,62,66]),...[-1,1].map(t=>[t*58,-46,62])];function v_({S:i,V:t,paper:e,rnd:n,sky:s,air:r,key:o,side:a,back:l,glow:c,own:h}){let f=new Set;i.traverse(d=>{for(let v of[].concat(d.material||[]))v.isMeshBasicMaterial&&!f.has(v)&&!(v.color.r>1)&&(f.add(v),v.color.multiplyScalar(h?.07:.4))}),i.fog.color.set(h?"#04070f":"#070a18"),i.fog.near=h?250:330,i.fog.far=h?760:1300,s.material.fragmentShader=s.material.fragmentShader.replace(/void main[^]*?float s=[^;]*;/,`void main(){float h=max(p.y,0.);vec3 c=mix(${h?"vec3(.016,.022,.044),vec3(.008,.014,.036)":"vec3(.060,.040,.052),vec3(.014,.018,.046)"},smoothstep(0.,.20,h));c=mix(c,vec3(.002,.004,.014),smoothstep(.18,.7,h));float s=.8+.2*max(0.,-p.z);`),r.color.set("#7f9be0"),r.groundColor.set("#141c10"),r.intensity=h?.26:.34,o.color.set("#fff3da"),o.intensity=h?.13:.6,o.position.copy(t(70,-70,260)),o.castShadow=!1,a.intensity=.14,a.color.set("#9fb8f0"),i.remove(l);let u=new $o("#fff8ea",4.5,0,h?.43:.47,.34,0);if(u.position.copy(t(46,20,420)),u.target.position.copy(t(0,h?82:90,0)),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.normalBias=.35,u.shadow.camera.near=200,u.shadow.camera.far=560,i.add(u,u.target),h){let d=[];for(let p=0;p<520;p++){let m=n()*6.283,_=.16+n()*1.25;d.push(Math.cos(m)*Math.cos(_)*1700,Math.sin(_)*1700,Math.sin(m)*Math.cos(_)*1700)}let v=new un;v.setAttribute("position",new We(d,3)),i.add(new Qi(v,new Fi({color:"#d8e4ff",size:1.7,sizeAttenuation:!1,transparent:!0,opacity:.75,fog:!1})))}let g=e(128,128,(d,v)=>{d.clearRect(0,0,v,v),d.fillStyle="#f3efdf",d.beginPath(),d.arc(64,64,58,0,6.2832),d.fill();for(let[p,m,_]of[[44,48,13],[78,40,9],[70,76,16],[40,84,8],[92,66,7]])d.fillStyle="rgba(150,150,150,.26)",d.beginPath(),d.arc(p,m,_,0,6.2832),d.fill()});for(let[d,v,p]of[[c,300,.3],[g,58,1]]){let m=new ws(new ms({map:d,transparent:!0,opacity:p,depthWrite:!1,fog:!1,blending:p<1?_i:_s}));m.scale.set(v,v,1),m.position.copy(t(-420,1330,375)),i.add(m)}}function S_(i,t){let e=new Tc({canvas:i,antialias:!0,powerPreference:"high-performance"});e.outputColorSpace=Yn,e.toneMapping=jo,e.toneMappingExposure=1.12,e.shadowMap.enabled=!0,e.shadowMap.autoUpdate=!1;let n=new Ao,s=new Qn(40,1.78,.5,2600),r=Xd(t.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:t.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},t.colors),a=[],l=!!t.own,c=t.own===2,h=t.own===3,f=t.own===4,u=t.own===5,g=u?62:c||f?46:h?40:l?50:t.base*.67;n.fog=l?new Lr("#c9b9a8",260,1300):new Lr("#6a5577",300,1500);let d=t.wall,v=y=>{let B=dn(y,-45,45),N=0;for(;N<d.length-2&&B>d[N+1].d;)N++;let Y=d[N],W=d[N+1],[dt,Ct]=nn(Y.r,Y.d),[St,Xt]=nn(W.r,W.d),[se,Fe]=nn(1,B);return(dt*(Xt-Ct)-Ct*(St-dt))/(se*(Xt-Ct)-Fe*(St-dt))},p=(y,B,N,Y=!0)=>{let W=new Oe(y,B);return W.castShadow=!!N,W.receiveShadow=Y,n.add(W),W},m=(y,B={})=>new Qe({color:y,roughness:.85,...B}),_=(y,B)=>{let N=[],Y=[];y.forEach((dt,Ct)=>{let St=B?B(Ct):[0,0,1,1],Xt=[[St[0],St[1]],[St[2],St[1]],[St[2],St[3]],[St[0],St[3]]];for(let se of[0,1,2,0,2,3])N.push(dt[se].x,dt[se].y,dt[se].z),Y.push(...Xt[se])});let W=new un;return W.setAttribute("position",new We(N,3)),W.setAttribute("uv",new We(Y,2)),W.computeVertexNormals(),W},R={value:1},b=new Oe(new Tn(1900,32,20),new Si({uniforms:{dusk:R},side:En,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(l?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}));n.add(b);let D=null;if(!l){let y=[];for(let N=0;N<420;N++){let Y=r()*6.283,W=.32+r()*1.1;y.push(Math.cos(Y)*Math.cos(W)*1700,Math.sin(W)*1700,Math.sin(Y)*Math.cos(W)*1700)}let B=new un;B.setAttribute("position",new We(y,3)),n.add(D=new Qi(B,new Fi({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}let E=[];if(!l){let y=Math.round(130*(t.city??1)),B=Math.round(y*1.6),N=Zn(256,512,(dt,Ct,St)=>{dt.fillStyle="#000",dt.fillRect(0,0,Ct,St);for(let Xt=6;Xt<St;Xt+=9)for(let se=4;se<Ct;se+=11)r()<.27&&(dt.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],dt.globalAlpha=.15+r()**2*.85,dt.fillRect(se,Xt,5,4))}),Y=new jn(new fn(1,1,1),new Qe({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:N,emissiveIntensity:.7,userData:{grid:[14,30]}}),Math.max(1,B)),W=new He;for(let dt=0;dt<B;dt++){let Ct=dt<y?-85+r()*170:95+r()*170,St=620+r()*420,Xt=22+r()**2.4*(t.city==null?105:40+100*t.city),[se,Fe]=nn(St,Ct);W.compose(Ce(se,Fe,Xt/2-4),new Gn().setFromAxisAngle(new nt(0,1,0),r()*.5),new nt(28+r()*42,Xt,28+r()*42)),Y.setMatrixAt(dt,W)}B&&(n.add(Y),E.push(Y))}let x=l?new Vr("#bcd2ff","#6b5a3c",1.05):new Vr("#8fa8ee","#2b3a22",.62);n.add(x);let A=new $s(l?"#ffe2b4":"#fff4dc",l?3:2.7);A.position.copy(l?Ce(-190,-40,190):Ce(70,-70,260)),A.target.position.copy(Ce(0,105)),A.castShadow=!0,A.shadow.mapSize.set(2048,2048),A.shadow.bias=-4e-4,A.shadow.normalBias=.35,Object.assign(A.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(A,A.target);let Q=new $s("#dfeaff",.9);Q.position.copy(Ce(-150,40,120)),n.add(Q);let U=new $s("#cfe0ff",.8);U.position.copy(Ce(30,330,120)),n.add(U);let ot=(y,B)=>{let[N,Y]=nn((y<0?d[0]:d.at(-1)).r*B,45*y),W=1-Math.min(1,B*B);return{x:N,y:Y,nx:y*Math.SQRT1_2,ny:-Math.SQRT1_2,u:W,o:9+17*W,b:y>0?135:225}},xt=[];{let y=(B,N)=>({...ot(B,1.02),nx:Math.sin(N*Xe),ny:Math.cos(N*Xe),b:N,corner:!0});for(let B of[54,70,86,102,118])xt.push(y(1,B));for(let B=1.02;B>.03;B-=.11)xt.push(ot(1,B));for(let B=135;B<=225;B+=7.5)xt.push({x:0,y:0,nx:Math.sin(B*Xe),ny:Math.cos(B*Xe),u:1,o:26,b:B});for(let B=.03;B<1.03;B+=.11)xt.push(ot(-1,B));for(let B of[242,258,274,290,306])xt.push(y(-1,B))}let ft=-150,Pt=-50,ct=300,vt=t.base,_t=Zn(2048,2048,(y,B)=>{let N=B/ct,Y=(Yt,ge)=>[(Yt-ft)*N,B-(ge-Pt)*N],W=(Yt,ge)=>{y.beginPath(),Yt.forEach((Gt,ee)=>y[ee?"lineTo":"moveTo"](...Y(...Gt))),y.closePath(),ge&&(y.fillStyle=ge,y.fill())},dt=(Yt,ge,Gt,ee)=>{y.beginPath(),y.arc(...Y(Yt,ge),Gt*N,0,6.2832),y.fillStyle=ee,y.fill()},Ct=u?"#a19c90":f?"#a3988a":c?"#77777b":h?"#6d6e69":l?"#96765f":"#8f5d3a",St=Yt=>{let ge=[];for(let Gt=-45;Gt<=45;Gt+=.5)ge.push(nn(v(Gt)-Yt,Gt));return ge};y.fillStyle=c?"#62743a":l?"#6f573b":"#23401f",y.fillRect(0,0,B,B),l&&!c&&y.clearRect(0,0,B,B);let Xt=Yt=>xt.filter(ge=>!ge.corner).map(ge=>{let Gt=Math.max(0,ge.o-Yt);return[ge.x+ge.nx*Gt,ge.y+ge.ny*Gt]});if(!(f||u))if(c){W([...Array.from({length:23},(ge,Gt)=>nn(212+Math.max(0,Gt*2-34)*1.2,Gt*1.6-46)),nn(330,-10),nn(360,-46)],"#97928b");let Yt=(ge,Gt,ee)=>[(ge*Gt+ge*ee)*Math.SQRT1_2,(Gt-ee)*Math.SQRT1_2];W([[0,0],...St(0)],"#5d7a33"),W([[0,0],Yt(-1,0,4),Yt(-1,42,17),Yt(-1,44,24),[-22,-16],[-14,-19],[12,-19],Yt(1,16,20),Yt(1,36,20),Yt(1,32,14),Yt(1,8,9)],Ct),y.strokeStyle=Ct,y.lineJoin="round",y.lineWidth=4*N,y.stroke()}else if(l){let Yt=(Ot,_e,Ie)=>[(Ot*_e+Ot*Ie)*Math.SQRT1_2,(_e-Ie)*Math.SQRT1_2],ge=h?{[-1]:[[200,5.5],[1,25.4]],1:[[200,25],[1,28]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},Gt=h?11:14,ee=-25;W([...St(-1),...ge[1].map(Ot=>Yt(1,...Ot)),[Gt,ee],[-Gt,ee],...ge[-1].reverse().map(Ot=>Yt(-1,...Ot))],"#4b6b2c"),W(h?[Yt(1,48,27.2),Yt(1,1,27.9),[Gt,ee],[-Gt,ee],Yt(-1,1,25.2),Yt(-1,51,20.2),[0,60]]:[Yt(1,68,17.8),Yt(1,4,25.8),[Gt,ee],[-Gt,ee],Yt(-1,4,25.8),Yt(-1,75,17.8),[0,60]],Ct),h&&dt(0,43,58,Ct)}else W([...St(-1),...Xt(-3)],Ct),W([[0,0],...Xt(7).filter((Yt,ge,Gt)=>ge&&ge<Gt.length-1)],"#356b26"),W([[0,0],...St(8)],"#356b26");if(f&&kd({poly:W,disc:dt,F3:(Yt,ge,Gt)=>[(Yt*ge+Yt*Gt)*Math.SQRT1_2,(ge-Gt)*Math.SQRT1_2],arcAt:St,g:y,pol:nn,dirt:Ct}),u)Hd({poly:W,disc:dt,arcAt:St,g:y,P:Y,k:N,fence:v,pol:nn});else{y.save(),W([[0,0],...St(l?0:8)]),y.clip(),l&&(y.globalAlpha=.28),y.translate(...Y(0,0)),y.rotate(-Math.PI/4);for(let Yt=-40;Yt<40;Yt++)for(let ge of[0,1]){y.fillStyle=Yt&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let Gt=9.5*N;ge?y.fillRect(Yt*Gt,-400*N,Gt,800*N):y.fillRect(-400*N,Yt*Gt,800*N,Gt)}y.restore()}y.save();{let Yt=1.7*Math.SQRT1_2,[ge,Gt]=nn(vt*2.4,45);W([[0,-1.7/Math.SQRT1_2],[-ge-Yt,Gt-Yt],[0,vt*3.6],[ge+Yt,Gt-Yt]])}y.clip(),f||u||(c?dt(0,46,50,Ct):h?dt(0,43,58,Ct):l?dt(0,50,59,Ct):dt(0,vt*.67,vt*1.055,Ct)),y.restore();let se=4.4;if(!(f||u)){h||W([[0,se*1.5],nn(vt-se*.6,41.6),[0,vt*1.414-se*1.1],nn(vt-se*.6,-41.6)],c?"#4f7d2e":l?"#4f702f":"#3a7229"),dt(0,0,c||h?12:l?10:8.2,Ct),y.strokeStyle=Ct,y.lineWidth=3.4*N;for(let Yt of[-1,1])y.beginPath(),y.moveTo(...Y(0,0)),y.lineTo(...Y(...nn(vt,45*Yt))),y.stroke(),dt(Yt*14,-10,1.8,Ct);c&&W([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),h?(y.strokeStyle="rgba(240,238,230,.55)",y.lineWidth=.3*N,y.beginPath(),y.arc(...Y(0,g),8*N,0,6.2832),y.stroke()):dt(0,g,l?5.6:4.4,c?"#8e8e93":l?"#9d7d66":"#96633f")}if(!u)if(t.own){let Yt=[4.3,.33,3.3,6.4,.71],ge=Math.max(2.6,.34*N);y.strokeStyle="#f4f1e8",y.lineWidth=ge;for(let Gt of[-1,1])y.beginPath(),y.moveTo(...Y(Gt*Yt[0],Yt[0])),y.lineTo(...Y(...nn(v(45*Gt),45*Gt))),y.stroke(),y.strokeRect(...Y(Gt>0?.71+Yt[1]:-.71-Yt[1]-Yt[2],Yt[4]+Yt[3]/2),Yt[2]*N,Yt[3]*N)}else{y.lineWidth=Math.max(2.4,.28*N),y.strokeStyle="#f4f1e8";for(let Yt of[-1,1])y.beginPath(),y.moveTo(...Y(Yt*1.6,1.6)),y.lineTo(...Y(...nn(v(45*Yt),45*Yt))),y.stroke(),y.lineWidth=1.7,y.strokeRect(...Y(Yt>0?.7:-2.7,1.6),2*N,3.1*N),y.lineWidth=Math.max(2.4,.28*N)}let Fe=y.getImageData(0,0,B,B),Ae=Fe.data,ce=5;for(let Yt=0;Yt<Ae.length;Yt+=4){ce=ce*16807%2147483647;let ge=ce%100/100-.5,Gt=Ae[Yt]>Ae[Yt+1]?17:26;Ae[Yt]+=ge*Gt,Ae[Yt+1]+=ge*Gt,Ae[Yt+2]+=ge*Gt*.7}y.putImageData(Fe,0,0);for(let Yt=0;Yt<260;Yt++){let[ge,Gt]=[ft+r()*ct,Pt+r()*ct],ee=(4+r()*16)*N,[Ot,_e]=Y(ge,Gt),Ie=y.createRadialGradient(Ot,_e,0,Ot,_e,ee);Ie.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Ie.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=Ie,y.fillRect(Ot-ee,_e-ee,2*ee,2*ee)}}),Vt=Zn(256,256,(y,B)=>{let N=y.createImageData(B,B);for(let Y=0;Y<N.data.length;Y+=4){let W=90+r()*165;N.data[Y]=N.data[Y+1]=N.data[Y+2]=W,N.data[Y+3]=255}y.putImageData(N,0,0)});Vt.wrapS=Vt.wrapT=In,Vt.repeat.set(70,70),Vt.colorSpace=Gi;{let y=new Pn(ct,ct,24,24);y.rotateX(-Math.PI/2);let B=p(y,new Qe({map:_t,bumpMap:Vt,bumpScale:1.1,roughness:.96}));B.position.copy(Ce(ft+ct/2,Pt+ct/2)),l&&(B.material.transparent=!0,B.material.alphaTest=.5);let N=new ji(1500,40);N.rotateX(-Math.PI/2),p(N,m(c?"#4b6a2c":l?"#6d5238":"#161d29",{roughness:1})).position.y=h?-23:c?-1.4:l?-12:-.6}{let y=p(new Tn(4.4,28,10,0,7,0,1.2),m(f?"#b0a596":c?"#8e8e93":l?"#9d7d66":"#96633f",{bumpMap:Vt,bumpScale:1}),!1);y.scale.set(1,.09,1),y.position.copy(Ce(0,g,h||u?-1:-.1)),p(new fn(1,.12,.3),m("#fff"),!1).position.copy(Ce(0,g,h||u?.07:.42));for(let[N,Y]of[nn(vt,45),[0,vt*1.414],nn(vt,-45)]){let W=p(new fn(.9,.22,.9),m("#fff",{roughness:.5}),!0);W.position.copy(Ce(N,Y,.12)),W.rotation.y=Math.PI/4,a.push(W)}p(new Ge(.62,.62,.06,5),m("#fff"),!1).position.copy(Ce(0,.2,.06))}let st=Zn(2048,512,(y,B,N)=>{y.fillStyle=o.wall,y.fillRect(0,0,B,N);for(let St=0;St<26;St++)for(let Xt=0;Xt<4;Xt++)y.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,y.fillRect(St*B/26,Xt*N/4,B/26,N/4),y.strokeStyle="rgba(0,0,0,.35)",y.lineWidth=2,y.strokeRect(St*B/26,Xt*N/4,B/26,N/4);for(let St=0;St<500;St++){let Xt=r()*B,se=N*.35+r()*N*.6;y.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,y.beginPath(),y.arc(Xt,se,1.5+r()*3,0,6.2832),y.fill()}let Y=B*.26,W=B*.48,dt=N*.56,Ct=N*.38;y.fillStyle="#123524",y.fillRect(Y,dt,W,Ct),y.strokeStyle="#d9e3da",y.lineWidth=3,y.strokeRect(Y,dt,W,Ct),y.font="bold 40px Arial",y.textAlign="center",y.textBaseline="middle";for(let St=0;St<3;St++){y.fillStyle="#e8eee6",y.textAlign="left",y.fillText(["INNING","GUEST","HOME"][St],Y+24,dt+Ct*(St+.5)/3+2),y.textAlign="center";for(let Xt=0;Xt<12;Xt++){let se=Y+254+Xt*58+(Xt>8?22:0),Fe=dt+Ct*(St+.5)/3;y.fillStyle="#0b2417",y.fillRect(se-25,Fe-25,50,50),y.fillStyle=St?"#f4f6f0":"#f7c948",y.fillText(St?Xt<6?String([0,1,0,2,0,0,0,3,0,0,1,0][Xt+St*6-6]):Xt>8?String([[3,7,0],[4,8,1]][St-1][Xt-9]):"":Xt<9?String(Xt+1):"RHE"[Xt-9],se,Fe+2)}}y.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([St,Xt,se,Fe],Ae)=>{let ce=dt+Ct*(Ae+.5)/3;y.fillStyle="#e8eee6",y.textAlign="right",y.fillText(St,Y-122,ce+2);for(let Yt=0;Yt<Xt;Yt++)y.fillStyle=Yt<Fe?se:"#0b2417",y.beginPath(),y.arc(Y-98+Yt*32,ce,11,0,6.2832),y.fill()})}),P=Zn(512,128,(y,B,N)=>{y.fillStyle=o.wall,y.fillRect(0,0,B,N);for(let Y=0;Y<8;Y++){let W=y.createLinearGradient(Y*64,0,Y*64+64,0);W.addColorStop(0,"rgba(0,0,0,.4)"),W.addColorStop(.12,"rgba(255,255,255,.09)"),W.addColorStop(.88,"rgba(0,0,0,.02)"),W.addColorStop(1,"rgba(0,0,0,.4)"),y.fillStyle=W,y.fillRect(Y*64,0,64,N)}y.fillStyle=o.line,y.fillRect(0,0,B,9)});P.wrapS=In;let O=t.boston?Zn(2048,256,(y,B,N)=>{y.fillStyle=o.wall,y.fillRect(0,0,B,N);for(let W=0;W<9;W++)y.fillStyle=`rgba(${W&1?"0,0,0":"255,255,255"},.03)`,y.fillRect(W*B/9,0,B/9,N),y.fillStyle="rgba(0,0,0,.28)",y.fillRect(W*B/9,0,2,N);y.fillStyle="rgba(255,255,255,.10)",y.fillRect(0,0,B,10),y.fillStyle="rgba(0,0,0,.18)",y.fillRect(0,10,B,4),y.fillRect(0,N-14,B,14);let Y=(W,dt,Ct,St,Xt)=>{y.fillStyle="#16382b",y.fillRect(W-6,dt-6,Ct+12,St+12),y.fillStyle=Xt,y.fillRect(W,dt,Ct,St)};Y(B*.47,N*.3,190,N*.7,"#24483a"),y.strokeStyle="rgba(0,0,0,.35)",y.lineWidth=3;for(let W=1;W<6;W++)y.beginPath(),y.moveTo(B*.47,N*(.3+W*.7/6)),y.lineTo(B*.47+190,N*(.3+W*.7/6)),y.stroke();Y(B*.78,N*.24,150,N*.76,"#2b5a48"),y.fillStyle="rgba(0,0,0,.4)",y.fillRect(B*.78+74,N*.24,3,N*.76),y.fillStyle="#f2efe2",y.font="bold 74px Arial",y.textAlign="center",y.textBaseline="middle",y.fillText(String(Math.round(d[1].r*(t.size||1))),B*.045,N*.62),y.fillText(String(Math.round(d[2].r*(t.size||1))),B*.945,N*.62);for(let W=0;W<260;W++)y.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,y.beginPath(),y.arc(r()*B,N*(.35+r()*.6),1.5+r()*2.5,0,6.2832),y.fill()}):null,K=(y,B,N,Y,W=8)=>{y.fillStyle=Y,y.fillRect(0,0,B,N);for(let dt=0,Ct=0;dt<N;dt+=W,Ct++)for(let St=Ct%2?-W*1.3:0;St<B;St+=W*2.6)y.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,y.fillRect(St+1,dt+1,W*2.6-2,W-2),y.fillStyle="rgba(30,20,15,.35)",y.fillRect(St,dt,W*2.6,1),y.fillRect(St,dt,1,W)},j=t.tex?Zn(512,256,(y,B,N)=>{if(K(y,B,N,"#8a4b38",14),t.tex==="ivy")for(let Y=0;Y<5200;Y++){let W=r()*B,dt=r()**1.25*N;y.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],y.globalAlpha=.85,y.beginPath(),y.ellipse(W,dt,3+r()*6,2+r()*4,r()*3,0,7),y.fill()}y.globalAlpha=1}):null;j&&(j.wrapS=In);let k=y=>j&&(t.tex==="ivy"||d[y].d>=17);if(l||d.slice(0,-1).forEach((y,B)=>{let N=d[B+1],[Y,W]=nn(y.r,y.d),[dt,Ct]=nn(N.r,N.d),[St,Xt]=nn(y.r+1.1,y.d),[se,Fe]=nn(N.r+1.1,N.d),Ae=Math.hypot(dt-Y,Ct-W),ce=B===t.tall,Yt=t.boston&&(B===1||B===2)?B:0;if(p(_([[Ce(Y,W,0),Ce(dt,Ct,0),Ce(dt,Ct,N.h0),Ce(Y,W,y.h1)]],()=>Yt===2?[.12,0,.42,1]:[0,0,ce||Yt?1:Ae/24,1]),new Qe({map:ce?st:Yt?O:k(B)?j:P,roughness:k(B)?.95:.72}),!0),p(_([[Ce(Y,W,y.h1),Ce(dt,Ct,N.h0),Ce(se,Fe,N.h0),Ce(St,Xt,y.h1)]]),m(ce?"#a33428":Yt?"#5d9a80":o.line,{roughness:.6}),!1),Yt){let ge=(Gt,ee)=>{let[Ot,_e]=nn(Gt.r+1.1,Gt.d);return Ce(Ot,_e,ee)};p(_([[ge(y,y.h1),ge(N,N.h0),ge(N,N.h0+1),ge(y,y.h1+1)]]),m("#3f8067",{side:Ue}),!1)}}),!f&&!u)for(let[y,B]of[[d[0],-1],[d.at(-1),1]]){let[N,Y]=nn(y.r,y.d),W=l?16:Math.max(24,y.h1+12);p(new Ge(.28,.28,W,10),m("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(Ce(N,Y,W/2)),p(new Pn(1.4,W-9),new Qe({color:"#ffcf33",transparent:!0,opacity:.45,side:Ue}),!1).position.copy(Ce(N-B*.9,Y,W/2+4))}let T=[],C=[],w=[],F=T,G=[],pt=[],ht=0;function it(y,B,N=.86,Y=F){for(let W=0;W<y.length-1;W++){let dt=y[W],Ct=y[W+1],St=(Ae,ce,Yt)=>Ce(_n(Ae[0],Ae[2],ce),_n(Ae[1],Ae[3],ce),Yt),Xt=(Ae,ce)=>_n(Ae[4],Ae[5],ce/B);w.push([St(dt,0,dt[6]||0),St(Ct,0,Ct[6]||0),St(Ct,0,Ct[4]),St(dt,0,dt[4])]);for(let Ae=0;Ae<B;Ae++){let ce=Ae/B,Yt=(Ae+1)/B,ge=Xt(dt,Ae),Gt=Xt(Ct,Ae),ee=Xt(dt,Ae+1),Ot=Xt(Ct,Ae+1);Y.push([St(dt,ce,ge),St(Ct,ce,Gt),St(Ct,Yt,Gt),St(dt,Yt,ge)],[St(dt,Yt,ge),St(Ct,Yt,Gt),St(Ct,Yt,Ot+ht),St(dt,Yt,ee+ht)]);let _e=St(dt,ce+.45/B,ge),Ie=St(Ct,ce+.45/B,Gt),Ne=Math.floor(_e.distanceTo(Ie)/.98);for(let Ye=0;Ye<Ne;Ye++){let on=(Ye+.5)/Ne;r()<N&&(Ye+W*7)%21>1&&C.push(_e.clone().lerp(Ie,on))}}for(let[Ae,ce]of[[dt,!W],[Ct,W===y.length-2]])if(ce){let Yt=Ae[4]>25?Ae[4]-3:0;w.push([St(Ae,0,Yt),St(Ae,1,Yt),St(Ae,1,Ae[5]+1.5),St(Ae,0,Ae[4]+1.5)])}let se=Ce(Ct[2],Ct[3],Ct[5]),Fe=Ce(dt[2],dt[3],dt[5]);dt[7]!==0&&w.push([Ce(dt[2],dt[3],0),Fe,se,Ce(Ct[2],Ct[3],0)])}}let wt=[],at=(y,B)=>(B||[]).some(([N,Y])=>y>N&&y<Y);if(d.slice(0,-1).forEach((y,B)=>{let N=d[B+1],Y=t.seats[B];if(!Y)return;if(at((y.d+N.d)/2,t.berm)){let Ct=Math.max(y.h1,N.h0)-.6,St=(se,Fe,Ae)=>{let[ce,Yt]=nn(se.r+Fe,se.d);return Ce(ce,Yt,Ae)};wt.push([St(y,1,Ct),St(N,1,Ct),St(N,42,Ct+13),St(y,42,Ct+13)],[St(y,42,Ct+13),St(N,42,Ct+13),St(N,70,-1),St(y,70,-1)]);let Xt=Math.round(St(y,20,0).distanceTo(St(N,20,0))*1.1);for(let se=0;se<Xt;se++){let Fe=r(),Ae=4+r()*34,ce=St(y,Ae,0).lerp(St(N,Ae,0),Fe);ce.y=Ct-.5+Ae/42*13,C.push(ce)}return}let W=Math.max(1,Math.round((N.d-y.d)/9)),dt=[];for(let Ct=0;Ct<=W;Ct++){let St=Ct/W,[Xt,se]=nn(y.r,y.d),[Fe,Ae]=nn(N.r,N.d),ce=_n(Xt,Fe,St),Yt=_n(se,Ae,St),ge=Math.hypot(ce,Yt);dt.push([ce*(1+Y[0]/ge),Yt*(1+Y[0]/ge),ce*(1+Y[1]/ge),Yt*(1+Y[1]/ge),Y[2],Y[3]])}it(dt,Math.max(3,Math.round((Y[1]-Y[0])/3)))}),ht=.65,!l){let y=!!t.boston,B=(Ot,_e)=>xt.map(Ie=>[Ie.x+Ie.nx*Ot(Ie),Ie.y+Ie.ny*Ot(Ie),Ie.x+Ie.nx*(Ot(Ie)+_e),Ie.y+Ie.ny*(Ot(Ie)+_e)]),N=xt.filter(Ot=>!Ot.corner),Y=(Ot,_e,Ie)=>Ce(Ot.x+Ot.nx*_e,Ot.y+Ot.ny*_e,Ie),W=(Ot,_e,Ie,Ne,Ye)=>Ot.slice(0,-1).map((on,Ci)=>{let si=Ot[Ci+1];return[Y(on,on.o+_e(on),Ie),Y(si,si.o+_e(si),Ie),Y(si,si.o+Ne(si),Ye),Y(on,on.o+Ne(on),Ye)]}),dt=Ot=>36+10*Ot.u,Ct=Ot=>()=>Ot,St=(Ot,_e)=>B(Ie=>Ie.o+44*Ot,44*(_e-Ot)).map(Ie=>[...Ie,_n(2.4,23,Ot),_n(2.4,23,_e),Ot?_n(2.4,23,Ot)-.4:0]);y?(it(St(0,11/15),11,.88,G),it(St(11/15,1),4,.86,pt)):it(St(0,1),15,.86),it(N.map(Ot=>{let _e=Ot.o+dt(Ot);return[Ot.x+Ot.nx*_e,Ot.y+Ot.ny*_e,Ot.x+Ot.nx*(_e+30),Ot.y+Ot.ny*(_e+30),31,48,26]}),9,.74,y?G:F);let Xt=m(y?"#1c4a36":o.roof,{side:Ue,roughness:.7}),se=Zn(1024,64,(Ot,_e,Ie)=>{Ot.fillStyle=y?"#16392b":"#1b2636",Ot.fillRect(0,0,_e,Ie);for(let Ne=0;Ne<16;Ne++){let Ye=Ot.createLinearGradient(0,0,0,Ie),on=r()<.8;if(Ye.addColorStop(0,on?"#e9b566":"#33475a"),Ye.addColorStop(1,on?"#6d4a26":"#1b2836"),Ot.fillStyle=Ye,Ot.globalAlpha=.6+r()*.4,Ot.fillRect(Ne*64+4,8,56,Ie-16),on){Ot.fillStyle="#1a1410",Ot.globalAlpha=.7;for(let Ci=0;Ci<3;Ci++)if(r()<.6){let si=Ne*64+12+r()*40;Ot.beginPath(),Ot.arc(si,34,4,0,6.2832),Ot.fill(),Ot.fillRect(si-6,38,12,22)}}}Ot.globalAlpha=1});se.wrapS=In;let Fe=new Qe({map:se,side:Ue,roughness:.3,emissive:"#fff",emissiveMap:se,emissiveIntensity:.45}),Ae=Ot=>dt(Ot)-.25;p(_(W(N,Ae,25.6,Ae,32.4)),Xt,!1),p(_(W(N,Ot=>dt(Ot)-.4,26.7,Ot=>dt(Ot)-.4,30),Ot=>[Ot/4,0,(Ot+1)/4,1]),Fe,!1),p(_(W(xt,Ct(44.1),22,Ct(44.1),26)),Xt,!1);let ce=Ot=>dt(Ot)+9,Yt=Ot=>dt(Ot)+33;p(_(W(N,ce,62,Yt,59)),Xt,!1),p(_(W(N,ce,62,ce,64.4)),Xt,!1),p(_(W(N,ce,64.4,Yt,60.5)),Xt,!1),p(_(W(N,Ot=>dt(Ot)+30.4,47,Ot=>dt(Ot)+30.4,54)),Xt,!1);let ge=[];N.forEach((Ot,_e)=>{if(!(_e%2))for(let[Ie,Ne,Ye]of[[dt(Ot)+24,44,60.4],[40,0,27]])ge.push([Y(Ot,Ot.o+Ie,(Ne+Ye)/2),.9,Ye-Ne,.9])});{let Ot=new jn(new fn(1,1,1),Xt,ge.length),_e=new He;ge.forEach(([Ie,Ne,Ye,on],Ci)=>Ot.setMatrixAt(Ci,_e.compose(Ie,new Gn,new nt(Ne,Ye,on)))),n.add(Ot)}let Gt=N.filter(Ot=>Ot.b>146&&Ot.b<214),ee=Ot=>dt(Ot)+13;p(_(W(Gt,ee,41.5,ee,45)),Xt,!1),p(_(W(Gt,ee,45,Ot=>ee(Ot)-1.6,54),Ot=>[Ot/8,0,(Ot+1)/8,1]),Fe,!1),p(_(W(Gt,Ot=>ee(Ot)-1.7,54,Ot=>ee(Ot)-1.7,62.2)),Xt,!1);for(let Ot of[Gt[0],Gt.at(-1)])p(_([[Y(Ot,Ot.o+ee(Ot),41),Y(Ot,Ot.o+ee(Ot)+18,41),Y(Ot,Ot.o+ee(Ot)+18,62),Y(Ot,Ot.o+ee(Ot)-1.6,62)]]),Xt,!1);for(let Ot of[-1,1]){let _e=(Ot<0?d[0]:d.at(-1)).r,Ie=[.2,.27,.34,.41].map(Ne=>ot(Ot,Ne));p(_(W(Ie,Ct(-3),0,Ct(-3),3.1)),m("#0a0f14",{side:Ue}),!1),p(_([...W(Ie,Ct(-3.4),3.1,Ct(2),3.9),...W(Ie,Ct(-3.4),2.5,Ct(-3.4),3.15)]),m(y?"#1f5a40":o.wall,{side:Ue,roughness:.6}),!0);for(let Ne of[Ie[0],Ie[3]])p(_([[Y(Ne,Ne.o-3.2,0),Y(Ne,Ne.o+1,0),Y(Ne,Ne.o+1,3.6),Y(Ne,Ne.o-3.2,3.1)]]),Xt,!1)}}wt.length&&p(_(wt),m("#33601f",{side:Ue,bumpMap:Vt,bumpScale:.6}),!1);for(let[y,B]of[[G,"#8e2430"],[pt,"#23406b"]])y.length&&p(_(y),m(B,{side:Ue,roughness:.8}),!0);T.length&&p(_(T),m(o.seat,{side:Ue,roughness:.8}),!0),w.length&&p(_(w),m(t.boston?"#1f5a42":"#2b3a47",{side:Ue}),!0);let mt=[],q=new di(new nt(0,1,0),1e5),Dt=l?x_({S:n,V:Ce,pol:nn,add:p,std:m,sheet:_,paper:Zn,rnd:r,spec:t,fence:v,people:C,blown:mt}):null,Tt={value:0},Zt={value:0},Jt=y=>(y.onBeforeCompile=B=>{B.uniforms.hype=Tt,B.uniforms.clock=Zt,B.vertexShader=`uniform float hype;uniform float clock;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},y);for(let y=C.length-1;y>0;y--){let B=Math.floor(r()*(y+1));[C[y],C[B]]=[C[B],C[y]]}let he=C.length,lt=new Wo([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(y=>new me(...y)),7),rt=new Tn(.24,7,5),L=new He,Ut=new ke,Lt=t.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],Bt=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],gt=Jt(m("#fff")),At=Jt(m("#fff",{roughness:.7})),Ht=y=>{let B=new jn(lt,gt,y.length),N=new jn(rt,At,y.length);return y.forEach((Y,W)=>{let dt=.88+r()*.26,Ct=(l?1.5:1)*(t.grow||1),St=(l?2.5:1)*(t.grow||1),Xt=Y.x+(r()-.5)*.3;L.makeScale(dt*Ct,dt*St,dt*Ct).setPosition(Xt,Y.y+(l?1.5:.85)*dt,Y.z),B.setMatrixAt(W,L),B.setColorAt(W,Ut.set(Lt[Math.floor(r()*Lt.length)]).multiplyScalar(.75+r()*.4)),L.makeScale(dt*Ct,dt*Ct,dt*Ct).setPosition(Xt,Y.y+(l?3.15:1.62)*dt,Y.z),N.setMatrixAt(W,L),N.setColorAt(W,Ut.set(Bt[Math.floor(r()*5)]))}),B.receiveShadow=N.receiveShadow=!0,B.frustumCulled=N.frustumCulled=!1,n.add(B,N),{n:y.length,m:[B,N]}},$t=[Ht(C.filter(y=>y.z<=60)),Ht(C.filter(y=>y.z>60))],I=Zn(128,128,(y,B)=>{let N=y.createRadialGradient(64,64,0,64,64,64);N.addColorStop(0,"rgba(255,250,230,1)"),N.addColorStop(.18,"rgba(255,244,214,.5)"),N.addColorStop(.5,"rgba(255,236,200,.12)"),N.addColorStop(1,"rgba(255,230,190,0)"),y.fillStyle=N,y.fillRect(0,0,B,B)}),S=[],X=[],It=m("#3b4756",{metalness:.5,roughness:.5});for(let[y,B,N]of l?t.night?M_(v):[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!t.boston&&!l){let Ne=Math.atan2(y,B)/Xe;Math.abs(Ne)<45&&([y,B]=nn(v(Ne)+56,Ne))}let Y=new Bn,W=l?2:6,dt=l?4:10,Ct=l?3.5:2.25,St=l?4.6:2.25,Xt=dt*Ct,se=W*St;Y.position.copy(Ce(y,B,N)),Y.lookAt(Ce(0,70,0)),n.add(Y),S.push([Y,y,B]);for(let Ne=0;Ne<W;Ne++)for(let Ye=0;Ye<dt;Ye++){let on=new zn;on.position.set((Ye-(dt-1)/2)*Ct,(Ne-(W-1)/2)*St,.75),Y.add(on),X.push(on)}Y.updateMatrixWorld(!0);let Fe=[],Ae=(Ne,Ye,on)=>Y.localToWorld(new nt(Ne,Ye,on)),ce=(Ne,Ye,on,Ci=on)=>{let si=Ye.clone().sub(Ne),_a=si.length(),ar=new He,so=new He().lookAt(Ne,Ye,Math.abs(si.y)>.95*_a?new nt(1,0,0):new nt(0,1,0));ar.compose(Ne.clone().add(Ye).multiplyScalar(.5),new Gn().setFromRotationMatrix(so),new nt(on,Ci,_a)),Fe.push(ar)};for(let Ne of Y.children){let Ye=new He().compose(new nt(Ne.position.x,Ne.position.y,.15),new Gn,new nt(l?2.5:1.95,l?2.1:1.95,1.1));Fe.push(Ye.premultiply(Y.matrixWorld))}for(let Ne=0;Ne<W;Ne++){let Ye=(Ne-(W-1)/2)*St;ce(Ae(-Xt/2,Ye,-.7),Ae(Xt/2,Ye,-.7),l?.7:.4)}if(!l){for(let Ne of[-1,-.34,.34,1])ce(Ae(Ne*Xt/2,-se/2,-.9),Ae(Ne*Xt/2,se/2,-.9),.45);ce(Ae(-Xt/2,-se/2-1.4,-.4),Ae(Xt/2,-se/2-1.4,-.4),3,.35),ce(Ae(-Xt/2,-se/2+1.4,-2),Ae(Xt/2,-se/2+1.4,-2),.22)}let Yt=Math.hypot(y,70-B),ge=-y/Yt,Gt=(70-B)/Yt,ee=(Ne,Ye)=>Ce(y-ge*2.7+Gt*Ne,B-Gt*2.7-ge*Ne,Ye),Ot=N+se/2-1.2;if(l)ce(ee(0,-26),ee(0,Ot),1.15);else{for(let Ye of[-4.2,4.2])ce(ee(Ye,0),ee(Ye,Ot),1.15);for(let Ye=4,on=0;Ye<N-12;Ye+=9,on++)ce(ee(-4.2,Ye),ee(4.2,Ye),.5),ce(ee(on%2?4.2:-4.2,Ye),ee(on%2?-4.2:4.2,Ye+9),.45)}let _e=new jn(new fn(1,1,1),It,Fe.length);Fe.forEach((Ne,Ye)=>_e.setMatrixAt(Ye,Ne)),_e.frustumCulled=!1,n.add(_e),S.push([_e,y,B]);let Ie=new ws(new ms({map:I,blending:_i,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));Ie.scale.set(...t.night?[96,74,1]:[68,52,1]);{let Ne=Math.hypot(y,B-70);Ie.position.copy(Ce(y-6.5*y/Ne,B-6.5*(B-70)/Ne,N))}n.add(Ie),S.push([Ie,y,B])}{let y=new jn(new ji(l?.98:.86,12),new tn({color:new ke(6,5.6,4.8),fog:!1}),Math.max(1,X.length));y.visible=X.length>0,y.frustumCulled=!1,X.forEach((B,N)=>y.setMatrixAt(N,B.matrixWorld)),n.add(y),S.bulbs=y}let Nt=n.children.length;t.props&&p_({S:n,V:Ce,pol:nn,add:p,std:m,sheet:_,paper:Zn,rnd:r,W:d,spec:t,fence:v,within:at,bricks:K,steel:It,glow:I,clock:Zt,mix:_n,blown:mt}),n.children.slice(Nt).forEach(y=>y.traverse(B=>{if(!B.material||B===A)return;let N=B.isInstancedMesh?(B.computeBoundingBox(),B.boundingBox):B.geometry?.boundingBox||(B.geometry?.computeBoundingBox?.(),B.geometry?.boundingBox);N&&N.max.y+B.position.y>24&&[].concat(B.material).forEach(Y=>{Y.clippingPlanes=[q]})})),e.localClippingEnabled=!0;let re=n.children.length,ie=l?[]:m_({S:n,V:Ce,pol:nn,add:p,std:m,paper:Zn,W:d,spec:t,fence:v,veil:q});E.push(...n.children.slice(re)),t.day&&!l&&y_({S:n,V:Ce,paper:Zn,props:n.children.slice(Nt,re),sky:b,air:x,key:A,side:Q,back:U,near:S,city:E,stars:D}),t.night&&v_({S:n,V:Ce,paper:Zn,rnd:r,sky:b,air:x,key:A,side:Q,back:U,glow:I,own:l});let yt=document.createElement("canvas");yt.width=768,yt.height=c?548:320;let Rt=new Br(yt);Rt.colorSpace=Yn;function Qt(y,B){let N=yt.getContext("2d");if(c)return Ft(N);if(h||f)return H(N);if(l)return fe(N,B);N.fillStyle="#050b18",N.fillRect(0,0,768,320),N.textAlign="center",N.fillStyle="#f5a623",N.font="400 92px 'Bebas Neue',Impact,sans-serif",N.fillText(y,384,112,700),N.fillStyle="#fff",N.font="400 170px 'Bebas Neue',Impact,sans-serif",N.fillText(B,384,280,700),N.fillStyle="rgba(0,0,0,.28)";for(let Y=0;Y<320;Y+=4)N.fillRect(0,Y,768,1.4);Rt.needsUpdate=!0}function fe(y,B){y.fillStyle="#f4f5f2",y.fillRect(0,0,768,320),y.fillStyle="#1c3fa0",y.fillRect(12,84,744,224),y.textAlign="center",y.fillStyle="#1c3fa0",y.font="400 78px 'Bebas Neue',Impact,sans-serif",y.fillText(t.name||"HOME FIELD",384,70,720),y.fillStyle="#0a1330",y.fillRect(150,100,468,130),y.fillStyle="#ffb52e",y.font="400 132px 'Bebas Neue',Impact,sans-serif",y.fillText(B,384,214,440),y.fillStyle="#fff",y.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[N,Y,W]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])y.fillText(N,Y,W);y.fillStyle="#0a1330",y.fillRect(48,142,68,84),y.fillRect(652,142,68,84),y.fillStyle="#ff5a3a",y.font="400 78px 'Bebas Neue',Impact,sans-serif",y.fillText("0",82,212),y.fillText("0",686,212),Rt.needsUpdate=!0}function H(y){let Y=(dt,Ct,St,Xt)=>{y.fillStyle="#12151a",y.fillRect(dt,Ct,St,Xt)},W=(dt,Ct,St,Xt)=>{y.fillStyle="#f4f6f8",y.font=`bold ${Xt}px Arial,sans-serif`,y.fillText(dt,Ct,St)};y.fillStyle="#e9ecef",y.fillRect(0,0,768,320),y.fillStyle="#2446a4",y.fillRect(8,8,752,304),y.textAlign="center",y.textBaseline="alphabetic",W("HOME",150,66,58),W("GUEST",618,66,58),Y(92,82,116,100),Y(560,82,116,100),Y(352,26,64,104),W("INN",384,178,46),W("BALL",150,244,40),W("STRIKE",384,244,40),W("OUT",618,244,40),Y(96,260,108,32),Y(346,260,76,32),Y(580,260,76,32),Rt.needsUpdate=!0}function Ft(y){let N=(W,dt,Ct,St)=>{y.fillStyle="#23282c",y.fillRect(W,dt,Ct,St),y.fillStyle="#1a0d10",y.fillRect(W+6,dt+6,Ct-12,St-12)},Y=(W,dt,Ct,St)=>{y.fillStyle="#f3f5f6",y.font=`bold ${St}px Georgia,'Times New Roman',serif`,y.fillText(W,dt,Ct)};y.fillStyle="#f3f5f6",y.fillRect(0,0,768,548),y.fillStyle="#2c5bb0",y.fillRect(9,9,750,530),y.fillStyle="#f3f5f6",y.fillRect(9,262,750,9),y.fillRect(9,376,750,9),y.fillRect(272,270,7,108),y.fillRect(508,270,7,108),y.textAlign="center",y.textBaseline="alphabetic",Y("HOME",134,62,58),Y("INN",384,62,58),Y("GUEST",634,62,58),N(24,74,220,168),N(328,74,112,168),N(524,74,220,168),Y("BALL",141,318,46),Y("STRIKE",393,318,46),Y("OUT",634,318,46),N(42,326,198,44),N(326,326,134,44),N(566,326,136,44),N(26,428,66,60),Y("HIT",154,476,46),Y("ERROR",582,476,46),N(676,428,66,60),Rt.needsUpdate=!0}let Mt,Wt=[0,1];if(c){let y=new Bn,B=(St,Xt)=>[(St+Xt)*Math.SQRT1_2,(St-Xt)*Math.SQRT1_2],[N,Y]=B(128,25),W=-133*Xe,dt=Mt=new Oe(new Pn(12.4,8.85),new tn({map:Rt,fog:!1})),Ct=new Oe(new fn(12.7,9.1,.7),m("#26479a"));y.position.copy(Ce(N,Y,11.4)),y.rotation.y=W,dt.position.z=.4,Ct.castShadow=!0,y.add(Ct,dt);for(let St of[-3.4,3.4]){let Xt=new Oe(new fn(1.1,11.4,.8),m("#b9ab93"));Xt.position.set(St,-5.7,-.5),Xt.castShadow=!0,y.add(Xt)}n.add(y),y.updateMatrixWorld(!0)}else if(l){let y=h||f,B=new Bn,[N,Y]=y?[-134.4,103.2]:[-101,73],W=y?.28:.3,dt=y?17:12;B.position.copy(Ce(N,Y,dt)),B.lookAt(y?Ce(0,30,13):Ce(8,6,9));let Ct=new Oe(new fn(52*W,22.3*W,.8),m("#83898d")),St=Mt=new Oe(new Pn(51,21.3),new tn({map:Rt,fog:!1}));St.scale.setScalar(W),St.position.z=.45,Ct.castShadow=!0,B.add(Ct,St),n.add(B),B.updateMatrixWorld(!0),u&&n.remove(B);for(let Xt of[-3.8,3.8]){let se=new Oe(new fn(1.1,dt+1,.9),m(y?"#3b3a3c":"#6a5a48"));se.position.set(Xt,-dt/2-(y?4:1),-.8),se.castShadow=!0,B.add(se)}}else{let[y,B]=nn(t.board?.[1]||262,t.board?.[0]??4),N=new Bn,Y=t.board?.[2]||47;N.position.copy(Ce(y,B,Y)),N.lookAt(Ce(0,0,32));let W=new Oe(new fn(54,24,2),m("#1a2433",{metalness:.3})),dt=Mt=new Oe(new Pn(51,21.3),new tn({map:Rt,toneMapped:!1,fog:!1}));dt.position.z=1.1,N.add(W,dt),n.add(N),N.updateMatrixWorld(!0);for(let Ct of[-18,18])p(new Ge(.8,.8,Y-11,8),It,!1).position.copy(Ce(y+Ct,B+1,(Y-11)/2-.5))}Qt("CAGE NIGHT","PLAY BALL");let qt=[];function ae(y){let B=JSON.stringify(y)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(B!==qt.key){qt.forEach(N=>{n.remove(N.g),N.g.traverse(Y=>{Y.geometry?.dispose();for(let W of[].concat(Y.material||[]))W.map?.dispose(),W.dispose()})}),qt=[],qt.key=B;for(let N of y){let Y=N.id==="ramp",W=256,dt=Math.round(W*N.w/(Y?16:N.tall)),Ct=Zn(Math.min(1024,dt),W,(ce,Yt,ge)=>{ce.fillStyle=Y?"#b45309":"#1740a8",ce.fillRect(0,0,Yt,ge);let Gt=ce.createLinearGradient(0,0,0,ge);if(Gt.addColorStop(0,"rgba(255,255,255,.16)"),Gt.addColorStop(1,"rgba(0,0,0,.25)"),ce.fillStyle=Gt,ce.fillRect(0,0,Yt,ge),ce.strokeStyle="#fff",ce.lineWidth=14,ce.strokeRect(7,7,Yt-14,ge-14),Y){ce.fillStyle="rgba(255,255,255,.9)";for(let Ot of[.62,.74,.86])ce.beginPath(),ce.moveTo(Yt*.3,ge*(Ot+.06)),ce.lineTo(Yt*.5,ge*(Ot-.03)),ce.lineTo(Yt*.7,ge*(Ot+.06)),ce.lineTo(Yt*.7,ge*(Ot+.02)),ce.lineTo(Yt*.5,ge*(Ot-.07)),ce.lineTo(Yt*.3,ge*(Ot+.02)),ce.fill()}let ee=Math.min(ge*(Y?.5:.84),Yt*.52);ce.fillStyle="#fff",ce.font=`400 ${ee}px 'Bebas Neue',Impact,sans-serif`,ce.textAlign="center",ce.textBaseline="middle",ce.fillText(N.pts,Yt/2,ge*(Y?.3:.5)+ee*.06,Yt-40)}),St=new Bn;St.position.copy(Ce(N.x,N.y,0)),St.rotation.y=-N.deg*Xe;let Xt=new Qe({map:Ct,roughness:.6,emissive:"#fff",emissiveMap:Ct,emissiveIntensity:.32}),se=m("#1a2433"),Fe=new Bn;St.add(Fe);let Ae=(ce,Yt,ge,Gt,ee,Ot=Fe)=>{let _e=new Oe(ce,Yt);return _e.position.set(ge,Gt,ee),_e.castShadow=_e.receiveShadow=!0,Ot.add(_e),_e};if(Y){let ce=Math.atan2(N.tall,16),Yt=Ae(new fn(N.w,.4,16/Math.cos(ce)),[se,se,Xt,se,se,se],0,N.tall/2,0);Yt.rotation.x=ce;let ge=new Rs([new me(-8,0),new me(8,0),new me(8,N.tall)]),Gt=new Oe(new Ho(ge,{depth:N.w-.4,bevelEnabled:!1}),se);Gt.rotation.y=Math.PI/2,Gt.position.set(-N.w/2+.2,-.15,0),Gt.castShadow=!0,Fe.add(Gt)}else{Fe.position.y=N.up,Ae(new fn(N.w,N.tall,.5),[se,se,se,se,Xt,se],0,N.tall/2,0);for(let ce of[-.36,.36])N.up&&Ae(new Ge(.28,.28,N.up,8),It,ce*N.w,N.up/2,-.1,St)}n.add(St),qt.push({id:N.id,g:St,tip:Fe,lit:Xt,ramp:Y,at:-1})}e.shadowMap.needsUpdate=!0}}let be=null,ne="";function ze(y,B){let N=[y,B,!!document.fonts?.check?.("20px 'Bebas Neue'")].join();if(N===ne||(ne=N,be&&(n.remove(be),be.traverse(Gt=>{Gt.geometry?.dispose();for(let ee of[].concat(Gt.material||[]))ee.map?.dispose(),ee.dispose()}),be=null),e.shadowMap.needsUpdate=!0,!y))return;let Y=be=new Bn,W=4,dt=[],Ct=[],St=[],Xt=Gt=>y<v(Gt)-2,se=(Gt,ee,Ot=0)=>Ce(...nn(y+Ot,Gt),ee),Fe=1.5;for(let Gt=-45;Gt<45-.01;Gt+=Fe)!Xt(Gt)||!Xt(Gt+Fe)||(dt.push([se(Gt,.1),se(Gt+Fe,.1),se(Gt+Fe,W),se(Gt,W)]),Ct.push([se(Gt,W-.1,-.3),se(Gt+Fe,W-.1,-.3),se(Gt+Fe,W+.32,0),se(Gt,W+.32,0)]));for(let Gt=-45;Gt<=45;Gt+=10/y/Xe)Xt(Gt)&&St.push(se(Gt,W/2,.12));let Ae=Zn(256,128,(Gt,ee,Ot)=>{Gt.clearRect(0,0,ee,Ot),Gt.fillStyle="rgba(255,106,19,.45)",Gt.fillRect(0,0,ee,Ot),Gt.strokeStyle="rgba(255,122,40,.95)",Gt.lineWidth=5;for(let _e=0;_e<=ee;_e+=32)Gt.beginPath(),Gt.moveTo(_e,0),Gt.lineTo(_e,Ot),Gt.stroke();for(let _e=0;_e<=Ot;_e+=32)Gt.beginPath(),Gt.moveTo(0,_e),Gt.lineTo(ee,_e),Gt.stroke()});Ae.wrapS=In;let ce=(Gt,ee,Ot)=>{let _e=new Oe(Gt,ee);return _e.castShadow=!!Ot,Y.add(_e),_e};if(!dt.length){n.add(Y);return}ce(_(dt,Gt=>[Gt*.33,0,Gt*.33+.33,1]),new Qe({map:Ae,transparent:!0,depthWrite:!1,side:Ue,roughness:.9,emissive:"#ff6a13",emissiveIntensity:.3}),!0).renderOrder=1,ce(_(Ct),new Qe({color:"#ffd21f",side:Ue,roughness:.6,emissive:"#ffd21f",emissiveIntensity:.25}));let Yt=new jn(new Ge(.11,.11,W+.5,6),m("#f4f4f4"),St.length),ge=new He;St.forEach((Gt,ee)=>Yt.setMatrixAt(ee,ge.makeTranslation(Gt.x,Gt.y,Gt.z))),Y.add(Yt);for(let Gt of[-27,0,27])if(Xt(Gt-3)&&Xt(Gt+3)){let ee=Zn(256,96,(_e,Ie,Ne)=>{_e.fillStyle="#12306f",_e.fillRect(0,0,Ie,Ne),_e.strokeStyle="#ffd21f",_e.lineWidth=8,_e.strokeRect(4,4,Ie-8,Ne-8),_e.fillStyle="#fff",_e.font="400 88px 'Bebas Neue',Impact,sans-serif",_e.textAlign="center",_e.textBaseline="middle",_e.fillText(B,Ie/2,Ne/2+6)}),Ot=ce(new Pn(9.6,3.6),new Qe({map:ee,side:Ue,roughness:.7,emissive:"#fff",emissiveMap:ee,emissiveIntensity:.35}));Ot.position.copy(se(Gt,2.1,-.35)),Ot.rotation.y=-Gt*Xe}n.add(Y)}let Ee=[],ye=(y,B,N,Y,W)=>{let dt=y.index?y.toNonIndexed():y;dt.translate(N,Y,W),dt.deleteAttribute("uv");let Ct=new ke(B),St=dt.attributes.position.count,Xt=new Float32Array(St*3);for(let se=0;se<St;se++)Xt.set([Ct.r,Ct.g,Ct.b],se*3);return dt.setAttribute("color",new wn(Xt,3)),dt},qe=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],yn=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],Xn={},Ms=()=>Xn.m||=new Qe({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),zs=()=>Xn.d||=new tn({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),$r=new ji(1,16).rotateX(-Math.PI/2);function z({shirt:y,hat:B,skin:N,hair:Y,long:W,glove:dt,helmet:Ct,pants:St="#dfe4ec"}){let Xt=(Ot,_e)=>ye(new Es(.17,1.3,3,6).rotateZ(Ot>0?.55:-.55).rotateX(-.5),_e?N:y,Ot,3.35,.3),se=[ye(new Ge(.62,.52,1.9,10),y,0,3.35,0),ye(new Tn(.42,10,8),N,0,4.72,0),ye(new Ge(.54,.54,.16,10),B,0,2.42,0),Xt(.82),Xt(-.82),ye(new Tn(.2,7,5),N,1.2,2.72,.66)];Ct?se.push(ye(new Tn(.52,12,8,0,7,0,1.75),B,0,4.78,0),ye(new Ge(.44,.44,.08,10),B,0,4.86,.34)):se.push(ye(new Tn(.45,10,6,0,7,0,1.5),B,0,4.8,0),ye(new Ge(.42,.42,.07,10),B,0,4.86,.3)),Y&&se.push(ye(new Tn(.4,8,6),Y,0,4.6,-.12)),W&&se.push(ye(new Es(.17,.7,3,6),Y,0,4.05,-.45)),dt?se.push(ye(new Tn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):se.push(ye(new Tn(.2,7,5),N,-1.2,2.72,.66));let Fe=Rc([ye(new Es(.24,1.6,3,7),St,0,-1.05,0),ye(new Es(.2,.5,3,6),B,0,-1.6,.02),ye(new fn(.4,.26,.8),"#14181f",0,-2.2,.14)]),Ae=Rc(se),ce=new Bn,Yt=new Bn,ge=new Oe(Ae,Ms()),Gt=[-.3,.3].map(Ot=>{let _e=new Oe(Fe,Ms());return _e.position.set(Ot,2.35,0),_e}),ee=new Oe($r,zs());return ee.position.y=.1,ee.scale.setScalar(1.1),Yt.add(ge,...Gt),ce.add(Yt,ee),n.add(ce),{g:ce,up:Yt,l:Gt,own:[Ae,Fe]}}let V=y=>{n.remove(y.g),y.own.forEach(B=>B.dispose())},tt=1.45*(t.grow||1);function et(y,B){let N=y.map(dt=>[dt.tall,dt.look].join()).join("/")+B;if(Ee.key===N&&Ee.length===y.length){Ee.forEach((dt,Ct)=>{dt.home=y[Ct]});return}Ee.forEach(V),Ee=[],Ee.key=N;let[Y,W]=B||["#e9edf4","#17305e"];for(let dt of y){let Ct=dt.look>=0,St=z({shirt:Y,hat:W,skin:Ct?qe[dt.look%9]:"#c98f68",hair:Ct?yn[dt.look%9]:null,long:Ct&&[3,6,8].includes(dt.look),glove:!0,pants:B?"#eceff4":"#dfe4ec"}),Xt=tt*(dt.tall||58)/58,se=dt.wide||1;St.g.scale.set(Xt*se,Xt,Xt*se),dt.name==="the catcher"&&St.g.scale.set(1.2*se,.8*Xt/tt,1.2*se),St.home=dt,Ee.push(St)}}let J=(y,B,N,Y,W,dt,Ct,St)=>{y.g.position.copy(Ce(B,N,0));let Xt=Math.atan2(Math.sin(W-y.g.rotation.y),Math.cos(W-y.g.rotation.y));y.g.rotation.y+=Xt*.25;let se=Math.sin(dt*15+Ct);y.l[0].rotation.x=Y?se*.85:-.22,y.l[1].rotation.x=Y?-se*.85:.1,y.up.position.y=Y?Math.abs(se)*.16:0,y.up.rotation.x=Y?St:.1};function zt(y,B){Ee.forEach((N,Y)=>{let W=kt?.men?.[Y];W?.b&&y>W.b.t0&&(W={x0:W.x1,y0:W.y1,...W.b});let dt=W?dn((y-W.t0)/Math.max(.01,W.t1-W.t0),0,1):0,Ct=W?_n(W.x0,W.x1,dt):N.home.x,St=W?_n(W.y0,W.y1,dt):N.home.y,Xt=!!W&&dt>0&&dt<1&&Math.hypot(W.x1-W.x0,W.y1-W.y0)>2,se=de.visible?de.position:null;J(N,Ct,St,Xt,Xt?Math.atan2(W.x1-W.x0,-(W.y1-W.y0)):se?Math.atan2(se.x-Ct,se.z+St):Math.atan2(-Ct,St),B,Y,.2)})}let te=[];function Et(y,B=Mn){y.forEach((N,Y)=>{let W=N.kit.join();if(te[Y]?.kit!==W){te[Y]&&V(te[Y]);let dt=z({shirt:N.kit[0],hat:N.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});dt.kit=W,dt.g.scale.setScalar(tt),dt.g.position.copy(Ce(N.x,N.y)),dt.g.rotation.y=Math.atan2(N.dx||0,-(N.dy||1)),te[Y]=dt}te[Y].g.visible=!0,J(te[Y],N.x,N.y,N.go,N.go?Math.atan2(N.dx,-N.dy):Math.atan2(-N.x,N.y),B,Y*2,.28)});for(let N=y.length;N<te.length;N++)te[N]&&(te[N].g.visible=!1)}let de=new Oe(new Tn(1,20,14),new Qe({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),jt=new ws(new ms({map:I,blending:_i,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),Kt=new Oe(new ji(1,20).rotateX(-Math.PI/2),new tn({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),Me=new Oe(new Xo(1.6,2.2,36).rotateX(-Math.PI/2),new tn({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Ue}));n.add(de,jt,Kt,Me),de.visible=jt.visible=Kt.visible=Me.visible=!1;let xe=!1,kt=null,oe=[],Te=null,pe=null,M=null,Z=!1,$=!1,ut=0,bt=0,le=3200,Se=new Float32Array(le*3),ue=new Float32Array(le*3),ve=new Float32Array(le*3),Pe=new Float32Array(le).fill(-9),Be=new un;Be.setAttribute("position",new wn(Se,3)),Be.setAttribute("color",new wn(ue,3));let Je=new Qi(Be,new Fi({size:9.5,map:I,vertexColors:!0,transparent:!0,blending:_i,depthWrite:!1,toneMapped:!1,fog:!1}));Je.frustumCulled=!1,Je.visible=!1,n.add(Je);let Le=0,en=0,Mn=0,vn=0;function xn(y){let N=Math.atan2(Sn.x,-Sn.z)/Xe,[Y,W]=nn(250+Math.random()*40,N+(Math.random()-.5)*30),dt=62+Math.random()*44,Ct=Ut.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),St=Ce(Y,W,dt);for(let Xt=0;Xt<190;Xt++){let se=vn++%le,Fe=Math.random()*6.283,Ae=Math.random()*2-1,ce=(26+(Xt%3===0?9:0))*(.8+Math.random()*.3),Yt=Math.sqrt(1-Ae*Ae);Se.set([St.x,St.y,St.z],se*3),ve.set([Math.cos(Fe)*Yt*ce,Ae*ce,Math.sin(Fe)*Yt*ce],se*3),ue.set([Ct.r*1.5+.08,Ct.g*1.5+.08,Ct.b*1.5+.08],se*3),Pe[se]=y}}let Fn=90,De=new Float32Array(Fn*3).fill(-999),On=new Float32Array(Fn*3),cn=new Float32Array(Fn*3),hi=new un;hi.setAttribute("position",new wn(De,3)),hi.setAttribute("color",new wn(cn,3));let Cn=new Qi(hi,new Fi({size:3.4,vertexColors:!0,fog:!1}));Cn.frustumCulled=!1,Cn.visible=!1,n.add(Cn);let rs=!1;function Vi(y){rs=Cn.visible=!0;for(let B=0;B<Fn;B++){De.set([y.x+(Math.random()-.5)*16,y.y+(Math.random()-.5)*14,y.z+(Math.random()-.5)*16],B*3),On.set([(Math.random()-.5)*26,Math.random()*16-3,(Math.random()-.5)*26],B*3);let N=Ut.set(["#6f8f45","#4d6e33","#8fa85a","#7a5a38"][B%4]);cn.set([N.r,N.g,N.b],B*3)}hi.attributes.color.needsUpdate=!0}let Ei=Ce(0,-62,31),rn=Ce(0,105,15),je=Ei.clone(),Sn=rn.clone(),hn=new nt,bn=new nt,qn=0,Ri=0,du=0,Kr=40,Qr=1,jr=null,Ic=0,da=1,os=0,ks=0,pu=new nt;function mu(y){let B=1-Math.exp(-y*2.6);Qr+=((Hi&&!Ke?Pc():kt&&to?Z?1.04:Ke?1.2:1.24:!kt&&l&&!Z?Ee.length?1.2:1.3:!kt&&Ee.length&&!Z?1.16:1)-Qr)*B,jr+=(Ic-jr)*B,s.fov=Math.min(104,Kr*Qr),s.setViewOffset(qn,Ri,0,jr*Ri,qn,Ri),s.updateProjectionMatrix(),Je.material.size=3.9/Math.tan(s.fov*Xe/2)}let to=!1,Ke=null,rr=420,Gs=new Float32Array(rr*3).fill(-999),pa=new Float32Array(rr*3),eo=new Float32Array(rr*3),ma=new Float32Array(rr).fill(-9),no=new un;no.setAttribute("position",new wn(Gs,3)),no.setAttribute("color",new wn(eo,3));let as=new Qi(no,new Fi({size:4,map:I,vertexColors:!0,transparent:!0,blending:_i,depthWrite:!1,toneMapped:!1,fog:!1}));as.frustumCulled=!1,as.renderOrder=9,as.visible=!1,n.add(as);let qd=0,ga=0;function Yd(y,B,N,Y){if(B<1&&B*kt.pts.length<(kt.at||1e9)){ga+=Y*230;let W=new nt;for(;ga>=1;){ga--;let dt=qd++%rr,Ct=Math.min(B,Math.random()*(dt%2?.7:.14)/kt.secs),St=.8+Ct*6;Te.getPoint(Math.max(0,B-Ct),W),!(pn.low&&!pn.back&&!Ke&&W.distanceTo(je)<26)&&(Gs.set([W.x+(Math.random()-.5)*St,W.y+(Math.random()-.5)*St,W.z+(Math.random()-.5)*St],dt*3),pa.set([(Math.random()-.5)*5,4+Math.random()*9,(Math.random()-.5)*5],dt*3),eo.set([1,.42+Math.random()*.3,.06],dt*3),ma[dt]=N)}}for(let W=0;W<rr;W++){let dt=N-ma[W],Ct=W*3;if(dt>.85||dt<-.05){Gs[Ct+1]=-999;continue}Gs[Ct]+=pa[Ct]*Y,Gs[Ct+1]+=pa[Ct+1]*Y,Gs[Ct+2]+=pa[Ct+2]*Y,eo[Ct]*=Math.exp(-Y*2.2),eo[Ct+1]*=Math.exp(-Y*4.6),eo[Ct+2]*=Math.exp(-Y*7)}as.material.size=dn(y.distanceTo(s.position)*.055,3.5,14),no.attributes.position.needsUpdate=no.attributes.color.needsUpdate=!0}let gu=[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]],xu=[[.3,1,"#ffc22e"],[.7,.8,"#ff2a08",1],[1.5,.32,"#ff2200",1]];function _u(y){oe.forEach(B=>{n.remove(B),B.geometry.dispose()}),oe=[];for(let[B,N,Y,W]of kt.hot?[...xu,...kt.at?gu:[]]:gu){let dt=B*y,Ct=new Oe(new Js(pe,160,dt,7),new tn({color:Y,transparent:N<1,opacity:N,depthWrite:N===1,blending:N<1&&!W?_i:_s,toneMapped:!1,fog:!1}));W?Ct.renderOrder=B>1?6:7:kt.hot&&(Ct.renderOrder=8),Ct.geometry.setDrawRange(0,0),Ct.userData.after=kt.hot&&!xu.some(St=>St[2]===Y),B>1&&(Ct.userData.wide=N),oe.push(Ct),n.add(Ct)}}let yu=4.4,Zd=2.6,Mu=y=>!!y&&y.call==="over"&&y.pts.length>20,vu=Math.max(0,...t.seats.map(y=>y?(y[3]-29.6)*1.9:0));function Jd(){let y=kt.pts.filter((ce,Yt)=>Yt%8===0||Yt===kt.pts.length-1).map(ce=>Ce(...ce)),B=y.at(-1),N=B.x<=0?1:-1,[Y,W]=nn((N<0?d[0]:d.at(-1)).r,45*N),dt=Ce(Y,W),Ct=Ce(B.x/2,-B.z/2),St=dt.clone().sub(Ct).setY(0).normalize().multiplyScalar(.45).addScaledVector(dt.clone().normalize(),.55).normalize(),Xt=new nt,se=Kr*(Z?1.04:1.2)*Xe/2,Fe=Math.atan(Math.tan(se)*qn/Ri),Ae=null;for(let ce=26;ce<=170;ce+=8){Xt.copy(dt).addScaledVector(St,ce),Xt.y=33+ce*.235+vu;let Yt=[...y,...Z?[]:[Ce(0,-40)]].map(on=>Math.atan2((on.x-Xt.x)*St.z-(on.z-Xt.z)*St.x,-(on.x-Xt.x)*St.x-(on.z-Xt.z)*St.z)),ge=y.map(on=>Math.atan2(on.y-Xt.y,Math.hypot(on.x-Xt.x,on.z-Xt.z))),Gt=Math.min(...Yt),ee=Math.max(...Yt),Ot=Math.min(...ge),_e=Math.max(...ge),Ie=(Gt+ee)/2,Ne=(Ot+_e)/2,Ye=new nt(-St.x*Math.cos(Ie)+St.z*Math.sin(Ie),0,-St.z*Math.cos(Ie)-St.x*Math.sin(Ie));if(Ae={E:Xt.clone(),A:Xt.clone().addScaledVector(Ye,150).setY(Xt.y+Math.tan(Ne)*150),mid:Ct},(ee-Gt)/2<Fe*.88&&(_e-Ot)/2<se*.74)break}return Ae}let Hi=null,xa=null,Su=!1;function bu(y){if(y!==Su){if(Su=y,!xa){xa=[];let B=new mi;for(let N of n.children)N.isLight||N.isSprite||N.isPoints||N===de||N===jt||N===Kt||N===Me||(B.setFromObject(N),!B.isEmpty()&&B.min.z>2.5&&B.max.y>.8&&B.min.z<140&&xa.push(N))}for(let B of xa)y?(B.userData.was=B.visible,B.visible=!1):B.visible=B.userData.was}}let Pc=()=>Z?.74:1.7,Tu=(y,B)=>Math.atan2(y,B)/Xe;function $d(){let y=kt.pts.length,B=kt.cut<1/0?y-1:kt.hit??y-1,N=kt.pts.filter((ce,Yt)=>Yt%8===0||Yt===B||Yt===y-1).map(ce=>Ce(...ce)),[Y,W]=kt.pts[B],dt=dn(Tu(Y,W),-60,60),Ct=dt===0?-14:-Math.sign(dt)*16,St=(dt*.62+Ct)*Xe,Xt=[...N,Ce(0,-1.5,0),Ce(...nn(46,dt*.5),0)],se=Kr*Pc()*Xe/2,Fe=Math.atan(Math.tan(se)*qn/Ri),Ae=null;for(let ce=17;ce<=260;ce+=3+ce*.03){let Yt=9+Math.min(ce,100)*.5,ge=Ce(-Math.sin(St)*ce,-Math.cos(St)*ce,Yt),Gt=Xt.map(Jn=>Jn.clone().sub(ge)),ee=0,Ot=0,_e,Ie=!1,Ne=Tu(Gt.reduce((Jn,Ii)=>Jn+Ii.x/Ii.length(),0),-Gt.reduce((Jn,Ii)=>Jn+Ii.z/Ii.length(),0))*Xe,Ye=Jn=>{let Ii=Math.atan2(Jn.x,-Jn.z)-Ne;return Math.atan2(Math.sin(Ii),Math.cos(Ii))},on=Gt.map(Ye),Ci=Gt.map(Jn=>Math.atan2(Jn.y,Math.hypot(Jn.x,Jn.z)));ee=Ne+(Math.min(...on)+Math.max(...on))/2,Ot=(Math.min(...Ci)+Math.max(...Ci))/2,_e=new nt(Math.sin(ee)*Math.cos(Ot),Math.sin(Ot),-Math.cos(ee)*Math.cos(Ot));let si=new nt(Math.cos(ee),0,Math.sin(ee)),_a=si.clone().cross(_e),ar=0,so=0;for(let Jn of Gt){let Ii=Math.max(1,Jn.dot(_e));ar=Math.max(ar,Math.abs(Jn.dot(si))/Ii),so=Math.max(so,Math.abs(Jn.dot(_a))/Ii)}if(Ie=ar<Math.tan(Fe)*.8&&so<Math.tan(se)*da*.8,Ae={E:ge,A:ge.clone().addScaledVector(_e,100),k:ce},Ie)break}return Ae}let io=l?0:null;function Kd(){if(io===Ke)return;if(io==="all")for(let N of wu.splice(0))N.visible=!0;io=Ke,Dt&&Dt(Ke);for(let N of ie)N.visible=!(Ke&&Ke.E.x<0);if(Ke){let N=Ke.A.clone().sub(Ke.E).setY(0).normalize();q.setFromNormalAndCoplanarPoint(N,Ke.E.clone().addScaledVector(N,125))}else q.set(new nt(0,1,0),1e5);let y=S.map(([N,Y,W])=>{let dt=!!Ke&&Math.hypot(Y-Ke.E.x,-W-Ke.E.z)<(l?175:105);return N.visible=!dt,dt}),B=new He().makeScale(0,0,0);X.forEach((N,Y)=>S.bulbs.setMatrixAt(Y,y[S.findIndex(W=>W[0]===N.parent)]?B:N.matrixWorld)),S.bulbs.instanceMatrix.needsUpdate=!0}let or={from:-19,to:-66,r:232,h:l?74:66},wu=[],Au=y=>{let B=(or.from+(or.to-or.from)*y)*Xe;return{E:Ce(Math.cos(B)*or.r,80-Math.sin(B)*or.r,or.h+vu*.7+y*6),A:Ce(0,88-y*14,10)}};function Qd(){if(io==="all")return;io="all";let y=[0,.2,.4,.6,.8,1].map(Au);Dt?.all(y);for(let Y of ie)Y.visible=!1;if(!l){let Y=new mi,W=new nt,dt=new nt;for(let Ct of n.children){if(!Ct.visible||Ct.isInstancedMesh||Ct.isLight||Ct.isSprite||(Y.setFromObject(Ct),Y.isEmpty()))continue;Y.getCenter(W),Y.getSize(dt);let St=Math.atan2(W.x,-W.z)/Xe;Math.max(dt.x,dt.z)<80&&Y.max.y>24&&Math.hypot(W.x,W.z)>165&&Math.hypot(W.x,W.z)<330&&St>-32&&St<75&&(Ct.visible=!1,wu.push(Ct))}}let B=S.map(([Y,W,dt])=>{let Ct=y.some(St=>Math.hypot(W-St.E.x,-dt-St.E.z)<125);return Y.visible=!Ct,Ct}),N=new He().makeScale(0,0,0);X.forEach((Y,W)=>S.bulbs.setMatrixAt(W,B[S.findIndex(dt=>dt[0]===Y.parent)]?N:Y.matrixWorld)),S.bulbs.instanceMatrix.needsUpdate=!0}let pn={bags(y){[nn(y,45),[0,y*1.414],nn(y,-45)].forEach(([B,N],Y)=>a[Y]?.position.copy(Ce(B,N,.12)))},targets:ae,fence:ze,men:et,runners:Et,crowd(y){for(let B of $t)for(let N of B.m)N.count=Math.round(B.n*y);Dt?.thin?.(y)},renderer:e,scene:n,camera:s,count:()=>({people:he,tris:e.info.render.triangles,calls:e.info.render.calls}),ballAt(){let y=de.position.clone().project(s);return[(y.x+1)/2,(1-y.y)/2]},size(y,B,N=1,Y){(y!==qn||B!==Ri||N!==du)&&(e.setPixelRatio(N),e.setSize(y,B,!1),e.shadowMap.needsUpdate=!0),qn=y,Ri=B,du=N,s.aspect=y/B;let W=Y||{y:0,h:B};Wt=[W.left??0,W.right??1],s.fov=Kr=dn(2*Math.atan(Math.tan(23.5*Xe)*(B/y)*(y/B<1?1.35:1.16))/Xe,24,100),Z=y/B<1,da=W.h/B,Ic=(B/2-(W.y+W.h/2))*.92/B,jr===null&&(jr=Ic),mu(0)},play(y,B){if(kt=y,oe.forEach(St=>{n.remove(St),St.geometry.dispose()}),oe=[],Tt.value=0,Le=0,en=0,os=ks=0,Ke=null,bu(!1),Hi=null,R.value=1,Me.visible=!1,Je.visible=as.visible=!1,ma.fill(-9),Gs.fill(-999),ga=0,Pe.fill(-9),Se.fill(-999),je.copy(Ei),Sn.copy(rn),de.visible=jt.visible=Kt.visible=!!y,xe=!1,rs=Cn.visible=!1,qt.forEach(St=>{St.at=-1,St.tip.rotation.x=0,St.lit.emissiveIntensity=.32,St.lit.emissive.set("#fff")}),Qt("CAGE NIGHT",B||"PLAY BALL"),!y||y.pts.length<3){kt=null;return}let N=Math.max(1,Math.floor(y.pts.length/220)),Y=y.pts.filter((St,Xt)=>Xt%N===0||Xt===y.pts.length-1).map(St=>Ce(St[0],St[1],Math.max(.35,St[2]))),W=St=>{let Xt=new xs(St);return Xt.getPointAt=(se,Fe)=>Xt.getPoint(se,Fe),Xt.getTangentAt=(se,Fe)=>Xt.getTangent(se,Fe),Xt};Te=W(Y);let dt=[Y[0]];M=[0];for(let St=1;St<Y.length;St++)Y[St].distanceTo(dt.at(-1))>.02&&dt.push(Y[St]),M.push(dt.length-1);$=!0;{let St=Math.min(8,Y.length-1),Xt=Y[St],se=Math.hypot(Xt.x-Y[0].x,Xt.z-Y[0].z)||.01;bt=dn((Math.atan2(Xt.y-Y[0].y,se)/Xe-34)/16,0,1)}pe=dt.length===Y.length||dt.length<4?Te:W(dt),pe===Te&&(M=null);let Ct=Y.findIndex(St=>Math.hypot(St.x,St.z)>28);Ct<0&&(Ct=Y.length-1),ut=M?M[Ct]/M.at(-1):Ct/Y.length,_u(1)},again:y=>Mu(y)&&!pn.calm?y.secs+yu:1/0,length:y=>y.secs+(Mu(y)&&!pn.calm?yu+y.secs+Zd:0),frame(y,B,N=B){let Y=dn(N-Mn,0,.1);Mn=N,Zt.value=N%1e3;for(let W of mt)W(Y);if(kt&&B>=pn.again(kt)&&(B-=pn.again(kt),y=Math.min(1,B/kt.secs),Ke||(Ke=Jd(),rs=Cn.visible=!1,_u(2.6),ma.fill(-9),Je.visible=!1,Pe.fill(-9),Le=99,R.value=.8,os=ks=0,Z||(Qr=1.2))),kt){let W=dn(y,.004,1),dt=Te.getPoint(W),Ct=dt.distanceTo(s.position),St=!pn.low||pn.back||Ke||pn.calm?0:42*Math.round(160*ut*(1-Ai(dn((B-.55)/.8,0,1)))),Xt=ee=>Math.ceil((M?M[Math.round(ee*(M.length-1))]/M.at(-1):ee)*160)*42,se=Xt(W),Fe=kt.hot&&kt.at?Math.min(se,Xt(Math.min(1,kt.at/kt.pts.length))):se;oe.forEach(ee=>{ee.userData.wide&&(ee.material.opacity=ee.userData.wide*(pn.low&&!pn.back&&!Ke&&!pn.calm?Ai(dn((B-1.1)/1.2,0,1)):1));let Ot=Math.max(St,ee.userData.after?Fe:0);ee.geometry.setDrawRange(Ot,Math.max(0,(ee.userData.after?se:Fe)-Ot))}),de.position.copy(dt),de.scale.setScalar(dn(Ct*(pn.back&&!Ke?.0088:pn.low&&!Ke?.0085:.0062),pn.low&&!pn.back&&!Ke?.3:.5,Ke?2.3:1.6)),jt.position.copy(dt),jt.scale.setScalar(pn.low&&!pn.back&&!Ke&&Ct<66?Math.max(.6,Ct*.06):dn(Ct*.06,4,15));let Ae=kt.cut<1/0&&W*kt.pts.length>kt.cut;Kt.visible=!Ae&&dt.y>.5,Kt.position.set(dt.x,.12,dt.z),Kt.scale.setScalar(1+dt.y*.012),kt.hot&&(as.visible=B<kt.secs+1.2,as.visible&&Yd(dt,y,B,Y));for(let ee of Ke?[]:kt.marks||[])if(W*kt.pts.length>ee.i){let Ot=qt.find(Ie=>Ie.id===ee.id);if(!Ot)continue;Ot.at<0&&(Ot.at=B,Tt.value=Math.max(Tt.value,.7));let _e=B-Ot.at;Ot.lit.emissive.set("#ffc24a"),Ot.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(_e*14))*Math.exp(-_e*1.2),Ot.ramp||(Ot.tip.rotation.x=-.85*(1-Math.exp(-_e*5)*Math.cos(_e*9)))}let ce=Ai(Math.min(1,W*1.25)),Yt=kt.call==="over"?1:.8;if(hn.copy(Ei).lerp(Ce(dt.x*.3,-dt.z*.24-40,20+dt.y*.07),ce*Yt),bn.copy(rn).lerp(dt,(Z?.3:.42)*ce),bn.x=dt.x*(Z?.28:.72)*ce,kt.call==="over"&&y>=1){let ee=Ai(dn((B-kt.secs)/1.6,0,1));hn.lerp(Ce(dt.x*.16,-57,24),ee),bn.lerp(Ce(dt.x*(Z?.55:.62),130,Z?24:36),ee)}if(y>=1){let ee=kt.call==="over"?0:Ai(dn((B-kt.secs)/3,0,1));hn.lerp(Ce(dt.x*.12,-52,26),ee*.7),bn.lerp(rn,ee*.55),Me.visible=kt.call!=="over"||dt.y<1,Me.position.set(dt.x,Math.max(.2,dt.y-.3),dt.z),Me.scale.setScalar(1+.25*Math.sin(B*5))}if(kt.ump&&!Ke){let ee=Ai(dn((B-kt.ump.at+1.5)/1.1,0,1))*(1-Ai(dn((B-kt.ump.at-1.9)/1.2,0,1))),[Ot,_e]=nn(vt,45);hn.lerp(l?Ce(Ot*.2,_e*.2-15,14):Ce(Ot*(Z?.7:.52),_e*.2-26,15),ee),bn.lerp(Ce(Ot,_e,4),ee)}if(pn.back&&!Ke)Hi||=$d(),$&&($=!1,je.copy(Hi.E),Sn.copy(Hi.A),Qr=Pc()),hn.copy(Hi.E),bn.copy(Hi.A),os=ks=0;else if(pn.low&&!pn.back&&!Ke&&!pn.calm){let ee=Ai(dn((B-.35+.15*bt)/(1.5-.7*bt),0,1)),Ot=Ce(-.6+dt.x*.1*ee,2.6-(18+5*bt)*ee,5.1+(15+15*bt)*ee),_e=Ce(dt.x*(.5+.1*ee),70+30*ee,6+Math.min(14,dt.y*.35)),Ie=kt.ump?1-Ai(dn((B-kt.ump.at+1.5)/1.1,0,1)):kt.call==="over"?1-Ai(dn((B-kt.secs+.8)/1.4,0,1)):1;$&&($=!1,je.copy(Ot),Sn.copy(_e),os=ks=0),hn.lerp(Ot,Ie),bn.lerp(_e,Ie)}if(Ke?(je.copy(Ke.E).lerp(Ke.mid,.05*Ai(dn(B/(kt.secs+2),0,1))),je.y=Ke.E.y,Sn.copy(Ke.A)):(je.lerp(hn,1-Math.exp(-Y*3.2)),Sn.lerp(bn,1-Math.exp(-Y*4))),pn.low&&!pn.back&&!Ke&&!pn.calm)for(let ee of te)ee&&Math.hypot(ee.g.position.x-je.x,ee.g.position.z-je.z)<11&&je.y<13&&(ee.g.visible=!1);let ge=kt.call==="over",Gt=y>=1;if(to=!!Ke||!Gt&&!pn.calm&&B>0,ge&&Gt&&!pn.calm&&!Ke&&(R.value=Math.max(.28,R.value-Y*.9)),Tt.value=ge&&Ae&&!pn.calm?Math.min(1,Tt.value+Y*1.6):Math.max(0,Tt.value-Y*.2),kt.leaf>=0&&!rs&&W*kt.pts.length>kt.leaf&&Vi(dt),Cn.visible){for(let ee=0;ee<Fn;ee++){for(let Ot of[0,2])On[ee*3+Ot]*=Math.exp(-Y*1.8),De[ee*3+Ot]+=(On[ee*3+Ot]+Math.sin(N*5+ee)*3)*Y;On[ee*3+1]=Math.max(-13,On[ee*3+1]-30*Y),De[ee*3+1]=Math.max(.2,De[ee*3+1]+On[ee*3+1]*Y)}hi.attributes.position.needsUpdate=!0}ge&&Ae&&!xe&&(xe=!0,Qt("WAY BACK","GONE!")),ge&&Gt&&!pn.calm&&!Ke&&(Je.visible=!0,(B>en||!Le)&&(Le<18&&xn(B),Le++,en=B+(Le<5?.1:.22)+Math.random()*.18))}else Ee.length?(to=!1,je.set(Math.sin(N*.12)*7,(c||h||f||u?47:l?54:37)+Math.sin(N*.09)*2,c||h||f||u?106:l?124:76),Sn.copy(Ce(0,l?66:70,5))):(to=!1,je.set(Math.sin(N*.12)*16,31+Math.sin(N*.09)*3,62),Sn.copy(rn));if(Je.visible){for(let W=0;W<le;W++){let dt=B-Pe[W];if(dt>2.2||dt<-.05){Se[W*3+1]=-999;continue}let Ct=Math.exp(-Y*1.5);for(let Xt=0;Xt<3;Xt++)ve[W*3+Xt]*=Ct,Se[W*3+Xt]+=ve[W*3+Xt]*Y;ve[W*3+1]-=9*Y;let St=Math.exp(-Y*(dt>1.2?2.6:.35));ue[W*3]*=St,ue[W*3+1]*=St,ue[W*3+2]*=St}Be.attributes.position.needsUpdate=Be.attributes.color.needsUpdate=!0}Ee.length&&zt(kt?Math.min(B,kt.secs):0,N),mu(Y),bu(!!Hi&&!Ke);for(let W of $t[1].m)W.visible=!!Ke;Kd();{let W=Gt=>Math.hypot(Gt.x-je.x,Gt.z-je.z),dt=Gt=>Math.atan2(Gt.y-je.y,W(Gt)),Ct=Gt=>Math.atan2(Gt.x-je.x,je.z-Gt.z),St=s.fov*Xe/2,Xt=Math.atan(Math.tan(St)*qn/Ri),se=0,Fe=0,Ae=pn.low&&!pn.back&&!Ke&&kt&&de.position.distanceTo(je)<34;if(kt&&!Ae&&!(Hi&&!Ke)){let Gt=de.position,ee=dt(Gt)-dt(Sn),Ot=Ct(Gt)-Ct(Sn),_e=St*da*(Ke?.86:.7),Ie=Xt*(Ke?.9:Z?.6:.72);se=dn(0,ee-_e,ee+_e),Fe=Ot>Ie?Ot-Ie:Ot<-Ie?Ot+Ie:0}let ce=(Gt,ee)=>Gt+(ee-Gt)*(1-Math.exp(-Y*(Math.abs(ee)>Math.abs(Gt)?14:to?.5:2)));if(os=ce(os,se),kt&&!Ae&&!(Hi&&!Ke)){let Gt=dt(de.position)-dt(Sn),ee=St*da*.74;os=dn(os,Gt-ee,Gt+ee)}ks=ce(ks,Fe);let Yt=dt(Sn)+os,ge=Ct(Sn)+ks;pu.set(je.x+Math.sin(ge)*Math.cos(Yt)*100,je.y+Math.sin(Yt)*100,je.z-Math.cos(ge)*Math.cos(Yt)*100)}s.position.copy(je),s.lookAt(pu),s.updateMatrixWorld();{let W=St=>(hn.set(St,0,0).applyMatrix4(Mt.matrixWorld).project(s).x+1)/2,dt=W(-26)>Wt[0]&&W(26)<Wt[1]||l,Ct=Mt.material.color;Ct.setScalar(dn(Ct.r+(dt?1:-1)*Math.max(Y,.016)*5,0,1))}e.render(n,s)},tour(y,B=0){let N=dn(B-Mn,0,.1);Mn=B,Zt.value=B%1e3;for(let Ct of mt)Ct(N);de.visible=jt.visible=Kt.visible=Me.visible=Je.visible=as.visible=!1,R.value=1,Qd();for(let Ct of $t[1].m)Ct.visible=!0;let Y=dn(y,0,1),W=Au(Y*Y*(3-2*Y)*.5+Y*.5);Z&&W.E.sub(W.A).multiplyScalar(1.08).add(W.A);let dt=W.A.clone().sub(W.E).setY(0).normalize();je.copy(W.E),Sn.copy(W.A),q.setFromNormalAndCoplanarPoint(dt,je.clone().addScaledVector(dt,l?60:110)),s.fov=Math.min(84,Kr*(Z?1.05:1.12)),s.clearViewOffset(),s.updateProjectionMatrix(),s.position.copy(je),s.lookAt(Sn),s.updateMatrixWorld(),Mt.material.color.setScalar(1),e.render(n,s)},stop(){oe.forEach(y=>y.geometry.dispose()),n.traverse(y=>{y.geometry?.dispose();for(let B of[].concat(y.material||[])){for(let N in B)B[N]?.isTexture&&B[N].dispose();B.dispose()}}),e.dispose()}};return pn}return sp(b_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
