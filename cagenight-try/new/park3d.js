var Park3D=(()=>{var lc=Object.defineProperty;var _d=Object.getOwnPropertyDescriptor;var yd=Object.getOwnPropertyNames;var vd=Object.prototype.hasOwnProperty;var Md=(i,t)=>{for(var e in t)lc(i,e,{get:t[e],enumerable:!0})},Sd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of yd(t))!vd.call(i,s)&&s!==e&&lc(i,s,{get:()=>t[s],enumerable:!(n=_d(t,s))||n.enumerable});return i};var bd=i=>Sd(lc({},"__esModule",{value:!0}),i);var zx={};Md(zx,{stadium:()=>Bx});var Nu=0,Zc=1,Uu=2;var No=1,Fu=2,Nr=3,Ts=0,bn=1,Pe=2,Gs=0,ws=1,Di=2,Jc=3,$c=4,Ou=5;var Vs=100,Bu=101,zu=102,ku=103,Gu=104,Vu=200,Hu=201,Wu=202,Xu=203,Kc=204,Qc=205,qu=206,Yu=207,Zu=208,Ju=209,$u=210,Ku=211,Qu=212,ju=213,tf=214,Ia=0,Pa=1,La=2,_r=3,Da=4,Na=5,Ua=6,Fa=7,jc=0,ef=1,nf=2,qi=0,th=1,eh=2,nh=3,Uo=4,ih=5,sh=6,rh=7;var oh=300,hs=301,As=302,Fo=303,Oo=304,Rn=1e3,ki=1001,Oa=1002,Nn=1003,hl=1004;var ah=1005;var ii=1006,sf=1007;var Hs=1008;var ci=1009,lh=1010,ch=1011,Ur=1012,ul=1013,Ni=1014,oi=1015,Ui=1016,fl=1017,dl=1018,Ws=1020,hh=35902,uh=35899,fh=1021,dh=1022,Fi=1023,Hi=1026,Yi=1027,pl=1028,ml=1029,Es=1030,gl=1031;var xl=1033,Bo=33776,zo=33777,ko=33778,Go=33779,_l=35840,yl=35841,vl=35842,Ml=35843,Sl=36196,bl=37492,Tl=37496,wl=37488,Al=37489,Vo=37490,El=37491,Rl=37808,Cl=37809,Il=37810,Pl=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,kl=37820,Gl=37821,Vl=36492,Hl=36494,Wl=36495,Xl=36283,ql=36284,Ho=36285,Yl=36286;var eo=2300,Ba=2301,Ra=2302,Oc=2303,Bc=2400,zc=2401,kc=2402;var rf=3200;var Zl=0,of=1,Oi="",Xn="srgb",no="srgb-linear",io="linear",dn="srgb";var Ca=7680;var af=519,lf=512,cf=513,hf=514,ph=515,uf=516,ff=517,mh=518,gh=519,xh=35044,Wo=35048;var _h="300 es",vi=2e3,yr=2001;function Td(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wd.Float16Array=Float16Array);function Ad(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function df(){let i=so("canvas");return i.style.display="block",i}var Jh={},vr=null;function ro(...i){let t="THREE."+i.shift();vr?vr("log",t,...i):console.log(t,...i)}function pf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=pf(i);let t="THREE."+i.shift();if(vr)vr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ve(...i){i=pf(i);let t="THREE."+i.shift();if(vr)vr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gi(...i){let t=i.join(" ");t in Jh||(Jh[t]=!0,Xe(...i))}function mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gf={[Ia]:Ia,[La]:Ua,[Da]:Da,[_r]:Na,[Pa]:Pa,[Ua]:La,[Fa]:Fa,[Na]:_r},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cc=Math.PI/180,za=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[e&63|128]+Zn[e>>8&255]+"-"+Zn[e>>16&255]+Zn[e>>24&255]+Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function Ed(i,t){return(i%t+t)%t}function hc(i,t,e){return(1-e)*i+e*t}function Jl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _f(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var de=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=en(this.x,t.x,e.x),this.y=en(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=en(this.x,t,e),this.y=en(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],M=r[o+3];if(u!==M||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*M;p<0&&(f=-f,d=-d,g=-g,M=-M,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),R=Math.sin(v);m=Math.sin(m*v)/R,a=Math.sin(a*v)/R,l=l*m+f*a,c=c*m+d*a,h=h*m+g*a,u=u*m+M*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+g*a,u=u*m+M*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ot=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($h.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=en(this.x,t.x,e.x),this.y=en(this.y,t.y,e.y),this.z=en(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=en(this.x,t,e),this.y=en(this.y,t,e),this.z=en(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uc.copy(this).projectOnVector(t),this.sub(uc)}reflect(t){return this.sub(uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uc=new ot,$h=new qn,Ze=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],M=s[0],p=s[3],m=s[6],v=s[1],R=s[4],b=s[7],D=s[2],E=s[5],x=s[8];return r[0]=o*M+a*v+l*D,r[3]=o*p+a*R+l*E,r[6]=o*m+a*b+l*x,r[1]=c*M+h*v+u*D,r[4]=c*p+h*R+u*E,r[7]=c*m+h*b+u*x,r[2]=f*M+d*v+g*D,r[5]=f*p+d*R+g*E,r[8]=f*m+d*b+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=f*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fc=new Ze,Kh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){let i={enabled:!0,workingColorSpace:no,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dn&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dn&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[no]:{primaries:t,whitePoint:n,transfer:io,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:t,whitePoint:n,transfer:dn,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var on=Rd();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=so("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=so("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cd=0,Mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dc(s[o].image)):r.push(dc(s[o]))}else r=dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Id=0,pc=new ot,si=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ki,s=ki,r=ii,o=Hs,a=Fi,l=ci,c=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Rs(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=oh;si.DEFAULT_ANISOTROPY=1;var Sn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=en(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,b=(d+1)/2,D=(m+1)/2,E=(h+f)/4,x=(u+M)/4,A=(g+p)/4;return R>b&&R>D?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=E/n,r=x/n):b>D?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=A/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=x/r,s=A/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-M)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=en(this.x,t.x,e.x),this.y=en(this.y,t.y,e.y),this.z=en(this.z,t.z,e.z),this.w=en(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=en(this.x,t,e),this.y=en(this.y,t,e),this.z=en(this.z,t,e),this.w=en(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Sn(0,0,t,e),this.scissorTest=!1,this.viewport=new Sn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new si({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oo=class extends si{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends si{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,M,p)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,M,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,M=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-M*c,e[9]=-a*l,e[2]=M-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,M=c*u;e[0]=f+M*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=M+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,M=c*u;e[0]=f-M*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=M-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,M=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+M,e[1]=l*u,e[5]=M*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,M=a*c;e[0]=l*h,e[4]=M-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-M*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,M=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+M,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=M*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pd,t,Ld)}lookAt(t,e,n){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),us.crossVectors(n,hi),us.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),us.crossVectors(n,hi)),us.normalize(),Jo.crossVectors(hi,us),s[0]=us.x,s[4]=Jo.x,s[8]=hi.x,s[1]=us.y,s[5]=Jo.y,s[9]=hi.y,s[2]=us.z,s[6]=Jo.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],M=n[6],p=n[10],m=n[14],v=n[3],R=n[7],b=n[11],D=n[15],E=s[0],x=s[4],A=s[8],$=s[12],U=s[1],K=s[5],xt=s[9],st=s[13],It=s[2],lt=s[6],St=s[10],gt=s[14],Ht=s[3],tt=s[7],C=s[11],N=s[15];return r[0]=o*E+a*U+l*It+c*Ht,r[4]=o*x+a*K+l*lt+c*tt,r[8]=o*A+a*xt+l*St+c*C,r[12]=o*$+a*st+l*gt+c*N,r[1]=h*E+u*U+f*It+d*Ht,r[5]=h*x+u*K+f*lt+d*tt,r[9]=h*A+u*xt+f*St+d*C,r[13]=h*$+u*st+f*gt+d*N,r[2]=g*E+M*U+p*It+m*Ht,r[6]=g*x+M*K+p*lt+m*tt,r[10]=g*A+M*xt+p*St+m*C,r[14]=g*$+M*st+p*gt+m*N,r[3]=v*E+R*U+b*It+D*Ht,r[7]=v*x+R*K+b*lt+D*tt,r[11]=v*A+R*xt+b*St+D*C,r[15]=v*$+R*st+b*gt+D*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],M=t[7],p=t[11],m=t[15],v=l*d-c*f,R=a*d-c*u,b=a*f-l*u,D=o*d-c*h,E=o*f-l*h,x=o*u-a*h;return e*(M*v-p*R+m*b)-n*(g*v-p*D+m*E)+s*(g*R-M*D+m*x)-r*(g*b-M*E+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],M=t[13],p=t[14],m=t[15],v=e*a-n*o,R=e*l-s*o,b=e*c-r*o,D=n*l-s*a,E=n*c-r*a,x=s*c-r*l,A=h*M-u*g,$=h*p-f*g,U=h*m-d*g,K=u*p-f*M,xt=u*m-d*M,st=f*m-d*p,It=v*st-R*xt+b*K+D*U-E*$+x*A;if(It===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let lt=1/It;return t[0]=(a*st-l*xt+c*K)*lt,t[1]=(s*xt-n*st-r*K)*lt,t[2]=(M*x-p*E+m*D)*lt,t[3]=(f*E-u*x-d*D)*lt,t[4]=(l*U-o*st-c*$)*lt,t[5]=(e*st-s*U+r*$)*lt,t[6]=(p*b-g*x-m*R)*lt,t[7]=(h*x-f*b+d*R)*lt,t[8]=(o*xt-a*U+c*A)*lt,t[9]=(n*U-e*xt-r*A)*lt,t[10]=(g*E-M*b+m*v)*lt,t[11]=(u*b-h*E-d*v)*lt,t[12]=(a*$-o*K-l*A)*lt,t[13]=(e*K-n*$+s*A)*lt,t[14]=(M*R-g*D-p*v)*lt,t[15]=(h*D-u*R+f*v)*lt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,M=o*h,p=o*u,m=a*u,v=l*c,R=l*h,b=l*u,D=n.x,E=n.y,x=n.z;return s[0]=(1-(M+m))*D,s[1]=(d+b)*D,s[2]=(g-R)*D,s[3]=0,s[4]=(d-b)*E,s[5]=(1-(f+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(g+R)*x,s[9]=(p-v)*x,s[10]=(1-(f+M))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=tr.set(s[0],s[1],s[2]).length(),a=tr.set(s[4],s[5],s[6]).length(),l=tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,h=1/a,u=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,e.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=vi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,M;if(l)g=r/(o-r),M=o*r/(o-r);else if(a===vi)g=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===yr)g=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,M;if(l)g=1/(o-r),M=o/(o-r);else if(a===vi)g=-2/(o-r),M=-(o+r)/(o-r);else if(a===yr)g=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},tr=new ot,Ei=new qe,Pd=new ot(0,0,0),Ld=new ot(1,1,1),us=new ot,Jo=new ot,hi=new ot,jh=new qe,tu=new qn,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dd=0,eu=new ot,er=new qn,ji=new qe,$o=new ot,Hr=new ot,Nd=new ot,Ud=new qn,nu=new ot(1,0,0),iu=new ot(0,1,0),su=new ot(0,0,1),ru={type:"added"},Fd={type:"removed"},nr={type:"childadded",child:null},mc={type:"childremoved",child:null},gc=!0,xc=!0,zn=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ot,e=new Pi,n=new qn,s=new ot(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ze}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=gc,this.matrixWorldAutoUpdate=xc,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Hr,$o,this.up):ji.lookAt($o,Hr,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),er.setFromRotationMatrix(ji),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),nr.child=t,this.dispatchEvent(nr),nr.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc=t}};zn.DEFAULT_UP=new ot(0,1,0);var On=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Od={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Od)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function _c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ze=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,on.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=on.workingColorSpace){return this.r=t,this.g=e,this.b=n,on.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=on.workingColorSpace){if(t=Ed(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_c(o,r,t+1/3),this.g=_c(o,r,t),this.b=_c(o,r,t-1/3)}return on.colorSpaceToWorking(this,s),this}setStyle(t,e=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xn){let n=yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xn){return on.workingToColorSpace(Jn.copy(this),t),Math.round(en(Jn.r*255,0,255))*65536+Math.round(en(Jn.g*255,0,255))*256+Math.round(en(Jn.b*255,0,255))}getHexString(t=Xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=on.workingColorSpace){on.workingToColorSpace(Jn.copy(this),e);let n=Jn.r,s=Jn.g,r=Jn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=on.workingColorSpace){return on.workingToColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=Xn){on.workingToColorSpace(Jn.copy(this),t);let e=Jn.r,n=Jn.g,s=Jn.b;return t!==Xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Ps),Ri.s===0&&(Ri.h=Ps.h),Ps.s===0&&(Ps.h=Ri.h);let n=hc(Ri.h,Ps.h,e),s=hc(Ri.s,Ps.s,e),r=hc(Ri.l,Ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new ze;ze.NAMES=yf;var br=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lo=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new ot,ts=new ot,yc=new ot,es=new ot,ir=new ot,sr=new ot,ou=new ot,vc=new ot,Mc=new ot,Sc=new ot,bc=new Sn,Tc=new Sn,wc=new Sn,Tr=class i{constructor(t=new ot,e=new ot,n=new ot){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ci.subVectors(s,e),ts.subVectors(n,e),yc.subVectors(t,e);let o=Ci.dot(Ci),a=Ci.dot(ts),l=Ci.dot(yc),c=ts.dot(ts),h=ts.dot(yc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(o,es.y),l.addScaledVector(a,es.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return bc.setScalar(0),Tc.setScalar(0),wc.setScalar(0),bc.fromBufferAttribute(t,e),Tc.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bc,r.x),o.addScaledVector(Tc,r.y),o.addScaledVector(wc,r.z),o}static isFrontFacing(t,e,n,s){return Ci.subVectors(n,e),ts.subVectors(t,e),Ci.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Ci.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,n),sr.subVectors(r,n),vc.subVectors(t,n);let l=ir.dot(vc),c=sr.dot(vc);if(l<=0&&c<=0)return e.copy(n);Mc.subVectors(t,s);let h=ir.dot(Mc),u=sr.dot(Mc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ir,o);Sc.subVectors(t,r);let d=ir.dot(Sc),g=sr.dot(Sc);if(g>=0&&d<=g)return e.copy(r);let M=d*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(sr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return ou.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(ou,a);let m=1/(p+M+f);return o=M*m,a=f*m,e.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wr),Qo.subVectors(this.max,Wr),rr.subVectors(t.a,Wr),or.subVectors(t.b,Wr),ar.subVectors(t.c,Wr),!Ac(Bd,rr,or,ar,Qo)))return!1;fs.subVectors(or,rr),ds.subVectors(ar,or),Ls.subVectors(rr,ar);let e=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Ls.z,Ls.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Ls.z,0,-Ls.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Ls.y,Ls.x,0];return Ac(e,rr,or,ar,Qo)?(jo.crossVectors(fs,ds),e=[jo.x,jo.y,jo.z],Ac(e,rr,or,ar,Qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Ii=new ot,Ko=new Mi,rr=new ot,or=new ot,ar=new ot,fs=new ot,ds=new ot,Ls=new ot,Wr=new ot,Qo=new ot,jo=new ot,Ds=new ot,Bd=[1,0,0,0,1,0,0,0,1];function Ac(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ds.fromArray(i,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=t.dot(Ds),c=e.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bn=new ot,ta=new de,zd=0,An=class extends Wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?$l(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix3(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_f(t,this.array)}};var wr=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},kd=new Mi,Xr=new ot,Ec=new ot,rs=class{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Ec)),this.expandByPoint(Xr.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gd=0,yi=new qe,Rc=new zn,lr=new ot,ui=new Mi,qr=new Mi,Bi=new ot,ea=new ot,na=new ot,cn=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Td(t)?Ar:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,n){return yi.makeTranslation(t,e,n),this.applyMatrix4(yi),this}scale(t,e,n){return yi.makeScale(t,e,n),this.applyMatrix4(yi),this}lookAt(t){return Rc.lookAt(t),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,ui.min),na.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(ea),this.boundingBox.expandByPoint(na)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(ea.addVectors(ui.min,qr.min),na.addVectors(ui.max,qr.max),ui.expandByPoint(ea),ui.expandByPoint(na)):(ui.expandByPoint(qr.min),ui.expandByPoint(qr.max))}ui.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bi.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(t,c),Bi.add(lr)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let $=0;$<n.count;$++)a[$]=new ot,l[$]=new ot;let h=new ot,u=new ot,f=new ot,d=new de,g=new de,M=new de,p=new ot,m=new ot;function v($,U,K){c[$]=c[U]=c[K]=1,h.fromBufferAttribute(n,$),u.fromBufferAttribute(n,U),f.fromBufferAttribute(n,K),d.fromBufferAttribute(r,$),g.fromBufferAttribute(r,U),M.fromBufferAttribute(r,K),u.sub(h),f.sub(h),g.sub(d),M.sub(d);let xt=1/(g.x*M.y-M.x*g.y);isFinite(xt)&&(p.copy(u).multiplyScalar(M.y).addScaledVector(f,-g.y).multiplyScalar(xt),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-M.x).multiplyScalar(xt),a[$].add(p),a[U].add(p),a[K].add(p),l[$].add(m),l[U].add(m),l[K].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let $=0,U=R.length;$<U;++$){let K=R[$],xt=K.start,st=K.count;for(let It=xt,lt=Math.min(t.count,xt+st);It<lt;It+=3)v(t.getX(It+0),t.getX(It+1),t.getX(It+2))}let b=new ot,D=new ot,E=new ot,x=new ot;function A($){E.fromBufferAttribute(s,$),x.copy(E);let U=a[$];b.copy(U),b.sub(E.multiplyScalar(E.dot(U))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),D.crossVectors(x,U);let xt=D.dot(l[$])<0?-1:1;o.setXYZW($,b.x,b.y,b.z,xt)}for(let $=0,U=n.count;$<U;++$)c[$]&&A($);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new ot,r=new ot,o=new ot,a=new ot,l=new ot,c=new ot,h=new ot,u=new ot;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),M=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let M=0,p=l.length;M<p;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new An(f,h,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},co=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=au(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=au(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function au(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ei=new ot,Er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?$l(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.applyMatrix4(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.applyNormalMatrix(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.transformDirection(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_f(t,this.data.array)}},Cc=new ot,Vd=new ot,Hd=new Ze,fi=class{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cc.subVectors(n,e).cross(Vd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hd.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wd=0,Xi=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=ws,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Qc,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ms=class extends Xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cr,Yr=new ot,hr=new ot,ur=new ot,fr=new de,Zr=new de,vf=new qe,ia=new ot,Jr=new ot,sa=new ot,lu=new de,Ic=new de,cu=new de,Fs=class extends zn{constructor(t=new ms){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new cn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new co(e,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new Er(n,3,0,!1)),cr.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=cr,this.material=t,this.center=new de(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ra(ia.set(-.5,-.5,0),ur,o,hr,s,r),ra(Jr.set(.5,-.5,0),ur,o,hr,s,r),ra(sa.set(.5,.5,0),ur,o,hr,s,r),lu.set(0,0),Ic.set(1,0),cu.set(1,1);let a=t.ray.intersectTriangle(ia,Jr,sa,!1,Yr);if(a===null&&(ra(Jr.set(-.5,.5,0),ur,o,hr,s,r),Ic.set(0,1),a=t.ray.intersectTriangle(ia,sa,Jr,!1,Yr),a===null))return;let l=t.ray.origin.distanceTo(Yr);l<t.near||l>t.far||e.push({distance:l,point:Yr.clone(),uv:Tr.getInterpolation(Yr,ia,Jr,sa,lu,Ic,cu,new de),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ra(i,t,e,n,s,r){fr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Zr.x=r*fr.x-s*fr.y,Zr.y=s*fr.x+r*fr.y):Zr.copy(fr),i.copy(t),i.x+=Zr.x,i.y+=Zr.y,i.applyMatrix4(vf)}var is=new ot,Pc=new ot,oa=new ot,aa=new ot,ho=class{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pc.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),aa.copy(this.origin).sub(Pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oa),a=aa.dot(this.direction),l=-aa.dot(oa),c=aa.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let M=1/h;u*=M,f*=M,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pc).addScaledVector(oa,f),d}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,M=e.y-o.y,p=e.z-o.z,m=n.x-o.x,v=n.y-o.y,R=n.z-o.z,b=Math.abs(l),D=Math.abs(c),E=Math.abs(h),x,A,$,U,K,xt,st,It,lt,St,gt,Ht;if(b>=D&&b>=E?($=l,xt=u,lt=g,Ht=m,l>=0?(x=c,A=h,U=f,K=d,st=M,It=p,St=v,gt=R):(x=h,A=c,U=d,K=f,st=p,It=M,St=R,gt=v)):D>=E?($=c,xt=f,lt=M,Ht=v,c>=0?(x=h,A=l,U=d,K=u,st=p,It=g,St=R,gt=m):(x=l,A=h,U=u,K=d,st=g,It=p,St=m,gt=R)):($=h,xt=d,lt=p,Ht=R,h>=0?(x=l,A=c,U=u,K=f,st=g,It=M,St=m,gt=v):(x=c,A=l,U=f,K=u,st=M,It=g,St=v,gt=m)),$===0)return null;let tt=x/$,C=A/$,N=1/$,Z=U-tt*xt,Q=K-C*xt,B=st-tt*lt,T=It-C*lt,I=St-tt*Ht,w=gt-C*Ht,F=I*T-w*B,V=Z*w-Q*I,ht=B*Q-T*Z;if(s){if(F<0||V<0||ht<0)return null}else if((F<0||V<0||ht<0)&&(F>0||V>0||ht>0))return null;let at=F+V+ht;if(at===0)return null;let nt=N*(F*xt+V*lt+ht*Ht);return(at>0?nt<0:nt>0)?null:this.at(nt/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new qe,Ns=new ho,la=new rs,uu=new ot,ca=new ot,ha=new ot,ua=new ot,fu=new ot,du=new ot,pu=new ot,fa=new de,da=new de,pa=new de,Lc=new Sn,ma=new Sn,mu=new ot,ga=new ot,Ue=class extends zn{constructor(t=new cn,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ma.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Lc.fromBufferAttribute(o[c],e),a?ma.addScaledVector(Lc,u):ma.addScaledVector(Lc.sub(n),u))}n.add(ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(la.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(la,uu)===null||Ns.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),R=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=v,D=R;b<D;b+=3){let E=a.getX(b),x=a.getX(b+1),A=a.getX(b+2);s=xa(this,m,t,n,c,h,u,E,x,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let p=g,m=M;p<m;p+=3){let v=a.getX(p),R=a.getX(p+1),b=a.getX(p+2);s=xa(this,o,t,n,c,h,u,v,R,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),R=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=v,D=R;b<D;b+=3){let E=b,x=b+1,A=b+2;s=xa(this,m,t,n,c,h,u,E,x,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let p=g,m=M;p<m;p+=3){let v=p,R=p+1,b=p+2;s=xa(this,o,t,n,c,h,u,v,R,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Xd(i,t,e,n,s,r,o,a){let l;if(t.side===bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ts,a),l===null)return null;ga.copy(a),ga.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ga);return c<e.near||c>e.far?null:{distance:c,point:ga.clone(),object:i}}function xa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ca),i.getVertexAttribute("position",l,ha),i.getVertexAttribute("position",c,ua);let h=Xd(i,t,e,n,ca,ha,ua,mu);if(h){let u=new ot;Tr.getBarycoord(mu,ca,ha,ua,u),s&&(i.getVertexAttribute("uv",a,fa),i.getVertexAttribute("uv",l,da),i.getVertexAttribute("uv",c,pa),h.uv=new de().addScaledVector(fa,u.x).addScaledVector(da,u.y).addScaledVector(pa,u.z)),r&&(i.getVertexAttribute("uv1",a,fa),i.getVertexAttribute("uv1",l,da),i.getVertexAttribute("uv1",c,pa),h.uv1=new de().addScaledVector(fa,u.x).addScaledVector(da,u.y).addScaledVector(pa,u.z)),o&&(i.getVertexAttribute("normal",a,fu),i.getVertexAttribute("normal",l,du),i.getVertexAttribute("normal",c,pu),h.normal=new ot().addScaledVector(fu,u.x).addScaledVector(du,u.y).addScaledVector(pu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new ot,materialIndex:0};Tr.getNormal(ca,ha,ua,f.normal),h.face=f,h.barycoord=u}return h}var uo=class extends si{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Nn,h=Nn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends An{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},dr=new qe,gu=new qe,_a=[],xu=new Mi,qd=new qe,$r=new Ue,Kr=new rs,ri=class extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),xu.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),Kr.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),gu.multiplyMatrices(n,dr),$r.matrixWorld=gu,$r.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,pl,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new rs,Yd=new de(.5,.5),ya=new ot,gs=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],M=r[9],p=r[10],m=r[11],v=r[12],R=r[13],b=r[14],D=r[15];if(s[0].setComponents(c-o,d-h,m-g,D-v).normalize(),s[1].setComponents(c+o,d+h,m+g,D+v).normalize(),s[2].setComponents(c+a,d+u,m+M,D+R).normalize(),s[3].setComponents(c-a,d-u,m-M,D-R).normalize(),n)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,d-f,m-p,D-b).normalize();else if(s[4].setComponents(c-l,d-f,m-p,D-b).normalize(),e===vi)s[5].setComponents(c+l,d+f,m+p,D+b).normalize();else if(e===yr)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=Yd.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new qe,Ha=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gs),n[s].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var os=class extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yu=new qe,Gc=new ho,va=new rs,Ma=new ot,xs=class extends zn{constructor(t=new cn,e=new os){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;yu.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(yu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,M=d;g<M;g++){let p=c.getX(g);Ma.fromBufferAttribute(u,p),vu(Ma,p,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,M=d;g<M;g++)Ma.fromBufferAttribute(u,g),vu(Ma,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vu(i,t,e,n,s,r,o){let a=Gc.distanceSqToPoint(i);if(a<e){let l=new ot;Gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fo=class extends si{constructor(t=[],e=hs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cr=class extends si{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends si{constructor(t,e,n=Ni,s,r,o,a=Nn,l=Nn,c,h=Hi,u=1){if(h!==Hi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},po=class extends as{constructor(t,e=Ni,n=hs,s,r,o=Nn,a=Nn,l,c=Hi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mo=class extends si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},an=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function g(M,p,m,v,R,b,D,E,x,A,$){let U=b/x,K=D/A,xt=b/2,st=D/2,It=E/2,lt=x+1,St=A+1,gt=0,Ht=0,tt=new ot;for(let C=0;C<St;C++){let N=C*K-st;for(let Z=0;Z<lt;Z++){let Q=Z*U-xt;tt[M]=Q*v,tt[p]=N*R,tt[m]=It,c.push(tt.x,tt.y,tt.z),tt[M]=0,tt[p]=0,tt[m]=E>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Z/x),u.push(1-C/A),gt+=1}}for(let C=0;C<A;C++)for(let N=0;N<x;N++){let Z=f+N+lt*C,Q=f+N+lt*(C+1),B=f+(N+1)+lt*(C+1),T=f+(N+1)+lt*C;l.push(Z,Q,T),l.push(Q,B,T),Ht+=6}a.addGroup(d,Ht,$),d+=Ht,f+=gt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_s=class i extends cn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,M=s+1,p=new ot,m=new ot;for(let v=0;v<=g;v++){let R=0,b=0,D=0,E=0;if(v<=n){let $=v/n,U=$*Math.PI/2;b=-h-t*Math.cos(U),D=t*Math.sin(U),E=-t*Math.cos(U),R=$*u}else if(v<=n+r){let $=(v-n)/r;b=-h+$*e,D=t,E=0,R=u+$*f}else{let $=(v-n-r)/n,U=$*Math.PI/2;b=h+t*Math.sin(U),D=t*Math.cos(U),E=t*Math.sin(U),R=u+f+$*u}let x=Math.max(0,Math.min(1,R/d)),A=0;v===0?A=-.5/s:v===g&&(A=.5/s);for(let $=0;$<=s;$++){let U=$/s,K=U*Math.PI*2,xt=Math.sin(K),st=Math.cos(K);m.x=-D*st,m.y=b,m.z=D*xt,a.push(m.x,m.y,m.z),p.set(-D*st,E,D*xt),p.normalize(),l.push(p.x,p.y,p.z),c.push(U+A,x)}if(v>0){let $=(v-1)*M;for(let U=0;U<s;U++){let K=$+U,xt=$+U+1,st=v*M+U,It=v*M+U+1;o.push(K,xt,st),o.push(xt,It,st)}}}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ls=class i extends cn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new ot,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ke=class i extends cn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,M=[],p=n/2,m=0;v(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function v(){let b=new ot,D=new ot,E=0,x=(e-t)/n;for(let A=0;A<=r;A++){let $=[],U=A/r,K=U*(e-t)+t;for(let xt=0;xt<=s;xt++){let st=xt/s,It=st*l+a,lt=Math.sin(It),St=Math.cos(It);D.x=K*lt,D.y=-U*n+p,D.z=K*St,u.push(D.x,D.y,D.z),b.set(lt,x,St).normalize(),f.push(b.x,b.y,b.z),d.push(st,1-U),$.push(g++)}M.push($)}for(let A=0;A<s;A++)for(let $=0;$<r;$++){let U=M[$][A],K=M[$+1][A],xt=M[$+1][A+1],st=M[$][A+1];(t>0||$!==0)&&(h.push(U,K,st),E+=3),(e>0||$!==r-1)&&(h.push(K,xt,st),E+=3)}c.addGroup(m,E,0),m+=E}function R(b){let D=g,E=new de,x=new ot,A=0,$=b===!0?t:e,U=b===!0?1:-1;for(let xt=1;xt<=s;xt++)u.push(0,p*U,0),f.push(0,U,0),d.push(.5,.5),g++;let K=g;for(let xt=0;xt<=s;xt++){let It=xt/s*l+a,lt=Math.cos(It),St=Math.sin(It);x.x=$*St,x.y=p*U,x.z=$*lt,u.push(x.x,x.y,x.z),f.push(0,U,0),E.x=lt*.5+.5,E.y=St*.5*U+.5,d.push(E.x,E.y),g++}for(let xt=0;xt<s;xt++){let st=D+xt,It=K+xt;b===!0?h.push(It,It+1,st):h.push(It+1,It,st),A+=3}c.addGroup(m,A,b===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Os=class i extends ke{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=class i extends cn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let R=new ot,b=new ot,D=new ot;for(let E=0;E<e.length;E+=3)d(e[E+0],R),d(e[E+1],b),d(e[E+2],D),l(R,b,D,v)}function l(v,R,b,D){let E=D+1,x=[];for(let A=0;A<=E;A++){x[A]=[];let $=v.clone().lerp(b,A/E),U=R.clone().lerp(b,A/E),K=E-A;for(let xt=0;xt<=K;xt++)xt===0&&A===E?x[A][xt]=$:x[A][xt]=$.clone().lerp(U,xt/K)}for(let A=0;A<E;A++)for(let $=0;$<2*(E-A)-1;$++){let U=Math.floor($/2);$%2===0?(f(x[A][U+1]),f(x[A+1][U]),f(x[A][U])):(f(x[A][U+1]),f(x[A+1][U+1]),f(x[A+1][U]))}}function c(v){let R=new ot;for(let b=0;b<r.length;b+=3)R.x=r[b+0],R.y=r[b+1],R.z=r[b+2],R.normalize().multiplyScalar(v),r[b+0]=R.x,r[b+1]=R.y,r[b+2]=R.z}function h(){let v=new ot;for(let R=0;R<r.length;R+=3){v.x=r[R+0],v.y=r[R+1],v.z=r[R+2];let b=p(v)/2/Math.PI+.5,D=m(v)/Math.PI+.5;o.push(b,1-D)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let R=o[v+0],b=o[v+2],D=o[v+4],E=Math.max(R,b,D),x=Math.min(R,b,D);E>.9&&x<.1&&(R<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),D<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,R){let b=v*3;R.x=t[b+0],R.y=t[b+1],R.z=t[b+2]}function g(){let v=new ot,R=new ot,b=new ot,D=new ot,E=new de,x=new de,A=new de;for(let $=0,U=0;$<r.length;$+=9,U+=6){v.set(r[$+0],r[$+1],r[$+2]),R.set(r[$+3],r[$+4],r[$+5]),b.set(r[$+6],r[$+7],r[$+8]),E.set(o[U+0],o[U+1]),x.set(o[U+2],o[U+3]),A.set(o[U+4],o[U+5]),D.copy(v).add(R).add(b).divideScalar(3);let K=p(D);M(E,U+0,v,K),M(x,U+2,R,K),M(A,U+4,b,K)}}function M(v,R,b,D){D<0&&v.x===1&&(o[R]=v.x-1),b.x===0&&b.z===0&&(o[R]=D/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Li=class i extends go{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new de:new ot);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new ot,s=[],r=[],o=[],a=new ot,l=new qe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new ot)}r[0]=new ot,o[0]=new ot;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(en(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(en(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ir=class extends pi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new de){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends Ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Mu=new ot,Su=new ot,Dc=new yh,Nc=new yh,Uc=new yh,cs=class extends pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ot){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Su.subVectors(s[0],s[1]).add(s[0]),c=Su);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Mu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),Dc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,M,p),Nc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,M,p),Uc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,M,p)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Nc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Uc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Dc.calc(l),Nc.calc(l),Uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Zd(i,t){let e=1-i;return e*e*t}function Jd(i,t){return 2*(1-i)*i*t}function $d(i,t){return i*i*t}function jr(i,t,e,n){return Zd(i,t)+Jd(i,e)+$d(i,n)}function Kd(i,t){let e=1-i;return e*e*e*t}function Qd(i,t){let e=1-i;return 3*e*e*i*t}function jd(i,t){return 3*(1-i)*i*i*t}function tp(i,t){return i*i*i*t}function to(i,t,e,n,s){return Kd(i,t)+Qd(i,e)+jd(i,n)+tp(i,s)}var xo=class extends pi{constructor(t=new de,e=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new de){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends pi{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y),to(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends pi{constructor(t=new de,e=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new de){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new de){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends pi{constructor(t=new ot,e=new ot){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends pi{constructor(t=new de,e=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new de){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends pi{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y),jr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new de){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(bu(a,l.x,c.x,h.x,u.x),bu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new de().fromArray(s))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:cs,CubicBezierCurve:xo,CubicBezierCurve3:Xa,EllipseCurve:Ir,LineCurve:_o,LineCurve3:qa,QuadraticBezierCurve:yo,QuadraticBezierCurve3:vo,SplineCurve:Mo}),Za=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},So=class extends Za{constructor(t){super(),this.type="Path",this.currentPoint=new de,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _o(this.currentPoint.clone(),new de(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yo(this.currentPoint.clone(),new de(t,e),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new xo(this.currentPoint.clone(),new de(t,e),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ir(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ys=class extends So{constructor(t){super(t),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new So().fromJSON(s))}return this}};function ep(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Mf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=op(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return bo(r,o,e,a,l,c,0),o}function Mf(i,t,e,n,s){let r;if(s===xp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Tu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Tu(o/n|0,i[o],i[o+1],r);return r&&Pr(r,r.next)&&(wo(r),r=r.next),r}function Bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pr(e,e.next)||Dn(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&up(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ip(i,n,s,r):np(i)){t.push(l.i,i.i,c.i),wo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=sp(Bs(i),t),bo(i,t,e,n,s,r,2)):o===2&&rp(i,t,e,n,s,r):bo(Bs(i),t,e,n,s,r,1);break}}}function np(i){let t=i.prev,e=i,n=i.next;if(Dn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Qr(s,a,r,l,o,c,g.x,g.y)&&Dn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ip(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Dn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),M=Math.max(a,l,c),p=Math.max(h,u,f),m=Vc(d,g,t,e,n),v=Vc(M,p,t,e,n),R=i.prevZ,b=i.nextZ;for(;R&&R.z>=m&&b&&b.z<=v;){if(R.x>=d&&R.x<=M&&R.y>=g&&R.y<=p&&R!==s&&R!==o&&Qr(a,h,l,u,c,f,R.x,R.y)&&Dn(R.prev,R,R.next)>=0||(R=R.prevZ,b.x>=d&&b.x<=M&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Qr(a,h,l,u,c,f,b.x,b.y)&&Dn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;R&&R.z>=m;){if(R.x>=d&&R.x<=M&&R.y>=g&&R.y<=p&&R!==s&&R!==o&&Qr(a,h,l,u,c,f,R.x,R.y)&&Dn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;b&&b.z<=v;){if(b.x>=d&&b.x<=M&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Qr(a,h,l,u,c,f,b.x,b.y)&&Dn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function sp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Pr(n,s)&&bf(n,e,e.next,s)&&To(n,s)&&To(s,n)&&(t.push(n.i,e.i,s.i),wo(e),wo(e.next),e=i=s),e=e.next}while(e!==i);return Bs(e)}function rp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pp(o,a)){let l=Tf(o,a);o=Bs(o,o.next),l=Bs(l,l.next),bo(o,t,e,n,s,r,0),bo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function op(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Mf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(dp(c))}s.sort(ap);for(let r=0;r<s.length;r++)e=lp(s[r],e);return e}function ap(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function lp(i,t){let e=cp(i,t);if(!e)return t;let n=Tf(e,i);return Bs(n,n.next),Bs(e,e.next)}function cp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Pr(i,e))return e;do{if(Pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Sf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);To(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&hp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function hp(i,t){return Dn(i.prev,i,t.prev)<0&&Dn(t.next,i,i.next)<0}function up(i,t,e,n){let s=i;do s.z===0&&(s.z=Vc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fp(s)}function fp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Vc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function dp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Qr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Sf(i,t,e,n,s,r,o,a)}function pp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mp(i,t)&&(To(i,t)&&To(t,i)&&gp(i,t)&&(Dn(i.prev,i,t.prev)||Dn(i,t.prev,t))||Pr(i,t)&&Dn(i.prev,i,i.next)>0&&Dn(t.prev,t,t.next)>0)}function Dn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pr(i,t){return i.x===t.x&&i.y===t.y}function bf(i,t,e,n){let s=ba(Dn(i,t,e)),r=ba(Dn(i,t,n)),o=ba(Dn(e,n,i)),a=ba(Dn(e,n,t));return!!(s!==r&&o!==a||s===0&&Sa(i,e,t)||r===0&&Sa(i,n,t)||o===0&&Sa(e,i,n)||a===0&&Sa(e,t,n))}function Sa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ba(i){return i>0?1:i<0?-1:0}function mp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function To(i,t){return Dn(i.prev,i,i.next)<0?Dn(i,t,i.next)>=0&&Dn(i,i.prev,t)>=0:Dn(i,t,i.prev)<0||Dn(i,i.next,t)<0}function gp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Tf(i,t){let e=Hc(i.i,i.x,i.y),n=Hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tu(i,t,e,n){let s=Hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wc=class{static triangulate(t,e,n=2){return ep(t,e,n)}},Vi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wu(t),Au(n,t);let o=t.length;e.forEach(wu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Au(n,e[l]);let a=Wc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function wu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Au(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ao=class i extends cn{constructor(t=new ys([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:_p,R,b=!1,D,E,x,A;if(m){R=m.getSpacedPoints(h),b=!0,f=!1;let et=m.isCatmullRomCurve3?m.closed:!1;D=m.computeFrenetFrames(h,et),E=new ot,x=new ot,A=new ot}f||(p=0,d=0,g=0,M=0);let $=a.extractPoints(c),U=$.shape,K=$.holes;!Vi.isClockWise(U)&&(U=U.reverse());for(let et=0,pt=K.length;et<pt;et++){let J=K[et];Vi.isClockWise(J)&&(K[et]=J.reverse())}function st(et){let J=10000000000000001e-36,Dt=et[0];for(let wt=1;wt<=et.length;wt++){let Xt=wt%et.length,Yt=et[Xt],te=Yt.x-Dt.x,rt=Yt.y-Dt.y,ft=te*te+rt*rt,L=Math.max(Math.abs(Yt.x),Math.abs(Yt.y),Math.abs(Dt.x),Math.abs(Dt.y)),Ut=J*L*L;if(ft<=Ut){et.splice(Xt,1),wt--;continue}Dt=Yt}}st(U),K.forEach(st);let It=K.length,lt=U;for(let et=0;et<It;et++){let pt=K[et];U=U.concat(pt)}function St(et,pt,J){return pt||Ve("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(pt,J)}let gt=U.length;function Ht(et,pt,J){let Dt,wt,Xt,Yt=et.x-pt.x,te=et.y-pt.y,rt=J.x-et.x,ft=J.y-et.y,L=Yt*Yt+te*te,Ut=Yt*ft-te*rt;if(Math.abs(Ut)>Number.EPSILON){let At=Math.sqrt(L),Ot=Math.sqrt(rt*rt+ft*ft),ut=pt.x-te/At,vt=pt.y+Yt/At,kt=J.x-ft/Ot,Kt=J.y+rt/Ot,P=((kt-ut)*ft-(Kt-vt)*rt)/(Yt*ft-te*rt);Dt=ut+Yt*P-et.x,wt=vt+te*P-et.y;let S=Dt*Dt+wt*wt;if(S<=2)return new de(Dt,wt);Xt=Math.sqrt(S/2)}else{let At=!1;Yt>Number.EPSILON?rt>Number.EPSILON&&(At=!0):Yt<-Number.EPSILON?rt<-Number.EPSILON&&(At=!0):Math.sign(te)===Math.sign(ft)&&(At=!0),At?(Dt=-te,wt=Yt,Xt=Math.sqrt(L)):(Dt=Yt,wt=te,Xt=Math.sqrt(L/2))}return new de(Dt/Xt,wt/Xt)}let tt=[];for(let et=0,pt=lt.length,J=pt-1,Dt=et+1;et<pt;et++,J++,Dt++)J===pt&&(J=0),Dt===pt&&(Dt=0),tt[et]=Ht(lt[et],lt[J],lt[Dt]);let C=[],N,Z=tt.concat();for(let et=0,pt=It;et<pt;et++){let J=K[et];N=[];for(let Dt=0,wt=J.length,Xt=wt-1,Yt=Dt+1;Dt<wt;Dt++,Xt++,Yt++)Xt===wt&&(Xt=0),Yt===wt&&(Yt=0),N[Dt]=Ht(J[Dt],J[Xt],J[Yt]);C.push(N),Z=Z.concat(N)}let Q;if(p===0)Q=Vi.triangulateShape(lt,K);else{let et=[],pt=[];for(let J=0;J<p;J++){let Dt=J/p,wt=d*Math.cos(Dt*Math.PI/2),Xt=g*Math.sin(Dt*Math.PI/2)+M;for(let Yt=0,te=lt.length;Yt<te;Yt++){let rt=St(lt[Yt],tt[Yt],Xt);V(rt.x,rt.y,-wt),Dt===0&&et.push(rt)}for(let Yt=0,te=It;Yt<te;Yt++){let rt=K[Yt];N=C[Yt];let ft=[];for(let L=0,Ut=rt.length;L<Ut;L++){let At=St(rt[L],N[L],Xt);V(At.x,At.y,-wt),Dt===0&&ft.push(At)}Dt===0&&pt.push(ft)}}Q=Vi.triangulateShape(et,pt)}let B=Q.length,T=g+M;for(let et=0;et<gt;et++){let pt=f?St(U[et],Z[et],T):U[et];b?(x.copy(D.normals[0]).multiplyScalar(pt.x),E.copy(D.binormals[0]).multiplyScalar(pt.y),A.copy(R[0]).add(x).add(E),V(A.x,A.y,A.z)):V(pt.x,pt.y,0)}for(let et=1;et<=h;et++)for(let pt=0;pt<gt;pt++){let J=f?St(U[pt],Z[pt],T):U[pt];b?(x.copy(D.normals[et]).multiplyScalar(J.x),E.copy(D.binormals[et]).multiplyScalar(J.y),A.copy(R[et]).add(x).add(E),V(A.x,A.y,A.z)):V(J.x,J.y,u/h*et)}for(let et=p-1;et>=0;et--){let pt=et/p,J=d*Math.cos(pt*Math.PI/2),Dt=g*Math.sin(pt*Math.PI/2)+M;for(let wt=0,Xt=lt.length;wt<Xt;wt++){let Yt=St(lt[wt],tt[wt],Dt);V(Yt.x,Yt.y,u+J)}for(let wt=0,Xt=K.length;wt<Xt;wt++){let Yt=K[wt];N=C[wt];for(let te=0,rt=Yt.length;te<rt;te++){let ft=St(Yt[te],N[te],Dt);b?V(ft.x,ft.y+R[h-1].y,R[h-1].x+J):V(ft.x,ft.y,u+J)}}}I(),w();function I(){let et=s.length/3;if(f){let pt=0,J=gt*pt;for(let Dt=0;Dt<B;Dt++){let wt=Q[Dt];ht(wt[2]+J,wt[1]+J,wt[0]+J)}pt=h+p*2,J=gt*pt;for(let Dt=0;Dt<B;Dt++){let wt=Q[Dt];ht(wt[0]+J,wt[1]+J,wt[2]+J)}}else{for(let pt=0;pt<B;pt++){let J=Q[pt];ht(J[2],J[1],J[0])}for(let pt=0;pt<B;pt++){let J=Q[pt];ht(J[0]+gt*h,J[1]+gt*h,J[2]+gt*h)}}n.addGroup(et,s.length/3-et,0)}function w(){let et=s.length/3,pt=0;F(lt,pt),pt+=lt.length;for(let J=0,Dt=K.length;J<Dt;J++){let wt=K[J];F(wt,pt),pt+=wt.length}n.addGroup(et,s.length/3-et,1)}function F(et,pt){let J=et.length;for(;--J>=0;){let Dt=J,wt=J-1;wt<0&&(wt=et.length-1);for(let Xt=0,Yt=h+p*2;Xt<Yt;Xt++){let te=gt*Xt,rt=gt*(Xt+1),ft=pt+Dt+te,L=pt+wt+te,Ut=pt+wt+rt,At=pt+Dt+rt;at(ft,L,Ut,At)}}}function V(et,pt,J){l.push(et),l.push(pt),l.push(J)}function ht(et,pt,J){nt(et),nt(pt),nt(J);let Dt=s.length/3,wt=v.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);yt(wt[0]),yt(wt[1]),yt(wt[2])}function at(et,pt,J,Dt){nt(et),nt(pt),nt(Dt),nt(pt),nt(J),nt(Dt);let wt=s.length/3,Xt=v.generateSideWallUV(n,s,wt-6,wt-3,wt-2,wt-1);yt(Xt[0]),yt(Xt[1]),yt(Xt[3]),yt(Xt[1]),yt(Xt[2]),yt(Xt[3])}function nt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function yt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ya[s.type]().fromJSON(s)),new i(n,t.options)}},_p={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],M=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-u),new de(f,1-g),new de(M,1-m)]:[new de(a,1-l),new de(h,1-u),new de(d,1-g),new de(p,1-m)]}};function yp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vs=class i extends go{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Eo=class i extends cn{constructor(t=[new de(0,-.5),new de(.5,0),new de(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=en(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new ot,f=new de,d=new ot,g=new ot,M=new ot,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(g)}for(let v=0;v<=e;v++){let R=n+v*h*s,b=Math.sin(R),D=Math.cos(R);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*b,u.y=t[E].y,u.z=t[E].x*D,o.push(u.x,u.y,u.z),f.x=v/e,f.y=E/(t.length-1),a.push(f.x,f.y);let x=l[3*E+0]*b,A=l[3*E+1],$=l[3*E+0]*D;c.push(x,A,$)}}for(let v=0;v<e;v++)for(let R=0;R<t.length-1;R++){let b=R+v*t.length,D=b,E=b+t.length,x=b+t.length+1,A=b+1;r.push(D,E,A),r.push(x,A,E)}this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(a,2)),this.setAttribute("normal",new He(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Cn=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],M=[],p=[];for(let m=0;m<h;m++){let v=m*f-o;for(let R=0;R<c;R++){let b=R*u-r;g.push(b,-v,0),M.push(0,0,1),p.push(R/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let R=v+c*m,b=v+c*(m+1),D=v+1+c*(m+1),E=v+1+c*m;d.push(R,b,E),d.push(b,D,E)}this.setIndex(d),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(M,3)),this.setAttribute("uv",new He(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ro=class i extends cn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new ot,g=new de;for(let M=0;M<=s;M++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let M=0;M<s;M++){let p=M*(n+1);for(let m=0;m<n;m++){let v=m+p,R=v,b=v+n+1,D=v+n+2,E=v+1;a.push(R,b,E),a.push(b,D,E)}}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Co=class i extends cn{constructor(t=new ys([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Vi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];Vi.isClockWise(v)===!0&&(g[p]=v.reverse())}let M=Vi.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];d=d.concat(v)}for(let p=0,m=d.length;p<m;p++){let v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=M.length;p<m;p++){let v=M[p],R=v[0]+u,b=v[1]+u,D=v[2]+u;n.push(R,b,D),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return vp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function vp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var xn=class i extends cn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new ot,f=new ot,d=[],g=[],M=[],p=[];for(let m=0;m<=n;m++){let v=[],R=m/n,b=o+R*a,D=t*Math.cos(b),E=Math.sqrt(t*t-D*D),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let $=A/e,U=s+$*r;u.x=-E*Math.cos(U),u.y=D,u.z=E*Math.sin(U),g.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),p.push($+x,1-R),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let R=h[m][v+1],b=h[m][v],D=h[m+1][v],E=h[m+1][v+1];(m!==0||o>0)&&d.push(R,b,E),(m!==n-1||l<Math.PI)&&d.push(b,D,E)}this.setIndex(d),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(M,3)),this.setAttribute("uv",new He(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zs=class i extends cn{constructor(t=new vo(new ot(-1,-1,0),new ot(-1,1,0),new ot(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new ot,l=new ot,c=new de,h=new ot,u=[],f=[],d=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function M(){for(let R=0;R<e;R++)p(R);p(r===!1?e:0),v(),m()}function p(R){h=t.getPointAt(R/e,h);let b=o.normals[R],D=o.binormals[R];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,A=Math.sin(x),$=-Math.cos(x);l.x=$*b.x+A*D.x,l.y=$*b.y+A*D.y,l.z=$*b.z+A*D.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let R=1;R<=e;R++)for(let b=1;b<=s;b++){let D=(s+1)*(R-1)+(b-1),E=(s+1)*R+(b-1),x=(s+1)*R+b,A=(s+1)*(R-1)+b;g.push(D,E,A),g.push(E,x,A)}}function v(){for(let R=0;R<=e;R++)for(let b=0;b<=s;b++)c.x=R/e,c.y=b/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ya[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Eu(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function $n(i){let t={};for(let e=0;e<i.length;e++){let n=Xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:on.workingColorSpace}var wf={clone:Xs,merge:$n},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Sn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends Si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ke=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $a=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zc:r=t,a=2*e-n;break;case kc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zc:o=t,l=2*n-e;break;case kc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),M=g*g,p=M*g,m=-f*p+2*f*M-f*g,v=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*g+1,R=(-1-d)*p+(1.5+d)*M+.5*g,b=d*p-d*M;for(let D=0;D!==a;++D)r[D]=m*o[h+D]+v*o[c+D]+R*o[l+D]+b*o[u+D];return r}},ja=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},tl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},el=class extends Ms{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),M=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*M+o[l+p]*g;return r}let f=a*2,d=t-1;for(let g=0;g!==a;++g){let M=o[c+g],p=o[l+g],m=d*f+g*2,v=u[m],R=u[m+1],b=t*f+g*2,D=h[b],E=h[b+1],x=wp(n,e,v,D,s);r[g]=Af(x,M,R,E,p)}return r}};function Af(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Tp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function wp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Af(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Tp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var mi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pr(e,this.TimeBufferType),this.values=pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pr(t.times,Array),values:pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ta(t.settings)&&(n.settings={inTangents:pr(t.settings.inTangents,Array),outTangents:pr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new el(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case Oc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ta(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ta(this.settings)&&(Cu(this.settings.inTangents,t),Cu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ve("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ad(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let M=e[u+g];if(M!==e[f+g]||M!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Cu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Ba;var Ss=class extends mi{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=eo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="number";var sl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Io=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends mi{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=eo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="vector";var ol=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new ol,al=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Lr=class extends Po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fc=new qe,Iu=new ot,Pu=new ot,ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===yr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wa=new ot,Aa=new qn,zi=new ot,Lo=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wa,Aa,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Aa,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wa,Aa,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Aa,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ps=new ot,Lu=new de,Du=new de,ni=class extends Lo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,Lu,Du),e.subVectors(Du,Lu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Do=class extends Lo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xc=class extends ll{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new Xc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var mr=-90,gr=1,Dr=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new ni(mr,gr,t,e);r.layers=this.layers,this.add(r);let o=new ni(mr,gr,t,e);o.layers=this.layers,this.add(o);let a=new ni(mr,gr,t,e);a.layers=this.layers,this.add(a);let l=new ni(mr,gr,t,e);l.layers=this.layers,this.add(l);let c=new ni(mr,gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cl=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",Ap=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",Ep="[^"+Mh.replace("\\.","")+"]",Rp=/((?:WC+[\/:])*)/.source.replace("WC",Sh),Cp=/(WCOD+)?/.source.replace("WCOD",Ep),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),Lp=new RegExp("^"+Rp+Cp+Ip+Pp+"$"),Dp=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],qc=class{constructor(t,e,n){let s=n||wn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},wn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(t){let e=Lp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(n)||Ea.includes(e.objectIndex)||Ea.includes(s)||Ea.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wn.Composite=qc;wn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wn.prototype.GetterByBindingType=[wn.prototype._getValue_direct,wn.prototype._getValue_array,wn.prototype._getValue_arrayElement,wn.prototype._getValue_toArray];wn.prototype.SetterByBindingTypeAndVersioning=[[wn.prototype._setValue_direct,wn.prototype._setValue_direct_setNeedsUpdate,wn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_array,wn.prototype._setValue_array_setNeedsUpdate,wn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_arrayElement,wn.prototype._setValue_arrayElement_setNeedsUpdate,wn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_fromArray,wn.prototype._setValue_fromArray_setNeedsUpdate,wn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gx=new Float32Array(1);var Yc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function bh(i,t,e,n){let s=Np(n);switch(e){case fh:return i*t;case pl:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case Es:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case dh:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case xl:return i*t*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ko:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case _l:case vl:return Math.max(i,8)*Math.max(t,8)/2;case Sl:case bl:case wl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case Vo:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ho:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Np(i){switch(i){case ci:case lh:return{byteLength:1,components:1};case Ur:case ch:case Ui:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case Ni:case ul:case oi:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kp(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let M=f[d],p=f[g];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,M=f.length;g<M;g++){let p=f[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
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
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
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
#endif`,Zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lm=`#ifdef USE_ANISOTROPY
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
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,Bm=`uniform sampler2D dfgLUT;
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
}`,zm=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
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
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform float backgroundBlurriness;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,Y0=`#if DEPTH_PACKING == 3200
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
}`,Z0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define MATCAP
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
}`,rg=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,ag=`#define NORMAL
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
}`,lg=`#define PHONG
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
}`,cg=`#define PHONG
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
}`,hg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,dg=`#define TOON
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
}`,pg=`uniform float size;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,xg=`uniform vec3 color;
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
}`,_g=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Gp,alphahash_pars_fragment:Vp,alphamap_fragment:Hp,alphamap_pars_fragment:Wp,alphatest_fragment:Xp,alphatest_pars_fragment:qp,aomap_fragment:Yp,aomap_pars_fragment:Zp,batching_pars_vertex:Jp,batching_vertex:$p,begin_vertex:Kp,beginnormal_vertex:Qp,bsdfs:jp,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:lm,color_vertex:cm,common:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:dm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:xm,envmap_fragment:_m,envmap_common_pars_fragment:ym,envmap_pars_fragment:vm,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Lm,envmap_vertex:Sm,fog_vertex:bm,fog_pars_vertex:Tm,fog_fragment:wm,fog_pars_fragment:Am,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Rm,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Im,lights_pars_begin:Pm,lights_toon_fragment:Dm,lights_toon_pars_fragment:Nm,lights_phong_fragment:Um,lights_phong_pars_fragment:Fm,lights_physical_fragment:Om,lights_physical_pars_fragment:Bm,lights_fragment_begin:zm,lights_fragment_maps:km,lights_fragment_end:Gm,lightprobes_pars_fragment:Vm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:Ym,map_pars_fragment:Zm,map_particle_fragment:Jm,map_particle_pars_fragment:$m,metalnessmap_fragment:Km,metalnessmap_pars_fragment:Qm,morphinstance_vertex:jm,morphcolor_vertex:t0,morphnormal_vertex:e0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:s0,normal_fragment_maps:r0,normal_pars_fragment:o0,normal_pars_vertex:a0,normal_vertex:l0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:d0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:x0,dithering_fragment:_0,dithering_pars_fragment:y0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:M0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:b0,shadowmap_vertex:T0,shadowmask_pars_fragment:w0,skinbase_vertex:A0,skinning_pars_vertex:E0,skinning_vertex:R0,skinnormal_vertex:C0,specularmap_fragment:I0,specularmap_pars_fragment:P0,tonemapping_fragment:L0,tonemapping_pars_fragment:D0,transmission_fragment:N0,transmission_pars_fragment:U0,uv_pars_fragment:F0,uv_pars_vertex:O0,uv_vertex:B0,worldpos_vertex:z0,background_vert:k0,background_frag:G0,backgroundCube_vert:V0,backgroundCube_frag:H0,cube_vert:W0,cube_frag:X0,depth_vert:q0,depth_frag:Y0,distance_vert:Z0,distance_frag:J0,equirect_vert:$0,equirect_frag:K0,linedashed_vert:Q0,linedashed_frag:j0,meshbasic_vert:tg,meshbasic_frag:eg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:sg,meshmatcap_frag:rg,meshnormal_vert:og,meshnormal_frag:ag,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:hg,meshphysical_frag:ug,meshtoon_vert:fg,meshtoon_frag:dg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:xg,sprite_vert:_g,sprite_frag:yg},Yo=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Gs});r.uniforms.tEquirect.value=e;let o=new Ue(s,r),a=e.minFilter;return e.minFilter===Hs&&(e.minFilter=ii),new Dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new Ue(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hs||t.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tc(i,t,e){return new Yo(i,{minFilter:Hs,generateMipmaps:t,type:Ui,colorSpace:no,depthBuffer:e})}function Or(i,t,e){return new Si({name:i,uniforms:t,vertexShader:je.cube_vert,fragmentShader:e,side:bn,blending:Gs,depthTest:!1,depthWrite:!1})}function Rf(i){return Or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cf(i){return Or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vg=256,If=256,Mg=512,Ah=class{constructor(t){this._cubeMapGenerator=new jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Jl(6/r),16),vg),a=Math.min(2*o,If),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=tc(o,!1,!1),n.texture.minFilter=ii);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Sg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hs||t.mapping===As?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jl(s),If),Mg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Sg(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Ji={basic:{uniforms:$n([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:$n([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:$n([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:$n([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:$n([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:$n([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:$n([Ee.points,Ee.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:$n([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:$n([Ee.common,Ee.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:$n([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:$n([Ee.sprite,Ee.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:$n([Ee.common,Ee.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:$n([Ee.lights,Ee.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ji.physical={uniforms:$n([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Kl={r:0,b:0,g:0},bg=new qe,$f=new Ze;$f.set(-1,0,0,0,1,0,0,0,1);function Tg(i,t,e,n,s,r){let o=new ze(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function M(D){let E=D.isScene===!0?D.background:null;if(E&&E.isTexture){let x=E.mapping;(x===hs||x===As||x===Fo||x===Oo)&&D.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(D):E=t.get(E)}return E}function p(D){let E=D.background,x=d.get(D);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(D,x));let A=D.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==A){let $=E.image;if(!($&&(E.isCubeTexture===!0?$.length===6&&$.includes(void 0)===!1:$.height>0)))return null;g===null&&(g=new Ah(i)),x.renderTarget=g.fromTexture(E,A,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function m(D){let E=!1,x=M(D);x===null?R(o,a):x&&x.isColor&&(R(x,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(D,E){let x=M(E);x&&x.isCubeTexture?(c===void 0&&(c=new Ue(new an(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Xs(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,$,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($f),c.material.toneMapped=on.getTransfer(x.colorSpace)!==dn,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ue(new Cn(2,2),new Si({name:"BackgroundMaterial",uniforms:Xs(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=on.getTransfer(x.colorSpace)!==dn,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function R(D,E){D.getRGB(Kl,vh(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(D,E=1){o.set(D),a=E,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,R(o,a)},render:m,addToRenderList:v,dispose:b}}function wg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(K,xt,st,It,lt){let St=!1,gt=u(K,It,st,xt);r!==gt&&(r=gt,c(r.object)),St=d(K,It,st,lt),St&&g(K,It,st,lt),lt!==null&&t.update(lt,i.ELEMENT_ARRAY_BUFFER),(St||o)&&(o=!1,b(K,xt,st,It),lt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(lt).buffer))}function l(){return i.createVertexArray()}function c(K){return i.bindVertexArray(K)}function h(K){return i.deleteVertexArray(K)}function u(K,xt,st,It){let lt=It.wireframe===!0,St=n[xt.id];St===void 0&&(St={},n[xt.id]=St);let gt=K.isInstancedMesh===!0?K.id:0,Ht=St[gt];Ht===void 0&&(Ht={},St[gt]=Ht);let tt=Ht[st.id];tt===void 0&&(tt={},Ht[st.id]=tt);let C=tt[lt];return C===void 0&&(C=f(l()),tt[lt]=C),C}function f(K){let xt=[],st=[],It=[];for(let lt=0;lt<e;lt++)xt[lt]=0,st[lt]=0,It[lt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:xt,enabledAttributes:st,attributeDivisors:It,object:K,attributes:{},index:null}}function d(K,xt,st,It){let lt=r.attributes,St=xt.attributes,gt=0,Ht=st.getAttributes();for(let tt in Ht)if(Ht[tt].location>=0){let N=lt[tt],Z=St[tt];if(Z===void 0&&(tt==="instanceMatrix"&&K.instanceMatrix&&(Z=K.instanceMatrix),tt==="instanceColor"&&K.instanceColor&&(Z=K.instanceColor)),N===void 0||N.attribute!==Z||Z&&N.data!==Z.data)return!0;gt++}return r.attributesNum!==gt||r.index!==It}function g(K,xt,st,It){let lt={},St=xt.attributes,gt=0,Ht=st.getAttributes();for(let tt in Ht)if(Ht[tt].location>=0){let N=St[tt];N===void 0&&(tt==="instanceMatrix"&&K.instanceMatrix&&(N=K.instanceMatrix),tt==="instanceColor"&&K.instanceColor&&(N=K.instanceColor));let Z={};Z.attribute=N,N&&N.data&&(Z.data=N.data),lt[tt]=Z,gt++}r.attributes=lt,r.attributesNum=gt,r.index=It}function M(){let K=r.newAttributes;for(let xt=0,st=K.length;xt<st;xt++)K[xt]=0}function p(K){m(K,0)}function m(K,xt){let st=r.newAttributes,It=r.enabledAttributes,lt=r.attributeDivisors;st[K]=1,It[K]===0&&(i.enableVertexAttribArray(K),It[K]=1),lt[K]!==xt&&(i.vertexAttribDivisor(K,xt),lt[K]=xt)}function v(){let K=r.newAttributes,xt=r.enabledAttributes;for(let st=0,It=xt.length;st<It;st++)xt[st]!==K[st]&&(i.disableVertexAttribArray(st),xt[st]=0)}function R(K,xt,st,It,lt,St,gt){gt===!0?i.vertexAttribIPointer(K,xt,st,lt,St):i.vertexAttribPointer(K,xt,st,It,lt,St)}function b(K,xt,st,It){M();let lt=It.attributes,St=st.getAttributes(),gt=xt.defaultAttributeValues;for(let Ht in St){let tt=St[Ht];if(tt.location>=0){let C=lt[Ht];if(C===void 0&&(Ht==="instanceMatrix"&&K.instanceMatrix&&(C=K.instanceMatrix),Ht==="instanceColor"&&K.instanceColor&&(C=K.instanceColor)),C!==void 0){let N=C.normalized,Z=C.itemSize,Q=t.get(C);if(Q===void 0)continue;let B=Q.buffer,T=Q.type,I=Q.bytesPerElement,w=T===i.INT||T===i.UNSIGNED_INT||C.gpuType===ul;if(C.isInterleavedBufferAttribute){let F=C.data,V=F.isInterleavedBuffer===!0?F.stride:F.itemSize,ht=C.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let at=0;at<tt.locationSize;at++)m(tt.location+at,F.meshPerAttribute);K.isInstancedMesh!==!0&&It._maxInstanceCount===void 0&&(It._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let at=0;at<tt.locationSize;at++)p(tt.location+at);i.bindBuffer(i.ARRAY_BUFFER,B);for(let at=0;at<tt.locationSize;at++)R(tt.location+at,Z/tt.locationSize,T,N,V*I,(ht+Z/tt.locationSize*at)*I,w)}else{if(C.isInstancedBufferAttribute){for(let F=0;F<tt.locationSize;F++)m(tt.location+F,C.meshPerAttribute);K.isInstancedMesh!==!0&&It._maxInstanceCount===void 0&&(It._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let F=0;F<tt.locationSize;F++)p(tt.location+F);i.bindBuffer(i.ARRAY_BUFFER,B);for(let F=0;F<tt.locationSize;F++)R(tt.location+F,Z/tt.locationSize,T,N,Z*I,Z/tt.locationSize*F*I,w)}}else if(gt!==void 0){let N=gt[Ht];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(tt.location,N);break;case 3:i.vertexAttrib3fv(tt.location,N);break;case 4:i.vertexAttrib4fv(tt.location,N);break;default:i.vertexAttrib1fv(tt.location,N)}}}}v()}function D(){$();for(let K in n){let xt=n[K];for(let st in xt){let It=xt[st];for(let lt in It){let St=It[lt];for(let gt in St)h(St[gt].object),delete St[gt];delete It[lt]}}delete n[K]}}function E(K){if(n[K.id]===void 0)return;let xt=n[K.id];for(let st in xt){let It=xt[st];for(let lt in It){let St=It[lt];for(let gt in St)h(St[gt].object),delete St[gt];delete It[lt]}}delete n[K.id]}function x(K){for(let xt in n){let st=n[xt];for(let It in st){let lt=st[It];if(lt[K.id]===void 0)continue;let St=lt[K.id];for(let gt in St)h(St[gt].object),delete St[gt];delete lt[K.id]}}}function A(K){for(let xt in n){let st=n[xt],It=K.isInstancedMesh===!0?K.id:0,lt=st[It];if(lt!==void 0){for(let St in lt){let gt=lt[St];for(let Ht in gt)h(gt[Ht].object),delete gt[Ht];delete lt[St]}delete st[It],Object.keys(st).length===0&&delete n[xt]}}}function $(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:$,resetDefaultState:U,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:p,disableUnusedAttributes:v}}function Ag(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Fi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ci&&x!==oi&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:R,maxFragmentUniforms:b,maxSamples:D,samples:E}}function Rg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fi,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,R=v*4,b=m.clippingState||null;l.value=b,b=h(g,f,R,d);for(let D=0;D!==R;++D)b[D]=e[D];m.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let M=u!==null?u.length:0,p=null;if(M!==0){if(p=l.value,g!==!0||p===null){let m=d+M*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,b=d;R!==M;++R,b+=4)o.copy(u[R]).applyMatrix4(v,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Pf=256,Cg=3,Ig=20,Kf=256,Qf=16,Pg=3,Lg=new ot,Dg=new ze,ec=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Lg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Dg));let p=new Dr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pf,Jl(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===As?this._setSize(t.image.length===0?Pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tc(t,!1,!1),n=Math.log2(t)-Cg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ng(),this._integrationMaterial=Ug());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Pg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Kf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Fg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ng(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function Ug(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function Fg(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ig}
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
	`)}function Og(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Fo||d===Oo)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let M=new Yo(g.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Fo||d===Oo,M=d===hs||d===As;if(g||M){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ec(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return g&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new ec(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===Fo?f.mapping=hs:d===Oo&&(f.mapping=As),f}function l(f){let d=0,g=6;for(let M=0;M<g;M++)f[M]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Bg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gi("WebGLRenderer: "+n+" extension not supported."),s}}}function zg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let M=r.get(g);M&&(t.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(g){let M=g.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function u(g){let M=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=M!==null?M.count:p.count-1,R=p.count>=65535?Ar:wr,b=new R(Math.ceil(v/3)*6,1),D=b.array;if(M!==null){let x=M.array;m=M.version;for(let A=0,$=0;A<v;A+=3){let U=x[A+0],K=x[A+1],xt=x[A+2];D[$++]=U,D[$++]=K,D[$++]=K,D[$++]=xt,D[$++]=xt,D[$++]=U}}else{m=p.version;for(let x=0,A=0;x<v;x+=3){let $=x+0,U=x+1,K=x+2;D[A++]=$,D[A++]=U,D[A++]=U,D[A++]=K,D[A++]=K,D[A++]=$}}b.version=m;let E=r.get(g);E&&t.remove(E),r.set(g,b)}function f(g){let M=r.get(g);if(M){let p=g.index;p!==null&&M.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function kg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let M=0;for(let p=0;p<d;p++)M+=f[p];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Gg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vg(i,t,e){let n=new WeakMap,s=new Sn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let $=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",$)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],R=0;d===!0&&(R=1),g===!0&&(R=2),M===!0&&(R=3);let b=a.attributes.position.count*R,D=1;b>t.maxTextureSize&&(D=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*D*4*u),x=new oo(E,b,D,u);x.type=oi,x.needsUpdate=!0;let A=R*4;for(let U=0;U<u;U++){let K=p[U],xt=m[U],st=v[U],It=b*D*4*U;for(let lt=0;lt<K.count;lt++){let St=lt*A;d===!0&&(s.fromBufferAttribute(K,lt),E[It+St+0]=s.x,E[It+St+1]=s.y,E[It+St+2]=s.z,E[It+St+3]=0),g===!0&&(s.fromBufferAttribute(xt,lt),E[It+St+4]=s.x,E[It+St+5]=s.y,E[It+St+6]=s.z,E[It+St+7]=0),M===!0&&(s.fromBufferAttribute(st,lt),E[It+St+8]=s.x,E[It+St+9]=s.y,E[It+St+10]=s.z,E[It+St+11]=st.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new de(b,D)},n.set(a,f),a.addEventListener("dispose",$)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Hg(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Wg={[th]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[Uo]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[ih]:"CUSTOM_TONE_MAPPING"};function Xg(i,t,e,n,s,r){let o=new di(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new cn;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let u=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ue(h,u),d=new Do(-1,1,1,-1,0,1),g=null,M=null,p=!1,m,v=null,R=[],b=!1,D=performance.now();this.setSize=function(E,x){o.setSize(E,x),a!==null&&a.setSize(E,x),l!==null&&l.setSize(E,x);for(let A=0;A<R.length;A++){let $=R[A];$.setSize&&$.setSize(E,x)}},this.setEffects=function(E){R=E,b=R.length>0&&R[0].isRenderPass===!0;let x=o.width,A=o.height;R.length>0&&a===null&&(a=new di(x,A,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),l=new di(x,A,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));let $=s===!0&&R.some(U=>U.needsDepthTexture===!0);$!==(o.depthTexture!==null)&&($===!0&&c===null&&(c=new as(x,A),r===!0&&(c.format=Yi,c.type=Ws)),o.dispose(),o.depthTexture=$?c:null,o.resolveDepthBuffer=$,o.storeMultisampledDepthBuffer=$);for(let U=0;U<R.length;U++){let K=R[U];K.setSize&&K.setSize(x,A),$&&K.needsDepthTexture===!0&&K.setDepthTexture&&K.setDepthTexture(c)}},this.begin=function(E,x){if(p||E.toneMapping===qi&&R.length===0)return!1;if(v=x,x!==null){let A=x.width,$=x.height;(o.width!==A||o.height!==$)&&this.setSize(A,$)}return b===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=qi,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=m,p=!0;let x=performance.now(),A=(x-D)/1e3;D=x;let $=o,U=a;for(let K=0;K<R.length;K++){let xt=R[K];xt.enabled!==!1&&(xt.render(E,U,$,A),xt.needsSwap!==!1&&($=U,U=U===a?l:a))}if(g!==E.outputColorSpace||M!==E.toneMapping){g=E.outputColorSpace,M=E.toneMapping,u.defines={},on.getTransfer(g)===dn&&(u.defines.SRGB_TRANSFER="");let K=Wg[M];K&&(u.defines[K]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=$.texture,E.setRenderTarget(v),E.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var jf=new si,td=new as(1,1),ed=new po(1),nd=new oo,id=new Va,sd=new fo,Lf=[],Df=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function Br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function kn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ic(i,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2fv(this.addr,t),Gn(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;i.uniform3fv(this.addr,t),Gn(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4fv(this.addr,t),Gn(e,t)}}function $g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),Gn(e,n)}}function Kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),Gn(e,n)}}function Qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),Gn(e,n)}}function jg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2iv(this.addr,t),Gn(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3iv(this.addr,t),Gn(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4iv(this.addr,t),Gn(e,t)}}function i1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2uiv(this.addr,t),Gn(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3uiv(this.addr,t),Gn(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4uiv(this.addr,t),Gn(e,t)}}function sc(i){return i.version===0&&(i.compareFunction=gh,i.needsUpdate=!0),i}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sc(td):r=jf,e.setTexture2D(t||r,s)}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||id,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sc(ed):r=sd,e.setTextureCube(t||r,s)}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nd,s)}function u1(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return Jg;case 35674:return $g;case 35675:return Kg;case 35676:return Qg;case 5124:case 35670:return jg;case 35667:case 35671:return t1;case 35668:case 35672:return e1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}function f1(i,t){i.uniform1fv(this.addr,t)}function d1(i,t){let e=Br(t,this.size,2);i.uniform2fv(this.addr,e)}function p1(i,t){let e=Br(t,this.size,3);i.uniform3fv(this.addr,e)}function m1(i,t){let e=Br(t,this.size,4);i.uniform4fv(this.addr,e)}function g1(i,t){let e=Br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function x1(i,t){let e=Br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _1(i,t){let e=Br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y1(i,t){i.uniform1iv(this.addr,t)}function v1(i,t){i.uniform2iv(this.addr,t)}function M1(i,t){i.uniform3iv(this.addr,t)}function S1(i,t){i.uniform4iv(this.addr,t)}function b1(i,t){i.uniform1uiv(this.addr,t)}function T1(i,t){i.uniform2uiv(this.addr,t)}function w1(i,t){i.uniform3uiv(this.addr,t)}function A1(i,t){i.uniform4uiv(this.addr,t)}function E1(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sc(td):o=jf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function R1(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||id,r[o])}function C1(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sc(ed):o=sd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function I1(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nd,r[o])}function P1(i){switch(i){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return _1;case 5124:case 35670:return y1;case 35667:case 35671:return v1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return T1;case 36295:return w1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return I1}}var Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=u1(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P1(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Of(i,t){i.seq.push(t),i.map[t.id]=t}function L1(i,t,e){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Of(e,c===void 0?new Eh(a,i,t):new Rh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ch(a),Of(e,u)),e=u}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);L1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Bf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var D1=37297,N1=0;function U1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var zf=new Ze;function F1(i){on._getMatrix(zf,on.workingColorSpace,i);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(on.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case dn:return[t,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+U1(i.getShaderSource(t),a)}else return r}function O1(i,t){let e=F1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var B1={[th]:"Linear",[eh]:"Reinhard",[nh]:"Cineon",[Uo]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[ih]:"Custom"};function z1(i,t){let e=B1[t];return e===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new ot;function k1(){on.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function V1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function H1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qo(i){return i!==""}function Gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var W1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(W1,X1)}function X1(i,t){let e=je[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ih(e)}var q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(q1,Y1)}function Y1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Z1={[No]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function J1(i){return Z1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $1={[As]:"ENVMAP_MODE_REFRACTION"};function K1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q1={[jc]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function j1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Q1[i.combine]||"ENVMAP_BLENDING_NONE"}function tx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=J1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=K1(e),u=j1(e),f=G1(e),d=V1(r),g=s.createProgram(),M,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qo).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(M=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?je.tonemapping_pars_fragment:"",e.toneMapping!==qi?z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,O1("linearToOutputTexel",e.outputColorSpace),k1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),o=Ih(o),o=Gf(o,e),o=Vf(o,e),a=Ih(a),a=Gf(a,e),a=Vf(a,e),o=Hf(o),a=Hf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+M+o,R=m+p+a,b=Bf(s,s.VERTEX_SHADER,v),D=Bf(s,s.FRAGMENT_SHADER,R);s.attachShader(g,b),s.attachShader(g,D),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(U){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(g)||"",xt=s.getShaderInfoLog(b)||"",st=s.getShaderInfoLog(D)||"",It=K.trim(),lt=xt.trim(),St=st.trim(),gt=!0,Ht=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(gt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,D);else{let tt=kf(s,b,"vertex"),C=kf(s,D,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+It+`
`+tt+`
`+C)}else It!==""?Xe("WebGLProgram: Program Info Log:",It):(lt===""||St==="")&&(Ht=!1);Ht&&(U.diagnostics={runnable:gt,programLog:It,vertexShader:{log:lt,prefix:M},fragmentShader:{log:St,prefix:p}})}s.deleteShader(b),s.deleteShader(D),x=new Fr(s,g),A=H1(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=s.getProgramParameter(g,D1)),$},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=D,this}var ex=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lh(t),e.set(t,n)),n}},Lh=class{constructor(t){this.id=ex++,this.code=t,this.usedTimes=0}};function nx(i){return i===Es||i===Vo||i===Ho}function ix(i,t,e,n,s,r){let o=new ao,a=new Ph,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,A,$,U,K,xt){let st=U.fog,It=K.geometry,lt=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,St=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,gt=t.get(x.envMap||lt,St),Ht=f[x.type],tt=n.precision;x.precision!==null&&(tt=n.getMaxPrecision(x.precision),tt!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",tt,"instead."));let C=It.morphAttributes.position||It.morphAttributes.normal||It.morphAttributes.color,N=C!==void 0?C.length:0,Z=0;It.morphAttributes.position!==void 0&&(Z=1),It.morphAttributes.normal!==void 0&&(Z=2),It.morphAttributes.color!==void 0&&(Z=3);let Q,B,T,I;if(Ht){let Te=Ji[Ht];Q=Te.vertexShader,B=Te.fragmentShader}else{Q=x.vertexShader,B=x.fragmentShader;let Te=a.getVertexShaderStage(x),We=a.getFragmentShaderStage(x);a.update(x,Te,We),T=Te.id,I=We.id}let w=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),V=K.isInstancedMesh===!0,ht=K.isBatchedMesh===!0,at=!!x.map,nt=!!x.matcap,yt=!!gt,et=yt&&gt.isPMREMTexture===!0,pt=!!x.aoMap,J=!!x.lightMap,Dt=!!x.bumpMap&&x.wireframe===!1,wt=!!x.normalMap,Xt=!!x.displacementMap,Yt=!!x.emissiveMap,te=!!x.metalnessMap,rt=!!x.roughnessMap,ft=x.anisotropy>0,L=x.clearcoat>0,Ut=x.diffuseRoughness>0,At=x.dispersion>0,Ot=x.retroreflectivity>0,ut=x.iridescence>0,vt=x.sheen>0,kt=x.transmission>0,Kt=ft&&!!x.anisotropyMap,P=L&&!!x.clearcoatMap,S=L&&!!x.clearcoatNormalMap,H=L&&!!x.clearcoatRoughnessMap,Et=Ut&&!!x.diffuseRoughnessMap,Nt=ut&&!!x.iridescenceMap,se=ut&&!!x.iridescenceThicknessMap,ie=vt&&!!x.sheenColorMap,dt=vt&&!!x.sheenRoughnessMap,Pt=!!x.specularMap,Qt=!!x.specularColorMap,he=!!x.specularIntensityMap,G=kt&&!!x.transmissionMap,Ft=kt&&!!x.thicknessMap,_t=!!x.gradientMap,zt=!!x.alphaMap,Vt=x.alphaTest>0,re=!!x.alphaHash,ye=!!x.extensions,ne=qi;x.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Oe=et?gt.isCompressedCubeTexture?gt.image[0].mipmaps:gt.mipmaps:null,Ce={shaderID:Ht,shaderType:x.type,shaderName:x.name,vertexShader:Q,fragmentShader:B,defines:x.defines,customVertexShaderID:T,customFragmentShaderID:I,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:tt,batching:ht,batchingColor:ht&&K._colorsTexture!==null,instancing:V,instancingColor:V&&K.instanceColor!==null,instancingMorph:V&&K.morphTexture!==null,outputColorSpace:w===null?i.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:on.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:at,matcap:nt,envMap:yt,envMapMode:yt&&gt.mapping,envMapPMREM:et,envMapMaxLod:et?Oe.length-1:null,envMapSize:et?Oe[0].width:null,aoMap:pt,lightMap:J,bumpMap:Dt,normalMap:wt,displacementMap:Xt,emissiveMap:Yt,normalMapObjectSpace:wt&&x.normalMapType===of,normalMapTangentSpace:wt&&x.normalMapType===Zl,packedNormalMap:wt&&x.normalMapType===Zl&&nx(x.normalMap.format),metalnessMap:te,roughnessMap:rt,anisotropy:ft,anisotropyMap:Kt,clearcoat:L,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Ut,diffuseRoughnessMap:Et,dispersion:At,retroreflection:Ot,iridescence:ut,iridescenceMap:Nt,iridescenceThicknessMap:se,sheen:vt,sheenColorMap:ie,sheenRoughnessMap:dt,specularMap:Pt,specularColorMap:Qt,specularIntensityMap:he,transmission:kt,transmissionMap:G,thicknessMap:Ft,gradientMap:_t,opaque:x.transparent===!1&&x.blending===ws&&x.alphaToCoverage===!1,alphaMap:zt,alphaTest:Vt,alphaHash:re,combine:x.combine,mapUv:at&&d(x.map.channel),aoMapUv:pt&&d(x.aoMap.channel),lightMapUv:J&&d(x.lightMap.channel),bumpMapUv:Dt&&d(x.bumpMap.channel),normalMapUv:wt&&d(x.normalMap.channel),displacementMapUv:Xt&&d(x.displacementMap.channel),emissiveMapUv:Yt&&d(x.emissiveMap.channel),metalnessMapUv:te&&d(x.metalnessMap.channel),roughnessMapUv:rt&&d(x.roughnessMap.channel),anisotropyMapUv:Kt&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Nt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:se&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:dt&&d(x.sheenRoughnessMap.channel),specularMapUv:Pt&&d(x.specularMap.channel),specularColorMapUv:Qt&&d(x.specularColorMap.channel),specularIntensityMapUv:he&&d(x.specularIntensityMap.channel),transmissionMapUv:G&&d(x.transmissionMap.channel),thicknessMapUv:Ft&&d(x.thicknessMap.channel),alphaMapUv:zt&&d(x.alphaMap.channel),vertexTangents:!!It.attributes.tangent&&(wt||ft),vertexNormals:!!It.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!It.attributes.color&&It.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!It.attributes.uv&&(at||zt),fog:!!st,useFog:x.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||It.attributes.normal===void 0&&wt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:F,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:It.attributes.position!==void 0,morphTargets:It.morphAttributes.position!==void 0,morphNormals:It.morphAttributes.normal!==void 0,morphColors:It.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:Z,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:xt.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&$.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:at&&x.map.isVideoTexture===!0&&on.getTransfer(x.map.colorSpace)===dn,decodeVideoTextureEmissive:Yt&&x.emissiveMap.isVideoTexture===!0&&on.getTransfer(x.emissiveMap.colorSpace)===dn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pe,flipSided:x.side===bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ye&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&x.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function M(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let $ in x.defines)A.push($),A.push(x.defines[$]);return x.isRawShaderMaterial===!1&&(p(A,x),m(A,x)),A.push(x.customProgramCacheKey),A.join()}function p(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function m(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let A=f[x.type],$;if(A){let U=Ji[A];$=wf.clone(U.uniforms)}else $=x.uniforms;return $}function R(x,A){let $=h.get(A);return $!==void 0?++$.usedTimes:($=new tx(i,A,x,s),c.push($),h.set(A,$)),$}function b(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function D(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:v,acquireProgram:R,releaseProgram:b,releaseShaderCache:D,programs:c,dispose:E}}function sx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function rx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,M,p,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:p,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=o(f),v.groupOrder=M,v.renderOrder=f.renderOrder,v.z=p,v.group=m),t++,v}function l(f,d,g,M,p,m,v){v.reversedDepth===!0&&(p=-p);let R=a(f,d,g,M,p,m);g.transmission>0?n.push(R):g.transparent===!0?s.push(R):e.push(R)}function c(f,d,g,M,p,m){let v=a(f,d,g,M,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||rx),n.length>1&&n.sort(d||Xf),s.length>1&&s.sort(d||Xf)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ox(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new qf,i.set(n,[o])):s>=r.length?(o=new qf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ax(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new ot,color:new ze};break;case"SpotLight":e={position:new ot,direction:new ot,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new ze,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":e={color:new ze,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return i[t.id]=e,e}}}function lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cx=0;function hx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ux(i){let t=new ax,e=lx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ot,r=new qe,o=new qe;function a(c){let h=0,u=0,f=0,d=0,g=0,M=0,p=0,m=0,v=0,R=0,b=0,D=0,E=0,x=0,A=0,$=0;c.sort(hx);for(let K=0,xt=c.length;K<xt;K++){let st=c[K],It=st.color,lt=st.intensity,St=st.distance,gt=null;if(st.shadow&&st.shadow.map&&(st.shadow.map.texture.format===Es?gt=st.shadow.map.texture:gt=st.shadow.map.depthTexture||st.shadow.map.texture),st.isAmbientLight)h+=It.r*lt,u+=It.g*lt,f+=It.b*lt;else if(st.isSunLight){let Ht=t.get(st);if(Ht.color.copy(st.color).multiplyScalar(st.intensity),st.castShadow){let tt=st.shadow,C=e.get(st);C.shadowIntensity=tt.intensity,C.shadowBias=tt.bias,C.shadowNormalBias=tt.normalBias,C.shadowRadius=tt.radius,C.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[g]=C,n.sunShadowMap[g]=gt;let N=tt.getViewportCount();for(let Z=0;Z<N;Z++)n.sunShadowMatrix[M+Z]=tt.getMatrix(Z),n.sunShadowCascade[M+Z]=tt._cascadeData[Z];M+=N,g++}n.sun[d]=Ht,d++}else if(st.isDirectionalLight){let Ht=t.get(st);if(Ht.color.copy(st.color).multiplyScalar(st.intensity),st.castShadow){let tt=st.shadow,C=e.get(st);C.shadowIntensity=tt.intensity,C.shadowBias=tt.bias,C.shadowNormalBias=tt.normalBias,C.shadowRadius=tt.radius,C.shadowMapSize=tt.mapSize,n.directionalShadow[p]=C,n.directionalShadowMap[p]=gt,n.directionalShadowMatrix[p]=st.shadow.matrix,D++}n.directional[p]=Ht,p++}else if(st.isSpotLight){let Ht=t.get(st);Ht.position.setFromMatrixPosition(st.matrixWorld),Ht.color.copy(It).multiplyScalar(lt),Ht.distance=St,Ht.coneCos=Math.cos(st.angle),Ht.penumbraCos=Math.cos(st.angle*(1-st.penumbra)),Ht.decay=st.decay,n.spot[v]=Ht;let tt=st.shadow;if(st.map&&(n.spotLightMap[A]=st.map,A++,tt.updateMatrices(st),st.castShadow&&$++),n.spotLightMatrix[v]=tt.matrix,st.castShadow){let C=e.get(st);C.shadowIntensity=tt.intensity,C.shadowBias=tt.bias,C.shadowNormalBias=tt.normalBias,C.shadowRadius=tt.radius,C.shadowMapSize=tt.mapSize,n.spotShadow[v]=C,n.spotShadowMap[v]=gt,x++}v++}else if(st.isRectAreaLight){let Ht=t.get(st);Ht.color.copy(It).multiplyScalar(lt),Ht.halfWidth.set(st.width*.5,0,0),Ht.halfHeight.set(0,st.height*.5,0),n.rectArea[R]=Ht,R++}else if(st.isPointLight){let Ht=t.get(st);if(Ht.color.copy(st.color).multiplyScalar(st.intensity),Ht.distance=st.distance,Ht.decay=st.decay,st.castShadow){let tt=st.shadow,C=e.get(st);C.shadowIntensity=tt.intensity,C.shadowBias=tt.bias,C.shadowNormalBias=tt.normalBias,C.shadowRadius=tt.radius,C.shadowMapSize=tt.mapSize,C.shadowCameraNear=tt.camera.near,C.shadowCameraFar=tt.camera.far,n.pointShadow[m]=C,n.pointShadowMap[m]=gt,n.pointShadowMatrix[m]=st.shadow.matrix,E++}n.point[m]=Ht,m++}else if(st.isHemisphereLight){let Ht=t.get(st);Ht.skyColor.copy(st.color).multiplyScalar(lt),Ht.groundColor.copy(st.groundColor).multiplyScalar(lt),n.hemi[b]=Ht,b++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let U=n.hash;(U.sunLength!==d||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==R||U.hemiLength!==b||U.numSunShadows!==g||U.numDirectionalShadows!==D||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=R,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-$,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=$,U.sunLength=d,U.directionalLength=p,U.pointLength=m,U.spotLength=v,U.rectAreaLength=R,U.hemiLength=b,U.numSunShadows=g,U.numDirectionalShadows=D,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=A,n.version=cx++)}function l(c,h){let u=0,f=0,d=0,g=0,M=0,p=0,m=h.matrixWorldInverse;for(let v=0,R=c.length;v<R;v++){let b=c[v];if(b.isSunLight){let D=n.sun[u];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let D=n.directional[f];D.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(m),f++}else if(b.isSpotLight){let D=n.spot[g];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(m),D.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let D=n.rectArea[M];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),D.halfWidth.set(b.width*.5,0,0),D.halfHeight.set(0,b.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),M++}else if(b.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let D=n.hemi[p];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Yf(i){let t=new ux(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function fx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Yf(i),t.set(s,[a])):r>=o.length?(a=new Yf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`,mx=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],gx=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],Zf=new qe,Xo=new ot,wh=new ot;function xx(i,t,e){let n=new gs,s=new de,r=new de,o=new Sn,a=new $a,l=new Ka,c={},h=e.maxTextureSize,u={[Ts]:bn,[bn]:Ts,[Pe]:Pe},f=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:dx,fragmentShader:px}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new cn;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ue(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let m=this.type;this.render=function(E,x,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Fu&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=No);let $=i.getRenderTarget(),U=i.getActiveCubeFace(),K=i.getActiveMipmapLevel(),xt=i.state;xt.setBlending(Gs),xt.buffers.depth.getReversed()===!0?xt.buffers.color.setClear(0,0,0,0):xt.buffers.color.setClear(1,1,1,1),xt.buffers.depth.setTest(!0),xt.setScissorTest(!1);let st=m!==this.type;st&&x.traverse(function(It){It.material&&(Array.isArray(It.material)?It.material.forEach(lt=>lt.needsUpdate=!0):It.material.needsUpdate=!0)});for(let It=0,lt=E.length;It<lt;It++){let St=E[It],gt=St.shadow;if(gt===void 0){Xe("WebGLShadowMap:",St,"has no shadow.");continue}if(gt.autoUpdate===!1&&gt.needsUpdate===!1)continue;s.copy(gt.mapSize);let Ht=gt.getFrameExtents();s.multiply(Ht),r.copy(gt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ht.x),s.x=r.x*Ht.x,gt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ht.y),s.y=r.y*Ht.y,gt.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(gt.camera._reversedDepth=tt,gt.map===null||st===!0){if(gt.map!==null&&(gt.map.depthTexture!==null&&(gt.map.depthTexture.dispose(),gt.map.depthTexture=null),gt.map.dispose()),this.type===Nr){if(St.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}gt.map=new di(s.x,s.y,{format:Es,type:Ui,minFilter:ii,magFilter:ii,generateMipmaps:!1}),gt.map.texture.name=St.name+".shadowMap",gt.map.depthTexture=new as(s.x,s.y,oi),gt.map.depthTexture.name=St.name+".shadowMapDepth",gt.map.depthTexture.format=Hi,gt.map.depthTexture.compareFunction=null,gt.map.depthTexture.minFilter=Nn,gt.map.depthTexture.magFilter=Nn}else St.isPointLight?(gt.map=new Yo(s.x),gt.map.depthTexture=new po(s.x,Ni)):(gt.map=new di(s.x,s.y),gt.map.depthTexture=new as(s.x,s.y,Ni)),gt.map.depthTexture.name=St.name+".shadowMap",gt.map.depthTexture.format=Hi,this.type===No?(gt.map.depthTexture.compareFunction=tt?mh:ph,gt.map.depthTexture.minFilter=ii,gt.map.depthTexture.magFilter=ii):(gt.map.depthTexture.compareFunction=null,gt.map.depthTexture.minFilter=Nn,gt.map.depthTexture.magFilter=Nn);gt.camera.updateProjectionMatrix()}gt.map.isWebGLCubeRenderTarget!==!0&&(gt.map.width!==s.x||gt.map.height!==s.y)&&gt.map.setSize(s.x,s.y);let C=gt.map.isWebGLCubeRenderTarget?6:gt.getViewportCount();St.isPointLight!==!0&&gt.updateMatrices(St,A);let N=(gt.camera.layers.mask&4294967294)!==0?gt.camera.layers:A.layers;for(let Z=0;Z<C;Z++){let Q=gt.getCamera(Z);if(St.isPointLight){let B=gt.camera,T=gt.matrix,I=St.distance||B.far;I!==B.far&&(B.far=I,B.updateProjectionMatrix()),Xo.setFromMatrixPosition(St.matrixWorld),B.position.copy(Xo),wh.copy(B.position),wh.add(mx[Z]),B.up.copy(gx[Z]),B.lookAt(wh),B.updateMatrixWorld(),T.makeTranslation(-Xo.x,-Xo.y,-Xo.z),Zf.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),gt._frustum.setFromProjectionMatrix(Zf,B.coordinateSystem,B.reversedDepth)}if(gt.map.isWebGLCubeRenderTarget)i.setRenderTarget(gt.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(gt.map),i.clear());let B=gt.getViewport(Z);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),xt.viewport(o)}n=gt.getFrustum(Z),b(x,A,Q,St,N,this.type)}gt.isPointLightShadow!==!0&&this.type===Nr&&v(gt,A),gt.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget($,U,K)};function v(E,x){let A=t.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new di(s.x,s.y,{format:Es,type:Ui}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,A,f,M,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,A,d,M,null)}function R(E,x,A,$){let U=null,K=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(K!==void 0)U=K;else if(U=A.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let xt=U.uuid,st=x.uuid,It=c[xt];It===void 0&&(It={},c[xt]=It);let lt=It[st];lt===void 0&&(lt=U.clone(),It[st]=lt,x.addEventListener("dispose",D)),U=lt}if(U.visible=x.visible,U.wireframe=x.wireframe,$===Nr?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:u[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let xt=i.properties.get(U);xt.light=A}return U}function b(E,x,A,$,U,K){if(E.visible===!1)return;if(E.layers.test(U)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&K===Nr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let It=t.update(E),lt=E.material;if(Array.isArray(lt)){let St=It.groups;for(let gt=0,Ht=St.length;gt<Ht;gt++){let tt=St[gt],C=lt[tt.materialIndex];if(C&&C.visible){let N=R(E,C,$,K);E.onBeforeShadow(i,E,x,A,It,N,tt),i.renderBufferDirect(A,null,It,N,E,tt),E.onAfterShadow(i,E,x,A,It,N,tt)}}}else if(lt.visible){let St=R(E,lt,$,K);E.onBeforeShadow(i,E,x,A,It,St,null),i.renderBufferDirect(A,null,It,St,E,null),E.onAfterShadow(i,E,x,A,It,St,null)}}let st=E.children;for(let It=0,lt=st.length;It<lt;It++)b(st[It],x,A,$,U,K)}function D(E){E.target.removeEventListener("dispose",D);for(let A in c){let $=c[A],U=E.target.uuid;U in $&&($[U].dispose(),delete $[U])}}}function _x(i,t){function e(){let G=!1,Ft=new Sn,_t=null,zt=new Sn(0,0,0,0);return{setMask:function(Vt){_t!==Vt&&!G&&(i.colorMask(Vt,Vt,Vt,Vt),_t=Vt)},setLocked:function(Vt){G=Vt},setClear:function(Vt,re,ye,ne,Oe){Oe===!0&&(Vt*=ne,re*=ne,ye*=ne),Ft.set(Vt,re,ye,ne),zt.equals(Ft)===!1&&(i.clearColor(Vt,re,ye,ne),zt.copy(Ft))},reset:function(){G=!1,_t=null,zt.set(-1,0,0,0)}}}function n(){let G=!1,Ft=!1,_t=null,zt=null,Vt=null;return{setReversed:function(re){if(Ft!==re){let ye=t.get("EXT_clip_control");re?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),Ft=re;let ne=Vt;Vt=null,this.setClear(ne)}},getReversed:function(){return Ft},setTest:function(re){re?F(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(re){_t!==re&&!G&&(i.depthMask(re),_t=re)},setFunc:function(re){if(Ft&&(re=gf[re]),zt!==re){switch(re){case Ia:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}zt=re}},setLocked:function(re){G=re},setClear:function(re){Vt!==re&&(Vt=re,Ft&&(re=1-re),i.clearDepth(re))},reset:function(){G=!1,_t=null,zt=null,Vt=null,Ft=!1}}}function s(){let G=!1,Ft=null,_t=null,zt=null,Vt=null,re=null,ye=null,ne=null,Oe=null;return{setTest:function(Ce){G||(Ce?F(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(Ce){Ft!==Ce&&!G&&(i.stencilMask(Ce),Ft=Ce)},setFunc:function(Ce,Te,We){(_t!==Ce||zt!==Te||Vt!==We)&&(i.stencilFunc(Ce,Te,We),_t=Ce,zt=Te,Vt=We)},setOp:function(Ce,Te,We){(re!==Ce||ye!==Te||ne!==We)&&(i.stencilOp(Ce,Te,We),re=Ce,ye=Te,ne=We)},setLocked:function(Ce){G=Ce},setClear:function(Ce){Oe!==Ce&&(i.clearStencil(Ce),Oe=Ce)},reset:function(){G=!1,Ft=null,_t=null,zt=null,Vt=null,re=null,ye=null,ne=null,Oe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],M=null,p=!1,m=null,v=null,R=null,b=null,D=null,E=null,x=null,A=new ze(0,0,0),$=0,U=!1,K=null,xt=null,st=null,It=null,lt=null,St=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),gt=!1,Ht=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(Ht=parseFloat(/^WebGL (\d)/.exec(tt)[1]),gt=Ht>=1):tt.indexOf("OpenGL ES")!==-1&&(Ht=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),gt=Ht>=2);let C=null,N={},Z=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),B=new Sn().fromArray(Z),T=new Sn().fromArray(Q);function I(G,Ft,_t,zt){let Vt=new Uint8Array(4),re=i.createTexture();i.bindTexture(G,re),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<_t;ye++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,zt,0,i.RGBA,i.UNSIGNED_BYTE,Vt):i.texImage2D(Ft+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Vt);return re}let w={};w[i.TEXTURE_2D]=I(i.TEXTURE_2D,i.TEXTURE_2D,1),w[i.TEXTURE_CUBE_MAP]=I(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[i.TEXTURE_2D_ARRAY]=I(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),w[i.TEXTURE_3D]=I(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(_r),wt(!1),Xt(Zc),F(i.CULL_FACE),J(Gs);function F(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function V(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ht(G,Ft){return G===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Ft&&f[i.READ_FRAMEBUFFER]===Ft?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ft),f[i.DRAW_FRAMEBUFFER]=Ft,f[i.READ_FRAMEBUFFER]=Ft,!0):f[G]===Ft?!1:(i.bindFramebuffer(G,Ft),f[G]=Ft,!0)}function at(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),f[G]||null}function nt(G,Ft){let _t=g,zt=!1;if(G){_t=d.get(Ft),_t===void 0&&(_t=[],d.set(Ft,_t));let Vt=G.textures;if(_t.length!==Vt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let re=0,ye=Vt.length;re<ye;re++)_t[re]=i.COLOR_ATTACHMENT0+re;_t.length=Vt.length,zt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,zt=!0);zt&&i.drawBuffers(_t)}function yt(G){return M!==G?(i.useProgram(G),M=G,!0):!1}let et={[Vs]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[zu]:i.FUNC_REVERSE_SUBTRACT};et[ku]=i.MIN,et[Gu]=i.MAX;let pt={[Vu]:i.ZERO,[Hu]:i.ONE,[Wu]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Zu]:i.DST_COLOR,[qu]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[Qc]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[Qu]:i.ONE_MINUS_CONSTANT_COLOR,[ju]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function J(G,Ft,_t,zt,Vt,re,ye,ne,Oe,Ce){if(G===Gs){p===!0&&(V(i.BLEND),p=!1);return}if(p===!1&&(F(i.BLEND),p=!0),G!==Ou){if(G!==m||Ce!==U){if((v!==Vs||D!==Vs)&&(i.blendEquation(i.FUNC_ADD),v=Vs,D=Vs),Ce)switch(G){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",G);break}else switch(G){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",G);break}R=null,b=null,E=null,x=null,A.set(0,0,0),$=0,m=G,U=Ce}return}Vt=Vt||Ft,re=re||_t,ye=ye||zt,(Ft!==v||Vt!==D)&&(i.blendEquationSeparate(et[Ft],et[Vt]),v=Ft,D=Vt),(_t!==R||zt!==b||re!==E||ye!==x)&&(i.blendFuncSeparate(pt[_t],pt[zt],pt[re],pt[ye]),R=_t,b=zt,E=re,x=ye),(ne.equals(A)===!1||Oe!==$)&&(i.blendColor(ne.r,ne.g,ne.b,Oe),A.copy(ne),$=Oe),m=G,U=!1}function Dt(G,Ft){G.side===Pe?V(i.CULL_FACE):F(i.CULL_FACE);let _t=G.side===bn;Ft&&(_t=!_t),wt(_t),G.blending===ws&&G.transparent===!1?J(Gs):J(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let zt=G.stencilWrite;a.setTest(zt),zt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),te(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(G){K!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),K=G)}function Xt(G){G!==Nu?(F(i.CULL_FACE),G!==xt&&(G===Zc?i.cullFace(i.BACK):G===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),xt=G}function Yt(G){G!==st&&(gt&&i.lineWidth(G),st=G)}function te(G,Ft,_t){G?(F(i.POLYGON_OFFSET_FILL),(It!==Ft||lt!==_t)&&(It=Ft,lt=_t,o.getReversed()&&(Ft=-Ft,_t=-_t),i.polygonOffset(Ft,_t))):V(i.POLYGON_OFFSET_FILL)}function rt(G){G?F(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function ft(G){G===void 0&&(G=i.TEXTURE0+St-1),C!==G&&(i.activeTexture(G),C=G)}function L(G,Ft,_t){_t===void 0&&(C===null?_t=i.TEXTURE0+St-1:_t=C);let zt=N[_t];zt===void 0&&(zt={type:void 0,texture:void 0},N[_t]=zt),(zt.type!==G||zt.texture!==Ft)&&(C!==_t&&(i.activeTexture(_t),C=_t),i.bindTexture(G,Ft||w[G]),zt.type=G,zt.texture=Ft)}function Ut(){let G=N[C];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(G){Ve("WebGLState:",G)}}function Ot(){try{i.compressedTexImage3D(...arguments)}catch(G){Ve("WebGLState:",G)}}function ut(){try{i.texSubImage2D(...arguments)}catch(G){Ve("WebGLState:",G)}}function vt(){try{i.texSubImage3D(...arguments)}catch(G){Ve("WebGLState:",G)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Ve("WebGLState:",G)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Ve("WebGLState:",G)}}function P(){try{i.texStorage2D(...arguments)}catch(G){Ve("WebGLState:",G)}}function S(){try{i.texStorage3D(...arguments)}catch(G){Ve("WebGLState:",G)}}function H(){try{i.texImage2D(...arguments)}catch(G){Ve("WebGLState:",G)}}function Et(){try{i.texImage3D(...arguments)}catch(G){Ve("WebGLState:",G)}}function Nt(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function se(G,Ft){u[G]!==Ft&&(i.pixelStorei(G,Ft),u[G]=Ft)}function ie(G){B.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),B.copy(G))}function dt(G){T.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),T.copy(G))}function Pt(G,Ft){let _t=c.get(Ft);_t===void 0&&(_t=new WeakMap,c.set(Ft,_t));let zt=_t.get(G);zt===void 0&&(zt=i.getUniformBlockIndex(Ft,G.name),i.uniformBlockBinding(Ft,zt,zt),_t.set(G,zt))}function Qt(G,Ft,_t){let Vt=c.get(Ft).get(G);l[Vt]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,Vt,_t),l[Vt]=_t)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},C=null,N={},f={},l={},d=new WeakMap,g=[],M=null,p=!1,m=null,v=null,R=null,b=null,D=null,E=null,x=null,A=new ze(0,0,0),$=0,U=!1,K=null,xt=null,st=null,It=null,lt=null,B.set(0,0,i.canvas.width,i.canvas.height),T.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:V,bindFramebuffer:ht,getBoundFramebuffer:at,drawBuffers:nt,useProgram:yt,setBlending:J,setMaterial:Dt,setFlipSided:wt,setCullFace:Xt,setLineWidth:Yt,setPolygonOffset:te,setScissorTest:rt,activeTexture:ft,bindTexture:L,unbindTexture:Ut,compressedTexImage2D:At,compressedTexImage3D:Ot,texImage2D:H,texImage3D:Et,pixelStorei:se,getParameter:Nt,updateUBOMapping:Pt,uniformBlockBinding:Qt,texStorage2D:P,texStorage3D:S,texSubImage2D:ut,texSubImage3D:vt,compressedTexSubImage2D:kt,compressedTexSubImage3D:Kt,scissor:ie,viewport:dt,reset:he}}function yx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,M=new FinalizationRegistry(P=>g.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return p?new OffscreenCanvas(P,S):so("canvas")}function v(P,S,H){let Et=1,Nt=Kt(P);if((Nt.width>H||Nt.height>H)&&(Et=H/Math.max(Nt.width,Nt.height)),Et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let se=Math.floor(Et*Nt.width),ie=Math.floor(Et*Nt.height);f===void 0&&(f=m(se,ie));let dt=S?m(se,ie):f;return dt.width=se,dt.height=ie,dt.getContext("2d").drawImage(P,0,0,se,ie),Xe("WebGLRenderer: Texture has been resized from ("+Nt.width+"x"+Nt.height+") to ("+se+"x"+ie+")."),dt}else return"data"in P&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Nt.width+"x"+Nt.height+")."),P;return P}function R(P){return P.type===oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){i.generateMipmap(P)}function D(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,S,H,Et,Nt,se=!1){if(P!==null){if(i[P]!==void 0)return i[P];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ie;Et&&(ie=t.get("EXT_texture_norm16"),ie||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=S;if(S===i.RED&&(H===i.FLOAT&&(dt=i.R32F),H===i.HALF_FLOAT&&(dt=i.R16F),H===i.UNSIGNED_BYTE&&(dt=i.R8),H===i.UNSIGNED_SHORT&&ie&&(dt=ie.R16_EXT),H===i.SHORT&&ie&&(dt=ie.R16_SNORM_EXT)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(dt=i.R8UI),H===i.UNSIGNED_SHORT&&(dt=i.R16UI),H===i.UNSIGNED_INT&&(dt=i.R32UI),H===i.BYTE&&(dt=i.R8I),H===i.SHORT&&(dt=i.R16I),H===i.INT&&(dt=i.R32I)),S===i.RG&&(H===i.FLOAT&&(dt=i.RG32F),H===i.HALF_FLOAT&&(dt=i.RG16F),H===i.UNSIGNED_BYTE&&(dt=i.RG8),H===i.UNSIGNED_SHORT&&ie&&(dt=ie.RG16_EXT),H===i.SHORT&&ie&&(dt=ie.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(dt=i.RG8UI),H===i.UNSIGNED_SHORT&&(dt=i.RG16UI),H===i.UNSIGNED_INT&&(dt=i.RG32UI),H===i.BYTE&&(dt=i.RG8I),H===i.SHORT&&(dt=i.RG16I),H===i.INT&&(dt=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),H===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),H===i.UNSIGNED_INT&&(dt=i.RGB32UI),H===i.BYTE&&(dt=i.RGB8I),H===i.SHORT&&(dt=i.RGB16I),H===i.INT&&(dt=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),H===i.UNSIGNED_INT&&(dt=i.RGBA32UI),H===i.BYTE&&(dt=i.RGBA8I),H===i.SHORT&&(dt=i.RGBA16I),H===i.INT&&(dt=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_SHORT&&ie&&(dt=ie.RGB16_EXT),H===i.SHORT&&ie&&(dt=ie.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),S===i.RGBA){let Pt=se?io:on.getTransfer(Nt);H===i.FLOAT&&(dt=i.RGBA32F),H===i.HALF_FLOAT&&(dt=i.RGBA16F),H===i.UNSIGNED_BYTE&&(dt=Pt===dn?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ie&&(dt=ie.RGBA16_EXT),H===i.SHORT&&ie&&(dt=ie.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function x(P,S){let H;return P?S===null||S===Ni||S===Ws?H=i.DEPTH24_STENCIL8:S===oi?H=i.DEPTH32F_STENCIL8:S===Ur&&(H=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ni||S===Ws?H=i.DEPTH_COMPONENT24:S===oi?H=i.DEPTH_COMPONENT32F:S===Ur&&(H=i.DEPTH_COMPONENT16),H}function A(P,S){return R(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nn&&P.minFilter!==ii?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function $(P){let S=new WeakRef(P);n.get(P).__ref=S,g.add(S),M.register(P,S,S)}function U(P){let S=n.get(P).__ref;S!==void 0&&(g.delete(S),M.unregister(S))}function K(P){st(P.target)}function xt(P){It(P.target)}function st(P){P.removeEventListener("dispose",K),U(P),St(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function It(P){P.removeEventListener("dispose",xt),U(P),Ht(P)}function lt(){for(let P of g){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?It(S):st(S))}g.clear(),u.clear()}function St(P){let S=n.get(P);if(S.__webglInit===void 0)return;let H=P.source,Et=d.get(H);if(Et){let Nt=Et[S.__cacheKey];Nt.usedTimes--,Nt.usedTimes===0&&gt(P),Object.keys(Et).length===0&&d.delete(H)}n.remove(P)}function gt(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let H=P.source,Et=d.get(H);delete Et[S.__cacheKey],o.memory.textures--}function Ht(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&st(H),P.isWebGLCubeRenderTarget)for(let Nt=0;Nt<6;Nt++){if(Array.isArray(S.__webglFramebuffer[Nt]))for(let se=0;se<S.__webglFramebuffer[Nt].length;se++)i.deleteFramebuffer(S.__webglFramebuffer[Nt][se]);else i.deleteFramebuffer(S.__webglFramebuffer[Nt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let Nt=0;Nt<S.__webglFramebuffer.length;Nt++)i.deleteFramebuffer(S.__webglFramebuffer[Nt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Nt=0;Nt<S.__webglColorRenderbuffer.length;Nt++)S.__webglColorRenderbuffer[Nt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Nt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Et=P.textures;for(let Nt=0,se=Et.length;Nt<se;Nt++){let ie=n.get(Et[Nt]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(Et[Nt])}n.remove(P)}let tt=0;function C(){tt=0}function N(){return tt}function Z(P){tt=P}function Q(){let P=tt;return P>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,P}function B(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function T(P,S){let H=n.get(P);if(P.isVideoTexture&&vt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let Et=P.image;if(Et===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,P,S);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function I(P,S){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){J(H,P,S);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function w(P,S){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){J(H,P,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function F(P,S){let H=n.get(P);if(P.version>0&&H.__version!==P.version){Dt(H,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let V={[Rn]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},ht={[Nn]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[ah]:i.NEAREST_MIPMAP_LINEAR,[ii]:i.LINEAR,[sf]:i.LINEAR_MIPMAP_NEAREST,[Hs]:i.LINEAR_MIPMAP_LINEAR},at={[lf]:i.NEVER,[gh]:i.ALWAYS,[cf]:i.LESS,[ph]:i.LEQUAL,[hf]:i.EQUAL,[mh]:i.GEQUAL,[uf]:i.GREATER,[ff]:i.NOTEQUAL};function nt(P,S){let H=S.magFilter,Et=S.minFilter;if(S.type===oi&&S.format!==Hi&&S.format!==Yi&&t.has("OES_texture_float_linear")===!1&&((H!==Nn||Et!==Nn&&Et!==hl)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Nn,Et=Et!==Nn&&Et!==ii&&S.mipmaps.length>0?hl:Nn),i.texParameteri(P,i.TEXTURE_WRAP_S,V[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,V[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,V[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ht[H]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ht[Et]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,at[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nn||S.minFilter!==ah&&S.minFilter!==Hs||S.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function yt(P,S){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",K),$(S));let Et=S.source,Nt=d.get(Et);Nt===void 0&&(Nt={},d.set(Et,Nt));let se=B(S);if(se!==P.__cacheKey){Nt[se]===void 0&&(Nt[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Nt[se].usedTimes++;let ie=Nt[P.__cacheKey];ie!==void 0&&(Nt[P.__cacheKey].usedTimes--,ie.usedTimes===0&&gt(S)),P.__cacheKey=se,P.__webglTexture=Nt[se].texture}return H}function et(P,S,H){return Math.floor(Math.floor(P/H)/S)}function pt(P,S,H,Et){let se=P.updateRanges;if(se.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,Et,S.data);else{se.sort((he,G)=>he.start-G.start);let ie=0;for(let he=1;he<se.length;he++){let G=se[ie],Ft=se[he],_t=G.start+G.count,zt=et(Ft.start,S.width,4),Vt=et(G.start,S.width,4);Ft.start<=_t+1&&zt===Vt&&et(Ft.start+Ft.count-1,S.width,4)===zt?G.count=Math.max(G.count,Ft.start+Ft.count-G.start):(++ie,se[ie]=Ft)}se.length=ie+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),Pt=e.getParameter(i.UNPACK_SKIP_PIXELS),Qt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let he=0,G=se.length;he<G;he++){let Ft=se[he],_t=Math.floor(Ft.start/4),zt=Math.ceil(Ft.count/4),Vt=_t%S.width,re=Math.floor(_t/S.width),ye=zt,ne=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,re),e.texSubImage2D(i.TEXTURE_2D,0,Vt,re,ye,ne,H,Et,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Qt)}}function J(P,S,H){let Et=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Et=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Et=i.TEXTURE_3D);let Nt=yt(P,S),se=S.source;e.bindTexture(Et,P.__webglTexture,i.TEXTURE0+H);let ie=n.get(se);if(se.version!==ie.__version||Nt===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ne=on.getPrimaries(on.workingColorSpace),Oe=S.colorSpace===Oi?null:on.getPrimaries(S.colorSpace),Ce=S.colorSpace===Oi||ne===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Pt=v(S.image,!1,s.maxTextureSize);Pt=kt(S,Pt);let Qt=r.convert(S.format,S.colorSpace),he=r.convert(S.type),G=E(S.internalFormat,Qt,he,S.normalized,S.colorSpace,S.isVideoTexture);nt(Et,S);let Ft,_t=S.mipmaps,zt=S.isVideoTexture!==!0,Vt=ie.__version===void 0||Nt===!0,re=se.dataReady,ye=A(S,Pt);if(S.isDepthTexture)G=x(S.format===Yi,S.type),Vt&&(zt?e.texStorage2D(i.TEXTURE_2D,1,G,Pt.width,Pt.height):e.texImage2D(i.TEXTURE_2D,0,G,Pt.width,Pt.height,0,Qt,he,null));else if(S.isDataTexture)if(_t.length>0){zt&&Vt&&e.texStorage2D(i.TEXTURE_2D,ye,G,_t[0].width,_t[0].height);for(let ne=0,Oe=_t.length;ne<Oe;ne++)Ft=_t[ne],zt?re&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ft.width,Ft.height,Qt,he,Ft.data):e.texImage2D(i.TEXTURE_2D,ne,G,Ft.width,Ft.height,0,Qt,he,Ft.data);S.generateMipmaps=!1}else zt?(Vt&&e.texStorage2D(i.TEXTURE_2D,ye,G,Pt.width,Pt.height),re&&pt(S,Pt,Qt,he)):e.texImage2D(i.TEXTURE_2D,0,G,Pt.width,Pt.height,0,Qt,he,Pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){zt&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ye,G,_t[0].width,_t[0].height,Pt.depth);for(let ne=0,Oe=_t.length;ne<Oe;ne++)if(Ft=_t[ne],S.format!==Fi)if(Qt!==null)if(zt){if(re)if(S.layerUpdates.size>0){let Ce=bh(Ft.width,Ft.height,S.format,S.type);for(let Te of S.layerUpdates){let We=Ft.data.subarray(Te*Ce/Ft.data.BYTES_PER_ELEMENT,(Te+1)*Ce/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Te,Ft.width,Ft.height,1,Qt,We)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ft.width,Ft.height,Pt.depth,Qt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,G,Ft.width,Ft.height,Pt.depth,0,Ft.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?re&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ft.width,Ft.height,Pt.depth,Qt,he,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ne,G,Ft.width,Ft.height,Pt.depth,0,Qt,he,Ft.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{zt&&Vt&&e.texStorage2D(i.TEXTURE_2D,ye,G,_t[0].width,_t[0].height);for(let ne=0,Oe=_t.length;ne<Oe;ne++)Ft=_t[ne],S.format!==Fi?Qt!==null?zt?re&&e.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Ft.width,Ft.height,Qt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,ne,G,Ft.width,Ft.height,0,Ft.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?re&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ft.width,Ft.height,Qt,he,Ft.data):e.texImage2D(i.TEXTURE_2D,ne,G,Ft.width,Ft.height,0,Qt,he,Ft.data)}else if(S.isDataArrayTexture)if(zt){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ye,G,Pt.width,Pt.height,Pt.depth),re)if(S.layerUpdates.size>0){let ne=bh(Pt.width,Pt.height,S.format,S.type);for(let Oe of S.layerUpdates){let Ce=Pt.data.subarray(Oe*ne/Pt.data.BYTES_PER_ELEMENT,(Oe+1)*ne/Pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,Pt.width,Pt.height,1,Qt,he,Ce)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,Qt,he,Pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,Pt.width,Pt.height,Pt.depth,0,Qt,he,Pt.data);else if(S.isData3DTexture)zt?(Vt&&e.texStorage3D(i.TEXTURE_3D,ye,G,Pt.width,Pt.height,Pt.depth),re&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,Qt,he,Pt.data)):e.texImage3D(i.TEXTURE_3D,0,G,Pt.width,Pt.height,Pt.depth,0,Qt,he,Pt.data);else if(S.isFramebufferTexture){if(Vt)if(zt)e.texStorage2D(i.TEXTURE_2D,ye,G,Pt.width,Pt.height);else{let ne=Pt.width,Oe=Pt.height;for(let Ce=0;Ce<ye;Ce++)e.texImage2D(i.TEXTURE_2D,Ce,G,ne,Oe,0,Qt,he,null),ne>>=1,Oe>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Pt.hasAttribute("drawable")||Pt.setAttribute("drawable",""),Pt.parentNode!==ne){ne.appendChild(Pt),u.add(S),ne.onpaint=We=>{let mn=We.changedElements;for(let Wn of u)mn.includes(Wn.image)&&(Wn.needsUpdate=!0)},ne.requestPaint();return}let Oe;try{Oe=ne.getElementImageDefaultSize(Pt)}catch(We){if(We.name!=="InvalidStateError")throw We;ne.requestPaint();return}let Ce=Math.ceil(Oe.width),Te=Math.ceil(Oe.height);if(Ce===0||Te===0)return;(Vt||P.__width!==Ce||P.__height!==Te)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Ce,P.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Pt,{width:Ce,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(zt&&Vt){let ne=Kt(_t[0]);e.texStorage2D(i.TEXTURE_2D,ye,G,ne.width,ne.height)}for(let ne=0,Oe=_t.length;ne<Oe;ne++)Ft=_t[ne],zt?re&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Qt,he,Ft):e.texImage2D(i.TEXTURE_2D,ne,G,Qt,he,Ft);S.generateMipmaps=!1}else if(zt){if(Vt){let ne=Kt(Pt);e.texStorage2D(i.TEXTURE_2D,ye,G,ne.width,ne.height)}re&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Qt,he,Pt)}else e.texImage2D(i.TEXTURE_2D,0,G,Qt,he,Pt);R(S)&&S.mipmapsAutoUpdate===!0&&b(Et),ie.__version=se.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Dt(P,S,H){if(S.image.length!==6)return;let Et=yt(P,S),Nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);let se=n.get(Nt);if(Nt.version!==se.__version||Et===!0){e.activeTexture(i.TEXTURE0+H);let ie=on.getPrimaries(on.workingColorSpace),dt=S.colorSpace===Oi?null:on.getPrimaries(S.colorSpace),Pt=S.colorSpace===Oi||ie===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Qt=S.isCompressedTexture||S.image[0].isCompressedTexture,he=S.image[0]&&S.image[0].isDataTexture,G=[];for(let Te=0;Te<6;Te++)!Qt&&!he?G[Te]=v(S.image[Te],!0,s.maxCubemapSize):G[Te]=he?S.image[Te].image:S.image[Te],G[Te]=kt(S,G[Te]);let Ft=G[0],_t=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),Vt=E(S.internalFormat,_t,zt,S.normalized,S.colorSpace),re=S.isVideoTexture!==!0,ye=se.__version===void 0||Et===!0,ne=Nt.dataReady,Oe=A(S,Ft);nt(i.TEXTURE_CUBE_MAP,S);let Ce;if(S.isDepthTexture){if(Vt=x(S.format===Yi,S.type),ye)if(re)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Vt,Ft.width,Ft.height);else for(let Te=0;Te<6;Te++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Vt,Ft.width,Ft.height,0,_t,zt,null)}else if(Qt){re&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Vt,Ft.width,Ft.height);for(let Te=0;Te<6;Te++){Ce=G[Te].mipmaps;for(let We=0;We<Ce.length;We++){let mn=Ce[We];S.format!==Fi?_t!==null?re?ne&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,0,0,mn.width,mn.height,_t,mn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,Vt,mn.width,mn.height,0,mn.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,0,0,mn.width,mn.height,_t,zt,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,Vt,mn.width,mn.height,0,_t,zt,mn.data)}}}else{if(Ce=S.mipmaps,re&&ye){Ce.length>0&&Oe++;let Te=Kt(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Vt,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(he){re?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,G[Te].width,G[Te].height,_t,zt,G[Te].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Vt,G[Te].width,G[Te].height,0,_t,zt,G[Te].data);for(let We=0;We<Ce.length;We++){let Wn=Ce[We].image[Te].image;re?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,0,0,Wn.width,Wn.height,_t,zt,Wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,Vt,Wn.width,Wn.height,0,_t,zt,Wn.data)}}else{re?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,_t,zt,G[Te]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Vt,_t,zt,G[Te]);for(let We=0;We<Ce.length;We++){let mn=Ce[We];re?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,0,0,_t,zt,mn.image[Te]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,Vt,_t,zt,mn.image[Te])}}}R(S)&&S.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),se.__version=Nt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function wt(P,S,H,Et,Nt,se){let ie=r.convert(H.format,H.colorSpace),dt=r.convert(H.type),Pt=E(H.internalFormat,ie,dt,H.normalized,H.colorSpace),Qt=n.get(S),he=n.get(H);if(he.__renderTarget=S,!Qt.__hasExternalTextures){let G=Math.max(1,S.width>>se),Ft=Math.max(1,S.height>>se);Nt===i.TEXTURE_3D||Nt===i.TEXTURE_2D_ARRAY?e.texImage3D(Nt,se,Pt,G,Ft,S.depth,0,ie,dt,null):e.texImage2D(Nt,se,Pt,G,Ft,0,ie,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ut(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,Nt,he.__webglTexture,0,Ot(S)):(Nt===i.TEXTURE_2D||Nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Et,Nt,he.__webglTexture,se),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(P,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let Et=S.depthTexture,Nt=Et&&Et.isDepthTexture?Et.type:null,se=x(S.stencilBuffer,Nt),ie=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(S),se,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(S),se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,se,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,P)}else{let Et=S.textures;for(let Nt=0;Nt<Et.length;Nt++){let se=Et[Nt],ie=r.convert(se.format,se.colorSpace),dt=r.convert(se.type),Pt=E(se.internalFormat,ie,dt,se.normalized,se.colorSpace);ut(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(S),Pt,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(S),Pt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(P,S,H){let Et=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Nt=n.get(S.depthTexture);Nt.__renderTarget=S;let se=Et?S.depthTexture.image[0]:S.depthTexture.image;(!Nt.__webglTexture||se.width!==S.width||se.height!==S.height)&&(se.width=S.width,se.height=S.height,S.depthTexture.needsUpdate=!0),Et?F(S.depthTexture,0):T(S.depthTexture,0);let ie=Nt.__webglTexture,dt=Ot(S),Pt=Et?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,Qt=S.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Hi)ut(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Qt,Pt,ie,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Qt,Pt,ie,0);else if(S.depthTexture.format===Yi)ut(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Qt,Pt,ie,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Qt,Pt,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(P){let S=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let Et=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Et){let Nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Et.removeEventListener("dispose",Nt)};Et.addEventListener("dispose",Nt),S.__depthDisposeCallback=Nt}S.__boundDepthTexture=Et}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let Et=0;Et<6;Et++)Yt(S.__webglFramebuffer[Et],P,Et);else P.texture.mipmaps.length>0?Yt(S.__webglFramebuffer[0],P,0):Yt(S.__webglFramebuffer,P,0);else if(H){S.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Et]),S.__webglDepthbuffer[Et]===void 0)S.__webglDepthbuffer[Et]=i.createRenderbuffer(),Xt(S.__webglDepthbuffer[Et],P,!1);else{let Nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer[Et];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,se)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Xt(S.__webglDepthbuffer,P,!1);else{let Nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,se)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(P,S,H){let Et=n.get(P);S!==void 0&&wt(Et.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&te(P)}function ft(P){let S=P.texture,H=n.get(P),Et=n.get(S);P.addEventListener("dispose",xt),$(P);let Nt=P.textures,se=P.isWebGLCubeRenderTarget===!0,ie=Nt.length>1;if(ie||(Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture()),Et.__version=S.version,o.memory.textures++),se){H.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps.length>0){H.__webglFramebuffer[dt]=[];for(let Pt=0;Pt<S.mipmaps.length;Pt++)H.__webglFramebuffer[dt][Pt]=i.createFramebuffer()}else H.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)H.__webglFramebuffer[dt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ie)for(let dt=0,Pt=Nt.length;dt<Pt;dt++){let Qt=n.get(Nt[dt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ut(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let dt=0;dt<Nt.length;dt++){let Pt=Nt[dt];H.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[dt]);let Qt=r.convert(Pt.format,Pt.colorSpace),he=r.convert(Pt.type),G=E(Pt.internalFormat,Qt,he,Pt.normalized,Pt.colorSpace,P.isXRRenderTarget===!0),Ft=Ot(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,G,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,H.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture),nt(i.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)wt(H.__webglFramebuffer[dt][Pt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Pt);else wt(H.__webglFramebuffer[dt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);R(S)?b(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ie){for(let dt=0,Pt=Nt.length;dt<Pt;dt++){let Qt=Nt[dt],he=n.get(Qt),G=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(G=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,he.__webglTexture),nt(G,Qt),wt(H.__webglFramebuffer,P,Qt,i.COLOR_ATTACHMENT0+dt,G,0),R(Qt)&&b(G)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Et.__webglTexture),nt(dt,S),S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)wt(H.__webglFramebuffer[Pt],P,S,i.COLOR_ATTACHMENT0,dt,Pt);else wt(H.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,dt,0);R(S)?b(dt):S.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&te(P)}function L(P){let S=P.textures;for(let H=0,Et=S.length;H<Et;H++){let Nt=S[H];if(R(Nt)&&Nt.mipmapsAutoUpdate===!0){let se=D(P),ie=n.get(Nt).__webglTexture;e.bindTexture(se,ie),b(se),e.unbindTexture()}}}let Ut=[];function At(P){if(P.samples>0){if(ut(P)===!1){let S=P.textures,H=P.width,Et=P.height,Nt=i.COLOR_BUFFER_BIT,se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(P),dt=S.length>1;if(dt)for(let Qt=0;Qt<S.length;Qt++)e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Qt=0;Qt<S.length;Qt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Nt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Qt]);let he=n.get(S[Qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,H,Et,0,0,H,Et,Nt,i.NEAREST),l===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+Qt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ut.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Qt=0;Qt<S.length;Qt++){e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Qt]);let he=n.get(S[Qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.TEXTURE_2D,he,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ot(P){return Math.min(s.maxSamples,P.samples)}function ut(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function kt(P,S){let H=P.colorSpace,Et=P.format,Nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==no&&H!==Oi&&(on.getTransfer(H)===dn?(Et!==Fi||Nt!==ci)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",H)),S}function Kt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=C,this.getTextureUnits=N,this.setTextureUnits=Z,this.setTexture2D=T,this.setTexture2DArray=I,this.setTexture3D=w,this.setTextureCube=F,this.rebindTextures=rt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ut,this.dispose=lt}function vx(i,t){function e(n,s=Oi){let r,o=on.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lh)return i.BYTE;if(n===ch)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===fh)return i.ALPHA;if(n===dh)return i.RGB;if(n===Fi)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===Es)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===ko||n===Go)if(o===dn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===yl||n===vl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===bl||n===Tl||n===wl||n===Al||n===Vo||n===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===bl)return o===dn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Hl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return o===dn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===Ho||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sx=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Si({vertexShader:Mx,fragmentShader:Sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,M=typeof XRWebGLBinding<"u",p=new Dh,m={},v=e.getContextAttributes(),R=null,b=null,D=[],E=[],x=new de,A=null,$=null,U=new ni;U.viewport=new Sn;let K=new ni;K.viewport=new Sn;let xt=[U,K],st=new cl,It=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let T=D[B];return T===void 0&&(T=new Sr,D[B]=T),T.getTargetRaySpace()},this.getControllerGrip=function(B){let T=D[B];return T===void 0&&(T=new Sr,D[B]=T),T.getGripSpace()},this.getHand=function(B){let T=D[B];return T===void 0&&(T=new Sr,D[B]=T),T.getHandSpace()};function St(B){let T=E.indexOf(B.inputSource);if(T===-1)return;let I=D[T];I!==void 0&&(I.update(B.inputSource,B.frame,c||o),I.dispatchEvent({type:B.type,data:B.inputSource}))}function gt(){s.removeEventListener("select",St),s.removeEventListener("selectstart",St),s.removeEventListener("selectend",St),s.removeEventListener("squeeze",St),s.removeEventListener("squeezestart",St),s.removeEventListener("squeezeend",St),s.removeEventListener("end",gt),s.removeEventListener("inputsourceschange",Ht);for(let B=0;B<D.length;B++){let T=E[B];T!==null&&(E[B]=null,D[B].disconnect(T))}It=null,lt=null,p.reset();for(let B in m)delete m[B];if(t.setRenderTarget(R),d=null,f=null,u=null,s=null,b=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(x.width,x.height,!1),$!==null){let B=$.camera;B.fov=$.fov,B.zoom=$.zoom,B.updateProjectionMatrix(),$=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",St),s.addEventListener("selectstart",St),s.addEventListener("selectend",St),s.addEventListener("squeeze",St),s.addEventListener("squeezestart",St),s.addEventListener("squeezeend",St),s.addEventListener("end",gt),s.addEventListener("inputsourceschange",Ht),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let I=null,w=null,F=null;v.depth&&(F=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,I=v.stencil?Yi:Hi,w=v.stencil?Ws:Ni);let V={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(V),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new di(f.textureWidth,f.textureHeight,{format:Fi,type:ci,depthTexture:new as(f.textureWidth,f.textureHeight,w,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let I={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,I),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new di(d.framebufferWidth,d.framebufferHeight,{format:Fi,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Ht(B){for(let T=0;T<B.removed.length;T++){let I=B.removed[T],w=E.indexOf(I);w>=0&&(E[w]=null,D[w].disconnect(I))}for(let T=0;T<B.added.length;T++){let I=B.added[T],w=E.indexOf(I);if(w===-1){for(let V=0;V<D.length;V++)if(V>=E.length){E.push(I),w=V;break}else if(E[V]===null){E[V]=I,w=V;break}if(w===-1)break}let F=D[w];F&&F.connect(I)}}function tt(B,T){T===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(T.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let T=B.near,I=B.far;p.texture!==null&&(p.depthNear>0&&(T=p.depthNear),p.depthFar>0&&(I=p.depthFar)),st.near=K.near=U.near=T,st.far=K.far=U.far=I,(It!==st.near||lt!==st.far)&&(s.updateRenderState({depthNear:st.near,depthFar:st.far}),It=st.near,lt=st.far),st.layers.mask=B.layers.mask|6,U.layers.mask=st.layers.mask&-5,K.layers.mask=st.layers.mask&-3;let w=B.parent,F=st.cameras;tt(st,w);for(let V=0;V<F.length;V++)tt(F[V],w);st.projectionMatrix.copy(U.projectionMatrix),st.projectionMatrixInverse.copy(U.projectionMatrixInverse),$===null&&B.isPerspectiveCamera&&($={camera:B,fov:B.fov,zoom:B.zoom}),C(B,st,w)};function C(B,T,I){I===null?B.matrix.copy(T.matrixWorld):(B.matrix.copy(I.matrixWorld),B.matrix.invert(),B.matrix.multiply(T.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(T.projectionMatrix),B.projectionMatrixInverse.copy(T.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=za*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return st},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(st)},this.getCameraTexture=function(B){return m[B]};let N=null;function Z(B,T){if(h=T.getViewerPose(c||o),g=T,h!==null){let I=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let w=!1;I.length!==st.cameras.length&&(st.cameras.length=0,w=!0);for(let at=0;at<I.length;at++){let nt=I[at],yt=null;if(d!==null)yt=d.getViewport(nt);else{let pt=u.getViewSubImage(f,nt);yt=pt.viewport,at===0&&(t.setRenderTargetTextures(b,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(b))}let et=xt[at];et===void 0&&(et=new ni,et.layers.enable(at),et.viewport=new Sn,xt[at]=et),et.matrix.fromArray(nt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(nt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(yt.x,yt.y,yt.width,yt.height),at===0&&(st.matrix.copy(et.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale)),w===!0&&st.cameras.push(et)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let at=u.getDepthInformation(I[0]);at&&at.isValid&&at.texture&&p.init(at,s.renderState)}if(F&&F.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let at=0;at<I.length;at++){let nt=I[at].camera;if(nt){let yt=m[nt];yt||(yt=new mo,m[nt]=yt);let et=u.getCameraImage(nt);yt.sourceTexture=et}}}}for(let I=0;I<D.length;I++){let w=E[I],F=D[I];w!==null&&F!==void 0&&F.update(w,T,c||o)}N&&N(B,T),T.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:T}),g=null}let Q=new Jf;Q.setAnimationLoop(Z),this.setAnimationLoop=function(B){N=B},this.dispose=function(){}}},bx=new qe,rd=new Ze;rd.set(-1,0,0,0,1,0,0,0,1);function Tx(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,vh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,R,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),M(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,R):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===bn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===bn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),R=v.envMap,b=v.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(rd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=R*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wx(i,t,e,n){let s={},r={};function o(v,R){let b=R.program;n.uniformBlockBinding(v,b,s[v.id])}function a(v,R){let b=s[v.id];b===void 0&&(g(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",p));let D=R.program;n.updateUBOMapping(v,D);let E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let R=i.createBuffer(),b=v.__size,D=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,b,D),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(v){let R=s[v.id],b=v.uniforms,D=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,x=b.length;E<x;E++){let A=b[E];if(Array.isArray(A))for(let $=0,U=A.length;$<U;$++)h(A[$],E,$,D);else h(A,E,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,R,b,D){if(f(v,R,b,D)===!0){let E=v.__offset,x=v.value;if(Array.isArray(x)){let A=0;for(let $=0;$<x.length;$++){let U=x[$],K=M(U,!0);u(U,v.__data,A),A+=K.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,R,b){typeof v=="number"||typeof v=="boolean"?R[b]=v:v.isMatrix3?(R[b]=v.elements[0],R[b+1]=v.elements[1],R[b+2]=v.elements[2],R[b+3]=0,R[b+4]=v.elements[3],R[b+5]=v.elements[4],R[b+6]=v.elements[5],R[b+7]=0,R[b+8]=v.elements[6],R[b+9]=v.elements[7],R[b+10]=v.elements[8],R[b+11]=0):ArrayBuffer.isView(v)?R.set(v.subarray(0,R.length-b),b):v.toArray(R,b)}function f(v,R,b,D){let E=v.value,x=R+"_"+b;if(Array.isArray(E)){D[x]===void 0&&(D[x]=[]);let A=D[x],$=!1;for(let U=0;U<E.length;U++)d(E[U],A,U)===!0&&($=!0);return $}return d(E,D,x)}function d(v,R,b){if(R[b]===void 0)return typeof v=="number"||typeof v=="boolean"?R[b]=v:ArrayBuffer.isView(v)?R[b]=v.slice():R[b]=v.clone(),!0;{let D=R[b];if(typeof v=="number"||typeof v=="boolean"){if(D!==v)return R[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(D.equals(v)===!1)return D.copy(v),!0}}return!1}function g(v){let R=v.uniforms,b=0,D=16;for(let x=0,A=R.length;x<A;x++){let $=Array.isArray(R[x])?R[x]:[R[x]];for(let U=0,K=$.length;U<K;U++){let xt=$[U],st=Array.isArray(xt.value)?xt.value:[xt.value],It=Array.isArray(R[x])||Array.isArray(xt.value),lt=b;for(let gt=0,Ht=st.length;gt<Ht;gt++){let tt=st[gt],C=M(tt,It),N=b%D,Z=N%C.boundary,Q=N+Z;b+=Z,Q!==0&&D-Q<C.storage&&(b+=D-Q),gt===0&&(lt=b),b+=C.storage}let St=xt.type==="int"?Int32Array:xt.type==="uint"?Uint32Array:Float32Array;xt.__data=new St((b-lt)/Float32Array.BYTES_PER_ELEMENT),xt.__offset=lt}}let E=b%D;return E>0&&(b+=D-E),v.__size=b,v.__cache={},this}function M(v,R){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),R===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(v){let R=v.target;R.removeEventListener("dispose",p),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var Ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function Ex(){return Zi===null&&(Zi=new uo(Ax,16,16,Es,Ui),Zi.name="DFG_LUT",Zi.minFilter=ii,Zi.magFilter=ii,Zi.wrapS=ki,Zi.wrapT=ki,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var nc=class{constructor(t={}){let{canvas:e=df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ci}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let M=d,p=new Set([xl,gl,ml]),m=new Set([ci,Ni,Ur,Ws,fl,dl]),v=new Uint32Array(4),R=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,E=null,x=[],A=[],$=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,K=!1,xt=null,st=null,It=null,lt=null;this._outputColorSpace=Xn;let St=0,gt=0,Ht=null,tt=-1,C=null,N=new Sn,Z=new Sn,Q=null,B=new ze(0),T=0,I=e.width,w=e.height,F=1,V=null,ht=null,at=new Sn(0,0,I,w),nt=new Sn(0,0,I,w),yt=!1,et=new gs,pt=new Ha,J=!1,Dt=!1,wt=new qe,Xt=new ot,Yt=new Sn,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ft(){return Ht===null?F:1}let L=n;function Ut(_,k){return e.getContext(_,k)}let At,Ot,ut,vt,kt,Kt,P,S,H,Et,Nt,se,ie,dt,Pt,Qt,he,G,Ft,_t,zt,Vt,re;try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Oe,!1),e.addEventListener("webglcontextrestored",Ce,!1),e.addEventListener("webglcontextcreationerror",Te,!1),L===null){let k="webgl2";if(L=Ut(k,_),L===null)throw Ut(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(_){throw e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Ce,!1),e.removeEventListener("webglcontextcreationerror",Te,!1),Ve("WebGLRenderer: "+_.message),_}function ye(){At=new Bg(L),At.init(),zt=new vx(L,At),Ot=new Eg(L,At,t,zt),ut=new _x(L,At),Ot.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),st=L.createFramebuffer(),It=L.createFramebuffer(),lt=L.createFramebuffer(),vt=new Gg(L),kt=new sx,Kt=new yx(L,At,ut,kt,Ot,zt,vt),P=new Og(U),S=new kp(L),Vt=new wg(L,S),H=new zg(L,S,vt,Vt),Et=new Hg(L,H,S,Vt,vt),G=new Vg(L,Ot,Kt),Pt=new Rg(kt),Nt=new ix(U,P,At,Ot,Vt,Pt),se=new Tx(U,kt),ie=new ox,dt=new fx(At),he=new Tg(U,P,ut,Et,g,l),Qt=new xx(U,Et,Ot),re=new wx(L,vt,Ot,ut),Ft=new Ag(L,At,vt),_t=new kg(L,At,vt),vt.programs=Nt.programs,U.capabilities=Ot,U.extensions=At,U.properties=kt,U.renderLists=ie,U.shadowMap=Qt,U.state=ut,U.info=vt}M!==ci&&($=new Xg(M,e.width,e.height,a,s,r));let ne=new Nh(U,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let _=At.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=At.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(_){_===void 0||_===F||(F=_,this.setSize(I,w,!1))},this.getSize=function(_){return _.set(I,w)},this.setSize=function(_,k,bt=!0){if(ne.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}I=_,w=k,e.width=Math.floor(_*F),e.height=Math.floor(k*F),bt===!0&&(e.style.width=_+"px",e.style.height=k+"px"),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,_,k)},this.getDrawingBufferSize=function(_){return _.set(I*F,w*F).floor()},this.setDrawingBufferSize=function(_,k,bt){I=_,w=k,F=bt,e.width=Math.floor(_*bt),e.height=Math.floor(k*bt),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,_,k)},this.setEffects=function(_){if(M===ci){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let k=0;k<_.length;k++)if(_[k].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(N)},this.getViewport=function(_){return _.copy(at)},this.setViewport=function(_,k,bt,Tt){_.isVector4?at.set(_.x,_.y,_.z,_.w):at.set(_,k,bt,Tt),ut.viewport(N.copy(at).multiplyScalar(ft()).round())},this.getScissor=function(_){return _.copy(nt)},this.setScissor=function(_,k,bt,Tt){_.isVector4?nt.set(_.x,_.y,_.z,_.w):nt.set(_,k,bt,Tt),ut.scissor(Z.copy(nt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(_){ut.setScissorTest(yt=_)},this.setOpaqueSort=function(_){V=_},this.setTransparentSort=function(_){ht=_},this.getClearColor=function(_){return _.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(_=!0,k=!0,bt=!0){let Tt=0;if(_){let Lt=!1;if(Ht!==null){let ce=Ht.texture.format;Lt=p.has(ce)}if(Lt){let ce=Ht.texture.type,ve=m.has(ce),xe=he.getClearColor(),Me=he.getClearAlpha(),Ne=xe.r,Fe=xe.g,tn=xe.b;ve?(v[0]=Ne,v[1]=Fe,v[2]=tn,v[3]=Me,L.clearBufferuiv(L.COLOR,0,v)):(R[0]=Ne,R[1]=Fe,R[2]=tn,R[3]=Me,L.clearBufferiv(L.COLOR,0,R))}else Tt|=L.COLOR_BUFFER_BIT}k&&(Tt|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),bt&&(Tt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Tt!==0&&L.clear(Tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),xt=_},this.dispose=function(){e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Ce,!1),e.removeEventListener("webglcontextcreationerror",Te,!1),$!==null&&$.dispose(),he.dispose(),ie.dispose(),dt.dispose(),Kt.dispose(),kt.dispose(),P.dispose(),Et.dispose(),H.dispose(),Vt.dispose(),re.dispose(),Nt.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",j),ne.removeEventListener("sessionend",it),q.stop()};function Oe(_){_.preventDefault(),ro("WebGLRenderer: Context Lost."),K=!0}function Ce(){ro("WebGLRenderer: Context Restored."),K=!1;let _=vt.autoReset,k=Qt.enabled,bt=Qt.autoUpdate,Tt=Qt.needsUpdate,Lt=Qt.type;ye(),vt.autoReset=_,Qt.enabled=k,Qt.autoUpdate=bt,Qt.needsUpdate=Tt,Qt.type=Lt}function Te(_){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function We(_){let k=_.target;k.removeEventListener("dispose",We),mn(k)}function mn(_){Wn(_),kt.remove(_)}function Wn(_){let k=kt.get(_).programs;k!==void 0&&(k.forEach(function(bt){Nt.releaseProgram(bt)}),(_.isShaderMaterial||_.isNodeMaterial)&&Nt.releaseShaderCache(_))}this.renderBufferDirect=function(_,k,bt,Tt,Lt,ce){k===null&&(k=te);let ve=Lt.isMesh&&Lt.matrixWorld.determinantAffine()<0,xe=_e(_,k,bt,Tt,Lt);ut.setMaterial(Tt,ve);let Me=bt.index,Ne=1;if(Tt.wireframe===!0){if(Me=H.getWireframeAttribute(bt),Me===void 0)return;Ne=2}let Fe=bt.drawRange,tn=bt.attributes.position,Le=Fe.start*Ne,Ye=(Fe.start+Fe.count)*Ne;ce!==null&&(Le=Math.max(Le,ce.start*Ne),Ye=Math.min(Ye,(ce.start+ce.count)*Ne)),Me!==null?(Le=Math.max(Le,0),Ye=Math.min(Ye,Me.count)):tn!=null&&(Le=Math.max(Le,0),Ye=Math.min(Ye,tn.count));let vn=Ye-Le;if(vn<0||vn===1/0)return;Vt.setup(Lt,Tt,xe,bt,Me);let yn,hn=Ft;if(Me!==null&&(yn=S.get(Me),hn=_t,hn.setIndex(yn)),Lt.isMesh)Tt.wireframe===!0?(ut.setLineWidth(Tt.wireframeLinewidth*ft()),hn.setMode(L.LINES)):hn.setMode(L.TRIANGLES);else if(Lt.isLine){let Fn=Tt.linewidth;Fn===void 0&&(Fn=1),ut.setLineWidth(Fn*ft()),Lt.isLineSegments?hn.setMode(L.LINES):Lt.isLineLoop?hn.setMode(L.LINE_LOOP):hn.setMode(L.LINE_STRIP)}else Lt.isPoints?hn.setMode(L.POINTS):Lt.isSprite&&hn.setMode(L.TRIANGLES);if(Lt.isBatchedMesh)if(At.get("WEBGL_multi_draw"))hn.renderMultiDraw(Lt._multiDrawStarts,Lt._multiDrawCounts,Lt._multiDrawCount);else{let Fn=Lt._multiDrawStarts,we=Lt._multiDrawCounts,un=Lt._multiDrawCount,nn=Me?S.get(Me).bytesPerElement:1,li=kt.get(Tt).currentProgram.getUniforms();for(let Pn=0;Pn<un;Pn++)li.setValue(L,"_gl_DrawID",Pn),hn.render(Fn[Pn]/nn,we[Pn])}else if(Lt.isInstancedMesh)hn.renderInstances(Le,vn,Lt.count);else if(bt.isInstancedBufferGeometry){let Fn=bt._maxInstanceCount!==void 0?bt._maxInstanceCount:1/0,we=Math.min(bt.instanceCount,Fn);hn.renderInstances(Le,vn,we)}else hn.render(Le,vn)};function $s(_,k,bt,Tt){xt!==null&&_.isNodeMaterial&&xt.setObject(Tt,_),J===!0&&Pt.setState(_,bt,!1),_.transparent===!0&&_.side===Pe&&_.forceSinglePass===!1?(_.side=bn,_.needsUpdate=!0,ge(_,k,Tt),_.side=Ts,_.needsUpdate=!0,ge(_,k,Tt),_.side=Pe):ge(_,k,Tt)}this.compile=function(_,k,bt=null){bt===null&&(bt=_),xt!==null&&xt.renderStart(_,k,bt),E=dt.get(bt),E.init(k),A.push(E),bt.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(k.layers)&&(E.pushLight(Lt),Lt.castShadow&&E.pushShadow(Lt))}),_!==bt&&_.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(k.layers)&&(E.pushLight(Lt),Lt.castShadow&&E.pushShadow(Lt))}),E.setupLights(),xt!==null&&xt.updateLights(E.state.lightsArray),Dt=this.localClippingEnabled,J=Pt.init(this.clippingPlanes,Dt),J===!0&&Pt.setGlobalState(this.clippingPlanes,k),xt!==null&&Qt.render(E.state.shadowsArray,bt,k);let Tt=new Set;return _.traverse(function(Lt){if(!(Lt.isMesh||Lt.isPoints||Lt.isLine||Lt.isSprite))return;let ce=Lt.material;if(ce)if(Array.isArray(ce))for(let ve=0;ve<ce.length;ve++){let xe=ce[ve];$s(xe,bt,k,Lt),Tt.add(xe)}else $s(ce,bt,k,Lt),Tt.add(ce)}),E=A.pop(),xt!==null&&xt.renderEnd(),Tt},this.compileAsync=function(_,k,bt=null){let Tt=this.compile(_,k,bt);return new Promise(Lt=>{function ce(){if(Tt.forEach(function(ve){let Me=kt.get(ve).currentProgram;(Me===void 0||Me.isReady())&&Tt.delete(ve)}),Tt.size===0){Lt(_);return}setTimeout(ce,10)}At.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let z=null;function X(_){z&&z(_)}function j(){q.stop()}function it(){q.start()}let q=new Jf;q.setAnimationLoop(X),typeof self<"u"&&q.setContext(self),this.setAnimationLoop=function(_){z=_,ne.setAnimationLoop(_),_===null?q.stop():q.start()},ne.addEventListener("sessionstart",j),ne.addEventListener("sessionend",it),this.render=function(_,k){if(k!==void 0&&k.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;xt!==null&&xt.renderStart(_,k);let bt=ne.enabled===!0&&ne.isPresenting===!0,Tt=$!==null&&(Ht===null||bt)&&$.begin(U,Ht);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(k),k=ne.getCamera()),_.isScene===!0&&_.onBeforeRender(U,_,k,Ht),E=dt.get(_,A.length),E.init(k),E.state.textureUnits=Kt.getTextureUnits(),A.push(E),wt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?pt.setFromArrayCamera(k):et.setFromProjectionMatrix(wt,vi,k.reversedDepth),Dt=this.localClippingEnabled,J=Pt.init(this.clippingPlanes,Dt),D=ie.get(_,x.length),D.init(),x.push(D),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let ve=U.xr.getDepthSensingMesh();ve!==null&&Bt(ve,k,-1/0,U.sortObjects)}Bt(_,k,0,U.sortObjects),D.finish(),xt!==null&&xt.updateLights(E.state.lightsArray),U.sortObjects===!0&&D.sort(V,ht),rt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,rt&&he.addToRenderList(D,_),this.info.autoReset===!0&&this.info.reset(),J===!0&&Pt.beginShadows();let Lt=E.state.shadowsArray;if(Qt.render(Lt,_,k),J===!0&&Pt.endShadows(),(Tt&&$.hasRenderPass())===!1){let ve=D.opaque,xe=D.transmissive;if(E.setupLights(),k.isArrayCamera){let Me=k.cameras;if(xe.length>0)for(let Ne=0,Fe=Me.length;Ne<Fe;Ne++){let tn=Me[Ne];Mt(ve,xe,_,tn)}rt&&he.render(_);for(let Ne=0,Fe=Me.length;Ne<Fe;Ne++){let tn=Me[Ne];jt(D,_,tn,tn.viewport)}}else xe.length>0&&Mt(ve,xe,_,k),rt&&he.render(_),jt(D,_,k)}Ht!==null&&gt===0&&(Kt.updateMultisampleRenderTarget(Ht),Kt.updateRenderTargetMipmap(Ht)),Tt&&$.end(U),_.isScene===!0&&_.onAfterRender(U,_,k),Vt.resetDefaultState(),tt=-1,C=null,A.pop(),A.length>0?(E=A[A.length-1],Kt.setTextureUnits(E.state.textureUnits),J===!0&&Pt.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?D=x[x.length-1]:D=null,xt!==null&&xt.renderEnd()};function Bt(_,k,bt,Tt){if(_.visible===!1)return;if(_.layers.test(k.layers)){if(_.isGroup)bt=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(k);else if(_.isLight)E.pushLight(_),_.castShadow&&E.pushShadow(_);else if(_.isSprite){let ve=k.isArrayCamera?pt:et;if(!_.frustumCulled||_.intersectsFrustum(ve)){Tt&&Yt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(wt);let xe=Et.update(_),Me=_.material;Me.visible&&D.push(_,xe,Me,bt,Yt.z,null,k)}}else if(_.isMesh||_.isLine||_.isPoints){let ve=k.isArrayCamera?pt:et;if(!_.frustumCulled||_.intersectsFrustum(ve)){let xe=Et.update(_),Me=_.material;if(Tt&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Yt.copy(_.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Yt.copy(xe.boundingSphere.center)),Yt.applyMatrix4(_.matrixWorld).applyMatrix4(wt)),Array.isArray(Me)){let Ne=xe.groups;for(let Fe=0,tn=Ne.length;Fe<tn;Fe++){let Le=Ne[Fe],Ye=Me[Le.materialIndex];Ye&&Ye.visible&&D.push(_,xe,Ye,bt,Yt.z,Le,k)}}else Me.visible&&D.push(_,xe,Me,bt,Yt.z,null,k)}}}let ce=_.children;for(let ve=0,xe=ce.length;ve<xe;ve++)Bt(ce[ve],k,bt,Tt)}function jt(_,k,bt,Tt){let{opaque:Lt,transmissive:ce,transparent:ve}=_;E.setupLightsView(bt),J===!0&&Pt.setGlobalState(U.clippingPlanes,bt),Tt&&ut.viewport(N.copy(Tt)),Lt.length>0&&pe(Lt,k,bt),ce.length>0&&pe(ce,k,bt),ve.length>0&&pe(ve,k,bt),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Mt(_,k,bt,Tt){if((bt.isScene===!0?bt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Tt.id]===void 0){let Le=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Tt.id]=new di(1,1,{generateMipmaps:!0,type:Le?Ui:ci,minFilter:Hs,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:on.workingColorSpace})}let ce=E.state.transmissionRenderTarget[Tt.id],ve=Tt.viewport||N;ce.setSize(ve.z*U.transmissionResolutionScale,ve.w*U.transmissionResolutionScale);let xe=U.getRenderTarget(),Me=U.getActiveCubeFace(),Ne=U.getActiveMipmapLevel();U.setRenderTarget(ce),U.getClearColor(B),T=U.getClearAlpha(),T<1&&U.setClearColor(16777215,.5),U.clear(),rt&&he.render(bt);let Fe=U.toneMapping;U.toneMapping=qi;let tn=Tt.viewport;if(Tt.viewport!==void 0&&(Tt.viewport=void 0),E.setupLightsView(Tt),J===!0&&Pt.setGlobalState(U.clippingPlanes,Tt),pe(_,bt,Tt),Kt.updateMultisampleRenderTarget(ce),Kt.updateRenderTargetMipmap(ce),At.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Ye=0,vn=k.length;Ye<vn;Ye++){let yn=k[Ye],{object:hn,geometry:Fn,material:we,group:un}=yn;if(we.side===Pe&&hn.layers.test(Tt.layers)){let nn=we.side;we.side=bn,we.needsUpdate=!0,Gt(hn,bt,Tt,Fn,we,un),we.side=nn,we.needsUpdate=!0,Le=!0}}Le===!0&&(Kt.updateMultisampleRenderTarget(ce),Kt.updateRenderTargetMipmap(ce))}U.setRenderTarget(xe,Me,Ne),U.setClearColor(B,T),tn!==void 0&&(Tt.viewport=tn),U.toneMapping=Fe}function pe(_,k,bt){let Tt=k.isScene===!0?k.overrideMaterial:null;for(let Lt=0,ce=_.length;Lt<ce;Lt++){let ve=_[Lt],{object:xe,geometry:Me,group:Ne}=ve,Fe=ve.material;Fe.allowOverride===!0&&Tt!==null&&(Fe=Tt),xe.layers.test(bt.layers)&&Gt(xe,k,bt,Me,Fe,Ne)}}function Gt(_,k,bt,Tt,Lt,ce){xt!==null&&Lt.isNodeMaterial&&xt.setObject(_,Lt),_.onBeforeRender(U,k,bt,Tt,Lt,ce),_.modelViewMatrix.multiplyMatrices(bt.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),Lt.onBeforeRender(U,k,bt,Tt,_,ce),Lt.transparent===!0&&Lt.side===Pe&&Lt.forceSinglePass===!1?(Lt.side=bn,Lt.needsUpdate=!0,U.renderBufferDirect(bt,k,Tt,Lt,_,ce),Lt.side=Ts,Lt.needsUpdate=!0,U.renderBufferDirect(bt,k,Tt,Lt,_,ce),Lt.side=Pe):U.renderBufferDirect(bt,k,Tt,Lt,_,ce),_.onAfterRender(U,k,bt,Tt,Lt,ce)}function Jt(_){let k=0;for(let bt of _)bt.texture!==null&&k++;return k}function ge(_,k,bt){k.isScene!==!0&&(k=te);let Tt=kt.get(_),Lt=E.state.lights,ce=E.state.shadowsArray,ve=Lt.state.version,xe=Nt.getParameters(_,Lt.state,ce,k,bt,E.state.lightProbeGridArray),Me=Nt.getProgramCacheKey(xe),Ne=Tt.programs;Tt.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?k.environment:null,Tt.fog=k.fog;let Fe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;Tt.envMap=P.get(_.envMap||Tt.environment,Fe),Tt.envMapRotation=Tt.environment!==null&&_.envMap===null?k.environmentRotation:_.envMapRotation,Ne===void 0&&(_.addEventListener("dispose",We),Ne=new Map,Tt.programs=Ne,Tt.programVariants=new Map);let tn=Ne.get(Me);if(tn!==void 0){if(Tt.currentProgram===tn&&Tt.lightsStateVersion===ve)return ee(_,xe),tn}else xe.uniforms=Nt.getUniforms(_),xt!==null&&_.isNodeMaterial&&xt.build(_,bt,xe),_.onBeforeCompile(xe,U),tn=Nt.acquireProgram(xe,Me),Ne.set(Me,tn),Tt.uniforms=xe.uniforms;let Le=Tt.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Le.clippingPlanes=Pt.uniform),ee(_,xe),Tt.needsLights=be(_),Tt.lightsStateVersion=ve,Tt.needsLights&&(Le.ambientLightColor.value=Lt.state.ambient,Le.sunLights.value=Lt.state.sun,Le.sunLightShadows.value=Lt.state.sunShadow,Le.directionalLights.value=Lt.state.directional,Le.directionalLightShadows.value=Lt.state.directionalShadow,Le.spotLights.value=Lt.state.spot,Le.spotLightShadows.value=Lt.state.spotShadow,Le.rectAreaLights.value=Lt.state.rectArea,Le.ltc_1.value=Lt.state.rectAreaLTC1,Le.ltc_2.value=Lt.state.rectAreaLTC2,Le.pointLights.value=Lt.state.point,Le.pointLightShadows.value=Lt.state.pointShadow,Le.hemisphereLights.value=Lt.state.hemi,Le.sunShadowMatrix.value=Lt.state.sunShadowMatrix,Le.sunShadowCascade.value=Lt.state.sunShadowCascade,Le.directionalShadowMatrix.value=Lt.state.directionalShadowMatrix,Le.spotLightMatrix.value=Lt.state.spotLightMatrix,Le.spotLightMap.value=Lt.state.spotLightMap,Le.pointShadowMatrix.value=Lt.state.pointShadowMatrix),Tt.numLightProbeGrids=Jt(E.state.lightProbeGridArray),Tt.currentProgram=tn,Tt.uniformsList=null,tn}function me(_,k,bt,Tt,Lt){let ce=kt.get(_),ve=ce.currentProgram.id+","+Tt+","+Lt,xe=ce.programVariants.get(ve);return xe===void 0?(xe=ge(_,k,bt),ce.programVariants.set(ve,xe)):(ce.currentProgram=xe,ce.uniformsList=null,ce.outputColorSpace=Tt,ce.toneMapping=Lt),xe}function oe(_){if(_.uniformsList===null){let k=_.currentProgram.getUniforms();_.uniformsList=Fr.seqWithValue(k.seq,_.uniforms)}return _.uniformsList}function ee(_,k){let bt=kt.get(_);bt.outputColorSpace=k.outputColorSpace,bt.batching=k.batching,bt.batchingColor=k.batchingColor,bt.instancing=k.instancing,bt.instancingColor=k.instancingColor,bt.instancingMorph=k.instancingMorph,bt.skinning=k.skinning,bt.morphTargets=k.morphTargets,bt.morphNormals=k.morphNormals,bt.morphColors=k.morphColors,bt.morphTargetsCount=k.morphTargetsCount,bt.numClippingPlanes=k.numClippingPlanes,bt.numIntersection=k.numClipIntersection,bt.vertexAlphas=k.vertexAlphas,bt.vertexTangents=k.vertexTangents,bt.toneMapping=k.toneMapping}function _e(_,k,bt,Tt,Lt){k.isScene!==!0&&(k=te),Kt.resetTextureUnits();let ce=k.fog,ve=Tt.isMeshStandardMaterial||Tt.isMeshLambertMaterial||Tt.isMeshPhongMaterial?k.environment:null,xe=Ht===null?U.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:on.workingColorSpace,Me=Tt.isMeshStandardMaterial||Tt.isMeshLambertMaterial&&!Tt.envMap||Tt.isMeshPhongMaterial&&!Tt.envMap,Ne=P.get(Tt.envMap||ve,Me),Fe=Tt.vertexColors===!0&&!!bt.attributes.color&&bt.attributes.color.itemSize===4,tn=!!bt.attributes.tangent&&(!!Tt.normalMap||Tt.anisotropy>0),Le=!!bt.morphAttributes.position,Ye=!!bt.morphAttributes.normal,vn=!!bt.morphAttributes.color,yn=qi;Tt.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(yn=U.toneMapping);let hn=bt.morphAttributes.position||bt.morphAttributes.normal||bt.morphAttributes.color,Fn=hn!==void 0?hn.length:0,we=kt.get(Tt),un=E.state.lights;if(J===!0&&(Dt===!0||_!==C)){let gn=_===C&&Tt.id===tt;Pt.setState(Tt,_,gn)}let nn=!1,li=!1;Tt.version===we.__version?we.needsLights&&we.lightsStateVersion!==un.state.version||Lt.isBatchedMesh&&we.batching===!1||!Lt.isBatchedMesh&&we.batching===!0||Lt.isBatchedMesh&&we.batchingColor===!0&&Lt._colorsTexture===null||Lt.isBatchedMesh&&we.batchingColor===!1&&Lt._colorsTexture!==null||Lt.isInstancedMesh&&we.instancing===!1||!Lt.isInstancedMesh&&we.instancing===!0||Lt.isSkinnedMesh&&we.skinning===!1||!Lt.isSkinnedMesh&&we.skinning===!0||Lt.isInstancedMesh&&we.instancingColor===!0&&Lt.instanceColor===null||Lt.isInstancedMesh&&we.instancingColor===!1&&Lt.instanceColor!==null||Lt.isInstancedMesh&&we.instancingMorph===!0&&Lt.morphTexture===null||Lt.isInstancedMesh&&we.instancingMorph===!1&&Lt.morphTexture!==null||we.envMap!==Ne||Tt.fog===!0&&we.fog!==ce||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Pt.numPlanes||we.numIntersection!==Pt.numIntersection)||we.vertexAlphas!==Fe||we.vertexTangents!==tn||we.morphTargets!==Le||we.morphNormals!==Ye||we.morphColors!==vn||we.morphTargetsCount!==Fn||we.numLightProbeGrids!==Jt(E.state.lightProbeGridArray)?nn=!0:(we.outputColorSpace!==xe||we.toneMapping!==yn)&&(li=!0):(nn=!0,we.__version=Tt.version);let Pn=we.currentProgram;(nn===!0||li===!0)&&(Pn=li===!0?me(Tt,k,Lt,xe,yn):ge(Tt,k,Lt),xt&&Tt.isNodeMaterial&&xt.onUpdateProgram(Tt,Pn,we));let xi=!1,Ai=!1,_i=!1,sn=Pn.getUniforms(),En=we.uniforms;if(ut.useProgram(Pn.program)&&(xi=!0,Ai=!0,_i=!0),Tt.id!==tt&&(tt=Tt.id,Ai=!0),xi||C!==_){ut.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),sn.setValue(L,"projectionMatrix",_.projectionMatrix),sn.setValue(L,"viewMatrix",_.matrixWorldInverse);let Mn=sn.map.cameraPosition;Mn!==void 0&&Mn.setValue(L,Xt.setFromMatrixPosition(_.matrixWorld)),Ot.logarithmicDepthBuffer&&sn.setValue(L,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(Tt.isMeshPhongMaterial||Tt.isMeshToonMaterial||Tt.isMeshLambertMaterial||Tt.isMeshBasicMaterial||Tt.isMeshStandardMaterial||Tt.isShaderMaterial)&&sn.setValue(L,"isOrthographic",_.isOrthographicCamera===!0),C!==_&&(C=_,Ai=!0,_i=!0)}if(we.needsLights&&(un.state.sunShadowMap.length>0&&sn.setValue(L,"sunShadowMap",un.state.sunShadowMap,Kt),un.state.directionalShadowMap.length>0&&sn.setValue(L,"directionalShadowMap",un.state.directionalShadowMap,Kt),un.state.spotShadowMap.length>0&&sn.setValue(L,"spotShadowMap",un.state.spotShadowMap,Kt),un.state.pointShadowMap.length>0&&sn.setValue(L,"pointShadowMap",un.state.pointShadowMap,Kt)),Lt.isSkinnedMesh){sn.setOptional(L,Lt,"bindMatrix"),sn.setOptional(L,Lt,"bindMatrixInverse");let gn=Lt.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),sn.setValue(L,"boneTexture",gn.boneTexture,Kt))}Lt.isBatchedMesh&&(sn.setOptional(L,Lt,"batchingTexture"),sn.setValue(L,"batchingTexture",Lt._matricesTexture,Kt),sn.setOptional(L,Lt,"batchingIdTexture"),sn.setValue(L,"batchingIdTexture",Lt._indirectTexture,Kt),sn.setOptional(L,Lt,"batchingColorTexture"),Lt._colorsTexture!==null&&sn.setValue(L,"batchingColorTexture",Lt._colorsTexture,Kt));let ti=bt.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&G.update(Lt,bt,Pn),(Ai||we.receiveShadow!==Lt.receiveShadow)&&(we.receiveShadow=Lt.receiveShadow,sn.setValue(L,"receiveShadow",Lt.receiveShadow)),(Tt.isMeshStandardMaterial||Tt.isMeshLambertMaterial||Tt.isMeshPhongMaterial)&&Tt.envMap===null&&k.environment!==null&&(En.envMapIntensity.value=k.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=Ex()),Ai){if(sn.setValue(L,"toneMappingExposure",U.toneMappingExposure),we.needsLights&&fe(En,_i),ce&&Tt.fog===!0&&se.refreshFogUniforms(En,ce),se.refreshMaterialUniforms(En,Tt,F,w,E.state.transmissionRenderTarget[_.id]),we.needsLights&&we.numLightProbeGrids>0){let gn=b,Mn=0;for(let Yn of E.state.lightProbeGridArray)Yn.texture!==null&&(gn.textures[Mn]=Yn.texture,gn.min[Mn]=Yn.boundingBox.min,gn.max[Mn]=Yn.boundingBox.max,gn.resolution[Mn]=Yn.resolution,gn.intensity[Mn]=Yn.intensity,Mn++);for(let Yn in gn)gn[Yn].length=Mn;En.probesSH.value=gn.textures,En.probesMin.value=gn.min,En.probesMax.value=gn.max,En.probesResolution.value=gn.resolution,En.probesIntensity.value=gn.intensity}Fr.upload(L,oe(we),En,Kt)}if(Tt.isShaderMaterial&&Tt.uniformsNeedUpdate===!0&&(Fr.upload(L,oe(we),En,Kt),Tt.uniformsNeedUpdate=!1),Tt.isSpriteMaterial&&sn.setValue(L,"center",Lt.center),sn.setValue(L,"modelViewMatrix",Lt.modelViewMatrix),sn.setValue(L,"normalMatrix",Lt.normalMatrix),sn.setValue(L,"modelMatrix",Lt.matrixWorld),Tt.uniformsGroups!==void 0){let gn=Tt.uniformsGroups;for(let Mn=0,Yn=gn.length;Mn<Yn;Mn++){let kr=gn[Mn];re.update(kr,Pn),re.bind(kr,Pn)}}return Pn}function fe(_,k){_.ambientLightColor.needsUpdate=k,_.sunLights.needsUpdate=k,_.sunLightShadows.needsUpdate=k,_.directionalLights.needsUpdate=k,_.directionalLightShadows.needsUpdate=k,_.pointLights.needsUpdate=k,_.pointLightShadows.needsUpdate=k,_.spotLights.needsUpdate=k,_.spotLightShadows.needsUpdate=k,_.rectAreaLights.needsUpdate=k,_.hemisphereLights.needsUpdate=k}function be(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return St},this.getActiveMipmapLevel=function(){return gt},this.getRenderTarget=function(){return Ht},this.setRenderTargetTextures=function(_,k,bt){let Tt=kt.get(_);Tt.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,Tt.__autoAllocateDepthBuffer===!1&&(Tt.__useRenderToTexture=!1),kt.get(_.texture).__webglTexture=k,kt.get(_.depthTexture).__webglTexture=Tt.__autoAllocateDepthBuffer?void 0:bt,Tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,k){let bt=kt.get(_);bt.__webglFramebuffer=k,bt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(_,k=0,bt=0){Ht=_,St=k,gt=bt;let Tt=null,Lt=!1,ce=!1;if(_){let xe=kt.get(_);if(xe.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(L.FRAMEBUFFER,xe.__webglFramebuffer),N.copy(_.viewport),Z.copy(_.scissor),Q=_.scissorTest,ut.viewport(N),ut.scissor(Z),ut.setScissorTest(Q),tt=-1;return}else if(xe.__webglFramebuffer===void 0)Kt.setupRenderTarget(_);else if(xe.__hasExternalTextures)Kt.rebindTextures(_,kt.get(_.texture).__webglTexture,kt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Fe=_.depthTexture;if(xe.__boundDepthTexture!==Fe){if(Fe!==null&&kt.has(Fe)&&(_.width!==Fe.image.width||_.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(_)}}let Me=_.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ce=!0);let Ne=kt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ne[k])?Tt=Ne[k][bt]:Tt=Ne[k],Lt=!0):_.samples>0&&Kt.useMultisampledRTT(_)===!1?Tt=kt.get(_).__webglMultisampledFramebuffer:Array.isArray(Ne)?Tt=Ne[bt]:Tt=Ne,N.copy(_.viewport),Z.copy(_.scissor),Q=_.scissorTest}else N.copy(at).multiplyScalar(F).round(),Z.copy(nt).multiplyScalar(F).round(),Q=yt;if(bt!==0&&(Tt=st),ut.bindFramebuffer(L.FRAMEBUFFER,Tt)&&ut.drawBuffers(_,Tt),ut.viewport(N),ut.scissor(Z),ut.setScissorTest(Q),Lt){let xe=kt.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,xe.__webglTexture,bt)}else if(ce){let xe=k;for(let Me=0;Me<_.textures.length;Me++){let Ne=kt.get(_.textures[Me]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Me,Ne.__webglTexture,bt,xe)}}else if(_!==null&&bt!==0){let xe=kt.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,bt)}tt=-1};function $e(_){let k=kt.get(_);return(k.__readFormat!==_.format||k.__readType!==_.type)&&(k.__readFormat=_.format,k.__readType=_.type,k.__formatReadable=Ot.textureFormatReadable(_.format),k.__typeReadable=Ot.textureTypeReadable(_.type)),k}this.readRenderTargetPixels=function(_,k,bt,Tt,Lt,ce,ve,xe=0){if(!(_&&_.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=kt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ve!==void 0&&(Me=Me[ve]),Array.isArray(Me)&&(Me=Me[0]),Me){let Ne=ut.getBoundFramebuffer(L.READ_FRAMEBUFFER);ut.bindFramebuffer(L.READ_FRAMEBUFFER,Me);try{let Fe=_.textures[xe],tn=Fe.format,Le=Fe.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe);let Ye=$e(Fe);if(Ye.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=_.width-Tt&&bt>=0&&bt<=_.height-Lt&&L.readPixels(k,bt,Tt,Lt,zt.convert(tn),zt.convert(Le),ce)}finally{ut.bindFramebuffer(L.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(_,k,bt,Tt,Lt,ce,ve,xe=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=kt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ve!==void 0&&(Me=Me[ve]),Array.isArray(Me)&&(Me=Me[0]),Me)if(k>=0&&k<=_.width-Tt&&bt>=0&&bt<=_.height-Lt){let Ne=ut.getBoundFramebuffer(L.READ_FRAMEBUFFER);ut.bindFramebuffer(L.READ_FRAMEBUFFER,Me);let Fe=_.textures[xe],tn=Fe.format,Le=Fe.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe);let Ye=$e(Fe);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vn=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,vn),L.bufferData(L.PIXEL_PACK_BUFFER,ce.byteLength,L.STREAM_READ),L.readPixels(k,bt,Tt,Lt,zt.convert(tn),zt.convert(Le),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(L.READ_FRAMEBUFFER,Ne);let yn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await mf(L,yn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,vn),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ce),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(vn),L.deleteSync(yn),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,k=null,bt=0){let Tt=Math.pow(2,-bt),Lt=Math.floor(_.image.width*Tt),ce=Math.floor(_.image.height*Tt),ve=k!==null?k.x:0,xe=k!==null?k.y:0;Kt.setTexture2D(_,0),ut.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,bt,0,0,ve,xe,Lt,ce),ut.unbindTexture()},this.copyTextureToTexture=function(_,k,bt=null,Tt=null,Lt=0,ce=0){let ve,xe,Me,Ne,Fe,tn,Le,Ye,vn,yn=_.isCompressedTexture?_.mipmaps[ce]:_.image;if(bt!==null)ve=bt.max.x-bt.min.x,xe=bt.max.y-bt.min.y,Me=bt.isBox3?bt.max.z-bt.min.z:1,Ne=bt.min.x,Fe=bt.min.y,tn=bt.isBox3?bt.min.z:0;else{let sn=Math.pow(2,-Lt);ve=Math.floor(_.width*sn),xe=Math.floor(_.height*sn),_.isDataArrayTexture?Me=yn.depth:_.isData3DTexture?Me=Math.floor(yn.depth*sn):Me=1,Ne=0,Fe=0,tn=0}Tt!==null?(Le=Tt.x,Ye=Tt.y,vn=Tt.z):(Le=0,Ye=0,vn=0);let hn=zt.convert(k.format),Fn=zt.convert(k.type),we;k.isData3DTexture?(Kt.setTexture3D(k,0),we=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Kt.setTexture2DArray(k,0),we=L.TEXTURE_2D_ARRAY):(Kt.setTexture2D(k,0),we=L.TEXTURE_2D),ut.activeTexture(L.TEXTURE0),ut.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),ut.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ut.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let un=ut.getParameter(L.UNPACK_ROW_LENGTH),nn=ut.getParameter(L.UNPACK_IMAGE_HEIGHT),li=ut.getParameter(L.UNPACK_SKIP_PIXELS),Pn=ut.getParameter(L.UNPACK_SKIP_ROWS),xi=ut.getParameter(L.UNPACK_SKIP_IMAGES);ut.pixelStorei(L.UNPACK_ROW_LENGTH,yn.width),ut.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yn.height),ut.pixelStorei(L.UNPACK_SKIP_PIXELS,Ne),ut.pixelStorei(L.UNPACK_SKIP_ROWS,Fe),ut.pixelStorei(L.UNPACK_SKIP_IMAGES,tn);let Ai=_.isDataArrayTexture||_.isData3DTexture,_i=k.isDataArrayTexture||k.isData3DTexture;if(_.isDepthTexture){let sn=kt.get(_),En=kt.get(k),ti=kt.get(sn.__renderTarget),gn=kt.get(En.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,ti.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let Mn=0;Mn<Me;Mn++)Ai&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.get(_).__webglTexture,Lt,tn+Mn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.get(k).__webglTexture,ce,vn+Mn)),L.blitFramebuffer(Ne,Fe,Ne+ve,Fe+xe,Le,Ye,Le+ve,Ye+xe,L.DEPTH_BUFFER_BIT,L.NEAREST);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Lt!==0||_.isRenderTargetTexture||kt.has(_)){let sn=kt.get(_),En=kt.get(k);ut.bindFramebuffer(L.READ_FRAMEBUFFER,It),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,lt);for(let ti=0;ti<Me;ti++)Ai?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,sn.__webglTexture,Lt,tn+ti):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,sn.__webglTexture,Lt),_i?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,En.__webglTexture,ce,vn+ti):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,En.__webglTexture,ce),Lt!==0?L.blitFramebuffer(Ne,Fe,Ne+ve,Fe+xe,Le,Ye,Le+ve,Ye+xe,L.COLOR_BUFFER_BIT,L.NEAREST):_i?L.copyTexSubImage3D(we,ce,Le,Ye,vn+ti,Ne,Fe,ve,xe):L.copyTexSubImage2D(we,ce,Le,Ye,Ne,Fe,ve,xe);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else _i?_.isDataTexture||_.isData3DTexture?L.texSubImage3D(we,ce,Le,Ye,vn,ve,xe,Me,hn,Fn,yn.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(we,ce,Le,Ye,vn,yn.width,yn.height,Me,hn,yn.data):L.texSubImage3D(we,ce,Le,Ye,vn,ve,xe,Me,hn,Fn,yn):_.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ce,Le,Ye,ve,xe,hn,Fn,yn.data):_.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ce,Le,Ye,yn.width,yn.height,hn,yn.data):L.texSubImage2D(L.TEXTURE_2D,ce,Le,Ye,ve,xe,hn,Fn,yn);ut.pixelStorei(L.UNPACK_ROW_LENGTH,un),ut.pixelStorei(L.UNPACK_IMAGE_HEIGHT,nn),ut.pixelStorei(L.UNPACK_SKIP_PIXELS,li),ut.pixelStorei(L.UNPACK_SKIP_ROWS,Pn),ut.pixelStorei(L.UNPACK_SKIP_IMAGES,xi),ce===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&L.generateMipmap(we),ut.unbindTexture()},this.initRenderTarget=function(_){kt.get(_).__webglFramebuffer===void 0&&Kt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Kt.setTextureCube(_,0):_.isData3DTexture?Kt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Kt.setTexture2DArray(_,0):Kt.setTexture2D(_,0),ut.unbindTexture()},this.resetState=function(){St=0,gt=0,Ht=null,ut.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=on._getDrawingBufferColorSpace(t),e.unpackColorSpace=on._getUnpackColorSpace()}};function oc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new cn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=od(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let M=0;M<o[h].length;++M)d.push(o[h][M][f]);let g=od(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function od(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?oi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new An(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let M=h.getComponent(f,g);a.setComponent(f+u,g,M)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Rx=new Float64Array(1),Bv=new Int32Array(Rx.buffer);var bi=Math.PI/180,Kn=Math.SQRT1_2,Qn=200,In=(i,t,e=0)=>new ot(i,e,-t),Un=(i,t,e)=>i+(t-i)*e,Cs=(i,t,e)=>Math.max(t,Math.min(e,i)),Uh=(i,t,e)=>{let n=Cs((i-t)/(e-t),0,1);return n*n*(3-2*n)},Zo=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n};function zr(i,t,e=0){let n=[["#121d10","#1f3119","#2f4724","#42602f","#587a3d"],["#111c12","#1c2f1c","#2a4327","#3b5a32","#4f713e"],["#161f10","#27381a","#3a5025","#516a31","#6a823f"]][e%3];return i(448,576,(s,r,o)=>{s.clearRect(0,0,r,o);let a=r/2,l=o*.03,c=o*(.62+t()*.1);s.lineCap="round";let h=(f,d,g,M,p)=>{s.strokeStyle="#4c463e",s.lineWidth=p,s.beginPath(),s.moveTo(f,d),s.quadraticCurveTo(Un(f,g,.25),Un(d,M,.6),g,M),s.stroke()};h(a,o,a+(t()-.5)*14,o*.4,15);for(let f=0;f<7;f++)h(a,o*(.72-f*.04),a+(f%2?1:-1)*r*(.14+t()*.22),o*(.5-t()*.22),6);let u=[];for(let f=0;f<34;f++){let d=t(),g=Un(l+34,c,d),M=r*.5*Math.sin(Math.PI*Cs(.24+d*.66,0,1))**.7-34,p=a+(t()*2-1)*Math.max(8,M),m=26+t()*28;u.push([p,g,m])}u.sort((f,d)=>d[1]-f[1]);for(let[f,d,g]of u)for(let M=0;M<230;M++){let p=t()*6.283,m=Math.sqrt(t())*g,v=Math.cos(p)*m,R=Math.sin(p)*m*.8,b=(-v*.5-R)/g*.5+.4+(1-d/o)*.2+(t()-.5)*.34;s.fillStyle=n[Cs(Math.floor(b*5),0,4)],s.fillRect(f+v,d+R,1.6+t()*3,1.4+t()*2.6)}s.globalCompositeOperation="destination-out";for(let f=0;f<40;f++)s.beginPath(),s.ellipse(t()*r,Un(l,c,t()),1.5+t()*4,1.5+t()*3,0,0,7),s.fill();s.globalCompositeOperation="source-over"})}function qs(i,t,e=1){return i(384,768,(n,s,r)=>{n.clearRect(0,0,s,r);let o=s/2,a=r*(e?.74:.56);n.lineCap="round";let l=n.createLinearGradient(o-8,0,o+8,0);l.addColorStop(0,"#6b6054"),l.addColorStop(1,"#38302a"),n.fillStyle=l,n.beginPath(),n.moveTo(o-9,r),n.lineTo(o-1.5,r*.03),n.lineTo(o+1.5,r*.03),n.lineTo(o+9,r),n.fill(),n.strokeStyle="#55493f";for(let h=0;h<9;h++){let u=Un(a,r*.93,t()),f=t()<.5?-1:1;n.lineWidth=2,n.beginPath(),n.moveTo(o,u),n.lineTo(o+f*(10+t()*34),u-3+t()*10),n.stroke()}let c=[];for(let h=a;h>r*.035;h-=r*(.017+t()*.03)){let u=1-h/a,f=s*.47*Math.min(1,.26+1.25*(1-u))*(u<.16?.72:1);for(let d of[-1,1]){if(t()<.17)continue;let g=f*(.32+t()**.8*.68),M=g*(.04+t()*.34),p=t()*16-8,m=v=>[o+d*v*g,h+p*v+v*8-v*v*M];n.strokeStyle="#40372f",n.lineWidth=3.4*(1-u*.6),n.beginPath(),n.moveTo(o,h);for(let v=.25;v<=1;v+=.25)n.lineTo(...m(v));n.stroke();for(let v=.16;v<=1;v+=6.5/g){let[R,b]=m(v);c.push([R,b,6+7*Math.sin(Math.PI*Math.min(1,v*.9+.08))])}}c.push([o,h-3,8])}for(let[h,u,f]of c)for(let d=0;d<30;d++){let g=(t()*2-1)*f*1.35,M=(t()*1.1-.8)*f*.8,p=.42-M/f*.5+(t()-.5)*.4-g/f*.08,m=-Math.PI/2+(t()-.5)*1.9;n.strokeStyle=["#13211a","#1e3323","#2b472d","#3b5c39","#527650"][Cs(Math.floor(p*5),0,4)],n.lineWidth=1.5,n.beginPath(),n.moveTo(h+g,u+M),n.lineTo(h+g+Math.cos(m)*6.5,u+M+Math.sin(m)*6.5),n.stroke()}})}function Ys(i,t,e,n=.2){return i(192,192,(s,r)=>{s.clearRect(0,0,r,r);let o=Array.from({length:13},()=>1-t()*n),a=l=>{let c=(l/6.2832%1+1)%1*13,h=Math.floor(c);return Un(o[h],o[(h+1)%13],c-h)};for(let l=0;l<5200;l++){let c=t()*6.2832,h=Math.sqrt(t()),u=h*r*.48*a(c),f=Math.sin(c*5+h*7)*.16+Math.cos(c*3-h*11)*.13,d=.56-h*.28+f+Math.cos(c+2.3)*h*.16+(t()-.5)*.3;s.fillStyle=e[Cs(Math.floor(d*5),0,4)],s.fillRect(r/2+Math.cos(c)*u,r/2+Math.sin(c)*u,2+t()*3,2+t()*3)}})}function Fh(i,t,e=62){let n=[[0,0]],s=(o,a)=>[Math.sin(a*bi)*o,Math.cos(a*bi)*o];for(let o of[t*.35,t*.65,t*.98])for(let a=-45;a<=45;a+=7.5)n.push(s(o,a));for(let o of[-1,1])n.push([o*e,26],[o*40,6]);let r=(o,a,l)=>{let c=o.x,h=-o.z,u=Math.atan2(a.x-c,-a.z-h),f=n.map(([g,M])=>[Math.atan2(g-c,M-h),Math.hypot(g-c,M-h)]),d=(g,M)=>Math.abs(((g-M)/bi+540)%360-180);return l.map(([g,M,p])=>{let m=g.x-c,v=-g.z-h,R=Math.hypot(m,v),b=Math.atan2(m,v);if(R<120&&d(b,u)<85||R<M*.9)return!0;let D=Math.atan(M*.5/R)/bi+1.5;return f.some(([E,x])=>R<x&&d(b,E)<D&&o.y*(1-R/x)<g.y+p*.97)})};return o=>{let a=null;return l=>l?r(l.E,l.A,o):a??=i.map(([c,h])=>r(c,h,o)).reduce((c,h)=>c.map((u,f)=>u||h[f]))}}function ad({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,people:a,by:l,many:c,put:h,run:u,link:f,pipe:d,box:g,offOf:M,alongOf:p,later:m,woods:v,cross:R,flagpole:b}){let D=(rt,ft={})=>n(rt,{side:Pe,...ft}),E=(rt,ft)=>[(rt-ft)*Kn,(rt+ft)*Kn],x=(rt,ft)=>E((945-ft)*.2404,(1012-rt)*.2404),A=(rt,ft)=>E((1166-ft)*.961,(572-rt)*.961),$=(rt,ft)=>-10.5*Uh(M(-1,rt,ft),41,70)*(1-Uh(p(-1,rt,ft),215,290))*(1-Uh(-p(-1,rt,ft),16,54)),U=(rt,ft,L=0)=>In(rt,ft,L+$(rt,ft)),K=(rt,ft)=>[(-112-ft-rt)*Kn,(-88-ft+rt)*Kn],xt=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]].map(rt=>K(...rt)),st=[[400,-306],[450,-309],[510,-319],[580,-338]].map(rt=>K(...rt)),It=[[130,690],[195,705],[172,800],[160,900],[160,1045],[135,1045],[95,960],[75,850],[105,760]].map(rt=>x(...rt)),lt=[[1075,235],[1105,235],[1130,420],[1150,520],[1140,620],[1118,560],[1092,400]].map(rt=>x(...rt)),St=(rt,ft,L,Ut,At)=>{let Ot=[];for(let[ut,vt,kt]of[[L-At,ft+At,-90],[L-At,Ut-At,0],[rt+At,Ut-At,90],[rt+At,ft+At,180]])for(let Kt=0;Kt<=8;Kt++){let P=(kt+Kt*11.25)*bi;Ot.push(A(ut+Math.cos(P)*At,vt+Math.sin(P)*At))}return Ot},gt=St(630,852,1030,1256,74),Ht=St(648,874,1012,1238,58),tt=[[1058,770],[1070,860],[1088,960],[1112,1040],[1160,1120]].map(rt=>A(...rt)),C=(rt,ft)=>A(992-ft/.961,1039-rt/.961),N=[A(772,1259.5),...St(626.5,848.5,1033.5,1259.5,77).slice(18),A(802,848.5)],Z=[18.2,-56.8],Q=(()=>{let rt=(ft,L)=>{let Ut=[];for(let At=1;At<ft.length;At++){let[Ot,ut]=[ft[At-1],ft[At]],vt=Math.ceil(Math.hypot(ut[0]-Ot[0],ut[1]-Ot[1])*4);Ut.push(Ot);for(let kt=0;kt<=vt;kt++){let Kt=[Un(Ot[0],ut[0],kt/vt),Un(Ot[1],ut[1],kt/vt)];if(Math.hypot(Kt[0]-Z[0],Kt[1]-Z[1])<L)return Ut.push(Kt),Ut}}return Ut};return[rt(N,5),rt([...N].reverse(),5)]})(),B=[[70,112,21,10,.3],[118,128,25,10,-.2],[16,138,18,9,.5],[172,108,15,7,.1],[92,164,22,10,-.4],[140,176,16,8,.2]].map(([rt,ft,L,Ut,At])=>{let[Ot,ut]=[-(rt+ft)*Kn,(rt-ft)*Kn];return{x:Ot,y:ut,r:L,q:Ut,t:At}}),T=(rt,ft=-45,L=45,Ut=30)=>Array.from({length:Ut+1},(At,Ot)=>t(rt,Un(ft,L,Ot/Ut)));{let Ut=r(2048,2048,(vt,kt)=>{let Kt=kt/1100,P=(dt,Pt)=>[(dt- -550)*Kt,kt-(Pt- -430)*Kt],S=dt=>{vt.beginPath(),dt.forEach((Pt,Qt)=>vt[Qt?"lineTo":"moveTo"](...P(...Pt))),vt.closePath()},H=(dt,Pt,Qt=0)=>{if(S(dt),vt.fillStyle=Pt,vt.fill(),Qt){vt.strokeStyle=Pt,vt.lineJoin="round";for(let[he,G]of[[1,.5],[2,.25]])vt.globalAlpha=G,vt.lineWidth=Qt*he*Kt,vt.stroke();vt.globalAlpha=1}},Et=(dt,Pt,Qt,he,G,Ft,_t,zt,Vt)=>{for(let re=0;re<dt;re++){let ye=Un(he,Ft,o()),ne=Un(G,_t,o());if(Vt&&!Vt(ye,ne))continue;let[Oe,Ce]=P(ye,ne);vt.globalAlpha=Qt*(.4+o()*.6),vt.fillStyle=Pt[Math.floor(o()*Pt.length)],vt.fillRect(Oe,Ce,(.5+o()*zt)*Kt,(.5+o()*zt*.7)*Kt)}vt.globalAlpha=1},Nt=(dt,Pt,Qt)=>{vt.strokeStyle=Pt,vt.lineWidth=Qt*Kt,vt.lineCap=vt.lineJoin="round",vt.beginPath(),dt.forEach((he,G)=>vt[G?"lineTo":"moveTo"](...P(...he))),vt.stroke()};vt.fillStyle="#465026",vt.fillRect(0,0,kt,kt),Et(42e3,["#5c6c30","#39441f","#665b38","#4f6330","#75654180"],.6,-550,-430,550,670,3);for(let dt of B){let[Pt,Qt]=P(dt.x,dt.y);vt.save(),vt.translate(Pt,Qt),vt.rotate(dt.t);for(let[he,G]of[[1.5,"rgba(58,48,28,.7)"],[1.22,"rgba(40,40,24,.9)"],[1,"#39453f"],[.8,"#4c5d5c"]])vt.beginPath(),vt.ellipse(0,0,dt.r*he*Kt,dt.q*he*Kt,0,0,7),vt.fillStyle=G,vt.fill();vt.restore()}let se=(dt,Pt)=>Pt.map(([Qt,he])=>[dt*(Qt+dt*dt*he)*Kn,(Qt-he)*Kn]);H([...se(-1,[[24,40],[70,40],[Qn,26]]),...T(Qn+13),...se(1,[[Qn,52],[100,42],[24,38]]),[0,0]],"#566d2e",3),Et(5e3,["#6d8038","#475c26","#7b7a45"],.4,-190,-20,210,230,2,(dt,Pt)=>Math.hypot(dt,Pt)<230&&Pt>8),H([...se(-1,[[52,21],[52,37],[20,41],[-14,38]]),[-24,-55],[22,-55],...se(1,[[-14,38],[20,42],[50,38],[50,27]]),[0,-10]],"#8b8272",6),Et(3600,["#a69c8a","#6f6757","#7c7a5a","#978b76"],.5,-80,-60,80,20,1.6,(dt,Pt)=>M(1,dt,Pt)>24&&M(1,dt,Pt)<44&&dt>0||M(-1,dt,Pt)>21&&M(-1,dt,Pt)<42&&dt<0||Pt<-20&&Math.abs(dt)<26),Nt([[6,-50],Z,[23,-61]],"#8b8272",11),Nt([[8,-51],Z,[23,-61]],"#968c7a",6),H(gt,"#4d4a48"),H(Ht,"#587530"),Et(5e3,["#6f8a40","#4d6a2c","#7d8748"],.35,40,-300,420,330,4,(dt,Pt)=>Zo(Ht,dt,Pt));for(let dt of[[-207,207],[181,181]])Nt([C(Math.sign(dt[0])*60,60),C(...dt)],"#f1eee2",.9);Nt(tt,"#b3a78f",25),Nt(tt,"#77756f",15),Nt([[430,268],[560,150],[650,98],[760,62],[900,46],[1120,66]].map(dt=>x(...dt)),"#8f8a5c",11);let ie="#a89b82";Nt(st,"#8f8571",33),Nt(st,"#a0978a",25),H(xt,"#978d7b",4);{let dt=xt.map(G=>G[0]),Pt=xt.map(G=>G[1]),Qt=[Math.min(...dt),Math.min(...Pt),Math.max(...dt),Math.max(...Pt)],he=(G,Ft)=>Zo(xt,G,Ft);vt.save(),S(xt),vt.clip();for(let G=0;G<90;G++){let[Ft,_t]=P(Un(Qt[0],Qt[2],o()),Un(Qt[1],Qt[3],o())),zt=(7+o()*20)*Kt,Vt=vt.createRadialGradient(Ft,_t,0,Ft,_t,zt),re=G%3?"124,108,84":"186,177,162";Vt.addColorStop(0,`rgba(${re},.34)`),Vt.addColorStop(1,`rgba(${re},0)`),vt.fillStyle=Vt,vt.fillRect(Ft-zt,_t-zt,zt*2,zt*2)}for(let G of[-9,-3.6,2.2,7.6])Nt([[430,-304+G*.6],[300,-300+G],[215,-292+G],[212+G,-262],[208+G,-220],[214+G,-186]].map(Ft=>K(...Ft)),"rgba(196,188,174,.17)",3.4);vt.restore(),Et(15e3,["#c9c1b2","#6c6354","#857a68","#b3a998","#554e42"],.5,...Qt,1.3,he),Et(700,["#5f6b34","#77803f"],.5,...Qt,3,(G,Ft)=>he(G,Ft)&&!he(G+7,Ft)|!he(G-7,Ft)|!he(G,Ft+7)|!he(G,Ft-7))}H(It,ie,3),H(lt,"#b09f7f",2.5);for(let dt of[It,lt]){let Pt=dt.map(he=>he[0]),Qt=dt.map(he=>he[1]);Et(2600,["#d9cdb3","#8d8068","#a5977b","#75705f"],.5,Math.min(...Pt),Math.min(...Qt),Math.max(...Pt),Math.max(...Qt),1.6,(he,G)=>Zo(dt,he,G))}});Ut.anisotropy=8;let At=150,Ot=new Cn(1100,1100,At,At);Ot.rotateX(-Math.PI/2);let ut=Ot.attributes.position;for(let vt=0;vt<ut.count;vt++){let kt=ut.getX(vt)+-550+550,Kt=-ut.getZ(vt)+-430+1100/2,P=U(kt,Kt,-.25);ut.setXYZ(vt,P.x,P.y,P.z)}Ot.computeVertexNormals(),e(Ot,new Ke({map:Ut,roughness:1}),!1)}{let rt=B.map(L=>[U(L.x,L.y,.02),L.r*.97,1,L.q*.97,L.t]),ft=new ls(1,28);ft.rotateX(-Math.PI/2),c(ft,n("#56696b",{roughness:.12,metalness:.55}),rt)}{let ft=4.452173913043478,L=r(1024,1024,(H,Et)=>{let Nt=(Ft,_t)=>[(Ft+115)*ft,Et-(_t+34)*ft],se=(Ft,_t,zt,Vt)=>{H.beginPath(),H.arc(...Nt(Ft,_t),zt*ft,0,7),H.fillStyle=Vt,H.fill()},ie=(Ft,_t,zt)=>{H.strokeStyle=_t,H.lineWidth=zt*ft,H.lineCap=H.lineJoin="round",H.beginPath(),Ft.forEach((Vt,re)=>H[re?"lineTo":"moveTo"](...Nt(...Vt))),H.stroke()},dt="#a08c6e",Pt="#5b7932",he=11,G=()=>(he=he*16807%2147483647)/2147483647;H.clearRect(0,0,Et,Et),H.save(),H.beginPath();for(let[Ft,_t]of[[0,-6],[104,98],[104,180],[-104,180],[-104,98]].entries())H[Ft?"lineTo":"moveTo"](...Nt(..._t));H.closePath(),H.clip(),se(0,60.5,91,dt),H.restore(),se(0,0,13,dt),H.save(),H.beginPath();for(let[Ft,_t]of[[0,5],[63.6-5,63.6],[0,2*63.6-5],[5-63.6,63.6]].entries())H[Ft?"lineTo":"moveTo"](...Nt(..._t));H.closePath(),H.fillStyle=Pt,H.fill(),H.clip();for(let Ft of[[0,0],[63.6,63.6],[0,2*63.6],[-63.6,63.6]])se(...Ft,13,dt);H.restore(),se(0,60.5,9,dt),H.globalCompositeOperation="source-atop";for(let Ft=0;Ft<15e3;Ft++)H.fillStyle=["#c0ad8c","#7f6d52","#6f8a40","#4d6a2c"][Ft%4],H.globalAlpha=.1+G()*.16,H.fillRect(G()*Et,G()*Et,1+G()*4,1+G()*3);H.globalAlpha=1,H.globalCompositeOperation="source-over";for(let Ft of[-1,1])ie([[Ft*4.5,4.5],[Ft*90,90]],"#f4f1e6",.6),H.strokeStyle="#f4f1e6",H.lineWidth=.4*ft,H.strokeRect(...Nt(Ft>0?1.4:-5.4,3),4*ft,6*ft)});L.anisotropy=8;let Ut=(H,Et,Nt)=>In(...C(H,Et),Nt),At=e(s([[Ut(-115,-34,-.12),Ut(115,-34,-.12),Ut(115,196,-.12),Ut(-115,196,-.12)]],()=>[0,0,1,1]),new Ke({map:L,roughness:1,transparent:!0,side:Pe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),!1);At.renderOrder=-1;let Ot=n("#f6f4ee"),ut=(H,Et)=>-Math.atan2(Et.z-H.z,Et.x-H.x),vt=ut(Ut(0,0,0),Ut(9,9,0));for(let H of[[63.6,63.6],[0,127.3],[-63.6,63.6]])h(Ut(...H,.1),1.4,.3,1.4,vt,Ot);h(Ut(0,.7,-.02),1.4,.1,1.4,vt-Math.PI/4,Ot),h(Ut(0,60.5,.35),2,.12,.5,vt-Math.PI/4,Ot);let kt=n("#c9c6bd"),Kt=n("#8f7a5c"),P=[],S=(H,Et,Nt,se)=>Ut(H*(Et+Nt)*Kn,(Et-Nt)*Kn,se);for(let H of[-1,1]){let Et=ut(S(H,0,0,0),S(H,9,0,0));h(S(H,54,29,0),33,.5,8,Et,kt),h(S(H,54,31,1.75),27,.2,1.3,Et,Kt),h(S(H,54,31.8,2.75),27,.8,.16,Et,Kt);for(let Nt of[-12,-4,4,12])P.push([S(H,54+Nt,31.2,1.1),.2,1.6,1,Et])}c(g,d,P),u([[-19,3],[-9,-14],[9,-14],[19,3]].map(H=>Ut(...H,0)),14,d,.2);for(let H of Q)u(H.map(Et=>In(...Et)),6,d,.32)}u(T(Qn+.3).map(rt=>In(...rt)),4,d,.17);let I=(rt,ft)=>rt>0?28-(ft-1)*.015:25.4-(ft-1)*.1;for(let[rt,ft,L]of[[1,21,45],[-1,24,48]]){let Ut=At=>l(rt,At,I(rt,At));u([In(...t(Qn+.3,45*rt)),Ut(Qn),Ut(L)],4,d,.17),u([Ut(ft),Ut(6)],5,d,.17)}c(new ke(1,1,1,8),n("#f0eee4",{emissive:"#55534c",emissiveIntensity:.4}),[-1,1].map(rt=>[In(...t(Qn+.6,45*rt),9),.2,18,.2]));{let rt=["#f1efe6","#d79a2b","#f1efe6","#2f55a5","#b33a30","#e9e2c8","#2c6a45","#f1efe6","#d9b23c"],ft=rt.map(()=>[]),L=96;rt.forEach((Ut,At)=>{L+=9.6;let Ot=I(-1,L)-.35,ut=l(-1,L,Ot,2.1);h(ut,8,3.1,.18,Math.PI*.75,n(Ut,{roughness:.6}),!1);for(let vt=0;vt<2;vt++)ft[At].push([l(-1,L,Ot-.13,2.6-vt*.95),vt?4.2:6,.34,.06,Math.PI*.75])}),c(g,n("#39424d"),ft.filter((Ut,At)=>["#f1efe6","#e9e2c8","#d9b23c","#d79a2b"].includes(rt[At])).flat()),c(g,n("#efece0"),ft.filter((Ut,At)=>["#2f55a5","#b33a30","#2c6a45"].includes(rt[At])).flat())}{let ft=[[-26.4*Kn,-24.4*Kn],[-10.5,-22.8],[.5,-25.2],[11.5,-24],[29*Kn,-27*Kn]],L=14,Ut=(Ot,ut,vt,kt=0)=>In(Un(ft[Ot][0],ft[Ot+1][0],ut),Un(ft[Ot][1],ft[Ot+1][1],ut)+kt,vt),At=[];u(ft.map(Ot=>In(...Ot)),L,d,.2),u(ft.map(Ot=>In(Ot[0],Ot[1])),7,d,.14);for(let Ot=0;Ot<4;Ot++){At.push([Ut(Ot,0,L),Ut(Ot,1,L),Ut(Ot,1,L+3.2,3.6),Ut(Ot,0,L+3.2,3.6)]);let ut=Ut(Ot,0,.75,.15),vt=Ut(Ot,1,.75,.15),kt=ut.clone().lerp(vt,.5);h(kt,ut.distanceTo(vt),1.5,.2,-Math.atan2(vt.z-ut.z,vt.x-ut.x),n("#7d8a78"))}e(s(At,()=>[0,0,4,1.6]),f,!1,!1)}let w=(()=>{let rt=r(256,64,(ft,L,Ut)=>{ft.fillStyle="#c3c7c4",ft.fillRect(0,0,L,Ut);for(let At=0;At<L;At+=8)ft.fillStyle="rgba(255,255,255,.35)",ft.fillRect(At,0,2,Ut),ft.fillStyle="rgba(40,48,50,.28)",ft.fillRect(At+4,0,2,Ut);for(let At=0;At<26;At++)ft.fillStyle=`rgba(120,84,52,${o()*.16})`,ft.fillRect(o()*L,o()*Ut,6+o()*22,2+o()*5)});return rt.wrapS=Rn,new Ke({map:rt,side:Pe,roughness:.55,metalness:.35})})();for(let[rt,ft,L,Ut]of[[1,21,45,27.4],[-1,24,48,21.6]]){let At=Ut+8.6,Ot=Math.PI/2-rt*Math.PI/4,ut=(Et,Nt,se)=>l(rt,Et,Nt,se),vt=(Et,Nt,se,ie,dt,Pt)=>[ut(Et,se,dt),ut(Nt,ie,dt),ut(Nt,ie,Pt),ut(Et,se,Pt)],kt=L-ft,Kt=(ft+L)/2;e(s([vt(ft,L,At,At,0,6.9)],()=>[0,0,kt/3,2.3]),f,!1,!1),e(s([vt(ft,ft,Ut,At,0,7.4),vt(L,L,Ut,At,0,7.4)],()=>[0,0,2.9,2.4]),f,!1,!1),e(s([vt(ft,L-5,Ut,Ut,0,6),vt(ft,L,Ut,Ut,6,7.7)],Et=>Et?[0,0,kt/3,.55]:[0,0,kt/3-1.2,2]),f,!1,!1);let P=[],S=4;for(let Et=0;Et<=S;Et++)for(let[Nt,se]of[[Ut,7.8],[At,7]])P.push([ut(Et===3&&Nt===Ut?L-5:Un(ft,L,Et/S),Nt,se/2),.16,se,.16]);c(new ke(1,1,1,7),d,P),c(g,d,[[ut(Kt,Ut,6),kt,.16,.16,Ot],[ut(Kt,Ut,7.7),kt,.18,.18,Ot],[ut(Kt,At,6.95),kt,.18,.18,Ot],[ut(Kt,At,3.4),kt,.13,.13,Ot],[ut(ft,(Ut+At)/2,3.4),.13,.13,8.6,Ot],[ut(L,(Ut+At)/2,3.4),.13,.13,8.6,Ot]]),e(s([[ut(ft-.9,Ut-1.4,8.15),ut(L+.9,Ut-1.4,8.15),ut(L+.9,At+.9,6.95),ut(ft-.9,At+.9,6.95)]],()=>[0,0,3,1]),w,!0),c(g,n("#9aa09e"),[[ut(Kt,Ut-1.4,8.05),kt+1.8,.3,.12,Ot]]),h(ut(Kt,At-1.5,1.65),kt-2,.22,1.15,Ot,n("#8c7458")),c(g,d,[-.4,-.13,.13,.4].map(Et=>[ut(Kt+Et*(kt-2),At-1.5,.8),.2,1.6,.9,Ot])),h(ut(Kt,(Ut+At)/2,.06),kt,.12,8.6,Ot,n("#aaa79d"),!1);let H=e(new ke(.75,.75,1.7,14),n("#e4631f",{roughness:.45}),!0);H.position.copy(ut(ft+2,At-1.4,2.65)),e(new ke(.8,.8,.25,14),n("#f2f2ee"),!1).position.copy(H.position).setY(3.6);for(let Et=0;Et<6;Et++){let Nt=e(new ke(.09,.12,2.6,6),n(["#b9bec2","#2c3f86","#8f2a2a"][Et%3],{metalness:.5,roughness:.35}),!1);Nt.position.copy(ut(ft+1+Et*.5,Ut+.35,1.3)),Nt.rotation.z=.12*rt}}{let At=_t=>(_t&&m.push(_t),_t),Ot=(_t,zt,Vt,re,ye,ne,Oe)=>At(h(In(_t,zt,Vt),re,ye,ne,0,Oe)),ut=(_t,zt,Vt)=>In(-1+_t,-36+zt,Vt),vt=D("#f1f1ec",{roughness:.6}),kt=n("#4f6fae",{roughness:.8}),Kt=n("#8a7660"),P=(()=>{let _t=r(256,256,(zt,Vt,re)=>{zt.fillStyle="#2c3a72",zt.fillRect(0,0,Vt,re);for(let ye=0;ye<re;ye+=16)zt.fillStyle="rgba(0,0,12,.4)",zt.fillRect(0,ye,Vt,2.6),zt.fillStyle="rgba(255,255,255,.06)",zt.fillRect(0,ye+3,Vt,3)});return new Ke({map:_t,roughness:.75,side:Pe})})();Ot(-1,-36,.5,20,1,11,n("#8b8a86")),Ot(-1,-36,4.4,19,7.4,6.4,kt),Ot(-1,-36,8.2,19.5,.4,10.7,n("#1c2446"));let S=(_t,zt,Vt,re,ye,ne)=>{let Oe=(Ce,Te,We)=>{let mn=e(Ce,n(Te),!0);mn.position.copy(ut(_t,zt,We)),At(mn)};Oe(new ke(.62,.78,1.9,12),re,Vt),Oe(new xn(.52,14,10),ye,Vt+1.45),Oe(new xn(.56,14,8,0,6.3,0,1.45),ne,Vt+1.55)};for(let _t of[1,-1]){let zt=(Vt,re,ye)=>ut(_t*Vt,_t*re,ye);for(let Vt of[-1,1])Ot(-1+Vt*7.2,-36+_t*5.2-_t*1,4.4,4.6,7.4,2,kt);Ot(-1,-36+_t*5.2-_t*1,1.95,10,2.5,2,kt),Ot(-1,-36+_t*5.2-_t*1,7.5,10,1.2,2,kt),Ot(-1,-36+_t*5.2-_t*1.85,5,9.8,3.8,.1,new Qe({color:"#c99a5a"}));{let Vt=["#d8412f","#f0c43a","#3a6fc0","#e8e4d6","#4d9a4f","#e07b2c"],re=Vt.map(()=>[]);for(let ye of[4.4,5.9]){Ot(-1,-36+_t*5.2-_t*1.6,ye-.1,9.6,.12,.5,n("#7a5a38"));for(let ne=-4.5;ne<=4.5;ne+=.62)re[Math.floor(o()*6)].push([zt(ne,5.2-1.55,ye+.42),.46,.7+o()*.25,.3])}re.forEach((ye,ne)=>At(c(g,new Qe({color:new ze(Vt[ne]).multiplyScalar(.75)}),ye)))}Ot(-1,-36+_t*5.2+_t*.5,3.25,11,.25,2,n("#d9d4c4")),At(e(s([[zt(-5,5.2+.1,6.95),zt(5,5.2+.1,6.95),zt(5,5.2+3.6,7.7),zt(-5,5.2+3.6,7.7)]]),D("#5b7cbc"),!0)),Ot(-1,-36+_t*5.2+_t*.15,5,.001,.001,.001,vt);for(let Vt of[-1,1])Ot(-1+Vt*5.1,-36+_t*5.2+_t*.05,5,.3,4,.2,vt);Ot(-1,-36+_t*5.2+_t*.05,7,10.4,.3,.2,vt),S(_t*2.2,_t*(5.2-.9),4.2,_t>0?"#3c6e47":"#e9e6dc","#c08a66",_t>0?"#3c6e47":"#b3262c")}{let _t=(Vt,re,ye)=>ut(-Vt,-re,ye),zt=r(256,256,(Vt,re,ye)=>{Vt.fillStyle="#f3f0e4",Vt.fillRect(0,0,re,ye),Vt.fillStyle="#2c3a72",Vt.fillRect(20,16,re-40,30),Vt.fillStyle="#55585c";for(let ne=0;ne<7;ne++)Vt.fillRect(24,66+ne*26,90+o()*46,9),Vt.fillRect(200,66+ne*26,34,9)});At(e(s([[_t(-8.9,5.2+.1,2.8),_t(-5.9,5.2+.1,2.8),_t(-5.9,5.2+.1,6.4),_t(-8.9,5.2+.1,6.4)]]),new Ke({map:zt}),!1))}let H=8.3,Et=19,Nt=17.4,se=[[ut(-9.6,5.2,H),ut(9.6,5.2,H),ut(9.6,5.2,Et),ut(-9.6,5.2,Et)],[ut(9.6,-5.2,H),ut(-9.6,-5.2,H),ut(-9.6,-5.2,Nt),ut(9.6,-5.2,Nt)],...[-1,1].map(_t=>[ut(_t*9.6,-5.2,H),ut(_t*9.6,5.2,H),ut(_t*9.6,5.2,Et),ut(_t*9.6,-5.2,Nt)])];At(e(s(se,_t=>_t<2?[0,0,1.4,1]:[0,0,.8,1]),P,!0));let ie=(_t,zt,Vt)=>ut(_t,zt,Vt+(zt+5.2)/(2*5.2)*(Et-Nt)+Nt),dt=9.6+.9,Pt=5.2+1.4,Qt=-5.2-3.4;At(e(s([[ie(-dt,Pt,.95),ie(dt,Pt,.95),ie(dt,Qt,.95),ie(-dt,Qt,.95)]]),D("#4a4d50"),!0)),At(e(s([[ie(-dt,Pt,-.35),ie(dt,Pt,-.35),ie(dt,Pt,.95),ie(-dt,Pt,.95)],[ie(-dt,Qt,-.1),ie(dt,Qt,-.1),ie(dt,Qt,.95),ie(-dt,Qt,.95)],...[-1,1].map(_t=>[ie(_t*dt,Qt,-.1),ie(_t*dt,Pt,-.35),ie(_t*dt,Pt,.95),ie(_t*dt,Qt,.95)]),[ie(-dt,Pt,-.1),ie(dt,Pt,-.1),ie(dt,Qt,-.1),ie(-dt,Qt,-.1)]]),vt,!0));{let _t=r(1024,200,(zt,Vt,re)=>{zt.fillStyle="#f6f4ec",zt.fillRect(0,0,Vt,re),zt.strokeStyle="#b3262c",zt.lineWidth=10,zt.strokeRect(14,14,Vt-28,re-28),zt.textAlign="center",zt.textBaseline="middle",zt.fillStyle="#1f2f78",zt.font="bold 104px Arial,sans-serif",zt.fillText("1995 DISTRICT 3 CHAMPS",Vt/2,re/2+5,Vt-92)});_t.anisotropy=16,Ot(-1,-36+5.2+.3,10.75,14.6,2.95,.2,vt),At(e(s([[ut(-7.2,5.2+.42,9.35),ut(7.2,5.2+.42,9.35),ut(7.2,5.2+.42,12.15),ut(-7.2,5.2+.42,12.15)]],()=>[1,0,0,1]),new Qe({map:_t,side:Pe,color:"#e4e4e0"}),!1))}for(let _t of[-1,1])Ot(-1+_t*3.75,-36+5.2+.1,15.4,6.6,4.2,.2,n("#141a26")),At(e(s([[ut(_t*3.75-3.3,5.2+.2,17.5),ut(_t*3.75+3.3,5.2+.2,17.5),ut(_t*3.75+3.3,5.2+3,18.3),ut(_t*3.75-3.3,5.2+3,18.3)]]),D("#24305f"),!0)),Ot(-1+_t*7.15,-36+5.2+.2,15.4,.25,4.5,.3,vt),Ot(-1+_t*9.45,-36+5.2+.1,13.6,.3,10.4,.3,vt),Ot(-1+_t*3.75,-36+5.2+.22,13.2,6.8,.25,.5,vt);Ot(-1,-36+5.2+.22,15.4,.55,4.8,.35,vt);for(let[_t,zt,Vt]of[[-4.9,"#d9d3c2","#c98f6b"],[2.7,"#a83232","#8d5a3c"]])S(_t,5.2+.3,14.3,zt,Vt,"#24335f"),Ot(-1+_t+.95,-36+5.2+.55,13.9,.1,1.1,.1,n("#1c1f24")),Ot(-1+_t+.95,-36+5.2+.55,14.5,.3,.34,.3,n("#1c1f24"));let he=-9.6-2.7,G=[],Ft=(_t,zt,Vt,re,ye,ne)=>G.push([ut(_t,zt,Vt),re,ye,ne,0]);Ft(he,2.2,8.4,5.2,.35,6.2);for(let _t of[he-2.4,he+2.4])for(let zt of[5,-.7])Ft(_t,zt,4.2,.4,8.4,.4);for(let[_t,zt,Vt,re]of[[he,5.1,5.2,.25],[he-2.5,2.2,.25,6]]){Ft(_t,zt,11.7,Vt,.3,re),Ft(_t,zt,9.2,Vt,.2,re);for(let ye=0;ye<=8;ye++)Ft(_t+(Vt>1?(ye/8-.5)*Vt:0),zt+(re>1?(ye/8-.5)*re:0),10.2,.16,3,.16)}for(let _t=0;_t<11;_t++){let zt=-1-_t*.98,Vt=8.4-(_t+1)*.7636;Ft(he,zt,Vt+.1,4.2,.2,1.1),Ft(he-2.2,zt,Vt+1.75,.16,3.4,.16),Ft(he+2.2,zt,Vt+1.75,.16,3.4,.16)}At(c(g,Kt,G))}let F=(rt,ft,L,Ut,At="#a08c70")=>{let Ot=[],ut=[];for(let vt=0;vt<6;vt++){Ot.push([rt(0,vt*2.3,1.2+vt*1.2),L,.25,1.3,ft],[rt(0,vt*2.3-1.15,.55+vt*1.2),L,.2,.9,ft]);for(let kt of[-L/2+.4,0,L/2-.4]){let Kt=1.2+vt*1.2;ut.push([rt(kt,vt*2.3,Kt/2),.22,Kt,.22,ft])}for(let kt=1.2-L/2;kt<L/2;kt+=2.1)o()<Ut&&a.push(rt(kt,vt*2.3,1.3+vt*1.2))}c(g,n(At,At[1]==="b"?{metalness:.4,roughness:.4}:{}),Ot),c(g,n("#6f7678",{metalness:.3}),ut)};for(let[rt,ft,L]of[[-19,26,.62]])F((Ut,At,Ot)=>{let[ut,vt]=t(Qn+9+At,rt);return In(ut+Ut*Math.cos(rt*bi),vt-Ut*Math.sin(rt*bi),Ot)},-rt*bi,ft,L,"#b9bec2");for(let rt=84;rt<150;rt+=6+o()*9)a.push(l(1,rt,I(1,rt)+3+o()*3));for(let rt=80;rt<175;rt+=7+o()*10)a.push(l(-1,rt,I(-1,rt)+3+o()*2));for(let rt of[-9,-7.6,-3,1.2,2.4,-31,-32.5])a.push(In(...t(Qn+4+o()*3,rt)));for(let[rt,ft]of[[-4.2,-45.2],[.6,-44.8],[2.4,-48.6],[6.5,-50.4],[-1.5,-49.5]])a.push(In(rt,ft));{let[rt,ft]=t(Qn+15,4),L=[];for(let Ut=0;Ut<16;Ut++){let At=Ut/16*6.283;L.push([In(rt+Math.cos(At)*9,ft+Math.sin(At)*7,.5),2.6,1.8,2,o()*3])}c(new Li(.6,0),n("#8b8984",{flatShading:!0}),L),c(new vs(1,1),n("#3c5a2e",{flatShading:!0}),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([Ut,At,Ot])=>[In(rt+Ut,ft+At,Ot*.6),Ot,Ot,Ot]))}b(...t(Qn+7,1),32);{let rt=n("#20272e",{roughness:.25,metalness:.4}),ft=n("#17181a"),L=[],Ut=[],At=(ut,vt,kt,Kt,P)=>[...K(ut,vt),kt,Kt,P],Ot=(ut,vt,kt,Kt)=>[...t(Qn+20,ut),vt,kt,Math.PI-ut*bi+Kt];for(let[ut,vt,kt,Kt,P]of[Ot(-4.4,"#8f2f2c",0,.06),Ot(-7.3,"#d9dad6",1,-.05),Ot(-11.4,"#2f4f7d",0,.1),Ot(-27.2,"#9aa3a3",1,-.08),Ot(-30.2,"#5f4a34",2,.07),At(243,-196,"#7c2430",0,.86),At(243,-208,"#c8bfa6",1,.74),At(242,-232,"#2d5a47",2,.8),At(243,-243,"#3b4a66",0,.7),At(243,-268,"#b8bcc0",0,.83),At(118,-310,"#6d2f3a",1,-.7),At(131,-309,"#41618c",0,-.86),At(168,-310,"#d6d2c4",2,-.76),At(204,-311,"#7a6a50",0,-.82),At(216,-310,"#2c2f35",1,-.72)]){let S=(Pt,Qt,he,G,Ft,_t,zt)=>h(In(ut+Pt*Math.cos(P)-Qt*Math.sin(-P)*-1,vt+Pt*Math.sin(-P)*-1*-1+Qt*Math.cos(P),he),G,Ft,_t,P,zt),H=n(kt,{roughness:.35,metalness:.25}),[Et,Nt,se,ie,dt]=[[15.4,1.7,7.4,-.7,1.9],[15.8,1.9,10.4,-2.4,1.9],[15.6,2.9,12.4,-1.2,2.3]][Kt];S(0,0,1+dt/2,5.6,dt,Et,H),S(0,ie,1+dt+Nt/2,5,Nt,se,rt),S(0,ie,1+dt+Nt,4.9,.22,se-(Kt?.7:2.2),H);for(let Pt of[-1,1])for(let Qt of[-Et*.31,Et*.31]){let he=In(ut+Pt*2.6*Math.cos(P)+Qt*Math.sin(-P),vt+Pt*2.6*Math.sin(P)+Qt*Math.cos(P),1.05);L.push([he,.5,2.1,2.1,P])}}c(g,ft,L)}let V=r(256,512,(rt,ft,L)=>{rt.clearRect(0,0,ft,L);let Ut=(At,Ot,ut,vt,kt,Kt)=>{let P=At+Math.sin(ut)*vt,S=Ot-Math.cos(ut)*vt;rt.strokeStyle=Kt>2?"#a7a096":"#8d867c",rt.lineWidth=Math.max(1.6,kt),rt.lineCap="round",rt.beginPath(),rt.moveTo(At,Ot),rt.lineTo(P,S),rt.stroke(),Kt&&(Ut(P,S,ut*.5+(o()-.5)*.4,vt*.74,kt*.66,Kt-1),o()<.85&&Ut(Un(At,P,.7),Un(Ot,S,.7),ut+(o()<.5?-1:1)*(.8+o()*.5),vt*.42,kt*.4,Kt>2?1:0))};Ut(ft/2,L,0,L*.3,13,4)}),ht=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],at=["#12221a","#1a3023","#24402c","#315538","#42684a"],nt=new Cn(1,1).rotateX(-Math.PI/2),yt=(rt,ft)=>new Qe({map:rt,alphaTest:.4,side:Pe,color:ft}),et=[Ys(r,o,ht),Ys(r,o,at,.5)],pt=[zr(r,o,0),zr(r,o,1),zr(r,o,2),qs(r,o,1),qs(r,o,0),V,qs(r,o,1)].map((rt,ft)=>({l:[],up:ft<3?.6:.5,top:ft===5?null:yt(et[ft<3?0:1],"#d6dccd"),m:yt(rt,ft===5?"#cfccc4":ft>2?"#d3dcd2":"#dadfcf")})),J=(rt,ft,L,Ut)=>[[0,0],[Ut,0],[-Ut,0],[0,Ut],[0,-Ut]].some(([At,Ot])=>Zo(rt,ft+At,L+Ot)),Dt=(rt,ft,L=1)=>B.some(Ut=>Math.hypot(rt-Ut.x,ft-Ut.y)<Ut.r*L),wt=(rt,ft,L)=>tt.slice(0,-1).some((Ut,At)=>{let Ot=tt[At+1],ut=Cs(((rt-Ut[0])*(Ot[0]-Ut[0])+(ft-Ut[1])*(Ot[1]-Ut[1]))/((Ot[0]-Ut[0])**2+(Ot[1]-Ut[1])**2),0,1);return Math.hypot(rt-Un(Ut[0],Ot[0],ut),ft-Un(Ut[1],Ot[1],ut))<L}),Xt=(rt,ft)=>{let L=Math.hypot(rt,ft),Ut=Math.atan2(rt,ft)/bi,At=p(1,rt,ft),Ot=M(1,rt,ft),ut=p(-1,rt,ft),vt=M(-1,rt,ft);return L<47||Math.abs(Ut)<=45&&L<Qn+(Ut>6?27:Ut<-30?13:15)||Ot>-3&&At>-40&&At<Qn+12&&Ot<(At<60?35:At<84?46:58)||vt>-3&&ut>-34&&ut<Qn+8&&vt<(ut>40&&ut<86?40:27)||J(xt,rt,ft,8)||st.some((kt,Kt)=>Kt&&Math.hypot(rt-Un(kt[0],st[Kt-1][0],.5),ft-Un(kt[1],st[Kt-1][1],.5))<36)||J(It,rt,ft,4)||J(gt,rt,ft,3)||wt(rt,ft,17)?!0:Math.abs(rt)<22&&ft<-26&&ft>-52},Yt=(rt,ft,L,Ut)=>{let At=L*[.76,.72,.7,.48,.45,.5,.54][Ut];pt[Ut].l.push([U(rt,ft,-.6),At,L,At,o()*6])};for(let rt=-480;rt<470;rt+=12)for(let ft=-400;ft<500;ft+=12){let L=rt+o()*10,Ut=ft+o()*10;if(Math.hypot(L,Ut-60)>440||Xt(L,Ut))continue;let At=M(-1,L,Ut),Ot=p(-1,L,Ut),ut=At>86&&At<235&&Ot>-40&&Ot<215,vt=[[26,0],[-26,0],[0,26],[0,-26]].some(([P,S])=>Xt(L+P,Ut+S));if(Dt(L,Ut,1.12)||o()>(vt?.98:ut?.5:.6))continue;if(ut&&o()<.3){Yt(L,Ut,26+o()*22,5);continue}let kt=Math.sin(L*.021+1.3)+Math.cos(Ut*.026-.4),Kt=o()<Cs(.58+kt*.24,.22,.9);Yt(L,Ut,(Kt?84:58)*(.76+o()*.42)*(ut?.74:1),Kt?[3,4,6][Math.floor(o()*3)]:Math.floor(o()*3))}{let rt=77,ft=()=>(rt=rt*16807%2147483647)/2147483647;for(let L=-8;L>-190;L-=13)for(let Ut=-14;Ut<175;Ut+=13){let At=L-ft()*9,Ot=Ut+ft()*9,ut=(-At-Ot)*Kn,vt=(Ot-At)*Kn,[kt,Kt]=C(At,Ot);if(ut<(vt<92?46:24)||[[6,0],[-6,0],[0,6],[0,-6]].some(([Nt,se])=>!Zo(Ht,kt+Nt,Kt+se))||ft()>.8)continue;let P=ft()<.7,S=(P?66:50)*(.74+ft()*.44),H=P?[3,4,6][Math.floor(ft()*3)]:Math.floor(ft()*3),Et=S*[.76,.72,.7,.48,.45,.5,.54][H];pt[H].l.push([In(kt,Kt,-.6),Et,S,Et,ft()*6])}}let te=Fh([[In(0,-106,47),In(0,66)],[In(0,-62,31),In(0,105)]],Qn);for(let rt of pt){rt.l.sort((L,Ut)=>L[0].lengthSq()-Ut[0].lengthSq());let ft=te(rt.l);for(let[L,Ut,At]of[[R,rt.m,rt.l],...rt.top?[[nt,rt.top,rt.l.map(([Ot,ut,vt,kt,Kt])=>[Ot.clone().setY(Ot.y+vt*rt.up),ut*.96,1,kt*.96,Kt])]]:[]]){let Ot=c(L,Ut,At);Ot&&(Ot.renderOrder=1,Ot.frustumCulled=!1,v.push({m:Ot,hide:L===nt?ut=>ut&&ut.E.y>95?ft(ut):At.map(()=>!0):ft,at:At.map(ut=>ut[0]),was:At.map((ut,vt)=>{let kt=new qe;return Ot.getMatrixAt(vt,kt),kt})}))}}{let rt=r(4096,256,(L,Ut,At)=>{L.clearRect(0,0,Ut,At);for(let[Ot,ut,vt]of[[120,.94,.42],[190,.74,.16]]){for(let kt=0;kt<Ot;kt++){let Kt=o()<.55?o()<.5?3:6:Math.floor(o()*3),P=Kt>2?.23:.37,S=At*ut*(Kt>2?.82:.62)*(.82+o()*.38),H=o()*Ut;L.drawImage(pt[Kt].m.map.image,H-S*P,At-S,S*P*2,S)}L.globalCompositeOperation="source-atop",L.fillStyle=`rgba(150,164,160,${vt})`,L.fillRect(0,0,Ut,At),L.globalCompositeOperation="source-over"}});rt.wrapS=Rn,rt.repeat.x=2;let ft=new Ue(new ke(470,470,82,72,1,!0),new Qe({map:rt,side:bn,transparent:!0,alphaTest:.3}));ft.position.copy(In(0,60,36)),i.add(ft)}{let rt=["#22331b","#314624","#425b2f","#55703b","#6a8649"],ft=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],L=(vt,kt,Kt)=>r(256,128,(P,S,H)=>{P.clearRect(0,0,S,H);for(let Et=0;Et<kt;Et++){let Nt=o()*2-1,se=S/2+Nt*S*.48,ie=H*(.06+.8*Math.abs(Nt)**2.6+.1*Math.sin(Nt*9+1)*(1-Nt*Nt)+o()*Kt),dt=Un(ie,H,o()),Pt=.86-(dt-ie)/(H-ie)*.8+(o()-.5)*.45;P.fillStyle=vt[Cs(Math.floor(Pt*5),0,4)],P.fillRect(se,dt,1.6+o()*3.4,1.4+o()*2.6)}}),Ut=r(256,256,(vt,kt,Kt)=>{vt.clearRect(0,0,kt,Kt);for(let P=0;P<90;P++){let S=kt*(.12+o()*.76),H=Kt*(.55+o()*.4),Et=(o()-.5)*26;vt.strokeStyle=["#5f7440","#76834a","#4c6032","#8a875a"][Math.floor(o()*4)],vt.lineWidth=1.4+o()*1.6,vt.beginPath(),vt.moveTo(S,Kt),vt.quadraticCurveTo(S+Et*.2,Kt-H*.6,S+Et,Kt-H),vt.stroke(),P%9===0&&(vt.strokeStyle="#5d4029",vt.lineWidth=6,vt.lineCap="round",vt.beginPath(),vt.moveTo(S+Et,Kt-H+4),vt.lineTo(S+Et*.94,Kt-H+28),vt.stroke())}}),At=[],Ot=[],ut=[];for(let vt=-330;vt<330;vt+=6)for(let kt=-230;kt<330;kt+=6){let Kt=vt+o()*6,P=kt+o()*6;if(Xt(Kt,P)||Dt(Kt,P,.95)||Math.hypot(Kt,P)<58)continue;let S=[[13,0],[-13,0],[0,13],[0,-13]].some(([Et,Nt])=>Xt(Kt+Et,P+Nt)),H=o();if(!(H>(S?.62:.3)))if(H>(S?.4:.1)){let Et=1.5+o()*1.1,Nt=5+o()*5;Ot.push([U(Kt,P,-.15),Nt,Et,Nt,o()*6])}else{let Et=2.6+o()*2.8,Nt=Et*(1.7+o()*.8);At.push([U(Kt,P,-.2),Nt,Et,Nt,o()*6])}}for(let vt of B)for(let kt=0;kt<13;kt++){let Kt=o()*6.283,P=.9+o()*.3,S=Math.cos(Kt)*vt.r*P,H=Math.sin(Kt)*vt.q*P*1.15,Et=3.4+o()*2;ut.push([U(vt.x+S*Math.cos(-vt.t)-H*Math.sin(-vt.t),vt.y+S*Math.sin(-vt.t)+H*Math.cos(-vt.t),-.2),Et,Et,Et,o()*6])}for(let vt of[At,Ot])for(let kt=vt.length;kt--;)Math.hypot(vt[kt][0].x-Z[0],-vt[kt][0].z-Z[1])<7+vt[kt][1]/2&&vt.splice(kt,1);for(let[vt,kt,Kt,P]of[[At,rt,2600,.1],[Ot,ft,1900,.3]]){c(R,yt(L(kt,Kt,P),"#d2d6c6"),vt);let S=yt(Ys(r,o,kt,.34),"#d2d6c6");c(nt,S,vt.flatMap(([H,Et,Nt,se,ie])=>[[H.clone().setY(H.y+Nt*.34),Et*1.04,1,se*1.04,ie],[H.clone().setY(H.y+Nt*.84),Et*.66,1,se*.66,ie+1]]))}c(R,yt(Ut,"#cfccba"),ut)}}function ld({poly:i,disc:t,F3:e,arcAt:n,g:s,P:r,k:o,pol:a,dirt:l}){let c="#4c6c2a",h=(f,d)=>{s.save(),i(f),s.clip(),d(),s.restore()},u=[[11.5,-23.7],[.5,-24.9],[-10.5,-22.5]];i([...n(-1),e(1,200,25),e(1,1,28),...u,e(-1,1,25.4),e(-1,200,5.5)],c),t(0,46,50,l);for(let f of[-1,1]){let d=f>0?27.6:21,g=f>0?47:50;i([e(f,0,-1),e(f,60,-1),e(f,68.5,2.2),e(f,66.6,4.2),e(f,g,d),e(f,0,f>0?28:25.2)],l)}h([e(1,40,0),e(1,40,28),e(1,1,28),...u,e(-1,1,25.4),e(-1,40,25),e(-1,40,0),[0,40]],()=>{t(0,0,13,l),t(0,-13,19.5,l)}),h([[0,0],a(60,45),[0,84.85],a(60,-45)],()=>{i([[0,3.1*Math.SQRT2],[(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2],[0,84.85-3.1*Math.SQRT2],[-(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2]],"#4f702c")});for(let f of[-1,1])i([e(f,17,6.2),e(f,17,12.2),e(f,50,12.2),e(f,50,6.2)],"#4d6e2b");for(let f of[a(60,45),[0,84.85],a(60,-45)])h(Array.from({length:72},(d,g)=>[Math.cos(g*5*bi)*50,46+Math.sin(g*5*bi)*50]),()=>h([e(1,-4,3.3),e(1,130,3.3),[0,180],e(-1,130,3.3),e(-1,-4,3.3)],()=>t(...f,11,l)));t(0,0,13,l),t(0,46,6.2,l)}var Vv=Math.PI/180,cd=Math.SQRT1_2,Se=2,pn=(i,t,e=0)=>new ot(i,e,-t),Cx=(i,t,e)=>Math.max(t,Math.min(e,i)),Oh=(i,t,e)=>i+(t-i)*e,Bh=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n},ac=.168*Se,$i=(i,t)=>{let e=(i-820)*ac,n=(t-500)*ac;return[e*-.2119+n*-.9773,e*-.9773+n*.2119]},hd=(i,t)=>[820+(i*-.2119+t*-.9773)/ac,500+(i*-.9773+t*.2119)/ac],jn=(i,t,e)=>[i*(t+e)*cd,(t-e)*cd],Vn={[-1]:22,1:20},kh=[[17,-29],[-17,-30]],zh=[[620,40],[1320,350],[1300,655],[1140,655],[1120,965],[1240,975],[1400,1400],[1265,1490],[580,1025],[935,570],[910,440],[500,225]].map(i=>$i(...i));function ud({poly:i,arcAt:t,disc:e,g:n,P:s,k:r,fence:o,pol:a}){let l=[jn(1,o(45),Vn[1]),jn(1,4,Vn[1]),...kh,jn(-1,4,Vn[-1]),jn(-1,o(-45),Vn[-1])];i([...t(-1.5),...l],"#a19c90"),n.save(),i([...t(-1.5),...l]),n.clip();let c=7,h=()=>(c=c*16807%2147483647)/2147483647;for(let u=0;u<60;u++){let[f,d]=a(h()*200,h()*100-50),g=(12+h()*34)*r,[M,p]=s(f,d),m=n.createRadialGradient(M,p,0,M,p,g),v=u%2?"120,112,98":"190,186,176";m.addColorStop(0,`rgba(${v},.2)`),m.addColorStop(1,`rgba(${v},0)`),n.fillStyle=m,n.fillRect(M-g,p-g,g*2,g*2)}e(0,0,13,"#aaa396"),e(0,62,6,"#aca598");for(let u of[a(100,45),[0,141.4],a(100,-45)])e(...u,7,"#aaa396");n.restore(),n.strokeStyle="#f4f1e8",n.lineWidth=Math.max(2.8,.5*r);for(let u of[-1,1])n.beginPath(),n.moveTo(...s(u*7.4,7.4)),n.lineTo(...s(...a(o(45*u),45*u))),n.stroke(),n.strokeRect(...s(u>0?2.1:-7.1,7),5*r,10.4*r)}function fd({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,fence:a,people:l,by:c,many:h,put:u,run:f,link:d,pipe:g,yellow:M,box:p,later:m,woods:v,cross:R}){let b=(tt,C={})=>n(tt,{side:Pe,...C}),D=Array.from({length:31},(tt,C)=>{let N=C*3-45;return t(a(N)+.4,N)}),E=[...D,jn(1,a(45),Vn[1]),jn(1,4,Vn[1]),...kh,jn(-1,4,Vn[-1]),jn(-1,a(-45),Vn[-1])];{let Z=r(2048,2048,(T,I)=>{let w=I/1100,F=(pt,J)=>[(pt- -550)*w,I-(J- -560)*w],V=(pt,J,Dt=0)=>{if(T.beginPath(),pt.forEach((wt,Xt)=>T[Xt?"lineTo":"moveTo"](...F(...wt))),T.closePath(),T.fillStyle=J,T.fill(),Dt){T.strokeStyle=J,T.lineJoin="round";for(let[wt,Xt]of[[1,.5],[2,.25]])T.globalAlpha=Xt,T.lineWidth=Dt*wt*w,T.stroke();T.globalAlpha=1}},ht=(pt,J,Dt,wt,Xt)=>{let Yt=wt.map(At=>At[0]),te=wt.map(At=>At[1]),rt=Math.min(...Yt),ft=Math.max(...Yt),L=Math.min(...te),Ut=Math.max(...te);for(let At=0;At<pt;At++){let Ot=Oh(rt,ft,o()),ut=Oh(L,Ut,o());if(!Bh(wt,Ot,ut))continue;let[vt,kt]=F(Ot,ut);T.globalAlpha=Dt*(.4+o()*.6),T.fillStyle=J[Math.floor(o()*J.length)],T.fillRect(vt,kt,(.6+o()*Xt)*w,(.6+o()*Xt*.7)*w)}T.globalAlpha=1},at=[[-550,-560],[550,-560],[550,540],[-550,540]],nt=[[700,-900],[2600,-900],[2600,640],[1330,640],[1330,340],[640,20]].map(pt=>$i(...pt)),yt=[[1322,600],[2700,560],[2700,2600],[1700,1750],[1480,1500],[1340,1e3]].map(pt=>$i(...pt)),et=[[355,-10],[560,-10],[640,70],[500,225],[395,120],[200,-420],[360,-470]].map(pt=>$i(...pt));V(at,"#544a30"),ht(46e3,["#6a5a38","#3f3a22","#4d5a2c","#7a6540","#5d6a34"],.6,at,4),V(nt,"#56692f",6),ht(9e3,["#6b7c3a","#475a27","#7d7a48"],.4,nt,3),V(yt,"#527030",5),ht(8e3,["#648540","#456127"],.35,yt,3),V([[430,960],[600,1010],[640,1180],[560,1340],[480,1250],[440,1080]].map(pt=>$i(...pt)),"#b0a384",6),V([...E.map(([pt,J])=>[pt*1.07,J*1.07+3])],"#9a906f",5),V(et,"#7d7a72",4),V(zh,"#958d7e",4),ht(12e3,["#bdb6a8","#6d6557","#847b6b","#a8a091"],.5,zh,1.8)});Z.anisotropy=8;let Q=new Cn(1100,1100);Q.rotateX(-Math.PI/2),e(Q,new Ke({map:Z,roughness:1}),!1).position.copy(pn(-550+1100/2,-560+1100/2,-.25))}f(D.map(tt=>pn(...tt)),4*Se,g,.3),f([pn(...D.at(-1)),pn(...jn(1,a(45),Vn[1])),pn(...jn(1,34,Vn[1]))],4*Se,M,.6),f([pn(...D[0]),pn(...jn(-1,a(-45),Vn[-1])),pn(...jn(-1,34,Vn[-1]))],4*Se,M,.6),f([jn(1,34,Vn[1]),jn(1,4,Vn[1]),...kh,jn(-1,4,Vn[-1]),jn(-1,34,Vn[-1])].map(tt=>pn(...tt)),8*Se,g,.3);let x=n("#8f7a5c");for(let tt of[-1,1]){let C=Math.PI/2-tt*Math.PI/4,N=Vn[tt]-4;u(c(tt,58,N,1.5*Se),14*Se,.16*Se,1.1*Se,C,x),u(c(tt,58,N+1.6,2.5*Se),14*Se,.9*Se,.14*Se,C,x),h(p,g,[-.42,0,.42].map(Z=>[c(tt,58+Z*14*Se,N,.75*Se),.16*Se,1.5*Se,.9*Se,C]))}{let N=(Z,Q,B)=>{e(Z,n(Q),!0).position.copy(pn(11,-10,B))};N(new ke(1.5,1.7,.4,5),"#1b1d21",.2),N(new ke(.22,.3,3.8,10),"#2b2e34",2.2),N(new xn(.32,12,10),"#fbfbf6",4.4)}{let tt=[],C=-Math.PI*.75,N=(Z,Q,B)=>c(-1,Z,Vn[-1]+10+Q,B);for(let Z=0;Z<3;Z++){tt.push([N(88,Z*4.6,(1.2+Z)*Se),14*Se,.16*Se,1*Se,C]);for(let Q=-12;Q<13;Q+=5)o()<.7&&l.push(N(88+Q,Z*4.6,(1.3+Z)*Se))}h(p,n("#b9bec2",{metalness:.4,roughness:.4}),tt);for(let[Z,Q,B]of[[828,716,"#2f62a8"],[800,742,"#2f62a8"],[625,925,"#dfe3e2"]]){let[T,I]=$i(Z,Q);u(pn(T,I,3.7*Se),3.8*Se,7.4*Se,3.8*Se,.7,n(B)),u(pn(T,I,7.7*Se),4*Se,.7*Se,4*Se,.7,n("#e9ecea"))}}{let[tt,C]=$i(1238,800),N=.21,Z=22*Se,Q=19*Se,B=n("#1f5a3a",{roughness:.8}),T=n("#eef0ea",{roughness:.6}),I=V=>(m.push(V),V);I(u(pn(tt,C,.15),34*Se,.3,44*Se,N,n("#a9a49a"),!1)),I(u(pn(tt,C,4.5*Se),Z,9*Se,Q,N,B)),I(u(pn(tt,C,9*Se),Z*1.1,.7*Se,Q*1.14,N,T));{let V=(nt,yt,et)=>pn(tt+nt*Math.cos(N)+yt*Math.sin(N),C-nt*Math.sin(N)*-1+yt*Math.cos(N),et),ht=Z*.56,at=Q*.58;I(e(s([[V(-ht,at,9.3*Se),V(ht,at,9.3*Se),V(ht,0,13*Se),V(-ht,0,13*Se)],[V(-ht,0,13*Se),V(ht,0,13*Se),V(ht,-at,9.3*Se),V(-ht,-at,9.3*Se)]]),b("#6f7376"),!0))}let[w,F]=$i(1178,800);I(u(pn(w,F,5.4*Se),10.4*Se,4.4*Se,.4,N,T)),I(u(pn(w,F,5.4*Se),9.4*Se,3.6*Se,.8,N,n("#e8c47a",{emissive:"#7a5a20",emissiveIntensity:.4})));for(let[V,ht]of[[1182,706],[1230,706],[1160,770],[1156,866],[1156,912],[1190,938],[1246,938]]){let[at,nt]=$i(V,ht);I(u(pn(at,nt,2.4*Se),6*Se,.2*Se,2.6*Se,o()*3,n("#2f5fb8"))),I(u(pn(at,nt,1.2*Se),5.4*Se,.2*Se,5*Se,o()*3,n("#2a55a6")))}}{let tt=n("#20272e",{roughness:.25,metalness:.4}),C=[];for(let[N,Z,Q,B,T]of[[1e3,590,.5,"#c9ccd0",0],[960,650,.5,"#7c2430",1],[905,720,.6,"#2b2e33",1],[720,985,.7,"#e9e9e4",0],[780,1070,2.3,"#36506e",1],[880,1140,2.3,"#a3a7aa",1],[1e3,1220,2.3,"#23262b",0],[860,250,2.6,"#5c6b52",1],[980,300,2.6,"#dfe0dc",1],[1110,380,2.6,"#8f2f2c",0]]){let[I,w]=$i(N,Z),F=n(B,{roughness:.35,metalness:.25}),V=(ht,at)=>pn(I-ht*Math.sin(Q),w+ht*Math.cos(Q),at);u(V(0,1.9*Se),6*Se,1.8*Se,15*Se,Q,F),u(V(-.8*Se,(T?3.9:3.5)*Se),5.3*Se,(T?2.2:1.5)*Se,(T?10:7.5)*Se,Q,tt),u(V(-.8*Se,(T?5.05:4.3)*Se),5.2*Se,.2*Se,(T?9.4:5.8)*Se,Q,F);for(let ht of[-1,1])for(let at of[-4.7,4.7]){let nt=V(at*Se,1.1*Se);nt.x+=ht*2.8*Se*Math.cos(Q),nt.z-=ht*2.8*Se*Math.sin(Q),C.push([nt,.5*Se,2.2*Se,2.2*Se,Q])}}h(p,n("#17181a"),C)}for(let tt=40;tt<170;tt+=14+o()*18)l.push(c(1,tt,Vn[1]+6+o()*6));for(let[tt,C]of[[-24,-44],[-9,-42],[8,-43],[30,-40]])l.push(pn(tt,C));let A=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],$=["#12221a","#1a3023","#24402c","#315538","#42684a"],U=new Cn(1,1).rotateX(-Math.PI/2),K=(tt,C)=>new Qe({map:tt,alphaTest:.4,side:Pe,color:C}),xt=[Ys(r,o,A),Ys(r,o,$,.5)],st=[.76,.72,.48,.45,.54],It=[zr(r,o,0),zr(r,o,2),qs(r,o,1),qs(r,o,0),qs(r,o,1)].map((tt,C)=>({l:[],up:C<2?.6:.5,top:K(xt[C<2?0:1],"#d6dccd"),m:K(tt,C>1?"#d3dcd2":"#dadfcf")})),lt=E.map(([tt,C])=>{let N=Math.hypot(tt,C)||1;return[tt+tt/N*9,C+C/N*9]}),St=(tt,C,N,Z)=>[[0,0],[Z,0],[-Z,0],[0,Z],[0,-Z]].some(([Q,B])=>Bh(tt,C+Q,N+B)),gt=(tt,C)=>{if(Bh(lt,tt,C)||St(zh,tt,C,10))return!0;let[N,Z]=hd(tt,C);return N>1130&&Z>330&&Z<1500||N>1300&&Z>-200||N>560&&N<1e3&&Z>420&&Z<1010&&tt<0||Z<240&&N>180+(Z+470)*.3&&N<420+(Z+470)*.42?!0:N>420&&N<660&&Z>940&&Z<1300};for(let tt=-520;tt<520;tt+=17)for(let C=-540;C<520;C+=17){let N=tt+o()*14,Z=C+o()*14;if(Math.hypot(N,Z-30)>500||gt(N,Z))continue;let[Q,B]=hd(N,Z),T=[[24,0],[-24,0],[0,24],[0,-24]].some(([at,nt])=>gt(N+at,Z+nt)),I=B<260&&Q>640;if(o()>(I?.28:T?.85:.6))continue;let w=o()<.6,F=(w?128:94)*(.76+o()*.46),V=w?2+Math.floor(o()*3):Math.floor(o()*2),ht=F*st[V];It[V].l.push([pn(N,Z,-1),ht,F,ht,o()*6])}let Ht=Fh([[pn(0,-106,47),pn(0,66)],[pn(0,-62,31),pn(0,105)]],200);for(let tt of It){tt.l.sort((N,Z)=>N[0].lengthSq()-Z[0].lengthSq());let C=Ht(tt.l);for(let[N,Z,Q]of[[R,tt.m,tt.l],[U,tt.top,tt.l.map(([B,T,I,w,F])=>[B.clone().setY(B.y+I*tt.up),T*.96,1,w*.96,F])]]){let B=h(N,Z,Q);B&&(B.renderOrder=1,B.frustumCulled=!1,v.push({m:B,hide:N===U?T=>T&&T.E.y>95?C(T):Q.map(()=>!0):C,at:Q.map(T=>T[0]),was:Q.map((T,I)=>{let w=new qe;return B.getMatrixAt(I,w),w})}))}}{let tt=r(4096,256,(N,Z,Q)=>{N.clearRect(0,0,Z,Q);for(let[B,T,I]of[[110,.96,.4],[170,.78,.14]]){for(let w=0;w<B;w++){let F=o()<.6?2+Math.floor(o()*3):Math.floor(o()*2),V=F>1?.24:.37,ht=Q*T*(F>1?.82:.64)*(.82+o()*.38),at=o()*Z;N.drawImage(It[F].m.map.image,at-ht*V,Q-ht,ht*V*2,ht)}N.globalCompositeOperation="source-atop",N.fillStyle=`rgba(150,164,160,${I})`,N.fillRect(0,0,Z,Q),N.globalCompositeOperation="source-over"}});tt.wrapS=Rn,tt.repeat.x=1;let C=new Ue(new ke(530,530,150,72,1,!0),new Qe({map:tt,side:bn,transparent:!0,alphaTest:.3}));C.position.copy(pn(0,0,70)),i.add(C)}{let tt=["#22331b","#314624","#425b2f","#55703b","#6a8649"],C=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],N=(B,T,I)=>r(256,128,(w,F,V)=>{w.clearRect(0,0,F,V);for(let ht=0;ht<T;ht++){let at=o()*2-1,nt=F/2+at*F*.48,yt=V*(.06+.8*Math.abs(at)**2.6+.1*Math.sin(at*9+1)*(1-at*at)+o()*I),et=Oh(yt,V,o()),pt=.86-(et-yt)/(V-yt)*.8+(o()-.5)*.45;w.fillStyle=B[Cx(Math.floor(pt*5),0,4)],w.fillRect(nt,et,1.6+o()*3.4,1.4+o()*2.6)}}),Z=[],Q=[];for(let B=-340;B<340;B+=9)for(let T=-340;T<340;T+=9){let I=B+o()*9,w=T+o()*9;if(gt(I,w))continue;let F=[[16,0],[-16,0],[0,16],[0,-16]].some(([ht,at])=>gt(I+ht,w+at)),V=o();if(!(V>(F?.6:.26)))if(V>(F?.4:.1)){let ht=(1.5+o())*Se,at=(4+o()*4)*Se;Q.push([pn(I,w,-.3),at,ht,at,o()*6])}else{let ht=(2.4+o()*2.4)*Se,at=ht*(1.6+o()*.8);Z.push([pn(I,w,-.4),at,ht,at,o()*6])}}for(let[B,T,I,w]of[[Z,tt,2600,.1],[Q,C,1900,.3]]){h(R,K(N(T,I,w),"#d2d6c6"),B);let F=K(Ys(r,o,T,.34),"#d2d6c6");h(U,F,B.flatMap(([V,ht,at,nt,yt])=>[[V.clone().setY(V.y+at*.34),ht*1.04,1,nt*1.04,yt],[V.clone().setY(V.y+at*.84),ht*.66,1,nt*.66,yt+1]]))}}}var Ti=20,wi=11,Zs=Ti+1,Is=Zs*(wi+1),gi=1/90,Ix=i=>{let t=19+5.5*Math.sin(i*.37+1)+3.5*Math.sin(i*.83+2.4)+2*Math.sin(i*1.9),e=.16+.2*Math.sin(i*.29)+.1*Math.sin(i*.71+1);return[t*Math.cos(e),t*Math.sin(e)]};function Px(i,t,e=1){let n=new Float32Array(Is*3),s=new Float32Array(Is*3),r=new Float32Array(Is*3),o=new Float32Array(Is*3).fill(1),a=[],l=[],c=[],h=[],u=i/Ti,f=t/wi,d=(lt,St)=>St*Zs+lt,g=(lt,St,gt,Ht)=>{a.push(lt),l.push(St),c.push(gt),h.push(Ht)};for(let lt=0;lt<=wi;lt++)for(let St=0;St<=Ti;St++){let gt=d(St,lt);if(n.set([St*u*.96,-lt*f,Math.sin(St*.5+lt*.15)*.12*t*St/Ti],gt*3),St<Ti&&g(gt,gt+1,u,1),lt<wi&&g(gt,gt+Zs,f,1),St<Ti&&lt<wi){let Ht=Math.hypot(u,f);g(gt,gt+Zs+1,Ht,.35),g(gt+1,gt+Zs,Ht,.35)}St<Ti-1&&g(gt,gt+2,u*2,.06),lt<wi-1&&g(gt,gt+2*Zs,f*2,St?.06:.3)}s.set(n);let M=a.length,p=[d(0,0),d(0,wi)],m=p.map(lt=>[n[lt*3],n[lt*3+1],n[lt*3+2]]),v=t/10,R=lt=>lt===p[0]||lt===p[1],b=a.map((lt,St)=>R(lt)?0:R(l[St])?1:.5),D=l.map((lt,St)=>R(lt)?0:R(a[St])?1:.5),E=e*7.3,x=0,A=0;function $(){for(let lt=0;lt<=wi;lt++)for(let St=0;St<=Ti;St++){let gt=d(Math.max(0,St-1),lt)*3,Ht=d(Math.min(Ti,St+1),lt)*3,tt=d(St,Math.min(wi,lt+1))*3,C=d(St,Math.max(0,lt-1))*3,N=n[Ht]-n[gt],Z=n[Ht+1]-n[gt+1],Q=n[Ht+2]-n[gt+2],B=n[C]-n[tt],T=n[C+1]-n[tt+1],I=n[C+2]-n[tt+2],w=Z*I-Q*T,F=Q*B-N*I,V=N*T-Z*B,ht=Math.hypot(w,F,V)||1,at=d(St,lt)*3;r[at]=w/ht,r[at+1]=F/ht,r[at+2]=V/ht}}let U=()=>{for(let lt=0;lt<Is*3;lt+=3)o[lt]=o[lt+1]=o[lt+2]=Math.max(.42,Math.min(1.12,.42+.78*(-.62*r[lt]+.3*r[lt+1]+.74*r[lt+2])))};function K(){E+=gi;let[lt,St]=Ix(E),gt=-St,Ht=Math.hypot(lt,gt),tt=(x+=Ht*gi)*.2/v;$();for(let C=0;C<Is;C++){let N=C*3,Z=n[N],Q=n[N+1],B=n[N+2],T=Z/v,I=Ht*(.34+.5*Math.min(1,T/11)),w=I*(Math.sin(T*.72-tt+Q/v*.22)+.55*Math.sin(T*1.2-tt*1.63+Q/v*.5+e)),F=Ht*.16*Math.sin(T*.4-tt*.8+2+e),V=lt-(Z-s[N])/gi,ht=F-(Q-s[N+1])/gi,at=gt+w-(B-s[N+2])/gi,nt=Math.min(60,Math.hypot(V,ht,at)),yt=V*r[N]+ht*r[N+1]+at*r[N+2],et=.62*nt*yt,pt=.05*nt,J=et*r[N]+pt*V,Dt=et*r[N+1]+pt*ht-13,wt=et*r[N+2]+pt*at,Xt=Z+(Z-s[N])*.996+J*gi*gi,Yt=Q+(Q-s[N+1])*.996+Dt*gi*gi,te=B+(B-s[N+2])*.996+wt*gi*gi;s[N]=Z,s[N+1]=Q,s[N+2]=B,n[N]=Xt,n[N+1]=Yt,n[N+2]=te}p.forEach((C,N)=>{n.set(m[N],C*3),s.set(m[N],C*3)});for(let C=0;C<5;C++)for(let N=0;N<M;N++){let Z=a[N]*3,Q=l[N]*3,B=n[Q]-n[Z],T=n[Q+1]-n[Z+1],I=n[Q+2]-n[Z+2],w=Math.sqrt(B*B+T*T+I*I)||1e-6,F=(w-c[N])/w*h[N],V=F*b[N],ht=F*D[N];n[Z]+=B*V,n[Z+1]+=T*V,n[Z+2]+=I*V,n[Q]-=B*ht,n[Q+1]-=T*ht,n[Q+2]-=I*ht}for(let C=0;C<Is;C++)n[C*3]<-.02&&(n[C*3]=-.02)}let xt=lt=>{for(A=Math.min(.12,A+(lt>0?lt:0));A>=gi;)K(),A-=gi;$(),U()};for(let lt=0;lt<160;lt++)K();$(),U();let st=new Float32Array(Is*2),It=[];for(let lt=0;lt<=wi;lt++)for(let St=0;St<=Ti;St++)if(st.set([St/Ti,1-lt/wi],d(St,lt)*2),St<Ti&&lt<wi){let gt=d(St,lt),Ht=gt+Zs;It.push(gt,Ht,gt+1,gt+1,Ht,Ht+1)}return{p:n,nm:r,lit:o,uv:st,ix:It,run:xt,held:p,threads:()=>{let lt=0;for(let St=0;St<M;St++)if(h[St]===1){let gt=a[St]*3,Ht=l[St]*3;lt=Math.max(lt,Math.abs(Math.hypot(n[Ht]-n[gt],n[Ht+1]-n[gt+1],n[Ht+2]-n[gt+2])/c[St]-1))}return lt}}}var Lx=(i,t,e)=>{let s=t-7,r=e/13;for(let l=0;l<13;l++)i.fillStyle=l%2?"#f4f3ef":"#b3202f",i.fillRect(7,Math.floor(l*r),s,Math.ceil(r)+1);i.fillStyle="#1d2b5c";let o=s*.4,a=r*7;i.fillRect(7,0,o,a),i.fillStyle="#fff";for(let l=0;l<9;l++)for(let c=l%2;c<11;c+=2){let h=7+(c+1)*o/12,u=(l+1)*a/10,f=e*.031;i.beginPath();for(let d=0;d<10;d++){let g=-Math.PI/2+d*Math.PI/5,M=d%2?f*.4:f;i[d?"lineTo":"moveTo"](h+Math.cos(g)*M,u+Math.sin(g)*M)}i.fill()}i.fillStyle="#e9e6dc",i.fillRect(0,0,7,e)};function Gh({V:i,add:t,paper:e},n,s,r,o,a,l,c=.16){let h=Px(o,a,1+Math.abs(n+s)%5),u=new cn,f=e(512,270,Lx),d=new An(h.p,3),g=new An(h.nm,3),M=new An(h.lit,3),p=l+a*.035;u.setAttribute("position",d.setUsage(Wo)),u.setAttribute("normal",g.setUsage(Wo)),u.setAttribute("color",M.setUsage(Wo)),u.setAttribute("uv",new An(h.uv,2)),u.setIndex(h.ix);let m=t(u,new Ke({map:f,vertexColors:!0,side:Pe,roughness:.8,emissive:"#fff",emissiveMap:f,emissiveIntensity:c}),!1,!1);m.position.copy(i(n+p,s,r)),m.frustumCulled=!1,m.name="flag";let v=new Ke({color:"#c9ced6",metalness:.5,roughness:.4});for(let R of[0,a])t(new ke(a*.012,a*.012,p,6).rotateZ(Math.PI/2),v,!1,!1).position.copy(i(n+p/2,s,r-R));return R=>{h.run(R),d.needsUpdate=g.needsUpdate=M.needsUpdate=!0}}var Je=Math.PI/180,De=(i,t,e=0)=>new ot(i,e,-t),rn=(i,t)=>[Math.sin(t*Je)*i,Math.cos(t*Je)*i],dd=i=>()=>(i=i*16807%2147483647)/2147483647,_n=(i,t,e)=>i+(t-i)*e,Js=i=>i*i*(3-2*i),Tn=(i,t,e)=>Math.max(t,Math.min(e,i));function ai(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Cr(n);return s.colorSpace=Xn,s.anisotropy=8,s}function Dx({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:u,bricks:f,steel:d,glow:g,clock:M,mix:p,blown:m}){let v=C=>{let N=0;for(;N<l.length-2&&C>l[N+1].d;)N++;return N},R=C=>!c.seats[v(C)],b=C=>h(C)+(R(C)?12:u(C,c.berm)?50:56),D=new qe,E=new qn,x=new ot(0,1,0),A=(C,N,Z)=>{let Q=new ri(C,N,Z.length);return Z.forEach(([B,T,I,w,F=0],V)=>Q.setMatrixAt(V,D.compose(B,E.setFromAxisAngle(x,F),new ot(T,I,w)))),Q.castShadow=!1,i.add(Q),Q},$=(C,N,Z,Q)=>{let B=Math.max(1,Math.round((N-C)*Je*240/Z));for(let T=0;T<=B;T++)Q(p(C,N,T/B),T)},U=(C,N,Z)=>n(new zs(new cs(C),Math.max(12,C.length*3),N,6),Z,!1,!1),K=(C,N=.22)=>s(C,{emissive:C,emissiveIntensity:N}),xt=(C,N,Z,Q,B,T=30)=>{let I=Math.max(3,Math.round(Z/9)),w=Math.max(2,Math.round(Q/11)),F=(J,Dt,wt,Xt)=>{for(let Yt=0;Yt<I;Yt++)for(let te=0;te<w;te++){let rt=(Yt+.3)*Dt/I,ft=(te+.28)*wt/w,L=Dt/I*.4,Ut=wt/w*.5;Xt(rt,ft,L,Ut,(Yt*7+te*13+Math.round(Z))%5<3)}},V=o(512,256,(J,Dt,wt)=>{f(J,Dt,wt,B,7),F(J,Dt,wt,(Xt,Yt,te,rt,ft)=>{J.fillStyle="#d8cdb8",J.fillRect(Xt-3,Yt-3,te+6,rt+6),J.fillStyle=ft?"#ffd99a":"#1c2430",J.fillRect(Xt,Yt,te,rt)}),J.fillStyle="rgba(0,0,0,.35)",J.fillRect(0,0,Dt,6)}),ht=o(512,256,(J,Dt,wt)=>{J.fillStyle="#150c08",J.fillRect(0,0,Dt,wt),F(J,Dt,wt,(Xt,Yt,te,rt,ft)=>{ft&&(J.fillStyle="#ffcf86",J.fillRect(Xt,Yt,te,rt))})}),at=new Ke({map:V,roughness:.9,emissive:"#fff",emissiveMap:ht,emissiveIntensity:.75}),nt=s("#2b2320"),yt=new Ue(new an(Z,Q,T),[at,at,nt,nt,at,at]),[et,pt]=e(N+T/2,C);return yt.position.copy(t(et,pt,Q/2-.5)),yt.rotation.y=-C*Je,i.add(yt),yt},st=(C,N,Z,Q,B=-.2)=>{let T=[];for(let w=C;w<N;w+=3){let F=Math.min(N,w+3),V=(ht,at)=>t(...e(ht===null?h(Math.max(-45,Math.min(45,at)))+12:ht,at),B);T.push([V(Z,w),V(Z,F),V(Q,F),V(Q,w)])}let I=o(256,256,(w,F)=>{w.fillStyle="#16344f",w.fillRect(0,0,F,F);for(let V=0;V<420;V++)w.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][V%3],w.fillRect(a()*F,a()*F,8+a()*34,1.5)});I.wrapS=I.wrapT=Rn,n(r(T,w=>[w,0,w+1,6]),new Ke({map:I,emissive:"#fff",emissiveMap:I,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Pe}),!1,!1)},It=(C,N,Z,Q,B,T,I)=>{let w=new cn,F=[],V=[],ht=360,at=new ze(Z),nt=new ze("#c9d3ea"),yt=null;for(let pt=0;pt<=ht;pt++){let J=p(Q,B,pt/ht),Dt=pt/ht*15,wt=N*(.45+.3*Math.sin(Dt*1.7+1)*Math.sin(Dt*.9)+T*(.24*Math.abs(Math.sin(Dt*4.3))+.13*Math.abs(Math.sin(Dt*9.1+2))+.1*a())),Xt=[J,Math.max(4,wt)];if(yt){let Yt=t(...e(C,yt[0]),-5),te=t(...e(C,J),-5),rt=t(...e(C,yt[0]),yt[1]),ft=t(...e(C,J),Xt[1]),L=N*.52,Ut=I?[Math.max(-4,Math.min(yt[1],L+a()*N*.1)),Math.max(-4,Math.min(Xt[1],L+a()*N*.1))]:[yt[1],Xt[1]],At=t(...e(C,yt[0]),Ut[0]),Ot=t(...e(C,J),Ut[1]);for(let[ut,vt]of[[[Yt,te,Ot,Yt,Ot,At],at],[[At,Ot,ft,At,ft,rt],nt]])for(let kt of ut)F.push(kt.x,kt.y,kt.z),V.push(vt.r,vt.g,vt.b)}yt=Xt}w.setAttribute("position",new He(F,3)),w.setAttribute("color",new He(V,3));let et=new Ue(w,new Qe({vertexColors:!0,side:Pe,fog:!1}));et.renderOrder=-1,i.add(et)},lt=(C,N,Z)=>{let Q=[],B=[];if($(C,N,Z==="palm"?11:Z==="pine"?7:11,(I,w)=>{let F=b(I)+3+a()*9,V=I+(a()-.5)*1.2,[ht,at]=e(F,V),nt=(R(I),0),yt=!R(I),et=Z==="palm"?(yt?52:30)+a()*9:Z==="pine"?(yt?46:26)+a()*10:(yt?42:20)+a()*5;if(Z==="pine"){Q.push([t(ht,at,et*.1),.8,et*.2,.8]);for(let[pt,J,Dt]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])B.push([t(ht,at,et*pt),et*J,et*Dt,et*J,a()*6])}else if(Z==="palm"){Q.push([t(ht,at,et/2),.7,et,.7]);for(let pt=0;pt<9;pt++)B.push([t(ht,at,et),1,1,1,pt*.7+a()*.3])}else{Q.push([t(ht,at,et*.3),.9,et*.6,.9]);for(let pt=0;pt<9;pt++)B.push([t(ht+(a()-.5)*13,at+(a()-.5)*9,et*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),A(new ke(.8,1,1,6),s(Z==="palm"?"#7a6248":"#4b3626"),Q),Z==="pine")A(new Os(1,1,8),K("#1f4a2a",.28),B);else if(Z==="palm"){let I=[];for(let w=0;w<5;w++){let F=w/5,V=(w+1)/5,ht=(at,nt)=>new ot(at*9.5,1.6*Math.sin(at*2.6)-at*at*5,nt*1.25*Math.sin(Math.PI*Math.min(.97,at+.08)));I.push([ht(F,-1),ht(V,-1),ht(V,1),ht(F,1)])}A(r(I),s("#3d7a35",{side:Pe,emissive:"#3d7a35",emissiveIntensity:.3}),B)}else A(new vs(1,1),K("#e9a3bd",.3),B)},St=(C,N)=>{let Z=K(N,.35),Q=420,B=(at,nt)=>{let[yt,et]=e(Q,C),pt=C*Je;return t(yt+at*Math.cos(pt),et-at*Math.sin(pt),nt)},T=150;for(let at of[-60,60])n(new an(7,92,7),Z,!1,!1).position.copy(B(at,46));let I=at=>{let nt=Math.abs(at);return nt<=60?30+60*(nt/60)**2:90-62*((nt-60)/90)},w=[];for(let at=-T;at<=T;at+=10)w.push(B(at,I(at)));U(w,1.5,Z);let F=n(new an(T*2,4,9),Z,!1,!1);F.position.copy(B(0,26)),F.rotation.y=-C*Je;let V=[],ht=[];for(let at=-T+8;at<T;at+=8){let nt=I(at)-26;nt>2&&V.push([B(at,26+nt/2),.5,nt,.5]),ht.push([B(at,I(at)+1),1,1,1])}A(new an(1,1,1),Z,V),A(new xn(1,6,5),new Qe({color:"#ffe2a8",fog:!1}),ht)},gt=[],Ht={hills:C=>It(1250,C*1.5,"#33304a",-178,178,.25),mountains:(C,N="#3a3f63",Z=1)=>{It(1500,C*1.7,N,-178,178,1,Z),It(1300,C*.62,"#2b2d49",-178,178,.5)},brick:(C,N,Z,Q,B)=>xt(C,Math.max(N,h(Math.max(-45,Math.min(45,C)))+(R(C)?14:58)),Z,Q,B),flats:(C,N)=>{let Z=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],Q=0;$(C,N,40,B=>{let T=48+a()*10,I=h(B)+62;xt(B,I,36,T,Z[Q++%5],26);let w=[];for(let F=0;F<4;F++){let V=(ht,at,nt)=>{let[yt,et]=e(I+6+at*4,B),pt=B*Je;return t(yt+ht*Math.cos(pt),et-ht*Math.sin(pt),T-.5+nt)};w.push([V(-14,F,F*2.2),V(14,F,F*2.2),V(14,F+1,F*2.2),V(-14,F+1,F*2.2)],[V(-14,F+1,F*2.2),V(14,F+1,F*2.2),V(14,F+1,F*2.2+2.2),V(-14,F+1,F*2.2+2.2)])}n(r(w),s(c.colors.seat,{side:Pe}),!1,!1)})},palms:(C,N)=>lt(C,N,"palm"),pines:(C,N)=>lt(C,N,"pine"),blossoms:(C,N)=>lt(C,N,"blossom"),rocks:C=>{let N=[];for(let Q=0;Q<46;Q++){let B=a(),T=C+(a()-.5)*13,I=b(T)-(R(T)?6:0)+a()*16,w=(R(T)?3:34)+(1-Math.abs(T-C)/6.5)*17*B,F=4+a()*5;N.push([t(...e(I,T),w),F,F*.8,F,a()*6])}A(new Li(1,0),s("#7d6a58",{flatShading:!0}),N),n(new Os(23,R(C)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(t(...e(b(C)+15,C),R(C)?9:24)),Ht.jet(C,3,R(C)?24:58,0,b(C)-(R(C)?4:2))},jet:(C,N,Z,Q,B)=>{for(let T=0;T<N;T++){let I=C+(N>1?(T/(N-1)-.5)*(Q||3.4):0);gt.push([t(...e(B??b(I)+4,I),0),Z])}},fountain:(C,N)=>{let Z=[];for(let T=C;T<N;T+=2){let I=Math.min(N,T+2),w=3;Z.push([t(...e(h(T)+3,T),w),t(...e(h(I)+3,I),w),t(...e(h(I)+34,I),w+2),t(...e(h(T)+34,T),w+2)])}n(r(Z),new Ke({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Pe,roughness:.2}),!1,!1);let Q=(N-C)*Je*200,B=Math.max(3,Math.round(Q/9));for(let T=0;T<B;T++){let I=p(C+1,N-1,T/(B-1));gt.push([t(...e(h(I)+14,I),3),17+9*Math.sin(T*1.4)**2])}},water:(C,N)=>st(C,N,null,900),pool:C=>{let N=h(C),Z=tt(C)+.3,Q=(I,w,F=Z)=>t(...e(N+w,C+I),F),B=[[Q(-4.4,1.5),Q(4.4,1.5),Q(4.4,30),Q(-4.4,30)]];n(r(B),s("#c9b79a",{side:Pe}),!1),n(r([[Q(-3,5,Z+.3),Q(3,5,Z+.3),Q(3,17,Z+.3),Q(-3,17,Z+.3)]]),new Qe({color:"#39c3ee",side:Pe}),!1,!1),n(r([[Q(-4.4,30,0),Q(4.4,30,0),Q(4.4,30,16),Q(-4.4,30,16)]]),s("#8d6a4c",{side:Pe}),!1);let T=[];for(let I=0;I<7;I++)T.push([Q(-4+I*1.3,22,Z+4),2.6,1.3,2.6]);A(new Os(1,1,10),K("#e8ddc4",.3),T)},stacks:C=>{for(let B of[-3,3]){let T=b(C)+16,[I,w]=e(T,C+B);n(new ke(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(t(I,w,31));for(let V of[50,62])n(new ke(4,3.1,4,16),K("#c8423a",.3),!1).position.copy(t(I,w,V))}let[N,Z]=e(b(C)+16,C),Q=n(new an(44,13,12),K("#d9d3c4",.25),!0);Q.position.copy(t(N,Z,7.5)),Q.rotation.y=-C*Je},truss:()=>{let C=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),N=(T,I,w)=>{let F=[];for(let V=0;V<=24;V++){let ht=V/24*2-1;F.push(t(ht*250,T-60*ht*ht,46+I*(1-ht*ht)))}return U(F,w,C),F},Z=[];for(let T=0;T<4;T++)Z.push([N(272+T*22,34+T*9,1.3),N(272+T*22,26+T*9,.8)]);let Q=[];for(let[T,I]of Z)for(let w=1;w<24;w++){let F=T[w],V=I[w+(w%2?0:-1)],ht=F.distanceTo(V),at=new Ue(new ke(.5,.5,ht,5),C);at.position.copy(F).add(V).multiplyScalar(.5),at.quaternion.setFromUnitVectors(x,F.clone().sub(V).normalize()),i.add(at)}let B=[];for(let T=0;T<3;T++)for(let I=0;I<24;I++)B.push([Z[T][0][I],Z[T][0][I+1],Z[T+1][0][I+1],Z[T+1][0][I]]);n(r(B),s("#3a4658",{side:Pe,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let T of[-1,1])n(new an(16,58,60),s("#4b5566"),!1,!1).position.copy(t(T*252,240,28))},fan:()=>{let C=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),N=330,Z=170,Q=[];for(let T=0;T<=30;T++){let I=Math.PI*T/30;Q.push(t(Math.cos(I)*Z*1.25,N,34+Math.sin(I)*Z*.72))}U(Q,3,C);let B=[];for(let T=0;T<30;T++)B.push([t(0,N+1,34),Q[T],Q[T+1],t(0,N+1,34)]);n(r(B),new Qe({color:"#2b3f5c",side:Pe,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let T=0;T<=30;T+=2.5){let I=Q[Math.round(T)];U([t(0,N-1,34),t(0,N-1,34).lerp(I,.5),I],1.1,C)}for(let T of[.4,.7])U(Q.map(I=>t(0,N-1,34).lerp(I,T)),.8,C)},dome:()=>{let C=new Ue(new xn(330,36,14,0,6.284,0,1.5),new Qe({color:"#8e97a6",side:bn,fog:!1}));C.scale.y=.58,C.position.copy(t(0,100,0)),i.add(C);let N=new Ue(new xn(327,36,14,0,6.284,0,1.5),new Qe({color:"#5c6675",wireframe:!0,fog:!1}));N.scale.y=.58,N.position.copy(C.position),i.add(N);let Z=new Ue(new ke(322,322,72,48,1,!0),new Qe({color:"#39424f",side:bn,fog:!1}));Z.position.copy(t(0,100,20)),i.add(Z);for(let[Q,B]of[[205,118],[150,138]]){let T=[];for(let I=0;I<=48;I++)T.push(t(Math.cos(I/24*Math.PI)*Q,100+Math.sin(I/24*Math.PI)*Q,B));U(T,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let C=o(256,128,(Q,B,T)=>{Q.clearRect(0,0,B,T),Q.fillStyle="#f4f6fa",Q.fillRect(0,0,B,26),Q.beginPath(),Q.moveTo(0,26),Q.lineTo(0,120),Q.quadraticCurveTo(B*.06,60,B*.25,52),Q.quadraticCurveTo(B*.45,46,B*.5,70),Q.quadraticCurveTo(B*.55,46,B*.75,52),Q.quadraticCurveTo(B*.94,60,B,120),Q.lineTo(B,26),Q.fill(),Q.globalCompositeOperation="destination-out";for(let I=0;I<8;I++)Q.fillRect(10+I*31,31,17,13);Q.globalCompositeOperation="source-over"});C.wrapS=Rn;let N=[],Z=[];for(let Q=-45;Q<45;Q+=3){let B=(I,w)=>t(...e(h(I)+49,I),w),T=(c.hiTop||34)+21;N.push([B(Q,T-12),B(Q+3,T-12),B(Q+3,T),B(Q,T)]),Z.push([B(Q,T/2),.6,T,.6])}n(r(N,Q=>[Q*.5,0,Q*.5+.5,1]),new Ke({map:C,transparent:!0,alphaTest:.4,side:Pe,emissive:"#fff",emissiveMap:C,emissiveIntensity:.38}),!1,!1),A(new an(1,1,1),s("#d9dfe8"),Z)},zigzag:(C,N)=>{let Z=[],Q=Math.round((N-C)/2.6),B=[];for(let T=0;T<Q;T++){let I=p(C,N,T/Q),w=p(C,N,(T+1)/Q),F=ht=>40+(ht%2?6:0),V=(ht,at,nt)=>t(...e(h(ht)+at,ht),F(nt)+(at-22)*.1);Z.push([V(I,22,T),V(w,22,T+1),V(w,52,T+1),V(I,52,T)]),T%2===0&&B.push([t(...e(h(I)+47,I),21),.7,42,.7])}n(r(Z),s("#e6e9ee",{side:Pe,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),A(new ke(1,1,1,6),s("#c9d0da"),B)},span:St,arch:C=>{let[N,Z]=e(640,C),Q=[];for(let B=0;B<=40;B++){let T=B/40*2-1,I=150*(1-(Math.cosh(T*2.1)-1)/(Math.cosh(2.1)-1));Q.push(t(N+T*78,Z,I))}n(new zs(new cs(Q),90,4.2,3),new Ke({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:C=>{let[N,Z]=e(620,C),Q=K("#b9c0ca",.35),B=(T,I,w,F,V=Q)=>{n(new ke(T,I,w,18),V,!1,!1).position.copy(t(N,Z,F))};B(2.6,7,116,58),B(11,7,7,117),B(11,11,4,122,new Qe({color:"#ff6a5a",fog:!1})),B(6,10,5,127),B(1.8,2.6,24,141),B(.4,1.2,28,166)},pins:C=>{let N=c.board[1],Z=(c.board[2]||47)+12,Q=C*Je,B=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let T=0;T<7;T++){let I=(T-3)*8.4,[w,F]=e(N,C),V=t(w+I*Math.cos(Q),F-I*Math.sin(Q),Z+8);n(new ke(.3,.3,8,6),d,!1,!1).position.copy(V).setY(Z+4);let at=new ys;for(let yt=0;yt<16;yt++){let et=yt/16*6.283,pt=yt%2?1.5:3.7;at[yt?"lineTo":"moveTo"](Math.cos(et)*pt,Math.sin(et)*pt)}let nt=n(new Co(at),new Qe({color:B[T],side:Pe,fog:!1}),!1,!1);nt.position.copy(V),nt.rotation.y=-Q}}};Object.assign(Ht,{flag:C=>{let[N,Z]=e(h(C)+74,C);n(new ke(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(t(N,Z,34)),m.push(Gh({V:t,add:n,paper:o},N,Z,67,19,10,.4))},pens:(C,N)=>{let Z=(c.seats[v((C+N)/2)]?.[0]||11)-.6,Q=(V,ht,at)=>t(...e(h(V)+1.2+(Z-1.2)*ht,V),at),B=(V,ht,at)=>{let nt=[];for(let yt=C;yt<N-.01;yt+=1.5){let et=Math.min(N,yt+1.5);nt.push([Q(yt,V,at),Q(et,V,at),Q(et,ht,at),Q(yt,ht,at)])}return nt};n(r(B(0,1,.1)),s("#7d5236",{side:Pe}),!1),n(r(B(.3,.72,.18)),s("#356b26",{side:Pe}),!1);let T=(C+N)/2,I=n(r([[Q(T,0,0),Q(T,1,0),Q(T,1,5),Q(T,0,2.6)]]),s("#1f5a40",{side:Pe}),!1),w=[];for(let V of[-1,1])for(let ht=0;ht<6;ht++)w.push([Q(T+V*(3+ht*.8),.86,.9),1.1,1.8,1]);A(new ke(.42,.5,1,8),s("#e4e8ee"),w);let F=w.map(([V])=>[V.clone().setY(2.1),1,1,1]);A(new xn(.36,8,6),s("#c98f68"),F);for(let V of[-1,1]){let ht=n(new xn(3,16,6,0,7,0,1.2),s("#96633f"),!1);ht.scale.set(1,.12,.8),ht.position.copy(Q(T+V*5.4,.5,0))}},ladder:()=>{let C=l[0],N=l[1],Z=.085,[Q,B]=e(C.r,C.d),[T,I]=e(N.r,N.d),w=Math.hypot(T-Q,I-B),F=(T-Q)/w,V=(I-B)/w,ht=V,at=-F,nt=ht*-Q+at*-B>0?1:-1,yt=(wt,Xt)=>t(Q+F*(w*Z+wt)+ht*nt*.35,B+V*(w*Z+wt)+at*nt*.35,Xt),et=C.h1,pt=[];for(let wt of[-.7,.7])pt.push([yt(wt,et*.66),.16,et*.68,.16]);A(new an(1,1,1),s("#dfe8e2"),pt);let J=Math.atan2(V,F),Dt=[];for(let wt=et*.34;wt<et;wt+=.95)Dt.push([yt(0,wt),1.4,.11,.11,J]);A(new an(1,1,1),s("#dfe8e2"),Dt)},backwall:(C,N)=>{let Z=[],Q=[],B=[],T=w=>{let F=c.seats[v(w)];return[h(w)+F[1]+.4,F[3]]};for(let w=C;w<N-.01;w+=1.5){let F=Math.min(N,w+1.5),[V,ht]=T(w),[at,nt]=T(F-.01),yt=(et,pt,J)=>t(...e(pt,et),J);Z.push([yt(w,V,0),yt(F,at,0),yt(F,at,nt+6),yt(w,V,ht+6)]),Q.push([yt(w,V-.5,ht+6.05),yt(F,at-.5,nt+6.05),yt(F,at+.7,nt+6.05),yt(w,V+.7,ht+6.05)]),B.push([yt(w,V-.15,ht+3),.35,6,.35,w*Je])}n(r(Z),s("#35705a",{side:Pe,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(Q),s("#5d9a80",{side:Pe}),!1),A(new an(1,1,1),s("#2b5a48"),B);let I=(w,F,V,ht,at,nt=512)=>{let[yt,et]=T(w),pt=o(nt,Math.round(nt*V/F),at),J=new On,Dt=new Ue(new an(F+.8,V+.8,1),s("#1b3a2e")),wt=new Ue(new Cn(F,V),new Qe({map:pt,fog:!1}));wt.position.z=.56,J.add(Dt,wt),J.position.copy(t(...e(yt+3,w),et+6+ht+V/2)),J.lookAt(t(0,0,30)),i.add(J);for(let Xt of[-F*.36,F*.36]){let[Yt,te]=e(yt+3.6,w),rt=w*Je;n(new ke(.4,.5,et+6+ht,8),d,!1,!1).position.copy(t(Yt+Xt*Math.cos(rt),te-Xt*Math.sin(rt),(et+6+ht)/2))}};I(-4.6,22,11,3.5,(w,F,V)=>{w.fillStyle="#071224",w.fillRect(0,0,F,V),w.textBaseline="middle",w.fillStyle="#f5a623",w.font=`400 ${V*.2}px 'Bebas Neue',Impact,sans-serif`,w.textAlign="center",w.fillText("LINE SCORE",F/2,V*.15),w.fillStyle="#fff",["GUEST","HOME"].forEach((ht,at)=>{let nt=V*(.46+at*.3);w.font=`400 ${V*.22}px 'Bebas Neue',Impact,sans-serif`,w.textAlign="left",w.fillText(ht,F*.06,nt),w.textAlign="center",["3 7 0","4 8 1"][at].split(" ").forEach((yt,et)=>{w.fillStyle=et?"#fff":"#f5a623",w.fillText(yt,F*(.62+et*.14),nt),w.fillStyle="#fff"})})}),I(20.5,17,7,1.2,(w,F,V)=>{w.fillStyle="#0d1f3c",w.fillRect(0,0,F,V),w.strokeStyle="#f5a623",w.lineWidth=9,w.strokeRect(9,9,F-18,V-18),w.textAlign="center",w.textBaseline="middle",w.font=`400 ${V*.58}px 'Bebas Neue',Impact,sans-serif`,w.fillStyle="#fff",w.fillText("CAGE NIGHT",F/2,V*.54)}),I(29.5,17,7,1.2,(w,F,V)=>{w.fillStyle="#f2efe2",w.fillRect(0,0,F,V),w.fillStyle="#b0273a",w.textAlign="center",w.textBaseline="middle",w.font=`400 ${V*.58}px 'Bebas Neue',Impact,sans-serif`,w.fillText("HIT IT HERE",F/2,V*.54)})},redseat:C=>{let N=c.seats[v(C)];if(!N)return;let Z=.62,Q=n(new an(1.7,1.9,1.5),new Qe({color:"#e0202c"}),!1,!1);Q.position.copy(t(...e(h(C)+p(N[0],N[1],Z),C),p(N[2],N[3],Z)+1.1)),Q.rotation.y=-C*Je}});let tt=C=>{let N=v(C);return Math.max(l[N].h1,l[N+1].h0)};for(let[C,...N]of c.props)Ht[C]?.(...N);if(gt.length){let C=new Qe({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:Di});C.onBeforeCompile=Q=>{Q.uniforms.clock=M,Q.vertexShader=`uniform float clock;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let N=new ke(.35,1,1,8,6,!0);N.translate(0,.5,0),A(N,C,gt.map(([Q,B])=>[Q,1.1,B,1.1]));let Z=gt.map(([Q,B])=>{let T=new Fs(new ms({map:g,color:"#9fd4ff",transparent:!0,opacity:.32,blending:Di,depthWrite:!1}));return T.scale.set(11,B*.9,1),T.position.copy(Q),T.position.y+=B*.55,T});i.add(...Z)}}function Nx({S:i,V:t,pol:e,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(nt=>nt[0]==="dome"))return h;let u=dd((a.seed||11)+77),f=a.city??.7,d=(a.props||[]).filter(nt=>nt[0]==="water"),g=(a.props||[]).filter(nt=>nt[0]==="brick"||nt[0]==="flats"),M=(a.props||[]).filter(nt=>nt[0]==="span"),p=(a.props||[]).filter(nt=>nt[0]==="arch"||nt[0]==="needle"),m=.32,v=Math.cos(m),R=Math.sin(m),b=132,D=88,E=24,x={clippingPlanes:[c]},A=[[o[0],-45],[o.at(-1),45]].map(([nt,yt])=>e(nt.r*1.12,yt)),$=(nt,yt,[et,pt])=>{let J=Tn((nt*et+yt*pt)/(et*et+pt*pt),0,1);return Math.hypot(nt-et*J,yt-pt*J)},U=(nt,yt,et=0)=>{let pt=Math.hypot(nt,yt),J=Math.atan2(nt,yt)/Je,Dt=Math.abs(J),wt=a.boston&&J>-37&&J<-9;return pt>1130||!wt&&A.some(Xt=>$(nt,yt,Xt)<150+et)||Dt<=50&&pt<l(Tn(J,-45,45))+(wt?34:80)+et||wt&&[[-128,158],[-62,232]].some(([Xt,Yt])=>Math.hypot(nt-Xt,yt-Yt)<19)||d.some(([,Xt,Yt])=>J>Xt-1&&J<Yt+1&&pt<915)||g.some(([Xt,Yt,te])=>Xt==="flats"?J>Yt-4&&J<te+4&&pt<l(Tn(J,-45,45))+116:Dt<=60&&Math.abs(J-Yt)<22&&pt<370)||p.some(Xt=>{let[Yt,te]=e(Xt[0]==="arch"?640:620,Xt[1]);return Math.hypot(nt-Yt,yt-te)<(Xt[0]==="arch"?96:34)})?!1:!M.some(Xt=>Math.abs(J-Xt[1])<24&&Math.abs(pt-420)<34)},K=new qe,xt=new qn,st=new ot(0,1,0),It=new ze,lt=(nt,yt)=>[nt*v-yt*R,nt*R+yt*v],St=(nt,yt,et,pt)=>{if(!et.length)return;let J=new ri(nt,yt,et.length);et.forEach(([Dt,wt,Xt,Yt,te,rt,ft,L],Ut)=>{J.setMatrixAt(Ut,K.compose(t(Dt,wt,Xt),xt.setFromAxisAngle(st,ft),new ot(Yt,te,rt))),pt&&J.setColorAt(Ut,It.set(L))}),i.add(J),et.close&&h.push(J)},gt=[],Ht=[],tt=[],C=[],N=[],Z=9,Q=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],B=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let nt=-Z;nt<=Z;nt++)for(let yt=-13;yt<=13;yt++){let et=u()<.05+.1*(1-f),pt=4,J=2,Dt=(b-E)/pt,wt=(D-E)/J;for(let Xt=0;Xt<pt;Xt++)for(let Yt=0;Yt<J;Yt++){let[te,rt]=lt(nt*b+(Xt+.5)*Dt-(b-E)/2,yt*D+(Yt+.5)*wt-(D-E)/2),ft=Math.hypot(te,rt);if(!U(te,rt)){u();continue}if(et||u()<.1*(1.4-f)){for(let vt=0;vt<3;vt++){let kt=5+u()*4;C.push([te+(u()-.5)*Dt,rt+(u()-.5)*wt,kt*.95+2,kt,kt*1.05,kt,u()*6,["#24482b","#2c5530","#1d3d28"][vt]])}continue}let L=Tn((ft-420)/560,0,1),Ut=u()<.1+L*(.25+.6*f),At=Ut?30+u()**1.8*(26+74*L*(.35+f)):15+u()*13,Ot=Dt-1.5-u()*3,ut=wt-3-u()*5;(Ut?Ht:gt).push([te,rt,At/2-.5,Ot,At,ut,m,(Ut?B:Q)[Math.floor(u()*(Ut?5:7))]]),!Ut&&u()<.62&&tt.push([te,rt,At-.5,Ot+1.4,5+u()*4,ut+1.4,m,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(u()*4)]])}for(let[Xt,Yt]of[[-b/2,-D/2],[0,-D/2],[-b/2,0],[b/4,-D/2],[-b/4,-D/2]]){let[te,rt]=lt(nt*b+Xt,yt*D+Yt);if(U(te,rt,6)&&(N.push(t(te,rt,11)),u()<.75)){let ft=4.2+u()*3,[L,Ut]=lt(nt*b+Xt+9,yt*D+Yt+9);C.push([L,Ut,ft+2.5,ft,ft*1.1,ft,0,"#28502e"])}}}let T=(nt,yt,et)=>r(256,256,(pt,J)=>{pt.fillStyle="#000",pt.fillRect(0,0,J,J);for(let Dt=0;Dt<yt;Dt++)for(let wt=0;wt<nt;wt++)u()<et&&(pt.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(u()**1.5*4)],pt.globalAlpha=.35+u()*.65,pt.fillRect((wt+.28)*J/nt,(Dt+.26)*J/yt,J/nt*.44,J/yt*.5));pt.globalAlpha=1}),I=(nt,yt,et,pt)=>new Ke({roughness:.9,emissive:"#fff",emissiveMap:T(nt,yt,et),emissiveIntensity:pt,...x}),w=new Ke({color:"#8b8794",roughness:1,...x}),F=new an(1,1,1),V=nt=>[nt,nt,w,w,nt,nt],ht=([nt,yt])=>{let et=Math.atan2(nt,yt)/Je;return!!a.boston&&et>-40&&et<-6&&Math.hypot(nt,yt)<l(et)+96},at=(nt,yt,et)=>{St(nt,yt,et.filter(J=>!ht(J)),!0);let pt=et.filter(ht);pt.close=!0,St(nt,yt,pt,!0)};at(F,V(I(4,3,.5,.8)),gt),at(F,V(I(7,11,.34,.6)),Ht);{let nt=new cn,yt=[-.5,0,.5],et=[.5,0,.5],pt=[.5,0,-.5],J=[-.5,0,-.5],Dt=[-.5,1,0],wt=[.5,1,0];nt.setAttribute("position",new He([yt,et,wt,yt,wt,Dt,pt,J,Dt,pt,Dt,wt,et,pt,wt,J,yt,Dt].flat(),3)),nt.computeVertexNormals(),at(nt,new Ke({roughness:.95,...x}),tt)}at(new vs(1,1),new Ke({roughness:1,emissive:"#16301c",emissiveIntensity:.5,...x}),C),N.length&&i.add(new xs(new cn().setFromPoints(N),new os({color:"#ffc67a",size:7,map:Ux(r),transparent:!0,depthWrite:!1,blending:Di,...x})));{let nt=r(528,352,(J,Dt,wt)=>{let Xt=Dt/b;J.fillStyle="#262a36",J.fillRect(0,0,Dt,wt),J.fillStyle="#39403c",J.fillRect(E/2*Xt,E/2*Xt,Dt-E*Xt,wt-E*Xt),J.strokeStyle="#5a5d68",J.lineWidth=6,J.strokeRect(E/2*Xt,E/2*Xt,Dt-E*Xt,wt-E*Xt),J.fillStyle="rgba(240,205,130,.5)";for(let Yt=0;Yt<12;Yt++)J.fillRect(Yt*Dt/12,-1,Dt/26,3),J.fillRect(-1,Yt*wt/12,3,wt/26);for(let[Yt,te]of[[0,0],[Dt/2,0],[Dt/4,0],[Dt*.75,0],[0,wt/2]])for(let[rt,ft]of[[0,0],[Dt,0],[0,wt],[Dt,wt]]){let L=J.createRadialGradient(Yt+rt,te+ft,0,Yt+rt,te+ft,70);L.addColorStop(0,"rgba(255,196,120,.55)"),L.addColorStop(1,"rgba(255,196,120,0)"),J.fillStyle=L,J.fillRect(0,0,Dt,wt)}});nt.wrapS=nt.wrapT=Rn;let yt=new Cn(2640,2640),et=yt.attributes.uv;for(let J=0;J<et.count;J++)et.setXY(J,et.getX(J)*2640/b+.5,et.getY(J)*2640/D+.5);yt.rotateX(-Math.PI/2);let pt=n(yt,new Ke({map:nt,emissive:"#fff",emissiveMap:nt,emissiveIntensity:.35,roughness:1}),!1,!1);pt.rotation.y=m,pt.position.y=-.4}{let nt=r(4096,256,(et,pt,J)=>{et.clearRect(0,0,pt,J);for(let[Dt,wt,Xt]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let Yt=0;Yt<pt;){let te=Xt*(.4+u()),rt=J*wt*(.22+u()**2.2*.7*(.35+.65*f)+.08);et.fillStyle=Dt,et.fillRect(Yt,J-rt,te+1,rt),et.fillStyle="#ffd9a0";for(let ft=0;ft<te*rt/260;ft++)et.globalAlpha=.25+u()*.6,et.fillRect(Yt+2+u()*(te-4),J-rt+4+u()*(rt-6),2,2);et.globalAlpha=1,Yt+=te}}),yt=new Ue(new ke(1190,1190,150,96,1,!0),new Qe({map:nt,side:bn,transparent:!0,alphaTest:.5,fog:!1}));nt.wrapS=Rn,nt.repeat.x=2,yt.position.y=70,i.add(yt)}return h}var Ux=i=>i(64,64,(t,e)=>{let n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)});function Fx({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h,blown:u}){let f=new qe,d=new qn,g=new ot(0,1,0),M=[],p=[],m=200,v=new an(1,1,1),R=(z,X,j,it=0)=>{let[q,Bt]=e(X,45*z);return t(q+z*j*Math.SQRT1_2,Bt-j*Math.SQRT1_2,it)},b=(z,X,j)=>{if(!j.length)return;let it=new ri(z,X,j.length);return j.forEach(([q,Bt,jt,Mt,pe=0],Gt)=>it.setMatrixAt(Gt,f.compose(q,d.setFromAxisAngle(g,pe),new ot(Bt,jt,Mt)))),i.add(it),it},D=(z,X,j,it,q,Bt,jt=!0)=>{let Mt=n(v,Bt,jt);return Mt.scale.set(X,j,it),Mt.position.copy(z),Mt.rotation.y=q,Mt},E=(z,X,j)=>Js(Tn((z-X)/(j-X),0,1)),x=(z,X,j)=>(z*X-j)*Math.SQRT1_2,A=(z,X,j)=>(z*X+j)*Math.SQRT1_2,$=o(256,256,(z,X)=>{z.clearRect(0,0,X,X),z.strokeStyle="rgba(196,203,206,.85)",z.lineWidth=5;for(let j=-8;j<=8;j++)z.beginPath(),z.moveTo(j*32,0),z.lineTo(j*32+X,X),z.stroke(),z.beginPath(),z.moveTo(j*32+X,0),z.lineTo(j*32,X),z.stroke()});$.wrapS=$.wrapT=Rn;let U=new Ke({map:$,transparent:!0,side:Pe,depthWrite:!1,roughness:.6,metalness:.2}),K=s("#aeb6ba",{metalness:.5,roughness:.45}),xt=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),st=(z,X,j,it=.3)=>{let q=[],Bt=[],jt=[],Mt=[];z.slice(0,-1).forEach((Gt,Jt)=>{let ge=z[Jt+1],me=Gt.distanceTo(ge),oe=Math.max(1,Math.round(me/9)),ee=-Math.atan2(ge.z-Gt.z,ge.x-Gt.x);q.push([Gt,ge,ge.clone().setY(ge.y+X),Gt.clone().setY(Gt.y+X)]),Bt.push(me);for(let fe=0;fe<=oe;fe++)jt.push([Gt.clone().lerp(ge,fe/oe).add(new ot(0,X/2,0)),.17,X,.17]);let _e=Gt.clone().lerp(ge,.5);_e.y+=X,Mt.push(new qe().compose(_e,new qn().setFromEuler(new Pi(0,ee,Math.atan2(ge.y-Gt.y,Math.hypot(ge.x-Gt.x,ge.z-Gt.z)),"YXZ")),new ot(me+.1,it,it)))});let pe=new ri(v,j,Mt.length);Mt.forEach((Gt,Jt)=>pe.setMatrixAt(Jt,Gt)),i.add(pe),n(r(q,Gt=>[0,0,Bt[Gt]/3,X/3]),U,!1,!1),b(new ke(1,1,1,6),K,jt)},It=new qe().makeScale(0,0,0),lt=z=>{M.forEach(j=>{j.visible=!!z});let X=z&&z.A.clone().sub(z.E).setY(0).normalize();for(let j of p){let it=j.hide?.(z);j.at.forEach((q,Bt)=>j.m.setMatrixAt(Bt,(it?it[Bt]:X&&q.clone().sub(z.E).dot(X)<215)?It:j.was[Bt])),j.m.instanceMatrix.needsUpdate=!0}};lt.all=z=>{M.forEach(j=>{j.visible=!0});let X=z.map(j=>j.A.clone().sub(j.E).setY(0).normalize());for(let j of p){let it=z.map(q=>j.hide?.(q));j.at.forEach((q,Bt)=>j.m.setMatrixAt(Bt,z.some((jt,Mt)=>it[Mt]?it[Mt][Bt]:q.clone().sub(jt.E).dot(X[Mt])<150)?It:j.was[Bt])),j.m.instanceMatrix.needsUpdate=!0}};let St=z=>o(256,512,(X,j,it)=>{if(X.clearRect(0,0,j,it),z==="pine"){X.fillStyle="#4b3a2c",X.fillRect(j/2-4,it*.1,8,it*.9);for(let Mt=it*.04,pe=0;Mt<it*.86;Mt+=it*.033,pe++){let Gt=(8+Mt/it*118)*(.72+a()*.42);for(let Jt of[-1,1])for(let ge=0;ge<26;ge++){let me=a(),oe=j/2+Jt*me*Gt,ee=Mt+me*12+(a()-.5)*17;X.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],X.globalAlpha=.9,X.beginPath(),X.ellipse(oe,ee,5+a()*9,2+a()*3,Jt*.35,0,7),X.fill()}}X.globalAlpha=1;return}let q=z==="birch",Bt=q?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],jt=(Mt,pe,Gt,Jt,ge,me)=>{let oe=Mt+Math.sin(Gt)*Jt,ee=pe-Math.cos(Gt)*Jt;if(X.strokeStyle=Bt[me>3?0:1],X.lineWidth=Math.max(1.1,ge),X.lineCap="round",X.beginPath(),X.moveTo(Mt,pe),X.quadraticCurveTo((Mt+oe)/2+(a()-.5)*Jt*.16,(pe+ee)/2,oe,ee),X.stroke(),!me){if(z==="oak")for(let fe=0;fe<2;fe++)a()<.5&&(X.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],X.fillRect(oe+a()*6-3,ee+a()*6-3,4,3));return}let _e=me>4?2:2+(a()<.55?1:0);for(let fe=0;fe<_e;fe++)jt(oe,ee,Gt*.82+(fe-(_e-1)/2)*(.52+a()*.28)+(a()-.5)*.16,Jt*(.68+a()*.16),ge*.64,me-1);me>2&&jt(_n(Mt,oe,.6),_n(pe,ee,.6),Gt+(a()<.5?-1:1)*(.6+a()*.35),Jt*.6,ge*.45,me-2)};jt(j/2,it,(a()-.5)*.1,it*(q?.3:.27),q?9:15,6)}),gt=(()=>{let z=new Cn(1,1),X=z.clone().rotateY(Math.PI/2),j=oc([z,X]);return j.translate(0,.5,0),j})(),Ht=(z,X,j,it=0)=>{n(new ke(.16,.3,j,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(t(z,X,it+j/2)),n(new xn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(t(z,X,it+j+.2)),u.push(Gh({V:t,add:n,paper:o},z,X,it+j-.7,9.5,5.2,.18))};if(l.own===2)return Ox({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:b,put:D,run:st,link:U,pipe:K,yellow:xt,box:v,offOf:x,alongOf:A,later:M,woods:p,paintTree:St,cross:gt,flagpole:Ht}),lt;if(l.own===4)return ad({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,people:h,by:R,many:b,put:D,run:st,link:U,pipe:K,box:v,offOf:x,alongOf:A,later:M,woods:p,cross:gt,flagpole:Ht}),lt;if(l.own===5)return fd({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:b,put:D,run:st,link:U,pipe:K,yellow:xt,box:v,later:M,woods:p,cross:gt}),lt;let tt=l.own===3,C=Math.SQRT1_2,N=(z,X={})=>s(z,{side:Pe,...X}),Z=11,Q=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],B=z=>{let X=0;for(;X<Q.length-2&&z>Q[X+1][0];)X++;let[j,it,q]=Q[X],[Bt,jt,Mt]=Q[X+1],pe=E(z,j,Bt);return[_n(it,jt,pe),_n(q,Mt,pe)]},T=(z,X)=>Math.max(Z*E(-X,...B(z)),8*E(-(z+X)*C,31,58)*(1-E((X-z)*C,45,120)))*(1-.72*E(-z,74,126)*E(-X,-40,20)),I=(z,X)=>11*E(Math.max(-z-17,Math.hypot(z,X)-m-7),0,50)*E(X,118,165)*(1-E(z,50,130)),w=(z,X,j=0)=>{let it=T(z,X)-I(z,X)+j-(tt?Z:0),q=-100-X,Bt=z+12;return tt?t((q-Bt)*C,(q+Bt)*C,it):t((z-X)*C,(z+X)*C,it)},F=(z,X)=>tt?[(X-z)*C-12,-100-(z+X)*C]:[(z+X)*C,(X-z)*C],V=(z,X)=>({P:z,turn:X,by:(j,it,q,Bt=0)=>{let[jt,Mt]=e(it,45*j);return z(jt+j*q*C,Mt-q*C,Bt)}}),ht=V((z,X,j=0)=>w((z+X)*C,(X-z)*C,j),tt?Math.PI/2:0),at=V((z,X,j=0)=>w((X-z)*C-12,-100-(z+X)*C,j),tt?0:-Math.PI/2),nt=tt?Math.PI*.75:Math.PI/4,yt=(z,X,j)=>{let it=!1;for(let q=0,Bt=z.length-1;q<z.length;Bt=q++){let[jt,Mt]=z[q],[pe,Gt]=z[Bt];Mt>j!=Gt>j&&X<(pe-jt)*(j-Mt)/(Gt-Mt)+jt&&(it=!it)}return it},et=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],pt=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],J=(z,X)=>{let j=new cs(z.map(([Bt,jt])=>new ot(Bt,0,jt))).getPoints(28),it=[],q=[];return j.forEach((Bt,jt)=>{let Mt=j[Math.max(0,jt-1)],pe=j[Math.min(j.length-1,jt+1)],Gt=Math.hypot(pe.x-Mt.x,pe.z-Mt.z),Jt=-(pe.z-Mt.z)/Gt*X/2,ge=(pe.x-Mt.x)/Gt*X/2;it.push([Bt.x+Jt,Bt.z+ge]),q.unshift([Bt.x-Jt,Bt.z-ge])}),[...it,...q]},Dt=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],wt=Dt.map((z,X)=>J(z,X>1?26:21)),Xt=Dt.map((z,X)=>J(z,X>1?33:28)),Yt=[271,-36],te=(z,X)=>[Yt[0]+z*Math.cos(X*Je),Yt[1]+z*Math.sin(X*Je)],rt=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(z,X)=>te(86,48-X*8))],ft=[[196,-27],[230,-27],[230,28],[196,28]],L=[[256,-174],[256,-136],[314,-146],[316,-180]],Ut=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],At=(z,X)=>{let[j,it]=e(z,X);return[(j+it)*C,(it-j)*C]},Ot=(z,X)=>{let[j,it]=e(z,X);return[(it-j)*C-12,-100-(j+it)*C]},ut=(z,X,j=-45,it=45)=>Array.from({length:31},(q,Bt)=>z(X,_n(j,it,Bt/30))),vt=(z,X,j)=>z>0?[X,-j]:[-j,X],kt=(z,X,j)=>z>0?[j-12,-100-X].map((it,q)=>q?it:-j-12):[X-12,-100+j];{let X=o(2048,2048,(Mt,pe)=>{let Gt=pe/1040,Jt=(fe,be)=>{Mt.beginPath(),fe.forEach(($e,_)=>Mt[_?"lineTo":"moveTo"](...$e)),Mt.closePath(),Mt.fillStyle=be,Mt.fill()},ge=(fe,be,$e,_,k,bt,Tt,Lt=1.6,ce)=>{for(let ve=0;ve<fe;ve++){let xe=_n(_,bt,a()),Me=_n(k,Tt,a());ce&&!ce(xe,Me)||(Mt.globalAlpha=$e*(.4+a()*.6),Mt.fillStyle=be[Math.floor(a()*be.length)],Mt.fillRect(xe,Me,.5+a()*Lt,.5+a()*Lt*.7))}Mt.globalAlpha=1};Mt.setTransform(Gt,0,0,Gt,460*Gt,520*Gt),Mt.fillStyle="#6a5037",Mt.fillRect(-460,-520,1040,1040),ge(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),Jt(Ut,"#526f30"),ge(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(fe,be)=>yt(Ut,fe,be));{let[fe,be]=[-398,-161],$e="#97846f",_=(bt,Tt)=>[fe+(bt+Tt)*C,be+(bt-Tt)*C],k=(bt,Tt,Lt,ce)=>{Mt.beginPath(),Mt.arc(bt,Tt,Lt,0,6.2832),Mt.fillStyle=ce,Mt.fill()};Mt.save(),Jt([_(-6,-6),_(240,-6),_(240,240),_(-6,240)],"rgba(0,0,0,0)"),Mt.clip(),k(fe+60,be,95,$e),Mt.restore(),Jt([_(7,7),_(84,7),_(84,84),_(7,84)],"#526f30"),k(fe,be,14,$e),k(fe+60,be,9,$e),Mt.strokeStyle="#efece2",Mt.lineWidth=.6;for(let bt of[_(300,0),_(0,300)])Mt.beginPath(),Mt.moveTo(fe,be),Mt.lineTo(...bt),Mt.stroke()}Jt([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),Jt([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let fe of[-16,-21.5])Jt([[92,fe],[92,fe-1.6],[199,fe-5.6],[199,fe-3.6]],"rgba(118,104,76,.55)");Jt([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[fe,be]of[[118,6.5],[165,6]])Mt.beginPath(),Mt.arc(fe,-36,be,0,6.2832),Mt.fillStyle="#96765f",Mt.fill();ge(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),ge(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),Jt([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),ge(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),Jt([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let fe of Xt)Jt(fe,"#857d6c");for(let[fe,be]of[...wt.map($e=>[$e,"#737477"]),[et,"#978d7b"],[pt,"#7e7d7b"],[ft,"#85837e"],[rt,"#8f8e8a"],[L,"#a08a68"]]){Jt(fe,be);let $e=fe.map(k=>k[0]),_=fe.map(k=>k[1]);ge(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...$e),Math.min(..._),Math.max(...$e),Math.max(..._),1,(k,bt)=>yt(fe,k,bt))}{let fe=(be,$e,_)=>{Mt.beginPath(),Mt.arc(...be,$e,0,6.2832),Mt.fillStyle=_,Mt.fill()};Mt.save(),Jt([te(-4,0),te(86,-45),te(110,0),te(86,45)],"rgba(0,0,0,0)"),Mt.clip(),fe(te(30,0),40,"#9b8f7d"),Mt.restore(),fe(te(0,0),7,"#9b8f7d"),fe(te(32,0),3,"#b3a893"),Mt.strokeStyle="#f2efe6",Mt.lineWidth=.7;for(let be of[-45,45])Mt.beginPath(),Mt.moveTo(...te(1,be)),Mt.lineTo(...te(85,be)),Mt.stroke()}{let fe=5,be=()=>(fe=fe*16807%2147483647)/2147483647;for(let $e=0;$e<14e3;$e++){let _=69+be()*351,k=-325+be()*164;yt(et,_,k)&&(Mt.globalAlpha=.2+be()*.3,Mt.fillStyle=["#c9c1b2","#6c6354","#857a68","#b3a998"][$e%4],Mt.fillRect(_,k,.5+be()*1.2,.5+be()*.9))}Mt.globalAlpha=1}{let fe=Mt.createLinearGradient(-97,0,-46,0);fe.addColorStop(0,"rgba(106,80,55,1)"),fe.addColorStop(.25,"rgba(106,80,55,1)"),fe.addColorStop(1,"rgba(106,80,55,0)"),Mt.fillStyle=fe,Mt.fillRect(-97,-81,52,56),ge(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let me=fe=>{Mt.save(),Mt.beginPath(),[fe(0,0),...ut(fe,200)].forEach((be,$e)=>Mt[$e?"lineTo":"moveTo"](...be)),Mt.clip();for(let be=-45;be<60;be++)Mt.fillStyle=be&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",Mt.fillRect(-440,be*9.5,880,9.5),Mt.fillRect(be*9.5,-440,9.5,880);Mt.restore()},oe="#4b6b2c",ee="#96765f",_e="#6d6e69";Jt([...ut(At,201),vt(1,200,7),vt(1,80,14),vt(1,40,24),vt(1,0,24),[-24,-14],[-24,0],vt(-1,40,24),vt(-1,80,14),vt(-1,200,7)],oe),me(At),Jt([[-20,-20],[58,-19],...ut((fe,be)=>{let[$e,_]=e(fe,be);return[($e+_+50)*C,(_+50-$e)*C]},59,-78,78).reverse(),[-19,58]],ee),Jt([[6,6],[64,4],[66,66],[4,64]],oe);{let[fe,be]=At(50,0);Mt.beginPath(),Mt.arc(fe,be,5.6,0,6.2832),Mt.fillStyle=ee,Mt.fill()}Jt([...ut(Ot,201),kt(1,200,25),kt(1,0,28),kt(-1,0,25),kt(-1,200,5.5)],oe),me(Ot);{let[fe,be]=Ot(43,0);Mt.beginPath(),Mt.arc(fe,be,58,0,6.2832),Mt.fillStyle=_e,Mt.fill(),Jt([kt(1,48,27.4),kt(1,-3,28.4),kt(-1,-3,25.8),kt(-1,51,20.4),[fe,be]],_e)}Mt.strokeStyle="#efece2",Mt.lineWidth=.5;for(let[fe,be]of[[At,45],[At,-45],[Ot,45],[Ot,-45]])Mt.beginPath(),Mt.moveTo(...fe(2,be)),Mt.lineTo(...fe(200,be)),Mt.stroke()});X.anisotropy=8;let j=188,it=1130,q=new Cn(it,it,j,j);q.rotateX(-Math.PI/2);let Bt=q.attributes.position,jt=q.attributes.uv;for(let Mt=0;Mt<Bt.count;Mt++){let pe=Bt.getX(Mt)+45,Gt=-Bt.getZ(Mt)-12,Jt=w(pe,Gt,-.25);Bt.setXYZ(Mt,Jt.x,Jt.y,Jt.z),jt.setXY(Mt,Tn((pe+460)/1040,.004,.996),Tn(1-(Gt+520)/1040,.004,.996))}q.computeVertexNormals(),n(q,new Ke({map:X,roughness:1}),!1)}let Kt=N("#1b5a3f",{roughness:.85}),P=N("#17181b",{roughness:1}),S=z=>{let X=[];for(let j=-45;j<=45;j+=3)X.push(z.P(...e(m+.3,j)));return X},H=(z,X,j)=>{let it=[],q=(Bt,jt)=>z.P(...e(m-.1,Bt),jt);for(let Bt=0;Bt<6;Bt++){let jt=_n(X,j,Bt/6),Mt=_n(X,j,(Bt+1)/6);it.push([q(jt,.15),q(Mt,.15),q(Mt,3.7),q(jt,3.7)])}n(r(it),Kt,!0)};st(S(ht),4,xt,.4),st(S(at),4,xt,.4),H(ht,-9,4),H(at,-10,-.8),H(at,.4,9),st([ht.by(1,68,19),ht.by(1,130,12),ht.by(1,m,7),ht.P(...e(m+.3,45))],4,xt,.3),st([ht.by(-1,75,19),ht.by(-1,140,12),ht.by(-1,m,7),ht.P(...e(m+.3,-45))],4,K,.22);for(let z of[-1,1])st([ht.by(z,6,25),ht.by(z,42,20)],5,K,.2);let Et=(z,X)=>z>0?28-(X-1)*.015:25.4-(X-1)*.1;for(let[z,X,j,it]of[[1,21,45,60],[-1,24,48,76]]){let q=Bt=>at.by(z,Bt,Et(z,Bt));st([at.P(...e(m+.3,45*z)),q(m),q(it)],4,xt,.3),st([q(it),q(j)],5,K,.2),st([q(X),q(6)],5,K,.2)}for(let z of[ht,at])b(new ke(1,1,1,8),s("#f2c81e"),[-1,1].map(X=>[z.P(...e(m+.6,45*X),6),.3,12,.3]));let Nt=()=>{let z=at,X=14,j=(Mt,pe,Gt)=>[(Mt*pe+Mt*Gt)*C,(pe-Gt)*C],it=[j(-1,1,Et(-1,1)),[-10.5,-22.8],[.5,-25.2],[11.5,-24],j(1,1,Et(1,1))],q=(Mt,pe,Gt,Jt=0)=>{let[ge,me]=it[Mt],[oe,ee]=it[Mt+1];return z.P(_n(ge,oe,pe),_n(me,ee,pe)+Jt,Gt)},Bt=[],jt=[];st(it.map(Mt=>z.P(...Mt)),X,K,.2);for(let Mt=0;Mt<4;Mt++){Bt.push([q(Mt,0,X),q(Mt,1,X),q(Mt,1,X+3.2,3.6),q(Mt,0,X+3.2,3.6)]);let pe=Mt?0:.3,Gt=Mt<3?1:.97;jt.push([q(Mt,pe,.1,.3),q(Mt,Gt,.1,.3),q(Mt,Gt,4.7,.3),q(Mt,pe,4.7,.3)])}n(r(Bt,()=>[0,0,4,1.6]),U,!1,!1),n(r(jt),P,!0)};((z,X,j,it,q)=>{st([z.by(-1,4,26),z.P(-X,j),z.P(X,j),z.by(1,4,26)],it,K,.2),n(r([[z.P(-X,j,it),z.P(X,j,it),z.P(X,j+4,it+3.5),z.P(-X,j+4,it+3.5)]],()=>[0,0,9,2]),U,!1,!1),n(r([[z.P(-q,j+.3,.1),z.P(q,j+.3,.1),z.P(q,j+.3,4.6),z.P(-q,j+.3,4.6)]]),P,!0)})(ht,14,-25,13,11),Nt();{let z=ht,X=(q,Bt,jt,Mt,pe,Gt,Jt)=>{let ge=z.P(q,Bt,0);return ge.y=z.P(q,-45,0).y+jt,D(ge,Mt,pe,Gt,z.turn,Jt)};X(2,-45,4.6,10,9.6,8,s("#23914c")),X(2,-45,9.7,11.4,.6,9.6,s("#17633a")),X(2,-40.9,6.4,5,3,.25,s("#1a743c")),X(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let j=[],it=[z.by(-1,46,28),z.by(-1,8,32),z.P(-15,-30),z.P(15,-30),z.by(1,8,32),z.by(1,40,28)];it.slice(0,-1).forEach((q,Bt)=>{let jt=it[Bt+1],Mt=q.distanceTo(jt),pe=Math.atan2(-(jt.z-q.z),jt.x-q.x);for(let Gt=0;Gt<Mt;Gt+=1.75)for(let Jt=0;Jt<3;Jt++)j.push([q.clone().lerp(jt,(Gt+Jt%2*.8)/Mt).setY(tt?-Z+.5+Jt*.95:.5+Jt*.95),1.9+a()*.8,1.1,1.5,pe+a()*.25])}),b(new Li(.62,0),s("#74757a",{flatShading:!0}),j)}let ie=(()=>{let z=o(256,256,(X,j,it)=>{X.fillStyle="#27315c",X.fillRect(0,0,j,it);for(let q=0;q<it;q+=16)X.fillStyle="rgba(0,0,12,.4)",X.fillRect(0,q,j,2.6),X.fillStyle="rgba(255,255,255,.05)",X.fillRect(0,q+3,j,3)});return new Ke({map:z,roughness:.75,side:Pe})})(),dt=N("#f1f1ec",{roughness:.6}),Pt=s("#8b8a86");{let z=at,X=-2,j=-36,it=9.6,q=5.2,Bt=Jt=>(Jt&&M.push(Jt),Jt),jt=(Jt,ge,me,oe,ee,_e,fe)=>Bt(D(z.P(Jt,ge,me),oe,ee,_e,z.turn,fe)),Mt=s("#4f6fae",{roughness:.8}),pe=s("#8a7660"),Gt=(Jt,ge,me)=>z.P(X+Jt,j+ge,me);jt(X,j,.5,20,1,11,Pt),jt(X,j,4.4,19,7.4,10.2,Mt);for(let Jt of[-1,1])jt(X+Jt*6.4,j+q+.1,4.6,5.4,6.4,.3,s("#456099"));jt(X,j+q+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),jt(X,j,8.2,19.5,.4,10.7,s("#1c2446"));{let oe=[[Gt(-it,q,8.3),Gt(it,q,8.3),Gt(it,q,19),Gt(-it,q,19)],[Gt(it,-q,8.3),Gt(-it,-q,8.3),Gt(-it,-q,17.4),Gt(it,-q,17.4)],...[-1,1].map(_e=>[Gt(_e*it,-q,8.3),Gt(_e*it,q,8.3),Gt(_e*it,q,19),Gt(_e*it,-q,17.4)])];Bt(n(r(oe,_e=>_e<2?[0,0,1.4,1]:[0,0,.8,1]),ie,!0));let ee=(_e,fe,be)=>Gt(_e,fe,be+(fe+q)/(2*q)*(19-17.4)+17.4);Bt(n(r([[ee(-it-.9,q+1.4,.95),ee(it+.9,q+1.4,.95),ee(it+.9,-q-3.4,.95),ee(-it-.9,-q-3.4,.95)]]),N("#4a4d50"),!0)),Bt(n(r([[ee(-it-.9,q+1.4,-.35),ee(it+.9,q+1.4,-.35),ee(it+.9,q+1.4,.95),ee(-it-.9,q+1.4,.95)],[ee(-it-.9,-q-3.4,-.1),ee(it+.9,-q-3.4,-.1),ee(it+.9,-q-3.4,.95),ee(-it-.9,-q-3.4,.95)],...[-1,1].map(_e=>[ee(_e*(it+.9),-q-3.4,-.1),ee(_e*(it+.9),q+1.4,-.35),ee(_e*(it+.9),q+1.4,.95),ee(_e*(it+.9),-q-3.4,.95)]),[ee(-it-.9,q+1.4,-.1),ee(it+.9,q+1.4,-.1),ee(it+.9,-q-3.4,-.1),ee(-it-.9,-q-3.4,-.1)]]),dt,!0))}for(let Jt of[-1,1])jt(X+Jt*3.75,j+q+.15,15.6,6.6,4.4,.25,s("#1f2850")),jt(X+Jt*7.15,j+q+.2,15.6,.25,4.5,.3,dt),jt(X+Jt*9.45,j+q+.1,13.6,.3,10.4,.3,dt),jt(X+Jt*3.75,j+q+.22,13.3,6.8,.2,.3,dt);jt(X,j+q+.22,15.6,.55,4.8,.35,s("#e9e4c9")),jt(X,j+q+.2,11.2,9.4,2.4,.25,dt);{let $e=function(_){Bt(b(v,pe,_))},Jt=-it-2.7,ge=[],me=(_,k,bt,Tt,Lt,ce)=>ge.push([Gt(_,k,bt),Tt,Lt,ce,z.turn]);me(Jt,2.2,8.4,5.2,.35,6.2);for(let _ of[Jt-2.4,Jt+2.4])for(let k of[5,-.7])me(_,k,4.2,.4,8.4,.4);for(let[_,k,bt,Tt]of[[Jt,5.1,5.2,.25],[Jt-2.5,2.2,.25,6]]){me(_,k,11.7,bt,.3,Tt),me(_,k,9.2,bt,.2,Tt);let Lt=8;for(let ce=0;ce<=Lt;ce++)me(_+(bt>1?(ce/Lt-.5)*bt:0),k+(Tt>1?(ce/Lt-.5)*Tt:0),10.2,.16,3,.16)}let oe=11,ee=-1,_e=.98,fe=8.4/oe;for(let _=0;_<oe;_++){let k=ee-_*_e,bt=8.4-(_+1)*fe;me(Jt,k,bt+.1,4.2,.2,1.1),me(Jt-2.2,k,bt+1.75,.16,3.4,.16),me(Jt+2.2,k,bt+1.75,.16,3.4,.16)}$e(ge);let be=[];for(let _ of[Jt-2.2,Jt+2.2])for(let[k,bt]of[[3.45,.3],[.1,.7]])be.push([Gt(_,ee+.5,8.4+k-.4),Gt(_,ee-oe*_e+.4,k),Gt(_,ee-oe*_e+.4,k+bt),Gt(_,ee+.5,8.4+k+bt-.4)]);Bt(n(r(be),N("#8a7660"),!0)),jt(X-it-.1,j+1.6,11.9,.25,6.6,3,dt)}}let Qt=o(512,128,(z,X,j)=>{z.fillStyle="#d3ad77",z.fillRect(0,0,X,j);for(let it=0;it<170;it++){z.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,z.lineWidth=1+a()*2;let q=a()*j;z.beginPath(),z.moveTo(0,q),z.bezierCurveTo(X*.3,q+a()*14-7,X*.6,q+a()*14-7,X,q),z.stroke()}z.fillStyle="rgba(70,40,15,.45)";for(let it=0;it<8;it++)z.fillRect(it*64,0,1.8,j)}),he=new Ke({map:Qt,roughness:.85,side:Pe}),G=N("#4b372b"),Ft=N("#4a4d50"),_t=s("#c59d64"),zt=(z,X,j,it,q,Bt,jt,Mt,pe)=>{let Gt=q+Bt,Jt=Math.PI/2-X*Math.PI/4+z.turn,ge=(_,k,bt)=>z.by(X,_,k,bt),me=(_,k,bt,Tt,Lt,ce,ve=ce)=>[ge(_,bt,Lt),ge(k,Tt,Lt),ge(k,Tt,ve),ge(_,bt,ce)],oe=ie,ee=jt?1:0,_e=(j+it)/2,fe=it-j;n(r([me(j,it,Gt,Gt,ee,7.9),me(j,j,q,Gt,ee,9,7.9),me(it,it,q,Gt,ee,9,7.9)],_=>_?[0,0,.5,1]:[0,0,3,1]),oe,!0),n(r([me(j+.2,it-.2,Gt-.15,Gt-.15,ee,7.8),me(j+.15,j+.15,q+.5,Gt,ee,8.8,7.8),me(it-.15,it-.15,q+.5,Gt,ee,8.8,7.8)],_=>_?[0,0,.5,1]:[0,0,1,1]),jt?G:he,!1),jt&&D(ge(_e,(q+Gt)/2,.5),fe,1,Bt,Jt,Pt),n(r([[ge(j-1,q-1.8,9.9),ge(it+1,q-1.8,9.9),ge(it+1,Gt+1,8.1),ge(j-1,Gt+1,8.1)]]),Ft,!0),n(r([me(j-1,it+1,q-1.85,q-1.85,8.8,9.95),me(j-1.05,j-1.05,q-1.8,Gt+1,9.1,9.95,8.15).map((_,k)=>k===1?ge(j-1.05,Gt+1,7.3):_),me(it+1.05,it+1.05,q-1.8,Gt+1,9.1,9.95,8.15).map((_,k)=>k===1?ge(it+1.05,Gt+1,7.3):_),me(j-1,it+1,Gt+1.05,Gt+1.05,7.4,8.15)]),dt,!1);let be=[],$e=s("#24272b");for(let _=0;_<5;_++)be.push([ge(_n(j+.3,it-.3,_/4),q,4.5),_%4?.35:.8,9,_%4?.35:.8,Jt]);if(b(v,dt,be.filter((_,k)=>!(k%4)||!jt)),jt&&b(v,$e,be.filter((_,k)=>k%4)),jt||b(v,dt,[j,it].map(_=>[ge(_,Gt,4),.8,8,.8,Jt])),D(ge(_e,Gt-1.6,ee+1.6),fe-2,.3,1.5,Jt,jt?s("#4a608c"):_t),D(ge(_e,Gt-.5,ee+2.9),fe-2,1.2,.3,Jt,jt?s("#4a608c"):_t),pe&&(n(r([me(it-5,it,q-.1,q-.1,0,9)],()=>[0,0,.5,1]),ie,!0),n(r([me(it-4.9,it-.1,q+.1,q+.1,0,8.9)],()=>[0,0,.3,1]),he,!1),b(v,dt,[[ge(it-5,q-.1,4.5),.5,9,.5,Jt]])),n(r([me(j,it-(pe?9:5),q,q,0,jt?6:pe?8.6:3.8)],()=>[0,0,fe/3,1.6]),U,!1,!1),jt){let _=[],k=[];for(let ve of[-.3,0,.3])for(let xe of[Gt+.1,Gt-.3])_.push([ge(_e+ve*fe,xe,6.2),2.9,1.7,.25,Jt]),k.push([ge(_e+ve*fe,xe+(xe>Gt?.1:-.1),6.2),2.3,1.1,.3,Jt]);b(v,dt,_),b(v,s("#2b3440"),k),n(new ke(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(ge(X<0?it-2.4:j+2.4,q+3,2.5));let Tt=o(512,64,(ve,xe,Me)=>{ve.fillStyle="#f4f5f2",ve.fillRect(0,0,xe,Me),ve.fillStyle="#27407c",ve.font="bold 50px Arial",ve.textAlign="center",ve.textBaseline="middle",[...Mt].forEach((Ne,Fe)=>ve.fillText(Ne,xe/2+(Fe-(Mt.length-1)/2)*50,Me/2+3))}),Lt=q-2,ce=(ve,xe)=>ge(_e-X*ve,Lt,xe);n(r([[ce(-4.4,8.75),ce(4.4,8.75),ce(4.4,9.95),ce(-4.4,9.95)]],()=>[0,0,1,1]),new Ke({map:Tt,side:Pe}),!1,!1)}};zt(ht,1,42,68,18,10,!1,"",!0),zt(ht,-1,46,74,18,10,!1),zt(at,1,21,45,27.4,10,!0,"VISITORS"),zt(at,-1,24,48,21.6,10,!0,"HOME");let Vt=(z,X)=>b(v,X,z.flatMap(([j,it])=>{let q=(Bt,jt,Mt)=>j.clone().add(new ot(Bt*Math.cos(it)+Mt*Math.sin(it),jt,-Bt*Math.sin(it)+Mt*Math.cos(it)));return[[q(0,2.5,0),6.4,.25,2.6,it],[q(0,1.5,2.4),6.4,.2,.9,it],[q(0,1.5,-2.4),6.4,.2,.9,it],[q(-2,1.2,0),.3,2.4,3.6,it],[q(2,1.2,0),.3,2.4,3.6,it]]}));Vt([[at.by(-1,15,29.5),nt],[at.by(1,12,34),nt+Math.PI/2],[w(133,-25.5),nt],[w(144,-26),nt]],s("#2b56a8")),Vt([[at.by(-1,58,25),nt],[w(155,-26.5),nt],[w(214,-20),nt],[w(214,23),nt]],s("#6b5a49"));{let j=Math.cos(nt+Math.PI/2),it=Math.sin(nt+Math.PI/2),q=w(140,-76),Bt=(_,k,bt)=>new ot(q.x+_*j+bt*it,q.y+k,q.z-_*it+bt*j),jt=[],Mt=["#77736c","#8a857b","#625f5a","#7f7566"].map(_=>s(_,{flatShading:!0})),pe=[[],[],[],[]],Gt=nt+Math.PI/2;D(Bt(0,1.35,0),6,2.9,3.5,Gt,s("#4a4742"));for(let _=0;_<5;_++){let k=.28+_*.6,bt=_%2*.55;for(let Tt of[-1,1]){for(let Lt=-3.2+bt;Lt<3.3;Lt+=1.08)pe[Math.floor(a()*4)].push([Bt(Lt+a()*.2,k,Tt*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,Gt+a()*.2-.1]);for(let Lt=-1.5+bt;Lt<1.6;Lt+=1.05)pe[Math.floor(a()*4)].push([Bt(Tt*(3.12+a()*.22),k,Lt),.7,.56+a()*.1,.95+a()*.25,Gt+a()*.2-.1])}}pe.forEach((_,k)=>b(new Li(.62,0),Mt[k],_.map(([bt,Tt,Lt,ce,ve])=>[bt,Tt,Lt,ce,ve])));let Jt=13,ge=Array.from({length:Jt},(_,k)=>{let bt=k/Jt*6.2832,Tt=.9+a()*.2;return[Math.cos(bt)*5.3*Tt,Math.sin(bt)*3.2*Tt]}),me=[],oe=(_,k,bt)=>ge.map(([Tt,Lt],ce)=>Bt(Tt*_,k+Math.sin(ce*2.3+bt)*.08,Lt*_)),ee=oe(.9,2.85,0),_e=oe(1,3.3,1),fe=oe(.97,3.85,2),be=oe(.6,4.02,3),$e=Bt(0,4.05,0);for(let _=0;_<Jt;_++){let k=(_+1)%Jt;me.push([ee[k],ee[_],_e[_],_e[k]],[_e[k],_e[_],fe[_],fe[k]],[fe[k],fe[_],be[_],be[k]],[be[k],be[_],$e,$e],[ee[_],ee[k],Bt(0,2.85,0),Bt(0,2.85,0)])}n(r(me),N("#8b8a84",{flatShading:!0}),!0)}D(w(272,58,2.8),9,4.6,6,nt-.3,s("#b3282a")),D(w(272,58,5.3),9.4,.4,6.4,nt-.3,s("#2a2c30"));{let z=[];for(let q=-48;q<106;q+=6)z.push([w(q,-60.5,.3),5.8,1.5,1.6,nt]);b(v,s("#86857f"),z);let[X,j]=[177,-51];D(w(X,j,4),20,8.4,8,nt,s("#d9d8cd"));let it=[];for(let q=-9;q<=9;q++)for(let Bt of[-4.05,4.05])it.push([w(X+q,j+Bt,4),.25,7.8,.2,nt]);b(v,s("#bfbeb2"),it)}st([[198,-44],[150,-44],[104,-43],[103,-25]].map(([z,X])=>w(z,X)),8,K,.2);{let z=n(new xn(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);z.scale.set(1,.13,1),z.position.copy(w(118,-36,-.15)),b(v,s("#f2efe6"),[[w(118,-36,.5),.45,.16,1.9,nt],[w(165,-36,.06),1.4,.2,1.4,nt+Math.PI/4]])}{let z=new On,X=s("#1f5a3a",{roughness:.8}),j=s("#eef0ea",{roughness:.6}),it=o(256,128,(Jt,ge,me)=>{Jt.fillStyle="#6f7376",Jt.fillRect(0,0,ge,me);for(let oe=0;oe<12;oe++)for(let ee=-1;ee<18;ee++)Jt.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,Jt.fillRect(ee*16+oe%2*8,oe*me/12,15,me/12-1)}),q=new Ke({map:it,roughness:.95,side:Pe});z.position.copy(w(213,4)),z.rotation.y=(tt?Math.PI/2:0)-Math.PI/4,i.add(z);let Bt=(Jt,ge,me,oe,ee,_e,fe)=>{let be=new Ue(v,fe);return be.scale.set(Jt,ge,me),be.position.set(oe,ee,_e),be.castShadow=be.receiveShadow=!0,z.add(be),be};Bt(22,9,11,0,4.5,-1,X);for(let Jt of[-10.8,10.8])Bt(.9,9,.9,Jt,4.5,7.2,j),Bt(.7,9,.7,Jt,4.5,4.5,j);Bt(10.5,4.6,.3,.6,5.6,4.6,j),Bt(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let Jt=1;Jt<6;Jt++)Bt(9.7,.08,.35,.6,3.7+Jt*.63,4.75,s("#b9bab3"));Bt(11.4,.35,1.6,.6,3.3,5.2,j),Bt(2.2,2.6,.3,-7.8,5.6,4.6,j),Bt(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let Jt=0;Jt<4;Jt++)Bt(2.2,.6,.2,8.6,7.2-Jt*.85,4.6,j);let jt=(Jt,ge,me)=>new ot(Jt,ge,me),Mt=new Ue(r([[jt(-12.2,9.1,8.6),jt(12.2,9.1,8.6),jt(12.2,13,-1),jt(-12.2,13,-1)],[jt(-12.2,13,-1),jt(12.2,13,-1),jt(12.2,9.1,-8),jt(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),q);Mt.castShadow=!0,z.add(Mt),Bt(24.6,.8,.4,0,8.9,8.6,j);for(let Jt of[-11.05,11.05]){let ge=new Ue(r([[jt(Jt,9,7.6),jt(Jt,9,-7),jt(Jt,12.8,-1),jt(Jt,12.8,-.9)]]),N("#1f5a3a"));z.add(ge)}for(let Jt of[13,21.4]){let ge=new Ue(new ke(1,1,3,10),s("#191b1e"));ge.position.set(Jt,1.5,2.6),z.add(ge)}let pe=[],Gt=(Jt,ge,me,oe,ee)=>{for(let _e=0;_e<ee;_e++)pe.push([w(_n(Jt,me,_e/(ee-1)),_n(ge,oe,_e/(ee-1)),.7),3.4,1.7,1.8,nt+a()*.3])};Gt(203,-28,228,-28,5),Gt(230,-22,230,24,7),Gt(203,29,228,29,5),b(v,s("#5d5e60"),pe)}Ht(...(z=>[z.x,-z.z])(ht.P(...e(m+4,-3.7))),34,ht.P(...e(m+4,-3.7)).y),n(new ke(.14,.22,30,7),K,!1).position.copy(at.P(...e(m+7,1),15));{let z=[],X=[];for(let[oe,ee]of[[-17,24],[-26,14]]){let _e=fe=>-fe*Je+at.turn;for(let fe=0;fe<5;fe++){let be=$e=>{let[_,k]=e(m+9+fe*2.3,oe);return at.P(_+$e*Math.cos(oe*Je),k-$e*Math.sin(oe*Je),1.2+fe*1.2)};z.push([be(0),ee,.28,1.4,_e(oe)]);for(let $e of[-ee/2+.2,0,ee/2-.2]){let _=be($e),k=1.2+fe*1.2;_.y-=k/2,X.push([_,.2,k,.2,_e(oe)])}}}b(v,s("#b9bec2",{metalness:.4,roughness:.4}),z),b(v,s("#6f767b"),X);let[j,it]=e(m+15,4),q=[];for(let oe=0;oe<16;oe++){let ee=oe/16*6.283;q.push([at.P(j+Math.cos(ee)*9,it+Math.sin(ee)*7,.5),2.6,1.8,2,a()*3])}b(new Li(.6,0),s("#8b8984",{flatShading:!0}),q),b(new xn(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([oe,ee,_e])=>[at.P(j+oe,it+ee,_e*.6),_e,_e,_e]));let Bt=(oe,ee,_e)=>at.by(1,oe,ee,_e),jt=[],Mt=[],pe=Math.PI/4+at.turn;for(let[oe,ee,_e,fe]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])jt.push([Bt(oe,_e,0),Bt(ee,fe,0),Bt(ee,fe,11),Bt(oe,_e,11)]);jt.push([Bt(100,45,11),Bt(168,45,11),Bt(168,59,11),Bt(100,59,11)]),n(r(jt,oe=>oe===2||oe===3?[0,0,5,4]:[0,0,22,oe===4?5:4]),U,!1,!1);for(let oe of[100,117,134,151,168]){for(let ee of[45,59])Mt.push([Bt(oe,ee,5.5),.3,11,.3,pe]);Mt.push([Bt(oe,52,11),.3,.3,14,pe])}for(let oe of[45,59])Mt.push([Bt(134,oe,11),68,.3,.3,pe]);b(v,K,Mt);let Gt=s("#e0a92a"),Jt=s("#2f62b5"),ge=s("#b8402f"),me=(oe,ee,_e,fe,be,$e,_,k=0)=>D(w(oe,ee,_e),fe,be,$e,nt+k,_);for(let oe of[268,288]){me(oe,-154,5,.6,10,.6,Jt);for(let ee of[-1,1]){let _e=me(oe,-154+ee*2,5,.45,10.6,.45,Jt);_e.rotation.order="YXZ",_e.rotation.x=ee*.38}}me(278,-154,10,21,.5,.5,Jt);for(let oe of[274,282])me(oe,-154,2,2,.3,1,s("#22252a")),me(oe,-154,6,.1,8,.1,K);me(302,-157,5,8,.5,8,Gt);for(let[oe,ee]of[[298,-161],[306,-161],[298,-153],[306,-153]])me(oe,ee,5.5,.6,11,.6,Jt);me(302,-157,11.2,9.4,.6,9.4,ge);{let oe=me(293,-157,2.7,12,.3,3,Gt);oe.rotation.order="YXZ",oe.rotation.z=.46;for(let ee of[-1.5,1.5]){let _e=me(293,-157+ee,3,12,.9,.2,ge);_e.rotation.order="YXZ",_e.rotation.z=.46}me(308,-157,2.8,.3,5.6,2.6,Jt)}for(let[oe,ee]of[[259,-214],[259,-206],[279,-6]])D(w(oe,ee,4),4,8,4,nt,s("#2f7a4b")),D(w(oe,ee,8.2),4.4,.5,4.4,nt,s("#e9ecea"));st([te(26,72),...Array.from({length:13},(oe,ee)=>te(85,48-ee*8)),te(26,-72)].map(([oe,ee])=>w(oe,ee)),3.4,xt,.35),st([te(18,84),te(-9,40),te(-9,-40),te(18,-84)].map(([oe,ee])=>w(oe,ee)),8,K,.2),b(v,s("#fff"),[te(50,-45),te(70.7,0),te(50,45)].map(([oe,ee])=>[w(oe,ee,.15),1.3,.25,1.3,nt]))}{let[z,X]=[-398,-161],j=s("#3d4348"),it=s("#b9ad97"),q=tt?0:-Math.PI/2;for(let Bt of[-1,1])D(w(z+14,X+Bt*62,3.6),30,7.2,9,q+Bt*Math.PI/4*-1+Math.PI/4*1,it),D(w(z+14,X+Bt*62,7.6),33,.8,12,q+Bt*Math.PI/4*-1+Math.PI/4,j);st([w(z+6,X-40),w(z-22,X-14),w(z-22,X+14),w(z+6,X+40)],16,K,.3),b(v,s("#fff"),[[z+127,X],[z+64,X-64],[z+64,X+64]].map(([Bt,jt])=>[w(Bt,jt,.2),1.4,.3,1.4,nt]))}{let z=tt?ht:at,X=o(512,tt?300:256,(me,oe,ee)=>{me.fillStyle="#f4f5f2",me.fillRect(0,0,oe,ee);let _e=tt?74:8;me.fillStyle="#2446a4",me.fillRect(8,_e,oe-16,ee-_e-8),me.textAlign="center",me.font="bold 40px Arial",me.fillStyle="#f4f5f2",me.fillText("HOME",92,_e+46),me.fillText("GUEST",oe-96,_e+46),me.font="bold 30px Arial",me.fillText("INN",256,_e+140);for(let[fe,be]of[["BALL",96],["STRIKE",256],["OUT",oe-96]])me.fillText(fe,be,ee-44);me.fillStyle="#15181c",me.fillRect(48,_e+58,88,66),me.fillRect(oe-140,_e+58,88,66),me.fillRect(232,_e+24,48,78)}),[j,it,q,Bt,jt]=tt?[123,20,15,8.8,12]:[168,22,14,7,17],Mt=z.by(-1,j,it,jt),pe=new On,Gt=s(tt?"#6a5a48":"#3b3a3c");pe.position.copy(Mt),pe.lookAt(z.P(0,30,jt-3));let Jt=new Ue(v,s("#83898d")),ge=new Ue(new Cn(q,Bt),new Qe({map:X,color:"#c9c9c9"}));Jt.scale.set(q+.4,Bt+.4,.8),Jt.castShadow=!0,ge.position.z=.45,pe.add(Jt,ge);for(let me of[-q*.25,q*.25]){let oe=new Ue(v,Gt);oe.scale.set(1.1,jt,.9),oe.position.set(me,-jt/2-1,-.7),pe.add(oe)}i.add(pe)}let re=["oak","oak","bare","bare","bare","birch","pine","pine"].map(z=>({k:z,l:[],m:new Qe({map:St(z),alphaTest:.32,side:Pe,color:z==="pine"?"#b9c5b2":"#cfcdca"})})),ye=(z,X,j,it)=>[[0,0],[it,0],[-it,0],[0,it],[0,-it]].some(([q,Bt])=>yt(z,X+q,j+Bt)),ne=(z,X,j,it)=>{let q=Math.hypot(z,X),Bt=Math.atan2(z,X)/Je,jt=x(1,z,X),Mt=x(-1,z,X),pe=A(1,z,X),Gt=A(-1,z,X);return Math.abs(Bt)<=47&&q<m+9||pe>-34&&pe<m+12&&jt>-2&&jt<j(pe)||Gt>-34&&Gt<m+12&&Mt>-2&&Mt<it(Gt)||q<52},Oe=(z,X)=>{if([et,ft].some(q=>ye(q,z,X,5))||ye(pt,z,X,12)||Xt.some(q=>ye(q,z,X,6))||[rt,L,Ut].some(q=>ye(q,z,X,4))||z>150&&z<200&&X<-24&&X>-96||z>-64&&z<200&&X<-20&&X>-104||ne((z-X)*C,(z+X)*C,()=>30,q=>q<78?36:q<130?27:12))return!0;let j=-100-X,it=z+12;return!!ne((j-it)*C,(j+it)*C,q=>q>88&&q<176?66:40,()=>30)},Ce=w(45,-12),Te=(z,X,j,it,q)=>{let Bt=q??(it?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),jt=Bt>5?.48:.7;re[Bt].l.push([w(z,X,-.5),j*jt,j,j*jt,a()*6])};for(let z=-500;z<560;z+=10)for(let X=-520;X<460;X+=10){let j=z+a()*9,it=X+a()*9,q=w(j,it),Bt=I(j,it);if(Bt>.1&&Bt<7.5||Math.hypot(q.x-Ce.x,q.z-Ce.z)>432||Oe(j,it))continue;let jt=[[34,0],[-34,0],[0,34],[0,-34]].some(([pe,Gt])=>Oe(j+pe,it+Gt));if(a()>(jt?.97:.46))continue;let Mt=a()<(it<-230&&j<40&&j>-110?.75:it<-100?.3:.24);Te(j,it,(Mt?50:43)*(.72+a()*.5),Mt)}for(let[z,X,j,it]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])Te(z,X,j,it>5,it);let We=[[0,0]];for(let z of[70,130,196])for(let X=-45;X<=45;X+=7.5)We.push(e(z,X));for(let z of[-1,1])We.push([z*62,26],[z*40,6]);let mn=(z,X,j)=>{let it=z.x,q=-z.z,Bt=Math.atan2(X.x-it,-X.z-q),jt=We.map(([pe,Gt])=>[Math.atan2(pe-it,Gt-q),Math.hypot(pe-it,Gt-q)]),Mt=(pe,Gt)=>Math.abs(((pe-Gt)/Je+540)%360-180);return j.map(([pe,Gt,Jt])=>{let ge=pe.x-it,me=-pe.z-q,oe=Math.hypot(ge,me),ee=Math.atan2(ge,me);if(oe<120&&Mt(ee,Bt)<85||oe<Gt*.9)return!0;let _e=Math.atan(Gt*.5/oe)/Je+1.5;return jt.some(([fe,be])=>oe<be&&Mt(ee,fe)<_e&&z.y*(1-oe/be)<pe.y+Jt*.97)})},Wn=[[t(0,tt?-106:-124,tt?47:54),t(0,66)],[t(0,-62,31),t(0,105)]];for(let z of re)z.l.sort((X,j)=>X[0].lengthSq()-j[0].lengthSq());for(let z of re){let X=b(gt,z.m,z.l);X&&(X.renderOrder=1,X.frustumCulled=!1,p.push({m:X,hide:(j=>it=>it?mn(it.E,it.A,z.l):j??=Wn.map(([q,Bt])=>mn(q,Bt,z.l)).reduce((q,Bt)=>q.map((jt,Mt)=>jt||Bt[Mt])))(null),at:z.l.map(j=>j[0]),was:z.l.map((j,it)=>{let q=new qe;return X.getMatrixAt(it,q),q})}))}{let z=o(4096,256,(j,it,q)=>{j.clearRect(0,0,it,q);for(let[Bt,jt,Mt]of[[100,.92,.5],[160,.74,.22]]){for(let pe=0;pe<Bt;pe++){let Gt=q*jt*(.72+a()*.28),Jt=a()*it;j.drawImage(re[a()<.3?6:Math.floor(a()*5)].m.map.image,Jt-Gt*.36,q-Gt,Gt*.72,Gt)}j.globalCompositeOperation="source-atop",j.fillStyle=`rgba(170,162,158,${Mt})`,j.fillRect(0,0,it,q),j.globalCompositeOperation="source-over"}});z.wrapS=Rn;let X=new Ue(new ke(465,465,86,72,1,!0),new Qe({map:z,side:bn,transparent:!0,alphaTest:.3}));z.repeat.x=2,X.position.set(Ce.x,tt?31:40,Ce.z),i.add(X)}{let z=o(256,128,(j,it,q)=>{j.clearRect(0,0,it,q);for(let Bt=0;Bt<230;Bt++){let jt=it*(.5+(a()-.5)*.5),Mt=(jt-it/2)/it*2.4+(a()-.5)*.8,pe=q*(.35+a()*.6);j.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],j.lineWidth=1+a()*1.8,j.beginPath(),j.moveTo(jt,q),j.quadraticCurveTo(jt+Mt*pe*.3,q-pe*.6,jt+Mt*pe*.8,q-pe),j.stroke(),a()<.5&&(j.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],j.fillRect(jt+Mt*pe*.7,q-pe*.9,5,4))}}),X=[];for(let j=-330;j<420;j+=8)for(let it=-400;it<340;it+=8){let q=j+a()*7,Bt=it+a()*7,jt=Math.hypot(q-(tt?0:60),Bt-(tt?-190:60));if(jt>330||Oe(q,Bt)||a()>(jt<210?.85:.3))continue;let Mt=4+a()*5;X.push([w(q,Bt,-.3),Mt*1.9,Mt,Mt*1.9,a()*6])}b(gt,new Qe({map:z,alphaTest:.4,side:Pe,color:"#c9bda9"}),X)}{let z=o(512,128,(it,q,Bt)=>{it.clearRect(0,0,q,Bt);for(let jt=0;jt<900;jt++){let Mt=a()*q,pe=Bt*(.25+a()*.6);it.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],it.lineWidth=1+a()*1.6,it.beginPath(),it.moveTo(Mt,Bt),it.quadraticCurveTo(Mt+a()*14-7,Bt-pe*.6,Mt+a()*34-17,Bt-pe),it.stroke()}}),X=[],j=(it,q)=>it.slice(0,-1).forEach((Bt,jt)=>{let Mt=it[jt+1];X.push([Bt,Mt,Mt.clone().setY(Mt.y+q),Bt.clone().setY(Bt.y+q)])});z.wrapS=Rn;for(let it of[5,12,20]){let q=[];for(let Bt=-45;Bt<=9;Bt+=3)q.push(ht.P(...e(m+it+a()*2,Bt)));j(q,5+it*.2)}for(let it of[13,21,30]){let q=[];for(let Bt=80;Bt<=206;Bt+=9)q.push(ht.by(-1,Bt,(Bt<130?8:0)+it+a()*3));j(q,5+it*.14)}for(let it of[5,12]){let q=[];for(let Bt=26;Bt<=45;Bt+=3)q.push(at.P(...e(m+it,Bt)));j(q,5+it*.2)}n(r(X,it=>[it*.31,0,it*.31+.31,1]),new Qe({map:z,alphaTest:.35,side:Pe,color:"#ded3c0"}),!1,!1)}let $s=tt?at:ht;for(let z of tt?[-1,1]:[1])for(let X=78;X<(tt?170:104);X+=7+a()*12)h.push($s.by(z,X,(tt&&z>0?34:24)+a()*4));for(let z=0;z<7;z++)h.push(w(201-a()*1.5,-12+z*4+a()*2));for(let z=0;z<9;z++)h.push(w(66+z*4.4+a()*3,tt?-66-a()*6:-46-a()*10));return lt.thin=z=>{for(let X of p)X.m.count=Math.ceil(X.at.length*(.25+.75*z))},lt}function Ox({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:u,put:f,run:d,link:g,pipe:M,yellow:p,box:m,offOf:v,alongOf:R,later:b,woods:D,paintTree:E,cross:x,flagpole:A}){let $=[21.8,230.5],U=74/99.6,K=-66.6/99.6,xt=(T,I,w=0)=>t($[0]+U*T-K*I,$[1]+K*T+U*I,w),st=(T,I)=>(T-$[0])*-K+(I-$[1])*U,It=Math.atan2(-K,U)*-1,lt=(T,I)=>{let w=Math.atan2(T,I)/Je,F=Math.hypot(T,I);return w>-46&&w<-9&&F>207+Math.max(0,w+20)*1.6&&F<330&&st(T,I)<-13},St=(T,I={})=>s(T,{side:Pe,...I});{let w=new Cn(1300,1300,170,170);w.rotateX(-Math.PI/2),w.translate(0,0,-60);let F=w.attributes.position,V=[],ht=new ze,at=new ze("#5f7236"),nt=new ze("#7d7a45"),yt=new ze("#97928b"),et=new ze("#6b5239");for(let J=0;J<F.count;J++){let Dt=F.getX(J),wt=-F.getZ(J),Xt=Math.hypot(Dt,wt),Yt=Math.atan2(Dt,wt)/Je,te=Xt<212&&Math.abs(Yt)<70||Math.max(Math.abs(Dt),Math.abs(wt))<60;F.setY(J,te?-.8:-.25),ht.copy(at).lerp(nt,a()*.9),(v(1,Dt,wt)>38&&R(1,Dt,wt)<175&&(wt>-60||Dt>40)||Xt>345&&Yt<0&&Yt>-75)&&ht.lerp(et,.55+a()*.4),lt(Dt,wt)&&ht.copy(yt).multiplyScalar(.9+a()*.16),V.push(ht.r,ht.g,ht.b)}w.setAttribute("color",new He(V,3)),w.computeVertexNormals();let pt=o(512,512,(J,Dt)=>{J.fillStyle="#fff",J.fillRect(0,0,Dt,Dt);for(let wt=0;wt<9e3;wt++)J.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],J.globalAlpha=.2+a()*.4,J.fillRect(a()*Dt,a()*Dt,1+a()*3,1+a()*3)});pt.wrapS=pt.wrapT=Rn,pt.repeat.set(30,30),n(w,new Ke({vertexColors:!0,map:pt,roughness:1}),!1).receiveShadow=!1}n(r([[xt(-420,-11,.06),xt(520,-11,.06),xt(520,11,.06),xt(-420,11,.06)]]),St("#6e6e73"),!1);{let T=[];for(let I=-300;I<420;I+=26)T.push([xt(I,-.25,.12),xt(I+12,-.25,.12),xt(I+12,.25,.12),xt(I,.25,.12)]);n(r(T),St("#cfc27a"),!1)}{let T=[],I=[];for(let w of[-250,-150,-58,34,200])T.push([xt(w,14,16),.9,32,.9,0]),I.push([xt(w,14,29),7,.5,.5,It+Math.PI/2]);u(new ke(.42,.55,1,7),s("#6d5a48"),T),u(m,s("#5d4c3d"),I)}{let T=[];for(let F=-45;F<=45;F+=3)T.push(t(...e(l(F)+.3,F)));d(T,4,p,.34);let I=[],w=(F,V)=>t(...e(l(F)-.1,F),V);for(let[F,V]of[[-12,-4],[-2.4,14.6]])for(let ht=0,at=6;ht<at;ht++){let nt=_n(F,V,ht/at),yt=_n(F,V,(ht+1)/at);I.push([w(nt,.25),w(yt,.25),w(yt,3.75),w(nt,3.75)])}n(r(I),St("#1d5f45",{roughness:.85}),!0),u(new ke(1,1,1,7),M,[-4,-3.2,-2.4].map(F=>[w(F,2.3),.24,4.6,.24]))}d([t(...e(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,M,.22),d([t(...e(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,M,.22);{let T=[h(-1,14,27),t(-15,-20),t(12,-20),h(1,14,24)],I=s("#8a7862");d(T,14,M,.22),d(T,7,M,.16),b.push(n(r([[t(-15,-20,14),t(12,-20,14),t(12,-15.5,18),t(-15,-15.5,18)]],()=>[0,0,9,2]),g,!1,!1));for(let w=0;w<3;w++){let F=T[w].clone().lerp(T[w+1],.5),V=T[w+1].clone().sub(T[w]);F.y=.5,f(F,V.length(),1,.5,-Math.atan2(V.z,V.x),I)}n(r([[t(-13,-20.3,1.4),t(9.5,-20.3,1.4),t(9.5,-20.3,6.2),t(-13,-20.3,6.2)]]),St("#174f3a",{roughness:1}),!0)}b.push(f(t(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[T,I,w,F]of[[-1,17,39,24],[1,14,34,20]]){let V=(J,Dt,wt)=>h(T,J,Dt,wt),ht=F+9,at=s("#1f3a2c"),nt=(J,Dt,wt,Xt,Yt,te)=>[V(J,wt,Yt),V(Dt,Xt,Yt),V(Dt,Xt,te),V(J,wt,te)],yt=Math.PI/2-T*Math.PI/4;T<0?n(r([nt(I,w,ht,ht,.6,6.6),nt(I,I,F,ht,.6,6.8),nt(w,w,F+3,ht,.6,6.8)]),St("#1f7152",{roughness:.9}),!0):n(r([nt(I,I,F,ht,0,7),nt(w,w,F,ht,0,7)],()=>[0,0,3,2.3]),g,!1,!1),n(r([[V(I-1.4,F-2,8.8),V(w+1.4,F-2,8.8),V(w+1.4,ht+1,7.3),V(I-1.4,ht+1,7.3)]]),St("#33423b"),!0),n(r([nt(I-1.4,w+1.4,F-2,F-2,7.7,8.7),nt(I-1.4,w+1.4,ht+1,ht+1,6.4,7.25)]),St("#1a2f24"),!1),n(r([nt(I-1.4,w+1.4,F-2.05,F-2.05,8.68,8.92)]),St("#c9d2cf"),!1),f(V((I+w)/2,ht-1.6,1.7),w-I-2,.25,1.4,yt,s("#b9bdb8")),f(V((I+w)/2,ht-.3,3),w-I,.5,.3,yt,at),f(V((I+w)/2,F,.5),w-I,1,.4,yt,at);let et=[],pt=4;for(let J=0;J<=pt;J++)for(let Dt of[F,ht])et.push([V(_n(I+.3,w-.3,J/pt),Dt,Dt===F?3.8:3.4),.5,Dt===F?7.6:6.8,.5,yt]);u(m,at,et);for(let J=0;J<=pt;J++)for(let Dt of[-1,1]){let wt=_n(I+.3,w-.3,J/pt),Xt=V(wt,F,5.6),Yt=V(Tn(wt+Dt*2.3,I,w),F,7.7),te=Xt.distanceTo(Yt);if(te<2.4)continue;let rt=n(new ke(.2,.2,te,5),at,!1);rt.position.copy(Xt).lerp(Yt,.5),rt.quaternion.setFromUnitVectors(new ot(0,1,0),Yt.clone().sub(Xt).normalize())}if(n(r([nt(I,w-3.5,F,F,1,6.6)],()=>[0,0,6,1.9]),g,!1,!1),n(new ke(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(V(w-2,F+3,1.5)),T<0){let J=o(256,64,(Xt,Yt,te)=>{Xt.fillStyle="#e9ebe6",Xt.fillRect(0,0,Yt,te),Xt.fillStyle="#2a62b8",Xt.font="bold 50px Arial",Xt.textAlign="center",Xt.textBaseline="middle",[..."HOME"].forEach((rt,ft)=>Xt.fillText(rt,Yt*(.16+ft*.227),te/2+3))}),Dt=F-2.15,wt=(I+w)/2;n(r([[V(wt+3,Dt,7.5),V(wt-3,Dt,7.5),V(wt-3,Dt,8.65),V(wt+3,Dt,8.65)]],()=>[1,0,0,1]),new Qe({map:J,side:Pe}),!1,!1)}}let gt=(T,I,w,F,V)=>{let ht=[],at=[];for(let nt=0;nt<5;nt++)ht.push([T(0,nt*2.3,1.2+nt*1.25-(F==="#f0f2f0"?.3:0)),w,F==="#f0f2f0"?.9:.28,1.5,I]),at.push([T(0,nt*2.3-1.1,.5+nt*1.2),w,.2,.9,I]);u(m,s(F,{roughness:.5}),ht);for(let nt of[-w/2+.2,w/2-.2])for(let yt=0;yt<5;yt++)at.push([T(nt,yt*2.3,(4+yt*1.25)/2),.18,4+yt*1.25,.18,I]);at.push([T(0,10.4,9.2),w,.2,.2,I],[T(0,10.4,7.6),w,.2,.2,I]),u(m,s(F==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),at);for(let nt=0;nt<5;nt++)for(let yt=1.5-w/2;yt<w/2;yt+=2.4)a()<V&&c.push(T(yt,nt*2.3,1.2+nt*1.25))};for(let[T,I,w]of[[-1,66,33],[1,52,30]])gt((F,V,ht)=>h(T,I+F,w+V,ht),Math.PI/2-T*Math.PI/4,17,"#2b63c9",.45);{let T=16.3*Je;gt((I,w,F)=>{let[V,ht]=e(l(-16.3)+5+w,-16.3);return t(V+I*Math.cos(T),ht+I*Math.sin(T),F)},T,22,"#f0f2f0",.3)}A(...e(214,-8.3),27);{let[T,I]=e(200,-2.2),w=2.2*Je,F=s("#e6e9e4");f(t(T,I,4.4),17,8.8,11,w,s("#23402f")),f(t(T,I,9),19,.5,13,w,F),f(t(T+4,I-5.6,5.4),4.6,3,.3,w,s("#141a17")),f(t(T-4.6,I-5.6,3.6),3,6.8,.3,w,F)}{let T=[];for(let w=-40;w<-20;w+=1.9+a()*2.4){let F=1.5+a()*1.7;T.push([t(...e(l(w)+11+a()*5,w),F*.35),F*1.3,F*.85,F,a()*3])}u(new Li(1,0),s("#96938c",{flatShading:!0}),T);let I=s("#6b5a49");for(let w of[-35.5,-27]){let F=t(...e(l(w)+23,w)),V=-w*Je,ht=Math.cos(V),at=Math.sin(V),nt=(yt,et)=>F.clone().add(new ot(yt*at,et,yt*ht));f(nt(0,2.5),6,.25,2.5,V,I),f(nt(2.3,1.5),6,.2,.9,V,I),f(nt(-2.3,1.5),6,.2,.9,V,I),f(nt(0,1.2),4.4,2.3,.3,V,I)}}{let[T,I]=e(187,-48.5);f(t(T,I,4),4.2,8,4.2,.6,s("#e9ecea")),f(t(T,I,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let Ht=(T,I,w,F,V,ht,at,nt=.32)=>{let yt=new On;yt.position.copy(T),yt.rotation.y=V;let et=new Ue(m,ht);et.scale.set(I,F,w),et.position.y=F/2,et.castShadow=!0,yt.add(et);let pt=(te,rt,ft)=>new ot(te,rt,ft),J=I/2+1,Dt=w/2+1,wt=F+I*nt,Xt=new Ue(r([[pt(-J,F,Dt),pt(-J,F,-Dt),pt(0,wt,-Dt),pt(0,wt,Dt)],[pt(J,F,-Dt),pt(J,F,Dt),pt(0,wt,Dt),pt(0,wt,-Dt)]]),at);Xt.castShadow=!0;let Yt=new Ue(r([[pt(-I/2,F,w/2),pt(I/2,F,w/2),pt(0,wt-.4,w/2),pt(0,wt-.4,w/2)],[pt(-I/2,F,-w/2),pt(I/2,F,-w/2),pt(0,wt-.4,-w/2),pt(0,wt-.4,-w/2)]]),ht);return yt.add(Xt,Yt),i.add(yt),yt},tt=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],C=new Qe({color:"#39434d"}),N=s("#f7f7f3"),Z=[[],[]];tt.forEach(([T,I,w,F,V,ht,at],nt)=>{let yt=Ht(xt(T,I),V,ht,at,It+(nt%2?0:Math.PI/2),St(w),St(F),.3);for(let et of[-1,1])for(let pt of[-1,0,1])for(let J of["z","x"]){let Dt=pt*(J==="z"?V:ht)*.31;for(let[wt,Xt,Yt]of[[Z[0],1,.16],[Z[1],.74,.26]]){let te=new zn;te.scale.set(J==="z"?3.4*Xt:Yt,4.6*(Xt+.06),J==="z"?Yt:3.4*Xt),te.position.set(J==="z"?Dt:et*(V/2+.05),at*.55,J==="z"?et*(ht/2+.05):Dt),yt.add(te),wt.push(te)}}}),[N,C].forEach((T,I)=>{i.updateMatrixWorld(!0);let w=Z[I],F=new ri(m,T,w.length);w.forEach((V,ht)=>F.setMatrixAt(ht,V.matrixWorld)),i.add(F)});{let T=Ht(xt(122,32),22,44,9,It+Math.PI/2,St("#d9d8cf"),St("#8a938f"),.2),I=(w,F,V,ht,at,nt,yt)=>{let et=new Ue(m,yt);et.scale.set(w,F,V),et.position.set(ht,at,nt),T.add(et)};for(let w of[-1,1])I(.3,7,11,w*11.1,3.6,-14,N),I(.3,7.4,24,w*11.1,3.8,7,s("#2a2d30"))}{let T=(I,w,F,V,ht)=>{let at=new On;at.position.copy(t(I,w)),at.rotation.y=ht;let nt=o(1024,256,(Yt,te,rt)=>{Yt.fillStyle="#cbbd9f",Yt.fillRect(0,0,te,rt),Yt.fillStyle="rgba(90,75,50,.12)";for(let ft=0;ft<rt;ft+=7)Yt.fillRect(0,ft,te,1.5);for(let ft=0;ft<14;ft++)for(let L=0;L<3;L++){let Ut=(ft+.32)*te/14,At=(L+.24)*rt/3;Yt.fillStyle="#f3f0e6",Yt.fillRect(Ut-3,At-3,32,46),Yt.fillStyle=(ft*5+L*3)%7<2?"#ffdf9e":"#3a4650",Yt.fillRect(Ut,At,26,40)}}),yt=new Ke({map:nt,roughness:.9}),et=St("#3f444c"),pt=new Ue(m,yt);pt.scale.set(F,30,V),pt.position.y=15,at.add(pt);let J=(Yt,te,rt)=>new ot(Yt,te,rt),Dt=F/2+2,wt=V/2+2,Xt=F/2-V*.42;at.add(new Ue(r([[J(-Dt,30,wt),J(Dt,30,wt),J(Xt,46,0),J(-Xt,46,0)],[J(Dt,30,-wt),J(-Dt,30,-wt),J(-Xt,46,0),J(Xt,46,0)],[J(Dt,30,wt),J(Dt,30,-wt),J(Xt,46,0),J(Xt,46,0)],[J(-Dt,30,-wt),J(-Dt,30,wt),J(-Xt,46,0),J(-Xt,46,0)]]),et)),i.add(at)};T(-12,-185,118,56,.16),T(-205,-330,118,56,-.3)}let Q=["oak","bare","bare","bare","pine","pine"].map(T=>({k:T,l:[],m:new Qe({map:E(T),alphaTest:.32,side:Pe,color:T==="pine"?"#aebba9":"#c4c2c0"})})),B=(T,I,w,F,V)=>{let ht=Math.atan2(T,I)/Je,at=Math.hypot(T,I);if(!V){if(lt(T,I)||Math.abs(st(T,I))<20||Math.abs(ht)<=46&&at<l(Tn(ht,-45,45))+34||I>-150&&at<190&&Math.abs(T)<(I+126)*.6+26||T<0&&v(-1,T,I)<90&&R(-1,T,I)>-20&&R(-1,T,I)<235)return;for(let[J,Dt]of[...tt,[122,32]]){let wt=xt(J,Dt);if(Math.hypot(wt.x-T,-wt.z-I)<34)return}if(at<62||Math.abs(T+12)<92&&I<-128&&I>-260||Math.hypot(T+205,I+330)<90||T<-40&&I<-20&&I>-300&&a()<.85)return;let et=v(1,T,I),pt=R(1,T,I);if(pt>10&&pt<160&&et>-5&&et<45)return}let nt=F?4+(a()<.5?0:1):Math.floor(a()*4),yt=F?.5:.72;Q[nt].l.push([t(T,I,-.5),w*yt,w,w*yt,a()*6])};for(let[T,I,w,F]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])B(...e(T,I),w,F,!0);for(let T=140;T>-60;T-=13)for(let I of[47,66,90,118]){let w=h(1,T+a()*9,I+a()*9);B(w.x,-w.z,46+a()*24,a()<.55)}for(let T=-62;T<-13;T+=1.5)for(let I of[348,372,398])B(...e(I+a()*14,T+a()),44+a()*18,a()<.55);for(let T=0;T<480;T++){let I=a()*360-180,w=80+a()**.7*330;I<-52&&I>-118&&w<300||I>-52&&I<3&&w<335||I>=3&&I<62&&a()<.35||B(...e(w,I),36+a()*20,a()<(I>60?.4:.12))}for(let T of Q){let I=u(x,T.m,T.l);I&&(I.renderOrder=1,I.frustumCulled=!1,D.push({m:I,at:T.l.map(w=>w[0]),was:T.l.map((w,F)=>{let V=new qe;return I.getMatrixAt(F,V),V})}))}{let T=o(4096,256,(w,F,V)=>{w.clearRect(0,0,F,V);for(let[ht,at,nt]of[[110,.9,.5],[170,.72,.22]]){for(let yt=0;yt<ht;yt++){let et=V*at*(.72+a()*.28),pt=a()*F;w.drawImage(Q[a()<.28?4:Math.floor(a()*4)].m.map.image,pt-et*.36,V-et,et*.72,et)}w.globalCompositeOperation="source-atop",w.fillStyle=`rgba(166,162,164,${nt})`,w.fillRect(0,0,F,V),w.globalCompositeOperation="source-over"}});T.wrapS=Rn;let I=new Ue(new ke(455,455,72,72,1,!0),new Qe({map:T,side:bn,transparent:!0,alphaTest:.3}));T.repeat.x=2,I.position.y=33,i.add(I)}for(let T=84;T<170;T+=6+a()*11)c.push(h(-1,T,(T>98?38:31)+a()*4));for(let T=66;T<108;T+=7+a()*9)c.push(h(1,T,28+a()*4));for(let[T,I]of[[-25,197],[-31,195],[-5.5,193]])c.push(t(...e(I,T)))}function Bx(i,t){let e=new nc({canvas:i,antialias:!0,powerPreference:"high-performance"});e.outputColorSpace=Xn,e.toneMapping=Uo,e.toneMappingExposure=1.12,e.shadowMap.enabled=!0,e.shadowMap.autoUpdate=!1;let n=new lo,s=new ni(40,1.78,.5,2600),r=dd(t.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:t.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},t.colors),a=!!t.own,l=t.own===2,c=t.own===3,h=t.own===4,u=t.own===5,f=u?62:l||h?46:c?40:a?50:t.base*.67;n.fog=a?new br("#c9b9a8",260,1300):new br("#6a5577",300,1500);let d=t.wall,g=y=>{let W=Tn(y,-45,45),O=0;for(;O<d.length-2&&W>d[O+1].d;)O++;let ct=d[O],Y=d[O+1],[mt,Rt]=rn(ct.r,ct.d),[Ct,$t]=rn(Y.r,Y.d),[ue,Ge]=rn(1,W);return(mt*($t-Rt)-Rt*(Ct-mt))/(ue*($t-Rt)-Ge*(Ct-mt))},M=(y,W,O,ct=!0)=>{let Y=new Ue(y,W);return Y.castShadow=!!O,Y.receiveShadow=ct,n.add(Y),Y},p=(y,W={})=>new Ke({color:y,roughness:.85,...W}),m=(y,W)=>{let O=[],ct=[];y.forEach((mt,Rt)=>{let Ct=W?W(Rt):[0,0,1,1],$t=[[Ct[0],Ct[1]],[Ct[2],Ct[1]],[Ct[2],Ct[3]],[Ct[0],Ct[3]]];for(let ue of[0,1,2,0,2,3])O.push(mt[ue].x,mt[ue].y,mt[ue].z),ct.push(...$t[ue])});let Y=new cn;return Y.setAttribute("position",new He(O,3)),Y.setAttribute("uv",new He(ct,2)),Y.computeVertexNormals(),Y},v={value:1};if(n.add(new Ue(new xn(1900,32,20),new Si({uniforms:{dusk:v},side:bn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(a?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!a){let y=[];for(let O=0;O<420;O++){let ct=r()*6.283,Y=.32+r()*1.1;y.push(Math.cos(ct)*Math.cos(Y)*1700,Math.sin(Y)*1700,Math.sin(ct)*Math.cos(Y)*1700)}let W=new cn;W.setAttribute("position",new He(y,3)),n.add(new xs(W,new os({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!a){let y=Math.round(130*(t.city??1)),W=Math.round(y*1.6),O=ai(256,512,(mt,Rt,Ct)=>{mt.fillStyle="#000",mt.fillRect(0,0,Rt,Ct);for(let $t=6;$t<Ct;$t+=9)for(let ue=4;ue<Rt;ue+=11)r()<.27&&(mt.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],mt.globalAlpha=.15+r()**2*.85,mt.fillRect(ue,$t,5,4))}),ct=new ri(new an(1,1,1),new Ke({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:O,emissiveIntensity:.7}),Math.max(1,W)),Y=new qe;for(let mt=0;mt<W;mt++){let Rt=mt<y?-85+r()*170:95+r()*170,Ct=620+r()*420,$t=22+r()**2.4*(t.city==null?105:40+100*t.city),[ue,Ge]=rn(Ct,Rt);Y.compose(De(ue,Ge,$t/2-4),new qn().setFromAxisAngle(new ot(0,1,0),r()*.5),new ot(28+r()*42,$t,28+r()*42)),ct.setMatrixAt(mt,Y)}W&&n.add(ct)}n.add(a?new Lr("#bcd2ff","#6b5a3c",1.05):new Lr("#8fa8ee","#2b3a22",.62));let R=new ks(a?"#ffe2b4":"#fff4dc",a?3:2.7);R.position.copy(a?De(-190,-40,190):De(70,-70,260)),R.target.position.copy(De(0,105)),R.castShadow=!0,R.shadow.mapSize.set(2048,2048),R.shadow.bias=-4e-4,R.shadow.normalBias=.35,Object.assign(R.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(R,R.target);let b=new ks("#dfeaff",.9);b.position.copy(De(-150,40,120)),n.add(b);let D=new ks("#cfe0ff",.8);D.position.copy(De(30,330,120)),n.add(D);let E=(y,W)=>{let[O,ct]=rn((y<0?d[0]:d.at(-1)).r*W,45*y),Y=1-Math.min(1,W*W);return{x:O,y:ct,nx:y*Math.SQRT1_2,ny:-Math.SQRT1_2,u:Y,o:9+17*Y,b:y>0?135:225}},x=[];{let y=(W,O)=>({...E(W,1.02),nx:Math.sin(O*Je),ny:Math.cos(O*Je),b:O,corner:!0});for(let W of[54,70,86,102,118])x.push(y(1,W));for(let W=1.02;W>.03;W-=.11)x.push(E(1,W));for(let W=135;W<=225;W+=7.5)x.push({x:0,y:0,nx:Math.sin(W*Je),ny:Math.cos(W*Je),u:1,o:26,b:W});for(let W=.03;W<1.03;W+=.11)x.push(E(-1,W));for(let W of[242,258,274,290,306])x.push(y(-1,W))}let A=-150,$=-50,U=300,K=t.base,xt=ai(2048,2048,(y,W)=>{let O=W/U,ct=(Wt,le)=>[(Wt-A)*O,W-(le-$)*O],Y=(Wt,le)=>{y.beginPath(),Wt.forEach((Zt,Ie)=>y[Ie?"lineTo":"moveTo"](...ct(...Zt))),y.closePath(),le&&(y.fillStyle=le,y.fill())},mt=(Wt,le,Zt,Ie)=>{y.beginPath(),y.arc(...ct(Wt,le),Zt*O,0,6.2832),y.fillStyle=Ie,y.fill()},Rt=u?"#a19c90":h?"#a3988a":l?"#77777b":c?"#6d6e69":a?"#96765f":"#8f5d3a",Ct=Wt=>{let le=[];for(let Zt=-45;Zt<=45;Zt+=.5)le.push(rn(g(Zt)-Wt,Zt));return le};y.fillStyle=l?"#62743a":a?"#6f573b":"#23401f",y.fillRect(0,0,W,W),a&&!l&&y.clearRect(0,0,W,W);let $t=Wt=>x.filter(le=>!le.corner).map(le=>{let Zt=Math.max(0,le.o-Wt);return[le.x+le.nx*Zt,le.y+le.ny*Zt]});if(!(h||u))if(l){Y([...Array.from({length:23},(le,Zt)=>rn(212+Math.max(0,Zt*2-34)*1.2,Zt*1.6-46)),rn(330,-10),rn(360,-46)],"#97928b");let Wt=(le,Zt,Ie)=>[(le*Zt+le*Ie)*Math.SQRT1_2,(Zt-Ie)*Math.SQRT1_2];Y([[0,0],...Ct(0)],"#5d7a33"),Y([[0,0],Wt(-1,0,4),Wt(-1,42,17),Wt(-1,44,24),[-22,-16],[-14,-19],[12,-19],Wt(1,16,20),Wt(1,36,20),Wt(1,32,14),Wt(1,8,9)],Rt),y.strokeStyle=Rt,y.lineJoin="round",y.lineWidth=4*O,y.stroke()}else if(a){let Wt=(qt,Ae,Be)=>[(qt*Ae+qt*Be)*Math.SQRT1_2,(Ae-Be)*Math.SQRT1_2],le=c?{[-1]:[[200,5.5],[1,25.4]],1:[[200,25],[1,28]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},Zt=c?11:14,Ie=-25;Y([...Ct(-1),...le[1].map(qt=>Wt(1,...qt)),[Zt,Ie],[-Zt,Ie],...le[-1].reverse().map(qt=>Wt(-1,...qt))],"#4b6b2c"),Y(c?[Wt(1,48,27.2),Wt(1,1,27.9),[Zt,Ie],[-Zt,Ie],Wt(-1,1,25.2),Wt(-1,51,20.2),[0,60]]:[Wt(1,68,17.8),Wt(1,4,25.8),[Zt,Ie],[-Zt,Ie],Wt(-1,4,25.8),Wt(-1,75,17.8),[0,60]],Rt),c&&mt(0,43,58,Rt)}else Y([...Ct(-1),...$t(-3)],Rt),Y([[0,0],...$t(7).filter((Wt,le,Zt)=>le&&le<Zt.length-1)],"#356b26"),Y([[0,0],...Ct(8)],"#356b26");if(h&&ld({poly:Y,disc:mt,F3:(Wt,le,Zt)=>[(Wt*le+Wt*Zt)*Math.SQRT1_2,(le-Zt)*Math.SQRT1_2],arcAt:Ct,g:y,pol:rn,dirt:Rt}),u)ud({poly:Y,disc:mt,arcAt:Ct,g:y,P:ct,k:O,fence:g,pol:rn});else{y.save(),Y([[0,0],...Ct(a?0:8)]),y.clip(),a&&(y.globalAlpha=.28),y.translate(...ct(0,0)),y.rotate(-Math.PI/4);for(let Wt=-40;Wt<40;Wt++)for(let le of[0,1]){y.fillStyle=Wt&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let Zt=9.5*O;le?y.fillRect(Wt*Zt,-400*O,Zt,800*O):y.fillRect(-400*O,Wt*Zt,800*O,Zt)}y.restore()}y.save();{let Wt=1.7*Math.SQRT1_2,[le,Zt]=rn(K*2.4,45);Y([[0,-1.7/Math.SQRT1_2],[-le-Wt,Zt-Wt],[0,K*3.6],[le+Wt,Zt-Wt]])}y.clip(),h||u||(l?mt(0,46,50,Rt):c?mt(0,43,58,Rt):a?mt(0,50,59,Rt):mt(0,K*.67,K*1.055,Rt)),y.restore();let ue=4.4;if(!(h||u)){c||Y([[0,ue*1.5],rn(K-ue*.6,41.6),[0,K*1.414-ue*1.1],rn(K-ue*.6,-41.6)],l?"#4f7d2e":a?"#4f702f":"#3a7229"),mt(0,0,l||c?12:a?10:8.2,Rt),y.strokeStyle=Rt,y.lineWidth=3.4*O;for(let Wt of[-1,1])y.beginPath(),y.moveTo(...ct(0,0)),y.lineTo(...ct(...rn(K,45*Wt))),y.stroke(),mt(Wt*14,-10,1.8,Rt);l&&Y([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),c?(y.strokeStyle="rgba(240,238,230,.55)",y.lineWidth=.3*O,y.beginPath(),y.arc(...ct(0,f),8*O,0,6.2832),y.stroke()):mt(0,f,a?5.6:4.4,l?"#8e8e93":a?"#9d7d66":"#96633f")}if(!u)if(t.own){let Wt=[4.3,.33,3.3,6.4,.71],le=Math.max(2.6,.34*O);y.strokeStyle="#f4f1e8",y.lineWidth=le;for(let Zt of[-1,1])y.beginPath(),y.moveTo(...ct(Zt*Wt[0],Wt[0])),y.lineTo(...ct(...rn(g(45*Zt),45*Zt))),y.stroke(),y.strokeRect(...ct(Zt>0?.71+Wt[1]:-.71-Wt[1]-Wt[2],Wt[4]+Wt[3]/2),Wt[2]*O,Wt[3]*O)}else{y.lineWidth=Math.max(2.4,.28*O),y.strokeStyle="#f4f1e8";for(let Wt of[-1,1])y.beginPath(),y.moveTo(...ct(Wt*1.6,1.6)),y.lineTo(...ct(...rn(g(45*Wt),45*Wt))),y.stroke(),y.lineWidth=1.7,y.strokeRect(...ct(Wt>0?.7:-2.7,1.6),2*O,3.1*O),y.lineWidth=Math.max(2.4,.28*O)}let Ge=y.getImageData(0,0,W,W),Re=Ge.data,ae=5;for(let Wt=0;Wt<Re.length;Wt+=4){ae=ae*16807%2147483647;let le=ae%100/100-.5,Zt=Re[Wt]>Re[Wt+1]?17:26;Re[Wt]+=le*Zt,Re[Wt+1]+=le*Zt,Re[Wt+2]+=le*Zt*.7}y.putImageData(Ge,0,0);for(let Wt=0;Wt<260;Wt++){let[le,Zt]=[A+r()*U,$+r()*U],Ie=(4+r()*16)*O,[qt,Ae]=ct(le,Zt),Be=y.createRadialGradient(qt,Ae,0,qt,Ae,Ie);Be.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Be.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=Be,y.fillRect(qt-Ie,Ae-Ie,2*Ie,2*Ie)}}),st=ai(256,256,(y,W)=>{let O=y.createImageData(W,W);for(let ct=0;ct<O.data.length;ct+=4){let Y=90+r()*165;O.data[ct]=O.data[ct+1]=O.data[ct+2]=Y,O.data[ct+3]=255}y.putImageData(O,0,0)});st.wrapS=st.wrapT=Rn,st.repeat.set(70,70),st.colorSpace=Oi;{let y=new Cn(U,U);y.rotateX(-Math.PI/2);let W=M(y,new Ke({map:xt,bumpMap:st,bumpScale:1.1,roughness:.96}));W.position.copy(De(A+U/2,$+U/2)),a&&(W.material.transparent=!0,W.material.alphaTest=.5);let O=new ls(1500,40);O.rotateX(-Math.PI/2),M(O,p(l?"#4b6a2c":a?"#6d5238":"#161d29",{roughness:1})).position.y=c?-23:l?-1.4:a?-12:-.6}{let y=M(new xn(4.4,28,10,0,7,0,1.2),p(h?"#b0a596":l?"#8e8e93":a?"#9d7d66":"#96633f",{bumpMap:st,bumpScale:1}),!1);y.scale.set(1,.09,1),y.position.copy(De(0,f,c||u?-1:-.1)),M(new an(1,.12,.3),p("#fff"),!1).position.copy(De(0,f,c||u?.07:.42));for(let[O,ct]of[rn(K,45),[0,K*1.414],rn(K,-45)]){let Y=M(new an(.9,.22,.9),p("#fff",{roughness:.5}),!0);Y.position.copy(De(O,ct,.12)),Y.rotation.y=Math.PI/4}M(new ke(.62,.62,.06,5),p("#fff"),!1).position.copy(De(0,.2,.06))}let It=ai(2048,512,(y,W,O)=>{y.fillStyle=o.wall,y.fillRect(0,0,W,O);for(let Ct=0;Ct<26;Ct++)for(let $t=0;$t<4;$t++)y.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,y.fillRect(Ct*W/26,$t*O/4,W/26,O/4),y.strokeStyle="rgba(0,0,0,.35)",y.lineWidth=2,y.strokeRect(Ct*W/26,$t*O/4,W/26,O/4);for(let Ct=0;Ct<500;Ct++){let $t=r()*W,ue=O*.35+r()*O*.6;y.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,y.beginPath(),y.arc($t,ue,1.5+r()*3,0,6.2832),y.fill()}let ct=W*.26,Y=W*.48,mt=O*.56,Rt=O*.38;y.fillStyle="#123524",y.fillRect(ct,mt,Y,Rt),y.strokeStyle="#d9e3da",y.lineWidth=3,y.strokeRect(ct,mt,Y,Rt),y.font="bold 40px Arial",y.textAlign="center",y.textBaseline="middle";for(let Ct=0;Ct<3;Ct++){y.fillStyle="#e8eee6",y.textAlign="left",y.fillText(["INNING","GUEST","HOME"][Ct],ct+24,mt+Rt*(Ct+.5)/3+2),y.textAlign="center";for(let $t=0;$t<12;$t++){let ue=ct+254+$t*58+($t>8?22:0),Ge=mt+Rt*(Ct+.5)/3;y.fillStyle="#0b2417",y.fillRect(ue-25,Ge-25,50,50),y.fillStyle=Ct?"#f4f6f0":"#f7c948",y.fillText(Ct?$t<6?String([0,1,0,2,0,0,0,3,0,0,1,0][$t+Ct*6-6]):$t>8?String([[3,7,0],[4,8,1]][Ct-1][$t-9]):"":$t<9?String($t+1):"RHE"[$t-9],ue,Ge+2)}}y.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([Ct,$t,ue,Ge],Re)=>{let ae=mt+Rt*(Re+.5)/3;y.fillStyle="#e8eee6",y.textAlign="right",y.fillText(Ct,ct-122,ae+2);for(let Wt=0;Wt<$t;Wt++)y.fillStyle=Wt<Ge?ue:"#0b2417",y.beginPath(),y.arc(ct-98+Wt*32,ae,11,0,6.2832),y.fill()})}),lt=ai(512,128,(y,W,O)=>{y.fillStyle=o.wall,y.fillRect(0,0,W,O);for(let ct=0;ct<8;ct++){let Y=y.createLinearGradient(ct*64,0,ct*64+64,0);Y.addColorStop(0,"rgba(0,0,0,.4)"),Y.addColorStop(.12,"rgba(255,255,255,.09)"),Y.addColorStop(.88,"rgba(0,0,0,.02)"),Y.addColorStop(1,"rgba(0,0,0,.4)"),y.fillStyle=Y,y.fillRect(ct*64,0,64,O)}y.fillStyle=o.line,y.fillRect(0,0,W,9)});lt.wrapS=Rn;let St=t.boston?ai(2048,256,(y,W,O)=>{y.fillStyle=o.wall,y.fillRect(0,0,W,O);for(let Y=0;Y<9;Y++)y.fillStyle=`rgba(${Y&1?"0,0,0":"255,255,255"},.03)`,y.fillRect(Y*W/9,0,W/9,O),y.fillStyle="rgba(0,0,0,.28)",y.fillRect(Y*W/9,0,2,O);y.fillStyle="rgba(255,255,255,.10)",y.fillRect(0,0,W,10),y.fillStyle="rgba(0,0,0,.18)",y.fillRect(0,10,W,4),y.fillRect(0,O-14,W,14);let ct=(Y,mt,Rt,Ct,$t)=>{y.fillStyle="#16382b",y.fillRect(Y-6,mt-6,Rt+12,Ct+12),y.fillStyle=$t,y.fillRect(Y,mt,Rt,Ct)};ct(W*.47,O*.3,190,O*.7,"#24483a"),y.strokeStyle="rgba(0,0,0,.35)",y.lineWidth=3;for(let Y=1;Y<6;Y++)y.beginPath(),y.moveTo(W*.47,O*(.3+Y*.7/6)),y.lineTo(W*.47+190,O*(.3+Y*.7/6)),y.stroke();ct(W*.78,O*.24,150,O*.76,"#2b5a48"),y.fillStyle="rgba(0,0,0,.4)",y.fillRect(W*.78+74,O*.24,3,O*.76),y.fillStyle="#f2efe2",y.font="bold 74px Arial",y.textAlign="center",y.textBaseline="middle",y.fillText(String(Math.round(d[1].r*(t.size||1))),W*.045,O*.62),y.fillText(String(Math.round(d[2].r*(t.size||1))),W*.945,O*.62);for(let Y=0;Y<260;Y++)y.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,y.beginPath(),y.arc(r()*W,O*(.35+r()*.6),1.5+r()*2.5,0,6.2832),y.fill()}):null,gt=(y,W,O,ct,Y=8)=>{y.fillStyle=ct,y.fillRect(0,0,W,O);for(let mt=0,Rt=0;mt<O;mt+=Y,Rt++)for(let Ct=Rt%2?-Y*1.3:0;Ct<W;Ct+=Y*2.6)y.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,y.fillRect(Ct+1,mt+1,Y*2.6-2,Y-2),y.fillStyle="rgba(30,20,15,.35)",y.fillRect(Ct,mt,Y*2.6,1),y.fillRect(Ct,mt,1,Y)},Ht=t.tex?ai(512,256,(y,W,O)=>{if(gt(y,W,O,"#8a4b38",14),t.tex==="ivy")for(let ct=0;ct<5200;ct++){let Y=r()*W,mt=r()**1.25*O;y.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],y.globalAlpha=.85,y.beginPath(),y.ellipse(Y,mt,3+r()*6,2+r()*4,r()*3,0,7),y.fill()}y.globalAlpha=1}):null;Ht&&(Ht.wrapS=Rn);let tt=y=>Ht&&(t.tex==="ivy"||d[y].d>=17);if(a||d.slice(0,-1).forEach((y,W)=>{let O=d[W+1],[ct,Y]=rn(y.r,y.d),[mt,Rt]=rn(O.r,O.d),[Ct,$t]=rn(y.r+1.1,y.d),[ue,Ge]=rn(O.r+1.1,O.d),Re=Math.hypot(mt-ct,Rt-Y),ae=W===t.tall,Wt=t.boston&&(W===1||W===2)?W:0;if(M(m([[De(ct,Y,0),De(mt,Rt,0),De(mt,Rt,O.h0),De(ct,Y,y.h1)]],()=>Wt===2?[.12,0,.42,1]:[0,0,ae||Wt?1:Re/24,1]),new Ke({map:ae?It:Wt?St:tt(W)?Ht:lt,roughness:tt(W)?.95:.72}),!0),M(m([[De(ct,Y,y.h1),De(mt,Rt,O.h0),De(ue,Ge,O.h0),De(Ct,$t,y.h1)]]),p(ae?"#a33428":Wt?"#5d9a80":o.line,{roughness:.6}),!1),Wt){let le=(Zt,Ie)=>{let[qt,Ae]=rn(Zt.r+1.1,Zt.d);return De(qt,Ae,Ie)};M(m([[le(y,y.h1),le(O,O.h0),le(O,O.h0+1),le(y,y.h1+1)]]),p("#3f8067",{side:Pe}),!1)}}),!h&&!u)for(let[y,W]of[[d[0],-1],[d.at(-1),1]]){let[O,ct]=rn(y.r,y.d),Y=a?16:Math.max(24,y.h1+12);M(new ke(.28,.28,Y,10),p("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(De(O,ct,Y/2)),M(new Cn(1.4,Y-9),new Ke({color:"#ffcf33",transparent:!0,opacity:.45,side:Pe}),!1).position.copy(De(O-W*.9,ct,Y/2+4))}let C=[],N=[],Z=[],Q=C,B=[],T=[],I=0;function w(y,W,O=.86,ct=Q){for(let Y=0;Y<y.length-1;Y++){let mt=y[Y],Rt=y[Y+1],Ct=(Re,ae,Wt)=>De(_n(Re[0],Re[2],ae),_n(Re[1],Re[3],ae),Wt),$t=(Re,ae)=>_n(Re[4],Re[5],ae/W);Z.push([Ct(mt,0,mt[6]||0),Ct(Rt,0,Rt[6]||0),Ct(Rt,0,Rt[4]),Ct(mt,0,mt[4])]);for(let Re=0;Re<W;Re++){let ae=Re/W,Wt=(Re+1)/W,le=$t(mt,Re),Zt=$t(Rt,Re),Ie=$t(mt,Re+1),qt=$t(Rt,Re+1);ct.push([Ct(mt,ae,le),Ct(Rt,ae,Zt),Ct(Rt,Wt,Zt),Ct(mt,Wt,le)],[Ct(mt,Wt,le),Ct(Rt,Wt,Zt),Ct(Rt,Wt,qt+I),Ct(mt,Wt,Ie+I)]);let Ae=Ct(mt,ae+.45/W,le),Be=Ct(Rt,ae+.45/W,Zt),ln=Math.floor(Ae.distanceTo(Be)/.98);for(let Hn=0;Hn<ln;Hn++){let Ln=(Hn+.5)/ln;r()<O&&(Hn+Y*7)%21>1&&N.push(Ae.clone().lerp(Be,Ln))}}for(let[Re,ae]of[[mt,!Y],[Rt,Y===y.length-2]])if(ae){let Wt=Re[4]>25?Re[4]-3:0;Z.push([Ct(Re,0,Wt),Ct(Re,1,Wt),Ct(Re,1,Re[5]+1.5),Ct(Re,0,Re[4]+1.5)])}let ue=De(Rt[2],Rt[3],Rt[5]),Ge=De(mt[2],mt[3],mt[5]);mt[7]!==0&&Z.push([De(mt[2],mt[3],0),Ge,ue,De(Rt[2],Rt[3],0)])}}let F=[],V=(y,W)=>(W||[]).some(([O,ct])=>y>O&&y<ct);if(d.slice(0,-1).forEach((y,W)=>{let O=d[W+1],ct=t.seats[W];if(!ct)return;if(V((y.d+O.d)/2,t.berm)){let Rt=Math.max(y.h1,O.h0)-.6,Ct=(ue,Ge,Re)=>{let[ae,Wt]=rn(ue.r+Ge,ue.d);return De(ae,Wt,Re)};F.push([Ct(y,1,Rt),Ct(O,1,Rt),Ct(O,42,Rt+13),Ct(y,42,Rt+13)],[Ct(y,42,Rt+13),Ct(O,42,Rt+13),Ct(O,70,-1),Ct(y,70,-1)]);let $t=Math.round(Ct(y,20,0).distanceTo(Ct(O,20,0))*1.1);for(let ue=0;ue<$t;ue++){let Ge=r(),Re=4+r()*34,ae=Ct(y,Re,0).lerp(Ct(O,Re,0),Ge);ae.y=Rt-.5+Re/42*13,N.push(ae)}return}let Y=Math.max(1,Math.round((O.d-y.d)/9)),mt=[];for(let Rt=0;Rt<=Y;Rt++){let Ct=Rt/Y,[$t,ue]=rn(y.r,y.d),[Ge,Re]=rn(O.r,O.d),ae=_n($t,Ge,Ct),Wt=_n(ue,Re,Ct),le=Math.hypot(ae,Wt);mt.push([ae*(1+ct[0]/le),Wt*(1+ct[0]/le),ae*(1+ct[1]/le),Wt*(1+ct[1]/le),ct[2],ct[3]])}w(mt,Math.max(3,Math.round((ct[1]-ct[0])/3)))}),I=.65,!a){let y=!!t.boston,W=(qt,Ae)=>x.map(Be=>[Be.x+Be.nx*qt(Be),Be.y+Be.ny*qt(Be),Be.x+Be.nx*(qt(Be)+Ae),Be.y+Be.ny*(qt(Be)+Ae)]),O=x.filter(qt=>!qt.corner),ct=(qt,Ae,Be)=>De(qt.x+qt.nx*Ae,qt.y+qt.ny*Ae,Be),Y=(qt,Ae,Be,ln,Hn)=>qt.slice(0,-1).map((Ln,Qs)=>{let Qi=qt[Qs+1];return[ct(Ln,Ln.o+Ae(Ln),Be),ct(Qi,Qi.o+Ae(Qi),Be),ct(Qi,Qi.o+ln(Qi),Hn),ct(Ln,Ln.o+ln(Ln),Hn)]}),mt=qt=>36+10*qt.u,Rt=qt=>()=>qt,Ct=(qt,Ae)=>W(Be=>Be.o+44*qt,44*(Ae-qt)).map(Be=>[...Be,_n(2.4,23,qt),_n(2.4,23,Ae),qt?_n(2.4,23,qt)-.4:0]);y?(w(Ct(0,11/15),11,.88,B),w(Ct(11/15,1),4,.86,T)):w(Ct(0,1),15,.86),w(O.map(qt=>{let Ae=qt.o+mt(qt);return[qt.x+qt.nx*Ae,qt.y+qt.ny*Ae,qt.x+qt.nx*(Ae+30),qt.y+qt.ny*(Ae+30),31,48,26]}),9,.74,y?B:Q);let $t=p(y?"#1c4a36":o.roof,{side:Pe,roughness:.7}),ue=ai(1024,64,(qt,Ae,Be)=>{qt.fillStyle=y?"#16392b":"#1b2636",qt.fillRect(0,0,Ae,Be);for(let ln=0;ln<16;ln++){let Hn=qt.createLinearGradient(0,0,0,Be),Ln=r()<.8;if(Hn.addColorStop(0,Ln?"#e9b566":"#33475a"),Hn.addColorStop(1,Ln?"#6d4a26":"#1b2836"),qt.fillStyle=Hn,qt.globalAlpha=.6+r()*.4,qt.fillRect(ln*64+4,8,56,Be-16),Ln){qt.fillStyle="#1a1410",qt.globalAlpha=.7;for(let Qs=0;Qs<3;Qs++)if(r()<.6){let Qi=ln*64+12+r()*40;qt.beginPath(),qt.arc(Qi,34,4,0,6.2832),qt.fill(),qt.fillRect(Qi-6,38,12,22)}}}qt.globalAlpha=1});ue.wrapS=Rn;let Ge=new Ke({map:ue,side:Pe,roughness:.3,emissive:"#fff",emissiveMap:ue,emissiveIntensity:.45}),Re=qt=>mt(qt)-.25;M(m(Y(O,Re,25.6,Re,32.4)),$t,!1),M(m(Y(O,qt=>mt(qt)-.4,26.7,qt=>mt(qt)-.4,30),qt=>[qt/4,0,(qt+1)/4,1]),Ge,!1),M(m(Y(x,Rt(44.1),22,Rt(44.1),26)),$t,!1);let ae=qt=>mt(qt)+9,Wt=qt=>mt(qt)+33;M(m(Y(O,ae,62,Wt,59)),$t,!1),M(m(Y(O,ae,62,ae,64.4)),$t,!1),M(m(Y(O,ae,64.4,Wt,60.5)),$t,!1),M(m(Y(O,qt=>mt(qt)+30.4,47,qt=>mt(qt)+30.4,54)),$t,!1);let le=[];O.forEach((qt,Ae)=>{if(!(Ae%2))for(let[Be,ln,Hn]of[[mt(qt)+24,44,60.4],[40,0,27]])le.push([ct(qt,qt.o+Be,(ln+Hn)/2),.9,Hn-ln,.9])});{let qt=new ri(new an(1,1,1),$t,le.length),Ae=new qe;le.forEach(([Be,ln,Hn,Ln],Qs)=>qt.setMatrixAt(Qs,Ae.compose(Be,new qn,new ot(ln,Hn,Ln)))),n.add(qt)}let Zt=O.filter(qt=>qt.b>146&&qt.b<214),Ie=qt=>mt(qt)+13;M(m(Y(Zt,Ie,41.5,Ie,45)),$t,!1),M(m(Y(Zt,Ie,45,qt=>Ie(qt)-1.6,54),qt=>[qt/8,0,(qt+1)/8,1]),Ge,!1),M(m(Y(Zt,qt=>Ie(qt)-1.7,54,qt=>Ie(qt)-1.7,62.2)),$t,!1);for(let qt of[Zt[0],Zt.at(-1)])M(m([[ct(qt,qt.o+Ie(qt),41),ct(qt,qt.o+Ie(qt)+18,41),ct(qt,qt.o+Ie(qt)+18,62),ct(qt,qt.o+Ie(qt)-1.6,62)]]),$t,!1);for(let qt of[-1,1]){let Ae=(qt<0?d[0]:d.at(-1)).r,Be=[.2,.27,.34,.41].map(ln=>E(qt,ln));M(m(Y(Be,Rt(-3),0,Rt(-3),3.1)),p("#0a0f14",{side:Pe}),!1),M(m([...Y(Be,Rt(-3.4),3.1,Rt(2),3.9),...Y(Be,Rt(-3.4),2.5,Rt(-3.4),3.15)]),p(y?"#1f5a40":o.wall,{side:Pe,roughness:.6}),!0);for(let ln of[Be[0],Be[3]])M(m([[ct(ln,ln.o-3.2,0),ct(ln,ln.o+1,0),ct(ln,ln.o+1,3.6),ct(ln,ln.o-3.2,3.1)]]),$t,!1)}}F.length&&M(m(F),p("#33601f",{side:Pe,bumpMap:st,bumpScale:.6}),!1);for(let[y,W]of[[B,"#8e2430"],[T,"#23406b"]])y.length&&M(m(y),p(W,{side:Pe,roughness:.8}),!0);C.length&&M(m(C),p(o.seat,{side:Pe,roughness:.8}),!0),Z.length&&M(m(Z),p(t.boston?"#1f5a42":"#2b3a47",{side:Pe}),!0);let ht=[],at=new fi(new ot(0,1,0),1e5),nt=a?Fx({S:n,V:De,pol:rn,add:M,std:p,sheet:m,paper:ai,rnd:r,spec:t,fence:g,people:N,blown:ht}):null,yt={value:0},et={value:0},pt=y=>(y.onBeforeCompile=W=>{W.uniforms.hype=yt,W.uniforms.clock=et,W.vertexShader=`uniform float hype;uniform float clock;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},y);for(let y=N.length-1;y>0;y--){let W=Math.floor(r()*(y+1));[N[y],N[W]]=[N[W],N[y]]}let J=N.length,Dt=new Eo([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(y=>new de(...y)),7),wt=new xn(.24,7,5),Xt=new qe,Yt=new ze,te=t.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],rt=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],ft=pt(p("#fff")),L=pt(p("#fff",{roughness:.7})),Ut=y=>{let W=new ri(Dt,ft,y.length),O=new ri(wt,L,y.length);return y.forEach((ct,Y)=>{let mt=.88+r()*.26,Rt=(a?1.5:1)*(t.grow||1),Ct=(a?2.5:1)*(t.grow||1),$t=ct.x+(r()-.5)*.3;Xt.makeScale(mt*Rt,mt*Ct,mt*Rt).setPosition($t,ct.y+(a?1.5:.85)*mt,ct.z),W.setMatrixAt(Y,Xt),W.setColorAt(Y,Yt.set(te[Math.floor(r()*te.length)]).multiplyScalar(.75+r()*.4)),Xt.makeScale(mt*Rt,mt*Rt,mt*Rt).setPosition($t,ct.y+(a?3.15:1.62)*mt,ct.z),O.setMatrixAt(Y,Xt),O.setColorAt(Y,Yt.set(rt[Math.floor(r()*5)]))}),W.receiveShadow=O.receiveShadow=!0,W.frustumCulled=O.frustumCulled=!1,n.add(W,O),{n:y.length,m:[W,O]}},At=[Ut(N.filter(y=>y.z<=60)),Ut(N.filter(y=>y.z>60))],Ot=ai(128,128,(y,W)=>{let O=y.createRadialGradient(64,64,0,64,64,64);O.addColorStop(0,"rgba(255,250,230,1)"),O.addColorStop(.18,"rgba(255,244,214,.5)"),O.addColorStop(.5,"rgba(255,236,200,.12)"),O.addColorStop(1,"rgba(255,230,190,0)"),y.fillStyle=O,y.fillRect(0,0,W,W)}),ut=[],vt=[],kt=p("#3b4756",{metalness:.5,roughness:.5});for(let[y,W,O]of a?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!t.boston){let Rt=Math.atan2(y,W)/Je;Math.abs(Rt)<45&&([y,W]=rn(g(Rt)+56,Rt))}for(let Rt of[-2.4,2.4]){let Ct=M(new ke(.6,1,O,8),kt,!1);Ct.position.copy(De(y+Rt,W,O/2)),ut.push([Ct,y,W])}let ct=new On;ut.push([ct,y,W]),ct.position.copy(De(y,W,O)),ct.lookAt(De(0,70,0));let Y=new Ue(new an(17,9.6,1),kt);ct.add(Y);for(let Rt=0;Rt<4;Rt++)for(let Ct=0;Ct<7;Ct++){let $t=new zn;$t.position.set(-7.2+Ct*2.4,-3.4+Rt*2.27,.7),ct.add($t),vt.push($t)}n.add(ct),ct.updateMatrixWorld(!0);let mt=new Fs(new ms({map:Ot,blending:Di,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));mt.scale.set(64,50,1),mt.position.copy(De(y*.985,W*.985,O)),n.add(mt),ut.push([mt,y,W])}{let y=new ri(new xn(.82,10,8),new Qe({color:new ze(6,5.6,4.8),fog:!1}),Math.max(1,vt.length));y.visible=vt.length>0,vt.forEach((W,O)=>y.setMatrixAt(O,W.matrixWorld)),n.add(y),ut.bulbs=y}let Kt=n.children.length;t.props&&Dx({S:n,V:De,pol:rn,add:M,std:p,sheet:m,paper:ai,rnd:r,W:d,spec:t,fence:g,within:V,bricks:gt,steel:kt,glow:Ot,clock:et,mix:_n,blown:ht}),n.children.slice(Kt).forEach(y=>y.traverse(W=>{if(!W.material||W===R)return;let O=W.isInstancedMesh?(W.computeBoundingBox(),W.boundingBox):W.geometry?.boundingBox||(W.geometry?.computeBoundingBox?.(),W.geometry?.boundingBox);O&&O.max.y+W.position.y>24&&[].concat(W.material).forEach(ct=>{ct.clippingPlanes=[at]})})),e.localClippingEnabled=!0;let P=a?[]:Nx({S:n,V:De,pol:rn,add:M,std:p,paper:ai,W:d,spec:t,fence:g,veil:at}),S=document.createElement("canvas");S.width=768,S.height=l?548:320;let H=new Cr(S);H.colorSpace=Xn;function Et(y,W){let O=S.getContext("2d");if(l)return ie(O);if(c||h)return se(O);if(a)return Nt(O,W);O.fillStyle="#050b18",O.fillRect(0,0,768,320),O.textAlign="center",O.fillStyle="#f5a623",O.font="400 92px 'Bebas Neue',Impact,sans-serif",O.fillText(y,384,112,700),O.fillStyle="#fff",O.font="400 170px 'Bebas Neue',Impact,sans-serif",O.fillText(W,384,280,700),O.fillStyle="rgba(0,0,0,.28)";for(let ct=0;ct<320;ct+=4)O.fillRect(0,ct,768,1.4);H.needsUpdate=!0}function Nt(y,W){y.fillStyle="#f4f5f2",y.fillRect(0,0,768,320),y.fillStyle="#1c3fa0",y.fillRect(12,84,744,224),y.textAlign="center",y.fillStyle="#1c3fa0",y.font="400 78px 'Bebas Neue',Impact,sans-serif",y.fillText(t.name||"HOME FIELD",384,70,720),y.fillStyle="#0a1330",y.fillRect(150,100,468,130),y.fillStyle="#ffb52e",y.font="400 132px 'Bebas Neue',Impact,sans-serif",y.fillText(W,384,214,440),y.fillStyle="#fff",y.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[O,ct,Y]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])y.fillText(O,ct,Y);y.fillStyle="#0a1330",y.fillRect(48,142,68,84),y.fillRect(652,142,68,84),y.fillStyle="#ff5a3a",y.font="400 78px 'Bebas Neue',Impact,sans-serif",y.fillText("0",82,212),y.fillText("0",686,212),H.needsUpdate=!0}function se(y){let ct=(mt,Rt,Ct,$t)=>{y.fillStyle="#12151a",y.fillRect(mt,Rt,Ct,$t)},Y=(mt,Rt,Ct,$t)=>{y.fillStyle="#f4f6f8",y.font=`bold ${$t}px Arial,sans-serif`,y.fillText(mt,Rt,Ct)};y.fillStyle="#e9ecef",y.fillRect(0,0,768,320),y.fillStyle="#2446a4",y.fillRect(8,8,752,304),y.textAlign="center",y.textBaseline="alphabetic",Y("HOME",150,66,58),Y("GUEST",618,66,58),ct(92,82,116,100),ct(560,82,116,100),ct(352,26,64,104),Y("INN",384,178,46),Y("BALL",150,244,40),Y("STRIKE",384,244,40),Y("OUT",618,244,40),ct(96,260,108,32),ct(346,260,76,32),ct(580,260,76,32),H.needsUpdate=!0}function ie(y){let O=(Y,mt,Rt,Ct)=>{y.fillStyle="#23282c",y.fillRect(Y,mt,Rt,Ct),y.fillStyle="#1a0d10",y.fillRect(Y+6,mt+6,Rt-12,Ct-12)},ct=(Y,mt,Rt,Ct)=>{y.fillStyle="#f3f5f6",y.font=`bold ${Ct}px Georgia,'Times New Roman',serif`,y.fillText(Y,mt,Rt)};y.fillStyle="#f3f5f6",y.fillRect(0,0,768,548),y.fillStyle="#2c5bb0",y.fillRect(9,9,750,530),y.fillStyle="#f3f5f6",y.fillRect(9,262,750,9),y.fillRect(9,376,750,9),y.fillRect(272,270,7,108),y.fillRect(508,270,7,108),y.textAlign="center",y.textBaseline="alphabetic",ct("HOME",134,62,58),ct("INN",384,62,58),ct("GUEST",634,62,58),O(24,74,220,168),O(328,74,112,168),O(524,74,220,168),ct("BALL",141,318,46),ct("STRIKE",393,318,46),ct("OUT",634,318,46),O(42,326,198,44),O(326,326,134,44),O(566,326,136,44),O(26,428,66,60),ct("HIT",154,476,46),ct("ERROR",582,476,46),O(676,428,66,60),H.needsUpdate=!0}let dt,Pt=[0,1];if(l){let y=new On,W=(Ct,$t)=>[(Ct+$t)*Math.SQRT1_2,(Ct-$t)*Math.SQRT1_2],[O,ct]=W(128,25),Y=-133*Je,mt=dt=new Ue(new Cn(12.4,8.85),new Qe({map:H,fog:!1})),Rt=new Ue(new an(12.7,9.1,.7),p("#26479a"));y.position.copy(De(O,ct,11.4)),y.rotation.y=Y,mt.position.z=.4,Rt.castShadow=!0,y.add(Rt,mt);for(let Ct of[-3.4,3.4]){let $t=new Ue(new an(1.1,11.4,.8),p("#b9ab93"));$t.position.set(Ct,-5.7,-.5),$t.castShadow=!0,y.add($t)}n.add(y),y.updateMatrixWorld(!0)}else if(a){let y=c||h,W=new On,[O,ct]=y?[-134.4,103.2]:[-101,73],Y=y?.28:.3,mt=y?17:12;W.position.copy(De(O,ct,mt)),W.lookAt(y?De(0,30,13):De(8,6,9));let Rt=new Ue(new an(52*Y,22.3*Y,.8),p("#83898d")),Ct=dt=new Ue(new Cn(51,21.3),new Qe({map:H,fog:!1}));Ct.scale.setScalar(Y),Ct.position.z=.45,Rt.castShadow=!0,W.add(Rt,Ct),n.add(W),W.updateMatrixWorld(!0),u&&n.remove(W);for(let $t of[-3.8,3.8]){let ue=new Ue(new an(1.1,mt+1,.9),p(y?"#3b3a3c":"#6a5a48"));ue.position.set($t,-mt/2-(y?4:1),-.8),ue.castShadow=!0,W.add(ue)}}else{let[y,W]=rn(t.board?.[1]||262,t.board?.[0]??4),O=new On,ct=t.board?.[2]||47;O.position.copy(De(y,W,ct)),O.lookAt(De(0,0,32));let Y=new Ue(new an(54,24,2),p("#1a2433",{metalness:.3})),mt=dt=new Ue(new Cn(51,21.3),new Qe({map:H,toneMapped:!1,fog:!1}));mt.position.z=1.1,O.add(Y,mt),n.add(O),O.updateMatrixWorld(!0);for(let Rt of[-18,18])M(new ke(.8,.8,ct-11,8),kt,!1).position.copy(De(y+Rt,W+1,(ct-11)/2-.5))}Et("CAGE NIGHT","PLAY BALL");let Qt=[];function he(y){let W=JSON.stringify(y)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(W!==Qt.key){Qt.forEach(O=>{n.remove(O.g),O.g.traverse(ct=>{ct.geometry?.dispose();for(let Y of[].concat(ct.material||[]))Y.map?.dispose(),Y.dispose()})}),Qt=[],Qt.key=W;for(let O of y){let ct=O.id==="ramp",Y=256,mt=Math.round(Y*O.w/(ct?16:O.tall)),Rt=ai(Math.min(1024,mt),Y,(ae,Wt,le)=>{ae.fillStyle=ct?"#b45309":"#1740a8",ae.fillRect(0,0,Wt,le);let Zt=ae.createLinearGradient(0,0,0,le);if(Zt.addColorStop(0,"rgba(255,255,255,.16)"),Zt.addColorStop(1,"rgba(0,0,0,.25)"),ae.fillStyle=Zt,ae.fillRect(0,0,Wt,le),ae.strokeStyle="#fff",ae.lineWidth=14,ae.strokeRect(7,7,Wt-14,le-14),ct){ae.fillStyle="rgba(255,255,255,.9)";for(let qt of[.62,.74,.86])ae.beginPath(),ae.moveTo(Wt*.3,le*(qt+.06)),ae.lineTo(Wt*.5,le*(qt-.03)),ae.lineTo(Wt*.7,le*(qt+.06)),ae.lineTo(Wt*.7,le*(qt+.02)),ae.lineTo(Wt*.5,le*(qt-.07)),ae.lineTo(Wt*.3,le*(qt+.02)),ae.fill()}let Ie=Math.min(le*(ct?.5:.84),Wt*.52);ae.fillStyle="#fff",ae.font=`400 ${Ie}px 'Bebas Neue',Impact,sans-serif`,ae.textAlign="center",ae.textBaseline="middle",ae.fillText(O.pts,Wt/2,le*(ct?.3:.5)+Ie*.06,Wt-40)}),Ct=new On;Ct.position.copy(De(O.x,O.y,0)),Ct.rotation.y=-O.deg*Je;let $t=new Ke({map:Rt,roughness:.6,emissive:"#fff",emissiveMap:Rt,emissiveIntensity:.32}),ue=p("#1a2433"),Ge=new On;Ct.add(Ge);let Re=(ae,Wt,le,Zt,Ie,qt=Ge)=>{let Ae=new Ue(ae,Wt);return Ae.position.set(le,Zt,Ie),Ae.castShadow=Ae.receiveShadow=!0,qt.add(Ae),Ae};if(ct){let ae=Math.atan2(O.tall,16),Wt=Re(new an(O.w,.4,16/Math.cos(ae)),[ue,ue,$t,ue,ue,ue],0,O.tall/2,0);Wt.rotation.x=ae;let le=new ys([new de(-8,0),new de(8,0),new de(8,O.tall)]),Zt=new Ue(new Ao(le,{depth:O.w-.4,bevelEnabled:!1}),ue);Zt.rotation.y=Math.PI/2,Zt.position.set(-O.w/2+.2,-.15,0),Zt.castShadow=!0,Ge.add(Zt)}else{Ge.position.y=O.up,Re(new an(O.w,O.tall,.5),[ue,ue,ue,ue,$t,ue],0,O.tall/2,0);for(let ae of[-.36,.36])O.up&&Re(new ke(.28,.28,O.up,8),kt,ae*O.w,O.up/2,-.1,Ct)}n.add(Ct),Qt.push({id:O.id,g:Ct,tip:Ge,lit:$t,ramp:ct,at:-1})}e.shadowMap.needsUpdate=!0}}let G=null,Ft="";function _t(y,W){let O=[y,W,!!document.fonts?.check?.("20px 'Bebas Neue'")].join();if(O===Ft||(Ft=O,G&&(n.remove(G),G.traverse(Zt=>{Zt.geometry?.dispose();for(let Ie of[].concat(Zt.material||[]))Ie.map?.dispose(),Ie.dispose()}),G=null),e.shadowMap.needsUpdate=!0,!y))return;let ct=G=new On,Y=4,mt=[],Rt=[],Ct=[],$t=Zt=>y<g(Zt)-2,ue=(Zt,Ie,qt=0)=>De(...rn(y+qt,Zt),Ie),Ge=1.5;for(let Zt=-45;Zt<45-.01;Zt+=Ge)!$t(Zt)||!$t(Zt+Ge)||(mt.push([ue(Zt,.1),ue(Zt+Ge,.1),ue(Zt+Ge,Y),ue(Zt,Y)]),Rt.push([ue(Zt,Y-.1,-.3),ue(Zt+Ge,Y-.1,-.3),ue(Zt+Ge,Y+.32,0),ue(Zt,Y+.32,0)]));for(let Zt=-45;Zt<=45;Zt+=10/y/Je)$t(Zt)&&Ct.push(ue(Zt,Y/2,.12));let Re=ai(256,128,(Zt,Ie,qt)=>{Zt.clearRect(0,0,Ie,qt),Zt.fillStyle="rgba(255,106,19,.45)",Zt.fillRect(0,0,Ie,qt),Zt.strokeStyle="rgba(255,122,40,.95)",Zt.lineWidth=5;for(let Ae=0;Ae<=Ie;Ae+=32)Zt.beginPath(),Zt.moveTo(Ae,0),Zt.lineTo(Ae,qt),Zt.stroke();for(let Ae=0;Ae<=qt;Ae+=32)Zt.beginPath(),Zt.moveTo(0,Ae),Zt.lineTo(Ie,Ae),Zt.stroke()});Re.wrapS=Rn;let ae=(Zt,Ie,qt)=>{let Ae=new Ue(Zt,Ie);return Ae.castShadow=!!qt,ct.add(Ae),Ae};if(!mt.length){n.add(ct);return}ae(m(mt,Zt=>[Zt*.33,0,Zt*.33+.33,1]),new Ke({map:Re,transparent:!0,depthWrite:!1,side:Pe,roughness:.9,emissive:"#ff6a13",emissiveIntensity:.3}),!0).renderOrder=1,ae(m(Rt),new Ke({color:"#ffd21f",side:Pe,roughness:.6,emissive:"#ffd21f",emissiveIntensity:.25}));let Wt=new ri(new ke(.11,.11,Y+.5,6),p("#f4f4f4"),Ct.length),le=new qe;Ct.forEach((Zt,Ie)=>Wt.setMatrixAt(Ie,le.makeTranslation(Zt.x,Zt.y,Zt.z))),ct.add(Wt);for(let Zt of[-27,0,27])if($t(Zt-3)&&$t(Zt+3)){let Ie=ai(256,96,(Ae,Be,ln)=>{Ae.fillStyle="#12306f",Ae.fillRect(0,0,Be,ln),Ae.strokeStyle="#ffd21f",Ae.lineWidth=8,Ae.strokeRect(4,4,Be-8,ln-8),Ae.fillStyle="#fff",Ae.font="400 88px 'Bebas Neue',Impact,sans-serif",Ae.textAlign="center",Ae.textBaseline="middle",Ae.fillText(W,Be/2,ln/2+6)}),qt=ae(new Cn(9.6,3.6),new Ke({map:Ie,side:Pe,roughness:.7,emissive:"#fff",emissiveMap:Ie,emissiveIntensity:.35}));qt.position.copy(ue(Zt,2.1,-.35)),qt.rotation.y=-Zt*Je}n.add(ct)}let zt=[],Vt=(y,W,O,ct,Y)=>{let mt=y.index?y.toNonIndexed():y;mt.translate(O,ct,Y),mt.deleteAttribute("uv");let Rt=new ze(W),Ct=mt.attributes.position.count,$t=new Float32Array(Ct*3);for(let ue=0;ue<Ct;ue++)$t.set([Rt.r,Rt.g,Rt.b],ue*3);return mt.setAttribute("color",new An($t,3)),mt},re=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],ye=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],ne={},Oe=()=>ne.m||=new Ke({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),Ce=()=>ne.d||=new Qe({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),Te=new ls(1,16).rotateX(-Math.PI/2);function We({shirt:y,hat:W,skin:O,hair:ct,long:Y,glove:mt,helmet:Rt,pants:Ct="#dfe4ec"}){let $t=(qt,Ae)=>Vt(new _s(.17,1.3,3,6).rotateZ(qt>0?.55:-.55).rotateX(-.5),Ae?O:y,qt,3.35,.3),ue=[Vt(new ke(.62,.52,1.9,10),y,0,3.35,0),Vt(new xn(.42,10,8),O,0,4.72,0),Vt(new ke(.54,.54,.16,10),W,0,2.42,0),$t(.82),$t(-.82),Vt(new xn(.2,7,5),O,1.2,2.72,.66)];Rt?ue.push(Vt(new xn(.52,12,8,0,7,0,1.75),W,0,4.78,0),Vt(new ke(.44,.44,.08,10),W,0,4.86,.34)):ue.push(Vt(new xn(.45,10,6,0,7,0,1.5),W,0,4.8,0),Vt(new ke(.42,.42,.07,10),W,0,4.86,.3)),ct&&ue.push(Vt(new xn(.4,8,6),ct,0,4.6,-.12)),Y&&ue.push(Vt(new _s(.17,.7,3,6),ct,0,4.05,-.45)),mt?ue.push(Vt(new xn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):ue.push(Vt(new xn(.2,7,5),O,-1.2,2.72,.66));let Ge=oc([Vt(new _s(.24,1.6,3,7),Ct,0,-1.05,0),Vt(new _s(.2,.5,3,6),W,0,-1.6,.02),Vt(new an(.4,.26,.8),"#14181f",0,-2.2,.14)]),Re=oc(ue),ae=new On,Wt=new On,le=new Ue(Re,Oe()),Zt=[-.3,.3].map(qt=>{let Ae=new Ue(Ge,Oe());return Ae.position.set(qt,2.35,0),Ae}),Ie=new Ue(Te,Ce());return Ie.position.y=.1,Ie.scale.setScalar(1.1),Wt.add(le,...Zt),ae.add(Wt,Ie),n.add(ae),{g:ae,up:Wt,l:Zt,own:[Re,Ge]}}let mn=y=>{n.remove(y.g),y.own.forEach(W=>W.dispose())},Wn=1.45*(t.grow||1);function $s(y,W){let O=y.map(mt=>[mt.tall,mt.look].join()).join("/")+W;if(zt.key===O&&zt.length===y.length){zt.forEach((mt,Rt)=>{mt.home=y[Rt]});return}zt.forEach(mn),zt=[],zt.key=O;let[ct,Y]=W||["#e9edf4","#17305e"];for(let mt of y){let Rt=mt.look>=0,Ct=We({shirt:ct,hat:Y,skin:Rt?re[mt.look%9]:"#c98f68",hair:Rt?ye[mt.look%9]:null,long:Rt&&[3,6,8].includes(mt.look),glove:!0,pants:W?"#eceff4":"#dfe4ec"}),$t=Wn*(mt.tall||58)/58,ue=mt.wide||1;Ct.g.scale.set($t*ue,$t,$t*ue),mt.name==="the catcher"&&Ct.g.scale.set(1.2*ue,.8*$t/Wn,1.2*ue),Ct.home=mt,zt.push(Ct)}}let z=(y,W,O,ct,Y,mt,Rt,Ct)=>{y.g.position.copy(De(W,O,0));let $t=Math.atan2(Math.sin(Y-y.g.rotation.y),Math.cos(Y-y.g.rotation.y));y.g.rotation.y+=$t*.25;let ue=Math.sin(mt*15+Rt);y.l[0].rotation.x=ct?ue*.85:-.22,y.l[1].rotation.x=ct?-ue*.85:.1,y.up.position.y=ct?Math.abs(ue)*.16:0,y.up.rotation.x=ct?Ct:.1};function X(y,W){zt.forEach((O,ct)=>{let Y=Gt?.men?.[ct];Y?.b&&y>Y.b.t0&&(Y={x0:Y.x1,y0:Y.y1,...Y.b});let mt=Y?Tn((y-Y.t0)/Math.max(.01,Y.t1-Y.t0),0,1):0,Rt=Y?_n(Y.x0,Y.x1,mt):O.home.x,Ct=Y?_n(Y.y0,Y.y1,mt):O.home.y,$t=!!Y&&mt>0&&mt<1&&Math.hypot(Y.x1-Y.x0,Y.y1-Y.y0)>2,ue=q.visible?q.position:null;z(O,Rt,Ct,$t,$t?Math.atan2(Y.x1-Y.x0,-(Y.y1-Y.y0)):ue?Math.atan2(ue.x-Rt,ue.z+Ct):Math.atan2(-Rt,Ct),W,ct,.2)})}let j=[];function it(y,W=ce){y.forEach((O,ct)=>{let Y=O.kit.join();if(j[ct]?.kit!==Y){j[ct]&&mn(j[ct]);let mt=We({shirt:O.kit[0],hat:O.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});mt.kit=Y,mt.g.scale.setScalar(Wn),mt.g.position.copy(De(O.x,O.y)),mt.g.rotation.y=Math.atan2(O.dx||0,-(O.dy||1)),j[ct]=mt}j[ct].g.visible=!0,z(j[ct],O.x,O.y,O.go,O.go?Math.atan2(O.dx,-O.dy):Math.atan2(-O.x,O.y),W,ct*2,.28)});for(let O=y.length;O<j.length;O++)j[O]&&(j[O].g.visible=!1)}let q=new Ue(new xn(1,20,14),new Ke({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),Bt=new Fs(new ms({map:Ot,blending:Di,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),jt=new Ue(new ls(1,20).rotateX(-Math.PI/2),new Qe({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),Mt=new Ue(new Ro(1.6,2.2,36).rotateX(-Math.PI/2),new Qe({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Pe}));n.add(q,Bt,jt,Mt),q.visible=Bt.visible=jt.visible=Mt.visible=!1;let pe=!1,Gt=null,Jt=[],ge=null,me=null,oe=null,ee=!1,_e=3200,fe=new Float32Array(_e*3),be=new Float32Array(_e*3),$e=new Float32Array(_e*3),_=new Float32Array(_e).fill(-9),k=new cn;k.setAttribute("position",new An(fe,3)),k.setAttribute("color",new An(be,3));let bt=new xs(k,new os({size:9.5,map:Ot,vertexColors:!0,transparent:!0,blending:Di,depthWrite:!1,toneMapped:!1,fog:!1}));bt.frustumCulled=!1,bt.visible=!1,n.add(bt);let Tt=0,Lt=0,ce=0,ve=0;function xe(y){let O=Math.atan2(un.x,-un.z)/Je,[ct,Y]=rn(250+Math.random()*40,O+(Math.random()-.5)*30),mt=62+Math.random()*44,Rt=Yt.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),Ct=De(ct,Y,mt);for(let $t=0;$t<190;$t++){let ue=ve++%_e,Ge=Math.random()*6.283,Re=Math.random()*2-1,ae=(26+($t%3===0?9:0))*(.8+Math.random()*.3),Wt=Math.sqrt(1-Re*Re);fe.set([Ct.x,Ct.y,Ct.z],ue*3),$e.set([Math.cos(Ge)*Wt*ae,Re*ae,Math.sin(Ge)*Wt*ae],ue*3),be.set([Rt.r*1.5+.08,Rt.g*1.5+.08,Rt.b*1.5+.08],ue*3),_[ue]=y}}let Me=90,Ne=new Float32Array(Me*3).fill(-999),Fe=new Float32Array(Me*3),tn=new Float32Array(Me*3),Le=new cn;Le.setAttribute("position",new An(Ne,3)),Le.setAttribute("color",new An(tn,3));let Ye=new xs(Le,new os({size:3.4,vertexColors:!0,fog:!1}));Ye.frustumCulled=!1,Ye.visible=!1,n.add(Ye);let vn=!1;function yn(y){vn=Ye.visible=!0;for(let W=0;W<Me;W++){Ne.set([y.x+(Math.random()-.5)*16,y.y+(Math.random()-.5)*14,y.z+(Math.random()-.5)*16],W*3),Fe.set([(Math.random()-.5)*26,Math.random()*16-3,(Math.random()-.5)*26],W*3);let O=Yt.set(["#6f8f45","#4d6e33","#8fa85a","#7a5a38"][W%4]);tn.set([O.r,O.g,O.b],W*3)}Le.attributes.color.needsUpdate=!0}let hn=De(0,-62,31),Fn=De(0,105,15),we=hn.clone(),un=Fn.clone(),nn=new ot,li=new ot,Pn=0,xi=0,Ai=0,_i=40,sn=1,En=null,ti=0,gn=1,Mn=0,Yn=0,kr=new ot;function Vh(y){let W=1-Math.exp(-y*2.6);sn+=((Gt&&Gr?ee?1.04:fn?1.2:1.24:!Gt&&a&&!ee?zt.length?1.2:1.3:!Gt&&zt.length&&!ee?1.16:1)-sn)*W,En+=(ti-En)*W,s.fov=Math.min(104,_i*sn),s.setViewOffset(Pn,xi,0,En*xi,Pn,xi),s.updateProjectionMatrix(),bt.material.size=3.9/Math.tan(s.fov*Je/2)}let Gr=!1,fn=null;function Hh(y){Jt.forEach(W=>{n.remove(W),W.geometry.dispose()}),Jt=[];for(let[W,O,ct]of[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]]){let Y=W*y,mt=new Ue(new zs(me,160,Y,7),new Qe({color:ct,transparent:O<1,opacity:O,depthWrite:O===1,blending:O<1?Di:ws,toneMapped:!1,fog:!1}));mt.geometry.setDrawRange(0,0),Jt.push(mt),n.add(mt)}}let Wh=4.4,pd=2.6,Xh=y=>!!y&&y.call==="over"&&y.pts.length>20,qh=Math.max(0,...t.seats.map(y=>y?(y[3]-29.6)*1.9:0));function md(){let y=Gt.pts.filter((ae,Wt)=>Wt%8===0||Wt===Gt.pts.length-1).map(ae=>De(...ae)),W=y.at(-1),O=W.x<=0?1:-1,[ct,Y]=rn((O<0?d[0]:d.at(-1)).r,45*O),mt=De(ct,Y),Rt=De(W.x/2,-W.z/2),Ct=mt.clone().sub(Rt).setY(0).normalize().multiplyScalar(.45).addScaledVector(mt.clone().normalize(),.55).normalize(),$t=new ot,ue=_i*(ee?1.04:1.2)*Je/2,Ge=Math.atan(Math.tan(ue)*Pn/xi),Re=null;for(let ae=26;ae<=170;ae+=8){$t.copy(mt).addScaledVector(Ct,ae),$t.y=33+ae*.235+qh;let Wt=[...y,...ee?[]:[De(0,-40)]].map(Ln=>Math.atan2((Ln.x-$t.x)*Ct.z-(Ln.z-$t.z)*Ct.x,-(Ln.x-$t.x)*Ct.x-(Ln.z-$t.z)*Ct.z)),le=y.map(Ln=>Math.atan2(Ln.y-$t.y,Math.hypot(Ln.x-$t.x,Ln.z-$t.z))),Zt=Math.min(...Wt),Ie=Math.max(...Wt),qt=Math.min(...le),Ae=Math.max(...le),Be=(Zt+Ie)/2,ln=(qt+Ae)/2,Hn=new ot(-Ct.x*Math.cos(Be)+Ct.z*Math.sin(Be),0,-Ct.z*Math.cos(Be)-Ct.x*Math.sin(Be));if(Re={E:$t.clone(),A:$t.clone().addScaledVector(Hn,150).setY($t.y+Math.tan(ln)*150),mid:Rt},(Ie-Zt)/2<Ge*.88&&(Ae-qt)/2<ue*.74)break}return Re}let Vr=a?0:null;function gd(){if(Vr===fn)return;if(Vr==="all")for(let O of Yh.splice(0))O.visible=!0;Vr=fn,nt&&nt(fn);for(let O of P)O.visible=!(fn&&fn.E.x<0);if(fn){let O=fn.A.clone().sub(fn.E).setY(0).normalize();at.setFromNormalAndCoplanarPoint(O,fn.E.clone().addScaledVector(O,125))}else at.set(new ot(0,1,0),1e5);let y=ut.map(([O,ct,Y])=>{let mt=!!fn&&Math.hypot(ct-fn.E.x,-Y-fn.E.z)<105;return O.visible=!mt,mt}),W=new qe().makeScale(0,0,0);vt.forEach((O,ct)=>ut.bulbs.setMatrixAt(ct,y[ut.findIndex(Y=>Y[0]===O.parent)]?W:O.matrixWorld)),ut.bulbs.instanceMatrix.needsUpdate=!0}let Ks={from:-19,to:-66,r:232,h:a?74:66},Yh=[],Zh=y=>{let W=(Ks.from+(Ks.to-Ks.from)*y)*Je;return{E:De(Math.cos(W)*Ks.r,80-Math.sin(W)*Ks.r,Ks.h+qh*.7+y*6),A:De(0,88-y*14,10)}};function xd(){if(Vr==="all")return;Vr="all";let y=[0,.2,.4,.6,.8,1].map(Zh);nt?.all(y);for(let ct of P)ct.visible=!1;if(!a){let ct=new Mi,Y=new ot,mt=new ot;for(let Rt of n.children){if(!Rt.visible||Rt.isInstancedMesh||Rt.isLight||Rt.isSprite||(ct.setFromObject(Rt),ct.isEmpty()))continue;ct.getCenter(Y),ct.getSize(mt);let Ct=Math.atan2(Y.x,-Y.z)/Je;Math.max(mt.x,mt.z)<80&&ct.max.y>24&&Math.hypot(Y.x,Y.z)>165&&Math.hypot(Y.x,Y.z)<330&&Ct>-32&&Ct<75&&(Rt.visible=!1,Yh.push(Rt))}}let W=ut.map(([ct,Y,mt])=>{let Rt=y.some(Ct=>Math.hypot(Y-Ct.E.x,-mt-Ct.E.z)<125);return ct.visible=!Rt,Rt}),O=new qe().makeScale(0,0,0);vt.forEach((ct,Y)=>ut.bulbs.setMatrixAt(Y,W[ut.findIndex(mt=>mt[0]===ct.parent)]?O:ct.matrixWorld)),ut.bulbs.instanceMatrix.needsUpdate=!0}let Ki={targets:he,fence:_t,men:$s,runners:it,crowd(y){for(let W of At)for(let O of W.m)O.count=Math.round(W.n*y);nt?.thin?.(y)},renderer:e,scene:n,camera:s,count:()=>({people:J,tris:e.info.render.triangles,calls:e.info.render.calls}),ballAt(){let y=q.position.clone().project(s);return[(y.x+1)/2,(1-y.y)/2]},size(y,W,O=1,ct){(y!==Pn||W!==xi||O!==Ai)&&(e.setPixelRatio(O),e.setSize(y,W,!1),e.shadowMap.needsUpdate=!0),Pn=y,xi=W,Ai=O,s.aspect=y/W;let Y=ct||{y:0,h:W};Pt=[Y.left??0,Y.right??1],s.fov=_i=Tn(2*Math.atan(Math.tan(23.5*Je)*(W/y)*(y/W<1?1.35:1.16))/Je,24,100),ee=y/W<1,gn=Y.h/W,ti=(W/2-(Y.y+Y.h/2))*.92/W,En===null&&(En=ti),Vh(0)},play(y,W){if(Gt=y,Jt.forEach(Rt=>{n.remove(Rt),Rt.geometry.dispose()}),Jt=[],yt.value=0,Tt=0,Lt=0,Mn=Yn=0,fn=null,v.value=1,Mt.visible=!1,bt.visible=!1,_.fill(-9),fe.fill(-999),we.copy(hn),un.copy(Fn),q.visible=Bt.visible=jt.visible=!!y,pe=!1,vn=Ye.visible=!1,Qt.forEach(Rt=>{Rt.at=-1,Rt.tip.rotation.x=0,Rt.lit.emissiveIntensity=.32,Rt.lit.emissive.set("#fff")}),Et("CAGE NIGHT",W||"PLAY BALL"),!y||y.pts.length<3){Gt=null;return}let O=Math.max(1,Math.floor(y.pts.length/220)),ct=y.pts.filter((Rt,Ct)=>Ct%O===0||Ct===y.pts.length-1).map(Rt=>De(Rt[0],Rt[1],Math.max(.35,Rt[2]))),Y=Rt=>{let Ct=new cs(Rt);return Ct.getPointAt=($t,ue)=>Ct.getPoint($t,ue),Ct.getTangentAt=($t,ue)=>Ct.getTangent($t,ue),Ct};ge=Y(ct);let mt=[ct[0]];oe=[0];for(let Rt=1;Rt<ct.length;Rt++)ct[Rt].distanceTo(mt.at(-1))>.02&&mt.push(ct[Rt]),oe.push(mt.length-1);me=mt.length===ct.length||mt.length<4?ge:Y(mt),me===ge&&(oe=null),Hh(1)},again:y=>Xh(y)&&!Ki.calm?y.secs+Wh:1/0,length:y=>y.secs+(Xh(y)&&!Ki.calm?Wh+y.secs+pd:0),frame(y,W,O=W){let ct=Tn(O-ce,0,.1);ce=O,et.value=O%1e3;for(let Y of ht)Y(ct);if(Gt&&W>=Ki.again(Gt)&&(W-=Ki.again(Gt),y=Math.min(1,W/Gt.secs),fn||(fn=md(),vn=Ye.visible=!1,Hh(2.6),bt.visible=!1,_.fill(-9),Tt=99,v.value=.8,Mn=Yn=0,ee||(sn=1.2))),Gt){let Y=Tn(y,.004,1),mt=ge.getPoint(Y),Rt=mt.distanceTo(s.position);Jt.forEach(ae=>ae.geometry.setDrawRange(0,Math.ceil((oe?oe[Math.round(Y*(oe.length-1))]/oe.at(-1):Y)*160)*42)),q.position.copy(mt),q.scale.setScalar(Tn(Rt*.0062,.5,fn?2.3:1.6)),Bt.position.copy(mt),Bt.scale.setScalar(Tn(Rt*.06,4,15));let Ct=Gt.cut<1/0&&Y*Gt.pts.length>Gt.cut;jt.visible=!Ct&&mt.y>.5,jt.position.set(mt.x,.12,mt.z),jt.scale.setScalar(1+mt.y*.012);for(let ae of fn?[]:Gt.marks||[])if(Y*Gt.pts.length>ae.i){let Wt=Qt.find(Zt=>Zt.id===ae.id);if(!Wt)continue;Wt.at<0&&(Wt.at=W,yt.value=Math.max(yt.value,.7));let le=W-Wt.at;Wt.lit.emissive.set("#ffc24a"),Wt.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(le*14))*Math.exp(-le*1.2),Wt.ramp||(Wt.tip.rotation.x=-.85*(1-Math.exp(-le*5)*Math.cos(le*9)))}let $t=Js(Math.min(1,Y*1.25)),ue=Gt.call==="over"?1:.8;if(nn.copy(hn).lerp(De(mt.x*.3,-mt.z*.24-40,20+mt.y*.07),$t*ue),li.copy(Fn).lerp(mt,(ee?.3:.42)*$t),li.x=mt.x*(ee?.28:.72)*$t,Gt.call==="over"&&y>=1){let ae=Js(Tn((W-Gt.secs)/1.6,0,1));nn.lerp(De(mt.x*.16,-57,24),ae),li.lerp(De(mt.x*(ee?.55:.62),130,ee?24:36),ae)}if(y>=1){let ae=Gt.call==="over"?0:Js(Tn((W-Gt.secs)/3,0,1));nn.lerp(De(mt.x*.12,-52,26),ae*.7),li.lerp(Fn,ae*.55),Mt.visible=Gt.call!=="over"||mt.y<1,Mt.position.set(mt.x,Math.max(.2,mt.y-.3),mt.z),Mt.scale.setScalar(1+.25*Math.sin(W*5))}if(Gt.ump&&!fn){let ae=Js(Tn((W-Gt.ump.at+1.5)/1.1,0,1))*(1-Js(Tn((W-Gt.ump.at-1.9)/1.2,0,1))),[Wt,le]=rn(K,45);nn.lerp(De(Wt*(ee?.7:.52),le*.2-26,15),ae),li.lerp(De(Wt,le,4),ae)}fn?(we.copy(fn.E).lerp(fn.mid,.05*Js(Tn(W/(Gt.secs+2),0,1))),we.y=fn.E.y,un.copy(fn.A)):(we.lerp(nn,1-Math.exp(-ct*3.2)),un.lerp(li,1-Math.exp(-ct*4)));let Ge=Gt.call==="over",Re=y>=1;if(Gr=!!fn||!Re&&!Ki.calm&&W>0,Ge&&Re&&!Ki.calm&&!fn&&(v.value=Math.max(.28,v.value-ct*.9)),yt.value=Ge&&Ct&&!Ki.calm?Math.min(1,yt.value+ct*1.6):Math.max(0,yt.value-ct*.2),Gt.leaf>=0&&!vn&&Y*Gt.pts.length>Gt.leaf&&yn(mt),Ye.visible){for(let ae=0;ae<Me;ae++){for(let Wt of[0,2])Fe[ae*3+Wt]*=Math.exp(-ct*1.8),Ne[ae*3+Wt]+=(Fe[ae*3+Wt]+Math.sin(O*5+ae)*3)*ct;Fe[ae*3+1]=Math.max(-13,Fe[ae*3+1]-30*ct),Ne[ae*3+1]=Math.max(.2,Ne[ae*3+1]+Fe[ae*3+1]*ct)}Le.attributes.position.needsUpdate=!0}Ge&&Ct&&!pe&&(pe=!0,Et("WAY BACK","GONE!")),Ge&&Re&&!Ki.calm&&!fn&&(bt.visible=!0,(W>Lt||!Tt)&&(Tt<18&&xe(W),Tt++,Lt=W+(Tt<5?.1:.22)+Math.random()*.18))}else zt.length?(Gr=!1,we.set(Math.sin(O*.12)*7,(l||c||h||u?47:a?54:37)+Math.sin(O*.09)*2,l||c||h||u?106:a?124:76),un.copy(De(0,a?66:70,5))):(Gr=!1,we.set(Math.sin(O*.12)*16,31+Math.sin(O*.09)*3,62),un.copy(Fn));if(bt.visible){for(let Y=0;Y<_e;Y++){let mt=W-_[Y];if(mt>2.2||mt<-.05){fe[Y*3+1]=-999;continue}let Rt=Math.exp(-ct*1.5);for(let $t=0;$t<3;$t++)$e[Y*3+$t]*=Rt,fe[Y*3+$t]+=$e[Y*3+$t]*ct;$e[Y*3+1]-=9*ct;let Ct=Math.exp(-ct*(mt>1.2?2.6:.35));be[Y*3]*=Ct,be[Y*3+1]*=Ct,be[Y*3+2]*=Ct}k.attributes.position.needsUpdate=k.attributes.color.needsUpdate=!0}zt.length&&X(Gt?Math.min(W,Gt.secs):0,O),Vh(ct);for(let Y of At[1].m)Y.visible=!!fn;gd();{let Y=le=>Math.hypot(le.x-we.x,le.z-we.z),mt=le=>Math.atan2(le.y-we.y,Y(le)),Rt=le=>Math.atan2(le.x-we.x,we.z-le.z),Ct=s.fov*Je/2,$t=Math.atan(Math.tan(Ct)*Pn/xi),ue=0,Ge=0;if(Gt){let le=q.position,Zt=mt(le)-mt(un),Ie=Rt(le)-Rt(un),qt=Ct*gn*(fn?.86:.7),Ae=$t*(fn?.9:ee?.6:.72);ue=Tn(0,Zt-qt,Zt+qt),Ge=Ie>Ae?Ie-Ae:Ie<-Ae?Ie+Ae:0}let Re=(le,Zt)=>le+(Zt-le)*(1-Math.exp(-ct*(Math.abs(Zt)>Math.abs(le)?14:Gr?.5:2)));if(Mn=Re(Mn,ue),Gt){let le=mt(q.position)-mt(un),Zt=Ct*gn*.74;Mn=Tn(Mn,le-Zt,le+Zt)}Yn=Re(Yn,Ge);let ae=mt(un)+Mn,Wt=Rt(un)+Yn;kr.set(we.x+Math.sin(Wt)*Math.cos(ae)*100,we.y+Math.sin(ae)*100,we.z-Math.cos(Wt)*Math.cos(ae)*100)}s.position.copy(we),s.lookAt(kr),s.updateMatrixWorld();{let Y=Ct=>(nn.set(Ct,0,0).applyMatrix4(dt.matrixWorld).project(s).x+1)/2,mt=Y(-26)>Pt[0]&&Y(26)<Pt[1]||a,Rt=dt.material.color;Rt.setScalar(Tn(Rt.r+(mt?1:-1)*Math.max(ct,.016)*5,0,1))}e.render(n,s)},tour(y,W=0){let O=Tn(W-ce,0,.1);ce=W,et.value=W%1e3;for(let Rt of ht)Rt(O);q.visible=Bt.visible=jt.visible=Mt.visible=bt.visible=!1,v.value=1,xd();for(let Rt of At[1].m)Rt.visible=!0;let ct=Tn(y,0,1),Y=Zh(ct*ct*(3-2*ct)*.5+ct*.5);ee&&Y.E.sub(Y.A).multiplyScalar(1.08).add(Y.A);let mt=Y.A.clone().sub(Y.E).setY(0).normalize();we.copy(Y.E),un.copy(Y.A),at.setFromNormalAndCoplanarPoint(mt,we.clone().addScaledVector(mt,a?60:110)),s.fov=Math.min(84,_i*(ee?1.05:1.12)),s.clearViewOffset(),s.updateProjectionMatrix(),s.position.copy(we),s.lookAt(un),s.updateMatrixWorld(),dt.material.color.setScalar(1),e.render(n,s)},stop(){Jt.forEach(y=>y.geometry.dispose()),n.traverse(y=>{y.geometry?.dispose();for(let W of[].concat(y.material||[])){for(let O in W)W[O]?.isTexture&&W[O].dispose();W.dispose()}}),e.dispose()}};return Ki}return bd(zx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
