var Park3D=(()=>{var Ac=Object.defineProperty;var qd=Object.getOwnPropertyDescriptor;var Yd=Object.getOwnPropertyNames;var Zd=Object.prototype.hasOwnProperty;var Jd=(i,t)=>{for(var e in t)Ac(i,e,{get:t[e],enumerable:!0})},$d=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Yd(t))!Zd.call(i,s)&&s!==e&&Ac(i,s,{get:()=>t[s],enumerable:!(n=qd(t,s))||n.enumerable});return i};var Kd=i=>$d(Ac({},"__esModule",{value:!0}),i);var d_={};Jd(d_,{stadium:()=>f_});var rf=0,fh=1,of=2;var Wo=1,af=2,Hr=3,Is=0,wn=1,Ne=2,$s=0,Ps=1,wi=2,dh=3,ph=4,lf=5;var Ks=100,cf=101,hf=102,uf=103,ff=104,df=200,pf=201,mf=202,gf=203,mh=204,gh=205,xf=206,_f=207,yf=208,Mf=209,vf=210,Sf=211,bf=212,Tf=213,wf=214,Xa=0,qa=1,Ya=2,Er=3,Za=4,Ja=5,$a=6,Ka=7,xh=0,Af=1,Ef=2,Ki=0,_h=1,yh=2,Mh=3,Xo=4,vh=5,Sh=6,bh=7;var Th=300,xs=301,Ls=302,qo=303,Yo=304,Cn=1e3,Wi=1001,Qa=1002,Dn=1003,wl=1004;var wh=1005;var ri=1006,Rf=1007;var Qs=1008;var ui=1009,Ah=1010,Eh=1011,Wr=1012,Al=1013,Oi=1014,li=1015,Bi=1016,El=1017,Rl=1018,js=1020,Rh=35902,Ch=35899,Ih=1021,Ph=1022,zi=1023,Yi=1026,Qi=1027,Cl=1028,Il=1029,Ds=1030,Pl=1031;var Ll=1033,Zo=33776,Jo=33777,$o=33778,Ko=33779,Dl=35840,Nl=35841,Ul=35842,Fl=35843,Ol=36196,Bl=37492,zl=37496,kl=37488,Gl=37489,Qo=37490,Vl=37491,Hl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,Jl=37814,$l=37815,Kl=37816,Ql=37817,jl=37818,tc=37819,ec=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,jo=36285,lc=36286;var uo=2300,ja=2301,Ha=2302,eh=2303,nh=2400,ih=2401,sh=2402;var Cf=3200;var cc=0,If=1,ki="",qn="srgb",fo="srgb-linear",po="linear",pn="srgb";var Wa=7680;var Pf=519,Lf=512,Df=513,Nf=514,Lh=515,Uf=516,Ff=517,Dh=518,Nh=519,Uh=35044,ta=35048;var Fh="300 es",bi=2e3,Rr=2001;function Qd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var jd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jd.Float16Array=Float16Array);function tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=mo("canvas");return i.style.display="block",i}var yu={},Cr=null;function go(...i){let t="THREE."+i.shift();Cr?Cr("log",t,...i):console.log(t,...i)}function Bf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=Bf(i);let t="THREE."+i.shift();if(Cr)Cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ge(...i){i=Bf(i);let t="THREE."+i.shift();if(Cr)Cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xi(...i){let t=i.join(" ");t in yu||(yu[t]=!0,Xe(...i))}function zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var kf={[Xa]:Xa,[Ya]:$a,[Za]:Za,[Er]:Ja,[qa]:qa,[$a]:Ya,[Ka]:Ka,[Ja]:Er},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,tl=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function ep(i,t){return(i%t+t)%t}function Rc(i,t,e){return(1-e)*i+e*t}function hc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var me=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=sn(this.x,t.x,e.x),this.y=sn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=sn(this.x,t,e),this.y=sn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],b=r[o+3];if(f!==b||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*b;m<0&&(u=-u,d=-d,p=-p,b=-b,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),R=Math.sin(_);g=Math.sin(g*_)/R,a=Math.sin(a*_)/R,l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+b*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+b*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},at=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=sn(this.x,t.x,e.x),this.y=sn(this.y,t.y,e.y),this.z=sn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=sn(this.x,t,e),this.y=sn(this.y,t,e),this.z=sn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new at,Mu=new Yn,Ye=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],b=s[0],m=s[3],g=s[6],_=s[1],R=s[4],v=s[7],D=s[2],E=s[5],x=s[8];return r[0]=o*b+a*_+l*D,r[3]=o*m+a*R+l*E,r[6]=o*g+a*v+l*x,r[1]=c*b+h*_+f*D,r[4]=c*m+h*R+f*E,r[7]=c*g+h*v+f*x,r[2]=u*b+d*_+p*D,r[5]=u*m+d*R+p*E,r[8]=u*g+d*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return t[0]=f*b,t[1]=(s*c-h*n)*b,t[2]=(a*n-s*o)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=d*b,t[7]=(n*l-c*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(t,e)),this}rotate(t){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-t)),this}translate(t,e){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new Ye,vu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){let i={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pn&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pn&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fo]:{primaries:t,whitePoint:n,transfer:po,toXYZ:vu,fromXYZ:Su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:n,transfer:pn,toXYZ:vu,fromXYZ:Su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),i}var rn=np();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=mo("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(us(e[n]/255)*255):e[n]=us(e[n]);return{data:e,width:t.width,height:t.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ip=0,Ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pc(s[o].image)):r.push(Pc(s[o]))}else r=Pc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var sp=0,Lc=new at,oi=class i extends Zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wi,s=Wi,r=ri,o=Qs,a=zi,l=ui,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ns(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cn:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cn:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Th;oi.DEFAULT_ANISOTROPY=1;var bn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=sn(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,v=(d+1)/2,D=(g+1)/2,E=(h+u)/4,x=(f+b)/4,A=(p+m)/4;return R>v&&R>D?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=E/n,r=x/n):v>D?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=A/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=x/r,s=A/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-b)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=sn(this.x,t.x,e.x),this.y=sn(this.y,t.y,e.y),this.z=sn(this.z,t.z,e.z),this.w=sn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=sn(this.x,t,e),this.y=sn(this.y,t,e),this.z=sn(this.z,t,e),this.w=sn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new bn(0,0,t,e),this.scissorTest=!1,this.viewport=new bn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new oi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xo=class extends oi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends oi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,b,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,b,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,b=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-b*c,e[9]=-a*l,e[2]=b-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,b=c*f;e[0]=u+b*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=b+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,b=c*f;e[0]=u-b*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=b-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,b=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+b,e[1]=l*f,e[5]=b*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,b=a*c;e[0]=l*h,e[4]=b-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-b*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,b=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+b,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rp,t,op)}lookAt(t,e,n){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),_s.crossVectors(n,di),_s.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),_s.crossVectors(n,di)),_s.normalize(),ha.crossVectors(di,_s),s[0]=_s.x,s[4]=ha.x,s[8]=di.x,s[1]=_s.y,s[5]=ha.y,s[9]=di.y,s[2]=_s.z,s[6]=ha.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],b=n[6],m=n[10],g=n[14],_=n[3],R=n[7],v=n[11],D=n[15],E=s[0],x=s[4],A=s[8],j=s[12],F=s[1],st=s[5],xt=s[9],ft=s[13],It=s[2],dt=s[6],wt=s[10],_t=s[14],Vt=s[3],et=s[7],I=s[11],O=s[15];return r[0]=o*E+a*F+l*It+c*Vt,r[4]=o*x+a*st+l*dt+c*et,r[8]=o*A+a*xt+l*wt+c*I,r[12]=o*j+a*ft+l*_t+c*O,r[1]=h*E+f*F+u*It+d*Vt,r[5]=h*x+f*st+u*dt+d*et,r[9]=h*A+f*xt+u*wt+d*I,r[13]=h*j+f*ft+u*_t+d*O,r[2]=p*E+b*F+m*It+g*Vt,r[6]=p*x+b*st+m*dt+g*et,r[10]=p*A+b*xt+m*wt+g*I,r[14]=p*j+b*ft+m*_t+g*O,r[3]=_*E+R*F+v*It+D*Vt,r[7]=_*x+R*st+v*dt+D*et,r[11]=_*A+R*xt+v*wt+D*I,r[15]=_*j+R*ft+v*_t+D*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],b=t[7],m=t[11],g=t[15],_=l*d-c*u,R=a*d-c*f,v=a*u-l*f,D=o*d-c*h,E=o*u-l*h,x=o*f-a*h;return e*(b*_-m*R+g*v)-n*(p*_-m*D+g*E)+s*(p*R-b*D+g*x)-r*(p*v-b*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],b=t[13],m=t[14],g=t[15],_=e*a-n*o,R=e*l-s*o,v=e*c-r*o,D=n*l-s*a,E=n*c-r*a,x=s*c-r*l,A=h*b-f*p,j=h*m-u*p,F=h*g-d*p,st=f*m-u*b,xt=f*g-d*b,ft=u*g-d*m,It=_*ft-R*xt+v*st+D*F-E*j+x*A;if(It===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let dt=1/It;return t[0]=(a*ft-l*xt+c*st)*dt,t[1]=(s*xt-n*ft-r*st)*dt,t[2]=(b*x-m*E+g*D)*dt,t[3]=(u*E-f*x-d*D)*dt,t[4]=(l*F-o*ft-c*j)*dt,t[5]=(e*ft-s*F+r*j)*dt,t[6]=(m*v-p*x-g*R)*dt,t[7]=(h*x-u*v+d*R)*dt,t[8]=(o*xt-a*F+c*A)*dt,t[9]=(n*F-e*xt-r*A)*dt,t[10]=(p*E-b*v+g*_)*dt,t[11]=(f*v-h*E-d*_)*dt,t[12]=(a*j-o*st-l*A)*dt,t[13]=(e*st-n*j+s*A)*dt,t[14]=(b*R-p*D-m*_)*dt,t[15]=(h*D-f*R+u*_)*dt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,b=o*h,m=o*f,g=a*f,_=l*c,R=l*h,v=l*f,D=n.x,E=n.y,x=n.z;return s[0]=(1-(b+g))*D,s[1]=(d+v)*D,s[2]=(p-R)*D,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(u+g))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(p+R)*x,s[9]=(m-_)*x,s[10]=(1-(u+b))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=cr.set(s[0],s[1],s[2]).length(),a=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,h=1/a,f=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=f,Pi.elements[9]*=f,Pi.elements[10]*=f,e.setFromRotationMatrix(Pi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=bi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,b;if(l)p=r/(o-r),b=o*r/(o-r);else if(a===bi)p=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Rr)p=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,b;if(l)p=1/(o-r),b=o/(o-r);else if(a===bi)p=-2/(o-r),b=-(o+r)/(o-r);else if(a===Rr)p=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},cr=new at,Pi=new qe,rp=new at(0,0,0),op=new at(1,1,1),_s=new at,ha=new at,di=new at,bu=new qe,Tu=new Yn,Ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ap=0,wu=new at,hr=new Yn,os=new qe,ua=new at,jr=new at,lp=new at,cp=new Yn,Au=new at(1,0,0),Eu=new at(0,1,0),Ru=new at(0,0,1),Cu={type:"added"},hp={type:"removed"},ur={type:"childadded",child:null},Dc={type:"childremoved",child:null},Nc=!0,Uc=!0,zn=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new at,e=new Ui,n=new Yn,s=new at(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ye}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Nc,this.matrixWorldAutoUpdate=Uc,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Eu,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Eu,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ua.copy(t):ua.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(jr,ua,this.up):os.lookAt(ua,jr,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(os),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),ur.child=t,this.dispatchEvent(ur),ur.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hp),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc=t}};zn.DEFAULT_UP=new at(0,1,0);var Un=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},up={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(up)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ze=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,rn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=rn.workingColorSpace){return this.r=t,this.g=e,this.b=n,rn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=rn.workingColorSpace){if(t=ep(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fc(o,r,t+1/3),this.g=Fc(o,r,t),this.b=Fc(o,r,t-1/3)}return rn.colorSpaceToWorking(this,s),this}setStyle(t,e=qn){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qn){let n=Hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return rn.workingToColorSpace(Qn.copy(this),t),Math.round(sn(Qn.r*255,0,255))*65536+Math.round(sn(Qn.g*255,0,255))*256+Math.round(sn(Qn.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=rn.workingColorSpace){rn.workingToColorSpace(Qn.copy(this),e);let n=Qn.r,s=Qn.g,r=Qn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=rn.workingColorSpace){return rn.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t=qn){rn.workingToColorSpace(Qn.copy(this),t);let e=Qn.r,n=Qn.g,s=Qn.b;return t!==qn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(ks),Li.s===0&&(Li.h=ks.h),ks.s===0&&(ks.h=Li.h);let n=Rc(Li.h,ks.h,e),s=Rc(Li.s,ks.s,e),r=Rc(Li.l,ks.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new ze;ze.NAMES=Hf;var Lr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yo=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new at,as=new at,Oc=new at,ls=new at,fr=new at,dr=new at,Iu=new at,Bc=new at,zc=new at,kc=new at,Gc=new bn,Vc=new bn,Hc=new bn,Dr=class i{constructor(t=new at,e=new at,n=new at){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Di.subVectors(t,e),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Di.subVectors(s,e),as.subVectors(n,e),Oc.subVectors(t,e);let o=Di.dot(Di),a=Di.dot(as),l=Di.dot(Oc),c=as.dot(as),h=as.dot(Oc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(o,ls.y),l.addScaledVector(a,ls.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gc.setScalar(0),Vc.setScalar(0),Hc.setScalar(0),Gc.fromBufferAttribute(t,e),Vc.fromBufferAttribute(t,n),Hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(Vc,r.y),o.addScaledVector(Hc,r.z),o}static isFrontFacing(t,e,n,s){return Di.subVectors(n,e),as.subVectors(t,e),Di.cross(as).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Di.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,n),dr.subVectors(r,n),Bc.subVectors(t,n);let l=fr.dot(Bc),c=dr.dot(Bc);if(l<=0&&c<=0)return e.copy(n);zc.subVectors(t,s);let h=fr.dot(zc),f=dr.dot(zc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(fr,o);kc.subVectors(t,r);let d=fr.dot(kc),p=dr.dot(kc);if(p>=0&&d<=p)return e.copy(r);let b=d*c-l*p;if(b<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(dr,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Iu.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Iu,a);let g=1/(m+b+u);return o=b*g,a=u*g,e.copy(n).addScaledVector(fr,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new at(1/0,1/0,1/0),e=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(to),da.subVectors(this.max,to),pr.subVectors(t.a,to),mr.subVectors(t.b,to),gr.subVectors(t.c,to),!Wc(fp,pr,mr,gr,da)))return!1;ys.subVectors(mr,pr),Ms.subVectors(gr,mr),Gs.subVectors(pr,gr);let e=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-Gs.z,Gs.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,Gs.z,0,-Gs.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-Gs.y,Gs.x,0];return Wc(e,pr,mr,gr,da)?(pa.crossVectors(ys,Ms),e=[pa.x,pa.y,pa.z],Wc(e,pr,mr,gr,da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new at,new at,new at,new at,new at,new at,new at,new at],Ni=new at,fa=new xi,pr=new at,mr=new at,gr=new at,ys=new at,Ms=new at,Gs=new at,to=new at,da=new at,pa=new at,Vs=new at,fp=[1,0,0,0,1,0,0,0,1];function Wc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vs.fromArray(i,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=t.dot(Vs),c=e.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bn=new at,ma=new me,dp=0,Sn=class extends Zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix3(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vf(t,this.array)}};var Nr=class extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ur=class extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},pp=new xi,eo=new at,Xc=new at,fs=class{constructor(t=new at,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eo.subVectors(t,this.center);let e=eo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(eo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eo.copy(t.center).add(Xc)),this.expandByPoint(eo.copy(t.center).sub(Xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mp=0,Si=new qe,qc=new zn,xr=new at,pi=new xi,no=new xi,Vi=new at,ga=new at,xa=new at,un=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qd(t)?Ur:Nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return qc.lookAt(t),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(ga.addVectors(this.boundingBox.min,pi.min),xa.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(ga),this.boundingBox.expandByPoint(xa)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(t){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(ga.addVectors(pi.min,no.min),xa.addVectors(pi.max,no.max),pi.expandByPoint(ga),pi.expandByPoint(xa)):(pi.expandByPoint(no.min),pi.expandByPoint(no.max))}pi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Vi.fromBufferAttribute(a,c),l&&(xr.fromBufferAttribute(t,c),Vi.add(xr)),s=Math.max(s,n.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let j=0;j<n.count;j++)a[j]=new at,l[j]=new at;let h=new at,f=new at,u=new at,d=new me,p=new me,b=new me,m=new at,g=new at;function _(j,F,st){c[j]=c[F]=c[st]=1,h.fromBufferAttribute(n,j),f.fromBufferAttribute(n,F),u.fromBufferAttribute(n,st),d.fromBufferAttribute(r,j),p.fromBufferAttribute(r,F),b.fromBufferAttribute(r,st),f.sub(h),u.sub(h),p.sub(d),b.sub(d);let xt=1/(p.x*b.y-b.x*p.y);isFinite(xt)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(u,-p.y).multiplyScalar(xt),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-b.x).multiplyScalar(xt),a[j].add(m),a[F].add(m),a[st].add(m),l[j].add(g),l[F].add(g),l[st].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let j=0,F=R.length;j<F;++j){let st=R[j],xt=st.start,ft=st.count;for(let It=xt,dt=Math.min(t.count,xt+ft);It<dt;It+=3)_(t.getX(It+0),t.getX(It+1),t.getX(It+2))}let v=new at,D=new at,E=new at,x=new at;function A(j){E.fromBufferAttribute(s,j),x.copy(E);let F=a[j];v.copy(F),v.sub(E.multiplyScalar(E.dot(F))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),D.crossVectors(x,F);let xt=D.dot(l[j])<0?-1:1;o.setXYZW(j,v.x,v.y,v.z,xt)}for(let j=0,F=n.count;j<F;++j)c[j]&&A(j);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new at,r=new at,o=new at,a=new at,l=new at,c=new at,h=new at,f=new at;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),b=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vi.fromBufferAttribute(t,e),Vi.normalize(),t.setXYZ(e,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?d=l[b]*a.data.stride+a.offset:d=l[b]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Sn(u,h,f)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=Ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ns()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ii=new at,Fr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?uc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vf(t,this.data.array)}},Yc=new at,gp=new at,xp=new Ye,mi=class{constructor(t=new at(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yc.subVectors(n,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xp.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_p=0,Ji=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Ps,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ss=class extends Ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_r,io=new at,yr=new at,Mr=new at,vr=new me,so=new me,Wf=new qe,_a=new at,ro=new at,ya=new at,Lu=new me,Zc=new me,Du=new me,Xs=class extends zn{constructor(t=new Ss){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mo(e,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Fr(n,3,0,!1)),_r.setAttribute("uv",new Fr(n,2,3,!1))}this.geometry=_r,this.material=t,this.center=new me(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yr.setFromMatrixScale(this.matrixWorld),Wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yr.multiplyScalar(-Mr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ma(_a.set(-.5,-.5,0),Mr,o,yr,s,r),Ma(ro.set(.5,-.5,0),Mr,o,yr,s,r),Ma(ya.set(.5,.5,0),Mr,o,yr,s,r),Lu.set(0,0),Zc.set(1,0),Du.set(1,1);let a=t.ray.intersectTriangle(_a,ro,ya,!1,io);if(a===null&&(Ma(ro.set(-.5,.5,0),Mr,o,yr,s,r),Zc.set(0,1),a=t.ray.intersectTriangle(_a,ya,ro,!1,io),a===null))return;let l=t.ray.origin.distanceTo(io);l<t.near||l>t.far||e.push({distance:l,point:io.clone(),uv:Dr.getInterpolation(io,_a,ro,ya,Lu,Zc,Du,new me),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ma(i,t,e,n,s,r){vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(so.x=r*vr.x-s*vr.y,so.y=s*vr.x+r*vr.y):so.copy(vr),i.copy(t),i.x+=so.x,i.y+=so.y,i.applyMatrix4(Wf)}var hs=new at,Jc=new at,va=new at,Sa=new at,vo=class{constructor(t=new at,e=new at(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jc.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),Sa.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(va),a=Sa.dot(this.direction),l=-Sa.dot(va),c=Sa.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let b=1/h;f*=b,u*=b,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jc).addScaledVector(va,u),d}intersectSphere(t,e){if(t.radius<0)return null;hs.subVectors(t.center,this.origin);let n=hs.dot(this.direction),s=hs.dot(hs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,b=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,R=n.z-o.z,v=Math.abs(l),D=Math.abs(c),E=Math.abs(h),x,A,j,F,st,xt,ft,It,dt,wt,_t,Vt;if(v>=D&&v>=E?(j=l,xt=f,dt=p,Vt=g,l>=0?(x=c,A=h,F=u,st=d,ft=b,It=m,wt=_,_t=R):(x=h,A=c,F=d,st=u,ft=m,It=b,wt=R,_t=_)):D>=E?(j=c,xt=u,dt=b,Vt=_,c>=0?(x=h,A=l,F=d,st=f,ft=m,It=p,wt=R,_t=g):(x=l,A=h,F=f,st=d,ft=p,It=m,wt=g,_t=R)):(j=h,xt=d,dt=m,Vt=R,h>=0?(x=l,A=c,F=f,st=u,ft=p,It=b,wt=g,_t=_):(x=c,A=l,F=u,st=f,ft=b,It=p,wt=_,_t=g)),j===0)return null;let et=x/j,I=A/j,O=1/j,q=F-et*xt,Q=st-I*xt,G=ft-et*dt,T=It-I*dt,P=wt-et*Vt,w=_t-I*Vt,U=P*T-w*G,V=q*w-Q*P,pt=G*Q-T*q;if(s){if(U<0||V<0||pt<0)return null}else if((U<0||V<0||pt<0)&&(U>0||V>0||pt>0))return null;let ht=U+V+pt;if(ht===0)return null;let rt=O*(U*xt+V*dt+pt*Vt);return(ht>0?rt<0:rt>0)?null:this.at(rt/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nu=new qe,Hs=new vo,ba=new fs,Uu=new at,Ta=new at,wa=new at,Aa=new at,Fu=new at,Ou=new at,Bu=new at,Ea=new me,Ra=new me,Ca=new me,$c=new bn,Ia=new bn,zu=new at,Pa=new at,Ue=class extends zn{constructor(t=new un,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ia.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&($c.fromBufferAttribute(o[c],e),a?Ia.addScaledVector($c,f):Ia.addScaledVector($c.sub(n),f))}n.add(Ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(ba.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(ba,Uu)===null||Hs.origin.distanceToSquared(Uu)>(t.far-t.near)**2))&&(Nu.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),R=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,D=R;v<D;v+=3){let E=a.getX(v),x=a.getX(v+1),A=a.getX(v+2);s=La(this,g,t,n,c,h,f,E,x,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let _=a.getX(m),R=a.getX(m+1),v=a.getX(m+2);s=La(this,o,t,n,c,h,f,_,R,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),R=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,D=R;v<D;v+=3){let E=v,x=v+1,A=v+2;s=La(this,g,t,n,c,h,f,E,x,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let _=m,R=m+1,v=m+2;s=La(this,o,t,n,c,h,f,_,R,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function yp(i,t,e,n,s,r,o,a){let l;if(t.side===wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Is,a),l===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:i}}function La(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ta),i.getVertexAttribute("position",l,wa),i.getVertexAttribute("position",c,Aa);let h=yp(i,t,e,n,Ta,wa,Aa,zu);if(h){let f=new at;Dr.getBarycoord(zu,Ta,wa,Aa,f),s&&(i.getVertexAttribute("uv",a,Ea),i.getVertexAttribute("uv",l,Ra),i.getVertexAttribute("uv",c,Ca),h.uv=new me().addScaledVector(Ea,f.x).addScaledVector(Ra,f.y).addScaledVector(Ca,f.z)),r&&(i.getVertexAttribute("uv1",a,Ea),i.getVertexAttribute("uv1",l,Ra),i.getVertexAttribute("uv1",c,Ca),h.uv1=new me().addScaledVector(Ea,f.x).addScaledVector(Ra,f.y).addScaledVector(Ca,f.z)),o&&(i.getVertexAttribute("normal",a,Fu),i.getVertexAttribute("normal",l,Ou),i.getVertexAttribute("normal",c,Bu),h.normal=new at().addScaledVector(Fu,f.x).addScaledVector(Ou,f.y).addScaledVector(Bu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new at,materialIndex:0};Dr.getNormal(Ta,wa,Aa,u.normal),h.face=u,h.barycoord=f}return h}var So=class extends oi{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Dn,h=Dn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends Sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new qe,ku=new qe,Da=[],Gu=new xi,Mp=new qe,oo=new Ue,ao=new fs,ai=class extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Gu.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),ao.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),t.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),ku.multiplyMatrices(n,Sr),oo.matrixWorld=ku,oo.raycast(t,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=r,l.object=this,e.push(l)}Da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new So(new Float32Array(s*this.count),s,this.count,Cl,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new fs,vp=new me(.5,.5),Na=new at,bs=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],b=r[9],m=r[10],g=r[11],_=r[12],R=r[13],v=r[14],D=r[15];if(s[0].setComponents(c-o,d-h,g-p,D-_).normalize(),s[1].setComponents(c+o,d+h,g+p,D+_).normalize(),s[2].setComponents(c+a,d+f,g+b,D+R).normalize(),s[3].setComponents(c-a,d-f,g-b,D-R).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,d-u,g-m,D-v).normalize();else if(s[4].setComponents(c-l,d-u,g-m,D-v).normalize(),e===bi)s[5].setComponents(c+l,d+u,g+m,D+v).normalize();else if(e===Rr)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);let e=vp.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vu=new qe,sl=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(Vu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $i=class extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hu=new qe,rh=new vo,Ua=new fs,Fa=new at,ds=class extends zn{constructor(t=new un,e=new $i){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;Hu.copy(s).invert(),rh.copy(t.ray).applyMatrix4(Hu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,b=d;p<b;p++){let m=c.getX(p);Fa.fromBufferAttribute(f,m),Wu(Fa,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,b=d;p<b;p++)Fa.fromBufferAttribute(f,p),Wu(Fa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wu(i,t,e,n,s,r,o){let a=rh.distanceSqToPoint(i);if(a<e){let l=new at;rh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var bo=class extends oi{constructor(t=[],e=xs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Br=class extends oi{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends oi{constructor(t,e,n=Oi,s,r,o,a=Dn,l=Dn,c,h=Yi,f=1){if(h!==Yi&&h!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},To=class extends ps{constructor(t,e=Oi,n=xs,s,r,o=Dn,a=Dn,l,c=Yi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wo=class extends oi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ln=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2));function p(b,m,g,_,R,v,D,E,x,A,j){let F=v/x,st=D/A,xt=v/2,ft=D/2,It=E/2,dt=x+1,wt=A+1,_t=0,Vt=0,et=new at;for(let I=0;I<wt;I++){let O=I*st-ft;for(let q=0;q<dt;q++){let Q=q*F-xt;et[b]=Q*_,et[m]=O*R,et[g]=It,c.push(et.x,et.y,et.z),et[b]=0,et[m]=0,et[g]=E>0?1:-1,h.push(et.x,et.y,et.z),f.push(q/x),f.push(1-I/A),_t+=1}}for(let I=0;I<A;I++)for(let O=0;O<x;O++){let q=u+O+dt*I,Q=u+O+dt*(I+1),G=u+(O+1)+dt*(I+1),T=u+(O+1)+dt*I;l.push(q,Q,T),l.push(Q,G,T),Vt+=6}a.addGroup(d,Vt,j),d+=Vt,u+=_t}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ts=class i extends un{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,b=s+1,m=new at,g=new at;for(let _=0;_<=p;_++){let R=0,v=0,D=0,E=0;if(_<=n){let j=_/n,F=j*Math.PI/2;v=-h-t*Math.cos(F),D=t*Math.sin(F),E=-t*Math.cos(F),R=j*f}else if(_<=n+r){let j=(_-n)/r;v=-h+j*e,D=t,E=0,R=f+j*u}else{let j=(_-n-r)/n,F=j*Math.PI/2;v=h+t*Math.sin(F),D=t*Math.cos(F),E=t*Math.sin(F),R=f+u+j*f}let x=Math.max(0,Math.min(1,R/d)),A=0;_===0?A=-.5/s:_===p&&(A=.5/s);for(let j=0;j<=s;j++){let F=j/s,st=F*Math.PI*2,xt=Math.sin(st),ft=Math.cos(st);g.x=-D*ft,g.y=v,g.z=D*xt,a.push(g.x,g.y,g.z),m.set(-D*ft,E,D*xt),m.normalize(),l.push(m.x,m.y,m.z),c.push(F+A,x)}if(_>0){let j=(_-1)*b;for(let F=0;F<s;F++){let st=j+F,xt=j+F+1,ft=_*b+F,It=_*b+F+1;o.push(st,xt,ft),o.push(xt,It,ft)}}}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ms=class i extends un{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new at,h=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ke=class i extends un{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,b=[],m=n/2,g=0;_(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(d,2));function _(){let v=new at,D=new at,E=0,x=(e-t)/n;for(let A=0;A<=r;A++){let j=[],F=A/r,st=F*(e-t)+t;for(let xt=0;xt<=s;xt++){let ft=xt/s,It=ft*l+a,dt=Math.sin(It),wt=Math.cos(It);D.x=st*dt,D.y=-F*n+m,D.z=st*wt,f.push(D.x,D.y,D.z),v.set(dt,x,wt).normalize(),u.push(v.x,v.y,v.z),d.push(ft,1-F),j.push(p++)}b.push(j)}for(let A=0;A<s;A++)for(let j=0;j<r;j++){let F=b[j][A],st=b[j+1][A],xt=b[j+1][A+1],ft=b[j][A+1];(t>0||j!==0)&&(h.push(F,st,ft),E+=3),(e>0||j!==r-1)&&(h.push(st,xt,ft),E+=3)}c.addGroup(g,E,0),g+=E}function R(v){let D=p,E=new me,x=new at,A=0,j=v===!0?t:e,F=v===!0?1:-1;for(let xt=1;xt<=s;xt++)f.push(0,m*F,0),u.push(0,F,0),d.push(.5,.5),p++;let st=p;for(let xt=0;xt<=s;xt++){let It=xt/s*l+a,dt=Math.cos(It),wt=Math.sin(It);x.x=j*wt,x.y=m*F,x.z=j*dt,f.push(x.x,x.y,x.z),u.push(0,F,0),E.x=dt*.5+.5,E.y=wt*.5*F+.5,d.push(E.x,E.y),p++}for(let xt=0;xt<s;xt++){let ft=D+xt,It=st+xt;v===!0?h.push(It,It+1,ft):h.push(It+1,It,ft),A+=3}c.addGroup(g,A,v===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qs=class i extends ke{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ao=class i extends un{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let R=new at,v=new at,D=new at;for(let E=0;E<e.length;E+=3)d(e[E+0],R),d(e[E+1],v),d(e[E+2],D),l(R,v,D,_)}function l(_,R,v,D){let E=D+1,x=[];for(let A=0;A<=E;A++){x[A]=[];let j=_.clone().lerp(v,A/E),F=R.clone().lerp(v,A/E),st=E-A;for(let xt=0;xt<=st;xt++)xt===0&&A===E?x[A][xt]=j:x[A][xt]=j.clone().lerp(F,xt/st)}for(let A=0;A<E;A++)for(let j=0;j<2*(E-A)-1;j++){let F=Math.floor(j/2);j%2===0?(u(x[A][F+1]),u(x[A+1][F]),u(x[A][F])):(u(x[A][F+1]),u(x[A+1][F+1]),u(x[A+1][F]))}}function c(_){let R=new at;for(let v=0;v<r.length;v+=3)R.x=r[v+0],R.y=r[v+1],R.z=r[v+2],R.normalize().multiplyScalar(_),r[v+0]=R.x,r[v+1]=R.y,r[v+2]=R.z}function h(){let _=new at;for(let R=0;R<r.length;R+=3){_.x=r[R+0],_.y=r[R+1],_.z=r[R+2];let v=m(_)/2/Math.PI+.5,D=g(_)/Math.PI+.5;o.push(v,1-D)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let R=o[_+0],v=o[_+2],D=o[_+4],E=Math.max(R,v,D),x=Math.min(R,v,D);E>.9&&x<.1&&(R<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),D<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,R){let v=_*3;R.x=t[v+0],R.y=t[v+1],R.z=t[v+2]}function p(){let _=new at,R=new at,v=new at,D=new at,E=new me,x=new me,A=new me;for(let j=0,F=0;j<r.length;j+=9,F+=6){_.set(r[j+0],r[j+1],r[j+2]),R.set(r[j+3],r[j+4],r[j+5]),v.set(r[j+6],r[j+7],r[j+8]),E.set(o[F+0],o[F+1]),x.set(o[F+2],o[F+3]),A.set(o[F+4],o[F+5]),D.copy(_).add(R).add(v).divideScalar(3);let st=m(D);b(E,F+0,_,st),b(x,F+2,R,st),b(A,F+4,v,st)}}function b(_,R,v,D){D<0&&_.x===1&&(o[R]=_.x-1),v.x===0&&v.z===0&&(o[R]=D/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Fi=class i extends Ao{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var _i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new me:new at);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new at,s=[],r=[],o=[],a=new at,l=new qe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new at)}r[0]=new at,o[0]=new at;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(sn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(sn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zr=class extends _i{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new me){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rl=class extends zr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xu=new at,qu=new at,Kc=new Oh,Qc=new Oh,jc=new Oh,gs=class extends _i{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new at){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qu.subVectors(s[0],s[1]).add(s[0]),c=qu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),Kc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,b,m),Qc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,b,m),jc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Qc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),jc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Kc.calc(l),Qc.calc(l),jc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Sp(i,t){let e=1-i;return e*e*t}function bp(i,t){return 2*(1-i)*i*t}function Tp(i,t){return i*i*t}function co(i,t,e,n){return Sp(i,t)+bp(i,e)+Tp(i,n)}function wp(i,t){let e=1-i;return e*e*e*t}function Ap(i,t){let e=1-i;return 3*e*e*i*t}function Ep(i,t){return 3*(1-i)*i*i*t}function Rp(i,t){return i*i*i*t}function ho(i,t,e,n,s){return wp(i,t)+Ap(i,e)+Ep(i,n)+Rp(i,s)}var Eo=class extends _i{constructor(t=new me,e=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new me){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ho(t,s.x,r.x,o.x,a.x),ho(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends _i{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ho(t,s.x,r.x,o.x,a.x),ho(t,s.y,r.y,o.y,a.y),ho(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends _i{constructor(t=new me,e=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new me){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new me){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends _i{constructor(t=new at,e=new at){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends _i{constructor(t=new me,e=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new me){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(co(t,s.x,r.x,o.x),co(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends _i{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(co(t,s.x,r.x,o.x),co(t,s.y,r.y,o.y),co(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new me){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Yu(a,l.x,c.x,h.x,f.x),Yu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new me().fromArray(s))}return this}},ll=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:gs,CubicBezierCurve:Eo,CubicBezierCurve3:ol,EllipseCurve:zr,LineCurve:Ro,LineCurve3:al,QuadraticBezierCurve:Co,QuadraticBezierCurve3:Io,SplineCurve:Po}),cl=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ll[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ll[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Lo=class extends cl{constructor(t){super(),this.type="Path",this.currentPoint=new me,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ro(this.currentPoint.clone(),new me(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Co(this.currentPoint.clone(),new me(t,e),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Eo(this.currentPoint.clone(),new me(t,e),new me(n,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Po(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new zr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ws=class extends Lo{constructor(t){super(t),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Lo().fromJSON(s))}return this}};function Cp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Np(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Do(r,o,e,a,l,c,0),o}function Xf(i,t,e,n,s){let r;if(s===Xp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Zu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Zu(o/n|0,i[o],i[o+1],r);return r&&kr(r,r.next)&&(Uo(r),r=r.next),r}function Ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(kr(e,e.next)||Ln(e.prev,e,e.next)===0)){if(Uo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Do(i,t,e,n,s,r,o){if(!i)return;!o&&r&&zp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Pp(i,n,s,r):Ip(i)){t.push(l.i,i.i,c.i),Uo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Lp(Ys(i),t),Do(i,t,e,n,s,r,2)):o===2&&Dp(i,t,e,n,s,r):Do(Ys(i),t,e,n,s,r,1);break}}}function Ip(i){let t=i.prev,e=i,n=i.next;if(Ln(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&lo(s,a,r,l,o,c,p.x,p.y)&&Ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Pp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ln(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),b=Math.max(a,l,c),m=Math.max(h,f,u),g=oh(d,p,t,e,n),_=oh(b,m,t,e,n),R=i.prevZ,v=i.nextZ;for(;R&&R.z>=g&&v&&v.z<=_;){if(R.x>=d&&R.x<=b&&R.y>=p&&R.y<=m&&R!==s&&R!==o&&lo(a,h,l,f,c,u,R.x,R.y)&&Ln(R.prev,R,R.next)>=0||(R=R.prevZ,v.x>=d&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&lo(a,h,l,f,c,u,v.x,v.y)&&Ln(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;R&&R.z>=g;){if(R.x>=d&&R.x<=b&&R.y>=p&&R.y<=m&&R!==s&&R!==o&&lo(a,h,l,f,c,u,R.x,R.y)&&Ln(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&lo(a,h,l,f,c,u,v.x,v.y)&&Ln(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Lp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!kr(n,s)&&Yf(n,e,e.next,s)&&No(n,s)&&No(s,n)&&(t.push(n.i,e.i,s.i),Uo(e),Uo(e.next),e=i=s),e=e.next}while(e!==i);return Ys(e)}function Dp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vp(o,a)){let l=Zf(o,a);o=Ys(o,o.next),l=Ys(l,l.next),Do(o,t,e,n,s,r,0),Do(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Np(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Xf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Gp(c))}s.sort(Up);for(let r=0;r<s.length;r++)e=Fp(s[r],e);return e}function Up(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fp(i,t){let e=Op(i,t);if(!e)return t;let n=Zf(e,i);return Ys(n,n.next),Ys(e,e.next)}function Op(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(kr(i,e))return e;do{if(kr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&qf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);No(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Bp(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Bp(i,t){return Ln(i.prev,i,t.prev)<0&&Ln(t.next,i,i.next)<0}function zp(i,t,e,n){let s=i;do s.z===0&&(s.z=oh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kp(s)}function kp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function oh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function lo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&qf(i,t,e,n,s,r,o,a)}function Vp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hp(i,t)&&(No(i,t)&&No(t,i)&&Wp(i,t)&&(Ln(i.prev,i,t.prev)||Ln(i,t.prev,t))||kr(i,t)&&Ln(i.prev,i,i.next)>0&&Ln(t.prev,t,t.next)>0)}function Ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function kr(i,t){return i.x===t.x&&i.y===t.y}function Yf(i,t,e,n){let s=Ba(Ln(i,t,e)),r=Ba(Ln(i,t,n)),o=Ba(Ln(e,n,i)),a=Ba(Ln(e,n,t));return!!(s!==r&&o!==a||s===0&&Oa(i,e,t)||r===0&&Oa(i,n,t)||o===0&&Oa(e,i,n)||a===0&&Oa(e,t,n))}function Oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ba(i){return i>0?1:i<0?-1:0}function Hp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function No(i,t){return Ln(i.prev,i,i.next)<0?Ln(i,t,i.next)>=0&&Ln(i,i.prev,t)>=0:Ln(i,t,i.prev)<0||Ln(i,i.next,t)<0}function Wp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zf(i,t){let e=ah(i.i,i.x,i.y),n=ah(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zu(i,t,e,n){let s=ah(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ah(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lh=class{static triangulate(t,e,n=2){return Cp(t,e,n)}},qi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ju(t),$u(n,t);let o=t.length;e.forEach(Ju);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,$u(n,e[l]);let a=lh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ju(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fo=class i extends un{constructor(t=new ws([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:qp,R,v=!1,D,E,x,A;if(g){R=g.getSpacedPoints(h),v=!0,u=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;D=g.computeFrenetFrames(h,nt),E=new at,x=new at,A=new at}u||(m=0,d=0,p=0,b=0);let j=a.extractPoints(c),F=j.shape,st=j.holes;!qi.isClockWise(F)&&(F=F.reverse());for(let nt=0,mt=st.length;nt<mt;nt++){let J=st[nt];qi.isClockWise(J)&&(st[nt]=J.reverse())}function ft(nt){let J=10000000000000001e-36,Nt=nt[0];for(let Rt=1;Rt<=nt.length;Rt++){let Zt=Rt%nt.length,Jt=nt[Zt],ue=Jt.x-Nt.x,lt=Jt.y-Nt.y,ot=ue*ue+lt*lt,L=Math.max(Math.abs(Jt.x),Math.abs(Jt.y),Math.abs(Nt.x),Math.abs(Nt.y)),Ft=J*L*L;if(ot<=Ft){nt.splice(Zt,1),Rt--;continue}Nt=Jt}}ft(F),st.forEach(ft);let It=st.length,dt=F;for(let nt=0;nt<It;nt++){let mt=st[nt];F=F.concat(mt)}function wt(nt,mt,J){return mt||Ge("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(mt,J)}let _t=F.length;function Vt(nt,mt,J){let Nt,Rt,Zt,Jt=nt.x-mt.x,ue=nt.y-mt.y,lt=J.x-nt.x,ot=J.y-nt.y,L=Jt*Jt+ue*ue,Ft=Jt*ot-ue*lt;if(Math.abs(Ft)>Number.EPSILON){let Lt=Math.sqrt(L),zt=Math.sqrt(lt*lt+ot*ot),gt=mt.x-ue/Lt,Mt=mt.y+Jt/Lt,kt=J.x-ot/zt,$t=J.y+lt/zt,C=((kt-gt)*ot-($t-Mt)*lt)/(Jt*ot-ue*lt);Nt=gt+Jt*C-nt.x,Rt=Mt+ue*C-nt.y;let S=Nt*Nt+Rt*Rt;if(S<=2)return new me(Nt,Rt);Zt=Math.sqrt(S/2)}else{let Lt=!1;Jt>Number.EPSILON?lt>Number.EPSILON&&(Lt=!0):Jt<-Number.EPSILON?lt<-Number.EPSILON&&(Lt=!0):Math.sign(ue)===Math.sign(ot)&&(Lt=!0),Lt?(Nt=-ue,Rt=Jt,Zt=Math.sqrt(L)):(Nt=Jt,Rt=ue,Zt=Math.sqrt(L/2))}return new me(Nt/Zt,Rt/Zt)}let et=[];for(let nt=0,mt=dt.length,J=mt-1,Nt=nt+1;nt<mt;nt++,J++,Nt++)J===mt&&(J=0),Nt===mt&&(Nt=0),et[nt]=Vt(dt[nt],dt[J],dt[Nt]);let I=[],O,q=et.concat();for(let nt=0,mt=It;nt<mt;nt++){let J=st[nt];O=[];for(let Nt=0,Rt=J.length,Zt=Rt-1,Jt=Nt+1;Nt<Rt;Nt++,Zt++,Jt++)Zt===Rt&&(Zt=0),Jt===Rt&&(Jt=0),O[Nt]=Vt(J[Nt],J[Zt],J[Jt]);I.push(O),q=q.concat(O)}let Q;if(m===0)Q=qi.triangulateShape(dt,st);else{let nt=[],mt=[];for(let J=0;J<m;J++){let Nt=J/m,Rt=d*Math.cos(Nt*Math.PI/2),Zt=p*Math.sin(Nt*Math.PI/2)+b;for(let Jt=0,ue=dt.length;Jt<ue;Jt++){let lt=wt(dt[Jt],et[Jt],Zt);V(lt.x,lt.y,-Rt),Nt===0&&nt.push(lt)}for(let Jt=0,ue=It;Jt<ue;Jt++){let lt=st[Jt];O=I[Jt];let ot=[];for(let L=0,Ft=lt.length;L<Ft;L++){let Lt=wt(lt[L],O[L],Zt);V(Lt.x,Lt.y,-Rt),Nt===0&&ot.push(Lt)}Nt===0&&mt.push(ot)}}Q=qi.triangulateShape(nt,mt)}let G=Q.length,T=p+b;for(let nt=0;nt<_t;nt++){let mt=u?wt(F[nt],q[nt],T):F[nt];v?(x.copy(D.normals[0]).multiplyScalar(mt.x),E.copy(D.binormals[0]).multiplyScalar(mt.y),A.copy(R[0]).add(x).add(E),V(A.x,A.y,A.z)):V(mt.x,mt.y,0)}for(let nt=1;nt<=h;nt++)for(let mt=0;mt<_t;mt++){let J=u?wt(F[mt],q[mt],T):F[mt];v?(x.copy(D.normals[nt]).multiplyScalar(J.x),E.copy(D.binormals[nt]).multiplyScalar(J.y),A.copy(R[nt]).add(x).add(E),V(A.x,A.y,A.z)):V(J.x,J.y,f/h*nt)}for(let nt=m-1;nt>=0;nt--){let mt=nt/m,J=d*Math.cos(mt*Math.PI/2),Nt=p*Math.sin(mt*Math.PI/2)+b;for(let Rt=0,Zt=dt.length;Rt<Zt;Rt++){let Jt=wt(dt[Rt],et[Rt],Nt);V(Jt.x,Jt.y,f+J)}for(let Rt=0,Zt=st.length;Rt<Zt;Rt++){let Jt=st[Rt];O=I[Rt];for(let ue=0,lt=Jt.length;ue<lt;ue++){let ot=wt(Jt[ue],O[ue],Nt);v?V(ot.x,ot.y+R[h-1].y,R[h-1].x+J):V(ot.x,ot.y,f+J)}}}P(),w();function P(){let nt=s.length/3;if(u){let mt=0,J=_t*mt;for(let Nt=0;Nt<G;Nt++){let Rt=Q[Nt];pt(Rt[2]+J,Rt[1]+J,Rt[0]+J)}mt=h+m*2,J=_t*mt;for(let Nt=0;Nt<G;Nt++){let Rt=Q[Nt];pt(Rt[0]+J,Rt[1]+J,Rt[2]+J)}}else{for(let mt=0;mt<G;mt++){let J=Q[mt];pt(J[2],J[1],J[0])}for(let mt=0;mt<G;mt++){let J=Q[mt];pt(J[0]+_t*h,J[1]+_t*h,J[2]+_t*h)}}n.addGroup(nt,s.length/3-nt,0)}function w(){let nt=s.length/3,mt=0;U(dt,mt),mt+=dt.length;for(let J=0,Nt=st.length;J<Nt;J++){let Rt=st[J];U(Rt,mt),mt+=Rt.length}n.addGroup(nt,s.length/3-nt,1)}function U(nt,mt){let J=nt.length;for(;--J>=0;){let Nt=J,Rt=J-1;Rt<0&&(Rt=nt.length-1);for(let Zt=0,Jt=h+m*2;Zt<Jt;Zt++){let ue=_t*Zt,lt=_t*(Zt+1),ot=mt+Nt+ue,L=mt+Rt+ue,Ft=mt+Rt+lt,Lt=mt+Nt+lt;ht(ot,L,Ft,Lt)}}}function V(nt,mt,J){l.push(nt),l.push(mt),l.push(J)}function pt(nt,mt,J){rt(nt),rt(mt),rt(J);let Nt=s.length/3,Rt=_.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);At(Rt[0]),At(Rt[1]),At(Rt[2])}function ht(nt,mt,J,Nt){rt(nt),rt(mt),rt(Nt),rt(mt),rt(J),rt(Nt);let Rt=s.length/3,Zt=_.generateSideWallUV(n,s,Rt-6,Rt-3,Rt-2,Rt-1);At(Zt[0]),At(Zt[1]),At(Zt[3]),At(Zt[1]),At(Zt[2]),At(Zt[3])}function rt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function At(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Yp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ll[s.type]().fromJSON(s)),new i(n,t.options)}},qp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new me(r,o),new me(a,l),new me(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],b=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-f),new me(u,1-p),new me(b,1-g)]:[new me(a,1-l),new me(h,1-f),new me(d,1-p),new me(m,1-g)]}};function Yp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var As=class i extends Ao{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Oo=class i extends un{constructor(t=[new me(0,-.5),new me(.5,0),new me(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=sn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new at,u=new me,d=new at,p=new at,b=new at,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(p)}for(let _=0;_<=e;_++){let R=n+_*h*s,v=Math.sin(R),D=Math.cos(R);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*v,f.y=t[E].y,f.z=t[E].x*D,o.push(f.x,f.y,f.z),u.x=_/e,u.y=E/(t.length-1),a.push(u.x,u.y);let x=l[3*E+0]*v,A=l[3*E+1],j=l[3*E+0]*D;c.push(x,A,j)}}for(let _=0;_<e;_++)for(let R=0;R<t.length-1;R++){let v=R+_*t.length,D=v,E=v+t.length,x=v+t.length+1,A=v+1;r.push(D,E,A),r.push(x,A,E)}this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(a,2)),this.setAttribute("normal",new He(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var In=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let _=g*u-o;for(let R=0;R<c;R++){let v=R*f-r;p.push(v,-_,0),b.push(0,0,1),m.push(R/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let R=_+c*g,v=_+c*(g+1),D=_+1+c*(g+1),E=_+1+c*g;d.push(R,v,E),d.push(v,D,E)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Bo=class i extends un{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new at,p=new me;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let b=0;b<s;b++){let m=b*(n+1);for(let g=0;g<n;g++){let _=g+m,R=_,v=_+n+1,D=_+n+2,E=_+1;a.push(R,v,E),a.push(v,D,E)}}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},zo=class i extends un{constructor(t=new ws([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;qi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];qi.isClockWise(_)===!0&&(p[m]=_.reverse())}let b=qi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=b.length;m<g;m++){let _=b[m],R=_[0]+f,v=_[1]+f,D=_[2]+f;n.push(R,v,D),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Zp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Zp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var yn=class i extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new at,u=new at,d=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let _=[],R=g/n,v=o+R*a,D=t*Math.cos(v),E=Math.sqrt(t*t-D*D),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let j=A/e,F=s+j*r;f.x=-E*Math.cos(F),f.y=D,f.z=E*Math.sin(F),p.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(j+x,1-R),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let R=h[g][_+1],v=h[g][_],D=h[g+1][_],E=h[g+1][_+1];(g!==0||o>0)&&d.push(R,v,E),(g!==n-1||l<Math.PI)&&d.push(v,D,E)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zs=class i extends un{constructor(t=new Io(new at(-1,-1,0),new at(-1,1,0),new at(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new at,l=new at,c=new me,h=new at,f=[],u=[],d=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(d,2));function b(){for(let R=0;R<e;R++)m(R);m(r===!1?e:0),_(),g()}function m(R){h=t.getPointAt(R/e,h);let v=o.normals[R],D=o.binormals[R];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,A=Math.sin(x),j=-Math.cos(x);l.x=j*v.x+A*D.x,l.y=j*v.y+A*D.y,l.z=j*v.z+A*D.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let R=1;R<=e;R++)for(let v=1;v<=s;v++){let D=(s+1)*(R-1)+(v-1),E=(s+1)*R+(v-1),x=(s+1)*R+v,A=(s+1)*(R-1)+v;p.push(D,E,A),p.push(E,x,A)}}function _(){for(let R=0;R<=e;R++)for(let v=0;v<=s;v++)c.x=R/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ll[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ku(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ku(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function jn(i){let t={};for(let e=0;e<i.length;e++){let n=tr(i[e]);for(let s in n)t[s]=n[s]}return t}function Ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rn.workingColorSpace}var Jf={clone:tr,merge:jn},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ti=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new at().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hl=class extends Ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Je=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ul=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dl=class extends Es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=t,a=2*e-n;break;case sh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=t,l=2*n-e;break;case sh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),b=p*p,m=b*p,g=-u*m+2*u*b-u*p,_=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*p+1,R=(-1-d)*m+(1.5+d)*b+.5*p,v=d*m-d*b;for(let D=0;D!==a;++D)r[D]=g*o[h+D]+_*o[c+D]+R*o[l+D]+v*o[f+D];return r}},pl=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},ml=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gl=class extends Es{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),b=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*b+o[l+m]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let b=o[c+p],m=o[l+p],g=d*u+p*2,_=f[g],R=f[g+1],v=t*u+p*2,D=h[v],E=h[v+1],x=jp(n,e,_,D,s);r[p]=$f(x,b,R,E,m)}return r}};function $f(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=$f(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Qp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var yi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),za(t.settings)&&(n.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case uo:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case Ha:e=this.InterpolantFactoryMethodSmooth;break;case eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;za(this.settings)&&(Qu(this.settings.inTangents,t),Qu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;za(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ge("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&tp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let b=e[f+p];if(b!==e[u+p]||b!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=ja;var Rs=class extends yi{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=uo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="color";var _l=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="number";var yl=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ko=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends yi{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=uo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kf=new vl,Sl=class{constructor(t){this.manager=t!==void 0?t:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Gr=class extends Go{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},th=new qe,tf=new at,ef=new at,bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(tf),ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(th,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Rr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ka=new at,Ga=new Yn,Hi=new at,Vo=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ka,Ga,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ga,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ka,Ga,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ga,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vs=new at,nf=new me,sf=new me,si=class extends Vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ho=class extends Vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ch=class extends bl{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Tr=-90,wr=1,Vr=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new si(Tr,wr,t,e);s.layers=this.layers,this.add(s);let r=new si(Tr,wr,t,e);r.layers=this.layers,this.add(r);let o=new si(Tr,wr,t,e);o.layers=this.layers,this.add(o);let a=new si(Tr,wr,t,e);a.layers=this.layers,this.add(a);let l=new si(Tr,wr,t,e);l.layers=this.layers,this.add(l);let c=new si(Tr,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tl=class extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zh="\\[\\]\\.:\\/",tm=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",em="[^"+zh.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",kh),im=/(WCOD+)?/.source.replace("WCOD",em),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),om=new RegExp("^"+nm+im+sm+rm+"$"),am=["material","materials","bones","map"],Va=["__proto__","constructor","prototype"],hh=class{constructor(t,e,n){let s=n||En.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},En=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(t){let e=om.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Va.includes(n)||Va.includes(e.objectIndex)||Va.includes(s)||Va.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};En.Composite=hh;En.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};En.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};En.prototype.GetterByBindingType=[En.prototype._getValue_direct,En.prototype._getValue_array,En.prototype._getValue_arrayElement,En.prototype._getValue_toArray];En.prototype.SetterByBindingTypeAndVersioning=[[En.prototype._setValue_direct,En.prototype._setValue_direct_setNeedsUpdate,En.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[En.prototype._setValue_array,En.prototype._setValue_array_setNeedsUpdate,En.prototype._setValue_array_setMatrixWorldNeedsUpdate],[En.prototype._setValue_arrayElement,En.prototype._setValue_arrayElement_setNeedsUpdate,En.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[En.prototype._setValue_fromArray,En.prototype._setValue_fromArray_setNeedsUpdate,En.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m_=new Float32Array(1);var uh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Gh(i,t,e,n){let s=lm(n);switch(e){case Ih:return i*t;case Cl:return i*t/s.components*s.byteLength;case Il:return i*t/s.components*s.byteLength;case Ds:return i*t*2/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case Ph:return i*t*3/s.components*s.byteLength;case zi:return i*t*4/s.components*s.byteLength;case Ll:return i*t*4/s.components*s.byteLength;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Fl:return Math.max(i,16)*Math.max(t,8)/4;case Dl:case Ul:return Math.max(i,8)*Math.max(t,8)/2;case Ol:case Bl:case kl:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zl:case Qo:case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ic:case sc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jo:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lm(i){switch(i){case ui:case Ah:return{byteLength:1,components:1};case Wr:case Eh:case Bi:return{byteLength:2,components:1};case El:case Rl:return{byteLength:2,components:4};case Oi:case Al:case li:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pm(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let b=u[d],m=u[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,b=u.length;p<b;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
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
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ANISOTROPY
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,f0=`uniform sampler2D dfgLUT;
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
}`,d0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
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
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform float backgroundBlurriness;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,en={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:xm,alphamap_pars_fragment:_m,alphatest_fragment:ym,alphatest_pars_fragment:Mm,aomap_fragment:vm,aomap_pars_fragment:Sm,batching_pars_vertex:bm,batching_vertex:Tm,begin_vertex:wm,beginnormal_vertex:Am,bsdfs:Em,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Dm,color_fragment:Nm,color_pars_fragment:Um,color_pars_vertex:Fm,color_vertex:Om,common:Bm,defaultnormal_vertex:zm,displacementmap_pars_vertex:km,displacementmap_vertex:Gm,emissivemap_fragment:Vm,emissivemap_pars_fragment:Hm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Zm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:o0,envmap_vertex:$m,fog_vertex:Km,fog_pars_vertex:Qm,fog_fragment:jm,fog_pars_fragment:t0,gradientmap_pars_fragment:e0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:a0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:f0,lights_fragment_begin:d0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:M0,map_fragment:v0,map_pars_fragment:S0,map_particle_fragment:b0,map_particle_pars_fragment:T0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:A0,morphinstance_vertex:E0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:I0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:D0,normal_pars_fragment:N0,normal_pars_vertex:U0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:G0,opaque_fragment:V0,packing:H0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:K0,shadowmap_vertex:Q0,shadowmask_pars_fragment:j0,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:og,tonemapping_pars_fragment:ag,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:fg,worldpos_vertex:dg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:xg,cube_vert:_g,cube_frag:yg,depth_vert:Mg,depth_frag:vg,distance_vert:Sg,distance_frag:bg,equirect_vert:Tg,equirect_frag:wg,linedashed_vert:Ag,linedashed_frag:Eg,meshbasic_vert:Rg,meshbasic_frag:Cg,meshlambert_vert:Ig,meshlambert_frag:Pg,meshmatcap_vert:Lg,meshmatcap_frag:Dg,meshnormal_vert:Ng,meshnormal_frag:Ug,meshphong_vert:Fg,meshphong_frag:Og,meshphysical_vert:Bg,meshphysical_frag:zg,meshtoon_vert:kg,meshtoon_frag:Gg,points_vert:Vg,points_frag:Hg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:qg,sprite_frag:Yg},ia=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:$s});r.uniforms.tEquirect.value=e;let o=new Ue(s,r),a=e.minFilter;return e.minFilter===Qs&&(e.minFilter=ri),new Vr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new Ue(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xs||t.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mc(i,t,e){return new ia(i,{minFilter:Qs,generateMipmaps:t,type:Bi,colorSpace:fo,depthBuffer:e})}function qr(i,t,e){return new Ti({name:i,uniforms:t,vertexShader:en.cube_vert,fragmentShader:e,side:wn,blending:$s,depthTest:!1,depthWrite:!1})}function Qf(i){return qr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jf(i){return qr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zg=256,td=256,Jg=512,Wh=class{constructor(t){this._cubeMapGenerator=new pc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(hc(6/r),16),Zg),a=Math.min(2*o,td),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=mc(o,!1,!1),n.texture.minFilter=ri);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$g());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xs||t.mapping===Ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(hc(s),td),Jg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $g(){return qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ts={basic:{uniforms:jn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:en.meshbasic_vert,fragmentShader:en.meshbasic_frag},lambert:{uniforms:jn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:en.meshlambert_vert,fragmentShader:en.meshlambert_frag},phong:{uniforms:jn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:en.meshphong_vert,fragmentShader:en.meshphong_frag},standard:{uniforms:jn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag},toon:{uniforms:jn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ze(0)}}]),vertexShader:en.meshtoon_vert,fragmentShader:en.meshtoon_frag},matcap:{uniforms:jn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:en.meshmatcap_vert,fragmentShader:en.meshmatcap_frag},points:{uniforms:jn([Ae.points,Ae.fog]),vertexShader:en.points_vert,fragmentShader:en.points_frag},dashed:{uniforms:jn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:en.linedashed_vert,fragmentShader:en.linedashed_frag},depth:{uniforms:jn([Ae.common,Ae.displacementmap]),vertexShader:en.depth_vert,fragmentShader:en.depth_frag},normal:{uniforms:jn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:en.meshnormal_vert,fragmentShader:en.meshnormal_frag},sprite:{uniforms:jn([Ae.sprite,Ae.fog]),vertexShader:en.sprite_vert,fragmentShader:en.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:en.background_vert,fragmentShader:en.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:en.backgroundCube_vert,fragmentShader:en.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:en.cube_vert,fragmentShader:en.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:en.equirect_vert,fragmentShader:en.equirect_frag},distance:{uniforms:jn([Ae.common,Ae.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:en.distance_vert,fragmentShader:en.distance_frag},shadow:{uniforms:jn([Ae.lights,Ae.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:en.shadow_vert,fragmentShader:en.shadow_frag}};ts.physical={uniforms:jn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag};var fc={r:0,b:0,g:0},Kg=new qe,Md=new Ye;Md.set(-1,0,0,0,1,0,0,0,1);function Qg(i,t,e,n,s,r){let o=new ze(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function b(D){let E=D.isScene===!0?D.background:null;if(E&&E.isTexture){let x=E.mapping;(x===xs||x===Ls||x===qo||x===Yo)&&D.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(D):E=t.get(E)}return E}function m(D){let E=D.background,x=d.get(D);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(D,x));let A=D.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==A){let j=E.image;if(!(j&&(E.isCubeTexture===!0?j.length===6&&j.includes(void 0)===!1:j.height>0)))return null;p===null&&(p=new Wh(i)),x.renderTarget=p.fromTexture(E,A,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function g(D){let E=!1,x=b(D);x===null?R(o,a):x&&x.isColor&&(R(x,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(D,E){let x=b(E);x&&x.isCubeTexture?(c===void 0&&(c=new Ue(new ln(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:tr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,j,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Md),c.material.toneMapped=rn.getTransfer(x.colorSpace)!==pn,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ue(new In(2,2),new Ti({name:"BackgroundMaterial",uniforms:tr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=rn.getTransfer(x.colorSpace)!==pn,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function R(D,E){D.getRGB(fc,Bh(i)),e.buffers.color.setClear(fc.r,fc.g,fc.b,E,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(D,E=1){o.set(D),a=E,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,R(o,a)},render:g,addToRenderList:_,dispose:v}}function jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(st,xt,ft,It,dt){let wt=!1,_t=f(st,It,ft,xt);r!==_t&&(r=_t,c(r.object)),wt=d(st,It,ft,dt),wt&&p(st,It,ft,dt),dt!==null&&t.update(dt,i.ELEMENT_ARRAY_BUFFER),(wt||o)&&(o=!1,v(st,xt,ft,It),dt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(dt).buffer))}function l(){return i.createVertexArray()}function c(st){return i.bindVertexArray(st)}function h(st){return i.deleteVertexArray(st)}function f(st,xt,ft,It){let dt=It.wireframe===!0,wt=n[xt.id];wt===void 0&&(wt={},n[xt.id]=wt);let _t=st.isInstancedMesh===!0?st.id:0,Vt=wt[_t];Vt===void 0&&(Vt={},wt[_t]=Vt);let et=Vt[ft.id];et===void 0&&(et={},Vt[ft.id]=et);let I=et[dt];return I===void 0&&(I=u(l()),et[dt]=I),I}function u(st){let xt=[],ft=[],It=[];for(let dt=0;dt<e;dt++)xt[dt]=0,ft[dt]=0,It[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:xt,enabledAttributes:ft,attributeDivisors:It,object:st,attributes:{},index:null}}function d(st,xt,ft,It){let dt=r.attributes,wt=xt.attributes,_t=0,Vt=ft.getAttributes();for(let et in Vt)if(Vt[et].location>=0){let O=dt[et],q=wt[et];if(q===void 0&&(et==="instanceMatrix"&&st.instanceMatrix&&(q=st.instanceMatrix),et==="instanceColor"&&st.instanceColor&&(q=st.instanceColor)),O===void 0||O.attribute!==q||q&&O.data!==q.data)return!0;_t++}return r.attributesNum!==_t||r.index!==It}function p(st,xt,ft,It){let dt={},wt=xt.attributes,_t=0,Vt=ft.getAttributes();for(let et in Vt)if(Vt[et].location>=0){let O=wt[et];O===void 0&&(et==="instanceMatrix"&&st.instanceMatrix&&(O=st.instanceMatrix),et==="instanceColor"&&st.instanceColor&&(O=st.instanceColor));let q={};q.attribute=O,O&&O.data&&(q.data=O.data),dt[et]=q,_t++}r.attributes=dt,r.attributesNum=_t,r.index=It}function b(){let st=r.newAttributes;for(let xt=0,ft=st.length;xt<ft;xt++)st[xt]=0}function m(st){g(st,0)}function g(st,xt){let ft=r.newAttributes,It=r.enabledAttributes,dt=r.attributeDivisors;ft[st]=1,It[st]===0&&(i.enableVertexAttribArray(st),It[st]=1),dt[st]!==xt&&(i.vertexAttribDivisor(st,xt),dt[st]=xt)}function _(){let st=r.newAttributes,xt=r.enabledAttributes;for(let ft=0,It=xt.length;ft<It;ft++)xt[ft]!==st[ft]&&(i.disableVertexAttribArray(ft),xt[ft]=0)}function R(st,xt,ft,It,dt,wt,_t){_t===!0?i.vertexAttribIPointer(st,xt,ft,dt,wt):i.vertexAttribPointer(st,xt,ft,It,dt,wt)}function v(st,xt,ft,It){b();let dt=It.attributes,wt=ft.getAttributes(),_t=xt.defaultAttributeValues;for(let Vt in wt){let et=wt[Vt];if(et.location>=0){let I=dt[Vt];if(I===void 0&&(Vt==="instanceMatrix"&&st.instanceMatrix&&(I=st.instanceMatrix),Vt==="instanceColor"&&st.instanceColor&&(I=st.instanceColor)),I!==void 0){let O=I.normalized,q=I.itemSize,Q=t.get(I);if(Q===void 0)continue;let G=Q.buffer,T=Q.type,P=Q.bytesPerElement,w=T===i.INT||T===i.UNSIGNED_INT||I.gpuType===Al;if(I.isInterleavedBufferAttribute){let U=I.data,V=U.isInterleavedBuffer===!0?U.stride:U.itemSize,pt=I.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let ht=0;ht<et.locationSize;ht++)g(et.location+ht,U.meshPerAttribute);st.isInstancedMesh!==!0&&It._maxInstanceCount===void 0&&(It._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ht=0;ht<et.locationSize;ht++)m(et.location+ht);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ht=0;ht<et.locationSize;ht++)R(et.location+ht,q/et.locationSize,T,O,V*P,(pt+q/et.locationSize*ht)*P,w)}else{if(I.isInstancedBufferAttribute){for(let U=0;U<et.locationSize;U++)g(et.location+U,I.meshPerAttribute);st.isInstancedMesh!==!0&&It._maxInstanceCount===void 0&&(It._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let U=0;U<et.locationSize;U++)m(et.location+U);i.bindBuffer(i.ARRAY_BUFFER,G);for(let U=0;U<et.locationSize;U++)R(et.location+U,q/et.locationSize,T,O,q*P,q/et.locationSize*U*P,w)}}else if(_t!==void 0){let O=_t[Vt];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(et.location,O);break;case 3:i.vertexAttrib3fv(et.location,O);break;case 4:i.vertexAttrib4fv(et.location,O);break;default:i.vertexAttrib1fv(et.location,O)}}}}_()}function D(){j();for(let st in n){let xt=n[st];for(let ft in xt){let It=xt[ft];for(let dt in It){let wt=It[dt];for(let _t in wt)h(wt[_t].object),delete wt[_t];delete It[dt]}}delete n[st]}}function E(st){if(n[st.id]===void 0)return;let xt=n[st.id];for(let ft in xt){let It=xt[ft];for(let dt in It){let wt=It[dt];for(let _t in wt)h(wt[_t].object),delete wt[_t];delete It[dt]}}delete n[st.id]}function x(st){for(let xt in n){let ft=n[xt];for(let It in ft){let dt=ft[It];if(dt[st.id]===void 0)continue;let wt=dt[st.id];for(let _t in wt)h(wt[_t].object),delete wt[_t];delete dt[st.id]}}}function A(st){for(let xt in n){let ft=n[xt],It=st.isInstancedMesh===!0?st.id:0,dt=ft[It];if(dt!==void 0){for(let wt in dt){let _t=dt[wt];for(let Vt in _t)h(_t[Vt].object),delete _t[Vt];delete dt[wt]}delete ft[It],Object.keys(ft).length===0&&delete n[xt]}}}function j(){F(),o=!0,r!==s&&(r=s,c(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:j,resetDefaultState:F,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function t1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function e1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==zi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===Bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ui&&x!==li&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:v,maxSamples:D,samples:E}}function n1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mi,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,R=_*4,v=g.clippingState||null;l.value=v,v=h(p,u,R,d);for(let D=0;D!==R;++D)v[D]=e[D];g.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,p!==!0||m===null){let g=d+b*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let R=0,v=d;R!==b;++R,v+=4)o.copy(f[R]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var ed=256,i1=3,s1=20,vd=256,Sd=16,r1=3,o1=new at,a1=new ze,gc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=o1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(a1));let m=new Vr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ed,hc(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===Ls?this._setSize(t.image.length===0?ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mc(t,!1,!1),n=Math.log2(t)-i1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l1(),this._integrationMaterial=c1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-r1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(vd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function l1(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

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
	`)}function c1(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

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
	`)}function h1(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s1}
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
	`)}function u1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===qo||d===Yo)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let b=new ia(p.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===qo||d===Yo,b=d===xs||d===Ls;if(p||b){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new gc(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||b&&_&&l(_)?(n===null&&(n=new gc(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===qo?u.mapping=xs:d===Yo&&(u.mapping=Ls),u}function l(u){let d=0,p=6;for(let b=0;b<p;b++)u[b]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function f1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xi("WebGLRenderer: "+n+" extension not supported."),s}}}function d1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let b=r.get(p);b&&(t.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)t.update(b[m],i.ARRAY_BUFFER)}function f(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=b!==null?b.count:m.count-1,R=m.count>=65535?Ur:Nr,v=new R(Math.ceil(_/3)*6,1),D=v.array;if(b!==null){let x=b.array;g=b.version;for(let A=0,j=0;A<_;A+=3){let F=x[A+0],st=x[A+1],xt=x[A+2];D[j++]=F,D[j++]=st,D[j++]=st,D[j++]=xt,D[j++]=xt,D[j++]=F}}else{g=m.version;for(let x=0,A=0;x<_;x+=3){let j=x+0,F=x+1,st=x+2;D[A++]=j,D[A++]=F,D[A++]=F,D[A++]=st,D[A++]=st,D[A++]=j}}v.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,v)}function u(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function p1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let b=0;for(let m=0;m<d;m++)b+=u[m];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function m1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g1(i,t,e){let n=new WeakMap,s=new bn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let j=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",j)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],R=0;d===!0&&(R=1),p===!0&&(R=2),b===!0&&(R=3);let v=a.attributes.position.count*R,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*D*4*f),x=new xo(E,v,D,f);x.type=li,x.needsUpdate=!0;let A=R*4;for(let F=0;F<f;F++){let st=m[F],xt=g[F],ft=_[F],It=v*D*4*F;for(let dt=0;dt<st.count;dt++){let wt=dt*A;d===!0&&(s.fromBufferAttribute(st,dt),E[It+wt+0]=s.x,E[It+wt+1]=s.y,E[It+wt+2]=s.z,E[It+wt+3]=0),p===!0&&(s.fromBufferAttribute(xt,dt),E[It+wt+4]=s.x,E[It+wt+5]=s.y,E[It+wt+6]=s.z,E[It+wt+7]=0),b===!0&&(s.fromBufferAttribute(ft,dt),E[It+wt+8]=s.x,E[It+wt+9]=s.y,E[It+wt+10]=s.z,E[It+wt+11]=ft.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new me(v,D)},n.set(a,u),a.addEventListener("dispose",j)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function x1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var _1={[_h]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[Mh]:"CINEON_TONE_MAPPING",[Xo]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};function y1(i,t,e,n,s,r){let o=new gi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new un;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let f=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ue(h,f),d=new Ho(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,_=null,R=[],v=!1,D=performance.now();this.setSize=function(E,x){o.setSize(E,x),a!==null&&a.setSize(E,x),l!==null&&l.setSize(E,x);for(let A=0;A<R.length;A++){let j=R[A];j.setSize&&j.setSize(E,x)}},this.setEffects=function(E){R=E,v=R.length>0&&R[0].isRenderPass===!0;let x=o.width,A=o.height;R.length>0&&a===null&&(a=new gi(x,A,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),l=new gi(x,A,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));let j=s===!0&&R.some(F=>F.needsDepthTexture===!0);j!==(o.depthTexture!==null)&&(j===!0&&c===null&&(c=new ps(x,A),r===!0&&(c.format=Qi,c.type=js)),o.dispose(),o.depthTexture=j?c:null,o.resolveDepthBuffer=j,o.storeMultisampledDepthBuffer=j);for(let F=0;F<R.length;F++){let st=R[F];st.setSize&&st.setSize(x,A),j&&st.needsDepthTexture===!0&&st.setDepthTexture&&st.setDepthTexture(c)}},this.begin=function(E,x){if(m||E.toneMapping===Ki&&R.length===0)return!1;if(_=x,x!==null){let A=x.width,j=x.height;(o.width!==A||o.height!==j)&&this.setSize(A,j)}return v===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Ki,!0},this.hasRenderPass=function(){return v},this.end=function(E){E.toneMapping=g,m=!0;let x=performance.now(),A=(x-D)/1e3;D=x;let j=o,F=a;for(let st=0;st<R.length;st++){let xt=R[st];xt.enabled!==!1&&(xt.render(E,F,j,A),xt.needsSwap!==!1&&(j=F,F=F===a?l:a))}if(p!==E.outputColorSpace||b!==E.toneMapping){p=E.outputColorSpace,b=E.toneMapping,f.defines={},rn.getTransfer(p)===pn&&(f.defines.SRGB_TRANSFER="");let st=_1[b];st&&(f.defines[st]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=j.texture,E.setRenderTarget(_),E.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var bd=new oi,Td=new ps(1,1),wd=new To(1),Ad=new xo,Ed=new il,Rd=new bo,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),od=new Float32Array(4);function Yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function kn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _c(i,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2fv(this.addr,t),Gn(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;i.uniform3fv(this.addr,t),Gn(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4fv(this.addr,t),Gn(e,t)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;od.set(n),i.uniformMatrix2fv(this.addr,!1,od),Gn(e,n)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),Gn(e,n)}}function A1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),Gn(e,n)}}function E1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2iv(this.addr,t),Gn(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3iv(this.addr,t),Gn(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4iv(this.addr,t),Gn(e,t)}}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2uiv(this.addr,t),Gn(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3uiv(this.addr,t),Gn(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4uiv(this.addr,t),Gn(e,t)}}function yc(i){return i.version===0&&(i.compareFunction=Nh,i.needsUpdate=!0),i}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yc(Td):r=bd,e.setTexture2D(t||r,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ed,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yc(wd):r=Rd,e.setTextureCube(t||r,s)}function B1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ad,s)}function z1(i){switch(i){case 5126:return M1;case 35664:return v1;case 35665:return S1;case 35666:return b1;case 35674:return T1;case 35675:return w1;case 35676:return A1;case 5124:case 35670:return E1;case 35667:case 35671:return R1;case 35668:case 35672:return C1;case 35669:case 35673:return I1;case 5125:return P1;case 36294:return L1;case 36295:return D1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return B1}}function k1(i,t){i.uniform1fv(this.addr,t)}function G1(i,t){let e=Yr(t,this.size,2);i.uniform2fv(this.addr,e)}function V1(i,t){let e=Yr(t,this.size,3);i.uniform3fv(this.addr,e)}function H1(i,t){let e=Yr(t,this.size,4);i.uniform4fv(this.addr,e)}function W1(i,t){let e=Yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X1(i,t){let e=Yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q1(i,t){let e=Yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y1(i,t){i.uniform1iv(this.addr,t)}function Z1(i,t){i.uniform2iv(this.addr,t)}function J1(i,t){i.uniform3iv(this.addr,t)}function $1(i,t){i.uniform4iv(this.addr,t)}function K1(i,t){i.uniform1uiv(this.addr,t)}function Q1(i,t){i.uniform2uiv(this.addr,t)}function j1(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yc(Td):o=bd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function nx(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ed,r[o])}function ix(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yc(wd):o=Rd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sx(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ad,r[o])}function rx(i){switch(i){case 5126:return k1;case 35664:return G1;case 35665:return V1;case 35666:return H1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return J1;case 35669:case 35673:return $1;case 5125:return K1;case 36294:return Q1;case 36295:return j1;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}var Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z1(e.type)}},qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function ad(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){let n=i.name,s=n.length;for(Vh.lastIndex=0;;){let r=Vh.exec(n),o=Vh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ad(e,c===void 0?new Xh(a,i,t):new qh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Yh(a),ad(e,f)),e=f}}}var Xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ox(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,lx=0;function cx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var cd=new Ye;function hx(i){rn._getMatrix(cd,rn.workingColorSpace,i);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(rn.getTransfer(i)){case po:return[t,"LinearTransferOETF"];case pn:return[t,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cx(i.getShaderSource(t),a)}else return r}function ux(i,t){let e=hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fx={[_h]:"Linear",[yh]:"Reinhard",[Mh]:"Cineon",[Xo]:"ACESFilmic",[Sh]:"AgX",[bh]:"Neutral",[vh]:"Custom"};function dx(i,t){let e=fx[t];return e===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new at;function px(){rn.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function gx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function na(i){return i!==""}function ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(i){return i.replace(_x,yx)}function yx(i,t){let e=en[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zh(e)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(i){return i.replace(Mx,vx)}function vx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Sx={[Wo]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function bx(i){return Sx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tx={[Ls]:"ENVMAP_MODE_REFRACTION"};function wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ax={[xh]:"ENVMAP_BLENDING_MULTIPLY",[Af]:"ENVMAP_BLENDING_MIX",[Ef]:"ENVMAP_BLENDING_ADD"};function Ex(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ax[i.combine]||"ENVMAP_BLENDING_NONE"}function Rx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=bx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wx(e),f=Ex(e),u=mx(e),d=gx(r),p=s.createProgram(),b,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(na).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(na).join(`
`),m.length>0&&(m+=`
`)):(b=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),m=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?en.tonemapping_pars_fragment:"",e.toneMapping!==Ki?dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",en.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(na).join(`
`)),o=Zh(o),o=ud(o,e),o=fd(o,e),a=Zh(a),a=ud(a,e),a=fd(a,e),o=dd(o),a=dd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+b+o,R=g+m+a,v=ld(s,s.VERTEX_SHADER,_),D=ld(s,s.FRAGMENT_SHADER,R);s.attachShader(p,v),s.attachShader(p,D),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(F){if(i.debug.checkShaderErrors){let st=s.getProgramInfoLog(p)||"",xt=s.getShaderInfoLog(v)||"",ft=s.getShaderInfoLog(D)||"",It=st.trim(),dt=xt.trim(),wt=ft.trim(),_t=!0,Vt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(_t=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,D);else{let et=hd(s,v,"vertex"),I=hd(s,D,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+It+`
`+et+`
`+I)}else It!==""?Xe("WebGLProgram: Program Info Log:",It):(dt===""||wt==="")&&(Vt=!1);Vt&&(F.diagnostics={runnable:_t,programLog:It,vertexShader:{log:dt,prefix:b},fragmentShader:{log:wt,prefix:m}})}s.deleteShader(v),s.deleteShader(D),x=new Xr(s,p),A=xx(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let j=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=s.getProgramParameter(p,ax)),j},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=D,this}var Cx=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $h(t),e.set(t,n)),n}},$h=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Ix(i){return i===Ds||i===Qo||i===jo}function Px(i,t,e,n,s,r){let o=new _o,a=new Jh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,A,j,F,st,xt){let ft=F.fog,It=st.geometry,dt=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?F.environment:null,wt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,_t=t.get(x.envMap||dt,wt),Vt=u[x.type],et=n.precision;x.precision!==null&&(et=n.getMaxPrecision(x.precision),et!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",et,"instead."));let I=It.morphAttributes.position||It.morphAttributes.normal||It.morphAttributes.color,O=I!==void 0?I.length:0,q=0;It.morphAttributes.position!==void 0&&(q=1),It.morphAttributes.normal!==void 0&&(q=2),It.morphAttributes.color!==void 0&&(q=3);let Q,G,T,P;if(Vt){let Te=ts[Vt];Q=Te.vertexShader,G=Te.fragmentShader}else{Q=x.vertexShader,G=x.fragmentShader;let Te=a.getVertexShaderStage(x),We=a.getFragmentShaderStage(x);a.update(x,Te,We),T=Te.id,P=We.id}let w=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),V=st.isInstancedMesh===!0,pt=st.isBatchedMesh===!0,ht=!!x.map,rt=!!x.matcap,At=!!_t,nt=At&&_t.isPMREMTexture===!0,mt=!!x.aoMap,J=!!x.lightMap,Nt=!!x.bumpMap&&x.wireframe===!1,Rt=!!x.normalMap,Zt=!!x.displacementMap,Jt=!!x.emissiveMap,ue=!!x.metalnessMap,lt=!!x.roughnessMap,ot=x.anisotropy>0,L=x.clearcoat>0,Ft=x.diffuseRoughness>0,Lt=x.dispersion>0,zt=x.retroreflectivity>0,gt=x.iridescence>0,Mt=x.sheen>0,kt=x.transmission>0,$t=ot&&!!x.anisotropyMap,C=L&&!!x.clearcoatMap,S=L&&!!x.clearcoatNormalMap,X=L&&!!x.clearcoatRoughnessMap,Ct=Ft&&!!x.diffuseRoughnessMap,Dt=gt&&!!x.iridescenceMap,oe=gt&&!!x.iridescenceThicknessMap,se=Mt&&!!x.sheenColorMap,vt=Mt&&!!x.sheenRoughnessMap,Pt=!!x.specularMap,Kt=!!x.specularColorMap,le=!!x.specularIntensityMap,H=kt&&!!x.transmissionMap,Ut=kt&&!!x.thicknessMap,St=!!x.gradientMap,Ht=!!x.alphaMap,Wt=x.alphaTest>0,te=!!x.alphaHash,be=!!x.extensions,ne=Ki;x.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Fe=nt?_t.isCompressedCubeTexture?_t.image[0].mipmaps:_t.mipmaps:null,Ie={shaderID:Vt,shaderType:x.type,shaderName:x.name,vertexShader:Q,fragmentShader:G,defines:x.defines,customVertexShaderID:T,customFragmentShaderID:P,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:et,batching:pt,batchingColor:pt&&st._colorsTexture!==null,instancing:V,instancingColor:V&&st.instanceColor!==null,instancingMorph:V&&st.morphTexture!==null,outputColorSpace:w===null?i.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:rn.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ht,matcap:rt,envMap:At,envMapMode:At&&_t.mapping,envMapPMREM:nt,envMapMaxLod:nt?Fe.length-1:null,envMapSize:nt?Fe[0].width:null,aoMap:mt,lightMap:J,bumpMap:Nt,normalMap:Rt,displacementMap:Zt,emissiveMap:Jt,normalMapObjectSpace:Rt&&x.normalMapType===If,normalMapTangentSpace:Rt&&x.normalMapType===cc,packedNormalMap:Rt&&x.normalMapType===cc&&Ix(x.normalMap.format),metalnessMap:ue,roughnessMap:lt,anisotropy:ot,anisotropyMap:$t,clearcoat:L,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:X,diffuseRoughness:Ft,diffuseRoughnessMap:Ct,dispersion:Lt,retroreflection:zt,iridescence:gt,iridescenceMap:Dt,iridescenceThicknessMap:oe,sheen:Mt,sheenColorMap:se,sheenRoughnessMap:vt,specularMap:Pt,specularColorMap:Kt,specularIntensityMap:le,transmission:kt,transmissionMap:H,thicknessMap:Ut,gradientMap:St,opaque:x.transparent===!1&&x.blending===Ps&&x.alphaToCoverage===!1,alphaMap:Ht,alphaTest:Wt,alphaHash:te,combine:x.combine,mapUv:ht&&d(x.map.channel),aoMapUv:mt&&d(x.aoMap.channel),lightMapUv:J&&d(x.lightMap.channel),bumpMapUv:Nt&&d(x.bumpMap.channel),normalMapUv:Rt&&d(x.normalMap.channel),displacementMapUv:Zt&&d(x.displacementMap.channel),emissiveMapUv:Jt&&d(x.emissiveMap.channel),metalnessMapUv:ue&&d(x.metalnessMap.channel),roughnessMapUv:lt&&d(x.roughnessMap.channel),anisotropyMapUv:$t&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Dt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:se&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:vt&&d(x.sheenRoughnessMap.channel),specularMapUv:Pt&&d(x.specularMap.channel),specularColorMapUv:Kt&&d(x.specularColorMap.channel),specularIntensityMapUv:le&&d(x.specularIntensityMap.channel),transmissionMapUv:H&&d(x.transmissionMap.channel),thicknessMapUv:Ut&&d(x.thicknessMap.channel),alphaMapUv:Ht&&d(x.alphaMap.channel),vertexTangents:!!It.attributes.tangent&&(Rt||ot),vertexNormals:!!It.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!It.attributes.color&&It.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!It.attributes.uv&&(ht||Ht),fog:!!ft,useFog:x.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||It.attributes.normal===void 0&&Rt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:U,skinning:st.isSkinnedMesh===!0,hasPositionAttribute:It.attributes.position!==void 0,morphTargets:It.morphAttributes.position!==void 0,morphNormals:It.morphAttributes.normal!==void 0,morphColors:It.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:q,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:xt.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:ht&&x.map.isVideoTexture===!0&&rn.getTransfer(x.map.colorSpace)===pn,decodeVideoTextureEmissive:Jt&&x.emissiveMap.isVideoTexture===!0&&rn.getTransfer(x.emissiveMap.colorSpace)===pn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ne,flipSided:x.side===wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:be&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&x.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function b(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let j in x.defines)A.push(j),A.push(x.defines[j]);return x.isRawShaderMaterial===!1&&(m(A,x),g(A,x)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function g(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let A=u[x.type],j;if(A){let F=ts[A];j=Jf.clone(F.uniforms)}else j=x.uniforms;return j}function R(x,A){let j=h.get(A);return j!==void 0?++j.usedTimes:(j=new Rx(i,A,x,s),c.push(j),h.set(A,j)),j}function v(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function D(x){a.remove(x)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:_,acquireProgram:R,releaseProgram:v,releaseShaderCache:D,programs:c,dispose:E}}function Lx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,b,m,g){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:g},i[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=o(u),_.groupOrder=b,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function l(u,d,p,b,m,g,_){_.reversedDepth===!0&&(m=-m);let R=a(u,d,p,b,m,g);p.transmission>0?n.push(R):p.transparent===!0?s.push(R):e.push(R)}function c(u,d,p,b,m,g){let _=a(u,d,p,b,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||Dx),n.length>1&&n.sort(d||md),s.length>1&&s.sort(d||md)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Nx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new gd,i.set(n,[o])):s>=r.length?(o=new gd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new at,color:new ze};break;case"SpotLight":e={position:new at,direction:new at,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new at,color:new ze,distance:0,decay:0};break;case"HemisphereLight":e={direction:new at,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":e={color:new ze,position:new at,halfWidth:new at,halfHeight:new at};break}return i[t.id]=e,e}}}function Fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ox=0;function Bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zx(i){let t=new Ux,e=Fx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new at,r=new qe,o=new qe;function a(c){let h=0,f=0,u=0,d=0,p=0,b=0,m=0,g=0,_=0,R=0,v=0,D=0,E=0,x=0,A=0,j=0;c.sort(Bx);for(let st=0,xt=c.length;st<xt;st++){let ft=c[st],It=ft.color,dt=ft.intensity,wt=ft.distance,_t=null;if(ft.shadow&&ft.shadow.map&&(ft.shadow.map.texture.format===Ds?_t=ft.shadow.map.texture:_t=ft.shadow.map.depthTexture||ft.shadow.map.texture),ft.isAmbientLight)h+=It.r*dt,f+=It.g*dt,u+=It.b*dt;else if(ft.isSunLight){let Vt=t.get(ft);if(Vt.color.copy(ft.color).multiplyScalar(ft.intensity),ft.castShadow){let et=ft.shadow,I=e.get(ft);I.shadowIntensity=et.intensity,I.shadowBias=et.bias,I.shadowNormalBias=et.normalBias,I.shadowRadius=et.radius,I.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[p]=I,n.sunShadowMap[p]=_t;let O=et.getViewportCount();for(let q=0;q<O;q++)n.sunShadowMatrix[b+q]=et.getMatrix(q),n.sunShadowCascade[b+q]=et._cascadeData[q];b+=O,p++}n.sun[d]=Vt,d++}else if(ft.isDirectionalLight){let Vt=t.get(ft);if(Vt.color.copy(ft.color).multiplyScalar(ft.intensity),ft.castShadow){let et=ft.shadow,I=e.get(ft);I.shadowIntensity=et.intensity,I.shadowBias=et.bias,I.shadowNormalBias=et.normalBias,I.shadowRadius=et.radius,I.shadowMapSize=et.mapSize,n.directionalShadow[m]=I,n.directionalShadowMap[m]=_t,n.directionalShadowMatrix[m]=ft.shadow.matrix,D++}n.directional[m]=Vt,m++}else if(ft.isSpotLight){let Vt=t.get(ft);Vt.position.setFromMatrixPosition(ft.matrixWorld),Vt.color.copy(It).multiplyScalar(dt),Vt.distance=wt,Vt.coneCos=Math.cos(ft.angle),Vt.penumbraCos=Math.cos(ft.angle*(1-ft.penumbra)),Vt.decay=ft.decay,n.spot[_]=Vt;let et=ft.shadow;if(ft.map&&(n.spotLightMap[A]=ft.map,A++,et.updateMatrices(ft),ft.castShadow&&j++),n.spotLightMatrix[_]=et.matrix,ft.castShadow){let I=e.get(ft);I.shadowIntensity=et.intensity,I.shadowBias=et.bias,I.shadowNormalBias=et.normalBias,I.shadowRadius=et.radius,I.shadowMapSize=et.mapSize,n.spotShadow[_]=I,n.spotShadowMap[_]=_t,x++}_++}else if(ft.isRectAreaLight){let Vt=t.get(ft);Vt.color.copy(It).multiplyScalar(dt),Vt.halfWidth.set(ft.width*.5,0,0),Vt.halfHeight.set(0,ft.height*.5,0),n.rectArea[R]=Vt,R++}else if(ft.isPointLight){let Vt=t.get(ft);if(Vt.color.copy(ft.color).multiplyScalar(ft.intensity),Vt.distance=ft.distance,Vt.decay=ft.decay,ft.castShadow){let et=ft.shadow,I=e.get(ft);I.shadowIntensity=et.intensity,I.shadowBias=et.bias,I.shadowNormalBias=et.normalBias,I.shadowRadius=et.radius,I.shadowMapSize=et.mapSize,I.shadowCameraNear=et.camera.near,I.shadowCameraFar=et.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=_t,n.pointShadowMatrix[g]=ft.shadow.matrix,E++}n.point[g]=Vt,g++}else if(ft.isHemisphereLight){let Vt=t.get(ft);Vt.skyColor.copy(ft.color).multiplyScalar(dt),Vt.groundColor.copy(ft.groundColor).multiplyScalar(dt),n.hemi[v]=Vt,v++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let F=n.hash;(F.sunLength!==d||F.directionalLength!==m||F.pointLength!==g||F.spotLength!==_||F.rectAreaLength!==R||F.hemiLength!==v||F.numSunShadows!==p||F.numDirectionalShadows!==D||F.numPointShadows!==E||F.numSpotShadows!==x||F.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=R,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-j,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=j,F.sunLength=d,F.directionalLength=m,F.pointLength=g,F.spotLength=_,F.rectAreaLength=R,F.hemiLength=v,F.numSunShadows=p,F.numDirectionalShadows=D,F.numPointShadows=E,F.numSpotShadows=x,F.numSpotMaps=A,n.version=Ox++)}function l(c,h){let f=0,u=0,d=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let _=0,R=c.length;_<R;_++){let v=c[_];if(v.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(v.matrixWorld),D.direction.transformDirection(g),f++}else if(v.isDirectionalLight){let D=n.directional[u];D.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),u++}else if(v.isSpotLight){let D=n.spot[p];D.position.setFromMatrixPosition(v.matrixWorld),D.position.applyMatrix4(g),D.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let D=n.rectArea[b];D.position.setFromMatrixPosition(v.matrixWorld),D.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),D.halfWidth.set(v.width*.5,0,0),D.halfHeight.set(0,v.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),b++}else if(v.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(v.matrixWorld),D.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(v.matrixWorld),D.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function xd(i){let t=new zx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function kx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xd(i),t.set(s,[a])):r>=o.length?(a=new xd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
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
}`,Hx=[new at(1,0,0),new at(-1,0,0),new at(0,1,0),new at(0,-1,0),new at(0,0,1),new at(0,0,-1)],Wx=[new at(0,-1,0),new at(0,-1,0),new at(0,0,1),new at(0,0,-1),new at(0,-1,0),new at(0,-1,0)],_d=new qe,ea=new at,Hh=new at;function Xx(i,t,e){let n=new bs,s=new me,r=new me,o=new bn,a=new ul,l=new fl,c={},h=e.maxTextureSize,f={[Is]:wn,[wn]:Is,[Ne]:Ne},u=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Gx,fragmentShader:Vx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new un;p.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ue(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wo;let g=this.type;this.render=function(E,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===af&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wo);let j=i.getRenderTarget(),F=i.getActiveCubeFace(),st=i.getActiveMipmapLevel(),xt=i.state;xt.setBlending($s),xt.buffers.depth.getReversed()===!0?xt.buffers.color.setClear(0,0,0,0):xt.buffers.color.setClear(1,1,1,1),xt.buffers.depth.setTest(!0),xt.setScissorTest(!1);let ft=g!==this.type;ft&&x.traverse(function(It){It.material&&(Array.isArray(It.material)?It.material.forEach(dt=>dt.needsUpdate=!0):It.material.needsUpdate=!0)});for(let It=0,dt=E.length;It<dt;It++){let wt=E[It],_t=wt.shadow;if(_t===void 0){Xe("WebGLShadowMap:",wt,"has no shadow.");continue}if(_t.autoUpdate===!1&&_t.needsUpdate===!1)continue;s.copy(_t.mapSize);let Vt=_t.getFrameExtents();s.multiply(Vt),r.copy(_t.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Vt.x),s.x=r.x*Vt.x,_t.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Vt.y),s.y=r.y*Vt.y,_t.mapSize.y=r.y));let et=i.state.buffers.depth.getReversed();if(_t.camera._reversedDepth=et,_t.map===null||ft===!0){if(_t.map!==null&&(_t.map.depthTexture!==null&&(_t.map.depthTexture.dispose(),_t.map.depthTexture=null),_t.map.dispose()),this.type===Hr){if(wt.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}_t.map=new gi(s.x,s.y,{format:Ds,type:Bi,minFilter:ri,magFilter:ri,generateMipmaps:!1}),_t.map.texture.name=wt.name+".shadowMap",_t.map.depthTexture=new ps(s.x,s.y,li),_t.map.depthTexture.name=wt.name+".shadowMapDepth",_t.map.depthTexture.format=Yi,_t.map.depthTexture.compareFunction=null,_t.map.depthTexture.minFilter=Dn,_t.map.depthTexture.magFilter=Dn}else wt.isPointLight?(_t.map=new ia(s.x),_t.map.depthTexture=new To(s.x,Oi)):(_t.map=new gi(s.x,s.y),_t.map.depthTexture=new ps(s.x,s.y,Oi)),_t.map.depthTexture.name=wt.name+".shadowMap",_t.map.depthTexture.format=Yi,this.type===Wo?(_t.map.depthTexture.compareFunction=et?Dh:Lh,_t.map.depthTexture.minFilter=ri,_t.map.depthTexture.magFilter=ri):(_t.map.depthTexture.compareFunction=null,_t.map.depthTexture.minFilter=Dn,_t.map.depthTexture.magFilter=Dn);_t.camera.updateProjectionMatrix()}_t.map.isWebGLCubeRenderTarget!==!0&&(_t.map.width!==s.x||_t.map.height!==s.y)&&_t.map.setSize(s.x,s.y);let I=_t.map.isWebGLCubeRenderTarget?6:_t.getViewportCount();wt.isPointLight!==!0&&_t.updateMatrices(wt,A);let O=(_t.camera.layers.mask&4294967294)!==0?_t.camera.layers:A.layers;for(let q=0;q<I;q++){let Q=_t.getCamera(q);if(wt.isPointLight){let G=_t.camera,T=_t.matrix,P=wt.distance||G.far;P!==G.far&&(G.far=P,G.updateProjectionMatrix()),ea.setFromMatrixPosition(wt.matrixWorld),G.position.copy(ea),Hh.copy(G.position),Hh.add(Hx[q]),G.up.copy(Wx[q]),G.lookAt(Hh),G.updateMatrixWorld(),T.makeTranslation(-ea.x,-ea.y,-ea.z),_d.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),_t._frustum.setFromProjectionMatrix(_d,G.coordinateSystem,G.reversedDepth)}if(_t.map.isWebGLCubeRenderTarget)i.setRenderTarget(_t.map,q),i.clear();else{q===0&&(i.setRenderTarget(_t.map),i.clear());let G=_t.getViewport(q);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),xt.viewport(o)}n=_t.getFrustum(q),v(x,A,Q,wt,O,this.type)}_t.isPointLightShadow!==!0&&this.type===Hr&&_(_t,A),_t.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(j,F,st)};function _(E,x){let A=t.update(b);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new gi(s.x,s.y,{format:Ds,type:Bi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,A,u,b,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,A,d,b,null)}function R(E,x,A,j){let F=null,st=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(st!==void 0)F=st;else if(F=A.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let xt=F.uuid,ft=x.uuid,It=c[xt];It===void 0&&(It={},c[xt]=It);let dt=It[ft];dt===void 0&&(dt=F.clone(),It[ft]=dt,x.addEventListener("dispose",D)),F=dt}if(F.visible=x.visible,F.wireframe=x.wireframe,j===Hr?F.side=x.shadowSide!==null?x.shadowSide:x.side:F.side=x.shadowSide!==null?x.shadowSide:f[x.side],F.alphaMap=x.alphaMap,F.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,F.map=x.map,F.clipShadows=x.clipShadows,F.clippingPlanes=x.clippingPlanes,F.clipIntersection=x.clipIntersection,F.displacementMap=x.displacementMap,F.displacementScale=x.displacementScale,F.displacementBias=x.displacementBias,F.wireframeLinewidth=x.wireframeLinewidth,F.linewidth=x.linewidth,A.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let xt=i.properties.get(F);xt.light=A}return F}function v(E,x,A,j,F,st){if(E.visible===!1)return;if(E.layers.test(F)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&st===Hr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let It=t.update(E),dt=E.material;if(Array.isArray(dt)){let wt=It.groups;for(let _t=0,Vt=wt.length;_t<Vt;_t++){let et=wt[_t],I=dt[et.materialIndex];if(I&&I.visible){let O=R(E,I,j,st);E.onBeforeShadow(i,E,x,A,It,O,et),i.renderBufferDirect(A,null,It,O,E,et),E.onAfterShadow(i,E,x,A,It,O,et)}}}else if(dt.visible){let wt=R(E,dt,j,st);E.onBeforeShadow(i,E,x,A,It,wt,null),i.renderBufferDirect(A,null,It,wt,E,null),E.onAfterShadow(i,E,x,A,It,wt,null)}}let ft=E.children;for(let It=0,dt=ft.length;It<dt;It++)v(ft[It],x,A,j,F,st)}function D(E){E.target.removeEventListener("dispose",D);for(let A in c){let j=c[A],F=E.target.uuid;F in j&&(j[F].dispose(),delete j[F])}}}function qx(i,t){function e(){let H=!1,Ut=new bn,St=null,Ht=new bn(0,0,0,0);return{setMask:function(Wt){St!==Wt&&!H&&(i.colorMask(Wt,Wt,Wt,Wt),St=Wt)},setLocked:function(Wt){H=Wt},setClear:function(Wt,te,be,ne,Fe){Fe===!0&&(Wt*=ne,te*=ne,be*=ne),Ut.set(Wt,te,be,ne),Ht.equals(Ut)===!1&&(i.clearColor(Wt,te,be,ne),Ht.copy(Ut))},reset:function(){H=!1,St=null,Ht.set(-1,0,0,0)}}}function n(){let H=!1,Ut=!1,St=null,Ht=null,Wt=null;return{setReversed:function(te){if(Ut!==te){let be=t.get("EXT_clip_control");te?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),Ut=te;let ne=Wt;Wt=null,this.setClear(ne)}},getReversed:function(){return Ut},setTest:function(te){te?U(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(te){St!==te&&!H&&(i.depthMask(te),St=te)},setFunc:function(te){if(Ut&&(te=kf[te]),Ht!==te){switch(te){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ht=te}},setLocked:function(te){H=te},setClear:function(te){Wt!==te&&(Wt=te,Ut&&(te=1-te),i.clearDepth(te))},reset:function(){H=!1,St=null,Ht=null,Wt=null,Ut=!1}}}function s(){let H=!1,Ut=null,St=null,Ht=null,Wt=null,te=null,be=null,ne=null,Fe=null;return{setTest:function(Ie){H||(Ie?U(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(Ie){Ut!==Ie&&!H&&(i.stencilMask(Ie),Ut=Ie)},setFunc:function(Ie,Te,We){(St!==Ie||Ht!==Te||Wt!==We)&&(i.stencilFunc(Ie,Te,We),St=Ie,Ht=Te,Wt=We)},setOp:function(Ie,Te,We){(te!==Ie||be!==Te||ne!==We)&&(i.stencilOp(Ie,Te,We),te=Ie,be=Te,ne=We)},setLocked:function(Ie){H=Ie},setClear:function(Ie){Fe!==Ie&&(i.clearStencil(Ie),Fe=Ie)},reset:function(){H=!1,Ut=null,St=null,Ht=null,Wt=null,te=null,be=null,ne=null,Fe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],b=null,m=!1,g=null,_=null,R=null,v=null,D=null,E=null,x=null,A=new ze(0,0,0),j=0,F=!1,st=null,xt=null,ft=null,It=null,dt=null,wt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_t=!1,Vt=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(Vt=parseFloat(/^WebGL (\d)/.exec(et)[1]),_t=Vt>=1):et.indexOf("OpenGL ES")!==-1&&(Vt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),_t=Vt>=2);let I=null,O={},q=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),G=new bn().fromArray(q),T=new bn().fromArray(Q);function P(H,Ut,St,Ht){let Wt=new Uint8Array(4),te=i.createTexture();i.bindTexture(H,te),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<St;be++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,Ht,0,i.RGBA,i.UNSIGNED_BYTE,Wt):i.texImage2D(Ut+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Wt);return te}let w={};w[i.TEXTURE_2D]=P(i.TEXTURE_2D,i.TEXTURE_2D,1),w[i.TEXTURE_CUBE_MAP]=P(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[i.TEXTURE_2D_ARRAY]=P(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),w[i.TEXTURE_3D]=P(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(i.DEPTH_TEST),o.setFunc(Er),Rt(!1),Zt(fh),U(i.CULL_FACE),J($s);function U(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function V(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function pt(H,Ut){return H===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Ut&&u[i.READ_FRAMEBUFFER]===Ut?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ut),u[i.DRAW_FRAMEBUFFER]=Ut,u[i.READ_FRAMEBUFFER]=Ut,!0):u[H]===Ut?!1:(i.bindFramebuffer(H,Ut),u[H]=Ut,!0)}function ht(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),u[H]||null}function rt(H,Ut){let St=p,Ht=!1;if(H){St=d.get(Ut),St===void 0&&(St=[],d.set(Ut,St));let Wt=H.textures;if(St.length!==Wt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let te=0,be=Wt.length;te<be;te++)St[te]=i.COLOR_ATTACHMENT0+te;St.length=Wt.length,Ht=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Ht=!0);Ht&&i.drawBuffers(St)}function At(H){return b!==H?(i.useProgram(H),b=H,!0):!1}let nt={[Ks]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};nt[uf]=i.MIN,nt[ff]=i.MAX;let mt={[df]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[mh]:i.SRC_ALPHA,[vf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[xf]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[gh]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[wf]:i.ONE_MINUS_CONSTANT_ALPHA};function J(H,Ut,St,Ht,Wt,te,be,ne,Fe,Ie){if(H===$s){m===!0&&(V(i.BLEND),m=!1);return}if(m===!1&&(U(i.BLEND),m=!0),H!==lf){if(H!==g||Ie!==F){if((_!==Ks||D!==Ks)&&(i.blendEquation(i.FUNC_ADD),_=Ks,D=Ks),Ie)switch(H){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",H);break}else switch(H){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dh:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",H);break}R=null,v=null,E=null,x=null,A.set(0,0,0),j=0,g=H,F=Ie}return}Wt=Wt||Ut,te=te||St,be=be||Ht,(Ut!==_||Wt!==D)&&(i.blendEquationSeparate(nt[Ut],nt[Wt]),_=Ut,D=Wt),(St!==R||Ht!==v||te!==E||be!==x)&&(i.blendFuncSeparate(mt[St],mt[Ht],mt[te],mt[be]),R=St,v=Ht,E=te,x=be),(ne.equals(A)===!1||Fe!==j)&&(i.blendColor(ne.r,ne.g,ne.b,Fe),A.copy(ne),j=Fe),g=H,F=!1}function Nt(H,Ut){H.side===Ne?V(i.CULL_FACE):U(i.CULL_FACE);let St=H.side===wn;Ut&&(St=!St),Rt(St),H.blending===Ps&&H.transparent===!1?J($s):J(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ht=H.stencilWrite;a.setTest(Ht),Ht&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ue(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(H){st!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),st=H)}function Zt(H){H!==rf?(U(i.CULL_FACE),H!==xt&&(H===fh?i.cullFace(i.BACK):H===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),xt=H}function Jt(H){H!==ft&&(_t&&i.lineWidth(H),ft=H)}function ue(H,Ut,St){H?(U(i.POLYGON_OFFSET_FILL),(It!==Ut||dt!==St)&&(It=Ut,dt=St,o.getReversed()&&(Ut=-Ut,St=-St),i.polygonOffset(Ut,St))):V(i.POLYGON_OFFSET_FILL)}function lt(H){H?U(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function ot(H){H===void 0&&(H=i.TEXTURE0+wt-1),I!==H&&(i.activeTexture(H),I=H)}function L(H,Ut,St){St===void 0&&(I===null?St=i.TEXTURE0+wt-1:St=I);let Ht=O[St];Ht===void 0&&(Ht={type:void 0,texture:void 0},O[St]=Ht),(Ht.type!==H||Ht.texture!==Ut)&&(I!==St&&(i.activeTexture(St),I=St),i.bindTexture(H,Ut||w[H]),Ht.type=H,Ht.texture=Ut)}function Ft(){let H=O[I];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(H){Ge("WebGLState:",H)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(H){Ge("WebGLState:",H)}}function gt(){try{i.texSubImage2D(...arguments)}catch(H){Ge("WebGLState:",H)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(H){Ge("WebGLState:",H)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Ge("WebGLState:",H)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Ge("WebGLState:",H)}}function C(){try{i.texStorage2D(...arguments)}catch(H){Ge("WebGLState:",H)}}function S(){try{i.texStorage3D(...arguments)}catch(H){Ge("WebGLState:",H)}}function X(){try{i.texImage2D(...arguments)}catch(H){Ge("WebGLState:",H)}}function Ct(){try{i.texImage3D(...arguments)}catch(H){Ge("WebGLState:",H)}}function Dt(H){return f[H]!==void 0?f[H]:i.getParameter(H)}function oe(H,Ut){f[H]!==Ut&&(i.pixelStorei(H,Ut),f[H]=Ut)}function se(H){G.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),G.copy(H))}function vt(H){T.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),T.copy(H))}function Pt(H,Ut){let St=c.get(Ut);St===void 0&&(St=new WeakMap,c.set(Ut,St));let Ht=St.get(H);Ht===void 0&&(Ht=i.getUniformBlockIndex(Ut,H.name),i.uniformBlockBinding(Ut,Ht,Ht),St.set(H,Ht))}function Kt(H,Ut,St){let Wt=c.get(Ut).get(H);l[Wt]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,Wt,St),l[Wt]=St)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},I=null,O={},u={},l={},d=new WeakMap,p=[],b=null,m=!1,g=null,_=null,R=null,v=null,D=null,E=null,x=null,A=new ze(0,0,0),j=0,F=!1,st=null,xt=null,ft=null,It=null,dt=null,G.set(0,0,i.canvas.width,i.canvas.height),T.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:U,disable:V,bindFramebuffer:pt,getBoundFramebuffer:ht,drawBuffers:rt,useProgram:At,setBlending:J,setMaterial:Nt,setFlipSided:Rt,setCullFace:Zt,setLineWidth:Jt,setPolygonOffset:ue,setScissorTest:lt,activeTexture:ot,bindTexture:L,unbindTexture:Ft,compressedTexImage2D:Lt,compressedTexImage3D:zt,texImage2D:X,texImage3D:Ct,pixelStorei:oe,getParameter:Dt,updateUBOMapping:Pt,uniformBlockBinding:Kt,texStorage2D:C,texStorage3D:S,texSubImage2D:gt,texSubImage3D:Mt,compressedTexSubImage2D:kt,compressedTexSubImage3D:$t,scissor:se,viewport:vt,reset:le}}function Yx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,b=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return m?new OffscreenCanvas(C,S):mo("canvas")}function _(C,S,X){let Ct=1,Dt=$t(C);if((Dt.width>X||Dt.height>X)&&(Ct=X/Math.max(Dt.width,Dt.height)),Ct<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let oe=Math.floor(Ct*Dt.width),se=Math.floor(Ct*Dt.height);u===void 0&&(u=g(oe,se));let vt=S?g(oe,se):u;return vt.width=oe,vt.height=se,vt.getContext("2d").drawImage(C,0,0,oe,se),Xe("WebGLRenderer: Texture has been resized from ("+Dt.width+"x"+Dt.height+") to ("+oe+"x"+se+")."),vt}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Dt.width+"x"+Dt.height+")."),C;return C}function R(C){return C.type===li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){i.generateMipmap(C)}function D(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,S,X,Ct,Dt,oe=!1){if(C!==null){if(i[C]!==void 0)return i[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let se;Ct&&(se=t.get("EXT_texture_norm16"),se||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let vt=S;if(S===i.RED&&(X===i.FLOAT&&(vt=i.R32F),X===i.HALF_FLOAT&&(vt=i.R16F),X===i.UNSIGNED_BYTE&&(vt=i.R8),X===i.UNSIGNED_SHORT&&se&&(vt=se.R16_EXT),X===i.SHORT&&se&&(vt=se.R16_SNORM_EXT)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(vt=i.R8UI),X===i.UNSIGNED_SHORT&&(vt=i.R16UI),X===i.UNSIGNED_INT&&(vt=i.R32UI),X===i.BYTE&&(vt=i.R8I),X===i.SHORT&&(vt=i.R16I),X===i.INT&&(vt=i.R32I)),S===i.RG&&(X===i.FLOAT&&(vt=i.RG32F),X===i.HALF_FLOAT&&(vt=i.RG16F),X===i.UNSIGNED_BYTE&&(vt=i.RG8),X===i.UNSIGNED_SHORT&&se&&(vt=se.RG16_EXT),X===i.SHORT&&se&&(vt=se.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(vt=i.RG8UI),X===i.UNSIGNED_SHORT&&(vt=i.RG16UI),X===i.UNSIGNED_INT&&(vt=i.RG32UI),X===i.BYTE&&(vt=i.RG8I),X===i.SHORT&&(vt=i.RG16I),X===i.INT&&(vt=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),X===i.UNSIGNED_INT&&(vt=i.RGB32UI),X===i.BYTE&&(vt=i.RGB8I),X===i.SHORT&&(vt=i.RGB16I),X===i.INT&&(vt=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),X===i.UNSIGNED_INT&&(vt=i.RGBA32UI),X===i.BYTE&&(vt=i.RGBA8I),X===i.SHORT&&(vt=i.RGBA16I),X===i.INT&&(vt=i.RGBA32I)),S===i.RGB&&(X===i.UNSIGNED_SHORT&&se&&(vt=se.RGB16_EXT),X===i.SHORT&&se&&(vt=se.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(vt=i.R11F_G11F_B10F)),S===i.RGBA){let Pt=oe?po:rn.getTransfer(Dt);X===i.FLOAT&&(vt=i.RGBA32F),X===i.HALF_FLOAT&&(vt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(vt=Pt===pn?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&se&&(vt=se.RGBA16_EXT),X===i.SHORT&&se&&(vt=se.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function x(C,S){let X;return C?S===null||S===Oi||S===js?X=i.DEPTH24_STENCIL8:S===li?X=i.DEPTH32F_STENCIL8:S===Wr&&(X=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Oi||S===js?X=i.DEPTH_COMPONENT24:S===li?X=i.DEPTH_COMPONENT32F:S===Wr&&(X=i.DEPTH_COMPONENT16),X}function A(C,S){return R(C)===!0||C.isFramebufferTexture&&C.minFilter!==Dn&&C.minFilter!==ri?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function j(C){let S=new WeakRef(C);n.get(C).__ref=S,p.add(S),b.register(C,S,S)}function F(C){let S=n.get(C).__ref;S!==void 0&&(p.delete(S),b.unregister(S))}function st(C){ft(C.target)}function xt(C){It(C.target)}function ft(C){C.removeEventListener("dispose",st),F(C),wt(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function It(C){C.removeEventListener("dispose",xt),F(C),Vt(C)}function dt(){for(let C of p){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?It(S):ft(S))}p.clear(),f.clear()}function wt(C){let S=n.get(C);if(S.__webglInit===void 0)return;let X=C.source,Ct=d.get(X);if(Ct){let Dt=Ct[S.__cacheKey];Dt.usedTimes--,Dt.usedTimes===0&&_t(C),Object.keys(Ct).length===0&&d.delete(X)}n.remove(C)}function _t(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let X=C.source,Ct=d.get(X);delete Ct[S.__cacheKey],o.memory.textures--}function Vt(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&ft(X),C.isWebGLCubeRenderTarget)for(let Dt=0;Dt<6;Dt++){if(Array.isArray(S.__webglFramebuffer[Dt]))for(let oe=0;oe<S.__webglFramebuffer[Dt].length;oe++)i.deleteFramebuffer(S.__webglFramebuffer[Dt][oe]);else i.deleteFramebuffer(S.__webglFramebuffer[Dt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Dt])}else{if(Array.isArray(S.__webglFramebuffer))for(let Dt=0;Dt<S.__webglFramebuffer.length;Dt++)i.deleteFramebuffer(S.__webglFramebuffer[Dt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Dt=0;Dt<S.__webglColorRenderbuffer.length;Dt++)S.__webglColorRenderbuffer[Dt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Dt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Ct=C.textures;for(let Dt=0,oe=Ct.length;Dt<oe;Dt++){let se=n.get(Ct[Dt]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(Ct[Dt])}n.remove(C)}let et=0;function I(){et=0}function O(){return et}function q(C){et=C}function Q(){let C=et;return C>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),et+=1,C}function G(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function T(C,S){let X=n.get(C);if(C.isVideoTexture&&Mt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let Ct=C.image;if(Ct===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,C,S);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function P(C,S){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){J(X,C,S);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function w(C,S){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){J(X,C,S);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function U(C,S){let X=n.get(C);if(C.version>0&&X.__version!==C.version){Nt(X,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}let V={[Cn]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},pt={[Dn]:i.NEAREST,[wl]:i.NEAREST_MIPMAP_NEAREST,[wh]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[Rf]:i.LINEAR_MIPMAP_NEAREST,[Qs]:i.LINEAR_MIPMAP_LINEAR},ht={[Lf]:i.NEVER,[Nh]:i.ALWAYS,[Df]:i.LESS,[Lh]:i.LEQUAL,[Nf]:i.EQUAL,[Dh]:i.GEQUAL,[Uf]:i.GREATER,[Ff]:i.NOTEQUAL};function rt(C,S){let X=S.magFilter,Ct=S.minFilter;if(S.type===li&&S.format!==Yi&&S.format!==Qi&&t.has("OES_texture_float_linear")===!1&&((X!==Dn||Ct!==Dn&&Ct!==wl)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Dn,Ct=Ct!==Dn&&Ct!==ri&&S.mipmaps.length>0?wl:Dn),i.texParameteri(C,i.TEXTURE_WRAP_S,V[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,V[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,V[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,pt[X]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,pt[Ct]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Dn||S.minFilter!==wh&&S.minFilter!==Qs||S.type===li&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function At(C,S){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",st),j(S));let Ct=S.source,Dt=d.get(Ct);Dt===void 0&&(Dt={},d.set(Ct,Dt));let oe=G(S);if(oe!==C.__cacheKey){Dt[oe]===void 0&&(Dt[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),Dt[oe].usedTimes++;let se=Dt[C.__cacheKey];se!==void 0&&(Dt[C.__cacheKey].usedTimes--,se.usedTimes===0&&_t(S)),C.__cacheKey=oe,C.__webglTexture=Dt[oe].texture}return X}function nt(C,S,X){return Math.floor(Math.floor(C/X)/S)}function mt(C,S,X,Ct){let oe=C.updateRanges;if(oe.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,X,Ct,S.data);else{oe.sort((le,H)=>le.start-H.start);let se=0;for(let le=1;le<oe.length;le++){let H=oe[se],Ut=oe[le],St=H.start+H.count,Ht=nt(Ut.start,S.width,4),Wt=nt(H.start,S.width,4);Ut.start<=St+1&&Ht===Wt&&nt(Ut.start+Ut.count-1,S.width,4)===Ht?H.count=Math.max(H.count,Ut.start+Ut.count-H.start):(++se,oe[se]=Ut)}oe.length=se+1;let vt=e.getParameter(i.UNPACK_ROW_LENGTH),Pt=e.getParameter(i.UNPACK_SKIP_PIXELS),Kt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let le=0,H=oe.length;le<H;le++){let Ut=oe[le],St=Math.floor(Ut.start/4),Ht=Math.ceil(Ut.count/4),Wt=St%S.width,te=Math.floor(St/S.width),be=Ht,ne=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,te),e.texSubImage2D(i.TEXTURE_2D,0,Wt,te,be,ne,X,Ct,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,vt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt)}}function J(C,S,X){let Ct=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Ct=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Ct=i.TEXTURE_3D);let Dt=At(C,S),oe=S.source;e.bindTexture(Ct,C.__webglTexture,i.TEXTURE0+X);let se=n.get(oe);if(oe.version!==se.__version||Dt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ne=rn.getPrimaries(rn.workingColorSpace),Fe=S.colorSpace===ki?null:rn.getPrimaries(S.colorSpace),Ie=S.colorSpace===ki||ne===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Pt=_(S.image,!1,s.maxTextureSize);Pt=kt(S,Pt);let Kt=r.convert(S.format,S.colorSpace),le=r.convert(S.type),H=E(S.internalFormat,Kt,le,S.normalized,S.colorSpace,S.isVideoTexture);rt(Ct,S);let Ut,St=S.mipmaps,Ht=S.isVideoTexture!==!0,Wt=se.__version===void 0||Dt===!0,te=oe.dataReady,be=A(S,Pt);if(S.isDepthTexture)H=x(S.format===Qi,S.type),Wt&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,H,Pt.width,Pt.height):e.texImage2D(i.TEXTURE_2D,0,H,Pt.width,Pt.height,0,Kt,le,null));else if(S.isDataTexture)if(St.length>0){Ht&&Wt&&e.texStorage2D(i.TEXTURE_2D,be,H,St[0].width,St[0].height);for(let ne=0,Fe=St.length;ne<Fe;ne++)Ut=St[ne],Ht?te&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ut.width,Ut.height,Kt,le,Ut.data):e.texImage2D(i.TEXTURE_2D,ne,H,Ut.width,Ut.height,0,Kt,le,Ut.data);S.generateMipmaps=!1}else Ht?(Wt&&e.texStorage2D(i.TEXTURE_2D,be,H,Pt.width,Pt.height),te&&mt(S,Pt,Kt,le)):e.texImage2D(i.TEXTURE_2D,0,H,Pt.width,Pt.height,0,Kt,le,Pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ht&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,be,H,St[0].width,St[0].height,Pt.depth);for(let ne=0,Fe=St.length;ne<Fe;ne++)if(Ut=St[ne],S.format!==zi)if(Kt!==null)if(Ht){if(te)if(S.layerUpdates.size>0){let Ie=Gh(Ut.width,Ut.height,S.format,S.type);for(let Te of S.layerUpdates){let We=Ut.data.subarray(Te*Ie/Ut.data.BYTES_PER_ELEMENT,(Te+1)*Ie/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Te,Ut.width,Ut.height,1,Kt,We)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ut.width,Ut.height,Pt.depth,Kt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,H,Ut.width,Ut.height,Pt.depth,0,Ut.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?te&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ut.width,Ut.height,Pt.depth,Kt,le,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ne,H,Ut.width,Ut.height,Pt.depth,0,Kt,le,Ut.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ht&&Wt&&e.texStorage2D(i.TEXTURE_2D,be,H,St[0].width,St[0].height);for(let ne=0,Fe=St.length;ne<Fe;ne++)Ut=St[ne],S.format!==zi?Kt!==null?Ht?te&&e.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Ut.width,Ut.height,Kt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,ne,H,Ut.width,Ut.height,0,Ut.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?te&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ut.width,Ut.height,Kt,le,Ut.data):e.texImage2D(i.TEXTURE_2D,ne,H,Ut.width,Ut.height,0,Kt,le,Ut.data)}else if(S.isDataArrayTexture)if(Ht){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,be,H,Pt.width,Pt.height,Pt.depth),te)if(S.layerUpdates.size>0){let ne=Gh(Pt.width,Pt.height,S.format,S.type);for(let Fe of S.layerUpdates){let Ie=Pt.data.subarray(Fe*ne/Pt.data.BYTES_PER_ELEMENT,(Fe+1)*ne/Pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,Pt.width,Pt.height,1,Kt,le,Ie)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,Kt,le,Pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,Pt.width,Pt.height,Pt.depth,0,Kt,le,Pt.data);else if(S.isData3DTexture)Ht?(Wt&&e.texStorage3D(i.TEXTURE_3D,be,H,Pt.width,Pt.height,Pt.depth),te&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,Kt,le,Pt.data)):e.texImage3D(i.TEXTURE_3D,0,H,Pt.width,Pt.height,Pt.depth,0,Kt,le,Pt.data);else if(S.isFramebufferTexture){if(Wt)if(Ht)e.texStorage2D(i.TEXTURE_2D,be,H,Pt.width,Pt.height);else{let ne=Pt.width,Fe=Pt.height;for(let Ie=0;Ie<be;Ie++)e.texImage2D(i.TEXTURE_2D,Ie,H,ne,Fe,0,Kt,le,null),ne>>=1,Fe>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Pt.hasAttribute("drawable")||Pt.setAttribute("drawable",""),Pt.parentNode!==ne){ne.appendChild(Pt),f.add(S),ne.onpaint=We=>{let gn=We.changedElements;for(let Hn of f)gn.includes(Hn.image)&&(Hn.needsUpdate=!0)},ne.requestPaint();return}let Fe;try{Fe=ne.getElementImageDefaultSize(Pt)}catch(We){if(We.name!=="InvalidStateError")throw We;ne.requestPaint();return}let Ie=Math.ceil(Fe.width),Te=Math.ceil(Fe.height);if(Ie===0||Te===0)return;(Wt||C.__width!==Ie||C.__height!==Te)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ie,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ie,C.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Pt,{width:Ie,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(Ht&&Wt){let ne=$t(St[0]);e.texStorage2D(i.TEXTURE_2D,be,H,ne.width,ne.height)}for(let ne=0,Fe=St.length;ne<Fe;ne++)Ut=St[ne],Ht?te&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Kt,le,Ut):e.texImage2D(i.TEXTURE_2D,ne,H,Kt,le,Ut);S.generateMipmaps=!1}else if(Ht){if(Wt){let ne=$t(Pt);e.texStorage2D(i.TEXTURE_2D,be,H,ne.width,ne.height)}te&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Kt,le,Pt)}else e.texImage2D(i.TEXTURE_2D,0,H,Kt,le,Pt);R(S)&&S.mipmapsAutoUpdate===!0&&v(Ct),se.__version=oe.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Nt(C,S,X){if(S.image.length!==6)return;let Ct=At(C,S),Dt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let oe=n.get(Dt);if(Dt.version!==oe.__version||Ct===!0){e.activeTexture(i.TEXTURE0+X);let se=rn.getPrimaries(rn.workingColorSpace),vt=S.colorSpace===ki?null:rn.getPrimaries(S.colorSpace),Pt=S.colorSpace===ki||se===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Kt=S.isCompressedTexture||S.image[0].isCompressedTexture,le=S.image[0]&&S.image[0].isDataTexture,H=[];for(let Te=0;Te<6;Te++)!Kt&&!le?H[Te]=_(S.image[Te],!0,s.maxCubemapSize):H[Te]=le?S.image[Te].image:S.image[Te],H[Te]=kt(S,H[Te]);let Ut=H[0],St=r.convert(S.format,S.colorSpace),Ht=r.convert(S.type),Wt=E(S.internalFormat,St,Ht,S.normalized,S.colorSpace),te=S.isVideoTexture!==!0,be=oe.__version===void 0||Ct===!0,ne=Dt.dataReady,Fe=A(S,Ut);rt(i.TEXTURE_CUBE_MAP,S);let Ie;if(S.isDepthTexture){if(Wt=x(S.format===Qi,S.type),be)if(te)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Wt,Ut.width,Ut.height);else for(let Te=0;Te<6;Te++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Wt,Ut.width,Ut.height,0,St,Ht,null)}else if(Kt){te&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Wt,Ut.width,Ut.height);for(let Te=0;Te<6;Te++){Ie=H[Te].mipmaps;for(let We=0;We<Ie.length;We++){let gn=Ie[We];S.format!==zi?St!==null?te?ne&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,0,0,gn.width,gn.height,St,gn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,Wt,gn.width,gn.height,0,gn.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,0,0,gn.width,gn.height,St,Ht,gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,Wt,gn.width,gn.height,0,St,Ht,gn.data)}}}else{if(Ie=S.mipmaps,te&&be){Ie.length>0&&Fe++;let Te=$t(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Wt,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(le){te?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,H[Te].width,H[Te].height,St,Ht,H[Te].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Wt,H[Te].width,H[Te].height,0,St,Ht,H[Te].data);for(let We=0;We<Ie.length;We++){let Hn=Ie[We].image[Te].image;te?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,0,0,Hn.width,Hn.height,St,Ht,Hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,Wt,Hn.width,Hn.height,0,St,Ht,Hn.data)}}else{te?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,St,Ht,H[Te]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Wt,St,Ht,H[Te]);for(let We=0;We<Ie.length;We++){let gn=Ie[We];te?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,0,0,St,Ht,gn.image[Te]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,Wt,St,Ht,gn.image[Te])}}}R(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),oe.__version=Dt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Rt(C,S,X,Ct,Dt,oe){let se=r.convert(X.format,X.colorSpace),vt=r.convert(X.type),Pt=E(X.internalFormat,se,vt,X.normalized,X.colorSpace),Kt=n.get(S),le=n.get(X);if(le.__renderTarget=S,!Kt.__hasExternalTextures){let H=Math.max(1,S.width>>oe),Ut=Math.max(1,S.height>>oe);Dt===i.TEXTURE_3D||Dt===i.TEXTURE_2D_ARRAY?e.texImage3D(Dt,oe,Pt,H,Ut,S.depth,0,se,vt,null):e.texImage2D(Dt,oe,Pt,H,Ut,0,se,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,Dt,le.__webglTexture,0,zt(S)):(Dt===i.TEXTURE_2D||Dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ct,Dt,le.__webglTexture,oe),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(C,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let Ct=S.depthTexture,Dt=Ct&&Ct.isDepthTexture?Ct.type:null,oe=x(S.stencilBuffer,Dt),se=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),oe,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,oe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,C)}else{let Ct=S.textures;for(let Dt=0;Dt<Ct.length;Dt++){let oe=Ct[Dt],se=r.convert(oe.format,oe.colorSpace),vt=r.convert(oe.type),Pt=E(oe.internalFormat,se,vt,oe.normalized,oe.colorSpace);gt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),Pt,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),Pt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(C,S,X){let Ct=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Dt=n.get(S.depthTexture);Dt.__renderTarget=S;let oe=Ct?S.depthTexture.image[0]:S.depthTexture.image;(!Dt.__webglTexture||oe.width!==S.width||oe.height!==S.height)&&(oe.width=S.width,oe.height=S.height,S.depthTexture.needsUpdate=!0),Ct?U(S.depthTexture,0):T(S.depthTexture,0);let se=Dt.__webglTexture,vt=zt(S),Pt=Ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Kt=S.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Yi)gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Kt,Pt,se,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,Kt,Pt,se,0);else if(S.depthTexture.format===Qi)gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Kt,Pt,se,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,Kt,Pt,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(C){let S=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Ct=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Ct){let Dt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Ct.removeEventListener("dispose",Dt)};Ct.addEventListener("dispose",Dt),S.__depthDisposeCallback=Dt}S.__boundDepthTexture=Ct}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let Ct=0;Ct<6;Ct++)Jt(S.__webglFramebuffer[Ct],C,Ct);else C.texture.mipmaps.length>0?Jt(S.__webglFramebuffer[0],C,0):Jt(S.__webglFramebuffer,C,0);else if(X){S.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Ct]),S.__webglDepthbuffer[Ct]===void 0)S.__webglDepthbuffer[Ct]=i.createRenderbuffer(),Zt(S.__webglDepthbuffer[Ct],C,!1);else{let Dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer[Ct];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,oe)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Zt(S.__webglDepthbuffer,C,!1);else{let Dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,oe)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(C,S,X){let Ct=n.get(C);S!==void 0&&Rt(Ct.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ue(C)}function ot(C){let S=C.texture,X=n.get(C),Ct=n.get(S);C.addEventListener("dispose",xt),j(C);let Dt=C.textures,oe=C.isWebGLCubeRenderTarget===!0,se=Dt.length>1;if(se||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture()),Ct.__version=S.version,o.memory.textures++),oe){X.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(S.mipmaps.length>0){X.__webglFramebuffer[vt]=[];for(let Pt=0;Pt<S.mipmaps.length;Pt++)X.__webglFramebuffer[vt][Pt]=i.createFramebuffer()}else X.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){X.__webglFramebuffer=[];for(let vt=0;vt<S.mipmaps.length;vt++)X.__webglFramebuffer[vt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(se)for(let vt=0,Pt=Dt.length;vt<Pt;vt++){let Kt=n.get(Dt[vt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&gt(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let vt=0;vt<Dt.length;vt++){let Pt=Dt[vt];X.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[vt]);let Kt=r.convert(Pt.format,Pt.colorSpace),le=r.convert(Pt.type),H=E(Pt.internalFormat,Kt,le,Pt.normalized,Pt.colorSpace,C.isXRRenderTarget===!0),Ut=zt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,H,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,X.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){e.bindTexture(i.TEXTURE_CUBE_MAP,Ct.__webglTexture),rt(i.TEXTURE_CUBE_MAP,S);for(let vt=0;vt<6;vt++)if(S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)Rt(X.__webglFramebuffer[vt][Pt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt);else Rt(X.__webglFramebuffer[vt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);R(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(se){for(let vt=0,Pt=Dt.length;vt<Pt;vt++){let Kt=Dt[vt],le=n.get(Kt),H=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(H=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,le.__webglTexture),rt(H,Kt),Rt(X.__webglFramebuffer,C,Kt,i.COLOR_ATTACHMENT0+vt,H,0),R(Kt)&&v(H)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Ct.__webglTexture),rt(vt,S),S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)Rt(X.__webglFramebuffer[Pt],C,S,i.COLOR_ATTACHMENT0,vt,Pt);else Rt(X.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,vt,0);R(S)?v(vt):S.mipmaps.length>0&&i.texParameteri(vt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ue(C)}function L(C){let S=C.textures;for(let X=0,Ct=S.length;X<Ct;X++){let Dt=S[X];if(R(Dt)&&Dt.mipmapsAutoUpdate===!0){let oe=D(C),se=n.get(Dt).__webglTexture;e.bindTexture(oe,se),v(oe),e.unbindTexture()}}}let Ft=[];function Lt(C){if(C.samples>0){if(gt(C)===!1){let S=C.textures,X=C.width,Ct=C.height,Dt=i.COLOR_BUFFER_BIT,oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(C),vt=S.length>1;if(vt)for(let Kt=0;Kt<S.length;Kt++)e.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let Kt=0;Kt<S.length;Kt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Dt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Dt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[Kt]);let le=n.get(S[Kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,X,Ct,0,0,X,Ct,Dt,i.NEAREST),l===!0&&(Ft.length=0,Ft.push(i.COLOR_ATTACHMENT0+Kt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ft.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Kt=0;Kt<S.length;Kt++){e.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,se.__webglColorRenderbuffer[Kt]);let le=n.get(S[Kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function zt(C){return Math.min(s.maxSamples,C.samples)}function gt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Mt(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function kt(C,S){let X=C.colorSpace,Ct=C.format,Dt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==fo&&X!==ki&&(rn.getTransfer(X)===pn?(Ct!==zi||Dt!==ui)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",X)),S}function $t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=I,this.getTextureUnits=O,this.setTextureUnits=q,this.setTexture2D=T,this.setTexture2DArray=P,this.setTexture3D=w,this.setTextureCube=U,this.rebindTextures=lt,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=gt,this.dispose=dt}function Zx(i,t){function e(n,s=ki){let r,o=rn.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Eh)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===Bi)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Ph)return i.RGB;if(n===zi)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===Zo||n===Jo||n===$o||n===Ko)if(o===pn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Qo||n===Vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return o===pn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qo)return r.COMPRESSED_RG11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return o===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===pn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===ac||n===jo||n===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ti({vertexShader:Jx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends Zi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,b=typeof XRWebGLBinding<"u",m=new Kh,g={},_=e.getContextAttributes(),R=null,v=null,D=[],E=[],x=new me,A=null,j=null,F=new si;F.viewport=new bn;let st=new si;st.viewport=new bn;let xt=[F,st],ft=new Tl,It=null,dt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let T=D[G];return T===void 0&&(T=new Pr,D[G]=T),T.getTargetRaySpace()},this.getControllerGrip=function(G){let T=D[G];return T===void 0&&(T=new Pr,D[G]=T),T.getGripSpace()},this.getHand=function(G){let T=D[G];return T===void 0&&(T=new Pr,D[G]=T),T.getHandSpace()};function wt(G){let T=E.indexOf(G.inputSource);if(T===-1)return;let P=D[T];P!==void 0&&(P.update(G.inputSource,G.frame,c||o),P.dispatchEvent({type:G.type,data:G.inputSource}))}function _t(){s.removeEventListener("select",wt),s.removeEventListener("selectstart",wt),s.removeEventListener("selectend",wt),s.removeEventListener("squeeze",wt),s.removeEventListener("squeezestart",wt),s.removeEventListener("squeezeend",wt),s.removeEventListener("end",_t),s.removeEventListener("inputsourceschange",Vt);for(let G=0;G<D.length;G++){let T=E[G];T!==null&&(E[G]=null,D[G].disconnect(T))}It=null,dt=null,m.reset();for(let G in g)delete g[G];if(t.setRenderTarget(R),d=null,u=null,f=null,s=null,v=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(x.width,x.height,!1),j!==null){let G=j.camera;G.fov=j.fov,G.zoom=j.zoom,G.updateProjectionMatrix(),j=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",wt),s.addEventListener("selectstart",wt),s.addEventListener("selectend",wt),s.addEventListener("squeeze",wt),s.addEventListener("squeezestart",wt),s.addEventListener("squeezeend",wt),s.addEventListener("end",_t),s.addEventListener("inputsourceschange",Vt),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let P=null,w=null,U=null;_.depth&&(U=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,P=_.stencil?Qi:Yi,w=_.stencil?js:Oi);let V={colorFormat:e.RGBA8,depthFormat:U,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(V),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new gi(u.textureWidth,u.textureHeight,{format:zi,type:ui,depthTexture:new ps(u.textureWidth,u.textureHeight,w,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let P={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,P),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new gi(d.framebufferWidth,d.framebufferHeight,{format:zi,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Vt(G){for(let T=0;T<G.removed.length;T++){let P=G.removed[T],w=E.indexOf(P);w>=0&&(E[w]=null,D[w].disconnect(P))}for(let T=0;T<G.added.length;T++){let P=G.added[T],w=E.indexOf(P);if(w===-1){for(let V=0;V<D.length;V++)if(V>=E.length){E.push(P),w=V;break}else if(E[V]===null){E[V]=P,w=V;break}if(w===-1)break}let U=D[w];U&&U.connect(P)}}function et(G,T){T===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(T.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let T=G.near,P=G.far;m.texture!==null&&(m.depthNear>0&&(T=m.depthNear),m.depthFar>0&&(P=m.depthFar)),ft.near=st.near=F.near=T,ft.far=st.far=F.far=P,(It!==ft.near||dt!==ft.far)&&(s.updateRenderState({depthNear:ft.near,depthFar:ft.far}),It=ft.near,dt=ft.far),ft.layers.mask=G.layers.mask|6,F.layers.mask=ft.layers.mask&-5,st.layers.mask=ft.layers.mask&-3;let w=G.parent,U=ft.cameras;et(ft,w);for(let V=0;V<U.length;V++)et(U[V],w);ft.projectionMatrix.copy(F.projectionMatrix),ft.projectionMatrixInverse.copy(F.projectionMatrixInverse),j===null&&G.isPerspectiveCamera&&(j={camera:G,fov:G.fov,zoom:G.zoom}),I(G,ft,w)};function I(G,T,P){P===null?G.matrix.copy(T.matrixWorld):(G.matrix.copy(P.matrixWorld),G.matrix.invert(),G.matrix.multiply(T.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(T.projectionMatrix),G.projectionMatrixInverse.copy(T.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=tl*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return ft},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(ft)},this.getCameraTexture=function(G){return g[G]};let O=null;function q(G,T){if(h=T.getViewerPose(c||o),p=T,h!==null){let P=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let w=!1;P.length!==ft.cameras.length&&(ft.cameras.length=0,w=!0);for(let ht=0;ht<P.length;ht++){let rt=P[ht],At=null;if(d!==null)At=d.getViewport(rt);else{let mt=f.getViewSubImage(u,rt);At=mt.viewport,ht===0&&(t.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(v))}let nt=xt[ht];nt===void 0&&(nt=new si,nt.layers.enable(ht),nt.viewport=new bn,xt[ht]=nt),nt.matrix.fromArray(rt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(rt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(At.x,At.y,At.width,At.height),ht===0&&(ft.matrix.copy(nt.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale)),w===!0&&ft.cameras.push(nt)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let ht=f.getDepthInformation(P[0]);ht&&ht.isValid&&ht.texture&&m.init(ht,s.renderState)}if(U&&U.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let ht=0;ht<P.length;ht++){let rt=P[ht].camera;if(rt){let At=g[rt];At||(At=new wo,g[rt]=At);let nt=f.getCameraImage(rt);At.sourceTexture=nt}}}}for(let P=0;P<D.length;P++){let w=E[P],U=D[P];w!==null&&U!==void 0&&U.update(w,T,c||o)}O&&O(G,T),T.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:T}),p=null}let Q=new yd;Q.setAnimationLoop(q),this.setAnimationLoop=function(G){O=G},this.dispose=function(){}}},Kx=new qe,Cd=new Ye;Cd.set(-1,0,0,0,1,0,0,0,1);function Qx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Bh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,R,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,R):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),R=_.envMap,v=_.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(v)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,R){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=R*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jx(i,t,e,n){let s={},r={};function o(_,R){let v=R.program;n.uniformBlockBinding(_,v,s[_.id])}function a(_,R){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",m));let D=R.program;n.updateUBOMapping(_,D);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let R=i.createBuffer(),v=_.__size,D=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,v,D),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(_){let R=s[_.id],v=_.uniforms,D=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,x=v.length;E<x;E++){let A=v[E];if(Array.isArray(A))for(let j=0,F=A.length;j<F;j++)h(A[j],E,j,D);else h(A,E,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,R,v,D){if(u(_,R,v,D)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let A=0;for(let j=0;j<x.length;j++){let F=x[j],st=b(F,!0);f(F,_.__data,A),A+=st.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function f(_,R,v){typeof _=="number"||typeof _=="boolean"?R[v]=_:_.isMatrix3?(R[v]=_.elements[0],R[v+1]=_.elements[1],R[v+2]=_.elements[2],R[v+3]=0,R[v+4]=_.elements[3],R[v+5]=_.elements[4],R[v+6]=_.elements[5],R[v+7]=0,R[v+8]=_.elements[6],R[v+9]=_.elements[7],R[v+10]=_.elements[8],R[v+11]=0):ArrayBuffer.isView(_)?R.set(_.subarray(0,R.length-v),v):_.toArray(R,v)}function u(_,R,v,D){let E=_.value,x=R+"_"+v;if(Array.isArray(E)){D[x]===void 0&&(D[x]=[]);let A=D[x],j=!1;for(let F=0;F<E.length;F++)d(E[F],A,F)===!0&&(j=!0);return j}return d(E,D,x)}function d(_,R,v){if(R[v]===void 0)return typeof _=="number"||typeof _=="boolean"?R[v]=_:ArrayBuffer.isView(_)?R[v]=_.slice():R[v]=_.clone(),!0;{let D=R[v];if(typeof _=="number"||typeof _=="boolean"){if(D!==_)return R[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(D.equals(_)===!1)return D.copy(_),!0}}return!1}function p(_){let R=_.uniforms,v=0,D=16;for(let x=0,A=R.length;x<A;x++){let j=Array.isArray(R[x])?R[x]:[R[x]];for(let F=0,st=j.length;F<st;F++){let xt=j[F],ft=Array.isArray(xt.value)?xt.value:[xt.value],It=Array.isArray(R[x])||Array.isArray(xt.value),dt=v;for(let _t=0,Vt=ft.length;_t<Vt;_t++){let et=ft[_t],I=b(et,It),O=v%D,q=O%I.boundary,Q=O+q;v+=q,Q!==0&&D-Q<I.storage&&(v+=D-Q),_t===0&&(dt=v),v+=I.storage}let wt=xt.type==="int"?Int32Array:xt.type==="uint"?Uint32Array:Float32Array;xt.__data=new wt((v-dt)/Float32Array.BYTES_PER_ELEMENT),xt.__offset=dt}}let E=v%D;return E>0&&(v+=D-E),_.__size=v,_.__cache={},this}function b(_,R){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),R===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let R=_.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var t_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function e_(){return ji===null&&(ji=new So(t_,16,16,Ds,Bi),ji.name="DFG_LUT",ji.minFilter=ri,ji.magFilter=ri,ji.wrapS=Wi,ji.wrapT=Wi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var xc=class{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ui}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let b=d,m=new Set([Ll,Pl,Il]),g=new Set([ui,Oi,Wr,js,El,Rl]),_=new Uint32Array(4),R=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,E=null,x=[],A=[],j=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,st=!1,xt=null,ft=null,It=null,dt=null;this._outputColorSpace=qn;let wt=0,_t=0,Vt=null,et=-1,I=null,O=new bn,q=new bn,Q=null,G=new ze(0),T=0,P=e.width,w=e.height,U=1,V=null,pt=null,ht=new bn(0,0,P,w),rt=new bn(0,0,P,w),At=!1,nt=new bs,mt=new sl,J=!1,Nt=!1,Rt=new qe,Zt=new at,Jt=new bn,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ot(){return Vt===null?U:1}let L=n;function Ft(M,it){return e.getContext(M,it)}let Lt,zt,gt,Mt,kt,$t,C,S,X,Ct,Dt,oe,se,vt,Pt,Kt,le,H,Ut,St,Ht,Wt,te;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Fe,!1),e.addEventListener("webglcontextrestored",Ie,!1),e.addEventListener("webglcontextcreationerror",Te,!1),L===null){let it="webgl2";if(L=Ft(it,M),L===null)throw Ft(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(M){throw e.removeEventListener("webglcontextlost",Fe,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",Te,!1),Ge("WebGLRenderer: "+M.message),M}function be(){Lt=new f1(L),Lt.init(),Ht=new Zx(L,Lt),zt=new e1(L,Lt,t,Ht),gt=new qx(L,Lt),zt.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),ft=L.createFramebuffer(),It=L.createFramebuffer(),dt=L.createFramebuffer(),Mt=new m1(L),kt=new Lx,$t=new Yx(L,Lt,gt,kt,zt,Ht,Mt),C=new u1(F),S=new pm(L),Wt=new jg(L,S),X=new d1(L,S,Mt,Wt),Ct=new x1(L,X,S,Wt,Mt),H=new g1(L,zt,$t),Pt=new n1(kt),Dt=new Px(F,C,Lt,zt,Wt,Pt),oe=new Qx(F,kt),se=new Nx,vt=new kx(Lt),le=new Qg(F,C,gt,Ct,p,l),Kt=new Xx(F,Ct,zt),te=new jx(L,Mt,zt,gt),Ut=new t1(L,Lt,Mt),St=new p1(L,Lt,Mt),Mt.programs=Dt.programs,F.capabilities=zt,F.extensions=Lt,F.properties=kt,F.renderLists=se,F.shadowMap=Kt,F.state=gt,F.info=Mt}b!==ui&&(j=new y1(b,e.width,e.height,a,s,r));let ne=new Qh(F,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=Lt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Lt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(M){M===void 0||M===U||(U=M,this.setSize(P,w,!1))},this.getSize=function(M){return M.set(P,w)},this.setSize=function(M,it,K=!0){if(ne.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}P=M,w=it,e.width=Math.floor(M*U),e.height=Math.floor(it*U),K===!0&&(e.style.width=M+"px",e.style.height=it+"px"),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,M,it)},this.getDrawingBufferSize=function(M){return M.set(P*U,w*U).floor()},this.setDrawingBufferSize=function(M,it,K){P=M,w=it,U=K,e.width=Math.floor(M*K),e.height=Math.floor(it*K),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,M,it)},this.setEffects=function(M){if(b===ui){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let it=0;it<M.length;it++)if(M[it].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}j.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(O)},this.getViewport=function(M){return M.copy(ht)},this.setViewport=function(M,it,K,ct){M.isVector4?ht.set(M.x,M.y,M.z,M.w):ht.set(M,it,K,ct),gt.viewport(O.copy(ht).multiplyScalar(ot()).round())},this.getScissor=function(M){return M.copy(rt)},this.setScissor=function(M,it,K,ct){M.isVector4?rt.set(M.x,M.y,M.z,M.w):rt.set(M,it,K,ct),gt.scissor(q.copy(rt).multiplyScalar(ot()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(M){gt.setScissorTest(At=M)},this.setOpaqueSort=function(M){V=M},this.setTransparentSort=function(M){pt=M},this.getClearColor=function(M){return M.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(M=!0,it=!0,K=!0){let ct=0;if(M){let bt=!1;if(Vt!==null){let ce=Vt.texture.format;bt=m.has(ce)}if(bt){let ce=Vt.texture.type,xe=g.has(ce),fe=le.getClearColor(),ye=le.getClearAlpha(),Re=fe.r,Be=fe.g,tn=fe.b;xe?(_[0]=Re,_[1]=Be,_[2]=tn,_[3]=ye,L.clearBufferuiv(L.COLOR,0,_)):(R[0]=Re,R[1]=Be,R[2]=tn,R[3]=ye,L.clearBufferiv(L.COLOR,0,R))}else ct|=L.COLOR_BUFFER_BIT}it&&(ct|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(ct|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&L.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),xt=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Fe,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",Te,!1),j!==null&&j.dispose(),le.dispose(),se.dispose(),vt.dispose(),$t.dispose(),kt.dispose(),C.dispose(),Ct.dispose(),X.dispose(),Wt.dispose(),te.dispose(),Dt.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",z),ne.removeEventListener("sessionend",k),tt.stop()};function Fe(M){M.preventDefault(),go("WebGLRenderer: Context Lost."),st=!0}function Ie(){go("WebGLRenderer: Context Restored."),st=!1;let M=Mt.autoReset,it=Kt.enabled,K=Kt.autoUpdate,ct=Kt.needsUpdate,bt=Kt.type;be(),Mt.autoReset=M,Kt.enabled=it,Kt.autoUpdate=K,Kt.needsUpdate=ct,Kt.type=bt}function Te(M){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function We(M){let it=M.target;it.removeEventListener("dispose",We),gn(it)}function gn(M){Hn(M),kt.remove(M)}function Hn(M){let it=kt.get(M).programs;it!==void 0&&(it.forEach(function(K){Dt.releaseProgram(K)}),(M.isShaderMaterial||M.isNodeMaterial)&&Dt.releaseShaderCache(M))}this.renderBufferDirect=function(M,it,K,ct,bt,ce){it===null&&(it=ue);let xe=bt.isMesh&&bt.matrixWorld.determinantAffine()<0,fe=ie(M,it,K,ct,bt);gt.setMaterial(ct,xe);let ye=K.index,Re=1;if(ct.wireframe===!0){if(ye=X.getWireframeAttribute(K),ye===void 0)return;Re=2}let Be=K.drawRange,tn=K.attributes.position,Pe=Be.start*Re,$e=(Be.start+Be.count)*Re;ce!==null&&(Pe=Math.max(Pe,ce.start*Re),$e=Math.min($e,(ce.start+ce.count)*Re)),ye!==null?(Pe=Math.max(Pe,0),$e=Math.min($e,ye.count)):tn!=null&&(Pe=Math.max(Pe,0),$e=Math.min($e,tn.count));let xn=$e-Pe;if(xn<0||xn===1/0)return;Wt.setup(bt,ct,fe,K,ye);let _n,hn=Ut;if(ye!==null&&(_n=S.get(ye),hn=St,hn.setIndex(_n)),bt.isMesh)ct.wireframe===!0?(gt.setLineWidth(ct.wireframeLinewidth*ot()),hn.setMode(L.LINES)):hn.setMode(L.TRIANGLES);else if(bt.isLine){let Rn=ct.linewidth;Rn===void 0&&(Rn=1),gt.setLineWidth(Rn*ot()),bt.isLineSegments?hn.setMode(L.LINES):bt.isLineLoop?hn.setMode(L.LINE_LOOP):hn.setMode(L.LINE_STRIP)}else bt.isPoints?hn.setMode(L.POINTS):bt.isSprite&&hn.setMode(L.TRIANGLES);if(bt.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))hn.renderMultiDraw(bt._multiDrawStarts,bt._multiDrawCounts,bt._multiDrawCount);else{let Rn=bt._multiDrawStarts,Le=bt._multiDrawCounts,Wn=bt._multiDrawCount,on=ye?S.get(ye).bytesPerElement:1,fi=kt.get(ct).currentProgram.getUniforms();for(let Qe=0;Qe<Wn;Qe++)fi.setValue(L,"_gl_DrawID",Qe),hn.render(Rn[Qe]/on,Le[Qe])}else if(bt.isInstancedMesh)hn.renderInstances(Pe,xn,bt.count);else if(K.isInstancedBufferGeometry){let Rn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Le=Math.min(K.instanceCount,Rn);hn.renderInstances(Pe,xn,Le)}else hn.render(Pe,xn)};function ns(M,it,K,ct){xt!==null&&M.isNodeMaterial&&xt.setObject(ct,M),J===!0&&Pt.setState(M,K,!1),M.transparent===!0&&M.side===Ne&&M.forceSinglePass===!1?(M.side=wn,M.needsUpdate=!0,Qt(M,it,ct),M.side=Is,M.needsUpdate=!0,Qt(M,it,ct),M.side=Ne):Qt(M,it,ct)}this.compile=function(M,it,K=null){K===null&&(K=M),xt!==null&&xt.renderStart(M,it,K),E=vt.get(K),E.init(it),A.push(E),K.traverseVisible(function(bt){bt.isLight&&bt.layers.test(it.layers)&&(E.pushLight(bt),bt.castShadow&&E.pushShadow(bt))}),M!==K&&M.traverseVisible(function(bt){bt.isLight&&bt.layers.test(it.layers)&&(E.pushLight(bt),bt.castShadow&&E.pushShadow(bt))}),E.setupLights(),xt!==null&&xt.updateLights(E.state.lightsArray),Nt=this.localClippingEnabled,J=Pt.init(this.clippingPlanes,Nt),J===!0&&Pt.setGlobalState(this.clippingPlanes,it),xt!==null&&Kt.render(E.state.shadowsArray,K,it);let ct=new Set;return M.traverse(function(bt){if(!(bt.isMesh||bt.isPoints||bt.isLine||bt.isSprite))return;let ce=bt.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){let fe=ce[xe];ns(fe,K,it,bt),ct.add(fe)}else ns(ce,K,it,bt),ct.add(ce)}),E=A.pop(),xt!==null&&xt.renderEnd(),ct},this.compileAsync=function(M,it,K=null){let ct=this.compile(M,it,K);return new Promise(bt=>{function ce(){if(ct.forEach(function(xe){let ye=kt.get(xe).currentProgram;(ye===void 0||ye.isReady())&&ct.delete(xe)}),ct.size===0){bt(M);return}setTimeout(ce,10)}Lt.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Os=null;function sr(M){Os&&Os(M)}function z(){tt.stop()}function k(){tt.start()}let tt=new yd;tt.setAnimationLoop(sr),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(M){Os=M,ne.setAnimationLoop(M),M===null?tt.stop():tt.start()},ne.addEventListener("sessionstart",z),ne.addEventListener("sessionend",k),this.render=function(M,it){if(it!==void 0&&it.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(st===!0)return;xt!==null&&xt.renderStart(M,it);let K=ne.enabled===!0&&ne.isPresenting===!0,ct=j!==null&&(Vt===null||K)&&j.begin(F,Vt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(it),it=ne.getCamera()),M.isScene===!0&&M.onBeforeRender(F,M,it,Vt),E=vt.get(M,A.length),E.init(it),E.state.textureUnits=$t.getTextureUnits(),A.push(E),Rt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?mt.setFromArrayCamera(it):nt.setFromProjectionMatrix(Rt,bi,it.reversedDepth),Nt=this.localClippingEnabled,J=Pt.init(this.clippingPlanes,Nt),D=se.get(M,x.length),D.init(),x.push(D),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let xe=F.xr.getDepthSensingMesh();xe!==null&&Y(xe,it,-1/0,F.sortObjects)}Y(M,it,0,F.sortObjects),D.finish(),xt!==null&&xt.updateLights(E.state.lightsArray),F.sortObjects===!0&&D.sort(V,pt),lt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,lt&&le.addToRenderList(D,M),this.info.autoReset===!0&&this.info.reset(),J===!0&&Pt.beginShadows();let bt=E.state.shadowsArray;if(Kt.render(bt,M,it),J===!0&&Pt.endShadows(),(ct&&j.hasRenderPass())===!1){let xe=D.opaque,fe=D.transmissive;if(E.setupLights(),it.isArrayCamera){let ye=it.cameras;if(fe.length>0)for(let Re=0,Be=ye.length;Re<Be;Re++){let tn=ye[Re];Bt(xe,fe,M,tn)}lt&&le.render(M);for(let Re=0,Be=ye.length;Re<Be;Re++){let tn=ye[Re];Z(D,M,tn,tn.viewport)}}else fe.length>0&&Bt(xe,fe,M,it),lt&&le.render(M),Z(D,M,it)}Vt!==null&&_t===0&&($t.updateMultisampleRenderTarget(Vt),$t.updateRenderTargetMipmap(Vt)),ct&&j.end(F),M.isScene===!0&&M.onAfterRender(F,M,it),Wt.resetDefaultState(),et=-1,I=null,A.pop(),A.length>0?(E=A[A.length-1],$t.setTextureUnits(E.state.textureUnits),J===!0&&Pt.setGlobalState(F.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?D=x[x.length-1]:D=null,xt!==null&&xt.renderEnd()};function Y(M,it,K,ct){if(M.visible===!1)return;if(M.layers.test(it.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(it);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let xe=it.isArrayCamera?mt:nt;if(!M.frustumCulled||M.intersectsFrustum(xe)){ct&&Jt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Rt);let fe=Ct.update(M),ye=M.material;ye.visible&&D.push(M,fe,ye,K,Jt.z,null,it)}}else if(M.isMesh||M.isLine||M.isPoints){let xe=it.isArrayCamera?mt:nt;if(!M.frustumCulled||M.intersectsFrustum(xe)){let fe=Ct.update(M),ye=M.material;if(ct&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Jt.copy(M.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Jt.copy(fe.boundingSphere.center)),Jt.applyMatrix4(M.matrixWorld).applyMatrix4(Rt)),Array.isArray(ye)){let Re=fe.groups;for(let Be=0,tn=Re.length;Be<tn;Be++){let Pe=Re[Be],$e=ye[Pe.materialIndex];$e&&$e.visible&&D.push(M,fe,$e,K,Jt.z,Pe,it)}}else ye.visible&&D.push(M,fe,ye,K,Jt.z,null,it)}}}let ce=M.children;for(let xe=0,fe=ce.length;xe<fe;xe++)Y(ce[xe],it,K,ct)}function Z(M,it,K,ct){let{opaque:bt,transmissive:ce,transparent:xe}=M;E.setupLightsView(K),J===!0&&Pt.setGlobalState(F.clippingPlanes,K),ct&&gt.viewport(O.copy(ct)),bt.length>0&&ee(bt,it,K),ce.length>0&&ee(ce,it,K),xe.length>0&&ee(xe,it,K),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Bt(M,it,K,ct){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ct.id]===void 0){let Pe=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ct.id]=new gi(1,1,{generateMipmaps:!0,type:Pe?Bi:ui,minFilter:Qs,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rn.workingColorSpace})}let ce=E.state.transmissionRenderTarget[ct.id],xe=ct.viewport||O;ce.setSize(xe.z*F.transmissionResolutionScale,xe.w*F.transmissionResolutionScale);let fe=F.getRenderTarget(),ye=F.getActiveCubeFace(),Re=F.getActiveMipmapLevel();F.setRenderTarget(ce),F.getClearColor(G),T=F.getClearAlpha(),T<1&&F.setClearColor(16777215,.5),F.clear(),lt&&le.render(K);let Be=F.toneMapping;F.toneMapping=Ki;let tn=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),E.setupLightsView(ct),J===!0&&Pt.setGlobalState(F.clippingPlanes,ct),ee(M,K,ct),$t.updateMultisampleRenderTarget(ce),$t.updateRenderTargetMipmap(ce),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let $e=0,xn=it.length;$e<xn;$e++){let _n=it[$e],{object:hn,geometry:Rn,material:Le,group:Wn}=_n;if(Le.side===Ne&&hn.layers.test(ct.layers)){let on=Le.side;Le.side=wn,Le.needsUpdate=!0,Et(hn,K,ct,Rn,Le,Wn),Le.side=on,Le.needsUpdate=!0,Pe=!0}}Pe===!0&&($t.updateMultisampleRenderTarget(ce),$t.updateRenderTargetMipmap(ce))}F.setRenderTarget(fe,ye,Re),F.setClearColor(G,T),tn!==void 0&&(ct.viewport=tn),F.toneMapping=Be}function ee(M,it,K){let ct=it.isScene===!0?it.overrideMaterial:null;for(let bt=0,ce=M.length;bt<ce;bt++){let xe=M[bt],{object:fe,geometry:ye,group:Re}=xe,Be=xe.material;Be.allowOverride===!0&&ct!==null&&(Be=ct),fe.layers.test(K.layers)&&Et(fe,it,K,ye,Be,Re)}}function Et(M,it,K,ct,bt,ce){xt!==null&&bt.isNodeMaterial&&xt.setObject(M,bt),M.onBeforeRender(F,it,K,ct,bt,ce),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),bt.onBeforeRender(F,it,K,ct,M,ce),bt.transparent===!0&&bt.side===Ne&&bt.forceSinglePass===!1?(bt.side=wn,bt.needsUpdate=!0,F.renderBufferDirect(K,it,ct,bt,M,ce),bt.side=Is,bt.needsUpdate=!0,F.renderBufferDirect(K,it,ct,bt,M,ce),bt.side=Ne):F.renderBufferDirect(K,it,ct,bt,M,ce),M.onAfterRender(F,it,K,ct,bt,ce)}function Xt(M){let it=0;for(let K of M)K.texture!==null&&it++;return it}function Qt(M,it,K){it.isScene!==!0&&(it=ue);let ct=kt.get(M),bt=E.state.lights,ce=E.state.shadowsArray,xe=bt.state.version,fe=Dt.getParameters(M,bt.state,ce,it,K,E.state.lightProbeGridArray),ye=Dt.getProgramCacheKey(fe),Re=ct.programs;ct.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?it.environment:null,ct.fog=it.fog;let Be=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;ct.envMap=C.get(M.envMap||ct.environment,Be),ct.envMapRotation=ct.environment!==null&&M.envMap===null?it.environmentRotation:M.envMapRotation,Re===void 0&&(M.addEventListener("dispose",We),Re=new Map,ct.programs=Re,ct.programVariants=new Map);let tn=Re.get(ye);if(tn!==void 0){if(ct.currentProgram===tn&&ct.lightsStateVersion===xe)return pe(M,fe),tn}else fe.uniforms=Dt.getUniforms(M),xt!==null&&M.isNodeMaterial&&xt.build(M,K,fe),M.onBeforeCompile(fe,F),tn=Dt.acquireProgram(fe,ye),Re.set(ye,tn),ct.uniforms=fe.uniforms;let Pe=ct.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pe.clippingPlanes=Pt.uniform),pe(M,fe),ct.needsLights=we(M),ct.lightsStateVersion=xe,ct.needsLights&&(Pe.ambientLightColor.value=bt.state.ambient,Pe.sunLights.value=bt.state.sun,Pe.sunLightShadows.value=bt.state.sunShadow,Pe.directionalLights.value=bt.state.directional,Pe.directionalLightShadows.value=bt.state.directionalShadow,Pe.spotLights.value=bt.state.spot,Pe.spotLightShadows.value=bt.state.spotShadow,Pe.rectAreaLights.value=bt.state.rectArea,Pe.ltc_1.value=bt.state.rectAreaLTC1,Pe.ltc_2.value=bt.state.rectAreaLTC2,Pe.pointLights.value=bt.state.point,Pe.pointLightShadows.value=bt.state.pointShadow,Pe.hemisphereLights.value=bt.state.hemi,Pe.sunShadowMatrix.value=bt.state.sunShadowMatrix,Pe.sunShadowCascade.value=bt.state.sunShadowCascade,Pe.directionalShadowMatrix.value=bt.state.directionalShadowMatrix,Pe.spotLightMatrix.value=bt.state.spotLightMatrix,Pe.spotLightMap.value=bt.state.spotLightMap,Pe.pointShadowMatrix.value=bt.state.pointShadowMatrix),ct.numLightProbeGrids=Xt(E.state.lightProbeGridArray),ct.currentProgram=tn,ct.uniformsList=null,tn}function jt(M,it,K,ct,bt){let ce=kt.get(M),xe=ce.currentProgram.id+","+ct+","+bt,fe=ce.programVariants.get(xe);return fe===void 0?(fe=Qt(M,it,K),ce.programVariants.set(xe,fe)):(ce.currentProgram=fe,ce.uniformsList=null,ce.outputColorSpace=ct,ce.toneMapping=bt),fe}function ve(M){if(M.uniformsList===null){let it=M.currentProgram.getUniforms();M.uniformsList=Xr.seqWithValue(it.seq,M.uniforms)}return M.uniformsList}function pe(M,it){let K=kt.get(M);K.outputColorSpace=it.outputColorSpace,K.batching=it.batching,K.batchingColor=it.batchingColor,K.instancing=it.instancing,K.instancingColor=it.instancingColor,K.instancingMorph=it.instancingMorph,K.skinning=it.skinning,K.morphTargets=it.morphTargets,K.morphNormals=it.morphNormals,K.morphColors=it.morphColors,K.morphTargetsCount=it.morphTargetsCount,K.numClippingPlanes=it.numClippingPlanes,K.numIntersection=it.numClipIntersection,K.vertexAlphas=it.vertexAlphas,K.vertexTangents=it.vertexTangents,K.toneMapping=it.toneMapping}function ie(M,it,K,ct,bt){it.isScene!==!0&&(it=ue),$t.resetTextureUnits();let ce=it.fog,xe=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?it.environment:null,fe=Vt===null?F.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:rn.workingColorSpace,ye=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,Re=C.get(ct.envMap||xe,ye),Be=ct.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,tn=!!K.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Pe=!!K.morphAttributes.position,$e=!!K.morphAttributes.normal,xn=!!K.morphAttributes.color,_n=Ki;ct.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(_n=F.toneMapping);let hn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Rn=hn!==void 0?hn.length:0,Le=kt.get(ct),Wn=E.state.lights;if(J===!0&&(Nt===!0||M!==I)){let dn=M===I&&ct.id===et;Pt.setState(ct,M,dn)}let on=!1,fi=!1;ct.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Wn.state.version||bt.isBatchedMesh&&Le.batching===!1||!bt.isBatchedMesh&&Le.batching===!0||bt.isBatchedMesh&&Le.batchingColor===!0&&bt._colorsTexture===null||bt.isBatchedMesh&&Le.batchingColor===!1&&bt._colorsTexture!==null||bt.isInstancedMesh&&Le.instancing===!1||!bt.isInstancedMesh&&Le.instancing===!0||bt.isSkinnedMesh&&Le.skinning===!1||!bt.isSkinnedMesh&&Le.skinning===!0||bt.isInstancedMesh&&Le.instancingColor===!0&&bt.instanceColor===null||bt.isInstancedMesh&&Le.instancingColor===!1&&bt.instanceColor!==null||bt.isInstancedMesh&&Le.instancingMorph===!0&&bt.morphTexture===null||bt.isInstancedMesh&&Le.instancingMorph===!1&&bt.morphTexture!==null||Le.envMap!==Re||ct.fog===!0&&Le.fog!==ce||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Pt.numPlanes||Le.numIntersection!==Pt.numIntersection)||Le.vertexAlphas!==Be||Le.vertexTangents!==tn||Le.morphTargets!==Pe||Le.morphNormals!==$e||Le.morphColors!==xn||Le.morphTargetsCount!==Rn||Le.numLightProbeGrids!==Xt(E.state.lightProbeGridArray)?on=!0:(Le.outputColorSpace!==fe||Le.toneMapping!==_n)&&(fi=!0):(on=!0,Le.__version=ct.version);let Qe=Le.currentProgram;(on===!0||fi===!0)&&(Qe=fi===!0?jt(ct,it,bt,fe,_n):Qt(ct,it,bt),xt&&ct.isNodeMaterial&&xt.onUpdateProgram(ct,Qe,Le));let Fn=!1,Xn=!1,Zn=!1,je=Qe.getUniforms(),vn=Le.uniforms;if(gt.useProgram(Qe.program)&&(Fn=!0,Xn=!0,Zn=!0),ct.id!==et&&(et=ct.id,Xn=!0),Fn||I!==M){gt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),je.setValue(L,"projectionMatrix",M.projectionMatrix),je.setValue(L,"viewMatrix",M.matrixWorldInverse);let An=je.map.cameraPosition;An!==void 0&&An.setValue(L,Zt.setFromMatrixPosition(M.matrixWorld)),zt.logarithmicDepthBuffer&&je.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&je.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),I!==M&&(I=M,Xn=!0,Zn=!0)}if(Le.needsLights&&(Wn.state.sunShadowMap.length>0&&je.setValue(L,"sunShadowMap",Wn.state.sunShadowMap,$t),Wn.state.directionalShadowMap.length>0&&je.setValue(L,"directionalShadowMap",Wn.state.directionalShadowMap,$t),Wn.state.spotShadowMap.length>0&&je.setValue(L,"spotShadowMap",Wn.state.spotShadowMap,$t),Wn.state.pointShadowMap.length>0&&je.setValue(L,"pointShadowMap",Wn.state.pointShadowMap,$t)),bt.isSkinnedMesh){je.setOptional(L,bt,"bindMatrix"),je.setOptional(L,bt,"bindMatrixInverse");let dn=bt.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),je.setValue(L,"boneTexture",dn.boneTexture,$t))}bt.isBatchedMesh&&(je.setOptional(L,bt,"batchingTexture"),je.setValue(L,"batchingTexture",bt._matricesTexture,$t),je.setOptional(L,bt,"batchingIdTexture"),je.setValue(L,"batchingIdTexture",bt._indirectTexture,$t),je.setOptional(L,bt,"batchingColorTexture"),bt._colorsTexture!==null&&je.setValue(L,"batchingColorTexture",bt._colorsTexture,$t));let hi=K.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&H.update(bt,K,Qe),(Xn||Le.receiveShadow!==bt.receiveShadow)&&(Le.receiveShadow=bt.receiveShadow,je.setValue(L,"receiveShadow",bt.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&it.environment!==null&&(vn.envMapIntensity.value=it.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=e_()),Xn){if(je.setValue(L,"toneMappingExposure",F.toneMappingExposure),Le.needsLights&&ae(vn,Zn),ce&&ct.fog===!0&&oe.refreshFogUniforms(vn,ce),oe.refreshMaterialUniforms(vn,ct,U,w,E.state.transmissionRenderTarget[M.id]),Le.needsLights&&Le.numLightProbeGrids>0){let dn=v,An=0;for(let Jn of E.state.lightProbeGridArray)Jn.texture!==null&&(dn.textures[An]=Jn.texture,dn.min[An]=Jn.boundingBox.min,dn.max[An]=Jn.boundingBox.max,dn.resolution[An]=Jn.resolution,dn.intensity[An]=Jn.intensity,An++);for(let Jn in dn)dn[Jn].length=An;vn.probesSH.value=dn.textures,vn.probesMin.value=dn.min,vn.probesMax.value=dn.max,vn.probesResolution.value=dn.resolution,vn.probesIntensity.value=dn.intensity}Xr.upload(L,ve(Le),vn,$t)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Xr.upload(L,ve(Le),vn,$t),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&je.setValue(L,"center",bt.center),je.setValue(L,"modelViewMatrix",bt.modelViewMatrix),je.setValue(L,"normalMatrix",bt.normalMatrix),je.setValue(L,"modelMatrix",bt.matrixWorld),ct.uniformsGroups!==void 0){let dn=ct.uniformsGroups;for(let An=0,Jn=dn.length;An<Jn;An++){let rr=dn[An];te.update(rr,Qe),te.bind(rr,Qe)}}return Qe}function ae(M,it){M.ambientLightColor.needsUpdate=it,M.sunLights.needsUpdate=it,M.sunLightShadows.needsUpdate=it,M.directionalLights.needsUpdate=it,M.directionalLightShadows.needsUpdate=it,M.pointLights.needsUpdate=it,M.pointLightShadows.needsUpdate=it,M.spotLights.needsUpdate=it,M.spotLightShadows.needsUpdate=it,M.rectAreaLights.needsUpdate=it,M.hemisphereLights.needsUpdate=it}function we(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return wt},this.getActiveMipmapLevel=function(){return _t},this.getRenderTarget=function(){return Vt},this.setRenderTargetTextures=function(M,it,K){let ct=kt.get(M);ct.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),kt.get(M.texture).__webglTexture=it,kt.get(M.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:K,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,it){let K=kt.get(M);K.__webglFramebuffer=it,K.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(M,it=0,K=0){Vt=M,wt=it,_t=K;let ct=null,bt=!1,ce=!1;if(M){let fe=kt.get(M);if(fe.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(L.FRAMEBUFFER,fe.__webglFramebuffer),O.copy(M.viewport),q.copy(M.scissor),Q=M.scissorTest,gt.viewport(O),gt.scissor(q),gt.setScissorTest(Q),et=-1;return}else if(fe.__webglFramebuffer===void 0)$t.setupRenderTarget(M);else if(fe.__hasExternalTextures)$t.rebindTextures(M,kt.get(M.texture).__webglTexture,kt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Be=M.depthTexture;if(fe.__boundDepthTexture!==Be){if(Be!==null&&kt.has(Be)&&(M.width!==Be.image.width||M.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(M)}}let ye=M.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ce=!0);let Re=kt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Re[it])?ct=Re[it][K]:ct=Re[it],bt=!0):M.samples>0&&$t.useMultisampledRTT(M)===!1?ct=kt.get(M).__webglMultisampledFramebuffer:Array.isArray(Re)?ct=Re[K]:ct=Re,O.copy(M.viewport),q.copy(M.scissor),Q=M.scissorTest}else O.copy(ht).multiplyScalar(U).round(),q.copy(rt).multiplyScalar(U).round(),Q=At;if(K!==0&&(ct=ft),gt.bindFramebuffer(L.FRAMEBUFFER,ct)&&gt.drawBuffers(M,ct),gt.viewport(O),gt.scissor(q),gt.setScissorTest(Q),bt){let fe=kt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+it,fe.__webglTexture,K)}else if(ce){let fe=it;for(let ye=0;ye<M.textures.length;ye++){let Re=kt.get(M.textures[ye]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ye,Re.__webglTexture,K,fe)}}else if(M!==null&&K!==0){let fe=kt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fe.__webglTexture,K)}et=-1};function de(M){let it=kt.get(M);return(it.__readFormat!==M.format||it.__readType!==M.type)&&(it.__readFormat=M.format,it.__readType=M.type,it.__formatReadable=zt.textureFormatReadable(M.format),it.__typeReadable=zt.textureTypeReadable(M.type)),it}this.readRenderTargetPixels=function(M,it,K,ct,bt,ce,xe,fe=0){if(!(M&&M.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&xe!==void 0&&(ye=ye[xe]),Array.isArray(ye)&&(ye=ye[0]),ye){let Re=gt.getBoundFramebuffer(L.READ_FRAMEBUFFER);gt.bindFramebuffer(L.READ_FRAMEBUFFER,ye);try{let Be=M.textures[fe],tn=Be.format,Pe=Be.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+fe);let $e=de(Be);if($e.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=M.width-ct&&K>=0&&K<=M.height-bt&&L.readPixels(it,K,ct,bt,Ht.convert(tn),Ht.convert(Pe),ce)}finally{gt.bindFramebuffer(L.READ_FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(M,it,K,ct,bt,ce,xe,fe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&xe!==void 0&&(ye=ye[xe]),Array.isArray(ye)&&(ye=ye[0]),ye)if(it>=0&&it<=M.width-ct&&K>=0&&K<=M.height-bt){let Re=gt.getBoundFramebuffer(L.READ_FRAMEBUFFER);gt.bindFramebuffer(L.READ_FRAMEBUFFER,ye);let Be=M.textures[fe],tn=Be.format,Pe=Be.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+fe);let $e=de(Be);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xn=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,xn),L.bufferData(L.PIXEL_PACK_BUFFER,ce.byteLength,L.STREAM_READ),L.readPixels(it,K,ct,bt,Ht.convert(tn),Ht.convert(Pe),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(L.READ_FRAMEBUFFER,Re);let _n=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await zf(L,_n,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,xn),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ce),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(xn),L.deleteSync(_n),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,it=null,K=0){let ct=Math.pow(2,-K),bt=Math.floor(M.image.width*ct),ce=Math.floor(M.image.height*ct),xe=it!==null?it.x:0,fe=it!==null?it.y:0;$t.setTexture2D(M,0),gt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,xe,fe,bt,ce),gt.unbindTexture()},this.copyTextureToTexture=function(M,it,K=null,ct=null,bt=0,ce=0){let xe,fe,ye,Re,Be,tn,Pe,$e,xn,_n=M.isCompressedTexture?M.mipmaps[ce]:M.image;if(K!==null)xe=K.max.x-K.min.x,fe=K.max.y-K.min.y,ye=K.isBox3?K.max.z-K.min.z:1,Re=K.min.x,Be=K.min.y,tn=K.isBox3?K.min.z:0;else{let je=Math.pow(2,-bt);xe=Math.floor(M.width*je),fe=Math.floor(M.height*je),M.isDataArrayTexture?ye=_n.depth:M.isData3DTexture?ye=Math.floor(_n.depth*je):ye=1,Re=0,Be=0,tn=0}ct!==null?(Pe=ct.x,$e=ct.y,xn=ct.z):(Pe=0,$e=0,xn=0);let hn=Ht.convert(it.format),Rn=Ht.convert(it.type),Le;it.isData3DTexture?($t.setTexture3D(it,0),Le=L.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?($t.setTexture2DArray(it,0),Le=L.TEXTURE_2D_ARRAY):($t.setTexture2D(it,0),Le=L.TEXTURE_2D),gt.activeTexture(L.TEXTURE0),gt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,it.flipY),gt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),gt.pixelStorei(L.UNPACK_ALIGNMENT,it.unpackAlignment);let Wn=gt.getParameter(L.UNPACK_ROW_LENGTH),on=gt.getParameter(L.UNPACK_IMAGE_HEIGHT),fi=gt.getParameter(L.UNPACK_SKIP_PIXELS),Qe=gt.getParameter(L.UNPACK_SKIP_ROWS),Fn=gt.getParameter(L.UNPACK_SKIP_IMAGES);gt.pixelStorei(L.UNPACK_ROW_LENGTH,_n.width),gt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_n.height),gt.pixelStorei(L.UNPACK_SKIP_PIXELS,Re),gt.pixelStorei(L.UNPACK_SKIP_ROWS,Be),gt.pixelStorei(L.UNPACK_SKIP_IMAGES,tn);let Xn=M.isDataArrayTexture||M.isData3DTexture,Zn=it.isDataArrayTexture||it.isData3DTexture;if(M.isDepthTexture){let je=kt.get(M),vn=kt.get(it),hi=kt.get(je.__renderTarget),dn=kt.get(vn.__renderTarget);gt.bindFramebuffer(L.READ_FRAMEBUFFER,hi.__webglFramebuffer),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let An=0;An<ye;An++)Xn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.get(M).__webglTexture,bt,tn+An),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.get(it).__webglTexture,ce,xn+An)),L.blitFramebuffer(Re,Be,Re+xe,Be+fe,Pe,$e,Pe+xe,$e+fe,L.DEPTH_BUFFER_BIT,L.NEAREST);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(bt!==0||M.isRenderTargetTexture||kt.has(M)){let je=kt.get(M),vn=kt.get(it);gt.bindFramebuffer(L.READ_FRAMEBUFFER,It),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,dt);for(let hi=0;hi<ye;hi++)Xn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,je.__webglTexture,bt,tn+hi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,je.__webglTexture,bt),Zn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vn.__webglTexture,ce,xn+hi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vn.__webglTexture,ce),bt!==0?L.blitFramebuffer(Re,Be,Re+xe,Be+fe,Pe,$e,Pe+xe,$e+fe,L.COLOR_BUFFER_BIT,L.NEAREST):Zn?L.copyTexSubImage3D(Le,ce,Pe,$e,xn+hi,Re,Be,xe,fe):L.copyTexSubImage2D(Le,ce,Pe,$e,Re,Be,xe,fe);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Zn?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Le,ce,Pe,$e,xn,xe,fe,ye,hn,Rn,_n.data):it.isCompressedArrayTexture?L.compressedTexSubImage3D(Le,ce,Pe,$e,xn,_n.width,_n.height,ye,hn,_n.data):L.texSubImage3D(Le,ce,Pe,$e,xn,xe,fe,ye,hn,Rn,_n):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ce,Pe,$e,xe,fe,hn,Rn,_n.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ce,Pe,$e,_n.width,_n.height,hn,_n.data):L.texSubImage2D(L.TEXTURE_2D,ce,Pe,$e,xe,fe,hn,Rn,_n);gt.pixelStorei(L.UNPACK_ROW_LENGTH,Wn),gt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,on),gt.pixelStorei(L.UNPACK_SKIP_PIXELS,fi),gt.pixelStorei(L.UNPACK_SKIP_ROWS,Qe),gt.pixelStorei(L.UNPACK_SKIP_IMAGES,Fn),ce===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&L.generateMipmap(Le),gt.unbindTexture()},this.initRenderTarget=function(M){kt.get(M).__webglFramebuffer===void 0&&$t.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?$t.setTextureCube(M,0):M.isData3DTexture?$t.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?$t.setTexture2DArray(M,0):$t.setTexture2D(M,0),gt.unbindTexture()},this.resetState=function(){wt=0,_t=0,Vt=null,gt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=rn._getDrawingBufferColorSpace(t),e.unpackColorSpace=rn._getUnpackColorSpace()}};function vc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new un;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Id(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let b=0;b<o[h].length;++b)d.push(o[h][b][u]);let p=Id(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Id(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?li:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Sn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let b=h.getComponent(u,p);a.setComponent(u+f,p,b)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var n_=new Float64Array(1),fv=new Int32Array(n_.buffer);var Ai=Math.PI/180,ti=Math.SQRT1_2,ei=200,Pn=(i,t,e=0)=>new at(i,e,-t),Nn=(i,t,e)=>i+(t-i)*e,Us=(i,t,e)=>Math.max(t,Math.min(e,i)),jh=(i,t,e)=>{let n=Us((i-t)/(e-t),0,1);return n*n*(3-2*n)},sa=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n};function Zr(i,t,e=0){let n=[["#121d10","#1f3119","#2f4724","#42602f","#587a3d"],["#111c12","#1c2f1c","#2a4327","#3b5a32","#4f713e"],["#161f10","#27381a","#3a5025","#516a31","#6a823f"]][e%3];return i(448,576,(s,r,o)=>{s.clearRect(0,0,r,o);let a=r/2,l=o*.03,c=o*(.62+t()*.1);s.lineCap="round";let h=(u,d,p,b,m)=>{s.strokeStyle="#4c463e",s.lineWidth=m,s.beginPath(),s.moveTo(u,d),s.quadraticCurveTo(Nn(u,p,.25),Nn(d,b,.6),p,b),s.stroke()};h(a,o,a+(t()-.5)*14,o*.4,15);for(let u=0;u<7;u++)h(a,o*(.72-u*.04),a+(u%2?1:-1)*r*(.14+t()*.22),o*(.5-t()*.22),6);let f=[];for(let u=0;u<34;u++){let d=t(),p=Nn(l+34,c,d),b=r*.5*Math.sin(Math.PI*Us(.24+d*.66,0,1))**.7-34,m=a+(t()*2-1)*Math.max(8,b),g=26+t()*28;f.push([m,p,g])}f.sort((u,d)=>d[1]-u[1]);for(let[u,d,p]of f)for(let b=0;b<230;b++){let m=t()*6.283,g=Math.sqrt(t())*p,_=Math.cos(m)*g,R=Math.sin(m)*g*.8,v=(-_*.5-R)/p*.5+.4+(1-d/o)*.2+(t()-.5)*.34;s.fillStyle=n[Us(Math.floor(v*5),0,4)],s.fillRect(u+_,d+R,1.6+t()*3,1.4+t()*2.6)}s.globalCompositeOperation="destination-out";for(let u=0;u<40;u++)s.beginPath(),s.ellipse(t()*r,Nn(l,c,t()),1.5+t()*4,1.5+t()*3,0,0,7),s.fill();s.globalCompositeOperation="source-over"})}function er(i,t,e=1){return i(384,768,(n,s,r)=>{n.clearRect(0,0,s,r);let o=s/2,a=r*(e?.74:.56);n.lineCap="round";let l=n.createLinearGradient(o-8,0,o+8,0);l.addColorStop(0,"#6b6054"),l.addColorStop(1,"#38302a"),n.fillStyle=l,n.beginPath(),n.moveTo(o-9,r),n.lineTo(o-1.5,r*.03),n.lineTo(o+1.5,r*.03),n.lineTo(o+9,r),n.fill(),n.strokeStyle="#55493f";for(let h=0;h<9;h++){let f=Nn(a,r*.93,t()),u=t()<.5?-1:1;n.lineWidth=2,n.beginPath(),n.moveTo(o,f),n.lineTo(o+u*(10+t()*34),f-3+t()*10),n.stroke()}let c=[];for(let h=a;h>r*.035;h-=r*(.017+t()*.03)){let f=1-h/a,u=s*.47*Math.min(1,.26+1.25*(1-f))*(f<.16?.72:1);for(let d of[-1,1]){if(t()<.17)continue;let p=u*(.32+t()**.8*.68),b=p*(.04+t()*.34),m=t()*16-8,g=_=>[o+d*_*p,h+m*_+_*8-_*_*b];n.strokeStyle="#40372f",n.lineWidth=3.4*(1-f*.6),n.beginPath(),n.moveTo(o,h);for(let _=.25;_<=1;_+=.25)n.lineTo(...g(_));n.stroke();for(let _=.16;_<=1;_+=6.5/p){let[R,v]=g(_);c.push([R,v,6+7*Math.sin(Math.PI*Math.min(1,_*.9+.08))])}}c.push([o,h-3,8])}for(let[h,f,u]of c)for(let d=0;d<30;d++){let p=(t()*2-1)*u*1.35,b=(t()*1.1-.8)*u*.8,m=.42-b/u*.5+(t()-.5)*.4-p/u*.08,g=-Math.PI/2+(t()-.5)*1.9;n.strokeStyle=["#13211a","#1e3323","#2b472d","#3b5c39","#527650"][Us(Math.floor(m*5),0,4)],n.lineWidth=1.5,n.beginPath(),n.moveTo(h+p,f+b),n.lineTo(h+p+Math.cos(g)*6.5,f+b+Math.sin(g)*6.5),n.stroke()}})}function nr(i,t,e,n=.2){return i(192,192,(s,r)=>{s.clearRect(0,0,r,r);let o=Array.from({length:13},()=>1-t()*n),a=l=>{let c=(l/6.2832%1+1)%1*13,h=Math.floor(c);return Nn(o[h],o[(h+1)%13],c-h)};for(let l=0;l<5200;l++){let c=t()*6.2832,h=Math.sqrt(t()),f=h*r*.48*a(c),u=Math.sin(c*5+h*7)*.16+Math.cos(c*3-h*11)*.13,d=.56-h*.28+u+Math.cos(c+2.3)*h*.16+(t()-.5)*.3;s.fillStyle=e[Us(Math.floor(d*5),0,4)],s.fillRect(r/2+Math.cos(c)*f,r/2+Math.sin(c)*f,2+t()*3,2+t()*3)}})}function tu(i,t,e=62){let n=[[0,0]],s=(o,a)=>[Math.sin(a*Ai)*o,Math.cos(a*Ai)*o];for(let o of[t*.35,t*.65,t*.98])for(let a=-45;a<=45;a+=7.5)n.push(s(o,a));for(let o of[-1,1])n.push([o*e,26],[o*40,6]);let r=(o,a,l)=>{let c=o.x,h=-o.z,f=Math.atan2(a.x-c,-a.z-h),u=n.map(([p,b])=>[Math.atan2(p-c,b-h),Math.hypot(p-c,b-h)]),d=(p,b)=>Math.abs(((p-b)/Ai+540)%360-180);return l.map(([p,b,m])=>{let g=p.x-c,_=-p.z-h,R=Math.hypot(g,_),v=Math.atan2(g,_);if(R<120&&d(v,f)<85||R<b*.9)return!0;let D=Math.atan(b*.5/R)/Ai+1.5;return u.some(([E,x])=>R<x&&d(v,E)<D&&o.y*(1-R/x)<p.y+m*.97)})};return o=>{let a=null;return l=>l?r(l.E,l.A,o):a??=i.map(([c,h])=>r(c,h,o)).reduce((c,h)=>c.map((f,u)=>f||h[u]))}}function Pd({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,people:a,by:l,many:c,put:h,run:f,link:u,pipe:d,box:p,offOf:b,alongOf:m,later:g,woods:_,cross:R,flagpole:v}){let D=(lt,ot={})=>n(lt,{side:Ne,...ot}),E=(lt,ot)=>[(lt-ot)*ti,(lt+ot)*ti],x=(lt,ot)=>E((945-ot)*.2404,(1012-lt)*.2404),A=(lt,ot)=>E((1166-ot)*.961,(572-lt)*.961),j=(lt,ot)=>-10.5*jh(b(-1,lt,ot),41,70)*(1-jh(m(-1,lt,ot),215,290))*(1-jh(-m(-1,lt,ot),16,54)),F=(lt,ot,L=0)=>Pn(lt,ot,L+j(lt,ot)),st=(lt,ot)=>[(-112-ot-lt)*ti,(-88-ot+lt)*ti],xt=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]].map(lt=>st(...lt)),ft=[[400,-306],[450,-309],[510,-319],[580,-338]].map(lt=>st(...lt)),It=[[130,690],[195,705],[172,800],[160,900],[160,1045],[135,1045],[95,960],[75,850],[105,760]].map(lt=>x(...lt)),dt=[[1075,235],[1105,235],[1130,420],[1150,520],[1140,620],[1118,560],[1092,400]].map(lt=>x(...lt)),wt=(lt,ot,L,Ft,Lt)=>{let zt=[];for(let[gt,Mt,kt]of[[L-Lt,ot+Lt,-90],[L-Lt,Ft-Lt,0],[lt+Lt,Ft-Lt,90],[lt+Lt,ot+Lt,180]])for(let $t=0;$t<=8;$t++){let C=(kt+$t*11.25)*Ai;zt.push(A(gt+Math.cos(C)*Lt,Mt+Math.sin(C)*Lt))}return zt},_t=wt(630,852,1030,1256,74),Vt=wt(648,874,1012,1238,58),et=[[1058,770],[1070,860],[1088,960],[1112,1040],[1160,1120]].map(lt=>A(...lt)),I=(lt,ot)=>A(992-ot/.961,1039-lt/.961),O=[A(772,1259.5),...wt(626.5,848.5,1033.5,1259.5,77).slice(18),A(802,848.5)],q=[18.2,-56.8],Q=(()=>{let lt=(ot,L)=>{let Ft=[];for(let Lt=1;Lt<ot.length;Lt++){let[zt,gt]=[ot[Lt-1],ot[Lt]],Mt=Math.ceil(Math.hypot(gt[0]-zt[0],gt[1]-zt[1])*4);Ft.push(zt);for(let kt=0;kt<=Mt;kt++){let $t=[Nn(zt[0],gt[0],kt/Mt),Nn(zt[1],gt[1],kt/Mt)];if(Math.hypot($t[0]-q[0],$t[1]-q[1])<L)return Ft.push($t),Ft}}return Ft};return[lt(O,5),lt([...O].reverse(),5)]})(),G=[[70,112,21,10,.3],[118,128,25,10,-.2],[16,138,18,9,.5],[172,108,15,7,.1],[92,164,22,10,-.4],[140,176,16,8,.2]].map(([lt,ot,L,Ft,Lt])=>{let[zt,gt]=[-(lt+ot)*ti,(lt-ot)*ti];return{x:zt,y:gt,r:L,q:Ft,t:Lt}}),T=(lt,ot=-45,L=45,Ft=30)=>Array.from({length:Ft+1},(Lt,zt)=>t(lt,Nn(ot,L,zt/Ft)));{let Ft=r(2048,2048,(Mt,kt)=>{let $t=kt/1100,C=(vt,Pt)=>[(vt- -550)*$t,kt-(Pt- -430)*$t],S=vt=>{Mt.beginPath(),vt.forEach((Pt,Kt)=>Mt[Kt?"lineTo":"moveTo"](...C(...Pt))),Mt.closePath()},X=(vt,Pt,Kt=0)=>{if(S(vt),Mt.fillStyle=Pt,Mt.fill(),Kt){Mt.strokeStyle=Pt,Mt.lineJoin="round";for(let[le,H]of[[1,.5],[2,.25]])Mt.globalAlpha=H,Mt.lineWidth=Kt*le*$t,Mt.stroke();Mt.globalAlpha=1}},Ct=(vt,Pt,Kt,le,H,Ut,St,Ht,Wt)=>{for(let te=0;te<vt;te++){let be=Nn(le,Ut,o()),ne=Nn(H,St,o());if(Wt&&!Wt(be,ne))continue;let[Fe,Ie]=C(be,ne);Mt.globalAlpha=Kt*(.4+o()*.6),Mt.fillStyle=Pt[Math.floor(o()*Pt.length)],Mt.fillRect(Fe,Ie,(.5+o()*Ht)*$t,(.5+o()*Ht*.7)*$t)}Mt.globalAlpha=1},Dt=(vt,Pt,Kt)=>{Mt.strokeStyle=Pt,Mt.lineWidth=Kt*$t,Mt.lineCap=Mt.lineJoin="round",Mt.beginPath(),vt.forEach((le,H)=>Mt[H?"lineTo":"moveTo"](...C(...le))),Mt.stroke()};Mt.fillStyle="#465026",Mt.fillRect(0,0,kt,kt),Ct(42e3,["#5c6c30","#39441f","#665b38","#4f6330","#75654180"],.6,-550,-430,550,670,3);for(let vt of G){let[Pt,Kt]=C(vt.x,vt.y);Mt.save(),Mt.translate(Pt,Kt),Mt.rotate(vt.t);for(let[le,H]of[[1.5,"rgba(58,48,28,.7)"],[1.22,"rgba(40,40,24,.9)"],[1,"#39453f"],[.8,"#4c5d5c"]])Mt.beginPath(),Mt.ellipse(0,0,vt.r*le*$t,vt.q*le*$t,0,0,7),Mt.fillStyle=H,Mt.fill();Mt.restore()}let oe=(vt,Pt)=>Pt.map(([Kt,le])=>[vt*(Kt+vt*vt*le)*ti,(Kt-le)*ti]);X([...oe(-1,[[24,40],[70,40],[ei,26]]),...T(ei+13),...oe(1,[[ei,52],[100,42],[24,38]]),[0,0]],"#566d2e",3),Ct(5e3,["#6d8038","#475c26","#7b7a45"],.4,-190,-20,210,230,2,(vt,Pt)=>Math.hypot(vt,Pt)<230&&Pt>8),X([...oe(-1,[[52,21],[52,37],[20,41],[-14,38]]),[-24,-55],[22,-55],...oe(1,[[-14,38],[20,42],[50,38],[50,27]]),[0,-10]],"#8b8272",6),Ct(3600,["#a69c8a","#6f6757","#7c7a5a","#978b76"],.5,-80,-60,80,20,1.6,(vt,Pt)=>b(1,vt,Pt)>24&&b(1,vt,Pt)<44&&vt>0||b(-1,vt,Pt)>21&&b(-1,vt,Pt)<42&&vt<0||Pt<-20&&Math.abs(vt)<26),Dt([[6,-50],q,[23,-61]],"#8b8272",11),Dt([[8,-51],q,[23,-61]],"#968c7a",6),X(_t,"#4d4a48"),X(Vt,"#587530"),Ct(5e3,["#6f8a40","#4d6a2c","#7d8748"],.35,40,-300,420,330,4,(vt,Pt)=>sa(Vt,vt,Pt));for(let vt of[[-207,207],[181,181]])Dt([I(Math.sign(vt[0])*60,60),I(...vt)],"#f1eee2",.9);Dt(et,"#b3a78f",25),Dt(et,"#77756f",15),Dt([[430,268],[560,150],[650,98],[760,62],[900,46],[1120,66]].map(vt=>x(...vt)),"#8f8a5c",11);let se="#a89b82";Dt(ft,"#8f8571",33),Dt(ft,"#a0978a",25),X(xt,"#978d7b",4);{let vt=xt.map(H=>H[0]),Pt=xt.map(H=>H[1]),Kt=[Math.min(...vt),Math.min(...Pt),Math.max(...vt),Math.max(...Pt)],le=(H,Ut)=>sa(xt,H,Ut);Mt.save(),S(xt),Mt.clip();for(let H=0;H<90;H++){let[Ut,St]=C(Nn(Kt[0],Kt[2],o()),Nn(Kt[1],Kt[3],o())),Ht=(7+o()*20)*$t,Wt=Mt.createRadialGradient(Ut,St,0,Ut,St,Ht),te=H%3?"124,108,84":"186,177,162";Wt.addColorStop(0,`rgba(${te},.34)`),Wt.addColorStop(1,`rgba(${te},0)`),Mt.fillStyle=Wt,Mt.fillRect(Ut-Ht,St-Ht,Ht*2,Ht*2)}for(let H of[-9,-3.6,2.2,7.6])Dt([[430,-304+H*.6],[300,-300+H],[215,-292+H],[212+H,-262],[208+H,-220],[214+H,-186]].map(Ut=>st(...Ut)),"rgba(196,188,174,.17)",3.4);Mt.restore(),Ct(15e3,["#c9c1b2","#6c6354","#857a68","#b3a998","#554e42"],.5,...Kt,1.3,le),Ct(700,["#5f6b34","#77803f"],.5,...Kt,3,(H,Ut)=>le(H,Ut)&&!le(H+7,Ut)|!le(H-7,Ut)|!le(H,Ut+7)|!le(H,Ut-7))}X(It,se,3),X(dt,"#b09f7f",2.5);for(let vt of[It,dt]){let Pt=vt.map(le=>le[0]),Kt=vt.map(le=>le[1]);Ct(2600,["#d9cdb3","#8d8068","#a5977b","#75705f"],.5,Math.min(...Pt),Math.min(...Kt),Math.max(...Pt),Math.max(...Kt),1.6,(le,H)=>sa(vt,le,H))}});Ft.anisotropy=8;let Lt=150,zt=new In(1100,1100,Lt,Lt);zt.rotateX(-Math.PI/2);let gt=zt.attributes.position;for(let Mt=0;Mt<gt.count;Mt++){let kt=gt.getX(Mt)+-550+550,$t=-gt.getZ(Mt)+-430+1100/2,C=F(kt,$t,-.25);gt.setXYZ(Mt,C.x,C.y,C.z)}zt.computeVertexNormals(),e(zt,new Je({map:Ft,roughness:1}),!1)}{let lt=G.map(L=>[F(L.x,L.y,.02),L.r*.97,1,L.q*.97,L.t]),ot=new ms(1,28);ot.rotateX(-Math.PI/2),c(ot,n("#56696b",{roughness:.12,metalness:.55}),lt)}{let ot=4.452173913043478,L=r(1024,1024,(X,Ct)=>{let Dt=(Ut,St)=>[(Ut+115)*ot,Ct-(St+34)*ot],oe=(Ut,St,Ht,Wt)=>{X.beginPath(),X.arc(...Dt(Ut,St),Ht*ot,0,7),X.fillStyle=Wt,X.fill()},se=(Ut,St,Ht)=>{X.strokeStyle=St,X.lineWidth=Ht*ot,X.lineCap=X.lineJoin="round",X.beginPath(),Ut.forEach((Wt,te)=>X[te?"lineTo":"moveTo"](...Dt(...Wt))),X.stroke()},vt="#a08c6e",Pt="#5b7932",le=11,H=()=>(le=le*16807%2147483647)/2147483647;X.clearRect(0,0,Ct,Ct),X.save(),X.beginPath();for(let[Ut,St]of[[0,-6],[104,98],[104,180],[-104,180],[-104,98]].entries())X[Ut?"lineTo":"moveTo"](...Dt(...St));X.closePath(),X.clip(),oe(0,60.5,91,vt),X.restore(),oe(0,0,13,vt),X.save(),X.beginPath();for(let[Ut,St]of[[0,5],[63.6-5,63.6],[0,2*63.6-5],[5-63.6,63.6]].entries())X[Ut?"lineTo":"moveTo"](...Dt(...St));X.closePath(),X.fillStyle=Pt,X.fill(),X.clip();for(let Ut of[[0,0],[63.6,63.6],[0,2*63.6],[-63.6,63.6]])oe(...Ut,13,vt);X.restore(),oe(0,60.5,9,vt),X.globalCompositeOperation="source-atop";for(let Ut=0;Ut<15e3;Ut++)X.fillStyle=["#c0ad8c","#7f6d52","#6f8a40","#4d6a2c"][Ut%4],X.globalAlpha=.1+H()*.16,X.fillRect(H()*Ct,H()*Ct,1+H()*4,1+H()*3);X.globalAlpha=1,X.globalCompositeOperation="source-over";for(let Ut of[-1,1])se([[Ut*4.5,4.5],[Ut*90,90]],"#f4f1e6",.6),X.strokeStyle="#f4f1e6",X.lineWidth=.4*ot,X.strokeRect(...Dt(Ut>0?1.4:-5.4,3),4*ot,6*ot)});L.anisotropy=8;let Ft=(X,Ct,Dt)=>Pn(...I(X,Ct),Dt),Lt=e(s([[Ft(-115,-34,-.12),Ft(115,-34,-.12),Ft(115,196,-.12),Ft(-115,196,-.12)]],()=>[0,0,1,1]),new Je({map:L,roughness:1,transparent:!0,side:Ne,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),!1);Lt.renderOrder=-1;let zt=n("#f6f4ee"),gt=(X,Ct)=>-Math.atan2(Ct.z-X.z,Ct.x-X.x),Mt=gt(Ft(0,0,0),Ft(9,9,0));for(let X of[[63.6,63.6],[0,127.3],[-63.6,63.6]])h(Ft(...X,.1),1.4,.3,1.4,Mt,zt);h(Ft(0,.7,-.02),1.4,.1,1.4,Mt-Math.PI/4,zt),h(Ft(0,60.5,.35),2,.12,.5,Mt-Math.PI/4,zt);let kt=n("#c9c6bd"),$t=n("#8f7a5c"),C=[],S=(X,Ct,Dt,oe)=>Ft(X*(Ct+Dt)*ti,(Ct-Dt)*ti,oe);for(let X of[-1,1]){let Ct=gt(S(X,0,0,0),S(X,9,0,0));h(S(X,54,29,0),33,.5,8,Ct,kt),h(S(X,54,31,1.75),27,.2,1.3,Ct,$t),h(S(X,54,31.8,2.75),27,.8,.16,Ct,$t);for(let Dt of[-12,-4,4,12])C.push([S(X,54+Dt,31.2,1.1),.2,1.6,1,Ct])}c(p,d,C),f([[-19,3],[-9,-14],[9,-14],[19,3]].map(X=>Ft(...X,0)),14,d,.2);for(let X of Q)f(X.map(Ct=>Pn(...Ct)),6,d,.32)}f(T(ei+.3).map(lt=>Pn(...lt)),4,d,.17);let P=(lt,ot)=>lt>0?28-(ot-1)*.015:25.4-(ot-1)*.1;for(let[lt,ot,L]of[[1,21,45],[-1,24,48]]){let Ft=Lt=>l(lt,Lt,P(lt,Lt));f([Pn(...t(ei+.3,45*lt)),Ft(ei),Ft(L)],4,d,.17),f([Ft(ot),Ft(6)],5,d,.17)}c(new ke(1,1,1,8),n("#f0eee4",{emissive:"#55534c",emissiveIntensity:.4}),[-1,1].map(lt=>[Pn(...t(ei+.6,45*lt),9),.2,18,.2]));{let lt=["#f1efe6","#d79a2b","#f1efe6","#2f55a5","#b33a30","#e9e2c8","#2c6a45","#f1efe6","#d9b23c"],ot=lt.map(()=>[]),L=96;lt.forEach((Ft,Lt)=>{L+=9.6;let zt=P(-1,L)-.35,gt=l(-1,L,zt,2.1);h(gt,8,3.1,.18,Math.PI*.75,n(Ft,{roughness:.6}),!1);for(let Mt=0;Mt<2;Mt++)ot[Lt].push([l(-1,L,zt-.13,2.6-Mt*.95),Mt?4.2:6,.34,.06,Math.PI*.75])}),c(p,n("#39424d"),ot.filter((Ft,Lt)=>["#f1efe6","#e9e2c8","#d9b23c","#d79a2b"].includes(lt[Lt])).flat()),c(p,n("#efece0"),ot.filter((Ft,Lt)=>["#2f55a5","#b33a30","#2c6a45"].includes(lt[Lt])).flat())}{let ot=[[-26.4*ti,-24.4*ti],[-10.5,-22.8],[.5,-25.2],[11.5,-24],[29*ti,-27*ti]],L=14,Ft=(zt,gt,Mt,kt=0)=>Pn(Nn(ot[zt][0],ot[zt+1][0],gt),Nn(ot[zt][1],ot[zt+1][1],gt)+kt,Mt),Lt=[];f(ot.map(zt=>Pn(...zt)),L,d,.2),f(ot.map(zt=>Pn(zt[0],zt[1])),7,d,.14);for(let zt=0;zt<4;zt++){Lt.push([Ft(zt,0,L),Ft(zt,1,L),Ft(zt,1,L+3.2,3.6),Ft(zt,0,L+3.2,3.6)]);let gt=Ft(zt,0,.75,.15),Mt=Ft(zt,1,.75,.15),kt=gt.clone().lerp(Mt,.5);h(kt,gt.distanceTo(Mt),1.5,.2,-Math.atan2(Mt.z-gt.z,Mt.x-gt.x),n("#7d8a78"))}e(s(Lt,()=>[0,0,4,1.6]),u,!1,!1)}let w=(()=>{let lt=r(256,64,(ot,L,Ft)=>{ot.fillStyle="#c3c7c4",ot.fillRect(0,0,L,Ft);for(let Lt=0;Lt<L;Lt+=8)ot.fillStyle="rgba(255,255,255,.35)",ot.fillRect(Lt,0,2,Ft),ot.fillStyle="rgba(40,48,50,.28)",ot.fillRect(Lt+4,0,2,Ft);for(let Lt=0;Lt<26;Lt++)ot.fillStyle=`rgba(120,84,52,${o()*.16})`,ot.fillRect(o()*L,o()*Ft,6+o()*22,2+o()*5)});return lt.wrapS=Cn,new Je({map:lt,side:Ne,roughness:.55,metalness:.35})})();for(let[lt,ot,L,Ft]of[[1,21,45,27.4],[-1,24,48,21.6]]){let Lt=Ft+8.6,zt=Math.PI/2-lt*Math.PI/4,gt=(Ct,Dt,oe)=>l(lt,Ct,Dt,oe),Mt=(Ct,Dt,oe,se,vt,Pt)=>[gt(Ct,oe,vt),gt(Dt,se,vt),gt(Dt,se,Pt),gt(Ct,oe,Pt)],kt=L-ot,$t=(ot+L)/2;e(s([Mt(ot,L,Lt,Lt,0,6.9)],()=>[0,0,kt/3,2.3]),u,!1,!1),e(s([Mt(ot,ot,Ft,Lt,0,7.4),Mt(L,L,Ft,Lt,0,7.4)],()=>[0,0,2.9,2.4]),u,!1,!1),e(s([Mt(ot,L-5,Ft,Ft,0,6),Mt(ot,L,Ft,Ft,6,7.7)],Ct=>Ct?[0,0,kt/3,.55]:[0,0,kt/3-1.2,2]),u,!1,!1);let C=[],S=4;for(let Ct=0;Ct<=S;Ct++)for(let[Dt,oe]of[[Ft,7.8],[Lt,7]])C.push([gt(Ct===3&&Dt===Ft?L-5:Nn(ot,L,Ct/S),Dt,oe/2),.16,oe,.16]);c(new ke(1,1,1,7),d,C),c(p,d,[[gt($t,Ft,6),kt,.16,.16,zt],[gt($t,Ft,7.7),kt,.18,.18,zt],[gt($t,Lt,6.95),kt,.18,.18,zt],[gt($t,Lt,3.4),kt,.13,.13,zt],[gt(ot,(Ft+Lt)/2,3.4),.13,.13,8.6,zt],[gt(L,(Ft+Lt)/2,3.4),.13,.13,8.6,zt]]),e(s([[gt(ot-.9,Ft-1.4,8.15),gt(L+.9,Ft-1.4,8.15),gt(L+.9,Lt+.9,6.95),gt(ot-.9,Lt+.9,6.95)]],()=>[0,0,3,1]),w,!0),c(p,n("#9aa09e"),[[gt($t,Ft-1.4,8.05),kt+1.8,.3,.12,zt]]),h(gt($t,Lt-1.5,1.65),kt-2,.22,1.15,zt,n("#8c7458")),c(p,d,[-.4,-.13,.13,.4].map(Ct=>[gt($t+Ct*(kt-2),Lt-1.5,.8),.2,1.6,.9,zt])),h(gt($t,(Ft+Lt)/2,.06),kt,.12,8.6,zt,n("#aaa79d"),!1);let X=e(new ke(.75,.75,1.7,14),n("#e4631f",{roughness:.45}),!0);X.position.copy(gt(ot+2,Lt-1.4,2.65)),e(new ke(.8,.8,.25,14),n("#f2f2ee"),!1).position.copy(X.position).setY(3.6);for(let Ct=0;Ct<6;Ct++){let Dt=e(new ke(.09,.12,2.6,6),n(["#b9bec2","#2c3f86","#8f2a2a"][Ct%3],{metalness:.5,roughness:.35}),!1);Dt.position.copy(gt(ot+1+Ct*.5,Ft+.35,1.3)),Dt.rotation.z=.12*lt}}{let Lt=St=>(St&&g.push(St),St),zt=(St,Ht,Wt,te,be,ne,Fe)=>Lt(h(Pn(St,Ht,Wt),te,be,ne,0,Fe)),gt=(St,Ht,Wt)=>Pn(-1+St,-36+Ht,Wt),Mt=D("#f1f1ec",{roughness:.6}),kt=n("#4f6fae",{roughness:.8}),$t=n("#8a7660"),C=(()=>{let St=r(256,256,(Ht,Wt,te)=>{Ht.fillStyle="#2c3a72",Ht.fillRect(0,0,Wt,te);for(let be=0;be<te;be+=16)Ht.fillStyle="rgba(0,0,12,.4)",Ht.fillRect(0,be,Wt,2.6),Ht.fillStyle="rgba(255,255,255,.06)",Ht.fillRect(0,be+3,Wt,3)});return new Je({map:St,roughness:.75,side:Ne})})();zt(-1,-36,.5,20,1,11,n("#8b8a86")),zt(-1,-36,4.4,19,7.4,6.4,kt),zt(-1,-36,8.2,19.5,.4,10.7,n("#1c2446"));let S=(St,Ht,Wt,te,be,ne)=>{let Fe=(Ie,Te,We)=>{let gn=e(Ie,n(Te),!0);gn.position.copy(gt(St,Ht,We)),Lt(gn)};Fe(new ke(.62,.78,1.9,12),te,Wt),Fe(new yn(.52,14,10),be,Wt+1.45),Fe(new yn(.56,14,8,0,6.3,0,1.45),ne,Wt+1.55)};for(let St of[1,-1]){let Ht=(Wt,te,be)=>gt(St*Wt,St*te,be);for(let Wt of[-1,1])zt(-1+Wt*7.2,-36+St*5.2-St*1,4.4,4.6,7.4,2,kt);zt(-1,-36+St*5.2-St*1,1.95,10,2.5,2,kt),zt(-1,-36+St*5.2-St*1,7.5,10,1.2,2,kt),zt(-1,-36+St*5.2-St*1.85,5,9.8,3.8,.1,new Ke({color:"#c99a5a"}));{let Wt=["#d8412f","#f0c43a","#3a6fc0","#e8e4d6","#4d9a4f","#e07b2c"],te=Wt.map(()=>[]);for(let be of[4.4,5.9]){zt(-1,-36+St*5.2-St*1.6,be-.1,9.6,.12,.5,n("#7a5a38"));for(let ne=-4.5;ne<=4.5;ne+=.62)te[Math.floor(o()*6)].push([Ht(ne,5.2-1.55,be+.42),.46,.7+o()*.25,.3])}te.forEach((be,ne)=>Lt(c(p,new Ke({color:new ze(Wt[ne]).multiplyScalar(.75)}),be)))}zt(-1,-36+St*5.2+St*.5,3.25,11,.25,2,n("#d9d4c4")),Lt(e(s([[Ht(-5,5.2+.1,6.95),Ht(5,5.2+.1,6.95),Ht(5,5.2+3.6,7.7),Ht(-5,5.2+3.6,7.7)]]),D("#5b7cbc"),!0)),zt(-1,-36+St*5.2+St*.15,5,.001,.001,.001,Mt);for(let Wt of[-1,1])zt(-1+Wt*5.1,-36+St*5.2+St*.05,5,.3,4,.2,Mt);zt(-1,-36+St*5.2+St*.05,7,10.4,.3,.2,Mt),S(St*2.2,St*(5.2-.9),4.2,St>0?"#3c6e47":"#e9e6dc","#c08a66",St>0?"#3c6e47":"#b3262c")}{let St=(Wt,te,be)=>gt(-Wt,-te,be),Ht=r(256,256,(Wt,te,be)=>{Wt.fillStyle="#f3f0e4",Wt.fillRect(0,0,te,be),Wt.fillStyle="#2c3a72",Wt.fillRect(20,16,te-40,30),Wt.fillStyle="#55585c";for(let ne=0;ne<7;ne++)Wt.fillRect(24,66+ne*26,90+o()*46,9),Wt.fillRect(200,66+ne*26,34,9)});Lt(e(s([[St(-8.9,5.2+.1,2.8),St(-5.9,5.2+.1,2.8),St(-5.9,5.2+.1,6.4),St(-8.9,5.2+.1,6.4)]]),new Je({map:Ht}),!1))}let X=8.3,Ct=19,Dt=17.4,oe=[[gt(-9.6,5.2,X),gt(9.6,5.2,X),gt(9.6,5.2,Ct),gt(-9.6,5.2,Ct)],[gt(9.6,-5.2,X),gt(-9.6,-5.2,X),gt(-9.6,-5.2,Dt),gt(9.6,-5.2,Dt)],...[-1,1].map(St=>[gt(St*9.6,-5.2,X),gt(St*9.6,5.2,X),gt(St*9.6,5.2,Ct),gt(St*9.6,-5.2,Dt)])];Lt(e(s(oe,St=>St<2?[0,0,1.4,1]:[0,0,.8,1]),C,!0));let se=(St,Ht,Wt)=>gt(St,Ht,Wt+(Ht+5.2)/(2*5.2)*(Ct-Dt)+Dt),vt=9.6+.9,Pt=5.2+1.4,Kt=-5.2-3.4;Lt(e(s([[se(-vt,Pt,.95),se(vt,Pt,.95),se(vt,Kt,.95),se(-vt,Kt,.95)]]),D("#4a4d50"),!0)),Lt(e(s([[se(-vt,Pt,-.35),se(vt,Pt,-.35),se(vt,Pt,.95),se(-vt,Pt,.95)],[se(-vt,Kt,-.1),se(vt,Kt,-.1),se(vt,Kt,.95),se(-vt,Kt,.95)],...[-1,1].map(St=>[se(St*vt,Kt,-.1),se(St*vt,Pt,-.35),se(St*vt,Pt,.95),se(St*vt,Kt,.95)]),[se(-vt,Pt,-.1),se(vt,Pt,-.1),se(vt,Kt,-.1),se(-vt,Kt,-.1)]]),Mt,!0));{let St=r(1024,200,(Ht,Wt,te)=>{Ht.fillStyle="#f6f4ec",Ht.fillRect(0,0,Wt,te),Ht.strokeStyle="#b3262c",Ht.lineWidth=10,Ht.strokeRect(14,14,Wt-28,te-28),Ht.textAlign="center",Ht.textBaseline="middle",Ht.fillStyle="#1f2f78",Ht.font="bold 104px Arial,sans-serif",Ht.fillText("1995 DISTRICT 3 CHAMPS",Wt/2,te/2+5,Wt-92)});St.anisotropy=16,zt(-1,-36+5.2+.3,10.75,14.6,2.95,.2,Mt),Lt(e(s([[gt(-7.2,5.2+.42,9.35),gt(7.2,5.2+.42,9.35),gt(7.2,5.2+.42,12.15),gt(-7.2,5.2+.42,12.15)]],()=>[1,0,0,1]),new Ke({map:St,side:Ne,color:"#e4e4e0"}),!1))}for(let St of[-1,1])zt(-1+St*3.75,-36+5.2+.1,15.4,6.6,4.2,.2,n("#141a26")),Lt(e(s([[gt(St*3.75-3.3,5.2+.2,17.5),gt(St*3.75+3.3,5.2+.2,17.5),gt(St*3.75+3.3,5.2+3,18.3),gt(St*3.75-3.3,5.2+3,18.3)]]),D("#24305f"),!0)),zt(-1+St*7.15,-36+5.2+.2,15.4,.25,4.5,.3,Mt),zt(-1+St*9.45,-36+5.2+.1,13.6,.3,10.4,.3,Mt),zt(-1+St*3.75,-36+5.2+.22,13.2,6.8,.25,.5,Mt);zt(-1,-36+5.2+.22,15.4,.55,4.8,.35,Mt);for(let[St,Ht,Wt]of[[-4.9,"#d9d3c2","#c98f6b"],[2.7,"#a83232","#8d5a3c"]])S(St,5.2+.3,14.3,Ht,Wt,"#24335f"),zt(-1+St+.95,-36+5.2+.55,13.9,.1,1.1,.1,n("#1c1f24")),zt(-1+St+.95,-36+5.2+.55,14.5,.3,.34,.3,n("#1c1f24"));let le=-9.6-2.7,H=[],Ut=(St,Ht,Wt,te,be,ne)=>H.push([gt(St,Ht,Wt),te,be,ne,0]);Ut(le,2.2,8.4,5.2,.35,6.2);for(let St of[le-2.4,le+2.4])for(let Ht of[5,-.7])Ut(St,Ht,4.2,.4,8.4,.4);for(let[St,Ht,Wt,te]of[[le,5.1,5.2,.25],[le-2.5,2.2,.25,6]]){Ut(St,Ht,11.7,Wt,.3,te),Ut(St,Ht,9.2,Wt,.2,te);for(let be=0;be<=8;be++)Ut(St+(Wt>1?(be/8-.5)*Wt:0),Ht+(te>1?(be/8-.5)*te:0),10.2,.16,3,.16)}for(let St=0;St<11;St++){let Ht=-1-St*.98,Wt=8.4-(St+1)*.7636;Ut(le,Ht,Wt+.1,4.2,.2,1.1),Ut(le-2.2,Ht,Wt+1.75,.16,3.4,.16),Ut(le+2.2,Ht,Wt+1.75,.16,3.4,.16)}Lt(c(p,$t,H))}let U=(lt,ot,L,Ft,Lt="#a08c70")=>{let zt=[],gt=[];for(let Mt=0;Mt<6;Mt++){zt.push([lt(0,Mt*2.3,1.2+Mt*1.2),L,.25,1.3,ot],[lt(0,Mt*2.3-1.15,.55+Mt*1.2),L,.2,.9,ot]);for(let kt of[-L/2+.4,0,L/2-.4]){let $t=1.2+Mt*1.2;gt.push([lt(kt,Mt*2.3,$t/2),.22,$t,.22,ot])}for(let kt=1.2-L/2;kt<L/2;kt+=2.1)o()<Ft&&a.push(lt(kt,Mt*2.3,1.3+Mt*1.2))}c(p,n(Lt,Lt[1]==="b"?{metalness:.4,roughness:.4}:{}),zt),c(p,n("#6f7678",{metalness:.3}),gt)};for(let[lt,ot,L]of[[-19,26,.62]])U((Ft,Lt,zt)=>{let[gt,Mt]=t(ei+9+Lt,lt);return Pn(gt+Ft*Math.cos(lt*Ai),Mt-Ft*Math.sin(lt*Ai),zt)},-lt*Ai,ot,L,"#b9bec2");for(let lt=84;lt<150;lt+=6+o()*9)a.push(l(1,lt,P(1,lt)+3+o()*3));for(let lt=80;lt<175;lt+=7+o()*10)a.push(l(-1,lt,P(-1,lt)+3+o()*2));for(let lt of[-9,-7.6,-3,1.2,2.4,-31,-32.5])a.push(Pn(...t(ei+4+o()*3,lt)));for(let[lt,ot]of[[-4.2,-45.2],[.6,-44.8],[2.4,-48.6],[6.5,-50.4],[-1.5,-49.5]])a.push(Pn(lt,ot));{let[lt,ot]=t(ei+15,4),L=[];for(let Ft=0;Ft<16;Ft++){let Lt=Ft/16*6.283;L.push([Pn(lt+Math.cos(Lt)*9,ot+Math.sin(Lt)*7,.5),2.6,1.8,2,o()*3])}c(new Fi(.6,0),n("#8b8984",{flatShading:!0}),L),c(new As(1,1),n("#3c5a2e",{flatShading:!0}),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([Ft,Lt,zt])=>[Pn(lt+Ft,ot+Lt,zt*.6),zt,zt,zt]))}v(...t(ei+7,1),32);{let lt=n("#20272e",{roughness:.25,metalness:.4}),ot=n("#17181a"),L=[],Ft=[],Lt=(gt,Mt,kt,$t,C)=>[...st(gt,Mt),kt,$t,C],zt=(gt,Mt,kt,$t)=>[...t(ei+20,gt),Mt,kt,Math.PI-gt*Ai+$t];for(let[gt,Mt,kt,$t,C]of[zt(-4.4,"#8f2f2c",0,.06),zt(-7.3,"#d9dad6",1,-.05),zt(-11.4,"#2f4f7d",0,.1),zt(-27.2,"#9aa3a3",1,-.08),zt(-30.2,"#5f4a34",2,.07),Lt(243,-196,"#7c2430",0,.86),Lt(243,-208,"#c8bfa6",1,.74),Lt(242,-232,"#2d5a47",2,.8),Lt(243,-243,"#3b4a66",0,.7),Lt(243,-268,"#b8bcc0",0,.83),Lt(118,-310,"#6d2f3a",1,-.7),Lt(131,-309,"#41618c",0,-.86),Lt(168,-310,"#d6d2c4",2,-.76),Lt(204,-311,"#7a6a50",0,-.82),Lt(216,-310,"#2c2f35",1,-.72)]){let S=(Pt,Kt,le,H,Ut,St,Ht)=>h(Pn(gt+Pt*Math.cos(C)-Kt*Math.sin(-C)*-1,Mt+Pt*Math.sin(-C)*-1*-1+Kt*Math.cos(C),le),H,Ut,St,C,Ht),X=n(kt,{roughness:.35,metalness:.25}),[Ct,Dt,oe,se,vt]=[[15.4,1.7,7.4,-.7,1.9],[15.8,1.9,10.4,-2.4,1.9],[15.6,2.9,12.4,-1.2,2.3]][$t];S(0,0,1+vt/2,5.6,vt,Ct,X),S(0,se,1+vt+Dt/2,5,Dt,oe,lt),S(0,se,1+vt+Dt,4.9,.22,oe-($t?.7:2.2),X);for(let Pt of[-1,1])for(let Kt of[-Ct*.31,Ct*.31]){let le=Pn(gt+Pt*2.6*Math.cos(C)+Kt*Math.sin(-C),Mt+Pt*2.6*Math.sin(C)+Kt*Math.cos(C),1.05);L.push([le,.5,2.1,2.1,C])}}c(p,ot,L)}let V=r(256,512,(lt,ot,L)=>{lt.clearRect(0,0,ot,L);let Ft=(Lt,zt,gt,Mt,kt,$t)=>{let C=Lt+Math.sin(gt)*Mt,S=zt-Math.cos(gt)*Mt;lt.strokeStyle=$t>2?"#a7a096":"#8d867c",lt.lineWidth=Math.max(1.6,kt),lt.lineCap="round",lt.beginPath(),lt.moveTo(Lt,zt),lt.lineTo(C,S),lt.stroke(),$t&&(Ft(C,S,gt*.5+(o()-.5)*.4,Mt*.74,kt*.66,$t-1),o()<.85&&Ft(Nn(Lt,C,.7),Nn(zt,S,.7),gt+(o()<.5?-1:1)*(.8+o()*.5),Mt*.42,kt*.4,$t>2?1:0))};Ft(ot/2,L,0,L*.3,13,4)}),pt=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],ht=["#12221a","#1a3023","#24402c","#315538","#42684a"],rt=new In(1,1).rotateX(-Math.PI/2),At=(lt,ot)=>new Ke({map:lt,alphaTest:.4,side:Ne,color:ot}),nt=[nr(r,o,pt),nr(r,o,ht,.5)],mt=[Zr(r,o,0),Zr(r,o,1),Zr(r,o,2),er(r,o,1),er(r,o,0),V,er(r,o,1)].map((lt,ot)=>({l:[],up:ot<3?.6:.5,top:ot===5?null:At(nt[ot<3?0:1],"#d6dccd"),m:At(lt,ot===5?"#cfccc4":ot>2?"#d3dcd2":"#dadfcf")})),J=(lt,ot,L,Ft)=>[[0,0],[Ft,0],[-Ft,0],[0,Ft],[0,-Ft]].some(([Lt,zt])=>sa(lt,ot+Lt,L+zt)),Nt=(lt,ot,L=1)=>G.some(Ft=>Math.hypot(lt-Ft.x,ot-Ft.y)<Ft.r*L),Rt=(lt,ot,L)=>et.slice(0,-1).some((Ft,Lt)=>{let zt=et[Lt+1],gt=Us(((lt-Ft[0])*(zt[0]-Ft[0])+(ot-Ft[1])*(zt[1]-Ft[1]))/((zt[0]-Ft[0])**2+(zt[1]-Ft[1])**2),0,1);return Math.hypot(lt-Nn(Ft[0],zt[0],gt),ot-Nn(Ft[1],zt[1],gt))<L}),Zt=(lt,ot)=>{let L=Math.hypot(lt,ot),Ft=Math.atan2(lt,ot)/Ai,Lt=m(1,lt,ot),zt=b(1,lt,ot),gt=m(-1,lt,ot),Mt=b(-1,lt,ot);return L<47||Math.abs(Ft)<=45&&L<ei+(Ft>6?27:Ft<-30?13:15)||zt>-3&&Lt>-40&&Lt<ei+12&&zt<(Lt<60?35:Lt<84?46:58)||Mt>-3&&gt>-34&&gt<ei+8&&Mt<(gt>40&&gt<86?40:27)||J(xt,lt,ot,8)||ft.some((kt,$t)=>$t&&Math.hypot(lt-Nn(kt[0],ft[$t-1][0],.5),ot-Nn(kt[1],ft[$t-1][1],.5))<36)||J(It,lt,ot,4)||J(_t,lt,ot,3)||Rt(lt,ot,17)?!0:Math.abs(lt)<22&&ot<-26&&ot>-52},Jt=(lt,ot,L,Ft)=>{let Lt=L*[.76,.72,.7,.48,.45,.5,.54][Ft];mt[Ft].l.push([F(lt,ot,-.6),Lt,L,Lt,o()*6])};for(let lt=-480;lt<470;lt+=12)for(let ot=-400;ot<500;ot+=12){let L=lt+o()*10,Ft=ot+o()*10;if(Math.hypot(L,Ft-60)>440||Zt(L,Ft))continue;let Lt=b(-1,L,Ft),zt=m(-1,L,Ft),gt=Lt>86&&Lt<235&&zt>-40&&zt<215,Mt=[[26,0],[-26,0],[0,26],[0,-26]].some(([C,S])=>Zt(L+C,Ft+S));if(Nt(L,Ft,1.12)||o()>(Mt?.98:gt?.5:.6))continue;if(gt&&o()<.3){Jt(L,Ft,26+o()*22,5);continue}let kt=Math.sin(L*.021+1.3)+Math.cos(Ft*.026-.4),$t=o()<Us(.58+kt*.24,.22,.9);Jt(L,Ft,($t?84:58)*(.76+o()*.42)*(gt?.74:1),$t?[3,4,6][Math.floor(o()*3)]:Math.floor(o()*3))}{let lt=77,ot=()=>(lt=lt*16807%2147483647)/2147483647;for(let L=-8;L>-190;L-=13)for(let Ft=-14;Ft<175;Ft+=13){let Lt=L-ot()*9,zt=Ft+ot()*9,gt=(-Lt-zt)*ti,Mt=(zt-Lt)*ti,[kt,$t]=I(Lt,zt);if(gt<(Mt<92?46:24)||[[6,0],[-6,0],[0,6],[0,-6]].some(([Dt,oe])=>!sa(Vt,kt+Dt,$t+oe))||ot()>.8)continue;let C=ot()<.7,S=(C?66:50)*(.74+ot()*.44),X=C?[3,4,6][Math.floor(ot()*3)]:Math.floor(ot()*3),Ct=S*[.76,.72,.7,.48,.45,.5,.54][X];mt[X].l.push([Pn(kt,$t,-.6),Ct,S,Ct,ot()*6])}}let ue=tu([[Pn(0,-106,47),Pn(0,66)],[Pn(0,-62,31),Pn(0,105)]],ei);for(let lt of mt){lt.l.sort((L,Ft)=>L[0].lengthSq()-Ft[0].lengthSq());let ot=ue(lt.l);for(let[L,Ft,Lt]of[[R,lt.m,lt.l],...lt.top?[[rt,lt.top,lt.l.map(([zt,gt,Mt,kt,$t])=>[zt.clone().setY(zt.y+Mt*lt.up),gt*.96,1,kt*.96,$t])]]:[]]){let zt=c(L,Ft,Lt);zt&&(zt.renderOrder=1,zt.frustumCulled=!1,_.push({m:zt,hide:L===rt?gt=>gt&&gt.E.y>95?ot(gt):Lt.map(()=>!0):ot,at:Lt.map(gt=>gt[0]),was:Lt.map((gt,Mt)=>{let kt=new qe;return zt.getMatrixAt(Mt,kt),kt})}))}}{let lt=r(4096,256,(L,Ft,Lt)=>{L.clearRect(0,0,Ft,Lt);for(let[zt,gt,Mt]of[[120,.94,.42],[190,.74,.16]]){for(let kt=0;kt<zt;kt++){let $t=o()<.55?o()<.5?3:6:Math.floor(o()*3),C=$t>2?.23:.37,S=Lt*gt*($t>2?.82:.62)*(.82+o()*.38),X=o()*Ft;L.drawImage(mt[$t].m.map.image,X-S*C,Lt-S,S*C*2,S)}L.globalCompositeOperation="source-atop",L.fillStyle=`rgba(150,164,160,${Mt})`,L.fillRect(0,0,Ft,Lt),L.globalCompositeOperation="source-over"}});lt.wrapS=Cn,lt.repeat.x=2;let ot=new Ue(new ke(470,470,82,72,1,!0),new Ke({map:lt,side:wn,transparent:!0,alphaTest:.3}));ot.position.copy(Pn(0,60,36)),i.add(ot)}{let lt=["#22331b","#314624","#425b2f","#55703b","#6a8649"],ot=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],L=(Mt,kt,$t)=>r(256,128,(C,S,X)=>{C.clearRect(0,0,S,X);for(let Ct=0;Ct<kt;Ct++){let Dt=o()*2-1,oe=S/2+Dt*S*.48,se=X*(.06+.8*Math.abs(Dt)**2.6+.1*Math.sin(Dt*9+1)*(1-Dt*Dt)+o()*$t),vt=Nn(se,X,o()),Pt=.86-(vt-se)/(X-se)*.8+(o()-.5)*.45;C.fillStyle=Mt[Us(Math.floor(Pt*5),0,4)],C.fillRect(oe,vt,1.6+o()*3.4,1.4+o()*2.6)}}),Ft=r(256,256,(Mt,kt,$t)=>{Mt.clearRect(0,0,kt,$t);for(let C=0;C<90;C++){let S=kt*(.12+o()*.76),X=$t*(.55+o()*.4),Ct=(o()-.5)*26;Mt.strokeStyle=["#5f7440","#76834a","#4c6032","#8a875a"][Math.floor(o()*4)],Mt.lineWidth=1.4+o()*1.6,Mt.beginPath(),Mt.moveTo(S,$t),Mt.quadraticCurveTo(S+Ct*.2,$t-X*.6,S+Ct,$t-X),Mt.stroke(),C%9===0&&(Mt.strokeStyle="#5d4029",Mt.lineWidth=6,Mt.lineCap="round",Mt.beginPath(),Mt.moveTo(S+Ct,$t-X+4),Mt.lineTo(S+Ct*.94,$t-X+28),Mt.stroke())}}),Lt=[],zt=[],gt=[];for(let Mt=-330;Mt<330;Mt+=6)for(let kt=-230;kt<330;kt+=6){let $t=Mt+o()*6,C=kt+o()*6;if(Zt($t,C)||Nt($t,C,.95)||Math.hypot($t,C)<58)continue;let S=[[13,0],[-13,0],[0,13],[0,-13]].some(([Ct,Dt])=>Zt($t+Ct,C+Dt)),X=o();if(!(X>(S?.62:.3)))if(X>(S?.4:.1)){let Ct=1.5+o()*1.1,Dt=5+o()*5;zt.push([F($t,C,-.15),Dt,Ct,Dt,o()*6])}else{let Ct=2.6+o()*2.8,Dt=Ct*(1.7+o()*.8);Lt.push([F($t,C,-.2),Dt,Ct,Dt,o()*6])}}for(let Mt of G)for(let kt=0;kt<13;kt++){let $t=o()*6.283,C=.9+o()*.3,S=Math.cos($t)*Mt.r*C,X=Math.sin($t)*Mt.q*C*1.15,Ct=3.4+o()*2;gt.push([F(Mt.x+S*Math.cos(-Mt.t)-X*Math.sin(-Mt.t),Mt.y+S*Math.sin(-Mt.t)+X*Math.cos(-Mt.t),-.2),Ct,Ct,Ct,o()*6])}for(let Mt of[Lt,zt])for(let kt=Mt.length;kt--;)Math.hypot(Mt[kt][0].x-q[0],-Mt[kt][0].z-q[1])<7+Mt[kt][1]/2&&Mt.splice(kt,1);for(let[Mt,kt,$t,C]of[[Lt,lt,2600,.1],[zt,ot,1900,.3]]){c(R,At(L(kt,$t,C),"#d2d6c6"),Mt);let S=At(nr(r,o,kt,.34),"#d2d6c6");c(rt,S,Mt.flatMap(([X,Ct,Dt,oe,se])=>[[X.clone().setY(X.y+Dt*.34),Ct*1.04,1,oe*1.04,se],[X.clone().setY(X.y+Dt*.84),Ct*.66,1,oe*.66,se+1]]))}c(R,At(Ft,"#cfccba"),gt)}}function Ld({poly:i,disc:t,F3:e,arcAt:n,g:s,P:r,k:o,pol:a,dirt:l}){let c="#4c6c2a",h=(u,d)=>{s.save(),i(u),s.clip(),d(),s.restore()},f=[[11.5,-23.7],[.5,-24.9],[-10.5,-22.5]];i([...n(-1),e(1,200,25),e(1,1,28),...f,e(-1,1,25.4),e(-1,200,5.5)],c),t(0,46,50,l);for(let u of[-1,1]){let d=u>0?27.6:21,p=u>0?47:50;i([e(u,0,-1),e(u,60,-1),e(u,68.5,2.2),e(u,66.6,4.2),e(u,p,d),e(u,0,u>0?28:25.2)],l)}h([e(1,40,0),e(1,40,28),e(1,1,28),...f,e(-1,1,25.4),e(-1,40,25),e(-1,40,0),[0,40]],()=>{t(0,0,13,l),t(0,-13,19.5,l)}),h([[0,0],a(60,45),[0,84.85],a(60,-45)],()=>{i([[0,3.1*Math.SQRT2],[(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2],[0,84.85-3.1*Math.SQRT2],[-(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2]],"#4f702c")});for(let u of[-1,1])i([e(u,17,6.2),e(u,17,12.2),e(u,50,12.2),e(u,50,6.2)],"#4d6e2b");for(let u of[a(60,45),[0,84.85],a(60,-45)])h(Array.from({length:72},(d,p)=>[Math.cos(p*5*Ai)*50,46+Math.sin(p*5*Ai)*50]),()=>h([e(1,-4,3.3),e(1,130,3.3),[0,180],e(-1,130,3.3),e(-1,-4,3.3)],()=>t(...u,11,l)));t(0,0,13,l),t(0,46,6.2,l)}var gv=Math.PI/180,Dd=Math.SQRT1_2,Se=2,mn=(i,t,e=0)=>new at(i,e,-t),i_=(i,t,e)=>Math.max(t,Math.min(e,i)),eu=(i,t,e)=>i+(t-i)*e,nu=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n},Sc=.168*Se,es=(i,t)=>{let e=(i-820)*Sc,n=(t-500)*Sc;return[e*-.2119+n*-.9773,e*-.9773+n*.2119]},Nd=(i,t)=>[820+(i*-.2119+t*-.9773)/Sc,500+(i*-.9773+t*.2119)/Sc],ni=(i,t,e)=>[i*(t+e)*Dd,(t-e)*Dd],Vn={[-1]:22,1:20},su=[[17,-29],[-17,-30]],iu=[[620,40],[1320,350],[1300,655],[1140,655],[1120,965],[1240,975],[1400,1400],[1265,1490],[580,1025],[935,570],[910,440],[500,225]].map(i=>es(...i));function Ud({poly:i,arcAt:t,disc:e,g:n,P:s,k:r,fence:o,pol:a}){let l=[ni(1,o(45),Vn[1]),ni(1,4,Vn[1]),...su,ni(-1,4,Vn[-1]),ni(-1,o(-45),Vn[-1])];i([...t(-1.5),...l],"#a19c90"),n.save(),i([...t(-1.5),...l]),n.clip();let c=7,h=()=>(c=c*16807%2147483647)/2147483647;for(let f=0;f<60;f++){let[u,d]=a(h()*200,h()*100-50),p=(12+h()*34)*r,[b,m]=s(u,d),g=n.createRadialGradient(b,m,0,b,m,p),_=f%2?"120,112,98":"190,186,176";g.addColorStop(0,`rgba(${_},.2)`),g.addColorStop(1,`rgba(${_},0)`),n.fillStyle=g,n.fillRect(b-p,m-p,p*2,p*2)}e(0,0,13,"#aaa396"),e(0,62,6,"#aca598");for(let f of[a(100,45),[0,141.4],a(100,-45)])e(...f,7,"#aaa396");n.restore(),n.strokeStyle="#f4f1e8",n.lineWidth=Math.max(2.8,.5*r);for(let f of[-1,1])n.beginPath(),n.moveTo(...s(f*7.4,7.4)),n.lineTo(...s(...a(o(45*f),45*f))),n.stroke(),n.strokeRect(...s(f>0?2.1:-7.1,7),5*r,10.4*r)}function Fd({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,fence:a,people:l,by:c,many:h,put:f,run:u,link:d,pipe:p,yellow:b,box:m,later:g,woods:_,cross:R}){let v=(et,I={})=>n(et,{side:Ne,...I}),D=Array.from({length:31},(et,I)=>{let O=I*3-45;return t(a(O)+.4,O)}),E=[...D,ni(1,a(45),Vn[1]),ni(1,4,Vn[1]),...su,ni(-1,4,Vn[-1]),ni(-1,a(-45),Vn[-1])];{let q=r(2048,2048,(T,P)=>{let w=P/1100,U=(mt,J)=>[(mt- -550)*w,P-(J- -560)*w],V=(mt,J,Nt=0)=>{if(T.beginPath(),mt.forEach((Rt,Zt)=>T[Zt?"lineTo":"moveTo"](...U(...Rt))),T.closePath(),T.fillStyle=J,T.fill(),Nt){T.strokeStyle=J,T.lineJoin="round";for(let[Rt,Zt]of[[1,.5],[2,.25]])T.globalAlpha=Zt,T.lineWidth=Nt*Rt*w,T.stroke();T.globalAlpha=1}},pt=(mt,J,Nt,Rt,Zt)=>{let Jt=Rt.map(Lt=>Lt[0]),ue=Rt.map(Lt=>Lt[1]),lt=Math.min(...Jt),ot=Math.max(...Jt),L=Math.min(...ue),Ft=Math.max(...ue);for(let Lt=0;Lt<mt;Lt++){let zt=eu(lt,ot,o()),gt=eu(L,Ft,o());if(!nu(Rt,zt,gt))continue;let[Mt,kt]=U(zt,gt);T.globalAlpha=Nt*(.4+o()*.6),T.fillStyle=J[Math.floor(o()*J.length)],T.fillRect(Mt,kt,(.6+o()*Zt)*w,(.6+o()*Zt*.7)*w)}T.globalAlpha=1},ht=[[-550,-560],[550,-560],[550,540],[-550,540]],rt=[[700,-900],[2600,-900],[2600,640],[1330,640],[1330,340],[640,20]].map(mt=>es(...mt)),At=[[1322,600],[2700,560],[2700,2600],[1700,1750],[1480,1500],[1340,1e3]].map(mt=>es(...mt)),nt=[[355,-10],[560,-10],[640,70],[500,225],[395,120],[200,-420],[360,-470]].map(mt=>es(...mt));V(ht,"#544a30"),pt(46e3,["#6a5a38","#3f3a22","#4d5a2c","#7a6540","#5d6a34"],.6,ht,4),V(rt,"#56692f",6),pt(9e3,["#6b7c3a","#475a27","#7d7a48"],.4,rt,3),V(At,"#527030",5),pt(8e3,["#648540","#456127"],.35,At,3),V([[430,960],[600,1010],[640,1180],[560,1340],[480,1250],[440,1080]].map(mt=>es(...mt)),"#b0a384",6),V([...E.map(([mt,J])=>[mt*1.07,J*1.07+3])],"#9a906f",5),V(nt,"#7d7a72",4),V(iu,"#958d7e",4),pt(12e3,["#bdb6a8","#6d6557","#847b6b","#a8a091"],.5,iu,1.8)});q.anisotropy=8;let Q=new In(1100,1100);Q.rotateX(-Math.PI/2),e(Q,new Je({map:q,roughness:1}),!1).position.copy(mn(-550+1100/2,-560+1100/2,-.25))}u(D.map(et=>mn(...et)),4*Se,p,.3),u([mn(...D.at(-1)),mn(...ni(1,a(45),Vn[1])),mn(...ni(1,34,Vn[1]))],4*Se,b,.6),u([mn(...D[0]),mn(...ni(-1,a(-45),Vn[-1])),mn(...ni(-1,34,Vn[-1]))],4*Se,b,.6),u([ni(1,34,Vn[1]),ni(1,4,Vn[1]),...su,ni(-1,4,Vn[-1]),ni(-1,34,Vn[-1])].map(et=>mn(...et)),8*Se,p,.3);let x=n("#8f7a5c");for(let et of[-1,1]){let I=Math.PI/2-et*Math.PI/4,O=Vn[et]-4;f(c(et,58,O,1.5*Se),14*Se,.16*Se,1.1*Se,I,x),f(c(et,58,O+1.6,2.5*Se),14*Se,.9*Se,.14*Se,I,x),h(m,p,[-.42,0,.42].map(q=>[c(et,58+q*14*Se,O,.75*Se),.16*Se,1.5*Se,.9*Se,I]))}{let O=(q,Q,G)=>{e(q,n(Q),!0).position.copy(mn(11,-10,G))};O(new ke(1.5,1.7,.4,5),"#1b1d21",.2),O(new ke(.22,.3,3.8,10),"#2b2e34",2.2),O(new yn(.32,12,10),"#fbfbf6",4.4)}{let et=[],I=-Math.PI*.75,O=(q,Q,G)=>c(-1,q,Vn[-1]+10+Q,G);for(let q=0;q<3;q++){et.push([O(88,q*4.6,(1.2+q)*Se),14*Se,.16*Se,1*Se,I]);for(let Q=-12;Q<13;Q+=5)o()<.7&&l.push(O(88+Q,q*4.6,(1.3+q)*Se))}h(m,n("#b9bec2",{metalness:.4,roughness:.4}),et);for(let[q,Q,G]of[[828,716,"#2f62a8"],[800,742,"#2f62a8"],[625,925,"#dfe3e2"]]){let[T,P]=es(q,Q);f(mn(T,P,3.7*Se),3.8*Se,7.4*Se,3.8*Se,.7,n(G)),f(mn(T,P,7.7*Se),4*Se,.7*Se,4*Se,.7,n("#e9ecea"))}}{let[et,I]=es(1238,800),O=.21,q=22*Se,Q=19*Se,G=n("#1f5a3a",{roughness:.8}),T=n("#eef0ea",{roughness:.6}),P=V=>(g.push(V),V);P(f(mn(et,I,.15),34*Se,.3,44*Se,O,n("#a9a49a"),!1)),P(f(mn(et,I,4.5*Se),q,9*Se,Q,O,G)),P(f(mn(et,I,9*Se),q*1.1,.7*Se,Q*1.14,O,T));{let V=(rt,At,nt)=>mn(et+rt*Math.cos(O)+At*Math.sin(O),I-rt*Math.sin(O)*-1+At*Math.cos(O),nt),pt=q*.56,ht=Q*.58;P(e(s([[V(-pt,ht,9.3*Se),V(pt,ht,9.3*Se),V(pt,0,13*Se),V(-pt,0,13*Se)],[V(-pt,0,13*Se),V(pt,0,13*Se),V(pt,-ht,9.3*Se),V(-pt,-ht,9.3*Se)]]),v("#6f7376"),!0))}let[w,U]=es(1178,800);P(f(mn(w,U,5.4*Se),10.4*Se,4.4*Se,.4,O,T)),P(f(mn(w,U,5.4*Se),9.4*Se,3.6*Se,.8,O,n("#e8c47a",{emissive:"#7a5a20",emissiveIntensity:.4})));for(let[V,pt]of[[1182,706],[1230,706],[1160,770],[1156,866],[1156,912],[1190,938],[1246,938]]){let[ht,rt]=es(V,pt);P(f(mn(ht,rt,2.4*Se),6*Se,.2*Se,2.6*Se,o()*3,n("#2f5fb8"))),P(f(mn(ht,rt,1.2*Se),5.4*Se,.2*Se,5*Se,o()*3,n("#2a55a6")))}}{let et=n("#20272e",{roughness:.25,metalness:.4}),I=[];for(let[O,q,Q,G,T]of[[1e3,590,.5,"#c9ccd0",0],[960,650,.5,"#7c2430",1],[905,720,.6,"#2b2e33",1],[720,985,.7,"#e9e9e4",0],[780,1070,2.3,"#36506e",1],[880,1140,2.3,"#a3a7aa",1],[1e3,1220,2.3,"#23262b",0],[860,250,2.6,"#5c6b52",1],[980,300,2.6,"#dfe0dc",1],[1110,380,2.6,"#8f2f2c",0]]){let[P,w]=es(O,q),U=n(G,{roughness:.35,metalness:.25}),V=(pt,ht)=>mn(P-pt*Math.sin(Q),w+pt*Math.cos(Q),ht);f(V(0,1.9*Se),6*Se,1.8*Se,15*Se,Q,U),f(V(-.8*Se,(T?3.9:3.5)*Se),5.3*Se,(T?2.2:1.5)*Se,(T?10:7.5)*Se,Q,et),f(V(-.8*Se,(T?5.05:4.3)*Se),5.2*Se,.2*Se,(T?9.4:5.8)*Se,Q,U);for(let pt of[-1,1])for(let ht of[-4.7,4.7]){let rt=V(ht*Se,1.1*Se);rt.x+=pt*2.8*Se*Math.cos(Q),rt.z-=pt*2.8*Se*Math.sin(Q),I.push([rt,.5*Se,2.2*Se,2.2*Se,Q])}}h(m,n("#17181a"),I)}for(let et=40;et<170;et+=14+o()*18)l.push(c(1,et,Vn[1]+6+o()*6));for(let[et,I]of[[-24,-44],[-9,-42],[8,-43],[30,-40]])l.push(mn(et,I));let A=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],j=["#12221a","#1a3023","#24402c","#315538","#42684a"],F=new In(1,1).rotateX(-Math.PI/2),st=(et,I)=>new Ke({map:et,alphaTest:.4,side:Ne,color:I}),xt=[nr(r,o,A),nr(r,o,j,.5)],ft=[.76,.72,.48,.45,.54],It=[Zr(r,o,0),Zr(r,o,2),er(r,o,1),er(r,o,0),er(r,o,1)].map((et,I)=>({l:[],up:I<2?.6:.5,top:st(xt[I<2?0:1],"#d6dccd"),m:st(et,I>1?"#d3dcd2":"#dadfcf")})),dt=E.map(([et,I])=>{let O=Math.hypot(et,I)||1;return[et+et/O*9,I+I/O*9]}),wt=(et,I,O,q)=>[[0,0],[q,0],[-q,0],[0,q],[0,-q]].some(([Q,G])=>nu(et,I+Q,O+G)),_t=(et,I)=>{if(nu(dt,et,I)||wt(iu,et,I,10))return!0;let[O,q]=Nd(et,I);return O>1130&&q>330&&q<1500||O>1300&&q>-200||O>560&&O<1e3&&q>420&&q<1010&&et<0||q<240&&O>180+(q+470)*.3&&O<420+(q+470)*.42?!0:O>420&&O<660&&q>940&&q<1300};for(let et=-520;et<520;et+=17)for(let I=-540;I<520;I+=17){let O=et+o()*14,q=I+o()*14;if(Math.hypot(O,q-30)>500||_t(O,q))continue;let[Q,G]=Nd(O,q),T=[[24,0],[-24,0],[0,24],[0,-24]].some(([ht,rt])=>_t(O+ht,q+rt)),P=G<260&&Q>640;if(o()>(P?.28:T?.85:.6))continue;let w=o()<.6,U=(w?128:94)*(.76+o()*.46),V=w?2+Math.floor(o()*3):Math.floor(o()*2),pt=U*ft[V];It[V].l.push([mn(O,q,-1),pt,U,pt,o()*6])}let Vt=tu([[mn(0,-106,47),mn(0,66)],[mn(0,-62,31),mn(0,105)]],200);for(let et of It){et.l.sort((O,q)=>O[0].lengthSq()-q[0].lengthSq());let I=Vt(et.l);for(let[O,q,Q]of[[R,et.m,et.l],[F,et.top,et.l.map(([G,T,P,w,U])=>[G.clone().setY(G.y+P*et.up),T*.96,1,w*.96,U])]]){let G=h(O,q,Q);G&&(G.renderOrder=1,G.frustumCulled=!1,_.push({m:G,hide:O===F?T=>T&&T.E.y>95?I(T):Q.map(()=>!0):I,at:Q.map(T=>T[0]),was:Q.map((T,P)=>{let w=new qe;return G.getMatrixAt(P,w),w})}))}}{let et=r(4096,256,(O,q,Q)=>{O.clearRect(0,0,q,Q);for(let[G,T,P]of[[110,.96,.4],[170,.78,.14]]){for(let w=0;w<G;w++){let U=o()<.6?2+Math.floor(o()*3):Math.floor(o()*2),V=U>1?.24:.37,pt=Q*T*(U>1?.82:.64)*(.82+o()*.38),ht=o()*q;O.drawImage(It[U].m.map.image,ht-pt*V,Q-pt,pt*V*2,pt)}O.globalCompositeOperation="source-atop",O.fillStyle=`rgba(150,164,160,${P})`,O.fillRect(0,0,q,Q),O.globalCompositeOperation="source-over"}});et.wrapS=Cn,et.repeat.x=1;let I=new Ue(new ke(530,530,150,72,1,!0),new Ke({map:et,side:wn,transparent:!0,alphaTest:.3}));I.position.copy(mn(0,0,70)),i.add(I)}{let et=["#22331b","#314624","#425b2f","#55703b","#6a8649"],I=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],O=(G,T,P)=>r(256,128,(w,U,V)=>{w.clearRect(0,0,U,V);for(let pt=0;pt<T;pt++){let ht=o()*2-1,rt=U/2+ht*U*.48,At=V*(.06+.8*Math.abs(ht)**2.6+.1*Math.sin(ht*9+1)*(1-ht*ht)+o()*P),nt=eu(At,V,o()),mt=.86-(nt-At)/(V-At)*.8+(o()-.5)*.45;w.fillStyle=G[i_(Math.floor(mt*5),0,4)],w.fillRect(rt,nt,1.6+o()*3.4,1.4+o()*2.6)}}),q=[],Q=[];for(let G=-340;G<340;G+=9)for(let T=-340;T<340;T+=9){let P=G+o()*9,w=T+o()*9;if(_t(P,w))continue;let U=[[16,0],[-16,0],[0,16],[0,-16]].some(([pt,ht])=>_t(P+pt,w+ht)),V=o();if(!(V>(U?.6:.26)))if(V>(U?.4:.1)){let pt=(1.5+o())*Se,ht=(4+o()*4)*Se;Q.push([mn(P,w,-.3),ht,pt,ht,o()*6])}else{let pt=(2.4+o()*2.4)*Se,ht=pt*(1.6+o()*.8);q.push([mn(P,w,-.4),ht,pt,ht,o()*6])}}for(let[G,T,P,w]of[[q,et,2600,.1],[Q,I,1900,.3]]){h(R,st(O(T,P,w),"#d2d6c6"),G);let U=st(nr(r,o,T,.34),"#d2d6c6");h(F,U,G.flatMap(([V,pt,ht,rt,At])=>[[V.clone().setY(V.y+ht*.34),pt*1.04,1,rt*1.04,At],[V.clone().setY(V.y+ht*.84),pt*.66,1,rt*.66,At+1]]))}}}var Ei=20,Ri=11,ir=Ei+1,Fs=ir*(Ri+1),Mi=1/90,s_=i=>{let t=19+5.5*Math.sin(i*.37+1)+3.5*Math.sin(i*.83+2.4)+2*Math.sin(i*1.9),e=.16+.2*Math.sin(i*.29)+.1*Math.sin(i*.71+1);return[t*Math.cos(e),t*Math.sin(e)]};function r_(i,t,e=1){let n=new Float32Array(Fs*3),s=new Float32Array(Fs*3),r=new Float32Array(Fs*3),o=new Float32Array(Fs*3).fill(1),a=[],l=[],c=[],h=[],f=i/Ei,u=t/Ri,d=(dt,wt)=>wt*ir+dt,p=(dt,wt,_t,Vt)=>{a.push(dt),l.push(wt),c.push(_t),h.push(Vt)};for(let dt=0;dt<=Ri;dt++)for(let wt=0;wt<=Ei;wt++){let _t=d(wt,dt);if(n.set([wt*f*.96,-dt*u,Math.sin(wt*.5+dt*.15)*.12*t*wt/Ei],_t*3),wt<Ei&&p(_t,_t+1,f,1),dt<Ri&&p(_t,_t+ir,u,1),wt<Ei&&dt<Ri){let Vt=Math.hypot(f,u);p(_t,_t+ir+1,Vt,.35),p(_t+1,_t+ir,Vt,.35)}wt<Ei-1&&p(_t,_t+2,f*2,.06),dt<Ri-1&&p(_t,_t+2*ir,u*2,wt?.06:.3)}s.set(n);let b=a.length,m=[d(0,0),d(0,Ri)],g=m.map(dt=>[n[dt*3],n[dt*3+1],n[dt*3+2]]),_=t/10,R=dt=>dt===m[0]||dt===m[1],v=a.map((dt,wt)=>R(dt)?0:R(l[wt])?1:.5),D=l.map((dt,wt)=>R(dt)?0:R(a[wt])?1:.5),E=e*7.3,x=0,A=0;function j(){for(let dt=0;dt<=Ri;dt++)for(let wt=0;wt<=Ei;wt++){let _t=d(Math.max(0,wt-1),dt)*3,Vt=d(Math.min(Ei,wt+1),dt)*3,et=d(wt,Math.min(Ri,dt+1))*3,I=d(wt,Math.max(0,dt-1))*3,O=n[Vt]-n[_t],q=n[Vt+1]-n[_t+1],Q=n[Vt+2]-n[_t+2],G=n[I]-n[et],T=n[I+1]-n[et+1],P=n[I+2]-n[et+2],w=q*P-Q*T,U=Q*G-O*P,V=O*T-q*G,pt=Math.hypot(w,U,V)||1,ht=d(wt,dt)*3;r[ht]=w/pt,r[ht+1]=U/pt,r[ht+2]=V/pt}}let F=()=>{for(let dt=0;dt<Fs*3;dt+=3)o[dt]=o[dt+1]=o[dt+2]=Math.max(.42,Math.min(1.12,.42+.78*(-.62*r[dt]+.3*r[dt+1]+.74*r[dt+2])))};function st(){E+=Mi;let[dt,wt]=s_(E),_t=-wt,Vt=Math.hypot(dt,_t),et=(x+=Vt*Mi)*.2/_;j();for(let I=0;I<Fs;I++){let O=I*3,q=n[O],Q=n[O+1],G=n[O+2],T=q/_,P=Vt*(.34+.5*Math.min(1,T/11)),w=P*(Math.sin(T*.72-et+Q/_*.22)+.55*Math.sin(T*1.2-et*1.63+Q/_*.5+e)),U=Vt*.16*Math.sin(T*.4-et*.8+2+e),V=dt-(q-s[O])/Mi,pt=U-(Q-s[O+1])/Mi,ht=_t+w-(G-s[O+2])/Mi,rt=Math.min(60,Math.hypot(V,pt,ht)),At=V*r[O]+pt*r[O+1]+ht*r[O+2],nt=.62*rt*At,mt=.05*rt,J=nt*r[O]+mt*V,Nt=nt*r[O+1]+mt*pt-13,Rt=nt*r[O+2]+mt*ht,Zt=q+(q-s[O])*.996+J*Mi*Mi,Jt=Q+(Q-s[O+1])*.996+Nt*Mi*Mi,ue=G+(G-s[O+2])*.996+Rt*Mi*Mi;s[O]=q,s[O+1]=Q,s[O+2]=G,n[O]=Zt,n[O+1]=Jt,n[O+2]=ue}m.forEach((I,O)=>{n.set(g[O],I*3),s.set(g[O],I*3)});for(let I=0;I<5;I++)for(let O=0;O<b;O++){let q=a[O]*3,Q=l[O]*3,G=n[Q]-n[q],T=n[Q+1]-n[q+1],P=n[Q+2]-n[q+2],w=Math.sqrt(G*G+T*T+P*P)||1e-6,U=(w-c[O])/w*h[O],V=U*v[O],pt=U*D[O];n[q]+=G*V,n[q+1]+=T*V,n[q+2]+=P*V,n[Q]-=G*pt,n[Q+1]-=T*pt,n[Q+2]-=P*pt}for(let I=0;I<Fs;I++)n[I*3]<-.02&&(n[I*3]=-.02)}let xt=dt=>{for(A=Math.min(.12,A+(dt>0?dt:0));A>=Mi;)st(),A-=Mi;j(),F()};for(let dt=0;dt<160;dt++)st();j(),F();let ft=new Float32Array(Fs*2),It=[];for(let dt=0;dt<=Ri;dt++)for(let wt=0;wt<=Ei;wt++)if(ft.set([wt/Ei,1-dt/Ri],d(wt,dt)*2),wt<Ei&&dt<Ri){let _t=d(wt,dt),Vt=_t+ir;It.push(_t,Vt,_t+1,_t+1,Vt,Vt+1)}return{p:n,nm:r,lit:o,uv:ft,ix:It,run:xt,held:m,threads:()=>{let dt=0;for(let wt=0;wt<b;wt++)if(h[wt]===1){let _t=a[wt]*3,Vt=l[wt]*3;dt=Math.max(dt,Math.abs(Math.hypot(n[Vt]-n[_t],n[Vt+1]-n[_t+1],n[Vt+2]-n[_t+2])/c[wt]-1))}return dt}}}var o_=(i,t,e)=>{let s=t-7,r=e/13;for(let l=0;l<13;l++)i.fillStyle=l%2?"#f4f3ef":"#b3202f",i.fillRect(7,Math.floor(l*r),s,Math.ceil(r)+1);i.fillStyle="#1d2b5c";let o=s*.4,a=r*7;i.fillRect(7,0,o,a),i.fillStyle="#fff";for(let l=0;l<9;l++)for(let c=l%2;c<11;c+=2){let h=7+(c+1)*o/12,f=(l+1)*a/10,u=e*.031;i.beginPath();for(let d=0;d<10;d++){let p=-Math.PI/2+d*Math.PI/5,b=d%2?u*.4:u;i[d?"lineTo":"moveTo"](h+Math.cos(p)*b,f+Math.sin(p)*b)}i.fill()}i.fillStyle="#e9e6dc",i.fillRect(0,0,7,e)};function ru({V:i,add:t,paper:e},n,s,r,o,a,l,c=.16){let h=r_(o,a,1+Math.abs(n+s)%5),f=new un,u=e(512,270,o_),d=new Sn(h.p,3),p=new Sn(h.nm,3),b=new Sn(h.lit,3),m=l+a*.035;f.setAttribute("position",d.setUsage(ta)),f.setAttribute("normal",p.setUsage(ta)),f.setAttribute("color",b.setUsage(ta)),f.setAttribute("uv",new Sn(h.uv,2)),f.setIndex(h.ix);let g=t(f,new Je({map:u,vertexColors:!0,side:Ne,roughness:.8,emissive:"#fff",emissiveMap:u,emissiveIntensity:c}),!1,!1);g.position.copy(i(n+m,s,r)),g.frustumCulled=!1,g.name="flag";let _=new Je({color:"#c9ced6",metalness:.5,roughness:.4});for(let R of[0,a])t(new ke(a*.012,a*.012,m,6).rotateZ(Math.PI/2),_,!1,!1).position.copy(i(n+m/2,s,r-R));return R=>{h.run(R),d.needsUpdate=p.needsUpdate=b.needsUpdate=!0}}var Ve=Math.PI/180,Ce=(i,t,e=0)=>new at(i,e,-t),nn=(i,t)=>[Math.sin(t*Ve)*i,Math.cos(t*Ve)*i],Od=i=>()=>(i=i*16807%2147483647)/2147483647,Mn=(i,t,e)=>i+(t-i)*e,Ci=i=>i*i*(3-2*i),cn=(i,t,e)=>Math.max(t,Math.min(e,i));function ci(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Br(n);return s.colorSpace=qn,s.anisotropy=8,s}function a_({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:f,bricks:u,steel:d,glow:p,clock:b,mix:m,blown:g}){let _=I=>{let O=0;for(;O<l.length-2&&I>l[O+1].d;)O++;return O},R=I=>!c.seats[_(I)],v=I=>h(I)+(R(I)?12:f(I,c.berm)?50:56),D=new qe,E=new Yn,x=new at(0,1,0),A=(I,O,q)=>{let Q=new ai(I,O,q.length);return q.forEach(([G,T,P,w,U=0],V)=>Q.setMatrixAt(V,D.compose(G,E.setFromAxisAngle(x,U),new at(T,P,w)))),Q.castShadow=!1,i.add(Q),Q},j=(I,O,q,Q)=>{let G=Math.max(1,Math.round((O-I)*Ve*240/q));for(let T=0;T<=G;T++)Q(m(I,O,T/G),T)},F=(I,O,q)=>n(new Zs(new gs(I),Math.max(12,I.length*3),O,6),q,!1,!1),st=(I,O=.22)=>s(I,{emissive:I,emissiveIntensity:O}),xt=(I,O,q,Q,G,T=30)=>{let P=Math.max(3,Math.round(q/9)),w=Math.max(2,Math.round(Q/11)),U=(J,Nt,Rt,Zt)=>{for(let Jt=0;Jt<P;Jt++)for(let ue=0;ue<w;ue++){let lt=(Jt+.3)*Nt/P,ot=(ue+.28)*Rt/w,L=Nt/P*.4,Ft=Rt/w*.5;Zt(lt,ot,L,Ft,(Jt*7+ue*13+Math.round(q))%5<3)}},V=o(512,256,(J,Nt,Rt)=>{u(J,Nt,Rt,G,7),U(J,Nt,Rt,(Zt,Jt,ue,lt,ot)=>{J.fillStyle="#d8cdb8",J.fillRect(Zt-3,Jt-3,ue+6,lt+6),J.fillStyle=ot?"#ffd99a":"#1c2430",J.fillRect(Zt,Jt,ue,lt)}),J.fillStyle="rgba(0,0,0,.35)",J.fillRect(0,0,Nt,6)}),pt=o(512,256,(J,Nt,Rt)=>{J.fillStyle="#150c08",J.fillRect(0,0,Nt,Rt),U(J,Nt,Rt,(Zt,Jt,ue,lt,ot)=>{ot&&(J.fillStyle="#ffcf86",J.fillRect(Zt,Jt,ue,lt))})}),ht=new Je({map:V,roughness:.9,emissive:"#fff",emissiveMap:pt,emissiveIntensity:.75}),rt=s("#2b2320"),At=new Ue(new ln(q,Q,T),[ht,ht,rt,rt,ht,ht]),[nt,mt]=e(O+T/2,I);return At.position.copy(t(nt,mt,Q/2-.5)),At.rotation.y=-I*Ve,i.add(At),At},ft=(I,O,q,Q,G=-.2)=>{let T=[];for(let w=I;w<O;w+=3){let U=Math.min(O,w+3),V=(pt,ht)=>t(...e(pt===null?h(Math.max(-45,Math.min(45,ht)))+12:pt,ht),G);T.push([V(q,w),V(q,U),V(Q,U),V(Q,w)])}let P=o(256,256,(w,U)=>{w.fillStyle="#16344f",w.fillRect(0,0,U,U);for(let V=0;V<420;V++)w.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][V%3],w.fillRect(a()*U,a()*U,8+a()*34,1.5)});P.wrapS=P.wrapT=Cn,n(r(T,w=>[w,0,w+1,6]),new Je({map:P,emissive:"#fff",emissiveMap:P,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Ne}),!1,!1)},It=(I,O,q,Q,G,T,P)=>{let w=new un,U=[],V=[],pt=360,ht=new ze(q),rt=new ze("#c9d3ea"),At=null;for(let mt=0;mt<=pt;mt++){let J=m(Q,G,mt/pt),Nt=mt/pt*15,Rt=O*(.45+.3*Math.sin(Nt*1.7+1)*Math.sin(Nt*.9)+T*(.24*Math.abs(Math.sin(Nt*4.3))+.13*Math.abs(Math.sin(Nt*9.1+2))+.1*a())),Zt=[J,Math.max(4,Rt)];if(At){let Jt=t(...e(I,At[0]),-5),ue=t(...e(I,J),-5),lt=t(...e(I,At[0]),At[1]),ot=t(...e(I,J),Zt[1]),L=O*.52,Ft=P?[Math.max(-4,Math.min(At[1],L+a()*O*.1)),Math.max(-4,Math.min(Zt[1],L+a()*O*.1))]:[At[1],Zt[1]],Lt=t(...e(I,At[0]),Ft[0]),zt=t(...e(I,J),Ft[1]);for(let[gt,Mt]of[[[Jt,ue,zt,Jt,zt,Lt],ht],[[Lt,zt,ot,Lt,ot,lt],rt]])for(let kt of gt)U.push(kt.x,kt.y,kt.z),V.push(Mt.r,Mt.g,Mt.b)}At=Zt}w.setAttribute("position",new He(U,3)),w.setAttribute("color",new He(V,3));let nt=new Ue(w,new Ke({vertexColors:!0,side:Ne,fog:!1}));nt.renderOrder=-1,i.add(nt)},dt=(I,O,q)=>{let Q=[],G=[];if(j(I,O,q==="palm"?11:q==="pine"?7:11,(P,w)=>{let U=v(P)+3+a()*9,V=P+(a()-.5)*1.2,[pt,ht]=e(U,V),rt=(R(P),0),At=!R(P),nt=q==="palm"?(At?52:30)+a()*9:q==="pine"?(At?46:26)+a()*10:(At?42:20)+a()*5;if(q==="pine"){Q.push([t(pt,ht,nt*.1),.8,nt*.2,.8]);for(let[mt,J,Nt]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])G.push([t(pt,ht,nt*mt),nt*J,nt*Nt,nt*J,a()*6])}else if(q==="palm"){Q.push([t(pt,ht,nt/2),.7,nt,.7]);for(let mt=0;mt<9;mt++)G.push([t(pt,ht,nt),1,1,1,mt*.7+a()*.3])}else{Q.push([t(pt,ht,nt*.3),.9,nt*.6,.9]);for(let mt=0;mt<9;mt++)G.push([t(pt+(a()-.5)*13,ht+(a()-.5)*9,nt*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),A(new ke(.8,1,1,6),s(q==="palm"?"#7a6248":"#4b3626"),Q),q==="pine")A(new qs(1,1,8),st("#1f4a2a",.28),G);else if(q==="palm"){let P=[];for(let w=0;w<5;w++){let U=w/5,V=(w+1)/5,pt=(ht,rt)=>new at(ht*9.5,1.6*Math.sin(ht*2.6)-ht*ht*5,rt*1.25*Math.sin(Math.PI*Math.min(.97,ht+.08)));P.push([pt(U,-1),pt(V,-1),pt(V,1),pt(U,1)])}A(r(P),s("#3d7a35",{side:Ne,emissive:"#3d7a35",emissiveIntensity:.3}),G)}else A(new As(1,1),st("#e9a3bd",.3),G)},wt=(I,O)=>{let q=st(O,.35),Q=420,G=(ht,rt)=>{let[At,nt]=e(Q,I),mt=I*Ve;return t(At+ht*Math.cos(mt),nt-ht*Math.sin(mt),rt)},T=150;for(let ht of[-60,60])n(new ln(7,92,7),q,!1,!1).position.copy(G(ht,46));let P=ht=>{let rt=Math.abs(ht);return rt<=60?30+60*(rt/60)**2:90-62*((rt-60)/90)},w=[];for(let ht=-T;ht<=T;ht+=10)w.push(G(ht,P(ht)));F(w,1.5,q);let U=n(new ln(T*2,4,9),q,!1,!1);U.position.copy(G(0,26)),U.rotation.y=-I*Ve;let V=[],pt=[];for(let ht=-T+8;ht<T;ht+=8){let rt=P(ht)-26;rt>2&&V.push([G(ht,26+rt/2),.5,rt,.5]),pt.push([G(ht,P(ht)+1),1,1,1])}A(new ln(1,1,1),q,V),A(new yn(1,6,5),new Ke({color:"#ffe2a8",fog:!1}),pt)},_t=[],Vt={hills:I=>It(1250,I*1.5,"#33304a",-178,178,.25),mountains:(I,O="#3a3f63",q=1)=>{It(1500,I*1.7,O,-178,178,1,q),It(1300,I*.62,"#2b2d49",-178,178,.5)},brick:(I,O,q,Q,G)=>xt(I,Math.max(O,h(Math.max(-45,Math.min(45,I)))+(R(I)?14:58)),q,Q,G),flats:(I,O)=>{let q=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],Q=0;j(I,O,40,G=>{let T=48+a()*10,P=h(G)+62;xt(G,P,36,T,q[Q++%5],26);let w=[];for(let U=0;U<4;U++){let V=(pt,ht,rt)=>{let[At,nt]=e(P+6+ht*4,G),mt=G*Ve;return t(At+pt*Math.cos(mt),nt-pt*Math.sin(mt),T-.5+rt)};w.push([V(-14,U,U*2.2),V(14,U,U*2.2),V(14,U+1,U*2.2),V(-14,U+1,U*2.2)],[V(-14,U+1,U*2.2),V(14,U+1,U*2.2),V(14,U+1,U*2.2+2.2),V(-14,U+1,U*2.2+2.2)])}n(r(w),s(c.colors.seat,{side:Ne}),!1,!1)})},palms:(I,O)=>dt(I,O,"palm"),pines:(I,O)=>dt(I,O,"pine"),blossoms:(I,O)=>dt(I,O,"blossom"),rocks:I=>{let O=[];for(let Q=0;Q<46;Q++){let G=a(),T=I+(a()-.5)*13,P=v(T)-(R(T)?6:0)+a()*16,w=(R(T)?3:34)+(1-Math.abs(T-I)/6.5)*17*G,U=4+a()*5;O.push([t(...e(P,T),w),U,U*.8,U,a()*6])}A(new Fi(1,0),s("#7d6a58",{flatShading:!0}),O),n(new qs(23,R(I)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(t(...e(v(I)+15,I),R(I)?9:24)),Vt.jet(I,3,R(I)?24:58,0,v(I)-(R(I)?4:2))},jet:(I,O,q,Q,G)=>{for(let T=0;T<O;T++){let P=I+(O>1?(T/(O-1)-.5)*(Q||3.4):0);_t.push([t(...e(G??v(P)+4,P),0),q])}},fountain:(I,O)=>{let q=[];for(let T=I;T<O;T+=2){let P=Math.min(O,T+2),w=3;q.push([t(...e(h(T)+3,T),w),t(...e(h(P)+3,P),w),t(...e(h(P)+34,P),w+2),t(...e(h(T)+34,T),w+2)])}n(r(q),new Je({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Ne,roughness:.2}),!1,!1);let Q=(O-I)*Ve*200,G=Math.max(3,Math.round(Q/9));for(let T=0;T<G;T++){let P=m(I+1,O-1,T/(G-1));_t.push([t(...e(h(P)+14,P),3),17+9*Math.sin(T*1.4)**2])}},water:(I,O)=>ft(I,O,null,900),pool:I=>{let O=h(I),q=et(I)+.3,Q=(P,w,U=q)=>t(...e(O+w,I+P),U),G=[[Q(-4.4,1.5),Q(4.4,1.5),Q(4.4,30),Q(-4.4,30)]];n(r(G),s("#c9b79a",{side:Ne}),!1),n(r([[Q(-3,5,q+.3),Q(3,5,q+.3),Q(3,17,q+.3),Q(-3,17,q+.3)]]),new Ke({color:"#39c3ee",side:Ne}),!1,!1),n(r([[Q(-4.4,30,0),Q(4.4,30,0),Q(4.4,30,16),Q(-4.4,30,16)]]),s("#8d6a4c",{side:Ne}),!1);let T=[];for(let P=0;P<7;P++)T.push([Q(-4+P*1.3,22,q+4),2.6,1.3,2.6]);A(new qs(1,1,10),st("#e8ddc4",.3),T)},stacks:I=>{for(let G of[-3,3]){let T=v(I)+16,[P,w]=e(T,I+G);n(new ke(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(t(P,w,31));for(let V of[50,62])n(new ke(4,3.1,4,16),st("#c8423a",.3),!1).position.copy(t(P,w,V))}let[O,q]=e(v(I)+16,I),Q=n(new ln(44,13,12),st("#d9d3c4",.25),!0);Q.position.copy(t(O,q,7.5)),Q.rotation.y=-I*Ve},truss:()=>{let I=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),O=(T,P,w)=>{let U=[];for(let V=0;V<=24;V++){let pt=V/24*2-1;U.push(t(pt*250,T-60*pt*pt,46+P*(1-pt*pt)))}return F(U,w,I),U},q=[];for(let T=0;T<4;T++)q.push([O(272+T*22,34+T*9,1.3),O(272+T*22,26+T*9,.8)]);let Q=[];for(let[T,P]of q)for(let w=1;w<24;w++){let U=T[w],V=P[w+(w%2?0:-1)],pt=U.distanceTo(V),ht=new Ue(new ke(.5,.5,pt,5),I);ht.position.copy(U).add(V).multiplyScalar(.5),ht.quaternion.setFromUnitVectors(x,U.clone().sub(V).normalize()),i.add(ht)}let G=[];for(let T=0;T<3;T++)for(let P=0;P<24;P++)G.push([q[T][0][P],q[T][0][P+1],q[T+1][0][P+1],q[T+1][0][P]]);n(r(G),s("#3a4658",{side:Ne,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let T of[-1,1])n(new ln(16,58,60),s("#4b5566"),!1,!1).position.copy(t(T*252,240,28))},fan:()=>{let I=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),O=330,q=170,Q=[];for(let T=0;T<=30;T++){let P=Math.PI*T/30;Q.push(t(Math.cos(P)*q*1.25,O,34+Math.sin(P)*q*.72))}F(Q,3,I);let G=[];for(let T=0;T<30;T++)G.push([t(0,O+1,34),Q[T],Q[T+1],t(0,O+1,34)]);n(r(G),new Ke({color:"#2b3f5c",side:Ne,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let T=0;T<=30;T+=2.5){let P=Q[Math.round(T)];F([t(0,O-1,34),t(0,O-1,34).lerp(P,.5),P],1.1,I)}for(let T of[.4,.7])F(Q.map(P=>t(0,O-1,34).lerp(P,T)),.8,I)},dome:()=>{let I=new Ue(new yn(330,36,14,0,6.284,0,1.5),new Ke({color:"#8e97a6",side:wn,fog:!1}));I.scale.y=.58,I.position.copy(t(0,100,0)),i.add(I);let O=new Ue(new yn(327,36,14,0,6.284,0,1.5),new Ke({color:"#5c6675",wireframe:!0,fog:!1}));O.scale.y=.58,O.position.copy(I.position),i.add(O);let q=new Ue(new ke(322,322,72,48,1,!0),new Ke({color:"#39424f",side:wn,fog:!1}));q.position.copy(t(0,100,20)),i.add(q);for(let[Q,G]of[[205,118],[150,138]]){let T=[];for(let P=0;P<=48;P++)T.push(t(Math.cos(P/24*Math.PI)*Q,100+Math.sin(P/24*Math.PI)*Q,G));F(T,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let I=o(256,128,(Q,G,T)=>{Q.clearRect(0,0,G,T),Q.fillStyle="#f4f6fa",Q.fillRect(0,0,G,26),Q.beginPath(),Q.moveTo(0,26),Q.lineTo(0,120),Q.quadraticCurveTo(G*.06,60,G*.25,52),Q.quadraticCurveTo(G*.45,46,G*.5,70),Q.quadraticCurveTo(G*.55,46,G*.75,52),Q.quadraticCurveTo(G*.94,60,G,120),Q.lineTo(G,26),Q.fill(),Q.globalCompositeOperation="destination-out";for(let P=0;P<8;P++)Q.fillRect(10+P*31,31,17,13);Q.globalCompositeOperation="source-over"});I.wrapS=Cn;let O=[],q=[];for(let Q=-45;Q<45;Q+=3){let G=(P,w)=>t(...e(h(P)+49,P),w),T=(c.hiTop||34)+21;O.push([G(Q,T-12),G(Q+3,T-12),G(Q+3,T),G(Q,T)]),q.push([G(Q,T/2),.6,T,.6])}n(r(O,Q=>[Q*.5,0,Q*.5+.5,1]),new Je({map:I,transparent:!0,alphaTest:.4,side:Ne,emissive:"#fff",emissiveMap:I,emissiveIntensity:.38}),!1,!1),A(new ln(1,1,1),s("#d9dfe8"),q)},zigzag:(I,O)=>{let q=[],Q=Math.round((O-I)/2.6),G=[];for(let T=0;T<Q;T++){let P=m(I,O,T/Q),w=m(I,O,(T+1)/Q),U=pt=>40+(pt%2?6:0),V=(pt,ht,rt)=>t(...e(h(pt)+ht,pt),U(rt)+(ht-22)*.1);q.push([V(P,22,T),V(w,22,T+1),V(w,52,T+1),V(P,52,T)]),T%2===0&&G.push([t(...e(h(P)+47,P),21),.7,42,.7])}n(r(q),s("#e6e9ee",{side:Ne,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),A(new ke(1,1,1,6),s("#c9d0da"),G)},span:wt,arch:I=>{let[O,q]=e(640,I),Q=[];for(let G=0;G<=40;G++){let T=G/40*2-1,P=150*(1-(Math.cosh(T*2.1)-1)/(Math.cosh(2.1)-1));Q.push(t(O+T*78,q,P))}n(new Zs(new gs(Q),90,4.2,3),new Je({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:I=>{let[O,q]=e(620,I),Q=st("#b9c0ca",.35),G=(T,P,w,U,V=Q)=>{n(new ke(T,P,w,18),V,!1,!1).position.copy(t(O,q,U))};G(2.6,7,116,58),G(11,7,7,117),G(11,11,4,122,new Ke({color:"#ff6a5a",fog:!1})),G(6,10,5,127),G(1.8,2.6,24,141),G(.4,1.2,28,166)},pins:I=>{let O=c.board[1],q=(c.board[2]||47)+12,Q=I*Ve,G=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let T=0;T<7;T++){let P=(T-3)*8.4,[w,U]=e(O,I),V=t(w+P*Math.cos(Q),U-P*Math.sin(Q),q+8);n(new ke(.3,.3,8,6),d,!1,!1).position.copy(V).setY(q+4);let ht=new ws;for(let At=0;At<16;At++){let nt=At/16*6.283,mt=At%2?1.5:3.7;ht[At?"lineTo":"moveTo"](Math.cos(nt)*mt,Math.sin(nt)*mt)}let rt=n(new zo(ht),new Ke({color:G[T],side:Ne,fog:!1}),!1,!1);rt.position.copy(V),rt.rotation.y=-Q}}};Object.assign(Vt,{flag:I=>{let[O,q]=e(h(I)+74,I);n(new ke(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(t(O,q,34)),g.push(ru({V:t,add:n,paper:o},O,q,67,19,10,.4))},pens:(I,O)=>{let q=(c.seats[_((I+O)/2)]?.[0]||11)-.6,Q=(V,pt,ht)=>t(...e(h(V)+1.2+(q-1.2)*pt,V),ht),G=(V,pt,ht)=>{let rt=[];for(let At=I;At<O-.01;At+=1.5){let nt=Math.min(O,At+1.5);rt.push([Q(At,V,ht),Q(nt,V,ht),Q(nt,pt,ht),Q(At,pt,ht)])}return rt};n(r(G(0,1,.1)),s("#7d5236",{side:Ne}),!1),n(r(G(.3,.72,.18)),s("#356b26",{side:Ne}),!1);let T=(I+O)/2,P=n(r([[Q(T,0,0),Q(T,1,0),Q(T,1,5),Q(T,0,2.6)]]),s("#1f5a40",{side:Ne}),!1),w=[];for(let V of[-1,1])for(let pt=0;pt<6;pt++)w.push([Q(T+V*(3+pt*.8),.86,.9),1.1,1.8,1]);A(new ke(.42,.5,1,8),s("#e4e8ee"),w);let U=w.map(([V])=>[V.clone().setY(2.1),1,1,1]);A(new yn(.36,8,6),s("#c98f68"),U);for(let V of[-1,1]){let pt=n(new yn(3,16,6,0,7,0,1.2),s("#96633f"),!1);pt.scale.set(1,.12,.8),pt.position.copy(Q(T+V*5.4,.5,0))}},ladder:()=>{let I=l[0],O=l[1],q=.085,[Q,G]=e(I.r,I.d),[T,P]=e(O.r,O.d),w=Math.hypot(T-Q,P-G),U=(T-Q)/w,V=(P-G)/w,pt=V,ht=-U,rt=pt*-Q+ht*-G>0?1:-1,At=(Rt,Zt)=>t(Q+U*(w*q+Rt)+pt*rt*.35,G+V*(w*q+Rt)+ht*rt*.35,Zt),nt=I.h1,mt=[];for(let Rt of[-.7,.7])mt.push([At(Rt,nt*.66),.16,nt*.68,.16]);A(new ln(1,1,1),s("#dfe8e2"),mt);let J=Math.atan2(V,U),Nt=[];for(let Rt=nt*.34;Rt<nt;Rt+=.95)Nt.push([At(0,Rt),1.4,.11,.11,J]);A(new ln(1,1,1),s("#dfe8e2"),Nt)},backwall:(I,O)=>{let q=[],Q=[],G=[],T=w=>{let U=c.seats[_(w)];return[h(w)+U[1]+.4,U[3]]};for(let w=I;w<O-.01;w+=1.5){let U=Math.min(O,w+1.5),[V,pt]=T(w),[ht,rt]=T(U-.01),At=(nt,mt,J)=>t(...e(mt,nt),J);q.push([At(w,V,0),At(U,ht,0),At(U,ht,rt+6),At(w,V,pt+6)]),Q.push([At(w,V-.5,pt+6.05),At(U,ht-.5,rt+6.05),At(U,ht+.7,rt+6.05),At(w,V+.7,pt+6.05)]),G.push([At(w,V-.15,pt+3),.35,6,.35,w*Ve])}n(r(q),s("#35705a",{side:Ne,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(Q),s("#5d9a80",{side:Ne}),!1),A(new ln(1,1,1),s("#2b5a48"),G);let P=(w,U,V,pt,ht,rt=512)=>{let[At,nt]=T(w),mt=o(rt,Math.round(rt*V/U),ht),J=new Un,Nt=new Ue(new ln(U+.8,V+.8,1),s("#1b3a2e")),Rt=new Ue(new In(U,V),new Ke({map:mt,fog:!1}));Rt.position.z=.56,J.add(Nt,Rt),J.position.copy(t(...e(At+3,w),nt+6+pt+V/2)),J.lookAt(t(0,0,30)),i.add(J);for(let Zt of[-U*.36,U*.36]){let[Jt,ue]=e(At+3.6,w),lt=w*Ve;n(new ke(.4,.5,nt+6+pt,8),d,!1,!1).position.copy(t(Jt+Zt*Math.cos(lt),ue-Zt*Math.sin(lt),(nt+6+pt)/2))}};P(-4.6,22,11,3.5,(w,U,V)=>{w.fillStyle="#071224",w.fillRect(0,0,U,V),w.textBaseline="middle",w.fillStyle="#f5a623",w.font=`400 ${V*.2}px 'Bebas Neue',Impact,sans-serif`,w.textAlign="center",w.fillText("LINE SCORE",U/2,V*.15),w.fillStyle="#fff",["GUEST","HOME"].forEach((pt,ht)=>{let rt=V*(.46+ht*.3);w.font=`400 ${V*.22}px 'Bebas Neue',Impact,sans-serif`,w.textAlign="left",w.fillText(pt,U*.06,rt),w.textAlign="center",["3 7 0","4 8 1"][ht].split(" ").forEach((At,nt)=>{w.fillStyle=nt?"#fff":"#f5a623",w.fillText(At,U*(.62+nt*.14),rt),w.fillStyle="#fff"})})}),P(20.5,17,7,1.2,(w,U,V)=>{w.fillStyle="#0d1f3c",w.fillRect(0,0,U,V),w.strokeStyle="#f5a623",w.lineWidth=9,w.strokeRect(9,9,U-18,V-18),w.textAlign="center",w.textBaseline="middle",w.font=`400 ${V*.58}px 'Bebas Neue',Impact,sans-serif`,w.fillStyle="#fff",w.fillText("CAGE NIGHT",U/2,V*.54)}),P(29.5,17,7,1.2,(w,U,V)=>{w.fillStyle="#f2efe2",w.fillRect(0,0,U,V),w.fillStyle="#b0273a",w.textAlign="center",w.textBaseline="middle",w.font=`400 ${V*.58}px 'Bebas Neue',Impact,sans-serif`,w.fillText("HIT IT HERE",U/2,V*.54)})},redseat:I=>{let O=c.seats[_(I)];if(!O)return;let q=.62,Q=n(new ln(1.7,1.9,1.5),new Ke({color:"#e0202c"}),!1,!1);Q.position.copy(t(...e(h(I)+m(O[0],O[1],q),I),m(O[2],O[3],q)+1.1)),Q.rotation.y=-I*Ve}});let et=I=>{let O=_(I);return Math.max(l[O].h1,l[O+1].h0)};for(let[I,...O]of c.props)Vt[I]?.(...O);if(_t.length){let I=new Ke({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:wi});I.onBeforeCompile=Q=>{Q.uniforms.clock=b,Q.vertexShader=`uniform float clock;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let O=new ke(.35,1,1,8,6,!0);O.translate(0,.5,0),A(O,I,_t.map(([Q,G])=>[Q,1.1,G,1.1]));let q=_t.map(([Q,G])=>{let T=new Xs(new Ss({map:p,color:"#9fd4ff",transparent:!0,opacity:.32,blending:wi,depthWrite:!1}));return T.scale.set(11,G*.9,1),T.position.copy(Q),T.position.y+=G*.55,T});i.add(...q)}}function l_({S:i,V:t,pol:e,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(rt=>rt[0]==="dome"))return h;let f=Od((a.seed||11)+77),u=a.city??.7,d=(a.props||[]).filter(rt=>rt[0]==="water"),p=(a.props||[]).filter(rt=>rt[0]==="brick"||rt[0]==="flats"),b=(a.props||[]).filter(rt=>rt[0]==="span"),m=(a.props||[]).filter(rt=>rt[0]==="arch"||rt[0]==="needle"),g=.32,_=Math.cos(g),R=Math.sin(g),v=132,D=88,E=24,x={clippingPlanes:[c]},A=[[o[0],-45],[o.at(-1),45]].map(([rt,At])=>e(rt.r*1.12,At)),j=(rt,At,[nt,mt])=>{let J=cn((rt*nt+At*mt)/(nt*nt+mt*mt),0,1);return Math.hypot(rt-nt*J,At-mt*J)},F=(rt,At,nt=0)=>{let mt=Math.hypot(rt,At),J=Math.atan2(rt,At)/Ve,Nt=Math.abs(J),Rt=a.boston&&J>-37&&J<-9;return mt>1130||!Rt&&A.some(Zt=>j(rt,At,Zt)<150+nt)||Nt<=50&&mt<l(cn(J,-45,45))+(Rt?34:80)+nt||Rt&&[[-128,158],[-62,232]].some(([Zt,Jt])=>Math.hypot(rt-Zt,At-Jt)<19)||d.some(([,Zt,Jt])=>J>Zt-1&&J<Jt+1&&mt<915)||p.some(([Zt,Jt,ue])=>Zt==="flats"?J>Jt-4&&J<ue+4&&mt<l(cn(J,-45,45))+116:Nt<=60&&Math.abs(J-Jt)<22&&mt<370)||m.some(Zt=>{let[Jt,ue]=e(Zt[0]==="arch"?640:620,Zt[1]);return Math.hypot(rt-Jt,At-ue)<(Zt[0]==="arch"?96:34)})?!1:!b.some(Zt=>Math.abs(J-Zt[1])<24&&Math.abs(mt-420)<34)},st=new qe,xt=new Yn,ft=new at(0,1,0),It=new ze,dt=(rt,At)=>[rt*_-At*R,rt*R+At*_],wt=(rt,At,nt,mt)=>{if(!nt.length)return;let J=new ai(rt,At,nt.length);nt.forEach(([Nt,Rt,Zt,Jt,ue,lt,ot,L],Ft)=>{J.setMatrixAt(Ft,st.compose(t(Nt,Rt,Zt),xt.setFromAxisAngle(ft,ot),new at(Jt,ue,lt))),mt&&J.setColorAt(Ft,It.set(L))}),i.add(J),nt.close&&h.push(J)},_t=[],Vt=[],et=[],I=[],O=[],q=9,Q=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],G=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let rt=-q;rt<=q;rt++)for(let At=-13;At<=13;At++){let nt=f()<.05+.1*(1-u),mt=4,J=2,Nt=(v-E)/mt,Rt=(D-E)/J;for(let Zt=0;Zt<mt;Zt++)for(let Jt=0;Jt<J;Jt++){let[ue,lt]=dt(rt*v+(Zt+.5)*Nt-(v-E)/2,At*D+(Jt+.5)*Rt-(D-E)/2),ot=Math.hypot(ue,lt);if(!F(ue,lt)){f();continue}if(nt||f()<.1*(1.4-u)){for(let Mt=0;Mt<3;Mt++){let kt=5+f()*4;I.push([ue+(f()-.5)*Nt,lt+(f()-.5)*Rt,kt*.95+2,kt,kt*1.05,kt,f()*6,["#24482b","#2c5530","#1d3d28"][Mt]])}continue}let L=cn((ot-420)/560,0,1),Ft=f()<.1+L*(.25+.6*u),Lt=Ft?30+f()**1.8*(26+74*L*(.35+u)):15+f()*13,zt=Nt-1.5-f()*3,gt=Rt-3-f()*5;(Ft?Vt:_t).push([ue,lt,Lt/2-.5,zt,Lt,gt,g,(Ft?G:Q)[Math.floor(f()*(Ft?5:7))]]),!Ft&&f()<.62&&et.push([ue,lt,Lt-.5,zt+1.4,5+f()*4,gt+1.4,g,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(f()*4)]])}for(let[Zt,Jt]of[[-v/2,-D/2],[0,-D/2],[-v/2,0],[v/4,-D/2],[-v/4,-D/2]]){let[ue,lt]=dt(rt*v+Zt,At*D+Jt);if(F(ue,lt,6)&&(O.push(t(ue,lt,11)),f()<.75)){let ot=4.2+f()*3,[L,Ft]=dt(rt*v+Zt+9,At*D+Jt+9);I.push([L,Ft,ot+2.5,ot,ot*1.1,ot,0,"#28502e"])}}}let T=(rt,At,nt)=>r(256,256,(mt,J)=>{mt.fillStyle="#000",mt.fillRect(0,0,J,J);for(let Nt=0;Nt<At;Nt++)for(let Rt=0;Rt<rt;Rt++)f()<nt&&(mt.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(f()**1.5*4)],mt.globalAlpha=.35+f()*.65,mt.fillRect((Rt+.28)*J/rt,(Nt+.26)*J/At,J/rt*.44,J/At*.5));mt.globalAlpha=1}),P=(rt,At,nt,mt)=>new Je({roughness:.9,emissive:"#fff",emissiveMap:T(rt,At,nt),emissiveIntensity:mt,...x}),w=new Je({color:"#8b8794",roughness:1,...x}),U=new ln(1,1,1),V=rt=>[rt,rt,w,w,rt,rt],pt=([rt,At])=>{let nt=Math.atan2(rt,At)/Ve;return!!a.boston&&nt>-40&&nt<-6&&Math.hypot(rt,At)<l(nt)+96},ht=(rt,At,nt)=>{wt(rt,At,nt.filter(J=>!pt(J)),!0);let mt=nt.filter(pt);mt.close=!0,wt(rt,At,mt,!0)};ht(U,V(P(4,3,.5,.8)),_t),ht(U,V(P(7,11,.34,.6)),Vt);{let rt=new un,At=[-.5,0,.5],nt=[.5,0,.5],mt=[.5,0,-.5],J=[-.5,0,-.5],Nt=[-.5,1,0],Rt=[.5,1,0];rt.setAttribute("position",new He([At,nt,Rt,At,Rt,Nt,mt,J,Nt,mt,Nt,Rt,nt,mt,Rt,J,At,Nt].flat(),3)),rt.computeVertexNormals(),ht(rt,new Je({roughness:.95,...x}),et)}ht(new As(1,1),new Je({roughness:1,emissive:"#16301c",emissiveIntensity:.5,...x}),I),O.length&&i.add(new ds(new un().setFromPoints(O),new $i({color:"#ffc67a",size:7,map:c_(r),transparent:!0,depthWrite:!1,blending:wi,...x})));{let rt=r(528,352,(J,Nt,Rt)=>{let Zt=Nt/v;J.fillStyle="#262a36",J.fillRect(0,0,Nt,Rt),J.fillStyle="#39403c",J.fillRect(E/2*Zt,E/2*Zt,Nt-E*Zt,Rt-E*Zt),J.strokeStyle="#5a5d68",J.lineWidth=6,J.strokeRect(E/2*Zt,E/2*Zt,Nt-E*Zt,Rt-E*Zt),J.fillStyle="rgba(240,205,130,.5)";for(let Jt=0;Jt<12;Jt++)J.fillRect(Jt*Nt/12,-1,Nt/26,3),J.fillRect(-1,Jt*Rt/12,3,Rt/26);for(let[Jt,ue]of[[0,0],[Nt/2,0],[Nt/4,0],[Nt*.75,0],[0,Rt/2]])for(let[lt,ot]of[[0,0],[Nt,0],[0,Rt],[Nt,Rt]]){let L=J.createRadialGradient(Jt+lt,ue+ot,0,Jt+lt,ue+ot,70);L.addColorStop(0,"rgba(255,196,120,.55)"),L.addColorStop(1,"rgba(255,196,120,0)"),J.fillStyle=L,J.fillRect(0,0,Nt,Rt)}});rt.wrapS=rt.wrapT=Cn;let At=new In(2640,2640),nt=At.attributes.uv;for(let J=0;J<nt.count;J++)nt.setXY(J,nt.getX(J)*2640/v+.5,nt.getY(J)*2640/D+.5);At.rotateX(-Math.PI/2);let mt=n(At,new Je({map:rt,emissive:"#fff",emissiveMap:rt,emissiveIntensity:.35,roughness:1}),!1,!1);mt.rotation.y=g,mt.position.y=-.4}{let rt=r(4096,256,(nt,mt,J)=>{nt.clearRect(0,0,mt,J);for(let[Nt,Rt,Zt]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let Jt=0;Jt<mt;){let ue=Zt*(.4+f()),lt=J*Rt*(.22+f()**2.2*.7*(.35+.65*u)+.08);nt.fillStyle=Nt,nt.fillRect(Jt,J-lt,ue+1,lt),nt.fillStyle="#ffd9a0";for(let ot=0;ot<ue*lt/260;ot++)nt.globalAlpha=.25+f()*.6,nt.fillRect(Jt+2+f()*(ue-4),J-lt+4+f()*(lt-6),2,2);nt.globalAlpha=1,Jt+=ue}}),At=new Ue(new ke(1190,1190,150,96,1,!0),new Ke({map:rt,side:wn,transparent:!0,alphaTest:.5,fog:!1}));rt.wrapS=Cn,rt.repeat.x=2,At.position.y=70,i.add(At)}return h}var c_=i=>i(64,64,(t,e)=>{let n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)});function h_({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h,blown:f}){let u=new qe,d=new Yn,p=new at(0,1,0),b=[],m=[],g=200,_=new ln(1,1,1),R=(z,k,tt,Y=0)=>{let[Z,Bt]=e(k,45*z);return t(Z+z*tt*Math.SQRT1_2,Bt-tt*Math.SQRT1_2,Y)},v=(z,k,tt)=>{if(!tt.length)return;let Y=new ai(z,k,tt.length);return tt.forEach(([Z,Bt,ee,Et,Xt=0],Qt)=>Y.setMatrixAt(Qt,u.compose(Z,d.setFromAxisAngle(p,Xt),new at(Bt,ee,Et)))),i.add(Y),Y},D=(z,k,tt,Y,Z,Bt,ee=!0)=>{let Et=n(_,Bt,ee);return Et.scale.set(k,tt,Y),Et.position.copy(z),Et.rotation.y=Z,Et},E=(z,k,tt)=>Ci(cn((z-k)/(tt-k),0,1)),x=(z,k,tt)=>(z*k-tt)*Math.SQRT1_2,A=(z,k,tt)=>(z*k+tt)*Math.SQRT1_2,j=o(256,256,(z,k)=>{z.clearRect(0,0,k,k),z.strokeStyle="rgba(196,203,206,.85)",z.lineWidth=5;for(let tt=-8;tt<=8;tt++)z.beginPath(),z.moveTo(tt*32,0),z.lineTo(tt*32+k,k),z.stroke(),z.beginPath(),z.moveTo(tt*32+k,0),z.lineTo(tt*32,k),z.stroke()});j.wrapS=j.wrapT=Cn;let F=new Je({map:j,transparent:!0,side:Ne,depthWrite:!1,roughness:.6,metalness:.2}),st=s("#aeb6ba",{metalness:.5,roughness:.45}),xt=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),ft=(z,k,tt,Y=.3)=>{let Z=[],Bt=[],ee=[],Et=[];z.slice(0,-1).forEach((Qt,jt)=>{let ve=z[jt+1],pe=Qt.distanceTo(ve),ie=Math.max(1,Math.round(pe/9)),ae=-Math.atan2(ve.z-Qt.z,ve.x-Qt.x);Z.push([Qt,ve,ve.clone().setY(ve.y+k),Qt.clone().setY(Qt.y+k)]),Bt.push(pe);for(let de=0;de<=ie;de++)ee.push([Qt.clone().lerp(ve,de/ie).add(new at(0,k/2,0)),.17,k,.17]);let we=Qt.clone().lerp(ve,.5);we.y+=k,Et.push(new qe().compose(we,new Yn().setFromEuler(new Ui(0,ae,Math.atan2(ve.y-Qt.y,Math.hypot(ve.x-Qt.x,ve.z-Qt.z)),"YXZ")),new at(pe+.1,Y,Y)))});let Xt=new ai(_,tt,Et.length);Et.forEach((Qt,jt)=>Xt.setMatrixAt(jt,Qt)),i.add(Xt),n(r(Z,Qt=>[0,0,Bt[Qt]/3,k/3]),F,!1,!1),v(new ke(1,1,1,6),st,ee)},It=new qe().makeScale(0,0,0),dt=z=>{b.forEach(tt=>{tt.visible=!!z});let k=z&&z.A.clone().sub(z.E).setY(0).normalize();for(let tt of m){let Y=tt.hide?.(z);tt.at.forEach((Z,Bt)=>tt.m.setMatrixAt(Bt,(Y?Y[Bt]:k&&Z.clone().sub(z.E).dot(k)<215)?It:tt.was[Bt])),tt.m.instanceMatrix.needsUpdate=!0}};dt.all=z=>{b.forEach(tt=>{tt.visible=!0});let k=z.map(tt=>tt.A.clone().sub(tt.E).setY(0).normalize());for(let tt of m){let Y=z.map(Z=>tt.hide?.(Z));tt.at.forEach((Z,Bt)=>tt.m.setMatrixAt(Bt,z.some((ee,Et)=>Y[Et]?Y[Et][Bt]:Z.clone().sub(ee.E).dot(k[Et])<150)?It:tt.was[Bt])),tt.m.instanceMatrix.needsUpdate=!0}};let wt=z=>o(256,512,(k,tt,Y)=>{if(k.clearRect(0,0,tt,Y),z==="pine"){k.fillStyle="#4b3a2c",k.fillRect(tt/2-4,Y*.1,8,Y*.9);for(let Et=Y*.04,Xt=0;Et<Y*.86;Et+=Y*.033,Xt++){let Qt=(8+Et/Y*118)*(.72+a()*.42);for(let jt of[-1,1])for(let ve=0;ve<26;ve++){let pe=a(),ie=tt/2+jt*pe*Qt,ae=Et+pe*12+(a()-.5)*17;k.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],k.globalAlpha=.9,k.beginPath(),k.ellipse(ie,ae,5+a()*9,2+a()*3,jt*.35,0,7),k.fill()}}k.globalAlpha=1;return}let Z=z==="birch",Bt=Z?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],ee=(Et,Xt,Qt,jt,ve,pe)=>{let ie=Et+Math.sin(Qt)*jt,ae=Xt-Math.cos(Qt)*jt;if(k.strokeStyle=Bt[pe>3?0:1],k.lineWidth=Math.max(1.1,ve),k.lineCap="round",k.beginPath(),k.moveTo(Et,Xt),k.quadraticCurveTo((Et+ie)/2+(a()-.5)*jt*.16,(Xt+ae)/2,ie,ae),k.stroke(),!pe){if(z==="oak")for(let de=0;de<2;de++)a()<.5&&(k.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],k.fillRect(ie+a()*6-3,ae+a()*6-3,4,3));return}let we=pe>4?2:2+(a()<.55?1:0);for(let de=0;de<we;de++)ee(ie,ae,Qt*.82+(de-(we-1)/2)*(.52+a()*.28)+(a()-.5)*.16,jt*(.68+a()*.16),ve*.64,pe-1);pe>2&&ee(Mn(Et,ie,.6),Mn(Xt,ae,.6),Qt+(a()<.5?-1:1)*(.6+a()*.35),jt*.6,ve*.45,pe-2)};ee(tt/2,Y,(a()-.5)*.1,Y*(Z?.3:.27),Z?9:15,6)}),_t=(()=>{let z=new In(1,1),k=z.clone().rotateY(Math.PI/2),tt=vc([z,k]);return tt.translate(0,.5,0),tt})(),Vt=(z,k,tt,Y=0)=>{n(new ke(.16,.3,tt,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(t(z,k,Y+tt/2)),n(new yn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(t(z,k,Y+tt+.2)),f.push(ru({V:t,add:n,paper:o},z,k,Y+tt-.7,9.5,5.2,.18))};if(l.own===2)return u_({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:v,put:D,run:ft,link:F,pipe:st,yellow:xt,box:_,offOf:x,alongOf:A,later:b,woods:m,paintTree:wt,cross:_t,flagpole:Vt}),dt;if(l.own===4)return Pd({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,people:h,by:R,many:v,put:D,run:ft,link:F,pipe:st,box:_,offOf:x,alongOf:A,later:b,woods:m,cross:_t,flagpole:Vt}),dt;if(l.own===5)return Fd({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:v,put:D,run:ft,link:F,pipe:st,yellow:xt,box:_,later:b,woods:m,cross:_t}),dt;let et=l.own===3,I=Math.SQRT1_2,O=(z,k={})=>s(z,{side:Ne,...k}),q=11,Q=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],G=z=>{let k=0;for(;k<Q.length-2&&z>Q[k+1][0];)k++;let[tt,Y,Z]=Q[k],[Bt,ee,Et]=Q[k+1],Xt=E(z,tt,Bt);return[Mn(Y,ee,Xt),Mn(Z,Et,Xt)]},T=(z,k)=>Math.max(q*E(-k,...G(z)),8*E(-(z+k)*I,31,58)*(1-E((k-z)*I,45,120)))*(1-.72*E(-z,74,126)*E(-k,-40,20)),P=(z,k)=>11*E(Math.max(-z-17,Math.hypot(z,k)-g-7),0,50)*E(k,118,165)*(1-E(z,50,130)),w=(z,k,tt=0)=>{let Y=T(z,k)-P(z,k)+tt-(et?q:0),Z=-100-k,Bt=z+12;return et?t((Z-Bt)*I,(Z+Bt)*I,Y):t((z-k)*I,(z+k)*I,Y)},U=(z,k)=>et?[(k-z)*I-12,-100-(z+k)*I]:[(z+k)*I,(k-z)*I],V=(z,k)=>({P:z,turn:k,by:(tt,Y,Z,Bt=0)=>{let[ee,Et]=e(Y,45*tt);return z(ee+tt*Z*I,Et-Z*I,Bt)}}),pt=V((z,k,tt=0)=>w((z+k)*I,(k-z)*I,tt),et?Math.PI/2:0),ht=V((z,k,tt=0)=>w((k-z)*I-12,-100-(z+k)*I,tt),et?0:-Math.PI/2),rt=et?Math.PI*.75:Math.PI/4,At=z=>z.box||=[Math.min(...z.map(k=>k[0])),Math.max(...z.map(k=>k[0])),Math.min(...z.map(k=>k[1])),Math.max(...z.map(k=>k[1]))],nt=(z,k,tt,Y=0)=>{let Z=At(z);return k<Z[0]-Y||k>Z[1]+Y||tt<Z[2]-Y||tt>Z[3]+Y},mt=(z,k,tt)=>{if(nt(z,k,tt))return!1;let Y=!1;for(let Z=0,Bt=z.length-1;Z<z.length;Bt=Z++){let[ee,Et]=z[Z],[Xt,Qt]=z[Bt];Et>tt!=Qt>tt&&k<(Xt-ee)*(tt-Et)/(Qt-Et)+ee&&(Y=!Y)}return Y},J=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],Nt=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],Rt=(z,k)=>{let tt=new gs(z.map(([Bt,ee])=>new at(Bt,0,ee))).getPoints(28),Y=[],Z=[];return tt.forEach((Bt,ee)=>{let Et=tt[Math.max(0,ee-1)],Xt=tt[Math.min(tt.length-1,ee+1)],Qt=Math.hypot(Xt.x-Et.x,Xt.z-Et.z),jt=-(Xt.z-Et.z)/Qt*k/2,ve=(Xt.x-Et.x)/Qt*k/2;Y.push([Bt.x+jt,Bt.z+ve]),Z.unshift([Bt.x-jt,Bt.z-ve])}),[...Y,...Z]},Zt=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],Jt=Zt.map((z,k)=>Rt(z,k>1?26:21)),ue=Zt.map((z,k)=>Rt(z,k>1?33:28)),lt=[271,-36],ot=(z,k)=>[lt[0]+z*Math.cos(k*Ve),lt[1]+z*Math.sin(k*Ve)],L=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(z,k)=>ot(86,48-k*8))],Ft=[[196,-27],[230,-27],[230,28],[196,28]],Lt=[[256,-174],[256,-136],[314,-146],[316,-180]],zt=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],gt=(z,k)=>{let[tt,Y]=e(z,k);return[(tt+Y)*I,(Y-tt)*I]},Mt=(z,k)=>{let[tt,Y]=e(z,k);return[(Y-tt)*I-12,-100-(tt+Y)*I]},kt=(z,k,tt=-45,Y=45)=>Array.from({length:31},(Z,Bt)=>z(k,Mn(tt,Y,Bt/30))),$t=(z,k,tt)=>z>0?[k,-tt]:[-tt,k],C=(z,k,tt)=>z>0?[tt-12,-100-k].map((Y,Z)=>Z?Y:-tt-12):[k-12,-100+tt];{let k=o(2048,2048,(Et,Xt)=>{let Qt=Xt/1040,jt=(de,M)=>{Et.beginPath(),de.forEach((it,K)=>Et[K?"lineTo":"moveTo"](...it)),Et.closePath(),Et.fillStyle=M,Et.fill()},ve=(de,M,it,K,ct,bt,ce,xe=1.6,fe)=>{for(let ye=0;ye<de;ye++){let Re=Mn(K,bt,a()),Be=Mn(ct,ce,a());fe&&!fe(Re,Be)||(Et.globalAlpha=it*(.4+a()*.6),Et.fillStyle=M[Math.floor(a()*M.length)],Et.fillRect(Re,Be,.5+a()*xe,.5+a()*xe*.7))}Et.globalAlpha=1};Et.setTransform(Qt,0,0,Qt,460*Qt,520*Qt),Et.fillStyle="#6a5037",Et.fillRect(-460,-520,1040,1040),ve(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),jt(zt,"#526f30"),ve(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(de,M)=>mt(zt,de,M));{let[de,M]=[-398,-161],it="#97846f",K=(bt,ce)=>[de+(bt+ce)*I,M+(bt-ce)*I],ct=(bt,ce,xe,fe)=>{Et.beginPath(),Et.arc(bt,ce,xe,0,6.2832),Et.fillStyle=fe,Et.fill()};Et.save(),jt([K(-6,-6),K(240,-6),K(240,240),K(-6,240)],"rgba(0,0,0,0)"),Et.clip(),ct(de+60,M,95,it),Et.restore(),jt([K(7,7),K(84,7),K(84,84),K(7,84)],"#526f30"),ct(de,M,14,it),ct(de+60,M,9,it),Et.strokeStyle="#efece2",Et.lineWidth=.6;for(let bt of[K(300,0),K(0,300)])Et.beginPath(),Et.moveTo(de,M),Et.lineTo(...bt),Et.stroke()}jt([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),jt([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let de of[-16,-21.5])jt([[92,de],[92,de-1.6],[199,de-5.6],[199,de-3.6]],"rgba(118,104,76,.55)");jt([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[de,M]of[[118,6.5],[165,6]])Et.beginPath(),Et.arc(de,-36,M,0,6.2832),Et.fillStyle="#96765f",Et.fill();ve(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),ve(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),jt([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),ve(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),jt([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let de of ue)jt(de,"#857d6c");for(let[de,M]of[...Jt.map(it=>[it,"#737477"]),[J,"#978d7b"],[Nt,"#7e7d7b"],[Ft,"#85837e"],[L,"#8f8e8a"],[Lt,"#a08a68"]]){jt(de,M);let it=de.map(ct=>ct[0]),K=de.map(ct=>ct[1]);ve(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...it),Math.min(...K),Math.max(...it),Math.max(...K),1,(ct,bt)=>mt(de,ct,bt))}{let de=(M,it,K)=>{Et.beginPath(),Et.arc(...M,it,0,6.2832),Et.fillStyle=K,Et.fill()};Et.save(),jt([ot(-4,0),ot(86,-45),ot(110,0),ot(86,45)],"rgba(0,0,0,0)"),Et.clip(),de(ot(30,0),40,"#9b8f7d"),Et.restore(),de(ot(0,0),7,"#9b8f7d"),de(ot(32,0),3,"#b3a893"),Et.strokeStyle="#f2efe6",Et.lineWidth=.7;for(let M of[-45,45])Et.beginPath(),Et.moveTo(...ot(1,M)),Et.lineTo(...ot(85,M)),Et.stroke()}{let de=5,M=()=>(de=de*16807%2147483647)/2147483647;for(let it=0;it<14e3;it++){let K=69+M()*351,ct=-325+M()*164;mt(J,K,ct)&&(Et.globalAlpha=.2+M()*.3,Et.fillStyle=["#c9c1b2","#6c6354","#857a68","#b3a998"][it%4],Et.fillRect(K,ct,.5+M()*1.2,.5+M()*.9))}Et.globalAlpha=1}{let de=Et.createLinearGradient(-97,0,-46,0);de.addColorStop(0,"rgba(106,80,55,1)"),de.addColorStop(.25,"rgba(106,80,55,1)"),de.addColorStop(1,"rgba(106,80,55,0)"),Et.fillStyle=de,Et.fillRect(-97,-81,52,56),ve(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let pe=de=>{Et.save(),Et.beginPath(),[de(0,0),...kt(de,200)].forEach((M,it)=>Et[it?"lineTo":"moveTo"](...M)),Et.clip();for(let M=-45;M<60;M++)Et.fillStyle=M&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",Et.fillRect(-440,M*9.5,880,9.5),Et.fillRect(M*9.5,-440,9.5,880);Et.restore()},ie="#4b6b2c",ae="#96765f",we="#6d6e69";jt([...kt(gt,201),$t(1,200,7),$t(1,80,14),$t(1,40,24),$t(1,0,24),[-24,-14],[-24,0],$t(-1,40,24),$t(-1,80,14),$t(-1,200,7)],ie),pe(gt),jt([[-20,-20],[58,-19],...kt((de,M)=>{let[it,K]=e(de,M);return[(it+K+50)*I,(K+50-it)*I]},59,-78,78).reverse(),[-19,58]],ae),jt([[6,6],[64,4],[66,66],[4,64]],ie);{let[de,M]=gt(50,0);Et.beginPath(),Et.arc(de,M,5.6,0,6.2832),Et.fillStyle=ae,Et.fill()}jt([...kt(Mt,201),C(1,200,25),C(1,0,28),C(-1,0,25),C(-1,200,5.5)],ie),pe(Mt);{let[de,M]=Mt(43,0);Et.beginPath(),Et.arc(de,M,58,0,6.2832),Et.fillStyle=we,Et.fill(),jt([C(1,48,27.4),C(1,-3,28.4),C(-1,-3,25.8),C(-1,51,20.4),[de,M]],we)}Et.strokeStyle="#efece2",Et.lineWidth=.5;for(let[de,M]of[[gt,45],[gt,-45],[Mt,45],[Mt,-45]])Et.beginPath(),Et.moveTo(...de(2,M)),Et.lineTo(...de(200,M)),Et.stroke()});k.anisotropy=8;let tt=188,Y=1130,Z=new In(Y,Y,tt,tt);Z.rotateX(-Math.PI/2);let Bt=Z.attributes.position,ee=Z.attributes.uv;for(let Et=0;Et<Bt.count;Et++){let Xt=Bt.getX(Et)+45,Qt=-Bt.getZ(Et)-12,jt=w(Xt,Qt,-.25);Bt.setXYZ(Et,jt.x,jt.y,jt.z),ee.setXY(Et,cn((Xt+460)/1040,.004,.996),cn(1-(Qt+520)/1040,.004,.996))}Z.computeVertexNormals(),n(Z,new Je({map:k,roughness:1}),!1)}let S=O("#1b5a3f",{roughness:.85}),X=O("#17181b",{roughness:1}),Ct=z=>{let k=[];for(let tt=-45;tt<=45;tt+=3)k.push(z.P(...e(g+.3,tt)));return k},Dt=(z,k,tt)=>{let Y=[],Z=(Bt,ee)=>z.P(...e(g-.1,Bt),ee);for(let Bt=0;Bt<6;Bt++){let ee=Mn(k,tt,Bt/6),Et=Mn(k,tt,(Bt+1)/6);Y.push([Z(ee,.15),Z(Et,.15),Z(Et,3.7),Z(ee,3.7)])}n(r(Y),S,!0)};ft(Ct(pt),4,xt,.4),ft(Ct(ht),4,xt,.4),Dt(pt,-9,4),Dt(ht,-10,-.8),Dt(ht,.4,9),ft([pt.by(1,68,19),pt.by(1,130,12),pt.by(1,g,7),pt.P(...e(g+.3,45))],4,xt,.3),ft([pt.by(-1,75,19),pt.by(-1,140,12),pt.by(-1,g,7),pt.P(...e(g+.3,-45))],4,st,.22);for(let z of[-1,1])ft([pt.by(z,6,25),pt.by(z,42,20)],5,st,.2);let oe=(z,k)=>z>0?28-(k-1)*.015:25.4-(k-1)*.1;for(let[z,k,tt,Y]of[[1,21,45,60],[-1,24,48,76]]){let Z=Bt=>ht.by(z,Bt,oe(z,Bt));ft([ht.P(...e(g+.3,45*z)),Z(g),Z(Y)],4,xt,.3),ft([Z(Y),Z(tt)],5,st,.2),ft([Z(k),Z(6)],5,st,.2)}for(let z of[pt,ht])v(new ke(1,1,1,8),s("#f2c81e"),[-1,1].map(k=>[z.P(...e(g+.6,45*k),6),.3,12,.3]));let se=()=>{let z=ht,k=14,tt=(Et,Xt,Qt)=>[(Et*Xt+Et*Qt)*I,(Xt-Qt)*I],Y=[tt(-1,1,oe(-1,1)),[-10.5,-22.8],[.5,-25.2],[11.5,-24],tt(1,1,oe(1,1))],Z=(Et,Xt,Qt,jt=0)=>{let[ve,pe]=Y[Et],[ie,ae]=Y[Et+1];return z.P(Mn(ve,ie,Xt),Mn(pe,ae,Xt)+jt,Qt)},Bt=[],ee=[];ft(Y.map(Et=>z.P(...Et)),k,st,.2);for(let Et=0;Et<4;Et++){Bt.push([Z(Et,0,k),Z(Et,1,k),Z(Et,1,k+3.2,3.6),Z(Et,0,k+3.2,3.6)]);let Xt=Et?0:.3,Qt=Et<3?1:.97;ee.push([Z(Et,Xt,.1,.3),Z(Et,Qt,.1,.3),Z(Et,Qt,4.7,.3),Z(Et,Xt,4.7,.3)])}n(r(Bt,()=>[0,0,4,1.6]),F,!1,!1),n(r(ee),X,!0)};((z,k,tt,Y,Z)=>{ft([z.by(-1,4,26),z.P(-k,tt),z.P(k,tt),z.by(1,4,26)],Y,st,.2),n(r([[z.P(-k,tt,Y),z.P(k,tt,Y),z.P(k,tt+4,Y+3.5),z.P(-k,tt+4,Y+3.5)]],()=>[0,0,9,2]),F,!1,!1),n(r([[z.P(-Z,tt+.3,.1),z.P(Z,tt+.3,.1),z.P(Z,tt+.3,4.6),z.P(-Z,tt+.3,4.6)]]),X,!0)})(pt,14,-25,13,11),se();{let z=pt,k=(Z,Bt,ee,Et,Xt,Qt,jt)=>{let ve=z.P(Z,Bt,0);return ve.y=z.P(Z,-45,0).y+ee,D(ve,Et,Xt,Qt,z.turn,jt)};k(2,-45,4.6,10,9.6,8,s("#23914c")),k(2,-45,9.7,11.4,.6,9.6,s("#17633a")),k(2,-40.9,6.4,5,3,.25,s("#1a743c")),k(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let tt=[],Y=[z.by(-1,46,28),z.by(-1,8,32),z.P(-15,-30),z.P(15,-30),z.by(1,8,32),z.by(1,40,28)];Y.slice(0,-1).forEach((Z,Bt)=>{let ee=Y[Bt+1],Et=Z.distanceTo(ee),Xt=Math.atan2(-(ee.z-Z.z),ee.x-Z.x);for(let Qt=0;Qt<Et;Qt+=1.75)for(let jt=0;jt<3;jt++)tt.push([Z.clone().lerp(ee,(Qt+jt%2*.8)/Et).setY(et?-q+.5+jt*.95:.5+jt*.95),1.9+a()*.8,1.1,1.5,Xt+a()*.25])}),v(new Fi(.62,0),s("#74757a",{flatShading:!0}),tt)}let Pt=(()=>{let z=o(256,256,(k,tt,Y)=>{k.fillStyle="#27315c",k.fillRect(0,0,tt,Y);for(let Z=0;Z<Y;Z+=16)k.fillStyle="rgba(0,0,12,.4)",k.fillRect(0,Z,tt,2.6),k.fillStyle="rgba(255,255,255,.05)",k.fillRect(0,Z+3,tt,3)});return new Je({map:z,roughness:.75,side:Ne})})(),Kt=O("#f1f1ec",{roughness:.6}),le=s("#8b8a86");{let z=ht,k=-2,tt=-36,Y=9.6,Z=5.2,Bt=jt=>(jt&&b.push(jt),jt),ee=(jt,ve,pe,ie,ae,we,de)=>Bt(D(z.P(jt,ve,pe),ie,ae,we,z.turn,de)),Et=s("#4f6fae",{roughness:.8}),Xt=s("#8a7660"),Qt=(jt,ve,pe)=>z.P(k+jt,tt+ve,pe);ee(k,tt,.5,20,1,11,le),ee(k,tt,4.4,19,7.4,10.2,Et);for(let jt of[-1,1])ee(k+jt*6.4,tt+Z+.1,4.6,5.4,6.4,.3,s("#456099"));ee(k,tt+Z+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),ee(k,tt,8.2,19.5,.4,10.7,s("#1c2446"));{let ie=[[Qt(-Y,Z,8.3),Qt(Y,Z,8.3),Qt(Y,Z,19),Qt(-Y,Z,19)],[Qt(Y,-Z,8.3),Qt(-Y,-Z,8.3),Qt(-Y,-Z,17.4),Qt(Y,-Z,17.4)],...[-1,1].map(we=>[Qt(we*Y,-Z,8.3),Qt(we*Y,Z,8.3),Qt(we*Y,Z,19),Qt(we*Y,-Z,17.4)])];Bt(n(r(ie,we=>we<2?[0,0,1.4,1]:[0,0,.8,1]),Pt,!0));let ae=(we,de,M)=>Qt(we,de,M+(de+Z)/(2*Z)*(19-17.4)+17.4);Bt(n(r([[ae(-Y-.9,Z+1.4,.95),ae(Y+.9,Z+1.4,.95),ae(Y+.9,-Z-3.4,.95),ae(-Y-.9,-Z-3.4,.95)]]),O("#4a4d50"),!0)),Bt(n(r([[ae(-Y-.9,Z+1.4,-.35),ae(Y+.9,Z+1.4,-.35),ae(Y+.9,Z+1.4,.95),ae(-Y-.9,Z+1.4,.95)],[ae(-Y-.9,-Z-3.4,-.1),ae(Y+.9,-Z-3.4,-.1),ae(Y+.9,-Z-3.4,.95),ae(-Y-.9,-Z-3.4,.95)],...[-1,1].map(we=>[ae(we*(Y+.9),-Z-3.4,-.1),ae(we*(Y+.9),Z+1.4,-.35),ae(we*(Y+.9),Z+1.4,.95),ae(we*(Y+.9),-Z-3.4,.95)]),[ae(-Y-.9,Z+1.4,-.1),ae(Y+.9,Z+1.4,-.1),ae(Y+.9,-Z-3.4,-.1),ae(-Y-.9,-Z-3.4,-.1)]]),Kt,!0))}for(let jt of[-1,1])ee(k+jt*3.75,tt+Z+.15,15.6,6.6,4.4,.25,s("#1f2850")),ee(k+jt*7.15,tt+Z+.2,15.6,.25,4.5,.3,Kt),ee(k+jt*9.45,tt+Z+.1,13.6,.3,10.4,.3,Kt),ee(k+jt*3.75,tt+Z+.22,13.3,6.8,.2,.3,Kt);ee(k,tt+Z+.22,15.6,.55,4.8,.35,s("#e9e4c9")),ee(k,tt+Z+.2,11.2,9.4,2.4,.25,Kt);{let it=function(K){Bt(v(_,Xt,K))},jt=-Y-2.7,ve=[],pe=(K,ct,bt,ce,xe,fe)=>ve.push([Qt(K,ct,bt),ce,xe,fe,z.turn]);pe(jt,2.2,8.4,5.2,.35,6.2);for(let K of[jt-2.4,jt+2.4])for(let ct of[5,-.7])pe(K,ct,4.2,.4,8.4,.4);for(let[K,ct,bt,ce]of[[jt,5.1,5.2,.25],[jt-2.5,2.2,.25,6]]){pe(K,ct,11.7,bt,.3,ce),pe(K,ct,9.2,bt,.2,ce);let xe=8;for(let fe=0;fe<=xe;fe++)pe(K+(bt>1?(fe/xe-.5)*bt:0),ct+(ce>1?(fe/xe-.5)*ce:0),10.2,.16,3,.16)}let ie=11,ae=-1,we=.98,de=8.4/ie;for(let K=0;K<ie;K++){let ct=ae-K*we,bt=8.4-(K+1)*de;pe(jt,ct,bt+.1,4.2,.2,1.1),pe(jt-2.2,ct,bt+1.75,.16,3.4,.16),pe(jt+2.2,ct,bt+1.75,.16,3.4,.16)}it(ve);let M=[];for(let K of[jt-2.2,jt+2.2])for(let[ct,bt]of[[3.45,.3],[.1,.7]])M.push([Qt(K,ae+.5,8.4+ct-.4),Qt(K,ae-ie*we+.4,ct),Qt(K,ae-ie*we+.4,ct+bt),Qt(K,ae+.5,8.4+ct+bt-.4)]);Bt(n(r(M),O("#8a7660"),!0)),ee(k-Y-.1,tt+1.6,11.9,.25,6.6,3,Kt)}}let H=o(512,128,(z,k,tt)=>{z.fillStyle="#d3ad77",z.fillRect(0,0,k,tt);for(let Y=0;Y<170;Y++){z.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,z.lineWidth=1+a()*2;let Z=a()*tt;z.beginPath(),z.moveTo(0,Z),z.bezierCurveTo(k*.3,Z+a()*14-7,k*.6,Z+a()*14-7,k,Z),z.stroke()}z.fillStyle="rgba(70,40,15,.45)";for(let Y=0;Y<8;Y++)z.fillRect(Y*64,0,1.8,tt)}),Ut=new Je({map:H,roughness:.85,side:Ne}),St=O("#4b372b"),Ht=O("#4a4d50"),Wt=s("#c59d64"),te=(z,k,tt,Y,Z,Bt,ee,Et,Xt)=>{let Qt=Z+Bt,jt=Math.PI/2-k*Math.PI/4+z.turn,ve=(K,ct,bt)=>z.by(k,K,ct,bt),pe=(K,ct,bt,ce,xe,fe,ye=fe)=>[ve(K,bt,xe),ve(ct,ce,xe),ve(ct,ce,ye),ve(K,bt,fe)],ie=Pt,ae=ee?1:0,we=(tt+Y)/2,de=Y-tt;n(r([pe(tt,Y,Qt,Qt,ae,7.9),pe(tt,tt,Z,Qt,ae,9,7.9),pe(Y,Y,Z,Qt,ae,9,7.9)],K=>K?[0,0,.5,1]:[0,0,3,1]),ie,!0),n(r([pe(tt+.2,Y-.2,Qt-.15,Qt-.15,ae,7.8),pe(tt+.15,tt+.15,Z+.5,Qt,ae,8.8,7.8),pe(Y-.15,Y-.15,Z+.5,Qt,ae,8.8,7.8)],K=>K?[0,0,.5,1]:[0,0,1,1]),ee?St:Ut,!1),ee&&D(ve(we,(Z+Qt)/2,.5),de,1,Bt,jt,le),n(r([[ve(tt-1,Z-1.8,9.9),ve(Y+1,Z-1.8,9.9),ve(Y+1,Qt+1,8.1),ve(tt-1,Qt+1,8.1)]]),Ht,!0),n(r([pe(tt-1,Y+1,Z-1.85,Z-1.85,8.8,9.95),pe(tt-1.05,tt-1.05,Z-1.8,Qt+1,9.1,9.95,8.15).map((K,ct)=>ct===1?ve(tt-1.05,Qt+1,7.3):K),pe(Y+1.05,Y+1.05,Z-1.8,Qt+1,9.1,9.95,8.15).map((K,ct)=>ct===1?ve(Y+1.05,Qt+1,7.3):K),pe(tt-1,Y+1,Qt+1.05,Qt+1.05,7.4,8.15)]),Kt,!1);let M=[],it=s("#24272b");for(let K=0;K<5;K++)M.push([ve(Mn(tt+.3,Y-.3,K/4),Z,4.5),K%4?.35:.8,9,K%4?.35:.8,jt]);if(v(_,Kt,M.filter((K,ct)=>!(ct%4)||!ee)),ee&&v(_,it,M.filter((K,ct)=>ct%4)),ee||v(_,Kt,[tt,Y].map(K=>[ve(K,Qt,4),.8,8,.8,jt])),D(ve(we,Qt-1.6,ae+1.6),de-2,.3,1.5,jt,ee?s("#4a608c"):Wt),D(ve(we,Qt-.5,ae+2.9),de-2,1.2,.3,jt,ee?s("#4a608c"):Wt),Xt&&(n(r([pe(Y-5,Y,Z-.1,Z-.1,0,9)],()=>[0,0,.5,1]),Pt,!0),n(r([pe(Y-4.9,Y-.1,Z+.1,Z+.1,0,8.9)],()=>[0,0,.3,1]),Ut,!1),v(_,Kt,[[ve(Y-5,Z-.1,4.5),.5,9,.5,jt]])),n(r([pe(tt,Y-(Xt?9:5),Z,Z,0,ee?6:Xt?8.6:3.8)],()=>[0,0,de/3,1.6]),F,!1,!1),ee){let K=[],ct=[];for(let ye of[-.3,0,.3])for(let Re of[Qt+.1,Qt-.3])K.push([ve(we+ye*de,Re,6.2),2.9,1.7,.25,jt]),ct.push([ve(we+ye*de,Re+(Re>Qt?.1:-.1),6.2),2.3,1.1,.3,jt]);v(_,Kt,K),v(_,s("#2b3440"),ct),n(new ke(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(ve(k<0?Y-2.4:tt+2.4,Z+3,2.5));let ce=o(512,64,(ye,Re,Be)=>{ye.fillStyle="#f4f5f2",ye.fillRect(0,0,Re,Be),ye.fillStyle="#27407c",ye.font="bold 50px Arial",ye.textAlign="center",ye.textBaseline="middle",[...Et].forEach((tn,Pe)=>ye.fillText(tn,Re/2+(Pe-(Et.length-1)/2)*50,Be/2+3))}),xe=Z-2,fe=(ye,Re)=>ve(we-k*ye,xe,Re);n(r([[fe(-4.4,8.75),fe(4.4,8.75),fe(4.4,9.95),fe(-4.4,9.95)]],()=>[0,0,1,1]),new Je({map:ce,side:Ne}),!1,!1)}};te(pt,1,42,68,18,10,!1,"",!0),te(pt,-1,46,74,18,10,!1),te(ht,1,21,45,27.4,10,!0,"VISITORS"),te(ht,-1,24,48,21.6,10,!0,"HOME");let be=(z,k)=>v(_,k,z.flatMap(([tt,Y])=>{let Z=(Bt,ee,Et)=>tt.clone().add(new at(Bt*Math.cos(Y)+Et*Math.sin(Y),ee,-Bt*Math.sin(Y)+Et*Math.cos(Y)));return[[Z(0,2.5,0),6.4,.25,2.6,Y],[Z(0,1.5,2.4),6.4,.2,.9,Y],[Z(0,1.5,-2.4),6.4,.2,.9,Y],[Z(-2,1.2,0),.3,2.4,3.6,Y],[Z(2,1.2,0),.3,2.4,3.6,Y]]}));be([[ht.by(-1,15,29.5),rt],[ht.by(1,12,34),rt+Math.PI/2],[w(133,-25.5),rt],[w(144,-26),rt]],s("#2b56a8")),be([[ht.by(-1,58,25),rt],[w(155,-26.5),rt],[w(214,-20),rt],[w(214,23),rt]],s("#6b5a49"));{let tt=Math.cos(rt+Math.PI/2),Y=Math.sin(rt+Math.PI/2),Z=w(140,-76),Bt=(K,ct,bt)=>new at(Z.x+K*tt+bt*Y,Z.y+ct,Z.z-K*Y+bt*tt),ee=[],Et=["#77736c","#8a857b","#625f5a","#7f7566"].map(K=>s(K,{flatShading:!0})),Xt=[[],[],[],[]],Qt=rt+Math.PI/2;D(Bt(0,1.35,0),6,2.9,3.5,Qt,s("#4a4742"));for(let K=0;K<5;K++){let ct=.28+K*.6,bt=K%2*.55;for(let ce of[-1,1]){for(let xe=-3.2+bt;xe<3.3;xe+=1.08)Xt[Math.floor(a()*4)].push([Bt(xe+a()*.2,ct,ce*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,Qt+a()*.2-.1]);for(let xe=-1.5+bt;xe<1.6;xe+=1.05)Xt[Math.floor(a()*4)].push([Bt(ce*(3.12+a()*.22),ct,xe),.7,.56+a()*.1,.95+a()*.25,Qt+a()*.2-.1])}}Xt.forEach((K,ct)=>v(new Fi(.62,0),Et[ct],K.map(([bt,ce,xe,fe,ye])=>[bt,ce,xe,fe,ye])));let jt=13,ve=Array.from({length:jt},(K,ct)=>{let bt=ct/jt*6.2832,ce=.9+a()*.2;return[Math.cos(bt)*5.3*ce,Math.sin(bt)*3.2*ce]}),pe=[],ie=(K,ct,bt)=>ve.map(([ce,xe],fe)=>Bt(ce*K,ct+Math.sin(fe*2.3+bt)*.08,xe*K)),ae=ie(.9,2.85,0),we=ie(1,3.3,1),de=ie(.97,3.85,2),M=ie(.6,4.02,3),it=Bt(0,4.05,0);for(let K=0;K<jt;K++){let ct=(K+1)%jt;pe.push([ae[ct],ae[K],we[K],we[ct]],[we[ct],we[K],de[K],de[ct]],[de[ct],de[K],M[K],M[ct]],[M[ct],M[K],it,it],[ae[K],ae[ct],Bt(0,2.85,0),Bt(0,2.85,0)])}n(r(pe),O("#8b8a84",{flatShading:!0}),!0)}D(w(272,58,2.8),9,4.6,6,rt-.3,s("#b3282a")),D(w(272,58,5.3),9.4,.4,6.4,rt-.3,s("#2a2c30"));{let z=[];for(let Z=-48;Z<106;Z+=6)z.push([w(Z,-60.5,.3),5.8,1.5,1.6,rt]);v(_,s("#86857f"),z);let[k,tt]=[177,-51];D(w(k,tt,4),20,8.4,8,rt,s("#d9d8cd"));let Y=[];for(let Z=-9;Z<=9;Z++)for(let Bt of[-4.05,4.05])Y.push([w(k+Z,tt+Bt,4),.25,7.8,.2,rt]);v(_,s("#bfbeb2"),Y)}ft([[198,-44],[150,-44],[104,-43],[103,-25]].map(([z,k])=>w(z,k)),8,st,.2);{let z=n(new yn(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);z.scale.set(1,.13,1),z.position.copy(w(118,-36,-.15)),v(_,s("#f2efe6"),[[w(118,-36,.5),.45,.16,1.9,rt],[w(165,-36,.06),1.4,.2,1.4,rt+Math.PI/4]])}{let z=new Un,k=s("#1f5a3a",{roughness:.8}),tt=s("#eef0ea",{roughness:.6}),Y=o(256,128,(jt,ve,pe)=>{jt.fillStyle="#6f7376",jt.fillRect(0,0,ve,pe);for(let ie=0;ie<12;ie++)for(let ae=-1;ae<18;ae++)jt.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,jt.fillRect(ae*16+ie%2*8,ie*pe/12,15,pe/12-1)}),Z=new Je({map:Y,roughness:.95,side:Ne});z.position.copy(w(213,4)),z.rotation.y=(et?Math.PI/2:0)-Math.PI/4,i.add(z);let Bt=(jt,ve,pe,ie,ae,we,de)=>{let M=new Ue(_,de);return M.scale.set(jt,ve,pe),M.position.set(ie,ae,we),M.castShadow=M.receiveShadow=!0,z.add(M),M};Bt(22,9,11,0,4.5,-1,k);for(let jt of[-10.8,10.8])Bt(.9,9,.9,jt,4.5,7.2,tt),Bt(.7,9,.7,jt,4.5,4.5,tt);Bt(10.5,4.6,.3,.6,5.6,4.6,tt),Bt(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let jt=1;jt<6;jt++)Bt(9.7,.08,.35,.6,3.7+jt*.63,4.75,s("#b9bab3"));Bt(11.4,.35,1.6,.6,3.3,5.2,tt),Bt(2.2,2.6,.3,-7.8,5.6,4.6,tt),Bt(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let jt=0;jt<4;jt++)Bt(2.2,.6,.2,8.6,7.2-jt*.85,4.6,tt);let ee=(jt,ve,pe)=>new at(jt,ve,pe),Et=new Ue(r([[ee(-12.2,9.1,8.6),ee(12.2,9.1,8.6),ee(12.2,13,-1),ee(-12.2,13,-1)],[ee(-12.2,13,-1),ee(12.2,13,-1),ee(12.2,9.1,-8),ee(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),Z);Et.castShadow=!0,z.add(Et),Bt(24.6,.8,.4,0,8.9,8.6,tt);for(let jt of[-11.05,11.05]){let ve=new Ue(r([[ee(jt,9,7.6),ee(jt,9,-7),ee(jt,12.8,-1),ee(jt,12.8,-.9)]]),O("#1f5a3a"));z.add(ve)}for(let jt of[13,21.4]){let ve=new Ue(new ke(1,1,3,10),s("#191b1e"));ve.position.set(jt,1.5,2.6),z.add(ve)}let Xt=[],Qt=(jt,ve,pe,ie,ae)=>{for(let we=0;we<ae;we++)Xt.push([w(Mn(jt,pe,we/(ae-1)),Mn(ve,ie,we/(ae-1)),.7),3.4,1.7,1.8,rt+a()*.3])};Qt(203,-28,228,-28,5),Qt(230,-22,230,24,7),Qt(203,29,228,29,5),v(_,s("#5d5e60"),Xt)}Vt(...(z=>[z.x,-z.z])(pt.P(...e(g+4,-3.7))),34,pt.P(...e(g+4,-3.7)).y),n(new ke(.14,.22,30,7),st,!1).position.copy(ht.P(...e(g+7,1),15));{let z=[],k=[];for(let[ie,ae]of[[-17,24],[-26,14]]){let we=de=>-de*Ve+ht.turn;for(let de=0;de<5;de++){let M=it=>{let[K,ct]=e(g+9+de*2.3,ie);return ht.P(K+it*Math.cos(ie*Ve),ct-it*Math.sin(ie*Ve),1.2+de*1.2)};z.push([M(0),ae,.28,1.4,we(ie)]);for(let it of[-ae/2+.2,0,ae/2-.2]){let K=M(it),ct=1.2+de*1.2;K.y-=ct/2,k.push([K,.2,ct,.2,we(ie)])}}}v(_,s("#b9bec2",{metalness:.4,roughness:.4}),z),v(_,s("#6f767b"),k);let[tt,Y]=e(g+15,4),Z=[];for(let ie=0;ie<16;ie++){let ae=ie/16*6.283;Z.push([ht.P(tt+Math.cos(ae)*9,Y+Math.sin(ae)*7,.5),2.6,1.8,2,a()*3])}v(new Fi(.6,0),s("#8b8984",{flatShading:!0}),Z),v(new yn(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([ie,ae,we])=>[ht.P(tt+ie,Y+ae,we*.6),we,we,we]));let Bt=(ie,ae,we)=>ht.by(1,ie,ae,we),ee=[],Et=[],Xt=Math.PI/4+ht.turn;for(let[ie,ae,we,de]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])ee.push([Bt(ie,we,0),Bt(ae,de,0),Bt(ae,de,11),Bt(ie,we,11)]);ee.push([Bt(100,45,11),Bt(168,45,11),Bt(168,59,11),Bt(100,59,11)]),n(r(ee,ie=>ie===2||ie===3?[0,0,5,4]:[0,0,22,ie===4?5:4]),F,!1,!1);for(let ie of[100,117,134,151,168]){for(let ae of[45,59])Et.push([Bt(ie,ae,5.5),.3,11,.3,Xt]);Et.push([Bt(ie,52,11),.3,.3,14,Xt])}for(let ie of[45,59])Et.push([Bt(134,ie,11),68,.3,.3,Xt]);v(_,st,Et);let Qt=s("#e0a92a"),jt=s("#2f62b5"),ve=s("#b8402f"),pe=(ie,ae,we,de,M,it,K,ct=0)=>D(w(ie,ae,we),de,M,it,rt+ct,K);for(let ie of[268,288]){pe(ie,-154,5,.6,10,.6,jt);for(let ae of[-1,1]){let we=pe(ie,-154+ae*2,5,.45,10.6,.45,jt);we.rotation.order="YXZ",we.rotation.x=ae*.38}}pe(278,-154,10,21,.5,.5,jt);for(let ie of[274,282])pe(ie,-154,2,2,.3,1,s("#22252a")),pe(ie,-154,6,.1,8,.1,st);pe(302,-157,5,8,.5,8,Qt);for(let[ie,ae]of[[298,-161],[306,-161],[298,-153],[306,-153]])pe(ie,ae,5.5,.6,11,.6,jt);pe(302,-157,11.2,9.4,.6,9.4,ve);{let ie=pe(293,-157,2.7,12,.3,3,Qt);ie.rotation.order="YXZ",ie.rotation.z=.46;for(let ae of[-1.5,1.5]){let we=pe(293,-157+ae,3,12,.9,.2,ve);we.rotation.order="YXZ",we.rotation.z=.46}pe(308,-157,2.8,.3,5.6,2.6,jt)}for(let[ie,ae]of[[259,-214],[259,-206],[279,-6]])D(w(ie,ae,4),4,8,4,rt,s("#2f7a4b")),D(w(ie,ae,8.2),4.4,.5,4.4,rt,s("#e9ecea"));ft([ot(26,72),...Array.from({length:13},(ie,ae)=>ot(85,48-ae*8)),ot(26,-72)].map(([ie,ae])=>w(ie,ae)),3.4,xt,.35),ft([ot(18,84),ot(-9,40),ot(-9,-40),ot(18,-84)].map(([ie,ae])=>w(ie,ae)),8,st,.2),v(_,s("#fff"),[ot(50,-45),ot(70.7,0),ot(50,45)].map(([ie,ae])=>[w(ie,ae,.15),1.3,.25,1.3,rt]))}{let[z,k]=[-398,-161],tt=s("#3d4348"),Y=s("#b9ad97"),Z=et?0:-Math.PI/2;for(let Bt of[-1,1])D(w(z+14,k+Bt*62,3.6),30,7.2,9,Z+Bt*Math.PI/4*-1+Math.PI/4*1,Y),D(w(z+14,k+Bt*62,7.6),33,.8,12,Z+Bt*Math.PI/4*-1+Math.PI/4,tt);ft([w(z+6,k-40),w(z-22,k-14),w(z-22,k+14),w(z+6,k+40)],16,st,.3),v(_,s("#fff"),[[z+127,k],[z+64,k-64],[z+64,k+64]].map(([Bt,ee])=>[w(Bt,ee,.2),1.4,.3,1.4,rt]))}{let z=et?pt:ht,k=o(512,et?300:256,(pe,ie,ae)=>{pe.fillStyle="#f4f5f2",pe.fillRect(0,0,ie,ae);let we=et?74:8;pe.fillStyle="#2446a4",pe.fillRect(8,we,ie-16,ae-we-8),pe.textAlign="center",pe.font="bold 40px Arial",pe.fillStyle="#f4f5f2",pe.fillText("HOME",92,we+46),pe.fillText("GUEST",ie-96,we+46),pe.font="bold 30px Arial",pe.fillText("INN",256,we+140);for(let[de,M]of[["BALL",96],["STRIKE",256],["OUT",ie-96]])pe.fillText(de,M,ae-44);pe.fillStyle="#15181c",pe.fillRect(48,we+58,88,66),pe.fillRect(ie-140,we+58,88,66),pe.fillRect(232,we+24,48,78)}),[tt,Y,Z,Bt,ee]=et?[123,20,15,8.8,12]:[168,22,14,7,17],Et=z.by(-1,tt,Y,ee),Xt=new Un,Qt=s(et?"#6a5a48":"#3b3a3c");Xt.position.copy(Et),Xt.lookAt(z.P(0,30,ee-3));let jt=new Ue(_,s("#83898d")),ve=new Ue(new In(Z,Bt),new Ke({map:k,color:"#c9c9c9"}));jt.scale.set(Z+.4,Bt+.4,.8),jt.castShadow=!0,ve.position.z=.45,Xt.add(jt,ve);for(let pe of[-Z*.25,Z*.25]){let ie=new Ue(_,Qt);ie.scale.set(1.1,ee,.9),ie.position.set(pe,-ee/2-1,-.7),Xt.add(ie)}i.add(Xt)}let ne=["oak","oak","bare","bare","bare","birch","pine","pine"].map(z=>({k:z,l:[],m:new Ke({map:wt(z),alphaTest:.32,side:Ne,color:z==="pine"?"#b9c5b2":"#cfcdca"})})),Fe=(z,k,tt,Y)=>!nt(z,k,tt,Y)&&[[0,0],[Y,0],[-Y,0],[0,Y],[0,-Y]].some(([Z,Bt])=>mt(z,k+Z,tt+Bt)),Ie=(z,k,tt,Y)=>{let Z=Math.hypot(z,k),Bt=Math.atan2(z,k)/Ve,ee=x(1,z,k),Et=x(-1,z,k),Xt=A(1,z,k),Qt=A(-1,z,k);return Math.abs(Bt)<=47&&Z<g+9||Xt>-34&&Xt<g+12&&ee>-2&&ee<tt(Xt)||Qt>-34&&Qt<g+12&&Et>-2&&Et<Y(Qt)||Z<52},Te=(z,k)=>{if([J,Ft].some(Z=>Fe(Z,z,k,5))||Fe(Nt,z,k,12)||ue.some(Z=>Fe(Z,z,k,6))||[L,Lt,zt].some(Z=>Fe(Z,z,k,4))||z>150&&z<200&&k<-24&&k>-96||z>-64&&z<200&&k<-20&&k>-104||Ie((z-k)*I,(z+k)*I,()=>30,Z=>Z<78?36:Z<130?27:12))return!0;let tt=-100-k,Y=z+12;return!!Ie((tt-Y)*I,(tt+Y)*I,Z=>Z>88&&Z<176?66:40,()=>30)},We=w(45,-12),gn=(z,k,tt,Y,Z)=>{let Bt=Z??(Y?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),ee=Bt>5?.48:.7;ne[Bt].l.push([w(z,k,-.5),tt*ee,tt,tt*ee,a()*6])};for(let z=-500;z<560;z+=10)for(let k=-520;k<460;k+=10){let tt=z+a()*9,Y=k+a()*9,Z=w(tt,Y),Bt=P(tt,Y);if(Bt>.1&&Bt<7.5||Math.hypot(Z.x-We.x,Z.z-We.z)>432||Te(tt,Y))continue;let ee=[[34,0],[-34,0],[0,34],[0,-34]].some(([Xt,Qt])=>Te(tt+Xt,Y+Qt));if(a()>(ee?.97:.46))continue;let Et=a()<(Y<-230&&tt<40&&tt>-110?.75:Y<-100?.3:.24);gn(tt,Y,(Et?50:43)*(.72+a()*.5),Et)}for(let[z,k,tt,Y]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])gn(z,k,tt,Y>5,Y);let Hn=[[0,0]];for(let z of[70,130,196])for(let k=-45;k<=45;k+=7.5)Hn.push(e(z,k));for(let z of[-1,1])Hn.push([z*62,26],[z*40,6]);let ns=(z,k,tt)=>{let Y=z.x,Z=-z.z,Bt=Math.atan2(k.x-Y,-k.z-Z),ee=Hn.map(([Xt,Qt])=>[Math.atan2(Xt-Y,Qt-Z),Math.hypot(Xt-Y,Qt-Z)]),Et=(Xt,Qt)=>Math.abs(((Xt-Qt)/Ve+540)%360-180);return tt.map(([Xt,Qt,jt])=>{let ve=Xt.x-Y,pe=-Xt.z-Z,ie=Math.hypot(ve,pe),ae=Math.atan2(ve,pe);if(ie<120&&Et(ae,Bt)<85||ie<Qt*.9)return!0;let we=Math.atan(Qt*.5/ie)/Ve+1.5;return ee.some(([de,M])=>ie<M&&Et(ae,de)<we&&z.y*(1-ie/M)<Xt.y+jt*.97)})},Os=[[t(0,et?-106:-124,et?47:54),t(0,66)],[t(0,-62,31),t(0,105)]];for(let z of ne)z.l.sort((k,tt)=>k[0].lengthSq()-tt[0].lengthSq());for(let z of ne){let k=v(_t,z.m,z.l);k&&(k.renderOrder=1,k.frustumCulled=!1,m.push({m:k,hide:(tt=>Y=>Y?ns(Y.E,Y.A,z.l):tt??=Os.map(([Z,Bt])=>ns(Z,Bt,z.l)).reduce((Z,Bt)=>Z.map((ee,Et)=>ee||Bt[Et])))(null),at:z.l.map(tt=>tt[0]),was:z.l.map((tt,Y)=>{let Z=new qe;return k.getMatrixAt(Y,Z),Z})}))}{let z=o(4096,256,(tt,Y,Z)=>{tt.clearRect(0,0,Y,Z);for(let[Bt,ee,Et]of[[100,.92,.5],[160,.74,.22]]){for(let Xt=0;Xt<Bt;Xt++){let Qt=Z*ee*(.72+a()*.28),jt=a()*Y;tt.drawImage(ne[a()<.3?6:Math.floor(a()*5)].m.map.image,jt-Qt*.36,Z-Qt,Qt*.72,Qt)}tt.globalCompositeOperation="source-atop",tt.fillStyle=`rgba(170,162,158,${Et})`,tt.fillRect(0,0,Y,Z),tt.globalCompositeOperation="source-over"}});z.wrapS=Cn;let k=new Ue(new ke(465,465,86,72,1,!0),new Ke({map:z,side:wn,transparent:!0,alphaTest:.3}));z.repeat.x=2,k.position.set(We.x,et?31:40,We.z),i.add(k)}{let z=o(256,128,(tt,Y,Z)=>{tt.clearRect(0,0,Y,Z);for(let Bt=0;Bt<230;Bt++){let ee=Y*(.5+(a()-.5)*.5),Et=(ee-Y/2)/Y*2.4+(a()-.5)*.8,Xt=Z*(.35+a()*.6);tt.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],tt.lineWidth=1+a()*1.8,tt.beginPath(),tt.moveTo(ee,Z),tt.quadraticCurveTo(ee+Et*Xt*.3,Z-Xt*.6,ee+Et*Xt*.8,Z-Xt),tt.stroke(),a()<.5&&(tt.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],tt.fillRect(ee+Et*Xt*.7,Z-Xt*.9,5,4))}}),k=[];for(let tt=-330;tt<420;tt+=8)for(let Y=-400;Y<340;Y+=8){let Z=tt+a()*7,Bt=Y+a()*7,ee=Math.hypot(Z-(et?0:60),Bt-(et?-190:60));if(ee>330||Te(Z,Bt)||a()>(ee<210?.85:.3))continue;let Et=4+a()*5;k.push([w(Z,Bt,-.3),Et*1.9,Et,Et*1.9,a()*6])}v(_t,new Ke({map:z,alphaTest:.4,side:Ne,color:"#c9bda9"}),k)}{let z=o(512,128,(Y,Z,Bt)=>{Y.clearRect(0,0,Z,Bt);for(let ee=0;ee<900;ee++){let Et=a()*Z,Xt=Bt*(.25+a()*.6);Y.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],Y.lineWidth=1+a()*1.6,Y.beginPath(),Y.moveTo(Et,Bt),Y.quadraticCurveTo(Et+a()*14-7,Bt-Xt*.6,Et+a()*34-17,Bt-Xt),Y.stroke()}}),k=[],tt=(Y,Z)=>Y.slice(0,-1).forEach((Bt,ee)=>{let Et=Y[ee+1];k.push([Bt,Et,Et.clone().setY(Et.y+Z),Bt.clone().setY(Bt.y+Z)])});z.wrapS=Cn;for(let Y of[5,12,20]){let Z=[];for(let Bt=-45;Bt<=9;Bt+=3)Z.push(pt.P(...e(g+Y+a()*2,Bt)));tt(Z,5+Y*.2)}for(let Y of[13,21,30]){let Z=[];for(let Bt=80;Bt<=206;Bt+=9)Z.push(pt.by(-1,Bt,(Bt<130?8:0)+Y+a()*3));tt(Z,5+Y*.14)}for(let Y of[5,12]){let Z=[];for(let Bt=26;Bt<=45;Bt+=3)Z.push(ht.P(...e(g+Y,Bt)));tt(Z,5+Y*.2)}n(r(k,Y=>[Y*.31,0,Y*.31+.31,1]),new Ke({map:z,alphaTest:.35,side:Ne,color:"#ded3c0"}),!1,!1)}let sr=et?ht:pt;for(let z of et?[-1,1]:[1])for(let k=78;k<(et?170:104);k+=7+a()*12)h.push(sr.by(z,k,(et&&z>0?34:24)+a()*4));for(let z=0;z<7;z++)h.push(w(201-a()*1.5,-12+z*4+a()*2));for(let z=0;z<9;z++)h.push(w(66+z*4.4+a()*3,et?-66-a()*6:-46-a()*10));return dt.thin=z=>{for(let k of m)k.m.count=Math.ceil(k.at.length*(.25+.75*z))},dt}function u_({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:f,put:u,run:d,link:p,pipe:b,yellow:m,box:g,offOf:_,alongOf:R,later:v,woods:D,paintTree:E,cross:x,flagpole:A}){let j=[21.8,230.5],F=74/99.6,st=-66.6/99.6,xt=(T,P,w=0)=>t(j[0]+F*T-st*P,j[1]+st*T+F*P,w),ft=(T,P)=>(T-j[0])*-st+(P-j[1])*F,It=Math.atan2(-st,F)*-1,dt=(T,P)=>{let w=Math.atan2(T,P)/Ve,U=Math.hypot(T,P);return w>-46&&w<-9&&U>207+Math.max(0,w+20)*1.6&&U<330&&ft(T,P)<-13},wt=(T,P={})=>s(T,{side:Ne,...P});{let w=new In(1300,1300,170,170);w.rotateX(-Math.PI/2),w.translate(0,0,-60);let U=w.attributes.position,V=[],pt=new ze,ht=new ze("#5f7236"),rt=new ze("#7d7a45"),At=new ze("#97928b"),nt=new ze("#6b5239");for(let J=0;J<U.count;J++){let Nt=U.getX(J),Rt=-U.getZ(J),Zt=Math.hypot(Nt,Rt),Jt=Math.atan2(Nt,Rt)/Ve,ue=Zt<212&&Math.abs(Jt)<70||Math.max(Math.abs(Nt),Math.abs(Rt))<60;U.setY(J,ue?-.8:-.25),pt.copy(ht).lerp(rt,a()*.9),(_(1,Nt,Rt)>38&&R(1,Nt,Rt)<175&&(Rt>-60||Nt>40)||Zt>345&&Jt<0&&Jt>-75)&&pt.lerp(nt,.55+a()*.4),dt(Nt,Rt)&&pt.copy(At).multiplyScalar(.9+a()*.16),V.push(pt.r,pt.g,pt.b)}w.setAttribute("color",new He(V,3)),w.computeVertexNormals();let mt=o(512,512,(J,Nt)=>{J.fillStyle="#fff",J.fillRect(0,0,Nt,Nt);for(let Rt=0;Rt<9e3;Rt++)J.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],J.globalAlpha=.2+a()*.4,J.fillRect(a()*Nt,a()*Nt,1+a()*3,1+a()*3)});mt.wrapS=mt.wrapT=Cn,mt.repeat.set(30,30),n(w,new Je({vertexColors:!0,map:mt,roughness:1}),!1).receiveShadow=!1}n(r([[xt(-420,-11,.06),xt(520,-11,.06),xt(520,11,.06),xt(-420,11,.06)]]),wt("#6e6e73"),!1);{let T=[];for(let P=-300;P<420;P+=26)T.push([xt(P,-.25,.12),xt(P+12,-.25,.12),xt(P+12,.25,.12),xt(P,.25,.12)]);n(r(T),wt("#cfc27a"),!1)}{let T=[],P=[];for(let w of[-250,-150,-58,34,200])T.push([xt(w,14,16),.9,32,.9,0]),P.push([xt(w,14,29),7,.5,.5,It+Math.PI/2]);f(new ke(.42,.55,1,7),s("#6d5a48"),T),f(g,s("#5d4c3d"),P)}{let T=[];for(let U=-45;U<=45;U+=3)T.push(t(...e(l(U)+.3,U)));d(T,4,m,.34);let P=[],w=(U,V)=>t(...e(l(U)-.1,U),V);for(let[U,V]of[[-12,-4],[-2.4,14.6]])for(let pt=0,ht=6;pt<ht;pt++){let rt=Mn(U,V,pt/ht),At=Mn(U,V,(pt+1)/ht);P.push([w(rt,.25),w(At,.25),w(At,3.75),w(rt,3.75)])}n(r(P),wt("#1d5f45",{roughness:.85}),!0),f(new ke(1,1,1,7),b,[-4,-3.2,-2.4].map(U=>[w(U,2.3),.24,4.6,.24]))}d([t(...e(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,b,.22),d([t(...e(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,b,.22);{let T=[h(-1,14,27),t(-15,-20),t(12,-20),h(1,14,24)],P=s("#8a7862");d(T,14,b,.22),d(T,7,b,.16),v.push(n(r([[t(-15,-20,14),t(12,-20,14),t(12,-15.5,18),t(-15,-15.5,18)]],()=>[0,0,9,2]),p,!1,!1));for(let w=0;w<3;w++){let U=T[w].clone().lerp(T[w+1],.5),V=T[w+1].clone().sub(T[w]);U.y=.5,u(U,V.length(),1,.5,-Math.atan2(V.z,V.x),P)}n(r([[t(-13,-20.3,1.4),t(9.5,-20.3,1.4),t(9.5,-20.3,6.2),t(-13,-20.3,6.2)]]),wt("#174f3a",{roughness:1}),!0)}v.push(u(t(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[T,P,w,U]of[[-1,17,39,24],[1,14,34,20]]){let V=(J,Nt,Rt)=>h(T,J,Nt,Rt),pt=U+9,ht=s("#1f3a2c"),rt=(J,Nt,Rt,Zt,Jt,ue)=>[V(J,Rt,Jt),V(Nt,Zt,Jt),V(Nt,Zt,ue),V(J,Rt,ue)],At=Math.PI/2-T*Math.PI/4;T<0?n(r([rt(P,w,pt,pt,.6,6.6),rt(P,P,U,pt,.6,6.8),rt(w,w,U+3,pt,.6,6.8)]),wt("#1f7152",{roughness:.9}),!0):n(r([rt(P,P,U,pt,0,7),rt(w,w,U,pt,0,7)],()=>[0,0,3,2.3]),p,!1,!1),n(r([[V(P-1.4,U-2,8.8),V(w+1.4,U-2,8.8),V(w+1.4,pt+1,7.3),V(P-1.4,pt+1,7.3)]]),wt("#33423b"),!0),n(r([rt(P-1.4,w+1.4,U-2,U-2,7.7,8.7),rt(P-1.4,w+1.4,pt+1,pt+1,6.4,7.25)]),wt("#1a2f24"),!1),n(r([rt(P-1.4,w+1.4,U-2.05,U-2.05,8.68,8.92)]),wt("#c9d2cf"),!1),u(V((P+w)/2,pt-1.6,1.7),w-P-2,.25,1.4,At,s("#b9bdb8")),u(V((P+w)/2,pt-.3,3),w-P,.5,.3,At,ht),u(V((P+w)/2,U,.5),w-P,1,.4,At,ht);let nt=[],mt=4;for(let J=0;J<=mt;J++)for(let Nt of[U,pt])nt.push([V(Mn(P+.3,w-.3,J/mt),Nt,Nt===U?3.8:3.4),.5,Nt===U?7.6:6.8,.5,At]);f(g,ht,nt);for(let J=0;J<=mt;J++)for(let Nt of[-1,1]){let Rt=Mn(P+.3,w-.3,J/mt),Zt=V(Rt,U,5.6),Jt=V(cn(Rt+Nt*2.3,P,w),U,7.7),ue=Zt.distanceTo(Jt);if(ue<2.4)continue;let lt=n(new ke(.2,.2,ue,5),ht,!1);lt.position.copy(Zt).lerp(Jt,.5),lt.quaternion.setFromUnitVectors(new at(0,1,0),Jt.clone().sub(Zt).normalize())}if(n(r([rt(P,w-3.5,U,U,1,6.6)],()=>[0,0,6,1.9]),p,!1,!1),n(new ke(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(V(w-2,U+3,1.5)),T<0){let J=o(256,64,(Zt,Jt,ue)=>{Zt.fillStyle="#e9ebe6",Zt.fillRect(0,0,Jt,ue),Zt.fillStyle="#2a62b8",Zt.font="bold 50px Arial",Zt.textAlign="center",Zt.textBaseline="middle",[..."HOME"].forEach((lt,ot)=>Zt.fillText(lt,Jt*(.16+ot*.227),ue/2+3))}),Nt=U-2.15,Rt=(P+w)/2;n(r([[V(Rt+3,Nt,7.5),V(Rt-3,Nt,7.5),V(Rt-3,Nt,8.65),V(Rt+3,Nt,8.65)]],()=>[1,0,0,1]),new Ke({map:J,side:Ne}),!1,!1)}}let _t=(T,P,w,U,V)=>{let pt=[],ht=[];for(let rt=0;rt<5;rt++)pt.push([T(0,rt*2.3,1.2+rt*1.25-(U==="#f0f2f0"?.3:0)),w,U==="#f0f2f0"?.9:.28,1.5,P]),ht.push([T(0,rt*2.3-1.1,.5+rt*1.2),w,.2,.9,P]);f(g,s(U,{roughness:.5}),pt);for(let rt of[-w/2+.2,w/2-.2])for(let At=0;At<5;At++)ht.push([T(rt,At*2.3,(4+At*1.25)/2),.18,4+At*1.25,.18,P]);ht.push([T(0,10.4,9.2),w,.2,.2,P],[T(0,10.4,7.6),w,.2,.2,P]),f(g,s(U==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),ht);for(let rt=0;rt<5;rt++)for(let At=1.5-w/2;At<w/2;At+=2.4)a()<V&&c.push(T(At,rt*2.3,1.2+rt*1.25))};for(let[T,P,w]of[[-1,66,33],[1,52,30]])_t((U,V,pt)=>h(T,P+U,w+V,pt),Math.PI/2-T*Math.PI/4,17,"#2b63c9",.45);{let T=16.3*Ve;_t((P,w,U)=>{let[V,pt]=e(l(-16.3)+5+w,-16.3);return t(V+P*Math.cos(T),pt+P*Math.sin(T),U)},T,22,"#f0f2f0",.3)}A(...e(214,-8.3),27);{let[T,P]=e(200,-2.2),w=2.2*Ve,U=s("#e6e9e4");u(t(T,P,4.4),17,8.8,11,w,s("#23402f")),u(t(T,P,9),19,.5,13,w,U),u(t(T+4,P-5.6,5.4),4.6,3,.3,w,s("#141a17")),u(t(T-4.6,P-5.6,3.6),3,6.8,.3,w,U)}{let T=[];for(let w=-40;w<-20;w+=1.9+a()*2.4){let U=1.5+a()*1.7;T.push([t(...e(l(w)+11+a()*5,w),U*.35),U*1.3,U*.85,U,a()*3])}f(new Fi(1,0),s("#96938c",{flatShading:!0}),T);let P=s("#6b5a49");for(let w of[-35.5,-27]){let U=t(...e(l(w)+23,w)),V=-w*Ve,pt=Math.cos(V),ht=Math.sin(V),rt=(At,nt)=>U.clone().add(new at(At*ht,nt,At*pt));u(rt(0,2.5),6,.25,2.5,V,P),u(rt(2.3,1.5),6,.2,.9,V,P),u(rt(-2.3,1.5),6,.2,.9,V,P),u(rt(0,1.2),4.4,2.3,.3,V,P)}}{let[T,P]=e(187,-48.5);u(t(T,P,4),4.2,8,4.2,.6,s("#e9ecea")),u(t(T,P,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let Vt=(T,P,w,U,V,pt,ht,rt=.32)=>{let At=new Un;At.position.copy(T),At.rotation.y=V;let nt=new Ue(g,pt);nt.scale.set(P,U,w),nt.position.y=U/2,nt.castShadow=!0,At.add(nt);let mt=(ue,lt,ot)=>new at(ue,lt,ot),J=P/2+1,Nt=w/2+1,Rt=U+P*rt,Zt=new Ue(r([[mt(-J,U,Nt),mt(-J,U,-Nt),mt(0,Rt,-Nt),mt(0,Rt,Nt)],[mt(J,U,-Nt),mt(J,U,Nt),mt(0,Rt,Nt),mt(0,Rt,-Nt)]]),ht);Zt.castShadow=!0;let Jt=new Ue(r([[mt(-P/2,U,w/2),mt(P/2,U,w/2),mt(0,Rt-.4,w/2),mt(0,Rt-.4,w/2)],[mt(-P/2,U,-w/2),mt(P/2,U,-w/2),mt(0,Rt-.4,-w/2),mt(0,Rt-.4,-w/2)]]),pt);return At.add(Zt,Jt),i.add(At),At},et=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],I=new Ke({color:"#39434d"}),O=s("#f7f7f3"),q=[[],[]];et.forEach(([T,P,w,U,V,pt,ht],rt)=>{let At=Vt(xt(T,P),V,pt,ht,It+(rt%2?0:Math.PI/2),wt(w),wt(U),.3);for(let nt of[-1,1])for(let mt of[-1,0,1])for(let J of["z","x"]){let Nt=mt*(J==="z"?V:pt)*.31;for(let[Rt,Zt,Jt]of[[q[0],1,.16],[q[1],.74,.26]]){let ue=new zn;ue.scale.set(J==="z"?3.4*Zt:Jt,4.6*(Zt+.06),J==="z"?Jt:3.4*Zt),ue.position.set(J==="z"?Nt:nt*(V/2+.05),ht*.55,J==="z"?nt*(pt/2+.05):Nt),At.add(ue),Rt.push(ue)}}}),[O,I].forEach((T,P)=>{i.updateMatrixWorld(!0);let w=q[P],U=new ai(g,T,w.length);w.forEach((V,pt)=>U.setMatrixAt(pt,V.matrixWorld)),i.add(U)});{let T=Vt(xt(122,32),22,44,9,It+Math.PI/2,wt("#d9d8cf"),wt("#8a938f"),.2),P=(w,U,V,pt,ht,rt,At)=>{let nt=new Ue(g,At);nt.scale.set(w,U,V),nt.position.set(pt,ht,rt),T.add(nt)};for(let w of[-1,1])P(.3,7,11,w*11.1,3.6,-14,O),P(.3,7.4,24,w*11.1,3.8,7,s("#2a2d30"))}{let T=(P,w,U,V,pt)=>{let ht=new Un;ht.position.copy(t(P,w)),ht.rotation.y=pt;let rt=o(1024,256,(Jt,ue,lt)=>{Jt.fillStyle="#cbbd9f",Jt.fillRect(0,0,ue,lt),Jt.fillStyle="rgba(90,75,50,.12)";for(let ot=0;ot<lt;ot+=7)Jt.fillRect(0,ot,ue,1.5);for(let ot=0;ot<14;ot++)for(let L=0;L<3;L++){let Ft=(ot+.32)*ue/14,Lt=(L+.24)*lt/3;Jt.fillStyle="#f3f0e6",Jt.fillRect(Ft-3,Lt-3,32,46),Jt.fillStyle=(ot*5+L*3)%7<2?"#ffdf9e":"#3a4650",Jt.fillRect(Ft,Lt,26,40)}}),At=new Je({map:rt,roughness:.9}),nt=wt("#3f444c"),mt=new Ue(g,At);mt.scale.set(U,30,V),mt.position.y=15,ht.add(mt);let J=(Jt,ue,lt)=>new at(Jt,ue,lt),Nt=U/2+2,Rt=V/2+2,Zt=U/2-V*.42;ht.add(new Ue(r([[J(-Nt,30,Rt),J(Nt,30,Rt),J(Zt,46,0),J(-Zt,46,0)],[J(Nt,30,-Rt),J(-Nt,30,-Rt),J(-Zt,46,0),J(Zt,46,0)],[J(Nt,30,Rt),J(Nt,30,-Rt),J(Zt,46,0),J(Zt,46,0)],[J(-Nt,30,-Rt),J(-Nt,30,Rt),J(-Zt,46,0),J(-Zt,46,0)]]),nt)),i.add(ht)};T(-12,-185,118,56,.16),T(-205,-330,118,56,-.3)}let Q=["oak","bare","bare","bare","pine","pine"].map(T=>({k:T,l:[],m:new Ke({map:E(T),alphaTest:.32,side:Ne,color:T==="pine"?"#aebba9":"#c4c2c0"})})),G=(T,P,w,U,V)=>{let pt=Math.atan2(T,P)/Ve,ht=Math.hypot(T,P);if(!V){if(dt(T,P)||Math.abs(ft(T,P))<20||Math.abs(pt)<=46&&ht<l(cn(pt,-45,45))+34||P>-150&&ht<190&&Math.abs(T)<(P+126)*.6+26||T<0&&_(-1,T,P)<90&&R(-1,T,P)>-20&&R(-1,T,P)<235)return;for(let[J,Nt]of[...et,[122,32]]){let Rt=xt(J,Nt);if(Math.hypot(Rt.x-T,-Rt.z-P)<34)return}if(ht<62||Math.abs(T+12)<92&&P<-128&&P>-260||Math.hypot(T+205,P+330)<90||T<-40&&P<-20&&P>-300&&a()<.85)return;let nt=_(1,T,P),mt=R(1,T,P);if(mt>10&&mt<160&&nt>-5&&nt<45)return}let rt=U?4+(a()<.5?0:1):Math.floor(a()*4),At=U?.5:.72;Q[rt].l.push([t(T,P,-.5),w*At,w,w*At,a()*6])};for(let[T,P,w,U]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])G(...e(T,P),w,U,!0);for(let T=140;T>-60;T-=13)for(let P of[47,66,90,118]){let w=h(1,T+a()*9,P+a()*9);G(w.x,-w.z,46+a()*24,a()<.55)}for(let T=-62;T<-13;T+=1.5)for(let P of[348,372,398])G(...e(P+a()*14,T+a()),44+a()*18,a()<.55);for(let T=0;T<480;T++){let P=a()*360-180,w=80+a()**.7*330;P<-52&&P>-118&&w<300||P>-52&&P<3&&w<335||P>=3&&P<62&&a()<.35||G(...e(w,P),36+a()*20,a()<(P>60?.4:.12))}for(let T of Q){let P=f(x,T.m,T.l);P&&(P.renderOrder=1,P.frustumCulled=!1,D.push({m:P,at:T.l.map(w=>w[0]),was:T.l.map((w,U)=>{let V=new qe;return P.getMatrixAt(U,V),V})}))}{let T=o(4096,256,(w,U,V)=>{w.clearRect(0,0,U,V);for(let[pt,ht,rt]of[[110,.9,.5],[170,.72,.22]]){for(let At=0;At<pt;At++){let nt=V*ht*(.72+a()*.28),mt=a()*U;w.drawImage(Q[a()<.28?4:Math.floor(a()*4)].m.map.image,mt-nt*.36,V-nt,nt*.72,nt)}w.globalCompositeOperation="source-atop",w.fillStyle=`rgba(166,162,164,${rt})`,w.fillRect(0,0,U,V),w.globalCompositeOperation="source-over"}});T.wrapS=Cn;let P=new Ue(new ke(455,455,72,72,1,!0),new Ke({map:T,side:wn,transparent:!0,alphaTest:.3}));T.repeat.x=2,P.position.y=33,i.add(P)}for(let T=84;T<170;T+=6+a()*11)c.push(h(-1,T,(T>98?38:31)+a()*4));for(let T=66;T<108;T+=7+a()*9)c.push(h(1,T,28+a()*4));for(let[T,P]of[[-25,197],[-31,195],[-5.5,193]])c.push(t(...e(P,T)))}function f_(i,t){let e=new xc({canvas:i,antialias:!0,powerPreference:"high-performance"});e.outputColorSpace=qn,e.toneMapping=Xo,e.toneMappingExposure=1.12,e.shadowMap.enabled=!0,e.shadowMap.autoUpdate=!1;let n=new yo,s=new si(40,1.78,.5,2600),r=Od(t.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:t.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},t.colors),a=[],l=!!t.own,c=t.own===2,h=t.own===3,f=t.own===4,u=t.own===5,d=u?62:c||f?46:h?40:l?50:t.base*.67;n.fog=l?new Lr("#c9b9a8",260,1300):new Lr("#6a5577",300,1500);let p=t.wall,b=y=>{let B=cn(y,-45,45),N=0;for(;N<p.length-2&&B>p[N+1].d;)N++;let $=p[N],W=p[N+1],[ut,Tt]=nn($.r,$.d),[yt,qt]=nn(W.r,W.d),[he,Oe]=nn(1,B);return(ut*(qt-Tt)-Tt*(yt-ut))/(he*(qt-Tt)-Oe*(yt-ut))},m=(y,B,N,$=!0)=>{let W=new Ue(y,B);return W.castShadow=!!N,W.receiveShadow=$,n.add(W),W},g=(y,B={})=>new Je({color:y,roughness:.85,...B}),_=(y,B)=>{let N=[],$=[];y.forEach((ut,Tt)=>{let yt=B?B(Tt):[0,0,1,1],qt=[[yt[0],yt[1]],[yt[2],yt[1]],[yt[2],yt[3]],[yt[0],yt[3]]];for(let he of[0,1,2,0,2,3])N.push(ut[he].x,ut[he].y,ut[he].z),$.push(...qt[he])});let W=new un;return W.setAttribute("position",new He(N,3)),W.setAttribute("uv",new He($,2)),W.computeVertexNormals(),W},R={value:1};if(n.add(new Ue(new yn(1900,32,20),new Ti({uniforms:{dusk:R},side:wn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(l?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!l){let y=[];for(let N=0;N<420;N++){let $=r()*6.283,W=.32+r()*1.1;y.push(Math.cos($)*Math.cos(W)*1700,Math.sin(W)*1700,Math.sin($)*Math.cos(W)*1700)}let B=new un;B.setAttribute("position",new He(y,3)),n.add(new ds(B,new $i({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!l){let y=Math.round(130*(t.city??1)),B=Math.round(y*1.6),N=ci(256,512,(ut,Tt,yt)=>{ut.fillStyle="#000",ut.fillRect(0,0,Tt,yt);for(let qt=6;qt<yt;qt+=9)for(let he=4;he<Tt;he+=11)r()<.27&&(ut.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],ut.globalAlpha=.15+r()**2*.85,ut.fillRect(he,qt,5,4))}),$=new ai(new ln(1,1,1),new Je({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:N,emissiveIntensity:.7}),Math.max(1,B)),W=new qe;for(let ut=0;ut<B;ut++){let Tt=ut<y?-85+r()*170:95+r()*170,yt=620+r()*420,qt=22+r()**2.4*(t.city==null?105:40+100*t.city),[he,Oe]=nn(yt,Tt);W.compose(Ce(he,Oe,qt/2-4),new Yn().setFromAxisAngle(new at(0,1,0),r()*.5),new at(28+r()*42,qt,28+r()*42)),$.setMatrixAt(ut,W)}B&&n.add($)}n.add(l?new Gr("#bcd2ff","#6b5a3c",1.05):new Gr("#8fa8ee","#2b3a22",.62));let v=new Js(l?"#ffe2b4":"#fff4dc",l?3:2.7);v.position.copy(l?Ce(-190,-40,190):Ce(70,-70,260)),v.target.position.copy(Ce(0,105)),v.castShadow=!0,v.shadow.mapSize.set(2048,2048),v.shadow.bias=-4e-4,v.shadow.normalBias=.35,Object.assign(v.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(v,v.target);let D=new Js("#dfeaff",.9);D.position.copy(Ce(-150,40,120)),n.add(D);let E=new Js("#cfe0ff",.8);E.position.copy(Ce(30,330,120)),n.add(E);let x=(y,B)=>{let[N,$]=nn((y<0?p[0]:p.at(-1)).r*B,45*y),W=1-Math.min(1,B*B);return{x:N,y:$,nx:y*Math.SQRT1_2,ny:-Math.SQRT1_2,u:W,o:9+17*W,b:y>0?135:225}},A=[];{let y=(B,N)=>({...x(B,1.02),nx:Math.sin(N*Ve),ny:Math.cos(N*Ve),b:N,corner:!0});for(let B of[54,70,86,102,118])A.push(y(1,B));for(let B=1.02;B>.03;B-=.11)A.push(x(1,B));for(let B=135;B<=225;B+=7.5)A.push({x:0,y:0,nx:Math.sin(B*Ve),ny:Math.cos(B*Ve),u:1,o:26,b:B});for(let B=.03;B<1.03;B+=.11)A.push(x(-1,B));for(let B of[242,258,274,290,306])A.push(y(-1,B))}let j=-150,F=-50,st=300,xt=t.base,ft=ci(2048,2048,(y,B)=>{let N=B/st,$=(Yt,_e)=>[(Yt-j)*N,B-(_e-F)*N],W=(Yt,_e)=>{y.beginPath(),Yt.forEach((Gt,re)=>y[re?"lineTo":"moveTo"](...$(...Gt))),y.closePath(),_e&&(y.fillStyle=_e,y.fill())},ut=(Yt,_e,Gt,re)=>{y.beginPath(),y.arc(...$(Yt,_e),Gt*N,0,6.2832),y.fillStyle=re,y.fill()},Tt=u?"#a19c90":f?"#a3988a":c?"#77777b":h?"#6d6e69":l?"#96765f":"#8f5d3a",yt=Yt=>{let _e=[];for(let Gt=-45;Gt<=45;Gt+=.5)_e.push(nn(b(Gt)-Yt,Gt));return _e};y.fillStyle=c?"#62743a":l?"#6f573b":"#23401f",y.fillRect(0,0,B,B),l&&!c&&y.clearRect(0,0,B,B);let qt=Yt=>A.filter(_e=>!_e.corner).map(_e=>{let Gt=Math.max(0,_e.o-Yt);return[_e.x+_e.nx*Gt,_e.y+_e.ny*Gt]});if(!(f||u))if(c){W([...Array.from({length:23},(_e,Gt)=>nn(212+Math.max(0,Gt*2-34)*1.2,Gt*1.6-46)),nn(330,-10),nn(360,-46)],"#97928b");let Yt=(_e,Gt,re)=>[(_e*Gt+_e*re)*Math.SQRT1_2,(Gt-re)*Math.SQRT1_2];W([[0,0],...yt(0)],"#5d7a33"),W([[0,0],Yt(-1,0,4),Yt(-1,42,17),Yt(-1,44,24),[-22,-16],[-14,-19],[12,-19],Yt(1,16,20),Yt(1,36,20),Yt(1,32,14),Yt(1,8,9)],Tt),y.strokeStyle=Tt,y.lineJoin="round",y.lineWidth=4*N,y.stroke()}else if(l){let Yt=(Ot,Me,De)=>[(Ot*Me+Ot*De)*Math.SQRT1_2,(Me-De)*Math.SQRT1_2],_e=h?{[-1]:[[200,5.5],[1,25.4]],1:[[200,25],[1,28]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},Gt=h?11:14,re=-25;W([...yt(-1),..._e[1].map(Ot=>Yt(1,...Ot)),[Gt,re],[-Gt,re],..._e[-1].reverse().map(Ot=>Yt(-1,...Ot))],"#4b6b2c"),W(h?[Yt(1,48,27.2),Yt(1,1,27.9),[Gt,re],[-Gt,re],Yt(-1,1,25.2),Yt(-1,51,20.2),[0,60]]:[Yt(1,68,17.8),Yt(1,4,25.8),[Gt,re],[-Gt,re],Yt(-1,4,25.8),Yt(-1,75,17.8),[0,60]],Tt),h&&ut(0,43,58,Tt)}else W([...yt(-1),...qt(-3)],Tt),W([[0,0],...qt(7).filter((Yt,_e,Gt)=>_e&&_e<Gt.length-1)],"#356b26"),W([[0,0],...yt(8)],"#356b26");if(f&&Ld({poly:W,disc:ut,F3:(Yt,_e,Gt)=>[(Yt*_e+Yt*Gt)*Math.SQRT1_2,(_e-Gt)*Math.SQRT1_2],arcAt:yt,g:y,pol:nn,dirt:Tt}),u)Ud({poly:W,disc:ut,arcAt:yt,g:y,P:$,k:N,fence:b,pol:nn});else{y.save(),W([[0,0],...yt(l?0:8)]),y.clip(),l&&(y.globalAlpha=.28),y.translate(...$(0,0)),y.rotate(-Math.PI/4);for(let Yt=-40;Yt<40;Yt++)for(let _e of[0,1]){y.fillStyle=Yt&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let Gt=9.5*N;_e?y.fillRect(Yt*Gt,-400*N,Gt,800*N):y.fillRect(-400*N,Yt*Gt,800*N,Gt)}y.restore()}y.save();{let Yt=1.7*Math.SQRT1_2,[_e,Gt]=nn(xt*2.4,45);W([[0,-1.7/Math.SQRT1_2],[-_e-Yt,Gt-Yt],[0,xt*3.6],[_e+Yt,Gt-Yt]])}y.clip(),f||u||(c?ut(0,46,50,Tt):h?ut(0,43,58,Tt):l?ut(0,50,59,Tt):ut(0,xt*.67,xt*1.055,Tt)),y.restore();let he=4.4;if(!(f||u)){h||W([[0,he*1.5],nn(xt-he*.6,41.6),[0,xt*1.414-he*1.1],nn(xt-he*.6,-41.6)],c?"#4f7d2e":l?"#4f702f":"#3a7229"),ut(0,0,c||h?12:l?10:8.2,Tt),y.strokeStyle=Tt,y.lineWidth=3.4*N;for(let Yt of[-1,1])y.beginPath(),y.moveTo(...$(0,0)),y.lineTo(...$(...nn(xt,45*Yt))),y.stroke(),ut(Yt*14,-10,1.8,Tt);c&&W([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),h?(y.strokeStyle="rgba(240,238,230,.55)",y.lineWidth=.3*N,y.beginPath(),y.arc(...$(0,d),8*N,0,6.2832),y.stroke()):ut(0,d,l?5.6:4.4,c?"#8e8e93":l?"#9d7d66":"#96633f")}if(!u)if(t.own){let Yt=[4.3,.33,3.3,6.4,.71],_e=Math.max(2.6,.34*N);y.strokeStyle="#f4f1e8",y.lineWidth=_e;for(let Gt of[-1,1])y.beginPath(),y.moveTo(...$(Gt*Yt[0],Yt[0])),y.lineTo(...$(...nn(b(45*Gt),45*Gt))),y.stroke(),y.strokeRect(...$(Gt>0?.71+Yt[1]:-.71-Yt[1]-Yt[2],Yt[4]+Yt[3]/2),Yt[2]*N,Yt[3]*N)}else{y.lineWidth=Math.max(2.4,.28*N),y.strokeStyle="#f4f1e8";for(let Yt of[-1,1])y.beginPath(),y.moveTo(...$(Yt*1.6,1.6)),y.lineTo(...$(...nn(b(45*Yt),45*Yt))),y.stroke(),y.lineWidth=1.7,y.strokeRect(...$(Yt>0?.7:-2.7,1.6),2*N,3.1*N),y.lineWidth=Math.max(2.4,.28*N)}let Oe=y.getImageData(0,0,B,B),Ee=Oe.data,ge=5;for(let Yt=0;Yt<Ee.length;Yt+=4){ge=ge*16807%2147483647;let _e=ge%100/100-.5,Gt=Ee[Yt]>Ee[Yt+1]?17:26;Ee[Yt]+=_e*Gt,Ee[Yt+1]+=_e*Gt,Ee[Yt+2]+=_e*Gt*.7}y.putImageData(Oe,0,0);for(let Yt=0;Yt<260;Yt++){let[_e,Gt]=[j+r()*st,F+r()*st],re=(4+r()*16)*N,[Ot,Me]=$(_e,Gt),De=y.createRadialGradient(Ot,Me,0,Ot,Me,re);De.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),De.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=De,y.fillRect(Ot-re,Me-re,2*re,2*re)}}),It=ci(256,256,(y,B)=>{let N=y.createImageData(B,B);for(let $=0;$<N.data.length;$+=4){let W=90+r()*165;N.data[$]=N.data[$+1]=N.data[$+2]=W,N.data[$+3]=255}y.putImageData(N,0,0)});It.wrapS=It.wrapT=Cn,It.repeat.set(70,70),It.colorSpace=ki;{let y=new In(st,st,24,24);y.rotateX(-Math.PI/2);let B=m(y,new Je({map:ft,bumpMap:It,bumpScale:1.1,roughness:.96}));B.position.copy(Ce(j+st/2,F+st/2)),l&&(B.material.transparent=!0,B.material.alphaTest=.5);let N=new ms(1500,40);N.rotateX(-Math.PI/2),m(N,g(c?"#4b6a2c":l?"#6d5238":"#161d29",{roughness:1})).position.y=h?-23:c?-1.4:l?-12:-.6}{let y=m(new yn(4.4,28,10,0,7,0,1.2),g(f?"#b0a596":c?"#8e8e93":l?"#9d7d66":"#96633f",{bumpMap:It,bumpScale:1}),!1);y.scale.set(1,.09,1),y.position.copy(Ce(0,d,h||u?-1:-.1)),m(new ln(1,.12,.3),g("#fff"),!1).position.copy(Ce(0,d,h||u?.07:.42));for(let[N,$]of[nn(xt,45),[0,xt*1.414],nn(xt,-45)]){let W=m(new ln(.9,.22,.9),g("#fff",{roughness:.5}),!0);W.position.copy(Ce(N,$,.12)),W.rotation.y=Math.PI/4,a.push(W)}m(new ke(.62,.62,.06,5),g("#fff"),!1).position.copy(Ce(0,.2,.06))}let dt=ci(2048,512,(y,B,N)=>{y.fillStyle=o.wall,y.fillRect(0,0,B,N);for(let yt=0;yt<26;yt++)for(let qt=0;qt<4;qt++)y.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,y.fillRect(yt*B/26,qt*N/4,B/26,N/4),y.strokeStyle="rgba(0,0,0,.35)",y.lineWidth=2,y.strokeRect(yt*B/26,qt*N/4,B/26,N/4);for(let yt=0;yt<500;yt++){let qt=r()*B,he=N*.35+r()*N*.6;y.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,y.beginPath(),y.arc(qt,he,1.5+r()*3,0,6.2832),y.fill()}let $=B*.26,W=B*.48,ut=N*.56,Tt=N*.38;y.fillStyle="#123524",y.fillRect($,ut,W,Tt),y.strokeStyle="#d9e3da",y.lineWidth=3,y.strokeRect($,ut,W,Tt),y.font="bold 40px Arial",y.textAlign="center",y.textBaseline="middle";for(let yt=0;yt<3;yt++){y.fillStyle="#e8eee6",y.textAlign="left",y.fillText(["INNING","GUEST","HOME"][yt],$+24,ut+Tt*(yt+.5)/3+2),y.textAlign="center";for(let qt=0;qt<12;qt++){let he=$+254+qt*58+(qt>8?22:0),Oe=ut+Tt*(yt+.5)/3;y.fillStyle="#0b2417",y.fillRect(he-25,Oe-25,50,50),y.fillStyle=yt?"#f4f6f0":"#f7c948",y.fillText(yt?qt<6?String([0,1,0,2,0,0,0,3,0,0,1,0][qt+yt*6-6]):qt>8?String([[3,7,0],[4,8,1]][yt-1][qt-9]):"":qt<9?String(qt+1):"RHE"[qt-9],he,Oe+2)}}y.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([yt,qt,he,Oe],Ee)=>{let ge=ut+Tt*(Ee+.5)/3;y.fillStyle="#e8eee6",y.textAlign="right",y.fillText(yt,$-122,ge+2);for(let Yt=0;Yt<qt;Yt++)y.fillStyle=Yt<Oe?he:"#0b2417",y.beginPath(),y.arc($-98+Yt*32,ge,11,0,6.2832),y.fill()})}),wt=ci(512,128,(y,B,N)=>{y.fillStyle=o.wall,y.fillRect(0,0,B,N);for(let $=0;$<8;$++){let W=y.createLinearGradient($*64,0,$*64+64,0);W.addColorStop(0,"rgba(0,0,0,.4)"),W.addColorStop(.12,"rgba(255,255,255,.09)"),W.addColorStop(.88,"rgba(0,0,0,.02)"),W.addColorStop(1,"rgba(0,0,0,.4)"),y.fillStyle=W,y.fillRect($*64,0,64,N)}y.fillStyle=o.line,y.fillRect(0,0,B,9)});wt.wrapS=Cn;let _t=t.boston?ci(2048,256,(y,B,N)=>{y.fillStyle=o.wall,y.fillRect(0,0,B,N);for(let W=0;W<9;W++)y.fillStyle=`rgba(${W&1?"0,0,0":"255,255,255"},.03)`,y.fillRect(W*B/9,0,B/9,N),y.fillStyle="rgba(0,0,0,.28)",y.fillRect(W*B/9,0,2,N);y.fillStyle="rgba(255,255,255,.10)",y.fillRect(0,0,B,10),y.fillStyle="rgba(0,0,0,.18)",y.fillRect(0,10,B,4),y.fillRect(0,N-14,B,14);let $=(W,ut,Tt,yt,qt)=>{y.fillStyle="#16382b",y.fillRect(W-6,ut-6,Tt+12,yt+12),y.fillStyle=qt,y.fillRect(W,ut,Tt,yt)};$(B*.47,N*.3,190,N*.7,"#24483a"),y.strokeStyle="rgba(0,0,0,.35)",y.lineWidth=3;for(let W=1;W<6;W++)y.beginPath(),y.moveTo(B*.47,N*(.3+W*.7/6)),y.lineTo(B*.47+190,N*(.3+W*.7/6)),y.stroke();$(B*.78,N*.24,150,N*.76,"#2b5a48"),y.fillStyle="rgba(0,0,0,.4)",y.fillRect(B*.78+74,N*.24,3,N*.76),y.fillStyle="#f2efe2",y.font="bold 74px Arial",y.textAlign="center",y.textBaseline="middle",y.fillText(String(Math.round(p[1].r*(t.size||1))),B*.045,N*.62),y.fillText(String(Math.round(p[2].r*(t.size||1))),B*.945,N*.62);for(let W=0;W<260;W++)y.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,y.beginPath(),y.arc(r()*B,N*(.35+r()*.6),1.5+r()*2.5,0,6.2832),y.fill()}):null,Vt=(y,B,N,$,W=8)=>{y.fillStyle=$,y.fillRect(0,0,B,N);for(let ut=0,Tt=0;ut<N;ut+=W,Tt++)for(let yt=Tt%2?-W*1.3:0;yt<B;yt+=W*2.6)y.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,y.fillRect(yt+1,ut+1,W*2.6-2,W-2),y.fillStyle="rgba(30,20,15,.35)",y.fillRect(yt,ut,W*2.6,1),y.fillRect(yt,ut,1,W)},et=t.tex?ci(512,256,(y,B,N)=>{if(Vt(y,B,N,"#8a4b38",14),t.tex==="ivy")for(let $=0;$<5200;$++){let W=r()*B,ut=r()**1.25*N;y.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],y.globalAlpha=.85,y.beginPath(),y.ellipse(W,ut,3+r()*6,2+r()*4,r()*3,0,7),y.fill()}y.globalAlpha=1}):null;et&&(et.wrapS=Cn);let I=y=>et&&(t.tex==="ivy"||p[y].d>=17);if(l||p.slice(0,-1).forEach((y,B)=>{let N=p[B+1],[$,W]=nn(y.r,y.d),[ut,Tt]=nn(N.r,N.d),[yt,qt]=nn(y.r+1.1,y.d),[he,Oe]=nn(N.r+1.1,N.d),Ee=Math.hypot(ut-$,Tt-W),ge=B===t.tall,Yt=t.boston&&(B===1||B===2)?B:0;if(m(_([[Ce($,W,0),Ce(ut,Tt,0),Ce(ut,Tt,N.h0),Ce($,W,y.h1)]],()=>Yt===2?[.12,0,.42,1]:[0,0,ge||Yt?1:Ee/24,1]),new Je({map:ge?dt:Yt?_t:I(B)?et:wt,roughness:I(B)?.95:.72}),!0),m(_([[Ce($,W,y.h1),Ce(ut,Tt,N.h0),Ce(he,Oe,N.h0),Ce(yt,qt,y.h1)]]),g(ge?"#a33428":Yt?"#5d9a80":o.line,{roughness:.6}),!1),Yt){let _e=(Gt,re)=>{let[Ot,Me]=nn(Gt.r+1.1,Gt.d);return Ce(Ot,Me,re)};m(_([[_e(y,y.h1),_e(N,N.h0),_e(N,N.h0+1),_e(y,y.h1+1)]]),g("#3f8067",{side:Ne}),!1)}}),!f&&!u)for(let[y,B]of[[p[0],-1],[p.at(-1),1]]){let[N,$]=nn(y.r,y.d),W=l?16:Math.max(24,y.h1+12);m(new ke(.28,.28,W,10),g("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(Ce(N,$,W/2)),m(new In(1.4,W-9),new Je({color:"#ffcf33",transparent:!0,opacity:.45,side:Ne}),!1).position.copy(Ce(N-B*.9,$,W/2+4))}let O=[],q=[],Q=[],G=O,T=[],P=[],w=0;function U(y,B,N=.86,$=G){for(let W=0;W<y.length-1;W++){let ut=y[W],Tt=y[W+1],yt=(Ee,ge,Yt)=>Ce(Mn(Ee[0],Ee[2],ge),Mn(Ee[1],Ee[3],ge),Yt),qt=(Ee,ge)=>Mn(Ee[4],Ee[5],ge/B);Q.push([yt(ut,0,ut[6]||0),yt(Tt,0,Tt[6]||0),yt(Tt,0,Tt[4]),yt(ut,0,ut[4])]);for(let Ee=0;Ee<B;Ee++){let ge=Ee/B,Yt=(Ee+1)/B,_e=qt(ut,Ee),Gt=qt(Tt,Ee),re=qt(ut,Ee+1),Ot=qt(Tt,Ee+1);$.push([yt(ut,ge,_e),yt(Tt,ge,Gt),yt(Tt,Yt,Gt),yt(ut,Yt,_e)],[yt(ut,Yt,_e),yt(Tt,Yt,Gt),yt(Tt,Yt,Ot+w),yt(ut,Yt,re+w)]);let Me=yt(ut,ge+.45/B,_e),De=yt(Tt,ge+.45/B,Gt),an=Math.floor(Me.distanceTo(De)/.98);for(let On=0;On<an;On++){let Tn=(On+.5)/an;r()<N&&(On+W*7)%21>1&&q.push(Me.clone().lerp(De,Tn))}}for(let[Ee,ge]of[[ut,!W],[Tt,W===y.length-2]])if(ge){let Yt=Ee[4]>25?Ee[4]-3:0;Q.push([yt(Ee,0,Yt),yt(Ee,1,Yt),yt(Ee,1,Ee[5]+1.5),yt(Ee,0,Ee[4]+1.5)])}let he=Ce(Tt[2],Tt[3],Tt[5]),Oe=Ce(ut[2],ut[3],ut[5]);ut[7]!==0&&Q.push([Ce(ut[2],ut[3],0),Oe,he,Ce(Tt[2],Tt[3],0)])}}let V=[],pt=(y,B)=>(B||[]).some(([N,$])=>y>N&&y<$);if(p.slice(0,-1).forEach((y,B)=>{let N=p[B+1],$=t.seats[B];if(!$)return;if(pt((y.d+N.d)/2,t.berm)){let Tt=Math.max(y.h1,N.h0)-.6,yt=(he,Oe,Ee)=>{let[ge,Yt]=nn(he.r+Oe,he.d);return Ce(ge,Yt,Ee)};V.push([yt(y,1,Tt),yt(N,1,Tt),yt(N,42,Tt+13),yt(y,42,Tt+13)],[yt(y,42,Tt+13),yt(N,42,Tt+13),yt(N,70,-1),yt(y,70,-1)]);let qt=Math.round(yt(y,20,0).distanceTo(yt(N,20,0))*1.1);for(let he=0;he<qt;he++){let Oe=r(),Ee=4+r()*34,ge=yt(y,Ee,0).lerp(yt(N,Ee,0),Oe);ge.y=Tt-.5+Ee/42*13,q.push(ge)}return}let W=Math.max(1,Math.round((N.d-y.d)/9)),ut=[];for(let Tt=0;Tt<=W;Tt++){let yt=Tt/W,[qt,he]=nn(y.r,y.d),[Oe,Ee]=nn(N.r,N.d),ge=Mn(qt,Oe,yt),Yt=Mn(he,Ee,yt),_e=Math.hypot(ge,Yt);ut.push([ge*(1+$[0]/_e),Yt*(1+$[0]/_e),ge*(1+$[1]/_e),Yt*(1+$[1]/_e),$[2],$[3]])}U(ut,Math.max(3,Math.round(($[1]-$[0])/3)))}),w=.65,!l){let y=!!t.boston,B=(Ot,Me)=>A.map(De=>[De.x+De.nx*Ot(De),De.y+De.ny*Ot(De),De.x+De.nx*(Ot(De)+Me),De.y+De.ny*(Ot(De)+Me)]),N=A.filter(Ot=>!Ot.corner),$=(Ot,Me,De)=>Ce(Ot.x+Ot.nx*Me,Ot.y+Ot.ny*Me,De),W=(Ot,Me,De,an,On)=>Ot.slice(0,-1).map((Tn,rs)=>{let vi=Ot[rs+1];return[$(Tn,Tn.o+Me(Tn),De),$(vi,vi.o+Me(vi),De),$(vi,vi.o+an(vi),On),$(Tn,Tn.o+an(Tn),On)]}),ut=Ot=>36+10*Ot.u,Tt=Ot=>()=>Ot,yt=(Ot,Me)=>B(De=>De.o+44*Ot,44*(Me-Ot)).map(De=>[...De,Mn(2.4,23,Ot),Mn(2.4,23,Me),Ot?Mn(2.4,23,Ot)-.4:0]);y?(U(yt(0,11/15),11,.88,T),U(yt(11/15,1),4,.86,P)):U(yt(0,1),15,.86),U(N.map(Ot=>{let Me=Ot.o+ut(Ot);return[Ot.x+Ot.nx*Me,Ot.y+Ot.ny*Me,Ot.x+Ot.nx*(Me+30),Ot.y+Ot.ny*(Me+30),31,48,26]}),9,.74,y?T:G);let qt=g(y?"#1c4a36":o.roof,{side:Ne,roughness:.7}),he=ci(1024,64,(Ot,Me,De)=>{Ot.fillStyle=y?"#16392b":"#1b2636",Ot.fillRect(0,0,Me,De);for(let an=0;an<16;an++){let On=Ot.createLinearGradient(0,0,0,De),Tn=r()<.8;if(On.addColorStop(0,Tn?"#e9b566":"#33475a"),On.addColorStop(1,Tn?"#6d4a26":"#1b2836"),Ot.fillStyle=On,Ot.globalAlpha=.6+r()*.4,Ot.fillRect(an*64+4,8,56,De-16),Tn){Ot.fillStyle="#1a1410",Ot.globalAlpha=.7;for(let rs=0;rs<3;rs++)if(r()<.6){let vi=an*64+12+r()*40;Ot.beginPath(),Ot.arc(vi,34,4,0,6.2832),Ot.fill(),Ot.fillRect(vi-6,38,12,22)}}}Ot.globalAlpha=1});he.wrapS=Cn;let Oe=new Je({map:he,side:Ne,roughness:.3,emissive:"#fff",emissiveMap:he,emissiveIntensity:.45}),Ee=Ot=>ut(Ot)-.25;m(_(W(N,Ee,25.6,Ee,32.4)),qt,!1),m(_(W(N,Ot=>ut(Ot)-.4,26.7,Ot=>ut(Ot)-.4,30),Ot=>[Ot/4,0,(Ot+1)/4,1]),Oe,!1),m(_(W(A,Tt(44.1),22,Tt(44.1),26)),qt,!1);let ge=Ot=>ut(Ot)+9,Yt=Ot=>ut(Ot)+33;m(_(W(N,ge,62,Yt,59)),qt,!1),m(_(W(N,ge,62,ge,64.4)),qt,!1),m(_(W(N,ge,64.4,Yt,60.5)),qt,!1),m(_(W(N,Ot=>ut(Ot)+30.4,47,Ot=>ut(Ot)+30.4,54)),qt,!1);let _e=[];N.forEach((Ot,Me)=>{if(!(Me%2))for(let[De,an,On]of[[ut(Ot)+24,44,60.4],[40,0,27]])_e.push([$(Ot,Ot.o+De,(an+On)/2),.9,On-an,.9])});{let Ot=new ai(new ln(1,1,1),qt,_e.length),Me=new qe;_e.forEach(([De,an,On,Tn],rs)=>Ot.setMatrixAt(rs,Me.compose(De,new Yn,new at(an,On,Tn)))),n.add(Ot)}let Gt=N.filter(Ot=>Ot.b>146&&Ot.b<214),re=Ot=>ut(Ot)+13;m(_(W(Gt,re,41.5,re,45)),qt,!1),m(_(W(Gt,re,45,Ot=>re(Ot)-1.6,54),Ot=>[Ot/8,0,(Ot+1)/8,1]),Oe,!1),m(_(W(Gt,Ot=>re(Ot)-1.7,54,Ot=>re(Ot)-1.7,62.2)),qt,!1);for(let Ot of[Gt[0],Gt.at(-1)])m(_([[$(Ot,Ot.o+re(Ot),41),$(Ot,Ot.o+re(Ot)+18,41),$(Ot,Ot.o+re(Ot)+18,62),$(Ot,Ot.o+re(Ot)-1.6,62)]]),qt,!1);for(let Ot of[-1,1]){let Me=(Ot<0?p[0]:p.at(-1)).r,De=[.2,.27,.34,.41].map(an=>x(Ot,an));m(_(W(De,Tt(-3),0,Tt(-3),3.1)),g("#0a0f14",{side:Ne}),!1),m(_([...W(De,Tt(-3.4),3.1,Tt(2),3.9),...W(De,Tt(-3.4),2.5,Tt(-3.4),3.15)]),g(y?"#1f5a40":o.wall,{side:Ne,roughness:.6}),!0);for(let an of[De[0],De[3]])m(_([[$(an,an.o-3.2,0),$(an,an.o+1,0),$(an,an.o+1,3.6),$(an,an.o-3.2,3.1)]]),qt,!1)}}V.length&&m(_(V),g("#33601f",{side:Ne,bumpMap:It,bumpScale:.6}),!1);for(let[y,B]of[[T,"#8e2430"],[P,"#23406b"]])y.length&&m(_(y),g(B,{side:Ne,roughness:.8}),!0);O.length&&m(_(O),g(o.seat,{side:Ne,roughness:.8}),!0),Q.length&&m(_(Q),g(t.boston?"#1f5a42":"#2b3a47",{side:Ne}),!0);let ht=[],rt=new mi(new at(0,1,0),1e5),At=l?h_({S:n,V:Ce,pol:nn,add:m,std:g,sheet:_,paper:ci,rnd:r,spec:t,fence:b,people:q,blown:ht}):null,nt={value:0},mt={value:0},J=y=>(y.onBeforeCompile=B=>{B.uniforms.hype=nt,B.uniforms.clock=mt,B.vertexShader=`uniform float hype;uniform float clock;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},y);for(let y=q.length-1;y>0;y--){let B=Math.floor(r()*(y+1));[q[y],q[B]]=[q[B],q[y]]}let Nt=q.length,Rt=new Oo([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(y=>new me(...y)),7),Zt=new yn(.24,7,5),Jt=new qe,ue=new ze,lt=t.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],ot=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],L=J(g("#fff")),Ft=J(g("#fff",{roughness:.7})),Lt=y=>{let B=new ai(Rt,L,y.length),N=new ai(Zt,Ft,y.length);return y.forEach(($,W)=>{let ut=.88+r()*.26,Tt=(l?1.5:1)*(t.grow||1),yt=(l?2.5:1)*(t.grow||1),qt=$.x+(r()-.5)*.3;Jt.makeScale(ut*Tt,ut*yt,ut*Tt).setPosition(qt,$.y+(l?1.5:.85)*ut,$.z),B.setMatrixAt(W,Jt),B.setColorAt(W,ue.set(lt[Math.floor(r()*lt.length)]).multiplyScalar(.75+r()*.4)),Jt.makeScale(ut*Tt,ut*Tt,ut*Tt).setPosition(qt,$.y+(l?3.15:1.62)*ut,$.z),N.setMatrixAt(W,Jt),N.setColorAt(W,ue.set(ot[Math.floor(r()*5)]))}),B.receiveShadow=N.receiveShadow=!0,B.frustumCulled=N.frustumCulled=!1,n.add(B,N),{n:y.length,m:[B,N]}},zt=[Lt(q.filter(y=>y.z<=60)),Lt(q.filter(y=>y.z>60))],gt=ci(128,128,(y,B)=>{let N=y.createRadialGradient(64,64,0,64,64,64);N.addColorStop(0,"rgba(255,250,230,1)"),N.addColorStop(.18,"rgba(255,244,214,.5)"),N.addColorStop(.5,"rgba(255,236,200,.12)"),N.addColorStop(1,"rgba(255,230,190,0)"),y.fillStyle=N,y.fillRect(0,0,B,B)}),Mt=[],kt=[],$t=g("#3b4756",{metalness:.5,roughness:.5});for(let[y,B,N]of l?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!t.boston){let Tt=Math.atan2(y,B)/Ve;Math.abs(Tt)<45&&([y,B]=nn(b(Tt)+56,Tt))}for(let Tt of[-2.4,2.4]){let yt=m(new ke(.6,1,N,8),$t,!1);yt.position.copy(Ce(y+Tt,B,N/2)),Mt.push([yt,y,B])}let $=new Un;Mt.push([$,y,B]),$.position.copy(Ce(y,B,N)),$.lookAt(Ce(0,70,0));let W=new Ue(new ln(17,9.6,1),$t);$.add(W);for(let Tt=0;Tt<4;Tt++)for(let yt=0;yt<7;yt++){let qt=new zn;qt.position.set(-7.2+yt*2.4,-3.4+Tt*2.27,.7),$.add(qt),kt.push(qt)}n.add($),$.updateMatrixWorld(!0);let ut=new Xs(new Ss({map:gt,blending:wi,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));ut.scale.set(64,50,1),ut.position.copy(Ce(y*.985,B*.985,N)),n.add(ut),Mt.push([ut,y,B])}{let y=new ai(new yn(.82,10,8),new Ke({color:new ze(6,5.6,4.8),fog:!1}),Math.max(1,kt.length));y.visible=kt.length>0,kt.forEach((B,N)=>y.setMatrixAt(N,B.matrixWorld)),n.add(y),Mt.bulbs=y}let C=n.children.length;t.props&&a_({S:n,V:Ce,pol:nn,add:m,std:g,sheet:_,paper:ci,rnd:r,W:p,spec:t,fence:b,within:pt,bricks:Vt,steel:$t,glow:gt,clock:mt,mix:Mn,blown:ht}),n.children.slice(C).forEach(y=>y.traverse(B=>{if(!B.material||B===v)return;let N=B.isInstancedMesh?(B.computeBoundingBox(),B.boundingBox):B.geometry?.boundingBox||(B.geometry?.computeBoundingBox?.(),B.geometry?.boundingBox);N&&N.max.y+B.position.y>24&&[].concat(B.material).forEach($=>{$.clippingPlanes=[rt]})})),e.localClippingEnabled=!0;let S=l?[]:l_({S:n,V:Ce,pol:nn,add:m,std:g,paper:ci,W:p,spec:t,fence:b,veil:rt}),X=document.createElement("canvas");X.width=768,X.height=c?548:320;let Ct=new Br(X);Ct.colorSpace=qn;function Dt(y,B){let N=X.getContext("2d");if(c)return vt(N);if(h||f)return se(N);if(l)return oe(N,B);N.fillStyle="#050b18",N.fillRect(0,0,768,320),N.textAlign="center",N.fillStyle="#f5a623",N.font="400 92px 'Bebas Neue',Impact,sans-serif",N.fillText(y,384,112,700),N.fillStyle="#fff",N.font="400 170px 'Bebas Neue',Impact,sans-serif",N.fillText(B,384,280,700),N.fillStyle="rgba(0,0,0,.28)";for(let $=0;$<320;$+=4)N.fillRect(0,$,768,1.4);Ct.needsUpdate=!0}function oe(y,B){y.fillStyle="#f4f5f2",y.fillRect(0,0,768,320),y.fillStyle="#1c3fa0",y.fillRect(12,84,744,224),y.textAlign="center",y.fillStyle="#1c3fa0",y.font="400 78px 'Bebas Neue',Impact,sans-serif",y.fillText(t.name||"HOME FIELD",384,70,720),y.fillStyle="#0a1330",y.fillRect(150,100,468,130),y.fillStyle="#ffb52e",y.font="400 132px 'Bebas Neue',Impact,sans-serif",y.fillText(B,384,214,440),y.fillStyle="#fff",y.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[N,$,W]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])y.fillText(N,$,W);y.fillStyle="#0a1330",y.fillRect(48,142,68,84),y.fillRect(652,142,68,84),y.fillStyle="#ff5a3a",y.font="400 78px 'Bebas Neue',Impact,sans-serif",y.fillText("0",82,212),y.fillText("0",686,212),Ct.needsUpdate=!0}function se(y){let $=(ut,Tt,yt,qt)=>{y.fillStyle="#12151a",y.fillRect(ut,Tt,yt,qt)},W=(ut,Tt,yt,qt)=>{y.fillStyle="#f4f6f8",y.font=`bold ${qt}px Arial,sans-serif`,y.fillText(ut,Tt,yt)};y.fillStyle="#e9ecef",y.fillRect(0,0,768,320),y.fillStyle="#2446a4",y.fillRect(8,8,752,304),y.textAlign="center",y.textBaseline="alphabetic",W("HOME",150,66,58),W("GUEST",618,66,58),$(92,82,116,100),$(560,82,116,100),$(352,26,64,104),W("INN",384,178,46),W("BALL",150,244,40),W("STRIKE",384,244,40),W("OUT",618,244,40),$(96,260,108,32),$(346,260,76,32),$(580,260,76,32),Ct.needsUpdate=!0}function vt(y){let N=(W,ut,Tt,yt)=>{y.fillStyle="#23282c",y.fillRect(W,ut,Tt,yt),y.fillStyle="#1a0d10",y.fillRect(W+6,ut+6,Tt-12,yt-12)},$=(W,ut,Tt,yt)=>{y.fillStyle="#f3f5f6",y.font=`bold ${yt}px Georgia,'Times New Roman',serif`,y.fillText(W,ut,Tt)};y.fillStyle="#f3f5f6",y.fillRect(0,0,768,548),y.fillStyle="#2c5bb0",y.fillRect(9,9,750,530),y.fillStyle="#f3f5f6",y.fillRect(9,262,750,9),y.fillRect(9,376,750,9),y.fillRect(272,270,7,108),y.fillRect(508,270,7,108),y.textAlign="center",y.textBaseline="alphabetic",$("HOME",134,62,58),$("INN",384,62,58),$("GUEST",634,62,58),N(24,74,220,168),N(328,74,112,168),N(524,74,220,168),$("BALL",141,318,46),$("STRIKE",393,318,46),$("OUT",634,318,46),N(42,326,198,44),N(326,326,134,44),N(566,326,136,44),N(26,428,66,60),$("HIT",154,476,46),$("ERROR",582,476,46),N(676,428,66,60),Ct.needsUpdate=!0}let Pt,Kt=[0,1];if(c){let y=new Un,B=(yt,qt)=>[(yt+qt)*Math.SQRT1_2,(yt-qt)*Math.SQRT1_2],[N,$]=B(128,25),W=-133*Ve,ut=Pt=new Ue(new In(12.4,8.85),new Ke({map:Ct,fog:!1})),Tt=new Ue(new ln(12.7,9.1,.7),g("#26479a"));y.position.copy(Ce(N,$,11.4)),y.rotation.y=W,ut.position.z=.4,Tt.castShadow=!0,y.add(Tt,ut);for(let yt of[-3.4,3.4]){let qt=new Ue(new ln(1.1,11.4,.8),g("#b9ab93"));qt.position.set(yt,-5.7,-.5),qt.castShadow=!0,y.add(qt)}n.add(y),y.updateMatrixWorld(!0)}else if(l){let y=h||f,B=new Un,[N,$]=y?[-134.4,103.2]:[-101,73],W=y?.28:.3,ut=y?17:12;B.position.copy(Ce(N,$,ut)),B.lookAt(y?Ce(0,30,13):Ce(8,6,9));let Tt=new Ue(new ln(52*W,22.3*W,.8),g("#83898d")),yt=Pt=new Ue(new In(51,21.3),new Ke({map:Ct,fog:!1}));yt.scale.setScalar(W),yt.position.z=.45,Tt.castShadow=!0,B.add(Tt,yt),n.add(B),B.updateMatrixWorld(!0),u&&n.remove(B);for(let qt of[-3.8,3.8]){let he=new Ue(new ln(1.1,ut+1,.9),g(y?"#3b3a3c":"#6a5a48"));he.position.set(qt,-ut/2-(y?4:1),-.8),he.castShadow=!0,B.add(he)}}else{let[y,B]=nn(t.board?.[1]||262,t.board?.[0]??4),N=new Un,$=t.board?.[2]||47;N.position.copy(Ce(y,B,$)),N.lookAt(Ce(0,0,32));let W=new Ue(new ln(54,24,2),g("#1a2433",{metalness:.3})),ut=Pt=new Ue(new In(51,21.3),new Ke({map:Ct,toneMapped:!1,fog:!1}));ut.position.z=1.1,N.add(W,ut),n.add(N),N.updateMatrixWorld(!0);for(let Tt of[-18,18])m(new ke(.8,.8,$-11,8),$t,!1).position.copy(Ce(y+Tt,B+1,($-11)/2-.5))}Dt("CAGE NIGHT","PLAY BALL");let le=[];function H(y){let B=JSON.stringify(y)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(B!==le.key){le.forEach(N=>{n.remove(N.g),N.g.traverse($=>{$.geometry?.dispose();for(let W of[].concat($.material||[]))W.map?.dispose(),W.dispose()})}),le=[],le.key=B;for(let N of y){let $=N.id==="ramp",W=256,ut=Math.round(W*N.w/($?16:N.tall)),Tt=ci(Math.min(1024,ut),W,(ge,Yt,_e)=>{ge.fillStyle=$?"#b45309":"#1740a8",ge.fillRect(0,0,Yt,_e);let Gt=ge.createLinearGradient(0,0,0,_e);if(Gt.addColorStop(0,"rgba(255,255,255,.16)"),Gt.addColorStop(1,"rgba(0,0,0,.25)"),ge.fillStyle=Gt,ge.fillRect(0,0,Yt,_e),ge.strokeStyle="#fff",ge.lineWidth=14,ge.strokeRect(7,7,Yt-14,_e-14),$){ge.fillStyle="rgba(255,255,255,.9)";for(let Ot of[.62,.74,.86])ge.beginPath(),ge.moveTo(Yt*.3,_e*(Ot+.06)),ge.lineTo(Yt*.5,_e*(Ot-.03)),ge.lineTo(Yt*.7,_e*(Ot+.06)),ge.lineTo(Yt*.7,_e*(Ot+.02)),ge.lineTo(Yt*.5,_e*(Ot-.07)),ge.lineTo(Yt*.3,_e*(Ot+.02)),ge.fill()}let re=Math.min(_e*($?.5:.84),Yt*.52);ge.fillStyle="#fff",ge.font=`400 ${re}px 'Bebas Neue',Impact,sans-serif`,ge.textAlign="center",ge.textBaseline="middle",ge.fillText(N.pts,Yt/2,_e*($?.3:.5)+re*.06,Yt-40)}),yt=new Un;yt.position.copy(Ce(N.x,N.y,0)),yt.rotation.y=-N.deg*Ve;let qt=new Je({map:Tt,roughness:.6,emissive:"#fff",emissiveMap:Tt,emissiveIntensity:.32}),he=g("#1a2433"),Oe=new Un;yt.add(Oe);let Ee=(ge,Yt,_e,Gt,re,Ot=Oe)=>{let Me=new Ue(ge,Yt);return Me.position.set(_e,Gt,re),Me.castShadow=Me.receiveShadow=!0,Ot.add(Me),Me};if($){let ge=Math.atan2(N.tall,16),Yt=Ee(new ln(N.w,.4,16/Math.cos(ge)),[he,he,qt,he,he,he],0,N.tall/2,0);Yt.rotation.x=ge;let _e=new ws([new me(-8,0),new me(8,0),new me(8,N.tall)]),Gt=new Ue(new Fo(_e,{depth:N.w-.4,bevelEnabled:!1}),he);Gt.rotation.y=Math.PI/2,Gt.position.set(-N.w/2+.2,-.15,0),Gt.castShadow=!0,Oe.add(Gt)}else{Oe.position.y=N.up,Ee(new ln(N.w,N.tall,.5),[he,he,he,he,qt,he],0,N.tall/2,0);for(let ge of[-.36,.36])N.up&&Ee(new ke(.28,.28,N.up,8),$t,ge*N.w,N.up/2,-.1,yt)}n.add(yt),le.push({id:N.id,g:yt,tip:Oe,lit:qt,ramp:$,at:-1})}e.shadowMap.needsUpdate=!0}}let Ut=null,St="";function Ht(y,B){let N=[y,B,!!document.fonts?.check?.("20px 'Bebas Neue'")].join();if(N===St||(St=N,Ut&&(n.remove(Ut),Ut.traverse(Gt=>{Gt.geometry?.dispose();for(let re of[].concat(Gt.material||[]))re.map?.dispose(),re.dispose()}),Ut=null),e.shadowMap.needsUpdate=!0,!y))return;let $=Ut=new Un,W=4,ut=[],Tt=[],yt=[],qt=Gt=>y<b(Gt)-2,he=(Gt,re,Ot=0)=>Ce(...nn(y+Ot,Gt),re),Oe=1.5;for(let Gt=-45;Gt<45-.01;Gt+=Oe)!qt(Gt)||!qt(Gt+Oe)||(ut.push([he(Gt,.1),he(Gt+Oe,.1),he(Gt+Oe,W),he(Gt,W)]),Tt.push([he(Gt,W-.1,-.3),he(Gt+Oe,W-.1,-.3),he(Gt+Oe,W+.32,0),he(Gt,W+.32,0)]));for(let Gt=-45;Gt<=45;Gt+=10/y/Ve)qt(Gt)&&yt.push(he(Gt,W/2,.12));let Ee=ci(256,128,(Gt,re,Ot)=>{Gt.clearRect(0,0,re,Ot),Gt.fillStyle="rgba(255,106,19,.45)",Gt.fillRect(0,0,re,Ot),Gt.strokeStyle="rgba(255,122,40,.95)",Gt.lineWidth=5;for(let Me=0;Me<=re;Me+=32)Gt.beginPath(),Gt.moveTo(Me,0),Gt.lineTo(Me,Ot),Gt.stroke();for(let Me=0;Me<=Ot;Me+=32)Gt.beginPath(),Gt.moveTo(0,Me),Gt.lineTo(re,Me),Gt.stroke()});Ee.wrapS=Cn;let ge=(Gt,re,Ot)=>{let Me=new Ue(Gt,re);return Me.castShadow=!!Ot,$.add(Me),Me};if(!ut.length){n.add($);return}ge(_(ut,Gt=>[Gt*.33,0,Gt*.33+.33,1]),new Je({map:Ee,transparent:!0,depthWrite:!1,side:Ne,roughness:.9,emissive:"#ff6a13",emissiveIntensity:.3}),!0).renderOrder=1,ge(_(Tt),new Je({color:"#ffd21f",side:Ne,roughness:.6,emissive:"#ffd21f",emissiveIntensity:.25}));let Yt=new ai(new ke(.11,.11,W+.5,6),g("#f4f4f4"),yt.length),_e=new qe;yt.forEach((Gt,re)=>Yt.setMatrixAt(re,_e.makeTranslation(Gt.x,Gt.y,Gt.z))),$.add(Yt);for(let Gt of[-27,0,27])if(qt(Gt-3)&&qt(Gt+3)){let re=ci(256,96,(Me,De,an)=>{Me.fillStyle="#12306f",Me.fillRect(0,0,De,an),Me.strokeStyle="#ffd21f",Me.lineWidth=8,Me.strokeRect(4,4,De-8,an-8),Me.fillStyle="#fff",Me.font="400 88px 'Bebas Neue',Impact,sans-serif",Me.textAlign="center",Me.textBaseline="middle",Me.fillText(B,De/2,an/2+6)}),Ot=ge(new In(9.6,3.6),new Je({map:re,side:Ne,roughness:.7,emissive:"#fff",emissiveMap:re,emissiveIntensity:.35}));Ot.position.copy(he(Gt,2.1,-.35)),Ot.rotation.y=-Gt*Ve}n.add($)}let Wt=[],te=(y,B,N,$,W)=>{let ut=y.index?y.toNonIndexed():y;ut.translate(N,$,W),ut.deleteAttribute("uv");let Tt=new ze(B),yt=ut.attributes.position.count,qt=new Float32Array(yt*3);for(let he=0;he<yt;he++)qt.set([Tt.r,Tt.g,Tt.b],he*3);return ut.setAttribute("color",new Sn(qt,3)),ut},be=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],ne=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],Fe={},Ie=()=>Fe.m||=new Je({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),Te=()=>Fe.d||=new Ke({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),We=new ms(1,16).rotateX(-Math.PI/2);function gn({shirt:y,hat:B,skin:N,hair:$,long:W,glove:ut,helmet:Tt,pants:yt="#dfe4ec"}){let qt=(Ot,Me)=>te(new Ts(.17,1.3,3,6).rotateZ(Ot>0?.55:-.55).rotateX(-.5),Me?N:y,Ot,3.35,.3),he=[te(new ke(.62,.52,1.9,10),y,0,3.35,0),te(new yn(.42,10,8),N,0,4.72,0),te(new ke(.54,.54,.16,10),B,0,2.42,0),qt(.82),qt(-.82),te(new yn(.2,7,5),N,1.2,2.72,.66)];Tt?he.push(te(new yn(.52,12,8,0,7,0,1.75),B,0,4.78,0),te(new ke(.44,.44,.08,10),B,0,4.86,.34)):he.push(te(new yn(.45,10,6,0,7,0,1.5),B,0,4.8,0),te(new ke(.42,.42,.07,10),B,0,4.86,.3)),$&&he.push(te(new yn(.4,8,6),$,0,4.6,-.12)),W&&he.push(te(new Ts(.17,.7,3,6),$,0,4.05,-.45)),ut?he.push(te(new yn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):he.push(te(new yn(.2,7,5),N,-1.2,2.72,.66));let Oe=vc([te(new Ts(.24,1.6,3,7),yt,0,-1.05,0),te(new Ts(.2,.5,3,6),B,0,-1.6,.02),te(new ln(.4,.26,.8),"#14181f",0,-2.2,.14)]),Ee=vc(he),ge=new Un,Yt=new Un,_e=new Ue(Ee,Ie()),Gt=[-.3,.3].map(Ot=>{let Me=new Ue(Oe,Ie());return Me.position.set(Ot,2.35,0),Me}),re=new Ue(We,Te());return re.position.y=.1,re.scale.setScalar(1.1),Yt.add(_e,...Gt),ge.add(Yt,re),n.add(ge),{g:ge,up:Yt,l:Gt,own:[Ee,Oe]}}let Hn=y=>{n.remove(y.g),y.own.forEach(B=>B.dispose())},ns=1.45*(t.grow||1);function Os(y,B){let N=y.map(ut=>[ut.tall,ut.look].join()).join("/")+B;if(Wt.key===N&&Wt.length===y.length){Wt.forEach((ut,Tt)=>{ut.home=y[Tt]});return}Wt.forEach(Hn),Wt=[],Wt.key=N;let[$,W]=B||["#e9edf4","#17305e"];for(let ut of y){let Tt=ut.look>=0,yt=gn({shirt:$,hat:W,skin:Tt?be[ut.look%9]:"#c98f68",hair:Tt?ne[ut.look%9]:null,long:Tt&&[3,6,8].includes(ut.look),glove:!0,pants:B?"#eceff4":"#dfe4ec"}),qt=ns*(ut.tall||58)/58,he=ut.wide||1;yt.g.scale.set(qt*he,qt,qt*he),ut.name==="the catcher"&&yt.g.scale.set(1.2*he,.8*qt/ns,1.2*he),yt.home=ut,Wt.push(yt)}}let sr=(y,B,N,$,W,ut,Tt,yt)=>{y.g.position.copy(Ce(B,N,0));let qt=Math.atan2(Math.sin(W-y.g.rotation.y),Math.cos(W-y.g.rotation.y));y.g.rotation.y+=qt*.25;let he=Math.sin(ut*15+Tt);y.l[0].rotation.x=$?he*.85:-.22,y.l[1].rotation.x=$?-he*.85:.1,y.up.position.y=$?Math.abs(he)*.16:0,y.up.rotation.x=$?yt:.1};function z(y,B){Wt.forEach((N,$)=>{let W=Xt?.men?.[$];W?.b&&y>W.b.t0&&(W={x0:W.x1,y0:W.y1,...W.b});let ut=W?cn((y-W.t0)/Math.max(.01,W.t1-W.t0),0,1):0,Tt=W?Mn(W.x0,W.x1,ut):N.home.x,yt=W?Mn(W.y0,W.y1,ut):N.home.y,qt=!!W&&ut>0&&ut<1&&Math.hypot(W.x1-W.x0,W.y1-W.y0)>2,he=Y.visible?Y.position:null;sr(N,Tt,yt,qt,qt?Math.atan2(W.x1-W.x0,-(W.y1-W.y0)):he?Math.atan2(he.x-Tt,he.z+yt):Math.atan2(-Tt,yt),B,$,.2)})}let k=[];function tt(y,B=Re){y.forEach((N,$)=>{let W=N.kit.join();if(k[$]?.kit!==W){k[$]&&Hn(k[$]);let ut=gn({shirt:N.kit[0],hat:N.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});ut.kit=W,ut.g.scale.setScalar(ns),ut.g.position.copy(Ce(N.x,N.y)),ut.g.rotation.y=Math.atan2(N.dx||0,-(N.dy||1)),k[$]=ut}k[$].g.visible=!0,sr(k[$],N.x,N.y,N.go,N.go?Math.atan2(N.dx,-N.dy):Math.atan2(-N.x,N.y),B,$*2,.28)});for(let N=y.length;N<k.length;N++)k[N]&&(k[N].g.visible=!1)}let Y=new Ue(new yn(1,20,14),new Je({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),Z=new Xs(new Ss({map:gt,blending:wi,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),Bt=new Ue(new ms(1,20).rotateX(-Math.PI/2),new Ke({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),ee=new Ue(new Bo(1.6,2.2,36).rotateX(-Math.PI/2),new Ke({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Ne}));n.add(Y,Z,Bt,ee),Y.visible=Z.visible=Bt.visible=ee.visible=!1;let Et=!1,Xt=null,Qt=[],jt=null,ve=null,pe=null,ie=!1,ae=!1,we=0,de=0,M=3200,it=new Float32Array(M*3),K=new Float32Array(M*3),ct=new Float32Array(M*3),bt=new Float32Array(M).fill(-9),ce=new un;ce.setAttribute("position",new Sn(it,3)),ce.setAttribute("color",new Sn(K,3));let xe=new ds(ce,new $i({size:9.5,map:gt,vertexColors:!0,transparent:!0,blending:wi,depthWrite:!1,toneMapped:!1,fog:!1}));xe.frustumCulled=!1,xe.visible=!1,n.add(xe);let fe=0,ye=0,Re=0,Be=0;function tn(y){let N=Math.atan2(Fn.x,-Fn.z)/Ve,[$,W]=nn(250+Math.random()*40,N+(Math.random()-.5)*30),ut=62+Math.random()*44,Tt=ue.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),yt=Ce($,W,ut);for(let qt=0;qt<190;qt++){let he=Be++%M,Oe=Math.random()*6.283,Ee=Math.random()*2-1,ge=(26+(qt%3===0?9:0))*(.8+Math.random()*.3),Yt=Math.sqrt(1-Ee*Ee);it.set([yt.x,yt.y,yt.z],he*3),ct.set([Math.cos(Oe)*Yt*ge,Ee*ge,Math.sin(Oe)*Yt*ge],he*3),K.set([Tt.r*1.5+.08,Tt.g*1.5+.08,Tt.b*1.5+.08],he*3),bt[he]=y}}let Pe=90,$e=new Float32Array(Pe*3).fill(-999),xn=new Float32Array(Pe*3),_n=new Float32Array(Pe*3),hn=new un;hn.setAttribute("position",new Sn($e,3)),hn.setAttribute("color",new Sn(_n,3));let Rn=new ds(hn,new $i({size:3.4,vertexColors:!0,fog:!1}));Rn.frustumCulled=!1,Rn.visible=!1,n.add(Rn);let Le=!1;function Wn(y){Le=Rn.visible=!0;for(let B=0;B<Pe;B++){$e.set([y.x+(Math.random()-.5)*16,y.y+(Math.random()-.5)*14,y.z+(Math.random()-.5)*16],B*3),xn.set([(Math.random()-.5)*26,Math.random()*16-3,(Math.random()-.5)*26],B*3);let N=ue.set(["#6f8f45","#4d6e33","#8fa85a","#7a5a38"][B%4]);_n.set([N.r,N.g,N.b],B*3)}hn.attributes.color.needsUpdate=!0}let on=Ce(0,-62,31),fi=Ce(0,105,15),Qe=on.clone(),Fn=fi.clone(),Xn=new at,Zn=new at,je=0,vn=0,hi=0,dn=40,An=1,Jn=null,rr=0,ra=1,is=0,Bs=0,ou=new at;function au(y){let B=1-Math.exp(-y*2.6);An+=((Gi&&!Ze?bc():Xt&&Jr?ie?1.04:Ze?1.2:1.24:!Xt&&l&&!ie?Wt.length?1.2:1.3:!Xt&&Wt.length&&!ie?1.16:1)-An)*B,Jn+=(rr-Jn)*B,s.fov=Math.min(104,dn*An),s.setViewOffset(je,vn,0,Jn*vn,je,vn),s.updateProjectionMatrix(),xe.material.size=3.9/Math.tan(s.fov*Ve/2)}let Jr=!1,Ze=null,or=420,zs=new Float32Array(or*3).fill(-999),oa=new Float32Array(or*3),$r=new Float32Array(or*3),aa=new Float32Array(or).fill(-9),Kr=new un;Kr.setAttribute("position",new Sn(zs,3)),Kr.setAttribute("color",new Sn($r,3));let ss=new ds(Kr,new $i({size:4,map:gt,vertexColors:!0,transparent:!0,blending:wi,depthWrite:!1,toneMapped:!1,fog:!1}));ss.frustumCulled=!1,ss.renderOrder=9,ss.visible=!1,n.add(ss);let Bd=0,la=0;function zd(y,B,N,$){if(B<1&&B*Xt.pts.length<(Xt.at||1e9)){la+=$*230;let W=new at;for(;la>=1;){la--;let ut=Bd++%or,Tt=Math.min(B,Math.random()*(ut%2?.7:.14)/Xt.secs),yt=.8+Tt*6;jt.getPoint(Math.max(0,B-Tt),W),!(fn.low&&!fn.back&&!Ze&&W.distanceTo(Qe)<26)&&(zs.set([W.x+(Math.random()-.5)*yt,W.y+(Math.random()-.5)*yt,W.z+(Math.random()-.5)*yt],ut*3),oa.set([(Math.random()-.5)*5,4+Math.random()*9,(Math.random()-.5)*5],ut*3),$r.set([1,.42+Math.random()*.3,.06],ut*3),aa[ut]=N)}}for(let W=0;W<or;W++){let ut=N-aa[W],Tt=W*3;if(ut>.85||ut<-.05){zs[Tt+1]=-999;continue}zs[Tt]+=oa[Tt]*$,zs[Tt+1]+=oa[Tt+1]*$,zs[Tt+2]+=oa[Tt+2]*$,$r[Tt]*=Math.exp(-$*2.2),$r[Tt+1]*=Math.exp(-$*4.6),$r[Tt+2]*=Math.exp(-$*7)}ss.material.size=cn(y.distanceTo(s.position)*.055,3.5,14),Kr.attributes.position.needsUpdate=Kr.attributes.color.needsUpdate=!0}let lu=[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]],cu=[[.3,1,"#ffc22e"],[.7,.8,"#ff2a08",1],[1.5,.32,"#ff2200",1]];function hu(y){Qt.forEach(B=>{n.remove(B),B.geometry.dispose()}),Qt=[];for(let[B,N,$,W]of Xt.hot?[...cu,...Xt.at?lu:[]]:lu){let ut=B*y,Tt=new Ue(new Zs(ve,160,ut,7),new Ke({color:$,transparent:N<1,opacity:N,depthWrite:N===1,blending:N<1&&!W?wi:Ps,toneMapped:!1,fog:!1}));W?Tt.renderOrder=B>1?6:7:Xt.hot&&(Tt.renderOrder=8),Tt.geometry.setDrawRange(0,0),Tt.userData.after=Xt.hot&&!cu.some(yt=>yt[2]===$),B>1&&(Tt.userData.wide=N),Qt.push(Tt),n.add(Tt)}}let uu=4.4,kd=2.6,fu=y=>!!y&&y.call==="over"&&y.pts.length>20,du=Math.max(0,...t.seats.map(y=>y?(y[3]-29.6)*1.9:0));function Gd(){let y=Xt.pts.filter((ge,Yt)=>Yt%8===0||Yt===Xt.pts.length-1).map(ge=>Ce(...ge)),B=y.at(-1),N=B.x<=0?1:-1,[$,W]=nn((N<0?p[0]:p.at(-1)).r,45*N),ut=Ce($,W),Tt=Ce(B.x/2,-B.z/2),yt=ut.clone().sub(Tt).setY(0).normalize().multiplyScalar(.45).addScaledVector(ut.clone().normalize(),.55).normalize(),qt=new at,he=dn*(ie?1.04:1.2)*Ve/2,Oe=Math.atan(Math.tan(he)*je/vn),Ee=null;for(let ge=26;ge<=170;ge+=8){qt.copy(ut).addScaledVector(yt,ge),qt.y=33+ge*.235+du;let Yt=[...y,...ie?[]:[Ce(0,-40)]].map(Tn=>Math.atan2((Tn.x-qt.x)*yt.z-(Tn.z-qt.z)*yt.x,-(Tn.x-qt.x)*yt.x-(Tn.z-qt.z)*yt.z)),_e=y.map(Tn=>Math.atan2(Tn.y-qt.y,Math.hypot(Tn.x-qt.x,Tn.z-qt.z))),Gt=Math.min(...Yt),re=Math.max(...Yt),Ot=Math.min(..._e),Me=Math.max(..._e),De=(Gt+re)/2,an=(Ot+Me)/2,On=new at(-yt.x*Math.cos(De)+yt.z*Math.sin(De),0,-yt.z*Math.cos(De)-yt.x*Math.sin(De));if(Ee={E:qt.clone(),A:qt.clone().addScaledVector(On,150).setY(qt.y+Math.tan(an)*150),mid:Tt},(re-Gt)/2<Oe*.88&&(Me-Ot)/2<he*.74)break}return Ee}let Gi=null,ca=null,pu=!1;function mu(y){if(y!==pu){if(pu=y,!ca){ca=[];let B=new xi;for(let N of n.children)N.isLight||N.isSprite||N.isPoints||N===Y||N===Z||N===Bt||N===ee||(B.setFromObject(N),!B.isEmpty()&&B.min.z>2.5&&B.max.y>.8&&B.min.z<140&&ca.push(N))}for(let B of ca)y?(B.userData.was=B.visible,B.visible=!1):B.visible=B.userData.was}}let bc=()=>ie?.74:1.7,gu=(y,B)=>Math.atan2(y,B)/Ve;function Vd(){let y=Xt.pts.length,B=Xt.cut<1/0?y-1:Xt.hit??y-1,N=Xt.pts.filter((ge,Yt)=>Yt%8===0||Yt===B||Yt===y-1).map(ge=>Ce(...ge)),[$,W]=Xt.pts[B],ut=cn(gu($,W),-60,60),Tt=ut===0?-14:-Math.sign(ut)*16,yt=(ut*.62+Tt)*Ve,qt=[...N,Ce(0,-1.5,0),Ce(...nn(46,ut*.5),0)],he=dn*bc()*Ve/2,Oe=Math.atan(Math.tan(he)*je/vn),Ee=null;for(let ge=17;ge<=260;ge+=3+ge*.03){let Yt=9+Math.min(ge,100)*.5,_e=Ce(-Math.sin(yt)*ge,-Math.cos(yt)*ge,Yt),Gt=qt.map($n=>$n.clone().sub(_e)),re=0,Ot=0,Me,De=!1,an=gu(Gt.reduce(($n,Ii)=>$n+Ii.x/Ii.length(),0),-Gt.reduce(($n,Ii)=>$n+Ii.z/Ii.length(),0))*Ve,On=$n=>{let Ii=Math.atan2($n.x,-$n.z)-an;return Math.atan2(Math.sin(Ii),Math.cos(Ii))},Tn=Gt.map(On),rs=Gt.map($n=>Math.atan2($n.y,Math.hypot($n.x,$n.z)));re=an+(Math.min(...Tn)+Math.max(...Tn))/2,Ot=(Math.min(...rs)+Math.max(...rs))/2,Me=new at(Math.sin(re)*Math.cos(Ot),Math.sin(Ot),-Math.cos(re)*Math.cos(Ot));let vi=new at(Math.cos(re),0,Math.sin(re)),Xd=vi.clone().cross(Me),Tc=0,wc=0;for(let $n of Gt){let Ii=Math.max(1,$n.dot(Me));Tc=Math.max(Tc,Math.abs($n.dot(vi))/Ii),wc=Math.max(wc,Math.abs($n.dot(Xd))/Ii)}if(De=Tc<Math.tan(Oe)*.8&&wc<Math.tan(he)*ra*.8,Ee={E:_e,A:_e.clone().addScaledVector(Me,100),k:ge},De)break}return Ee}let Qr=l?0:null;function Hd(){if(Qr===Ze)return;if(Qr==="all")for(let N of xu.splice(0))N.visible=!0;Qr=Ze,At&&At(Ze);for(let N of S)N.visible=!(Ze&&Ze.E.x<0);if(Ze){let N=Ze.A.clone().sub(Ze.E).setY(0).normalize();rt.setFromNormalAndCoplanarPoint(N,Ze.E.clone().addScaledVector(N,125))}else rt.set(new at(0,1,0),1e5);let y=Mt.map(([N,$,W])=>{let ut=!!Ze&&Math.hypot($-Ze.E.x,-W-Ze.E.z)<105;return N.visible=!ut,ut}),B=new qe().makeScale(0,0,0);kt.forEach((N,$)=>Mt.bulbs.setMatrixAt($,y[Mt.findIndex(W=>W[0]===N.parent)]?B:N.matrixWorld)),Mt.bulbs.instanceMatrix.needsUpdate=!0}let ar={from:-19,to:-66,r:232,h:l?74:66},xu=[],_u=y=>{let B=(ar.from+(ar.to-ar.from)*y)*Ve;return{E:Ce(Math.cos(B)*ar.r,80-Math.sin(B)*ar.r,ar.h+du*.7+y*6),A:Ce(0,88-y*14,10)}};function Wd(){if(Qr==="all")return;Qr="all";let y=[0,.2,.4,.6,.8,1].map(_u);At?.all(y);for(let $ of S)$.visible=!1;if(!l){let $=new xi,W=new at,ut=new at;for(let Tt of n.children){if(!Tt.visible||Tt.isInstancedMesh||Tt.isLight||Tt.isSprite||($.setFromObject(Tt),$.isEmpty()))continue;$.getCenter(W),$.getSize(ut);let yt=Math.atan2(W.x,-W.z)/Ve;Math.max(ut.x,ut.z)<80&&$.max.y>24&&Math.hypot(W.x,W.z)>165&&Math.hypot(W.x,W.z)<330&&yt>-32&&yt<75&&(Tt.visible=!1,xu.push(Tt))}}let B=Mt.map(([$,W,ut])=>{let Tt=y.some(yt=>Math.hypot(W-yt.E.x,-ut-yt.E.z)<125);return $.visible=!Tt,Tt}),N=new qe().makeScale(0,0,0);kt.forEach(($,W)=>Mt.bulbs.setMatrixAt(W,B[Mt.findIndex(ut=>ut[0]===$.parent)]?N:$.matrixWorld)),Mt.bulbs.instanceMatrix.needsUpdate=!0}let fn={bags(y){[nn(y,45),[0,y*1.414],nn(y,-45)].forEach(([B,N],$)=>a[$]?.position.copy(Ce(B,N,.12)))},targets:H,fence:Ht,men:Os,runners:tt,crowd(y){for(let B of zt)for(let N of B.m)N.count=Math.round(B.n*y);At?.thin?.(y)},renderer:e,scene:n,camera:s,count:()=>({people:Nt,tris:e.info.render.triangles,calls:e.info.render.calls}),ballAt(){let y=Y.position.clone().project(s);return[(y.x+1)/2,(1-y.y)/2]},size(y,B,N=1,$){(y!==je||B!==vn||N!==hi)&&(e.setPixelRatio(N),e.setSize(y,B,!1),e.shadowMap.needsUpdate=!0),je=y,vn=B,hi=N,s.aspect=y/B;let W=$||{y:0,h:B};Kt=[W.left??0,W.right??1],s.fov=dn=cn(2*Math.atan(Math.tan(23.5*Ve)*(B/y)*(y/B<1?1.35:1.16))/Ve,24,100),ie=y/B<1,ra=W.h/B,rr=(B/2-(W.y+W.h/2))*.92/B,Jn===null&&(Jn=rr),au(0)},play(y,B){if(Xt=y,Qt.forEach(yt=>{n.remove(yt),yt.geometry.dispose()}),Qt=[],nt.value=0,fe=0,ye=0,is=Bs=0,Ze=null,mu(!1),Gi=null,R.value=1,ee.visible=!1,xe.visible=ss.visible=!1,aa.fill(-9),zs.fill(-999),la=0,bt.fill(-9),it.fill(-999),Qe.copy(on),Fn.copy(fi),Y.visible=Z.visible=Bt.visible=!!y,Et=!1,Le=Rn.visible=!1,le.forEach(yt=>{yt.at=-1,yt.tip.rotation.x=0,yt.lit.emissiveIntensity=.32,yt.lit.emissive.set("#fff")}),Dt("CAGE NIGHT",B||"PLAY BALL"),!y||y.pts.length<3){Xt=null;return}let N=Math.max(1,Math.floor(y.pts.length/220)),$=y.pts.filter((yt,qt)=>qt%N===0||qt===y.pts.length-1).map(yt=>Ce(yt[0],yt[1],Math.max(.35,yt[2]))),W=yt=>{let qt=new gs(yt);return qt.getPointAt=(he,Oe)=>qt.getPoint(he,Oe),qt.getTangentAt=(he,Oe)=>qt.getTangent(he,Oe),qt};jt=W($);let ut=[$[0]];pe=[0];for(let yt=1;yt<$.length;yt++)$[yt].distanceTo(ut.at(-1))>.02&&ut.push($[yt]),pe.push(ut.length-1);ae=!0;{let yt=Math.min(8,$.length-1),qt=$[yt],he=Math.hypot(qt.x-$[0].x,qt.z-$[0].z)||.01;de=cn((Math.atan2(qt.y-$[0].y,he)/Ve-34)/16,0,1)}ve=ut.length===$.length||ut.length<4?jt:W(ut),ve===jt&&(pe=null);let Tt=$.findIndex(yt=>Math.hypot(yt.x,yt.z)>28);Tt<0&&(Tt=$.length-1),we=pe?pe[Tt]/pe.at(-1):Tt/$.length,hu(1)},again:y=>fu(y)&&!fn.calm?y.secs+uu:1/0,length:y=>y.secs+(fu(y)&&!fn.calm?uu+y.secs+kd:0),frame(y,B,N=B){let $=cn(N-Re,0,.1);Re=N,mt.value=N%1e3;for(let W of ht)W($);if(Xt&&B>=fn.again(Xt)&&(B-=fn.again(Xt),y=Math.min(1,B/Xt.secs),Ze||(Ze=Gd(),Le=Rn.visible=!1,hu(2.6),aa.fill(-9),xe.visible=!1,bt.fill(-9),fe=99,R.value=.8,is=Bs=0,ie||(An=1.2))),Xt){let W=cn(y,.004,1),ut=jt.getPoint(W),Tt=ut.distanceTo(s.position),yt=!fn.low||fn.back||Ze||fn.calm?0:42*Math.round(160*we*(1-Ci(cn((B-.55)/.8,0,1)))),qt=re=>Math.ceil((pe?pe[Math.round(re*(pe.length-1))]/pe.at(-1):re)*160)*42,he=qt(W),Oe=Xt.hot&&Xt.at?Math.min(he,qt(Math.min(1,Xt.at/Xt.pts.length))):he;Qt.forEach(re=>{re.userData.wide&&(re.material.opacity=re.userData.wide*(fn.low&&!fn.back&&!Ze&&!fn.calm?Ci(cn((B-1.1)/1.2,0,1)):1));let Ot=Math.max(yt,re.userData.after?Oe:0);re.geometry.setDrawRange(Ot,Math.max(0,(re.userData.after?he:Oe)-Ot))}),Y.position.copy(ut),Y.scale.setScalar(cn(Tt*(fn.back&&!Ze?.0088:fn.low&&!Ze?.0085:.0062),fn.low&&!fn.back&&!Ze?.3:.5,Ze?2.3:1.6)),Z.position.copy(ut),Z.scale.setScalar(fn.low&&!fn.back&&!Ze&&Tt<66?Math.max(.6,Tt*.06):cn(Tt*.06,4,15));let Ee=Xt.cut<1/0&&W*Xt.pts.length>Xt.cut;Bt.visible=!Ee&&ut.y>.5,Bt.position.set(ut.x,.12,ut.z),Bt.scale.setScalar(1+ut.y*.012),Xt.hot&&(ss.visible=B<Xt.secs+1.2,ss.visible&&zd(ut,y,B,$));for(let re of Ze?[]:Xt.marks||[])if(W*Xt.pts.length>re.i){let Ot=le.find(De=>De.id===re.id);if(!Ot)continue;Ot.at<0&&(Ot.at=B,nt.value=Math.max(nt.value,.7));let Me=B-Ot.at;Ot.lit.emissive.set("#ffc24a"),Ot.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(Me*14))*Math.exp(-Me*1.2),Ot.ramp||(Ot.tip.rotation.x=-.85*(1-Math.exp(-Me*5)*Math.cos(Me*9)))}let ge=Ci(Math.min(1,W*1.25)),Yt=Xt.call==="over"?1:.8;if(Xn.copy(on).lerp(Ce(ut.x*.3,-ut.z*.24-40,20+ut.y*.07),ge*Yt),Zn.copy(fi).lerp(ut,(ie?.3:.42)*ge),Zn.x=ut.x*(ie?.28:.72)*ge,Xt.call==="over"&&y>=1){let re=Ci(cn((B-Xt.secs)/1.6,0,1));Xn.lerp(Ce(ut.x*.16,-57,24),re),Zn.lerp(Ce(ut.x*(ie?.55:.62),130,ie?24:36),re)}if(y>=1){let re=Xt.call==="over"?0:Ci(cn((B-Xt.secs)/3,0,1));Xn.lerp(Ce(ut.x*.12,-52,26),re*.7),Zn.lerp(fi,re*.55),ee.visible=Xt.call!=="over"||ut.y<1,ee.position.set(ut.x,Math.max(.2,ut.y-.3),ut.z),ee.scale.setScalar(1+.25*Math.sin(B*5))}if(Xt.ump&&!Ze){let re=Ci(cn((B-Xt.ump.at+1.5)/1.1,0,1))*(1-Ci(cn((B-Xt.ump.at-1.9)/1.2,0,1))),[Ot,Me]=nn(xt,45);Xn.lerp(l?Ce(Ot*.2,Me*.2-15,14):Ce(Ot*(ie?.7:.52),Me*.2-26,15),re),Zn.lerp(Ce(Ot,Me,4),re)}if(fn.back&&!Ze)Gi||=Vd(),ae&&(ae=!1,Qe.copy(Gi.E),Fn.copy(Gi.A),An=bc()),Xn.copy(Gi.E),Zn.copy(Gi.A),is=Bs=0;else if(fn.low&&!fn.back&&!Ze&&!fn.calm){let re=Ci(cn((B-.35+.15*de)/(1.5-.7*de),0,1)),Ot=Ce(-.6+ut.x*.1*re,2.6-(18+5*de)*re,5.1+(15+15*de)*re),Me=Ce(ut.x*(.5+.1*re),70+30*re,6+Math.min(14,ut.y*.35)),De=Xt.ump?1-Ci(cn((B-Xt.ump.at+1.5)/1.1,0,1)):Xt.call==="over"?1-Ci(cn((B-Xt.secs+.8)/1.4,0,1)):1;ae&&(ae=!1,Qe.copy(Ot),Fn.copy(Me),is=Bs=0),Xn.lerp(Ot,De),Zn.lerp(Me,De)}if(Ze?(Qe.copy(Ze.E).lerp(Ze.mid,.05*Ci(cn(B/(Xt.secs+2),0,1))),Qe.y=Ze.E.y,Fn.copy(Ze.A)):(Qe.lerp(Xn,1-Math.exp(-$*3.2)),Fn.lerp(Zn,1-Math.exp(-$*4))),fn.low&&!fn.back&&!Ze&&!fn.calm)for(let re of k)re&&Math.hypot(re.g.position.x-Qe.x,re.g.position.z-Qe.z)<11&&Qe.y<13&&(re.g.visible=!1);let _e=Xt.call==="over",Gt=y>=1;if(Jr=!!Ze||!Gt&&!fn.calm&&B>0,_e&&Gt&&!fn.calm&&!Ze&&(R.value=Math.max(.28,R.value-$*.9)),nt.value=_e&&Ee&&!fn.calm?Math.min(1,nt.value+$*1.6):Math.max(0,nt.value-$*.2),Xt.leaf>=0&&!Le&&W*Xt.pts.length>Xt.leaf&&Wn(ut),Rn.visible){for(let re=0;re<Pe;re++){for(let Ot of[0,2])xn[re*3+Ot]*=Math.exp(-$*1.8),$e[re*3+Ot]+=(xn[re*3+Ot]+Math.sin(N*5+re)*3)*$;xn[re*3+1]=Math.max(-13,xn[re*3+1]-30*$),$e[re*3+1]=Math.max(.2,$e[re*3+1]+xn[re*3+1]*$)}hn.attributes.position.needsUpdate=!0}_e&&Ee&&!Et&&(Et=!0,Dt("WAY BACK","GONE!")),_e&&Gt&&!fn.calm&&!Ze&&(xe.visible=!0,(B>ye||!fe)&&(fe<18&&tn(B),fe++,ye=B+(fe<5?.1:.22)+Math.random()*.18))}else Wt.length?(Jr=!1,Qe.set(Math.sin(N*.12)*7,(c||h||f||u?47:l?54:37)+Math.sin(N*.09)*2,c||h||f||u?106:l?124:76),Fn.copy(Ce(0,l?66:70,5))):(Jr=!1,Qe.set(Math.sin(N*.12)*16,31+Math.sin(N*.09)*3,62),Fn.copy(fi));if(xe.visible){for(let W=0;W<M;W++){let ut=B-bt[W];if(ut>2.2||ut<-.05){it[W*3+1]=-999;continue}let Tt=Math.exp(-$*1.5);for(let qt=0;qt<3;qt++)ct[W*3+qt]*=Tt,it[W*3+qt]+=ct[W*3+qt]*$;ct[W*3+1]-=9*$;let yt=Math.exp(-$*(ut>1.2?2.6:.35));K[W*3]*=yt,K[W*3+1]*=yt,K[W*3+2]*=yt}ce.attributes.position.needsUpdate=ce.attributes.color.needsUpdate=!0}Wt.length&&z(Xt?Math.min(B,Xt.secs):0,N),au($),mu(!!Gi&&!Ze);for(let W of zt[1].m)W.visible=!!Ze;Hd();{let W=Gt=>Math.hypot(Gt.x-Qe.x,Gt.z-Qe.z),ut=Gt=>Math.atan2(Gt.y-Qe.y,W(Gt)),Tt=Gt=>Math.atan2(Gt.x-Qe.x,Qe.z-Gt.z),yt=s.fov*Ve/2,qt=Math.atan(Math.tan(yt)*je/vn),he=0,Oe=0,Ee=fn.low&&!fn.back&&!Ze&&Xt&&Y.position.distanceTo(Qe)<34;if(Xt&&!Ee&&!(Gi&&!Ze)){let Gt=Y.position,re=ut(Gt)-ut(Fn),Ot=Tt(Gt)-Tt(Fn),Me=yt*ra*(Ze?.86:.7),De=qt*(Ze?.9:ie?.6:.72);he=cn(0,re-Me,re+Me),Oe=Ot>De?Ot-De:Ot<-De?Ot+De:0}let ge=(Gt,re)=>Gt+(re-Gt)*(1-Math.exp(-$*(Math.abs(re)>Math.abs(Gt)?14:Jr?.5:2)));if(is=ge(is,he),Xt&&!Ee&&!(Gi&&!Ze)){let Gt=ut(Y.position)-ut(Fn),re=yt*ra*.74;is=cn(is,Gt-re,Gt+re)}Bs=ge(Bs,Oe);let Yt=ut(Fn)+is,_e=Tt(Fn)+Bs;ou.set(Qe.x+Math.sin(_e)*Math.cos(Yt)*100,Qe.y+Math.sin(Yt)*100,Qe.z-Math.cos(_e)*Math.cos(Yt)*100)}s.position.copy(Qe),s.lookAt(ou),s.updateMatrixWorld();{let W=yt=>(Xn.set(yt,0,0).applyMatrix4(Pt.matrixWorld).project(s).x+1)/2,ut=W(-26)>Kt[0]&&W(26)<Kt[1]||l,Tt=Pt.material.color;Tt.setScalar(cn(Tt.r+(ut?1:-1)*Math.max($,.016)*5,0,1))}e.render(n,s)},tour(y,B=0){let N=cn(B-Re,0,.1);Re=B,mt.value=B%1e3;for(let Tt of ht)Tt(N);Y.visible=Z.visible=Bt.visible=ee.visible=xe.visible=ss.visible=!1,R.value=1,Wd();for(let Tt of zt[1].m)Tt.visible=!0;let $=cn(y,0,1),W=_u($*$*(3-2*$)*.5+$*.5);ie&&W.E.sub(W.A).multiplyScalar(1.08).add(W.A);let ut=W.A.clone().sub(W.E).setY(0).normalize();Qe.copy(W.E),Fn.copy(W.A),rt.setFromNormalAndCoplanarPoint(ut,Qe.clone().addScaledVector(ut,l?60:110)),s.fov=Math.min(84,dn*(ie?1.05:1.12)),s.clearViewOffset(),s.updateProjectionMatrix(),s.position.copy(Qe),s.lookAt(Fn),s.updateMatrixWorld(),Pt.material.color.setScalar(1),e.render(n,s)},stop(){Qt.forEach(y=>y.geometry.dispose()),n.traverse(y=>{y.geometry?.dispose();for(let B of[].concat(y.material||[])){for(let N in B)B[N]?.isTexture&&B[N].dispose();B.dispose()}}),e.dispose()}};return fn}return Kd(d_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
