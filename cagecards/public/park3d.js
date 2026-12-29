var Park3D=(()=>{var yc=Object.defineProperty;var Nd=Object.getOwnPropertyDescriptor;var Ud=Object.getOwnPropertyNames;var Fd=Object.prototype.hasOwnProperty;var Od=(i,t)=>{for(var e in t)yc(i,e,{get:t[e],enumerable:!0})},Bd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ud(t))!Fd.call(i,s)&&s!==e&&yc(i,s,{get:()=>t[s],enumerable:!(n=Nd(t,s))||n.enumerable});return i};var zd=i=>Bd(yc({},"__esModule",{value:!0}),i);var e_={};Od(e_,{stadium:()=>t_});var Zu=0,rh=1,Ju=2;var Go=1,$u=2,kr=3,Rs=0,wn=1,Le=2,qs=0,Cs=1,wi=2,oh=3,ah=4,Ku=5;var Ys=100,Qu=101,ju=102,tf=103,ef=104,nf=200,sf=201,rf=202,of=203,lh=204,ch=205,af=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,ka=0,Ga=1,Va=2,Tr=3,Ha=4,Wa=5,Xa=6,qa=7,hh=0,gf=1,xf=2,Ji=0,uh=1,fh=2,dh=3,Vo=4,ph=5,mh=6,gh=7;var xh=300,ds=301,Is=302,Ho=303,Wo=304,Cn=1e3,Vi=1001,Ya=1002,Nn=1003,vl=1004;var _h=1005;var oi=1006,_f=1007;var Zs=1008;var fi=1009,yh=1010,vh=1011,Gr=1012,Ml=1013,Fi=1014,ci=1015,Oi=1016,Sl=1017,bl=1018,Js=1020,Mh=35902,Sh=35899,bh=1021,Th=1022,Bi=1023,Xi=1026,$i=1027,Tl=1028,wl=1029,Ps=1030,Al=1031;var El=1033,Xo=33776,qo=33777,Yo=33778,Zo=33779,Rl=35840,Cl=35841,Il=35842,Pl=35843,Ll=36196,Dl=37492,Nl=37496,Ul=37488,Fl=37489,Jo=37490,Ol=37491,Bl=37808,zl=37809,kl=37810,Gl=37811,Vl=37812,Hl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,Jl=37819,$l=37820,Kl=37821,Ql=36492,jl=36494,tc=36495,ec=36283,nc=36284,$o=36285,ic=36286;var lo=2300,Za=2301,Ba=2302,Zc=2303,Jc=2400,$c=2401,Kc=2402;var yf=3200;var sc=0,vf=1,zi="",qn="srgb",co="srgb-linear",ho="linear",mn="srgb";var za=7680;var Mf=519,Sf=512,bf=513,Tf=514,wh=515,wf=516,Af=517,Ah=518,Eh=519,Rh=35044,Ko=35048;var Ch="300 es",Si=2e3,wr=2001;function kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gd.Float16Array=Float16Array);function Vd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ef(){let i=uo("canvas");return i.style.display="block",i}var cu={},Ar=null;function fo(...i){let t="THREE."+i.shift();Ar?Ar("log",t,...i):console.log(t,...i)}function Rf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Rf(i);let t="THREE."+i.shift();if(Ar)Ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ve(...i){i=Rf(i);let t="THREE."+i.shift();if(Ar)Ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Hi(...i){let t=i.join(" ");t in cu||(cu[t]=!0,We(...i))}function Cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var If={[ka]:ka,[Va]:Xa,[Ha]:Ha,[Tr]:Wa,[Ga]:Ga,[Xa]:Va,[qa]:qa,[Wa]:Tr},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vc=Math.PI/180,Ja=180/Math.PI;function Ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function Hd(i,t){return(i%t+t)%t}function Mc(i,t,e){return(1-e)*i+e*t}function rc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var fe=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=sn(this.x,t.x,e.x),this.y=sn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=sn(this.x,t,e),this.y=sn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],b=r[o+3];if(f!==b||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*b;m<0&&(u=-u,d=-d,p=-p,b=-b,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),R=Math.sin(y);g=Math.sin(g*y)/R,a=Math.sin(a*y)/R,l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+b*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+b*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=sn(this.x,t.x,e.x),this.y=sn(this.y,t.y,e.y),this.z=sn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=sn(this.x,t,e),this.y=sn(this.y,t,e),this.z=sn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sc.copy(this).projectOnVector(t),this.sub(Sc)}reflect(t){return this.sub(Sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new rt,hu=new Yn,Je=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],b=s[0],m=s[3],g=s[6],y=s[1],R=s[4],M=s[7],D=s[2],E=s[5],x=s[8];return r[0]=o*b+a*y+l*D,r[3]=o*m+a*R+l*E,r[6]=o*g+a*M+l*x,r[1]=c*b+h*y+f*D,r[4]=c*m+h*R+f*E,r[7]=c*g+h*M+f*x,r[2]=u*b+d*y+p*D,r[5]=u*m+d*R+p*E,r[8]=u*g+d*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return t[0]=f*b,t[1]=(s*c-h*n)*b,t[2]=(a*n-s*o)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=d*b,t[7]=(n*l-c*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bc=new Je,uu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mn&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mn&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[co]:{primaries:t,whitePoint:n,transfer:ho,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:n,transfer:mn,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),i}var an=Wd();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,$a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rr===void 0&&(rr=uo("canvas")),rr.width=t.width,rr.height=t.height;let s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xd=0,Er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tc(s[o].image)):r.push(Tc(s[o]))}else r=Tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var qd=0,wc=new rt,ai=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=oi,o=Zs,a=Bi,l=fi,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ls(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){We(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){We(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cn:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cn:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=xh;ai.DEFAULT_ANISOTROPY=1;var bn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=sn(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,M=(d+1)/2,D=(g+1)/2,E=(h+u)/4,x=(f+b)/4,A=(p+m)/4;return R>M&&R>D?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=E/n,r=x/n):M>D?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=A/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=x/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-b)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=sn(this.x,t.x,e.x),this.y=sn(this.y,t.y,e.y),this.z=sn(this.z,t.z,e.z),this.w=sn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=sn(this.x,t,e),this.y=sn(this.y,t,e),this.z=sn(this.z,t,e),this.w=sn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new bn(0,0,t,e),this.scissorTest=!1,this.viewport=new bn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},po=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,b,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,b,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,b=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-b*c,e[9]=-a*l,e[2]=b-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,b=c*f;e[0]=u+b*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=b+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,b=c*f;e[0]=u-b*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=b-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,b=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+b,e[1]=l*f,e[5]=b*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,b=a*c;e[0]=l*h,e[4]=b-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-b*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,b=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+b,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,Zd)}lookAt(t,e,n){let s=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),gs.crossVectors(n,pi),gs.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),gs.crossVectors(n,pi)),gs.normalize(),ra.crossVectors(pi,gs),s[0]=gs.x,s[4]=ra.x,s[8]=pi.x,s[1]=gs.y,s[5]=ra.y,s[9]=pi.y,s[2]=gs.z,s[6]=ra.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],b=n[6],m=n[10],g=n[14],y=n[3],R=n[7],M=n[11],D=n[15],E=s[0],x=s[4],A=s[8],Q=s[12],U=s[1],nt=s[5],mt=s[9],lt=s[13],Rt=s[2],ct=s[6],bt=s[10],xt=s[14],Ht=s[3],tt=s[7],C=s[11],F=s[15];return r[0]=o*E+a*U+l*Rt+c*Ht,r[4]=o*x+a*nt+l*ct+c*tt,r[8]=o*A+a*mt+l*bt+c*C,r[12]=o*Q+a*lt+l*xt+c*F,r[1]=h*E+f*U+u*Rt+d*Ht,r[5]=h*x+f*nt+u*ct+d*tt,r[9]=h*A+f*mt+u*bt+d*C,r[13]=h*Q+f*lt+u*xt+d*F,r[2]=p*E+b*U+m*Rt+g*Ht,r[6]=p*x+b*nt+m*ct+g*tt,r[10]=p*A+b*mt+m*bt+g*C,r[14]=p*Q+b*lt+m*xt+g*F,r[3]=y*E+R*U+M*Rt+D*Ht,r[7]=y*x+R*nt+M*ct+D*tt,r[11]=y*A+R*mt+M*bt+D*C,r[15]=y*Q+R*lt+M*xt+D*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],b=t[7],m=t[11],g=t[15],y=l*d-c*u,R=a*d-c*f,M=a*u-l*f,D=o*d-c*h,E=o*u-l*h,x=o*f-a*h;return e*(b*y-m*R+g*M)-n*(p*y-m*D+g*E)+s*(p*R-b*D+g*x)-r*(p*M-b*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],b=t[13],m=t[14],g=t[15],y=e*a-n*o,R=e*l-s*o,M=e*c-r*o,D=n*l-s*a,E=n*c-r*a,x=s*c-r*l,A=h*b-f*p,Q=h*m-u*p,U=h*g-d*p,nt=f*m-u*b,mt=f*g-d*b,lt=u*g-d*m,Rt=y*lt-R*mt+M*nt+D*U-E*Q+x*A;if(Rt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ct=1/Rt;return t[0]=(a*lt-l*mt+c*nt)*ct,t[1]=(s*mt-n*lt-r*nt)*ct,t[2]=(b*x-m*E+g*D)*ct,t[3]=(u*E-f*x-d*D)*ct,t[4]=(l*U-o*lt-c*Q)*ct,t[5]=(e*lt-s*U+r*Q)*ct,t[6]=(m*M-p*x-g*R)*ct,t[7]=(h*x-u*M+d*R)*ct,t[8]=(o*mt-a*U+c*A)*ct,t[9]=(n*U-e*mt-r*A)*ct,t[10]=(p*E-b*M+g*y)*ct,t[11]=(f*M-h*E-d*y)*ct,t[12]=(a*Q-o*nt-l*A)*ct,t[13]=(e*nt-n*Q+s*A)*ct,t[14]=(b*R-p*D-m*y)*ct,t[15]=(h*D-f*R+u*y)*ct,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,b=o*h,m=o*f,g=a*f,y=l*c,R=l*h,M=l*f,D=n.x,E=n.y,x=n.z;return s[0]=(1-(b+g))*D,s[1]=(d+M)*D,s[2]=(p-R)*D,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(u+g))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(p+R)*x,s[9]=(m-y)*x,s[10]=(1-(u+b))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=or.set(s[0],s[1],s[2]).length(),a=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ii.copy(this);let c=1/o,h=1/a,f=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,e.setFromRotationMatrix(Ii),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Si,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,b;if(l)p=r/(o-r),b=o*r/(o-r);else if(a===Si)p=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===wr)p=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Si,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,b;if(l)p=1/(o-r),b=o/(o-r);else if(a===Si)p=-2/(o-r),b=-(o+r)/(o-r);else if(a===wr)p=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},or=new rt,Ii=new qe,Yd=new rt(0,0,0),Zd=new rt(1,1,1),gs=new rt,ra=new rt,pi=new rt,du=new qe,pu=new Yn,Ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(du,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pu.setFromEuler(this),this.setFromQuaternion(pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jd=0,mu=new rt,ar=new Yn,ns=new qe,oa=new rt,$r=new rt,$d=new rt,Kd=new Yn,gu=new rt(1,0,0),xu=new rt(0,1,0),_u=new rt(0,0,1),yu={type:"added"},Qd={type:"removed"},lr={type:"childadded",child:null},Ac={type:"childremoved",child:null},Ec=!0,Rc=!0,kn=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new Ni,n=new Yn,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Je}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Ec,this.matrixWorldAutoUpdate=Rc,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(gu,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return mu.copy(t).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gu,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oa.copy(t):oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt($r,oa,this.up):ns.lookAt(oa,$r,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(ns),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),lr.child=t,this.dispatchEvent(lr),lr.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc=t}};kn.DEFAULT_UP=new rt(0,1,0);var On=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ze=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,an.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=an.workingColorSpace){return this.r=t,this.g=e,this.b=n,an.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=an.workingColorSpace){if(t=Hd(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Cc(o,r,t+1/3),this.g=Cc(o,r,t),this.b=Cc(o,r,t-1/3)}return an.colorSpaceToWorking(this,s),this}setStyle(t,e=qn){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:We("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);We("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qn){let n=Df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):We("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return an.workingToColorSpace(Qn.copy(this),t),Math.round(sn(Qn.r*255,0,255))*65536+Math.round(sn(Qn.g*255,0,255))*256+Math.round(sn(Qn.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=an.workingColorSpace){an.workingToColorSpace(Qn.copy(this),e);let n=Qn.r,s=Qn.g,r=Qn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=an.workingColorSpace){return an.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t=qn){an.workingToColorSpace(Qn.copy(this),t);let e=Qn.r,n=Qn.g,s=Qn.b;return t!==qn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Fs),Pi.s===0&&(Pi.h=Fs.h),Fs.s===0&&(Fs.h=Pi.h);let n=Mc(Pi.h,Fs.h,e),s=Mc(Pi.s,Fs.s,e),r=Mc(Pi.l,Fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new ze;ze.NAMES=Df;var Cr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},go=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Li=new rt,is=new rt,Ic=new rt,ss=new rt,cr=new rt,hr=new rt,vu=new rt,Pc=new rt,Lc=new rt,Dc=new rt,Nc=new bn,Uc=new bn,Fc=new bn,Ir=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Li.subVectors(s,e),is.subVectors(n,e),Ic.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(is),l=Li.dot(Ic),c=is.dot(is),h=is.dot(Ic),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Nc.setScalar(0),Uc.setScalar(0),Fc.setScalar(0),Nc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,n),Fc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nc,r.x),o.addScaledVector(Uc,r.y),o.addScaledVector(Fc,r.z),o}static isFrontFacing(t,e,n,s){return Li.subVectors(n,e),is.subVectors(t,e),Li.cross(is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Li.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),hr.subVectors(r,n),Pc.subVectors(t,n);let l=cr.dot(Pc),c=hr.dot(Pc);if(l<=0&&c<=0)return e.copy(n);Lc.subVectors(t,s);let h=cr.dot(Lc),f=hr.dot(Lc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(cr,o);Dc.subVectors(t,r);let d=cr.dot(Dc),p=hr.dot(Dc);if(p>=0&&d<=p)return e.copy(r);let b=d*c-l*p;if(b<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(hr,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return vu.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(vu,a);let g=1/(m+b+u);return o=b*g,a=u*g,e.copy(n).addScaledVector(cr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Kr),la.subVectors(this.max,Kr),ur.subVectors(t.a,Kr),fr.subVectors(t.b,Kr),dr.subVectors(t.c,Kr),!Oc(tp,ur,fr,dr,la)))return!1;xs.subVectors(fr,ur),_s.subVectors(dr,fr),Os.subVectors(ur,dr);let e=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Os.z,Os.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Os.z,0,-Os.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Os.y,Os.x,0];return Oc(e,ur,fr,dr,la)?(ca.crossVectors(xs,_s),e=[ca.x,ca.y,ca.z],Oc(e,ur,fr,dr,la)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Di=new rt,aa=new bi,ur=new rt,fr=new rt,dr=new rt,xs=new rt,_s=new rt,Os=new rt,Kr=new rt,la=new rt,ca=new rt,Bs=new rt,tp=[1,0,0,0,1,0,0,0,1];function Oc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bs.fromArray(i,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zn=new rt,ha=new fe,ep=0,Sn=class extends qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rh,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=t!==void 0?oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix3(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lf(t,this.array)}};var Pr=class extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},np=new bi,Qr=new rt,Bc=new rt,ls=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Bc)),this.expandByPoint(Qr.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ip=0,Mi=new qe,zc=new kn,pr=new rt,mi=new bi,jr=new bi,ki=new rt,ua=new rt,fa=new rt,un=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?Lr:Pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,mi.min),fa.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(fa)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(ua.addVectors(mi.min,jr.min),fa.addVectors(mi.max,jr.max),mi.expandByPoint(ua),mi.expandByPoint(fa)):(mi.expandByPoint(jr.min),mi.expandByPoint(jr.max))}mi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ki));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ki.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(t,c),ki.add(pr)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)a[Q]=new rt,l[Q]=new rt;let h=new rt,f=new rt,u=new rt,d=new fe,p=new fe,b=new fe,m=new rt,g=new rt;function y(Q,U,nt){c[Q]=c[U]=c[nt]=1,h.fromBufferAttribute(n,Q),f.fromBufferAttribute(n,U),u.fromBufferAttribute(n,nt),d.fromBufferAttribute(r,Q),p.fromBufferAttribute(r,U),b.fromBufferAttribute(r,nt),f.sub(h),u.sub(h),p.sub(d),b.sub(d);let mt=1/(p.x*b.y-b.x*p.y);isFinite(mt)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(u,-p.y).multiplyScalar(mt),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-b.x).multiplyScalar(mt),a[Q].add(m),a[U].add(m),a[nt].add(m),l[Q].add(g),l[U].add(g),l[nt].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let Q=0,U=R.length;Q<U;++Q){let nt=R[Q],mt=nt.start,lt=nt.count;for(let Rt=mt,ct=Math.min(t.count,mt+lt);Rt<ct;Rt+=3)y(t.getX(Rt+0),t.getX(Rt+1),t.getX(Rt+2))}let M=new rt,D=new rt,E=new rt,x=new rt;function A(Q){E.fromBufferAttribute(s,Q),x.copy(E);let U=a[Q];M.copy(U),M.sub(E.multiplyScalar(E.dot(U))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),D.crossVectors(x,U);let mt=D.dot(l[Q])<0?-1:1;o.setXYZW(Q,M.x,M.y,M.z,mt)}for(let Q=0,U=n.count;Q<U;++Q)c[Q]&&A(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new rt,r=new rt,o=new rt,a=new rt,l=new rt,c=new rt,h=new rt,f=new rt;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),b=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?d=l[b]*a.data.stride+a.offset:d=l[b]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Sn(u,h,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rh,this.updateRanges=[],this.version=0,this.uuid=Ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ls()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var si=new rt,Dr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?oc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyMatrix4(t),this.setXYZ(e,si.x,si.y,si.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyNormalMatrix(t),this.setXYZ(e,si.x,si.y,si.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.transformDirection(t),this.setXYZ(e,si.x,si.y,si.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lf(t,this.data.array)}},kc=new rt,sp=new rt,rp=new Je,gi=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kc.subVectors(n,e).cross(sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rp.getNormalMatrix(t),s=this.coplanarPoint(kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},op=0,Yi=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=Cs,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=za,this.stencilZFail=za,this.stencilZPass=za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){We(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){We(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vs=class extends Yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mr,to=new rt,gr=new rt,xr=new rt,_r=new fe,eo=new fe,Nf=new qe,da=new rt,no=new rt,pa=new rt,Su=new fe,Gc=new fe,bu=new fe,Gs=class extends kn{constructor(t=new vs){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xo(e,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Dr(n,3,0,!1)),mr.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=mr,this.material=t,this.center=new fe(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Nf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ma(da.set(-.5,-.5,0),xr,o,gr,s,r),ma(no.set(.5,-.5,0),xr,o,gr,s,r),ma(pa.set(.5,.5,0),xr,o,gr,s,r),Su.set(0,0),Gc.set(1,0),bu.set(1,1);let a=t.ray.intersectTriangle(da,no,pa,!1,to);if(a===null&&(ma(no.set(-.5,.5,0),xr,o,gr,s,r),Gc.set(0,1),a=t.ray.intersectTriangle(da,pa,no,!1,to),a===null))return;let l=t.ray.origin.distanceTo(to);l<t.near||l>t.far||e.push({distance:l,point:to.clone(),uv:Ir.getInterpolation(to,da,no,pa,Su,Gc,bu,new fe),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ma(i,t,e,n,s,r){_r.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(eo.x=r*_r.x-s*_r.y,eo.y=s*_r.x+r*_r.y):eo.copy(_r),i.copy(t),i.x+=eo.x,i.y+=eo.y,i.applyMatrix4(Nf)}var os=new rt,Vc=new rt,ga=new rt,xa=new rt,_o=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vc.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),xa.copy(this.origin).sub(Vc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ga),a=xa.dot(this.direction),l=-xa.dot(ga),c=xa.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let b=1/h;f*=b,u*=b,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vc).addScaledVector(ga,u),d}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,b=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,R=n.z-o.z,M=Math.abs(l),D=Math.abs(c),E=Math.abs(h),x,A,Q,U,nt,mt,lt,Rt,ct,bt,xt,Ht;if(M>=D&&M>=E?(Q=l,mt=f,ct=p,Ht=g,l>=0?(x=c,A=h,U=u,nt=d,lt=b,Rt=m,bt=y,xt=R):(x=h,A=c,U=d,nt=u,lt=m,Rt=b,bt=R,xt=y)):D>=E?(Q=c,mt=u,ct=b,Ht=y,c>=0?(x=h,A=l,U=d,nt=f,lt=m,Rt=p,bt=R,xt=g):(x=l,A=h,U=f,nt=d,lt=p,Rt=m,bt=g,xt=R)):(Q=h,mt=d,ct=m,Ht=R,h>=0?(x=l,A=c,U=f,nt=u,lt=p,Rt=b,bt=g,xt=y):(x=c,A=l,U=u,nt=f,lt=b,Rt=p,bt=y,xt=g)),Q===0)return null;let tt=x/Q,C=A/Q,F=1/Q,Y=U-tt*mt,$=nt-C*mt,B=lt-tt*ct,T=Rt-C*ct,I=bt-tt*Ht,w=xt-C*Ht,N=I*T-w*B,V=Y*w-$*I,ht=B*$-T*Y;if(s){if(N<0||V<0||ht<0)return null}else if((N<0||V<0||ht<0)&&(N>0||V>0||ht>0))return null;let at=N+V+ht;if(at===0)return null;let it=F*(N*mt+V*ct+ht*Ht);return(at>0?it<0:it>0)?null:this.at(it/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tu=new qe,zs=new _o,_a=new ls,wu=new rt,ya=new rt,va=new rt,Ma=new rt,Au=new rt,Eu=new rt,Ru=new rt,Sa=new fe,ba=new fe,Ta=new fe,Hc=new bn,wa=new bn,Cu=new rt,Aa=new rt,Fe=class extends kn{constructor(t=new un,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){wa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Hc.fromBufferAttribute(o[c],e),a?wa.addScaledVector(Hc,f):wa.addScaledVector(Hc.sub(n),f))}n.add(wa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(_a.containsPoint(zs.origin)===!1&&(zs.intersectSphere(_a,wu)===null||zs.origin.distanceToSquared(wu)>(t.far-t.near)**2))&&(Tu.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Tu),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),R=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,D=R;M<D;M+=3){let E=a.getX(M),x=a.getX(M+1),A=a.getX(M+2);s=Ea(this,g,t,n,c,h,f,E,x,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let y=a.getX(m),R=a.getX(m+1),M=a.getX(m+2);s=Ea(this,o,t,n,c,h,f,y,R,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),R=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,D=R;M<D;M+=3){let E=M,x=M+1,A=M+2;s=Ea(this,g,t,n,c,h,f,E,x,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let y=m,R=m+1,M=m+2;s=Ea(this,o,t,n,c,h,f,y,R,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ap(i,t,e,n,s,r,o,a){let l;if(t.side===wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Rs,a),l===null)return null;Aa.copy(a),Aa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Aa);return c<e.near||c>e.far?null:{distance:c,point:Aa.clone(),object:i}}function Ea(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ya),i.getVertexAttribute("position",l,va),i.getVertexAttribute("position",c,Ma);let h=ap(i,t,e,n,ya,va,Ma,Cu);if(h){let f=new rt;Ir.getBarycoord(Cu,ya,va,Ma,f),s&&(i.getVertexAttribute("uv",a,Sa),i.getVertexAttribute("uv",l,ba),i.getVertexAttribute("uv",c,Ta),h.uv=new fe().addScaledVector(Sa,f.x).addScaledVector(ba,f.y).addScaledVector(Ta,f.z)),r&&(i.getVertexAttribute("uv1",a,Sa),i.getVertexAttribute("uv1",l,ba),i.getVertexAttribute("uv1",c,Ta),h.uv1=new fe().addScaledVector(Sa,f.x).addScaledVector(ba,f.y).addScaledVector(Ta,f.z)),o&&(i.getVertexAttribute("normal",a,Au),i.getVertexAttribute("normal",l,Eu),i.getVertexAttribute("normal",c,Ru),h.normal=new rt().addScaledVector(Au,f.x).addScaledVector(Eu,f.y).addScaledVector(Ru,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new rt,materialIndex:0};Ir.getNormal(ya,va,Ma,u.normal),h.face=u,h.barycoord=f}return h}var yo=class extends ai{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Nn,h=Nn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nr=class extends Sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new qe,Iu=new qe,Ra=[],Pu=new bi,lp=new qe,io=new Fe,so=new ls,li=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),Pu.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),so.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(so)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),t.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),Iu.multiplyMatrices(n,yr),io.matrixWorld=Iu,io.raycast(t,Ra);for(let o=0,a=Ra.length;o<a;o++){let l=Ra[o];l.instanceId=r,l.object=this,e.push(l)}Ra.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yo(new Float32Array(s*this.count),s,this.count,Tl,ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new ls,cp=new fe(.5,.5),Ca=new rt,Ms=class{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],b=r[9],m=r[10],g=r[11],y=r[12],R=r[13],M=r[14],D=r[15];if(s[0].setComponents(c-o,d-h,g-p,D-y).normalize(),s[1].setComponents(c+o,d+h,g+p,D+y).normalize(),s[2].setComponents(c+a,d+f,g+b,D+R).normalize(),s[3].setComponents(c-a,d-f,g-b,D-R).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,d-u,g-m,D-M).normalize();else if(s[4].setComponents(c-l,d-u,g-m,D-M).normalize(),e===Si)s[5].setComponents(c+l,d+u,g+m,D+M).normalize();else if(e===wr)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=cp.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ca.x=s.normal.x>0?t.max.x:t.min.x,Ca.y=s.normal.y>0?t.max.y:t.min.y,Ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new qe,ja=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zi=class extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Du=new qe,Qc=new _o,Ia=new ls,Pa=new rt,cs=class extends kn{constructor(t=new un,e=new Zi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,t.ray.intersectsSphere(Ia)===!1)return;Du.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(Du);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,b=d;p<b;p++){let m=c.getX(p);Pa.fromBufferAttribute(f,m),Nu(Pa,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,b=d;p<b;p++)Pa.fromBufferAttribute(f,p),Nu(Pa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nu(i,t,e,n,s,r,o){let a=Qc.distanceSqToPoint(i);if(a<e){let l=new rt;Qc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var vo=class extends ai{constructor(t=[],e=ds,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ur=class extends ai{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hs=class extends ai{constructor(t,e,n=Fi,s,r,o,a=Nn,l=Nn,c,h=Xi,f=1){if(h!==Xi&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mo=class extends hs{constructor(t,e=Fi,n=ds,s,r,o=Nn,a=Nn,l,c=Xi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},So=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cn=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2));function p(b,m,g,y,R,M,D,E,x,A,Q){let U=M/x,nt=D/A,mt=M/2,lt=D/2,Rt=E/2,ct=x+1,bt=A+1,xt=0,Ht=0,tt=new rt;for(let C=0;C<bt;C++){let F=C*nt-lt;for(let Y=0;Y<ct;Y++){let $=Y*U-mt;tt[b]=$*y,tt[m]=F*R,tt[g]=Rt,c.push(tt.x,tt.y,tt.z),tt[b]=0,tt[m]=0,tt[g]=E>0?1:-1,h.push(tt.x,tt.y,tt.z),f.push(Y/x),f.push(1-C/A),xt+=1}}for(let C=0;C<A;C++)for(let F=0;F<x;F++){let Y=u+F+ct*C,$=u+F+ct*(C+1),B=u+(F+1)+ct*(C+1),T=u+(F+1)+ct*C;l.push(Y,$,T),l.push($,B,T),Ht+=6}a.addGroup(d,Ht,Q),d+=Ht,u+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ss=class i extends un{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,b=s+1,m=new rt,g=new rt;for(let y=0;y<=p;y++){let R=0,M=0,D=0,E=0;if(y<=n){let Q=y/n,U=Q*Math.PI/2;M=-h-t*Math.cos(U),D=t*Math.sin(U),E=-t*Math.cos(U),R=Q*f}else if(y<=n+r){let Q=(y-n)/r;M=-h+Q*e,D=t,E=0,R=f+Q*u}else{let Q=(y-n-r)/n,U=Q*Math.PI/2;M=h+t*Math.sin(U),D=t*Math.cos(U),E=t*Math.sin(U),R=f+u+Q*f}let x=Math.max(0,Math.min(1,R/d)),A=0;y===0?A=-.5/s:y===p&&(A=.5/s);for(let Q=0;Q<=s;Q++){let U=Q/s,nt=U*Math.PI*2,mt=Math.sin(nt),lt=Math.cos(nt);g.x=-D*lt,g.y=M,g.z=D*mt,a.push(g.x,g.y,g.z),m.set(-D*lt,E,D*mt),m.normalize(),l.push(m.x,m.y,m.z),c.push(U+A,x)}if(y>0){let Q=(y-1)*b;for(let U=0;U<s;U++){let nt=Q+U,mt=Q+U+1,lt=y*b+U,Rt=y*b+U+1;o.push(nt,mt,lt),o.push(mt,Rt,lt)}}}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},us=class i extends un{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new rt,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ke=class i extends un{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,b=[],m=n/2,g=0;y(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(d,2));function y(){let M=new rt,D=new rt,E=0,x=(e-t)/n;for(let A=0;A<=r;A++){let Q=[],U=A/r,nt=U*(e-t)+t;for(let mt=0;mt<=s;mt++){let lt=mt/s,Rt=lt*l+a,ct=Math.sin(Rt),bt=Math.cos(Rt);D.x=nt*ct,D.y=-U*n+m,D.z=nt*bt,f.push(D.x,D.y,D.z),M.set(ct,x,bt).normalize(),u.push(M.x,M.y,M.z),d.push(lt,1-U),Q.push(p++)}b.push(Q)}for(let A=0;A<s;A++)for(let Q=0;Q<r;Q++){let U=b[Q][A],nt=b[Q+1][A],mt=b[Q+1][A+1],lt=b[Q][A+1];(t>0||Q!==0)&&(h.push(U,nt,lt),E+=3),(e>0||Q!==r-1)&&(h.push(nt,mt,lt),E+=3)}c.addGroup(g,E,0),g+=E}function R(M){let D=p,E=new fe,x=new rt,A=0,Q=M===!0?t:e,U=M===!0?1:-1;for(let mt=1;mt<=s;mt++)f.push(0,m*U,0),u.push(0,U,0),d.push(.5,.5),p++;let nt=p;for(let mt=0;mt<=s;mt++){let Rt=mt/s*l+a,ct=Math.cos(Rt),bt=Math.sin(Rt);x.x=Q*bt,x.y=m*U,x.z=Q*ct,f.push(x.x,x.y,x.z),u.push(0,U,0),E.x=ct*.5+.5,E.y=bt*.5*U+.5,d.push(E.x,E.y),p++}for(let mt=0;mt<s;mt++){let lt=D+mt,Rt=nt+mt;M===!0?h.push(Rt,Rt+1,lt):h.push(Rt+1,Rt,lt),A+=3}c.addGroup(g,A,M===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vs=class i extends ke{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bo=class i extends un{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let R=new rt,M=new rt,D=new rt;for(let E=0;E<e.length;E+=3)d(e[E+0],R),d(e[E+1],M),d(e[E+2],D),l(R,M,D,y)}function l(y,R,M,D){let E=D+1,x=[];for(let A=0;A<=E;A++){x[A]=[];let Q=y.clone().lerp(M,A/E),U=R.clone().lerp(M,A/E),nt=E-A;for(let mt=0;mt<=nt;mt++)mt===0&&A===E?x[A][mt]=Q:x[A][mt]=Q.clone().lerp(U,mt/nt)}for(let A=0;A<E;A++)for(let Q=0;Q<2*(E-A)-1;Q++){let U=Math.floor(Q/2);Q%2===0?(u(x[A][U+1]),u(x[A+1][U]),u(x[A][U])):(u(x[A][U+1]),u(x[A+1][U+1]),u(x[A+1][U]))}}function c(y){let R=new rt;for(let M=0;M<r.length;M+=3)R.x=r[M+0],R.y=r[M+1],R.z=r[M+2],R.normalize().multiplyScalar(y),r[M+0]=R.x,r[M+1]=R.y,r[M+2]=R.z}function h(){let y=new rt;for(let R=0;R<r.length;R+=3){y.x=r[R+0],y.y=r[R+1],y.z=r[R+2];let M=m(y)/2/Math.PI+.5,D=g(y)/Math.PI+.5;o.push(M,1-D)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let R=o[y+0],M=o[y+2],D=o[y+4],E=Math.max(R,M,D),x=Math.min(R,M,D);E>.9&&x<.1&&(R<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),D<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,R){let M=y*3;R.x=t[M+0],R.y=t[M+1],R.z=t[M+2]}function p(){let y=new rt,R=new rt,M=new rt,D=new rt,E=new fe,x=new fe,A=new fe;for(let Q=0,U=0;Q<r.length;Q+=9,U+=6){y.set(r[Q+0],r[Q+1],r[Q+2]),R.set(r[Q+3],r[Q+4],r[Q+5]),M.set(r[Q+6],r[Q+7],r[Q+8]),E.set(o[U+0],o[U+1]),x.set(o[U+2],o[U+3]),A.set(o[U+4],o[U+5]),D.copy(y).add(R).add(M).divideScalar(3);let nt=m(D);b(E,U+0,y,nt),b(x,U+2,R,nt),b(A,U+4,M,nt)}}function b(y,R,M,D){D<0&&y.x===1&&(o[R]=y.x-1),M.x===0&&M.z===0&&(o[R]=D/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Ui=class i extends bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var _i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new fe:new rt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new rt,s=[],r=[],o=[],a=new rt,l=new qe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new rt)}r[0]=new rt,o[0]=new rt;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(sn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(sn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Fr=class extends _i{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new fe){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tl=class extends Fr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Uu=new rt,Fu=new rt,Wc=new Ih,Xc=new Ih,qc=new Ih,fs=class extends _i{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new rt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Fu.subVectors(s[0],s[1]).add(s[0]),c=Fu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Uu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),Wc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,b,m),Xc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,b,m),qc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Xc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),qc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Wc.calc(l),Xc.calc(l),qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ou(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function hp(i,t){let e=1-i;return e*e*t}function up(i,t){return 2*(1-i)*i*t}function fp(i,t){return i*i*t}function oo(i,t,e,n){return hp(i,t)+up(i,e)+fp(i,n)}function dp(i,t){let e=1-i;return e*e*e*t}function pp(i,t){let e=1-i;return 3*e*e*i*t}function mp(i,t){return 3*(1-i)*i*i*t}function gp(i,t){return i*i*i*t}function ao(i,t,e,n,s){return dp(i,t)+pp(i,e)+mp(i,n)+gp(i,s)}var To=class extends _i{constructor(t=new fe,e=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new fe){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends _i{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y),ao(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends _i{constructor(t=new fe,e=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new fe){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new fe){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends _i{constructor(t=new rt,e=new rt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends _i{constructor(t=new fe,e=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new fe){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends _i{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y),oo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new fe){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Ou(a,l.x,c.x,h.x,f.x),Ou(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new fe().fromArray(s))}return this}},il=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:fs,CubicBezierCurve:To,CubicBezierCurve3:el,EllipseCurve:Fr,LineCurve:wo,LineCurve3:nl,QuadraticBezierCurve:Ao,QuadraticBezierCurve3:Eo,SplineCurve:Ro}),sl=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new il[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new il[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Co=class extends sl{constructor(t){super(),this.type="Path",this.currentPoint=new fe,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wo(this.currentPoint.clone(),new fe(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ao(this.currentPoint.clone(),new fe(t,e),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new To(this.currentPoint.clone(),new fe(t,e),new fe(n,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ro(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Fr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bs=class extends Co{constructor(t){super(t),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Co().fromJSON(s))}return this}};function xp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Uf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Sp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Io(r,o,e,a,l,c,0),o}function Uf(i,t,e,n,s){let r;if(s===Dp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bu(o/n|0,i[o],i[o+1],r);return r&&Or(r,r.next)&&(Lo(r),r=r.next),r}function Hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Or(e,e.next)||Dn(e.prev,e,e.next)===0)){if(Lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Io(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ep(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?yp(i,n,s,r):_p(i)){t.push(l.i,i.i,c.i),Lo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=vp(Hs(i),t),Io(i,t,e,n,s,r,2)):o===2&&Mp(i,t,e,n,s,r):Io(Hs(i),t,e,n,s,r,1);break}}}function _p(i){let t=i.prev,e=i,n=i.next;if(Dn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&ro(s,a,r,l,o,c,p.x,p.y)&&Dn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function yp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Dn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),b=Math.max(a,l,c),m=Math.max(h,f,u),g=jc(d,p,t,e,n),y=jc(b,m,t,e,n),R=i.prevZ,M=i.nextZ;for(;R&&R.z>=g&&M&&M.z<=y;){if(R.x>=d&&R.x<=b&&R.y>=p&&R.y<=m&&R!==s&&R!==o&&ro(a,h,l,f,c,u,R.x,R.y)&&Dn(R.prev,R,R.next)>=0||(R=R.prevZ,M.x>=d&&M.x<=b&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ro(a,h,l,f,c,u,M.x,M.y)&&Dn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;R&&R.z>=g;){if(R.x>=d&&R.x<=b&&R.y>=p&&R.y<=m&&R!==s&&R!==o&&ro(a,h,l,f,c,u,R.x,R.y)&&Dn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=b&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ro(a,h,l,f,c,u,M.x,M.y)&&Dn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function vp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Or(n,s)&&Of(n,e,e.next,s)&&Po(n,s)&&Po(s,n)&&(t.push(n.i,e.i,s.i),Lo(e),Lo(e.next),e=i=s),e=e.next}while(e!==i);return Hs(e)}function Mp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ip(o,a)){let l=Bf(o,a);o=Hs(o,o.next),l=Hs(l,l.next),Io(o,t,e,n,s,r,0),Io(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Sp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Uf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Cp(c))}s.sort(bp);for(let r=0;r<s.length;r++)e=Tp(s[r],e);return e}function bp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Tp(i,t){let e=wp(i,t);if(!e)return t;let n=Bf(e,i);return Hs(n,n.next),Hs(e,e.next)}function wp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Or(i,e))return e;do{if(Or(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ff(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Po(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Ap(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Ap(i,t){return Dn(i.prev,i,t.prev)<0&&Dn(t.next,i,i.next)<0}function Ep(i,t,e,n){let s=i;do s.z===0&&(s.z=jc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rp(s)}function Rp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function jc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ff(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ro(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ff(i,t,e,n,s,r,o,a)}function Ip(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pp(i,t)&&(Po(i,t)&&Po(t,i)&&Lp(i,t)&&(Dn(i.prev,i,t.prev)||Dn(i,t.prev,t))||Or(i,t)&&Dn(i.prev,i,i.next)>0&&Dn(t.prev,t,t.next)>0)}function Dn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Or(i,t){return i.x===t.x&&i.y===t.y}function Of(i,t,e,n){let s=Da(Dn(i,t,e)),r=Da(Dn(i,t,n)),o=Da(Dn(e,n,i)),a=Da(Dn(e,n,t));return!!(s!==r&&o!==a||s===0&&La(i,e,t)||r===0&&La(i,n,t)||o===0&&La(e,i,n)||a===0&&La(e,t,n))}function La(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Da(i){return i>0?1:i<0?-1:0}function Pp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Po(i,t){return Dn(i.prev,i,i.next)<0?Dn(i,t,i.next)>=0&&Dn(i,i.prev,t)>=0:Dn(i,t,i.prev)<0||Dn(i,i.next,t)<0}function Lp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bf(i,t){let e=th(i.i,i.x,i.y),n=th(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bu(i,t,e,n){let s=th(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function th(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var eh=class{static triangulate(t,e,n=2){return xp(t,e,n)}},Wi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zu(t),ku(n,t);let o=t.length;e.forEach(zu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ku(n,e[l]);let a=eh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ku(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Do=class i extends un{constructor(t=new bs([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Np,R,M=!1,D,E,x,A;if(g){R=g.getSpacedPoints(h),M=!0,u=!1;let et=g.isCatmullRomCurve3?g.closed:!1;D=g.computeFrenetFrames(h,et),E=new rt,x=new rt,A=new rt}u||(m=0,d=0,p=0,b=0);let Q=a.extractPoints(c),U=Q.shape,nt=Q.holes;!Wi.isClockWise(U)&&(U=U.reverse());for(let et=0,dt=nt.length;et<dt;et++){let Z=nt[et];Wi.isClockWise(Z)&&(nt[et]=Z.reverse())}function lt(et){let Z=10000000000000001e-36,Nt=et[0];for(let At=1;At<=et.length;At++){let Yt=At%et.length,qt=et[Yt],jt=qt.x-Nt.x,st=qt.y-Nt.y,ft=jt*jt+st*st,L=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Nt.x),Math.abs(Nt.y)),Ot=Z*L*L;if(ft<=Ot){et.splice(Yt,1),At--;continue}Nt=qt}}lt(U),nt.forEach(lt);let Rt=nt.length,ct=U;for(let et=0;et<Rt;et++){let dt=nt[et];U=U.concat(dt)}function bt(et,dt,Z){return dt||Ve("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,Z)}let xt=U.length;function Ht(et,dt,Z){let Nt,At,Yt,qt=et.x-dt.x,jt=et.y-dt.y,st=Z.x-et.x,ft=Z.y-et.y,L=qt*qt+jt*jt,Ot=qt*ft-jt*st;if(Math.abs(Ot)>Number.EPSILON){let Ct=Math.sqrt(L),zt=Math.sqrt(st*st+ft*ft),pt=dt.x-jt/Ct,_t=dt.y+qt/Ct,Gt=Z.x-ft/zt,$t=Z.y+st/zt,P=((Gt-pt)*ft-($t-_t)*st)/(qt*ft-jt*st);Nt=pt+qt*P-et.x,At=_t+jt*P-et.y;let S=Nt*Nt+At*At;if(S<=2)return new fe(Nt,At);Yt=Math.sqrt(S/2)}else{let Ct=!1;qt>Number.EPSILON?st>Number.EPSILON&&(Ct=!0):qt<-Number.EPSILON?st<-Number.EPSILON&&(Ct=!0):Math.sign(jt)===Math.sign(ft)&&(Ct=!0),Ct?(Nt=-jt,At=qt,Yt=Math.sqrt(L)):(Nt=qt,At=jt,Yt=Math.sqrt(L/2))}return new fe(Nt/Yt,At/Yt)}let tt=[];for(let et=0,dt=ct.length,Z=dt-1,Nt=et+1;et<dt;et++,Z++,Nt++)Z===dt&&(Z=0),Nt===dt&&(Nt=0),tt[et]=Ht(ct[et],ct[Z],ct[Nt]);let C=[],F,Y=tt.concat();for(let et=0,dt=Rt;et<dt;et++){let Z=nt[et];F=[];for(let Nt=0,At=Z.length,Yt=At-1,qt=Nt+1;Nt<At;Nt++,Yt++,qt++)Yt===At&&(Yt=0),qt===At&&(qt=0),F[Nt]=Ht(Z[Nt],Z[Yt],Z[qt]);C.push(F),Y=Y.concat(F)}let $;if(m===0)$=Wi.triangulateShape(ct,nt);else{let et=[],dt=[];for(let Z=0;Z<m;Z++){let Nt=Z/m,At=d*Math.cos(Nt*Math.PI/2),Yt=p*Math.sin(Nt*Math.PI/2)+b;for(let qt=0,jt=ct.length;qt<jt;qt++){let st=bt(ct[qt],tt[qt],Yt);V(st.x,st.y,-At),Nt===0&&et.push(st)}for(let qt=0,jt=Rt;qt<jt;qt++){let st=nt[qt];F=C[qt];let ft=[];for(let L=0,Ot=st.length;L<Ot;L++){let Ct=bt(st[L],F[L],Yt);V(Ct.x,Ct.y,-At),Nt===0&&ft.push(Ct)}Nt===0&&dt.push(ft)}}$=Wi.triangulateShape(et,dt)}let B=$.length,T=p+b;for(let et=0;et<xt;et++){let dt=u?bt(U[et],Y[et],T):U[et];M?(x.copy(D.normals[0]).multiplyScalar(dt.x),E.copy(D.binormals[0]).multiplyScalar(dt.y),A.copy(R[0]).add(x).add(E),V(A.x,A.y,A.z)):V(dt.x,dt.y,0)}for(let et=1;et<=h;et++)for(let dt=0;dt<xt;dt++){let Z=u?bt(U[dt],Y[dt],T):U[dt];M?(x.copy(D.normals[et]).multiplyScalar(Z.x),E.copy(D.binormals[et]).multiplyScalar(Z.y),A.copy(R[et]).add(x).add(E),V(A.x,A.y,A.z)):V(Z.x,Z.y,f/h*et)}for(let et=m-1;et>=0;et--){let dt=et/m,Z=d*Math.cos(dt*Math.PI/2),Nt=p*Math.sin(dt*Math.PI/2)+b;for(let At=0,Yt=ct.length;At<Yt;At++){let qt=bt(ct[At],tt[At],Nt);V(qt.x,qt.y,f+Z)}for(let At=0,Yt=nt.length;At<Yt;At++){let qt=nt[At];F=C[At];for(let jt=0,st=qt.length;jt<st;jt++){let ft=bt(qt[jt],F[jt],Nt);M?V(ft.x,ft.y+R[h-1].y,R[h-1].x+Z):V(ft.x,ft.y,f+Z)}}}I(),w();function I(){let et=s.length/3;if(u){let dt=0,Z=xt*dt;for(let Nt=0;Nt<B;Nt++){let At=$[Nt];ht(At[2]+Z,At[1]+Z,At[0]+Z)}dt=h+m*2,Z=xt*dt;for(let Nt=0;Nt<B;Nt++){let At=$[Nt];ht(At[0]+Z,At[1]+Z,At[2]+Z)}}else{for(let dt=0;dt<B;dt++){let Z=$[dt];ht(Z[2],Z[1],Z[0])}for(let dt=0;dt<B;dt++){let Z=$[dt];ht(Z[0]+xt*h,Z[1]+xt*h,Z[2]+xt*h)}}n.addGroup(et,s.length/3-et,0)}function w(){let et=s.length/3,dt=0;N(ct,dt),dt+=ct.length;for(let Z=0,Nt=nt.length;Z<Nt;Z++){let At=nt[Z];N(At,dt),dt+=At.length}n.addGroup(et,s.length/3-et,1)}function N(et,dt){let Z=et.length;for(;--Z>=0;){let Nt=Z,At=Z-1;At<0&&(At=et.length-1);for(let Yt=0,qt=h+m*2;Yt<qt;Yt++){let jt=xt*Yt,st=xt*(Yt+1),ft=dt+Nt+jt,L=dt+At+jt,Ot=dt+At+st,Ct=dt+Nt+st;at(ft,L,Ot,Ct)}}}function V(et,dt,Z){l.push(et),l.push(dt),l.push(Z)}function ht(et,dt,Z){it(et),it(dt),it(Z);let Nt=s.length/3,At=y.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);St(At[0]),St(At[1]),St(At[2])}function at(et,dt,Z,Nt){it(et),it(dt),it(Nt),it(dt),it(Z),it(Nt);let At=s.length/3,Yt=y.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);St(Yt[0]),St(Yt[1]),St(Yt[3]),St(Yt[1]),St(Yt[2]),St(Yt[3])}function it(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function St(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Up(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new il[s.type]().fromJSON(s)),new i(n,t.options)}},Np={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new fe(r,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],b=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-f),new fe(u,1-p),new fe(b,1-g)]:[new fe(a,1-l),new fe(h,1-f),new fe(d,1-p),new fe(m,1-g)]}};function Up(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ts=class i extends bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},No=class i extends un{constructor(t=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=sn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new rt,u=new fe,d=new rt,p=new rt,b=new rt,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(p)}for(let y=0;y<=e;y++){let R=n+y*h*s,M=Math.sin(R),D=Math.cos(R);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*M,f.y=t[E].y,f.z=t[E].x*D,o.push(f.x,f.y,f.z),u.x=y/e,u.y=E/(t.length-1),a.push(u.x,u.y);let x=l[3*E+0]*M,A=l[3*E+1],Q=l[3*E+0]*D;c.push(x,A,Q)}}for(let y=0;y<e;y++)for(let R=0;R<t.length-1;R++){let M=R+y*t.length,D=M,E=M+t.length,x=M+t.length+1,A=M+1;r.push(D,E,A),r.push(x,A,E)}this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(a,2)),this.setAttribute("normal",new He(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var In=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let y=g*u-o;for(let R=0;R<c;R++){let M=R*f-r;p.push(M,-y,0),b.push(0,0,1),m.push(R/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let R=y+c*g,M=y+c*(g+1),D=y+1+c*(g+1),E=y+1+c*g;d.push(R,M,E),d.push(M,D,E)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Uo=class i extends un{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new rt,p=new fe;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let b=0;b<s;b++){let m=b*(n+1);for(let g=0;g<n;g++){let y=g+m,R=y,M=y+n+1,D=y+n+2,E=y+1;a.push(R,M,E),a.push(M,D,E)}}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Fo=class i extends un{constructor(t=new bs([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;Wi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Wi.isClockWise(y)===!0&&(p[m]=y.reverse())}let b=Wi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=b.length;m<g;m++){let y=b[m],R=y[0]+f,M=y[1]+f,D=y[2]+f;n.push(R,M,D),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Fp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var vn=class i extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new rt,u=new rt,d=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let y=[],R=g/n,M=o+R*a,D=t*Math.cos(M),E=Math.sqrt(t*t-D*D),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let Q=A/e,U=s+Q*r;f.x=-E*Math.cos(U),f.y=D,f.z=E*Math.sin(U),p.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(Q+x,1-R),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let R=h[g][y+1],M=h[g][y],D=h[g+1][y],E=h[g+1][y+1];(g!==0||o>0)&&d.push(R,M,E),(g!==n-1||l<Math.PI)&&d.push(M,D,E)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ws=class i extends un{constructor(t=new Eo(new rt(-1,-1,0),new rt(-1,1,0),new rt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new rt,l=new rt,c=new fe,h=new rt,f=[],u=[],d=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(d,2));function b(){for(let R=0;R<e;R++)m(R);m(r===!1?e:0),y(),g()}function m(R){h=t.getPointAt(R/e,h);let M=o.normals[R],D=o.binormals[R];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,A=Math.sin(x),Q=-Math.cos(x);l.x=Q*M.x+A*D.x,l.y=Q*M.y+A*D.y,l.z=Q*M.z+A*D.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let R=1;R<=e;R++)for(let M=1;M<=s;M++){let D=(s+1)*(R-1)+(M-1),E=(s+1)*R+(M-1),x=(s+1)*R+M,A=(s+1)*(R-1)+M;p.push(D,E,A),p.push(E,x,A)}}function y(){for(let R=0;R<=e;R++)for(let M=0;M<=s;M++)c.x=R/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new il[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function $s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Gu(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Gu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function jn(i){let t={};for(let e=0;e<i.length;e++){let n=$s(i[e]);for(let s in n)t[s]=n[s]}return t}function Gu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Op(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:an.workingColorSpace}var zf={clone:$s,merge:jn},Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ti=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=Op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},rl=class extends Ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$e=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ol=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},al=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ll=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $c:r=t,a=2*e-n;break;case Kc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:o=t,l=2*n-e;break;case Kc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),b=p*p,m=b*p,g=-u*m+2*u*b-u*p,y=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*p+1,R=(-1-d)*m+(1.5+d)*b+.5*p,M=d*m-d*b;for(let D=0;D!==a;++D)r[D]=g*o[h+D]+y*o[c+D]+R*o[l+D]+M*o[f+D];return r}},cl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},hl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ul=class extends ws{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),b=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*b+o[l+m]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let b=o[c+p],m=o[l+p],g=d*u+p*2,y=f[g],R=f[g+1],M=t*u+p*2,D=h[M],E=h[M+1],x=Gp(n,e,y,D,s);r[p]=kf(x,b,R,E,m)}return r}};function kf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=kf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=kp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var yi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vr(e,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vr(t.times,Array),values:vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Na(t.settings)&&(n.settings={inTangents:vr(t.settings.inTangents,Array),outTangents:vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lo:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break;case Zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Na(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Na(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ve("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Vd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let b=e[f+p];if(b!==e[u+p]||b!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Za;var As=class extends yi{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=lo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}};fl.prototype.ValueTypeName="color";var dl=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="number";var pl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Oo=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends yi{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=lo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="vector";var gl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gf=new gl,xl=class{constructor(t){this.manager=t!==void 0?t:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=class extends kn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Br=class extends Bo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yc=new qe,Wu=new rt,Xu=new rt,_l=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wu),Xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ua=new rt,Fa=new Yn,Gi=new rt,zo=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ua,Fa,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Fa,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ua,Fa,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Fa,Gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ys=new rt,qu=new fe,Yu=new fe,ri=class extends zo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,qu,Yu),e.subVectors(Yu,qu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ko=class extends zo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nh=class extends _l{constructor(){super(new ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Mr=-90,Sr=1,zr=class extends kn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ri(Mr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new ri(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let o=new ri(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let a=new ri(Mr,Sr,t,e);a.layers=this.layers,this.add(a);let l=new ri(Mr,Sr,t,e);l.layers=this.layers,this.add(l);let c=new ri(Mr,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yl=class extends ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",Vp=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",Hp="[^"+Lh.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",Dh),Xp=/(WCOD+)?/.source.replace("WCOD",Hp),qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),Zp=new RegExp("^"+Wp+Xp+qp+Yp+"$"),Jp=["material","materials","bones","map"],Oa=["__proto__","constructor","prototype"],ih=class{constructor(t,e,n){let s=n||An.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},An=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vp,"")}static parseTrackName(t){let e=Zp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oa.includes(n)||Oa.includes(e.objectIndex)||Oa.includes(s)||Oa.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};An.Composite=ih;An.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};An.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};An.prototype.GetterByBindingType=[An.prototype._getValue_direct,An.prototype._getValue_array,An.prototype._getValue_arrayElement,An.prototype._getValue_toArray];An.prototype.SetterByBindingTypeAndVersioning=[[An.prototype._setValue_direct,An.prototype._setValue_direct_setNeedsUpdate,An.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[An.prototype._setValue_array,An.prototype._setValue_array_setNeedsUpdate,An.prototype._setValue_array_setMatrixWorldNeedsUpdate],[An.prototype._setValue_arrayElement,An.prototype._setValue_arrayElement_setNeedsUpdate,An.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[An.prototype._setValue_fromArray,An.prototype._setValue_fromArray_setNeedsUpdate,An.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i_=new Float32Array(1);var sh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Nh(i,t,e,n){let s=$p(n);switch(e){case bh:return i*t;case Tl:return i*t/s.components*s.byteLength;case wl:return i*t/s.components*s.byteLength;case Ps:return i*t*2/s.components*s.byteLength;case Al:return i*t*2/s.components*s.byteLength;case Th:return i*t*3/s.components*s.byteLength;case Bi:return i*t*4/s.components*s.byteLength;case El:return i*t*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Pl:return Math.max(i,16)*Math.max(t,8)/4;case Rl:case Il:return Math.max(i,8)*Math.max(t,8)/2;case Ll:case Dl:case Ul:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nl:case Jo:case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ql:case jl:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $o:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $p(i){switch(i){case fi:case yh:return{byteLength:1,components:1};case Gr:case vh:case Oi:return{byteLength:2,components:1};case Sl:case bl:return{byteLength:2,components:4};case Fi:case Ml:case ci:return{byteLength:4,components:1};case Mh:case Sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function nm(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let b=u[d],m=u[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,b=u.length;p<b;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zm=`#ifdef USE_ANISOTROPY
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
#endif`,Jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,t0=`uniform sampler2D dfgLUT;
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
}`,e0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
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
#endif`,x0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform float backgroundBlurriness;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,en={alphahash_fragment:im,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:om,alphatest_fragment:am,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:hm,batching_pars_vertex:um,batching_vertex:fm,begin_vertex:dm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:xm,clipping_planes_fragment:_m,clipping_planes_pars_fragment:ym,clipping_planes_pars_vertex:vm,clipping_planes_vertex:Mm,color_fragment:Sm,color_pars_fragment:bm,color_pars_vertex:Tm,color_vertex:wm,common:Am,defaultnormal_vertex:Em,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:Im,emissivemap_pars_fragment:Pm,colorspace_fragment:Lm,colorspace_pars_fragment:Dm,envmap_fragment:Nm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:Zm,envmap_vertex:Bm,fog_vertex:zm,fog_pars_vertex:km,fog_fragment:Gm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:qm,lights_pars_begin:Ym,lights_toon_fragment:Jm,lights_toon_pars_fragment:$m,lights_phong_fragment:Km,lights_phong_pars_fragment:Qm,lights_physical_fragment:jm,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:n0,lights_fragment_end:i0,lightprobes_pars_fragment:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:f0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:x0,morphtarget_pars_vertex:_0,morphtarget_vertex:y0,normal_fragment_begin:v0,normal_fragment_maps:M0,normal_pars_fragment:S0,normal_pars_vertex:b0,normal_vertex:T0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:I0,packing:P0,premultiplied_alpha_fragment:L0,project_vertex:D0,dithering_fragment:N0,dithering_pars_fragment:U0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:z0,shadowmap_vertex:k0,shadowmask_pars_fragment:G0,skinbase_vertex:V0,skinning_pars_vertex:H0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:J0,transmission_fragment:$0,transmission_pars_fragment:K0,uv_pars_fragment:Q0,uv_pars_vertex:j0,uv_vertex:tg,worldpos_vertex:eg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:og,cube_frag:ag,depth_vert:lg,depth_frag:cg,distance_vert:hg,distance_frag:ug,equirect_vert:fg,equirect_frag:dg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:xg,meshlambert_vert:_g,meshlambert_frag:yg,meshmatcap_vert:vg,meshmatcap_frag:Mg,meshnormal_vert:Sg,meshnormal_frag:bg,meshphong_vert:Tg,meshphong_frag:wg,meshphysical_vert:Ag,meshphysical_frag:Eg,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Ig,points_frag:Pg,shadow_vert:Lg,shadow_frag:Dg,sprite_vert:Ng,sprite_frag:Ug},ta=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:qs});r.uniforms.tEquirect.value=e;let o=new Fe(s,r),a=e.minFilter;return e.minFilter===Zs&&(e.minFilter=oi),new zr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},cc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zr(1,10,null),this._boxMesh=new Fe(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ds||t.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hc(i,t,e){return new ta(i,{minFilter:Zs,generateMipmaps:t,type:Oi,colorSpace:co,depthBuffer:e})}function Hr(i,t,e){return new Ti({name:i,uniforms:t,vertexShader:en.cube_vert,fragmentShader:e,side:wn,blending:qs,depthTest:!1,depthWrite:!1})}function Vf(i){return Hr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(i){return Hr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fg=256,Wf=256,Og=512,Oh=class{constructor(t){this._cubeMapGenerator=new cc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(rc(6/r),16),Fg),a=Math.min(2*o,Wf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=hc(o,!1,!1),n.texture.minFilter=oi);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Bg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ds||t.mapping===Is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(rc(s),Wf),Og);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Bg(){return Hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Qi={basic:{uniforms:jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:en.meshbasic_vert,fragmentShader:en.meshbasic_frag},lambert:{uniforms:jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:en.meshlambert_vert,fragmentShader:en.meshlambert_frag},phong:{uniforms:jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:en.meshphong_vert,fragmentShader:en.meshphong_frag},standard:{uniforms:jn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag},toon:{uniforms:jn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)}}]),vertexShader:en.meshtoon_vert,fragmentShader:en.meshtoon_frag},matcap:{uniforms:jn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:en.meshmatcap_vert,fragmentShader:en.meshmatcap_frag},points:{uniforms:jn([Ee.points,Ee.fog]),vertexShader:en.points_vert,fragmentShader:en.points_frag},dashed:{uniforms:jn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:en.linedashed_vert,fragmentShader:en.linedashed_frag},depth:{uniforms:jn([Ee.common,Ee.displacementmap]),vertexShader:en.depth_vert,fragmentShader:en.depth_frag},normal:{uniforms:jn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:en.meshnormal_vert,fragmentShader:en.meshnormal_frag},sprite:{uniforms:jn([Ee.sprite,Ee.fog]),vertexShader:en.sprite_vert,fragmentShader:en.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:en.background_vert,fragmentShader:en.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:en.backgroundCube_vert,fragmentShader:en.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:en.cube_vert,fragmentShader:en.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:en.equirect_vert,fragmentShader:en.equirect_frag},distance:{uniforms:jn([Ee.common,Ee.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:en.distance_vert,fragmentShader:en.distance_frag},shadow:{uniforms:jn([Ee.lights,Ee.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:en.shadow_vert,fragmentShader:en.shadow_frag}};Qi.physical={uniforms:jn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag};var ac={r:0,b:0,g:0},zg=new qe,hd=new Je;hd.set(-1,0,0,0,1,0,0,0,1);function kg(i,t,e,n,s,r){let o=new ze(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function b(D){let E=D.isScene===!0?D.background:null;if(E&&E.isTexture){let x=E.mapping;(x===ds||x===Is||x===Ho||x===Wo)&&D.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(D):E=t.get(E)}return E}function m(D){let E=D.background,x=d.get(D);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(D,x));let A=D.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==A){let Q=E.image;if(!(Q&&(E.isCubeTexture===!0?Q.length===6&&Q.includes(void 0)===!1:Q.height>0)))return null;p===null&&(p=new Oh(i)),x.renderTarget=p.fromTexture(E,A,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function g(D){let E=!1,x=b(D);x===null?R(o,a):x&&x.isColor&&(R(x,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(D,E){let x=b(E);x&&x.isCubeTexture?(c===void 0&&(c=new Fe(new cn(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:$s(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,Q,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hd),c.material.toneMapped=an.getTransfer(x.colorSpace)!==mn,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Fe(new In(2,2),new Ti({name:"BackgroundMaterial",uniforms:$s(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=an.getTransfer(x.colorSpace)!==mn,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function R(D,E){D.getRGB(ac,Ph(i)),e.buffers.color.setClear(ac.r,ac.g,ac.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(D,E=1){o.set(D),a=E,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,R(o,a)},render:g,addToRenderList:y,dispose:M}}function Gg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(nt,mt,lt,Rt,ct){let bt=!1,xt=f(nt,Rt,lt,mt);r!==xt&&(r=xt,c(r.object)),bt=d(nt,Rt,lt,ct),bt&&p(nt,Rt,lt,ct),ct!==null&&t.update(ct,i.ELEMENT_ARRAY_BUFFER),(bt||o)&&(o=!1,M(nt,mt,lt,Rt),ct!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ct).buffer))}function l(){return i.createVertexArray()}function c(nt){return i.bindVertexArray(nt)}function h(nt){return i.deleteVertexArray(nt)}function f(nt,mt,lt,Rt){let ct=Rt.wireframe===!0,bt=n[mt.id];bt===void 0&&(bt={},n[mt.id]=bt);let xt=nt.isInstancedMesh===!0?nt.id:0,Ht=bt[xt];Ht===void 0&&(Ht={},bt[xt]=Ht);let tt=Ht[lt.id];tt===void 0&&(tt={},Ht[lt.id]=tt);let C=tt[ct];return C===void 0&&(C=u(l()),tt[ct]=C),C}function u(nt){let mt=[],lt=[],Rt=[];for(let ct=0;ct<e;ct++)mt[ct]=0,lt[ct]=0,Rt[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:mt,enabledAttributes:lt,attributeDivisors:Rt,object:nt,attributes:{},index:null}}function d(nt,mt,lt,Rt){let ct=r.attributes,bt=mt.attributes,xt=0,Ht=lt.getAttributes();for(let tt in Ht)if(Ht[tt].location>=0){let F=ct[tt],Y=bt[tt];if(Y===void 0&&(tt==="instanceMatrix"&&nt.instanceMatrix&&(Y=nt.instanceMatrix),tt==="instanceColor"&&nt.instanceColor&&(Y=nt.instanceColor)),F===void 0||F.attribute!==Y||Y&&F.data!==Y.data)return!0;xt++}return r.attributesNum!==xt||r.index!==Rt}function p(nt,mt,lt,Rt){let ct={},bt=mt.attributes,xt=0,Ht=lt.getAttributes();for(let tt in Ht)if(Ht[tt].location>=0){let F=bt[tt];F===void 0&&(tt==="instanceMatrix"&&nt.instanceMatrix&&(F=nt.instanceMatrix),tt==="instanceColor"&&nt.instanceColor&&(F=nt.instanceColor));let Y={};Y.attribute=F,F&&F.data&&(Y.data=F.data),ct[tt]=Y,xt++}r.attributes=ct,r.attributesNum=xt,r.index=Rt}function b(){let nt=r.newAttributes;for(let mt=0,lt=nt.length;mt<lt;mt++)nt[mt]=0}function m(nt){g(nt,0)}function g(nt,mt){let lt=r.newAttributes,Rt=r.enabledAttributes,ct=r.attributeDivisors;lt[nt]=1,Rt[nt]===0&&(i.enableVertexAttribArray(nt),Rt[nt]=1),ct[nt]!==mt&&(i.vertexAttribDivisor(nt,mt),ct[nt]=mt)}function y(){let nt=r.newAttributes,mt=r.enabledAttributes;for(let lt=0,Rt=mt.length;lt<Rt;lt++)mt[lt]!==nt[lt]&&(i.disableVertexAttribArray(lt),mt[lt]=0)}function R(nt,mt,lt,Rt,ct,bt,xt){xt===!0?i.vertexAttribIPointer(nt,mt,lt,ct,bt):i.vertexAttribPointer(nt,mt,lt,Rt,ct,bt)}function M(nt,mt,lt,Rt){b();let ct=Rt.attributes,bt=lt.getAttributes(),xt=mt.defaultAttributeValues;for(let Ht in bt){let tt=bt[Ht];if(tt.location>=0){let C=ct[Ht];if(C===void 0&&(Ht==="instanceMatrix"&&nt.instanceMatrix&&(C=nt.instanceMatrix),Ht==="instanceColor"&&nt.instanceColor&&(C=nt.instanceColor)),C!==void 0){let F=C.normalized,Y=C.itemSize,$=t.get(C);if($===void 0)continue;let B=$.buffer,T=$.type,I=$.bytesPerElement,w=T===i.INT||T===i.UNSIGNED_INT||C.gpuType===Ml;if(C.isInterleavedBufferAttribute){let N=C.data,V=N.isInterleavedBuffer===!0?N.stride:N.itemSize,ht=C.offset;if(N.isInstancedInterleavedBuffer||N.isInstancedBufferAttribute){for(let at=0;at<tt.locationSize;at++)g(tt.location+at,N.meshPerAttribute);nt.isInstancedMesh!==!0&&Rt._maxInstanceCount===void 0&&(Rt._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let at=0;at<tt.locationSize;at++)m(tt.location+at);i.bindBuffer(i.ARRAY_BUFFER,B);for(let at=0;at<tt.locationSize;at++)R(tt.location+at,Y/tt.locationSize,T,F,V*I,(ht+Y/tt.locationSize*at)*I,w)}else{if(C.isInstancedBufferAttribute){for(let N=0;N<tt.locationSize;N++)g(tt.location+N,C.meshPerAttribute);nt.isInstancedMesh!==!0&&Rt._maxInstanceCount===void 0&&(Rt._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let N=0;N<tt.locationSize;N++)m(tt.location+N);i.bindBuffer(i.ARRAY_BUFFER,B);for(let N=0;N<tt.locationSize;N++)R(tt.location+N,Y/tt.locationSize,T,F,Y*I,Y/tt.locationSize*N*I,w)}}else if(xt!==void 0){let F=xt[Ht];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(tt.location,F);break;case 3:i.vertexAttrib3fv(tt.location,F);break;case 4:i.vertexAttrib4fv(tt.location,F);break;default:i.vertexAttrib1fv(tt.location,F)}}}}y()}function D(){Q();for(let nt in n){let mt=n[nt];for(let lt in mt){let Rt=mt[lt];for(let ct in Rt){let bt=Rt[ct];for(let xt in bt)h(bt[xt].object),delete bt[xt];delete Rt[ct]}}delete n[nt]}}function E(nt){if(n[nt.id]===void 0)return;let mt=n[nt.id];for(let lt in mt){let Rt=mt[lt];for(let ct in Rt){let bt=Rt[ct];for(let xt in bt)h(bt[xt].object),delete bt[xt];delete Rt[ct]}}delete n[nt.id]}function x(nt){for(let mt in n){let lt=n[mt];for(let Rt in lt){let ct=lt[Rt];if(ct[nt.id]===void 0)continue;let bt=ct[nt.id];for(let xt in bt)h(bt[xt].object),delete bt[xt];delete ct[nt.id]}}}function A(nt){for(let mt in n){let lt=n[mt],Rt=nt.isInstancedMesh===!0?nt.id:0,ct=lt[Rt];if(ct!==void 0){for(let bt in ct){let xt=ct[bt];for(let Ht in xt)h(xt[Ht].object),delete xt[Ht];delete ct[bt]}delete lt[Rt],Object.keys(lt).length===0&&delete n[mt]}}}function Q(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:Q,resetDefaultState:U,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function Vg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Hg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Bi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==fi&&x!==ci&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:M,maxSamples:D,samples:E}}function Wg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new gi,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,R=y*4,M=g.clippingState||null;l.value=M,M=h(p,u,R,d);for(let D=0;D!==R;++D)M[D]=e[D];g.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,p!==!0||m===null){let g=d+b*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let R=0,M=d;R!==b;++R,M+=4)o.copy(f[R]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var Xf=256,Xg=3,qg=20,ud=256,fd=16,Yg=3,Zg=new rt,Jg=new ze,uc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(Jg));let m=new zr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xf,rc(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===Is?this._setSize(t.image.length===0?Xf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hc(t,!1,!1),n=Math.log2(t)-Xg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$g(),this._integrationMaterial=Kg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Yg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ud*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function $g(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ud}u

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
	`)}function Kg(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function Qg(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qg}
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
	`)}function jg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ho||d===Wo)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let b=new ta(p.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Ho||d===Wo,b=d===ds||d===Is;if(p||b){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new uc(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||b&&y&&l(y)?(n===null&&(n=new uc(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===Ho?u.mapping=ds:d===Wo&&(u.mapping=Is),u}function l(u){let d=0,p=6;for(let b=0;b<p;b++)u[b]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function t1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hi("WebGLRenderer: "+n+" extension not supported."),s}}}function e1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let b=r.get(p);b&&(t.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)t.update(b[m],i.ARRAY_BUFFER)}function f(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=b!==null?b.count:m.count-1,R=m.count>=65535?Lr:Pr,M=new R(Math.ceil(y/3)*6,1),D=M.array;if(b!==null){let x=b.array;g=b.version;for(let A=0,Q=0;A<y;A+=3){let U=x[A+0],nt=x[A+1],mt=x[A+2];D[Q++]=U,D[Q++]=nt,D[Q++]=nt,D[Q++]=mt,D[Q++]=mt,D[Q++]=U}}else{g=m.version;for(let x=0,A=0;x<y;x+=3){let Q=x+0,U=x+1,nt=x+2;D[A++]=Q,D[A++]=U,D[A++]=U,D[A++]=nt,D[A++]=nt,D[A++]=Q}}M.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,M)}function u(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function n1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let b=0;for(let m=0;m<d;m++)b+=u[m];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function i1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function s1(i,t,e){let n=new WeakMap,s=new bn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let Q=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",Q)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],R=0;d===!0&&(R=1),p===!0&&(R=2),b===!0&&(R=3);let M=a.attributes.position.count*R,D=1;M>t.maxTextureSize&&(D=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*D*4*f),x=new po(E,M,D,f);x.type=ci,x.needsUpdate=!0;let A=R*4;for(let U=0;U<f;U++){let nt=m[U],mt=g[U],lt=y[U],Rt=M*D*4*U;for(let ct=0;ct<nt.count;ct++){let bt=ct*A;d===!0&&(s.fromBufferAttribute(nt,ct),E[Rt+bt+0]=s.x,E[Rt+bt+1]=s.y,E[Rt+bt+2]=s.z,E[Rt+bt+3]=0),p===!0&&(s.fromBufferAttribute(mt,ct),E[Rt+bt+4]=s.x,E[Rt+bt+5]=s.y,E[Rt+bt+6]=s.z,E[Rt+bt+7]=0),b===!0&&(s.fromBufferAttribute(lt,ct),E[Rt+bt+8]=s.x,E[Rt+bt+9]=s.y,E[Rt+bt+10]=s.z,E[Rt+bt+11]=lt.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new fe(M,D)},n.set(a,u),a.addEventListener("dispose",Q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function r1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var o1={[uh]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[Vo]:"ACES_FILMIC_TONE_MAPPING",[mh]:"AGX_TONE_MAPPING",[gh]:"NEUTRAL_TONE_MAPPING",[ph]:"CUSTOM_TONE_MAPPING"};function a1(i,t,e,n,s,r){let o=new xi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new un;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let f=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Fe(h,f),d=new ko(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,y=null,R=[],M=!1,D=performance.now();this.setSize=function(E,x){o.setSize(E,x),a!==null&&a.setSize(E,x),l!==null&&l.setSize(E,x);for(let A=0;A<R.length;A++){let Q=R[A];Q.setSize&&Q.setSize(E,x)}},this.setEffects=function(E){R=E,M=R.length>0&&R[0].isRenderPass===!0;let x=o.width,A=o.height;R.length>0&&a===null&&(a=new xi(x,A,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new xi(x,A,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let Q=s===!0&&R.some(U=>U.needsDepthTexture===!0);Q!==(o.depthTexture!==null)&&(Q===!0&&c===null&&(c=new hs(x,A),r===!0&&(c.format=$i,c.type=Js)),o.dispose(),o.depthTexture=Q?c:null,o.resolveDepthBuffer=Q,o.storeMultisampledDepthBuffer=Q);for(let U=0;U<R.length;U++){let nt=R[U];nt.setSize&&nt.setSize(x,A),Q&&nt.needsDepthTexture===!0&&nt.setDepthTexture&&nt.setDepthTexture(c)}},this.begin=function(E,x){if(m||E.toneMapping===Ji&&R.length===0)return!1;if(y=x,x!==null){let A=x.width,Q=x.height;(o.width!==A||o.height!==Q)&&this.setSize(A,Q)}return M===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Ji,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=g,m=!0;let x=performance.now(),A=(x-D)/1e3;D=x;let Q=o,U=a;for(let nt=0;nt<R.length;nt++){let mt=R[nt];mt.enabled!==!1&&(mt.render(E,U,Q,A),mt.needsSwap!==!1&&(Q=U,U=U===a?l:a))}if(p!==E.outputColorSpace||b!==E.toneMapping){p=E.outputColorSpace,b=E.toneMapping,f.defines={},an.getTransfer(p)===mn&&(f.defines.SRGB_TRANSFER="");let nt=o1[b];nt&&(f.defines[nt]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=Q.texture,E.setRenderTarget(y),E.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var dd=new ai,pd=new hs(1,1),md=new Mo(1),gd=new po,xd=new Qa,_d=new vo,qf=[],Yf=[],Zf=new Float32Array(16),Jf=new Float32Array(9),$f=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qf[s];if(r===void 0&&(r=new Float32Array(s),qf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dc(i,t){let e=Yf[t];e===void 0&&(e=new Int32Array(t),Yf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2fv(this.addr,t),Vn(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Gn(e,t))return;i.uniform3fv(this.addr,t),Vn(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4fv(this.addr,t),Vn(e,t)}}function f1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Vn(e,t)}else{if(Gn(e,n))return;$f.set(n),i.uniformMatrix2fv(this.addr,!1,$f),Vn(e,n)}}function d1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Vn(e,t)}else{if(Gn(e,n))return;Jf.set(n),i.uniformMatrix3fv(this.addr,!1,Jf),Vn(e,n)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Vn(e,t)}else{if(Gn(e,n))return;Zf.set(n),i.uniformMatrix4fv(this.addr,!1,Zf),Vn(e,n)}}function m1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2iv(this.addr,t),Vn(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3iv(this.addr,t),Vn(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4iv(this.addr,t),Vn(e,t)}}function y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2uiv(this.addr,t),Vn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3uiv(this.addr,t),Vn(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4uiv(this.addr,t),Vn(e,t)}}function pc(i){return i.version===0&&(i.compareFunction=Eh,i.needsUpdate=!0),i}function b1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pc(pd):r=dd,e.setTexture2D(t||r,s)}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xd,s)}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pc(md):r=_d,e.setTextureCube(t||r,s)}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gd,s)}function E1(i){switch(i){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return f1;case 35675:return d1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return x1;case 35669:case 35673:return _1;case 5125:return y1;case 36294:return v1;case 36295:return M1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return A1}}function R1(i,t){i.uniform1fv(this.addr,t)}function C1(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function I1(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function P1(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function L1(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D1(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N1(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U1(i,t){i.uniform1iv(this.addr,t)}function F1(i,t){i.uniform2iv(this.addr,t)}function O1(i,t){i.uniform3iv(this.addr,t)}function B1(i,t){i.uniform4iv(this.addr,t)}function z1(i,t){i.uniform1uiv(this.addr,t)}function k1(i,t){i.uniform2uiv(this.addr,t)}function G1(i,t){i.uniform3uiv(this.addr,t)}function V1(i,t){i.uniform4uiv(this.addr,t)}function H1(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=pc(pd):o=dd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function W1(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xd,r[o])}function X1(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=pc(md):o=_d;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function q1(i,t,e){let n=this.cache,s=t.length,r=dc(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gd,r[o])}function Y1(i){switch(i){case 5126:return R1;case 35664:return C1;case 35665:return I1;case 35666:return P1;case 35674:return L1;case 35675:return D1;case 35676:return N1;case 5124:case 35670:return U1;case 35667:case 35671:return F1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return z1;case 36294:return k1;case 36295:return G1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}var Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E1(e.type)}},zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y1(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Kf(i,t){i.seq.push(t),i.map[t.id]=t}function Z1(i,t,e){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),o=Uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kf(e,c===void 0?new Bh(a,i,t):new zh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new kh(a),Kf(e,f)),e=f}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Z1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J1=37297,$1=0;function K1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jf=new Je;function Q1(i){an._getMatrix(jf,an.workingColorSpace,i);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(an.getTransfer(i)){case ho:return[t,"LinearTransferOETF"];case mn:return[t,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function td(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+K1(i.getShaderSource(t),a)}else return r}function j1(i,t){let e=Q1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tx={[uh]:"Linear",[fh]:"Reinhard",[dh]:"Cineon",[Vo]:"ACESFilmic",[mh]:"AgX",[gh]:"Neutral",[ph]:"Custom"};function ex(i,t){let e=tx[t];return e===void 0?(We("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lc=new rt;function nx(){an.getLuminanceCoefficients(lc);let i=lc.x.toFixed(4),t=lc.y.toFixed(4),e=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function sx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function jo(i){return i!==""}function ed(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(i){return i.replace(ox,ax)}function ax(i,t){let e=en[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gh(e)}var lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(lx,cx)}function cx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var hx={[Go]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function ux(i){return hx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fx={[Is]:"ENVMAP_MODE_REFRACTION"};function dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var px={[hh]:"ENVMAP_BLENDING_MULTIPLY",[gf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function mx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":px[i.combine]||"ENVMAP_BLENDING_NONE"}function gx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ux(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dx(e),f=mx(e),u=ix(e),d=sx(r),p=s.createProgram(),b,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jo).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(b=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?en.tonemapping_pars_fragment:"",e.toneMapping!==Ji?ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",en.colorspace_pars_fragment,j1("linearToOutputTexel",e.outputColorSpace),nx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jo).join(`
`)),o=Gh(o),o=ed(o,e),o=nd(o,e),a=Gh(a),a=ed(a,e),a=nd(a,e),o=id(o),a=id(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+b+o,R=g+m+a,M=Qf(s,s.VERTEX_SHADER,y),D=Qf(s,s.FRAGMENT_SHADER,R);s.attachShader(p,M),s.attachShader(p,D),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(U){if(i.debug.checkShaderErrors){let nt=s.getProgramInfoLog(p)||"",mt=s.getShaderInfoLog(M)||"",lt=s.getShaderInfoLog(D)||"",Rt=nt.trim(),ct=mt.trim(),bt=lt.trim(),xt=!0,Ht=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(xt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,D);else{let tt=td(s,M,"vertex"),C=td(s,D,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Rt+`
`+tt+`
`+C)}else Rt!==""?We("WebGLProgram: Program Info Log:",Rt):(ct===""||bt==="")&&(Ht=!1);Ht&&(U.diagnostics={runnable:xt,programLog:Rt,vertexShader:{log:ct,prefix:b},fragmentShader:{log:bt,prefix:m}})}s.deleteShader(M),s.deleteShader(D),x=new Vr(s,p),A=rx(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(p,J1)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=D,this}var xx=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hh(t),e.set(t,n)),n}},Hh=class{constructor(t){this.id=xx++,this.code=t,this.usedTimes=0}};function _x(i){return i===Ps||i===Jo||i===$o}function yx(i,t,e,n,s,r){let o=new mo,a=new Vh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,A,Q,U,nt,mt){let lt=U.fog,Rt=nt.geometry,ct=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,bt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,xt=t.get(x.envMap||ct,bt),Ht=u[x.type],tt=n.precision;x.precision!==null&&(tt=n.getMaxPrecision(x.precision),tt!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",tt,"instead."));let C=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,F=C!==void 0?C.length:0,Y=0;Rt.morphAttributes.position!==void 0&&(Y=1),Rt.morphAttributes.normal!==void 0&&(Y=2),Rt.morphAttributes.color!==void 0&&(Y=3);let $,B,T,I;if(Ht){let Te=Qi[Ht];$=Te.vertexShader,B=Te.fragmentShader}else{$=x.vertexShader,B=x.fragmentShader;let Te=a.getVertexShaderStage(x),Xe=a.getFragmentShaderStage(x);a.update(x,Te,Xe),T=Te.id,I=Xe.id}let w=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),V=nt.isInstancedMesh===!0,ht=nt.isBatchedMesh===!0,at=!!x.map,it=!!x.matcap,St=!!xt,et=St&&xt.isPMREMTexture===!0,dt=!!x.aoMap,Z=!!x.lightMap,Nt=!!x.bumpMap&&x.wireframe===!1,At=!!x.normalMap,Yt=!!x.displacementMap,qt=!!x.emissiveMap,jt=!!x.metalnessMap,st=!!x.roughnessMap,ft=x.anisotropy>0,L=x.clearcoat>0,Ot=x.diffuseRoughness>0,Ct=x.dispersion>0,zt=x.retroreflectivity>0,pt=x.iridescence>0,_t=x.sheen>0,Gt=x.transmission>0,$t=ft&&!!x.anisotropyMap,P=L&&!!x.clearcoatMap,S=L&&!!x.clearcoatNormalMap,W=L&&!!x.clearcoatRoughnessMap,wt=Ot&&!!x.diffuseRoughnessMap,Ut=pt&&!!x.iridescenceMap,re=pt&&!!x.iridescenceThicknessMap,ie=_t&&!!x.sheenColorMap,gt=_t&&!!x.sheenRoughnessMap,Pt=!!x.specularMap,te=!!x.specularColorMap,ae=!!x.specularIntensityMap,H=Gt&&!!x.transmissionMap,Ft=Gt&&!!x.thicknessMap,yt=!!x.gradientMap,Vt=!!x.alphaMap,Wt=x.alphaTest>0,Kt=!!x.alphaHash,Se=!!x.extensions,ne=Ji;x.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Oe=et?xt.isCompressedCubeTexture?xt.image[0].mipmaps:xt.mipmaps:null,Re={shaderID:Ht,shaderType:x.type,shaderName:x.name,vertexShader:$,fragmentShader:B,defines:x.defines,customVertexShaderID:T,customFragmentShaderID:I,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:tt,batching:ht,batchingColor:ht&&nt._colorsTexture!==null,instancing:V,instancingColor:V&&nt.instanceColor!==null,instancingMorph:V&&nt.morphTexture!==null,outputColorSpace:w===null?i.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:an.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:at,matcap:it,envMap:St,envMapMode:St&&xt.mapping,envMapPMREM:et,envMapMaxLod:et?Oe.length-1:null,envMapSize:et?Oe[0].width:null,aoMap:dt,lightMap:Z,bumpMap:Nt,normalMap:At,displacementMap:Yt,emissiveMap:qt,normalMapObjectSpace:At&&x.normalMapType===vf,normalMapTangentSpace:At&&x.normalMapType===sc,packedNormalMap:At&&x.normalMapType===sc&&_x(x.normalMap.format),metalnessMap:jt,roughnessMap:st,anisotropy:ft,anisotropyMap:$t,clearcoat:L,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Ot,diffuseRoughnessMap:wt,dispersion:Ct,retroreflection:zt,iridescence:pt,iridescenceMap:Ut,iridescenceThicknessMap:re,sheen:_t,sheenColorMap:ie,sheenRoughnessMap:gt,specularMap:Pt,specularColorMap:te,specularIntensityMap:ae,transmission:Gt,transmissionMap:H,thicknessMap:Ft,gradientMap:yt,opaque:x.transparent===!1&&x.blending===Cs&&x.alphaToCoverage===!1,alphaMap:Vt,alphaTest:Wt,alphaHash:Kt,combine:x.combine,mapUv:at&&d(x.map.channel),aoMapUv:dt&&d(x.aoMap.channel),lightMapUv:Z&&d(x.lightMap.channel),bumpMapUv:Nt&&d(x.bumpMap.channel),normalMapUv:At&&d(x.normalMap.channel),displacementMapUv:Yt&&d(x.displacementMap.channel),emissiveMapUv:qt&&d(x.emissiveMap.channel),metalnessMapUv:jt&&d(x.metalnessMap.channel),roughnessMapUv:st&&d(x.roughnessMap.channel),anisotropyMapUv:$t&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Ut&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:gt&&d(x.sheenRoughnessMap.channel),specularMapUv:Pt&&d(x.specularMap.channel),specularColorMapUv:te&&d(x.specularColorMap.channel),specularIntensityMapUv:ae&&d(x.specularIntensityMap.channel),transmissionMapUv:H&&d(x.transmissionMap.channel),thicknessMapUv:Ft&&d(x.thicknessMap.channel),alphaMapUv:Vt&&d(x.alphaMap.channel),vertexTangents:!!Rt.attributes.tangent&&(At||ft),vertexNormals:!!Rt.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,pointsUvs:nt.isPoints===!0&&!!Rt.attributes.uv&&(at||Vt),fog:!!lt,useFog:x.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Rt.attributes.normal===void 0&&At===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:N,skinning:nt.isSkinnedMesh===!0,hasPositionAttribute:Rt.attributes.position!==void 0,morphTargets:Rt.morphAttributes.position!==void 0,morphNormals:Rt.morphAttributes.normal!==void 0,morphColors:Rt.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Y,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:mt.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:at&&x.map.isVideoTexture===!0&&an.getTransfer(x.map.colorSpace)===mn,decodeVideoTextureEmissive:qt&&x.emissiveMap.isVideoTexture===!0&&an.getTransfer(x.emissiveMap.colorSpace)===mn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Le,flipSided:x.side===wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Se&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&x.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function b(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let Q in x.defines)A.push(Q),A.push(x.defines[Q]);return x.isRawShaderMaterial===!1&&(m(A,x),g(A,x)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function g(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let A=u[x.type],Q;if(A){let U=Qi[A];Q=zf.clone(U.uniforms)}else Q=x.uniforms;return Q}function R(x,A){let Q=h.get(A);return Q!==void 0?++Q.usedTimes:(Q=new gx(i,A,x,s),c.push(Q),h.set(A,Q)),Q}function M(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function D(x){a.remove(x)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:y,acquireProgram:R,releaseProgram:M,releaseShaderCache:D,programs:c,dispose:E}}function vx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function rd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function od(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,b,m,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=o(u),y.groupOrder=b,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function l(u,d,p,b,m,g,y){y.reversedDepth===!0&&(m=-m);let R=a(u,d,p,b,m,g);p.transmission>0?n.push(R):p.transparent===!0?s.push(R):e.push(R)}function c(u,d,p,b,m,g){let y=a(u,d,p,b,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||Mx),n.length>1&&n.sort(d||rd),s.length>1&&s.sort(d||rd)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Sx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new od,i.set(n,[o])):s>=r.length?(o=new od,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function bx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new ze};break;case"SpotLight":e={position:new rt,direction:new rt,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new ze,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":e={color:new ze,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function Tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wx=0;function Ax(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ex(i){let t=new bx,e=Tx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new rt,r=new qe,o=new qe;function a(c){let h=0,f=0,u=0,d=0,p=0,b=0,m=0,g=0,y=0,R=0,M=0,D=0,E=0,x=0,A=0,Q=0;c.sort(Ax);for(let nt=0,mt=c.length;nt<mt;nt++){let lt=c[nt],Rt=lt.color,ct=lt.intensity,bt=lt.distance,xt=null;if(lt.shadow&&lt.shadow.map&&(lt.shadow.map.texture.format===Ps?xt=lt.shadow.map.texture:xt=lt.shadow.map.depthTexture||lt.shadow.map.texture),lt.isAmbientLight)h+=Rt.r*ct,f+=Rt.g*ct,u+=Rt.b*ct;else if(lt.isSunLight){let Ht=t.get(lt);if(Ht.color.copy(lt.color).multiplyScalar(lt.intensity),lt.castShadow){let tt=lt.shadow,C=e.get(lt);C.shadowIntensity=tt.intensity,C.shadowBias=tt.bias,C.shadowNormalBias=tt.normalBias,C.shadowRadius=tt.radius,C.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[p]=C,n.sunShadowMap[p]=xt;let F=tt.getViewportCount();for(let Y=0;Y<F;Y++)n.sunShadowMatrix[b+Y]=tt.getMatrix(Y),n.sunShadowCascade[b+Y]=tt._cascadeData[Y];b+=F,p++}n.sun[d]=Ht,d++}else if(lt.isDirectionalLight){let Ht=t.get(lt);if(Ht.color.copy(lt.color).multiplyScalar(lt.intensity),lt.castShadow){let tt=lt.shadow,C=e.get(lt);C.shadowIntensity=tt.intensity,C.shadowBias=tt.bias,C.shadowNormalBias=tt.normalBias,C.shadowRadius=tt.radius,C.shadowMapSize=tt.mapSize,n.directionalShadow[m]=C,n.directionalShadowMap[m]=xt,n.directionalShadowMatrix[m]=lt.shadow.matrix,D++}n.directional[m]=Ht,m++}else if(lt.isSpotLight){let Ht=t.get(lt);Ht.position.setFromMatrixPosition(lt.matrixWorld),Ht.color.copy(Rt).multiplyScalar(ct),Ht.distance=bt,Ht.coneCos=Math.cos(lt.angle),Ht.penumbraCos=Math.cos(lt.angle*(1-lt.penumbra)),Ht.decay=lt.decay,n.spot[y]=Ht;let tt=lt.shadow;if(lt.map&&(n.spotLightMap[A]=lt.map,A++,tt.updateMatrices(lt),lt.castShadow&&Q++),n.spotLightMatrix[y]=tt.matrix,lt.castShadow){let C=e.get(lt);C.shadowIntensity=tt.intensity,C.shadowBias=tt.bias,C.shadowNormalBias=tt.normalBias,C.shadowRadius=tt.radius,C.shadowMapSize=tt.mapSize,n.spotShadow[y]=C,n.spotShadowMap[y]=xt,x++}y++}else if(lt.isRectAreaLight){let Ht=t.get(lt);Ht.color.copy(Rt).multiplyScalar(ct),Ht.halfWidth.set(lt.width*.5,0,0),Ht.halfHeight.set(0,lt.height*.5,0),n.rectArea[R]=Ht,R++}else if(lt.isPointLight){let Ht=t.get(lt);if(Ht.color.copy(lt.color).multiplyScalar(lt.intensity),Ht.distance=lt.distance,Ht.decay=lt.decay,lt.castShadow){let tt=lt.shadow,C=e.get(lt);C.shadowIntensity=tt.intensity,C.shadowBias=tt.bias,C.shadowNormalBias=tt.normalBias,C.shadowRadius=tt.radius,C.shadowMapSize=tt.mapSize,C.shadowCameraNear=tt.camera.near,C.shadowCameraFar=tt.camera.far,n.pointShadow[g]=C,n.pointShadowMap[g]=xt,n.pointShadowMatrix[g]=lt.shadow.matrix,E++}n.point[g]=Ht,g++}else if(lt.isHemisphereLight){let Ht=t.get(lt);Ht.skyColor.copy(lt.color).multiplyScalar(ct),Ht.groundColor.copy(lt.groundColor).multiplyScalar(ct),n.hemi[M]=Ht,M++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.sunLength!==d||U.directionalLength!==m||U.pointLength!==g||U.spotLength!==y||U.rectAreaLength!==R||U.hemiLength!==M||U.numSunShadows!==p||U.numDirectionalShadows!==D||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=R,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-Q,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=Q,U.sunLength=d,U.directionalLength=m,U.pointLength=g,U.spotLength=y,U.rectAreaLength=R,U.hemiLength=M,U.numSunShadows=p,U.numDirectionalShadows=D,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=A,n.version=wx++)}function l(c,h){let f=0,u=0,d=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let y=0,R=c.length;y<R;y++){let M=c[y];if(M.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(M.matrixWorld),D.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let D=n.directional[u];D.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),u++}else if(M.isSpotLight){let D=n.spot[p];D.position.setFromMatrixPosition(M.matrixWorld),D.position.applyMatrix4(g),D.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let D=n.rectArea[b];D.position.setFromMatrixPosition(M.matrixWorld),D.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),D.halfWidth.set(M.width*.5,0,0),D.halfHeight.set(0,M.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),b++}else if(M.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(M.matrixWorld),D.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(M.matrixWorld),D.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function ad(i){let t=new Ex(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Rx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ad(i),t.set(s,[a])):r>=o.length?(a=new ad(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`,Px=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],Lx=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],ld=new qe,Qo=new rt,Fh=new rt;function Dx(i,t,e){let n=new Ms,s=new fe,r=new fe,o=new bn,a=new ol,l=new al,c={},h=e.maxTextureSize,f={[Rs]:wn,[wn]:Rs,[Le]:Le},u=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Cx,fragmentShader:Ix}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new un;p.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Fe(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let g=this.type;this.render=function(E,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===$u&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Go);let Q=i.getRenderTarget(),U=i.getActiveCubeFace(),nt=i.getActiveMipmapLevel(),mt=i.state;mt.setBlending(qs),mt.buffers.depth.getReversed()===!0?mt.buffers.color.setClear(0,0,0,0):mt.buffers.color.setClear(1,1,1,1),mt.buffers.depth.setTest(!0),mt.setScissorTest(!1);let lt=g!==this.type;lt&&x.traverse(function(Rt){Rt.material&&(Array.isArray(Rt.material)?Rt.material.forEach(ct=>ct.needsUpdate=!0):Rt.material.needsUpdate=!0)});for(let Rt=0,ct=E.length;Rt<ct;Rt++){let bt=E[Rt],xt=bt.shadow;if(xt===void 0){We("WebGLShadowMap:",bt,"has no shadow.");continue}if(xt.autoUpdate===!1&&xt.needsUpdate===!1)continue;s.copy(xt.mapSize);let Ht=xt.getFrameExtents();s.multiply(Ht),r.copy(xt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ht.x),s.x=r.x*Ht.x,xt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ht.y),s.y=r.y*Ht.y,xt.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(xt.camera._reversedDepth=tt,xt.map===null||lt===!0){if(xt.map!==null&&(xt.map.depthTexture!==null&&(xt.map.depthTexture.dispose(),xt.map.depthTexture=null),xt.map.dispose()),this.type===kr){if(bt.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}xt.map=new xi(s.x,s.y,{format:Ps,type:Oi,minFilter:oi,magFilter:oi,generateMipmaps:!1}),xt.map.texture.name=bt.name+".shadowMap",xt.map.depthTexture=new hs(s.x,s.y,ci),xt.map.depthTexture.name=bt.name+".shadowMapDepth",xt.map.depthTexture.format=Xi,xt.map.depthTexture.compareFunction=null,xt.map.depthTexture.minFilter=Nn,xt.map.depthTexture.magFilter=Nn}else bt.isPointLight?(xt.map=new ta(s.x),xt.map.depthTexture=new Mo(s.x,Fi)):(xt.map=new xi(s.x,s.y),xt.map.depthTexture=new hs(s.x,s.y,Fi)),xt.map.depthTexture.name=bt.name+".shadowMap",xt.map.depthTexture.format=Xi,this.type===Go?(xt.map.depthTexture.compareFunction=tt?Ah:wh,xt.map.depthTexture.minFilter=oi,xt.map.depthTexture.magFilter=oi):(xt.map.depthTexture.compareFunction=null,xt.map.depthTexture.minFilter=Nn,xt.map.depthTexture.magFilter=Nn);xt.camera.updateProjectionMatrix()}xt.map.isWebGLCubeRenderTarget!==!0&&(xt.map.width!==s.x||xt.map.height!==s.y)&&xt.map.setSize(s.x,s.y);let C=xt.map.isWebGLCubeRenderTarget?6:xt.getViewportCount();bt.isPointLight!==!0&&xt.updateMatrices(bt,A);let F=(xt.camera.layers.mask&4294967294)!==0?xt.camera.layers:A.layers;for(let Y=0;Y<C;Y++){let $=xt.getCamera(Y);if(bt.isPointLight){let B=xt.camera,T=xt.matrix,I=bt.distance||B.far;I!==B.far&&(B.far=I,B.updateProjectionMatrix()),Qo.setFromMatrixPosition(bt.matrixWorld),B.position.copy(Qo),Fh.copy(B.position),Fh.add(Px[Y]),B.up.copy(Lx[Y]),B.lookAt(Fh),B.updateMatrixWorld(),T.makeTranslation(-Qo.x,-Qo.y,-Qo.z),ld.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),xt._frustum.setFromProjectionMatrix(ld,B.coordinateSystem,B.reversedDepth)}if(xt.map.isWebGLCubeRenderTarget)i.setRenderTarget(xt.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(xt.map),i.clear());let B=xt.getViewport(Y);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),mt.viewport(o)}n=xt.getFrustum(Y),M(x,A,$,bt,F,this.type)}xt.isPointLightShadow!==!0&&this.type===kr&&y(xt,A),xt.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(Q,U,nt)};function y(E,x){let A=t.update(b);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new xi(s.x,s.y,{format:Ps,type:Oi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,A,u,b,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,A,d,b,null)}function R(E,x,A,Q){let U=null,nt=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(nt!==void 0)U=nt;else if(U=A.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let mt=U.uuid,lt=x.uuid,Rt=c[mt];Rt===void 0&&(Rt={},c[mt]=Rt);let ct=Rt[lt];ct===void 0&&(ct=U.clone(),Rt[lt]=ct,x.addEventListener("dispose",D)),U=ct}if(U.visible=x.visible,U.wireframe=x.wireframe,Q===kr?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:f[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let mt=i.properties.get(U);mt.light=A}return U}function M(E,x,A,Q,U,nt){if(E.visible===!1)return;if(E.layers.test(U)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&nt===kr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let Rt=t.update(E),ct=E.material;if(Array.isArray(ct)){let bt=Rt.groups;for(let xt=0,Ht=bt.length;xt<Ht;xt++){let tt=bt[xt],C=ct[tt.materialIndex];if(C&&C.visible){let F=R(E,C,Q,nt);E.onBeforeShadow(i,E,x,A,Rt,F,tt),i.renderBufferDirect(A,null,Rt,F,E,tt),E.onAfterShadow(i,E,x,A,Rt,F,tt)}}}else if(ct.visible){let bt=R(E,ct,Q,nt);E.onBeforeShadow(i,E,x,A,Rt,bt,null),i.renderBufferDirect(A,null,Rt,bt,E,null),E.onAfterShadow(i,E,x,A,Rt,bt,null)}}let lt=E.children;for(let Rt=0,ct=lt.length;Rt<ct;Rt++)M(lt[Rt],x,A,Q,U,nt)}function D(E){E.target.removeEventListener("dispose",D);for(let A in c){let Q=c[A],U=E.target.uuid;U in Q&&(Q[U].dispose(),delete Q[U])}}}function Nx(i,t){function e(){let H=!1,Ft=new bn,yt=null,Vt=new bn(0,0,0,0);return{setMask:function(Wt){yt!==Wt&&!H&&(i.colorMask(Wt,Wt,Wt,Wt),yt=Wt)},setLocked:function(Wt){H=Wt},setClear:function(Wt,Kt,Se,ne,Oe){Oe===!0&&(Wt*=ne,Kt*=ne,Se*=ne),Ft.set(Wt,Kt,Se,ne),Vt.equals(Ft)===!1&&(i.clearColor(Wt,Kt,Se,ne),Vt.copy(Ft))},reset:function(){H=!1,yt=null,Vt.set(-1,0,0,0)}}}function n(){let H=!1,Ft=!1,yt=null,Vt=null,Wt=null;return{setReversed:function(Kt){if(Ft!==Kt){let Se=t.get("EXT_clip_control");Kt?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),Ft=Kt;let ne=Wt;Wt=null,this.setClear(ne)}},getReversed:function(){return Ft},setTest:function(Kt){Kt?N(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(Kt){yt!==Kt&&!H&&(i.depthMask(Kt),yt=Kt)},setFunc:function(Kt){if(Ft&&(Kt=If[Kt]),Vt!==Kt){switch(Kt){case ka:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=Kt}},setLocked:function(Kt){H=Kt},setClear:function(Kt){Wt!==Kt&&(Wt=Kt,Ft&&(Kt=1-Kt),i.clearDepth(Kt))},reset:function(){H=!1,yt=null,Vt=null,Wt=null,Ft=!1}}}function s(){let H=!1,Ft=null,yt=null,Vt=null,Wt=null,Kt=null,Se=null,ne=null,Oe=null;return{setTest:function(Re){H||(Re?N(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(Re){Ft!==Re&&!H&&(i.stencilMask(Re),Ft=Re)},setFunc:function(Re,Te,Xe){(yt!==Re||Vt!==Te||Wt!==Xe)&&(i.stencilFunc(Re,Te,Xe),yt=Re,Vt=Te,Wt=Xe)},setOp:function(Re,Te,Xe){(Kt!==Re||Se!==Te||ne!==Xe)&&(i.stencilOp(Re,Te,Xe),Kt=Re,Se=Te,ne=Xe)},setLocked:function(Re){H=Re},setClear:function(Re){Oe!==Re&&(i.clearStencil(Re),Oe=Re)},reset:function(){H=!1,Ft=null,yt=null,Vt=null,Wt=null,Kt=null,Se=null,ne=null,Oe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],b=null,m=!1,g=null,y=null,R=null,M=null,D=null,E=null,x=null,A=new ze(0,0,0),Q=0,U=!1,nt=null,mt=null,lt=null,Rt=null,ct=null,bt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),xt=!1,Ht=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(Ht=parseFloat(/^WebGL (\d)/.exec(tt)[1]),xt=Ht>=1):tt.indexOf("OpenGL ES")!==-1&&(Ht=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),xt=Ht>=2);let C=null,F={},Y=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),B=new bn().fromArray(Y),T=new bn().fromArray($);function I(H,Ft,yt,Vt){let Wt=new Uint8Array(4),Kt=i.createTexture();i.bindTexture(H,Kt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<yt;Se++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,Wt):i.texImage2D(Ft+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Wt);return Kt}let w={};w[i.TEXTURE_2D]=I(i.TEXTURE_2D,i.TEXTURE_2D,1),w[i.TEXTURE_CUBE_MAP]=I(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[i.TEXTURE_2D_ARRAY]=I(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),w[i.TEXTURE_3D]=I(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(i.DEPTH_TEST),o.setFunc(Tr),At(!1),Yt(rh),N(i.CULL_FACE),Z(qs);function N(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function V(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function ht(H,Ft){return H===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Ft&&u[i.READ_FRAMEBUFFER]===Ft?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ft),u[i.DRAW_FRAMEBUFFER]=Ft,u[i.READ_FRAMEBUFFER]=Ft,!0):u[H]===Ft?!1:(i.bindFramebuffer(H,Ft),u[H]=Ft,!0)}function at(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),u[H]||null}function it(H,Ft){let yt=p,Vt=!1;if(H){yt=d.get(Ft),yt===void 0&&(yt=[],d.set(Ft,yt));let Wt=H.textures;if(yt.length!==Wt.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Kt=0,Se=Wt.length;Kt<Se;Kt++)yt[Kt]=i.COLOR_ATTACHMENT0+Kt;yt.length=Wt.length,Vt=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(yt)}function St(H){return b!==H?(i.useProgram(H),b=H,!0):!1}let et={[Ys]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};et[tf]=i.MIN,et[ef]=i.MAX;let dt={[nf]:i.ZERO,[sf]:i.ONE,[rf]:i.SRC_COLOR,[lh]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[af]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[ch]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(H,Ft,yt,Vt,Wt,Kt,Se,ne,Oe,Re){if(H===qs){m===!0&&(V(i.BLEND),m=!1);return}if(m===!1&&(N(i.BLEND),m=!0),H!==Ku){if(H!==g||Re!==U){if((y!==Ys||D!==Ys)&&(i.blendEquation(i.FUNC_ADD),y=Ys,D=Ys),Re)switch(H){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFunc(i.ONE,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",H);break}else switch(H){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oh:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",H);break}R=null,M=null,E=null,x=null,A.set(0,0,0),Q=0,g=H,U=Re}return}Wt=Wt||Ft,Kt=Kt||yt,Se=Se||Vt,(Ft!==y||Wt!==D)&&(i.blendEquationSeparate(et[Ft],et[Wt]),y=Ft,D=Wt),(yt!==R||Vt!==M||Kt!==E||Se!==x)&&(i.blendFuncSeparate(dt[yt],dt[Vt],dt[Kt],dt[Se]),R=yt,M=Vt,E=Kt,x=Se),(ne.equals(A)===!1||Oe!==Q)&&(i.blendColor(ne.r,ne.g,ne.b,Oe),A.copy(ne),Q=Oe),g=H,U=!1}function Nt(H,Ft){H.side===Le?V(i.CULL_FACE):N(i.CULL_FACE);let yt=H.side===wn;Ft&&(yt=!yt),At(yt),H.blending===Cs&&H.transparent===!1?Z(qs):Z(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Vt=H.stencilWrite;a.setTest(Vt),Vt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),jt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(H){nt!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),nt=H)}function Yt(H){H!==Zu?(N(i.CULL_FACE),H!==mt&&(H===rh?i.cullFace(i.BACK):H===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),mt=H}function qt(H){H!==lt&&(xt&&i.lineWidth(H),lt=H)}function jt(H,Ft,yt){H?(N(i.POLYGON_OFFSET_FILL),(Rt!==Ft||ct!==yt)&&(Rt=Ft,ct=yt,o.getReversed()&&(Ft=-Ft,yt=-yt),i.polygonOffset(Ft,yt))):V(i.POLYGON_OFFSET_FILL)}function st(H){H?N(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function ft(H){H===void 0&&(H=i.TEXTURE0+bt-1),C!==H&&(i.activeTexture(H),C=H)}function L(H,Ft,yt){yt===void 0&&(C===null?yt=i.TEXTURE0+bt-1:yt=C);let Vt=F[yt];Vt===void 0&&(Vt={type:void 0,texture:void 0},F[yt]=Vt),(Vt.type!==H||Vt.texture!==Ft)&&(C!==yt&&(i.activeTexture(yt),C=yt),i.bindTexture(H,Ft||w[H]),Vt.type=H,Vt.texture=Ft)}function Ot(){let H=F[C];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ct(){try{i.compressedTexImage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function pt(){try{i.texSubImage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function _t(){try{i.texSubImage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function P(){try{i.texStorage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function S(){try{i.texStorage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function W(){try{i.texImage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function wt(){try{i.texImage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function Ut(H){return f[H]!==void 0?f[H]:i.getParameter(H)}function re(H,Ft){f[H]!==Ft&&(i.pixelStorei(H,Ft),f[H]=Ft)}function ie(H){B.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),B.copy(H))}function gt(H){T.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),T.copy(H))}function Pt(H,Ft){let yt=c.get(Ft);yt===void 0&&(yt=new WeakMap,c.set(Ft,yt));let Vt=yt.get(H);Vt===void 0&&(Vt=i.getUniformBlockIndex(Ft,H.name),i.uniformBlockBinding(Ft,Vt,Vt),yt.set(H,Vt))}function te(H,Ft,yt){let Wt=c.get(Ft).get(H);l[Wt]!==yt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Wt,yt),l[Wt]=yt)}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},C=null,F={},u={},l={},d=new WeakMap,p=[],b=null,m=!1,g=null,y=null,R=null,M=null,D=null,E=null,x=null,A=new ze(0,0,0),Q=0,U=!1,nt=null,mt=null,lt=null,Rt=null,ct=null,B.set(0,0,i.canvas.width,i.canvas.height),T.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:V,bindFramebuffer:ht,getBoundFramebuffer:at,drawBuffers:it,useProgram:St,setBlending:Z,setMaterial:Nt,setFlipSided:At,setCullFace:Yt,setLineWidth:qt,setPolygonOffset:jt,setScissorTest:st,activeTexture:ft,bindTexture:L,unbindTexture:Ot,compressedTexImage2D:Ct,compressedTexImage3D:zt,texImage2D:W,texImage3D:wt,pixelStorei:re,getParameter:Ut,updateUBOMapping:Pt,uniformBlockBinding:te,texStorage2D:P,texStorage3D:S,texSubImage2D:pt,texSubImage3D:_t,compressedTexSubImage2D:Gt,compressedTexSubImage3D:$t,scissor:ie,viewport:gt,reset:ae}}function Ux(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,b=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return m?new OffscreenCanvas(P,S):uo("canvas")}function y(P,S,W){let wt=1,Ut=$t(P);if((Ut.width>W||Ut.height>W)&&(wt=W/Math.max(Ut.width,Ut.height)),wt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let re=Math.floor(wt*Ut.width),ie=Math.floor(wt*Ut.height);u===void 0&&(u=g(re,ie));let gt=S?g(re,ie):u;return gt.width=re,gt.height=ie,gt.getContext("2d").drawImage(P,0,0,re,ie),We("WebGLRenderer: Texture has been resized from ("+Ut.width+"x"+Ut.height+") to ("+re+"x"+ie+")."),gt}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+Ut.width+"x"+Ut.height+")."),P;return P}function R(P){return P.type===ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function D(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,S,W,wt,Ut,re=!1){if(P!==null){if(i[P]!==void 0)return i[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ie;wt&&(ie=t.get("EXT_texture_norm16"),ie||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=S;if(S===i.RED&&(W===i.FLOAT&&(gt=i.R32F),W===i.HALF_FLOAT&&(gt=i.R16F),W===i.UNSIGNED_BYTE&&(gt=i.R8),W===i.UNSIGNED_SHORT&&ie&&(gt=ie.R16_EXT),W===i.SHORT&&ie&&(gt=ie.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(gt=i.R8UI),W===i.UNSIGNED_SHORT&&(gt=i.R16UI),W===i.UNSIGNED_INT&&(gt=i.R32UI),W===i.BYTE&&(gt=i.R8I),W===i.SHORT&&(gt=i.R16I),W===i.INT&&(gt=i.R32I)),S===i.RG&&(W===i.FLOAT&&(gt=i.RG32F),W===i.HALF_FLOAT&&(gt=i.RG16F),W===i.UNSIGNED_BYTE&&(gt=i.RG8),W===i.UNSIGNED_SHORT&&ie&&(gt=ie.RG16_EXT),W===i.SHORT&&ie&&(gt=ie.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(gt=i.RG8UI),W===i.UNSIGNED_SHORT&&(gt=i.RG16UI),W===i.UNSIGNED_INT&&(gt=i.RG32UI),W===i.BYTE&&(gt=i.RG8I),W===i.SHORT&&(gt=i.RG16I),W===i.INT&&(gt=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(gt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(gt=i.RGB16UI),W===i.UNSIGNED_INT&&(gt=i.RGB32UI),W===i.BYTE&&(gt=i.RGB8I),W===i.SHORT&&(gt=i.RGB16I),W===i.INT&&(gt=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(gt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(gt=i.RGBA16UI),W===i.UNSIGNED_INT&&(gt=i.RGBA32UI),W===i.BYTE&&(gt=i.RGBA8I),W===i.SHORT&&(gt=i.RGBA16I),W===i.INT&&(gt=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&ie&&(gt=ie.RGB16_EXT),W===i.SHORT&&ie&&(gt=ie.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(gt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(gt=i.R11F_G11F_B10F)),S===i.RGBA){let Pt=re?ho:an.getTransfer(Ut);W===i.FLOAT&&(gt=i.RGBA32F),W===i.HALF_FLOAT&&(gt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(gt=Pt===mn?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ie&&(gt=ie.RGBA16_EXT),W===i.SHORT&&ie&&(gt=ie.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function x(P,S){let W;return P?S===null||S===Fi||S===Js?W=i.DEPTH24_STENCIL8:S===ci?W=i.DEPTH32F_STENCIL8:S===Gr&&(W=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Fi||S===Js?W=i.DEPTH_COMPONENT24:S===ci?W=i.DEPTH_COMPONENT32F:S===Gr&&(W=i.DEPTH_COMPONENT16),W}function A(P,S){return R(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nn&&P.minFilter!==oi?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function Q(P){let S=new WeakRef(P);n.get(P).__ref=S,p.add(S),b.register(P,S,S)}function U(P){let S=n.get(P).__ref;S!==void 0&&(p.delete(S),b.unregister(S))}function nt(P){lt(P.target)}function mt(P){Rt(P.target)}function lt(P){P.removeEventListener("dispose",nt),U(P),bt(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function Rt(P){P.removeEventListener("dispose",mt),U(P),Ht(P)}function ct(){for(let P of p){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?Rt(S):lt(S))}p.clear(),f.clear()}function bt(P){let S=n.get(P);if(S.__webglInit===void 0)return;let W=P.source,wt=d.get(W);if(wt){let Ut=wt[S.__cacheKey];Ut.usedTimes--,Ut.usedTimes===0&&xt(P),Object.keys(wt).length===0&&d.delete(W)}n.remove(P)}function xt(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let W=P.source,wt=d.get(W);delete wt[S.__cacheKey],o.memory.textures--}function Ht(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&lt(W),P.isWebGLCubeRenderTarget)for(let Ut=0;Ut<6;Ut++){if(Array.isArray(S.__webglFramebuffer[Ut]))for(let re=0;re<S.__webglFramebuffer[Ut].length;re++)i.deleteFramebuffer(S.__webglFramebuffer[Ut][re]);else i.deleteFramebuffer(S.__webglFramebuffer[Ut]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Ut])}else{if(Array.isArray(S.__webglFramebuffer))for(let Ut=0;Ut<S.__webglFramebuffer.length;Ut++)i.deleteFramebuffer(S.__webglFramebuffer[Ut]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Ut=0;Ut<S.__webglColorRenderbuffer.length;Ut++)S.__webglColorRenderbuffer[Ut]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Ut]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let wt=P.textures;for(let Ut=0,re=wt.length;Ut<re;Ut++){let ie=n.get(wt[Ut]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(wt[Ut])}n.remove(P)}let tt=0;function C(){tt=0}function F(){return tt}function Y(P){tt=P}function $(){let P=tt;return P>=s.maxTextures&&We("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,P}function B(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function T(P,S){let W=n.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let wt=P.image;if(wt===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,P,S);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function I(P,S){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Z(W,P,S);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function w(P,S){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Z(W,P,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function N(P,S){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Nt(W,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let V={[Cn]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Ya]:i.MIRRORED_REPEAT},ht={[Nn]:i.NEAREST,[vl]:i.NEAREST_MIPMAP_NEAREST,[_h]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[_f]:i.LINEAR_MIPMAP_NEAREST,[Zs]:i.LINEAR_MIPMAP_LINEAR},at={[Sf]:i.NEVER,[Eh]:i.ALWAYS,[bf]:i.LESS,[wh]:i.LEQUAL,[Tf]:i.EQUAL,[Ah]:i.GEQUAL,[wf]:i.GREATER,[Af]:i.NOTEQUAL};function it(P,S){let W=S.magFilter,wt=S.minFilter;if(S.type===ci&&S.format!==Xi&&S.format!==$i&&t.has("OES_texture_float_linear")===!1&&((W!==Nn||wt!==Nn&&wt!==vl)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Nn,wt=wt!==Nn&&wt!==oi&&S.mipmaps.length>0?vl:Nn),i.texParameteri(P,i.TEXTURE_WRAP_S,V[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,V[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,V[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ht[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ht[wt]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,at[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nn||S.minFilter!==_h&&S.minFilter!==Zs||S.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function St(P,S){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",nt),Q(S));let wt=S.source,Ut=d.get(wt);Ut===void 0&&(Ut={},d.set(wt,Ut));let re=B(S);if(re!==P.__cacheKey){Ut[re]===void 0&&(Ut[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Ut[re].usedTimes++;let ie=Ut[P.__cacheKey];ie!==void 0&&(Ut[P.__cacheKey].usedTimes--,ie.usedTimes===0&&xt(S)),P.__cacheKey=re,P.__webglTexture=Ut[re].texture}return W}function et(P,S,W){return Math.floor(Math.floor(P/W)/S)}function dt(P,S,W,wt){let re=P.updateRanges;if(re.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,wt,S.data);else{re.sort((ae,H)=>ae.start-H.start);let ie=0;for(let ae=1;ae<re.length;ae++){let H=re[ie],Ft=re[ae],yt=H.start+H.count,Vt=et(Ft.start,S.width,4),Wt=et(H.start,S.width,4);Ft.start<=yt+1&&Vt===Wt&&et(Ft.start+Ft.count-1,S.width,4)===Vt?H.count=Math.max(H.count,Ft.start+Ft.count-H.start):(++ie,re[ie]=Ft)}re.length=ie+1;let gt=e.getParameter(i.UNPACK_ROW_LENGTH),Pt=e.getParameter(i.UNPACK_SKIP_PIXELS),te=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ae=0,H=re.length;ae<H;ae++){let Ft=re[ae],yt=Math.floor(Ft.start/4),Vt=Math.ceil(Ft.count/4),Wt=yt%S.width,Kt=Math.floor(yt/S.width),Se=Vt,ne=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(i.TEXTURE_2D,0,Wt,Kt,Se,ne,W,wt,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,gt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,te)}}function Z(P,S,W){let wt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(wt=i.TEXTURE_3D);let Ut=St(P,S),re=S.source;e.bindTexture(wt,P.__webglTexture,i.TEXTURE0+W);let ie=n.get(re);if(re.version!==ie.__version||Ut===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ne=an.getPrimaries(an.workingColorSpace),Oe=S.colorSpace===zi?null:an.getPrimaries(S.colorSpace),Re=S.colorSpace===zi||ne===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Pt=y(S.image,!1,s.maxTextureSize);Pt=Gt(S,Pt);let te=r.convert(S.format,S.colorSpace),ae=r.convert(S.type),H=E(S.internalFormat,te,ae,S.normalized,S.colorSpace,S.isVideoTexture);it(wt,S);let Ft,yt=S.mipmaps,Vt=S.isVideoTexture!==!0,Wt=ie.__version===void 0||Ut===!0,Kt=re.dataReady,Se=A(S,Pt);if(S.isDepthTexture)H=x(S.format===$i,S.type),Wt&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,H,Pt.width,Pt.height):e.texImage2D(i.TEXTURE_2D,0,H,Pt.width,Pt.height,0,te,ae,null));else if(S.isDataTexture)if(yt.length>0){Vt&&Wt&&e.texStorage2D(i.TEXTURE_2D,Se,H,yt[0].width,yt[0].height);for(let ne=0,Oe=yt.length;ne<Oe;ne++)Ft=yt[ne],Vt?Kt&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ft.width,Ft.height,te,ae,Ft.data):e.texImage2D(i.TEXTURE_2D,ne,H,Ft.width,Ft.height,0,te,ae,Ft.data);S.generateMipmaps=!1}else Vt?(Wt&&e.texStorage2D(i.TEXTURE_2D,Se,H,Pt.width,Pt.height),Kt&&dt(S,Pt,te,ae)):e.texImage2D(i.TEXTURE_2D,0,H,Pt.width,Pt.height,0,te,ae,Pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Vt&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Se,H,yt[0].width,yt[0].height,Pt.depth);for(let ne=0,Oe=yt.length;ne<Oe;ne++)if(Ft=yt[ne],S.format!==Bi)if(te!==null)if(Vt){if(Kt)if(S.layerUpdates.size>0){let Re=Nh(Ft.width,Ft.height,S.format,S.type);for(let Te of S.layerUpdates){let Xe=Ft.data.subarray(Te*Re/Ft.data.BYTES_PER_ELEMENT,(Te+1)*Re/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Te,Ft.width,Ft.height,1,te,Xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ft.width,Ft.height,Pt.depth,te,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,H,Ft.width,Ft.height,Pt.depth,0,Ft.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?Kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ft.width,Ft.height,Pt.depth,te,ae,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ne,H,Ft.width,Ft.height,Pt.depth,0,te,ae,Ft.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Vt&&Wt&&e.texStorage2D(i.TEXTURE_2D,Se,H,yt[0].width,yt[0].height);for(let ne=0,Oe=yt.length;ne<Oe;ne++)Ft=yt[ne],S.format!==Bi?te!==null?Vt?Kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Ft.width,Ft.height,te,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,ne,H,Ft.width,Ft.height,0,Ft.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?Kt&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ft.width,Ft.height,te,ae,Ft.data):e.texImage2D(i.TEXTURE_2D,ne,H,Ft.width,Ft.height,0,te,ae,Ft.data)}else if(S.isDataArrayTexture)if(Vt){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Se,H,Pt.width,Pt.height,Pt.depth),Kt)if(S.layerUpdates.size>0){let ne=Nh(Pt.width,Pt.height,S.format,S.type);for(let Oe of S.layerUpdates){let Re=Pt.data.subarray(Oe*ne/Pt.data.BYTES_PER_ELEMENT,(Oe+1)*ne/Pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,Pt.width,Pt.height,1,te,ae,Re)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,te,ae,Pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,Pt.width,Pt.height,Pt.depth,0,te,ae,Pt.data);else if(S.isData3DTexture)Vt?(Wt&&e.texStorage3D(i.TEXTURE_3D,Se,H,Pt.width,Pt.height,Pt.depth),Kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,te,ae,Pt.data)):e.texImage3D(i.TEXTURE_3D,0,H,Pt.width,Pt.height,Pt.depth,0,te,ae,Pt.data);else if(S.isFramebufferTexture){if(Wt)if(Vt)e.texStorage2D(i.TEXTURE_2D,Se,H,Pt.width,Pt.height);else{let ne=Pt.width,Oe=Pt.height;for(let Re=0;Re<Se;Re++)e.texImage2D(i.TEXTURE_2D,Re,H,ne,Oe,0,te,ae,null),ne>>=1,Oe>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Pt.hasAttribute("drawable")||Pt.setAttribute("drawable",""),Pt.parentNode!==ne){ne.appendChild(Pt),f.add(S),ne.onpaint=Xe=>{let xn=Xe.changedElements;for(let Zn of f)xn.includes(Zn.image)&&(Zn.needsUpdate=!0)},ne.requestPaint();return}let Oe;try{Oe=ne.getElementImageDefaultSize(Pt)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;ne.requestPaint();return}let Re=Math.ceil(Oe.width),Te=Math.ceil(Oe.height);if(Re===0||Te===0)return;(Wt||P.__width!==Re||P.__height!==Te)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Re,P.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Pt,{width:Re,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(Vt&&Wt){let ne=$t(yt[0]);e.texStorage2D(i.TEXTURE_2D,Se,H,ne.width,ne.height)}for(let ne=0,Oe=yt.length;ne<Oe;ne++)Ft=yt[ne],Vt?Kt&&e.texSubImage2D(i.TEXTURE_2D,ne,0,0,te,ae,Ft):e.texImage2D(i.TEXTURE_2D,ne,H,te,ae,Ft);S.generateMipmaps=!1}else if(Vt){if(Wt){let ne=$t(Pt);e.texStorage2D(i.TEXTURE_2D,Se,H,ne.width,ne.height)}Kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,te,ae,Pt)}else e.texImage2D(i.TEXTURE_2D,0,H,te,ae,Pt);R(S)&&S.mipmapsAutoUpdate===!0&&M(wt),ie.__version=re.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Nt(P,S,W){if(S.image.length!==6)return;let wt=St(P,S),Ut=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let re=n.get(Ut);if(Ut.version!==re.__version||wt===!0){e.activeTexture(i.TEXTURE0+W);let ie=an.getPrimaries(an.workingColorSpace),gt=S.colorSpace===zi?null:an.getPrimaries(S.colorSpace),Pt=S.colorSpace===zi||ie===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let te=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,H=[];for(let Te=0;Te<6;Te++)!te&&!ae?H[Te]=y(S.image[Te],!0,s.maxCubemapSize):H[Te]=ae?S.image[Te].image:S.image[Te],H[Te]=Gt(S,H[Te]);let Ft=H[0],yt=r.convert(S.format,S.colorSpace),Vt=r.convert(S.type),Wt=E(S.internalFormat,yt,Vt,S.normalized,S.colorSpace),Kt=S.isVideoTexture!==!0,Se=re.__version===void 0||wt===!0,ne=Ut.dataReady,Oe=A(S,Ft);it(i.TEXTURE_CUBE_MAP,S);let Re;if(S.isDepthTexture){if(Wt=x(S.format===$i,S.type),Se)if(Kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Wt,Ft.width,Ft.height);else for(let Te=0;Te<6;Te++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Wt,Ft.width,Ft.height,0,yt,Vt,null)}else if(te){Kt&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Wt,Ft.width,Ft.height);for(let Te=0;Te<6;Te++){Re=H[Te].mipmaps;for(let Xe=0;Xe<Re.length;Xe++){let xn=Re[Xe];S.format!==Bi?yt!==null?Kt?ne&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Xe,0,0,xn.width,xn.height,yt,xn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Xe,Wt,xn.width,xn.height,0,xn.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Xe,0,0,xn.width,xn.height,yt,Vt,xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Xe,Wt,xn.width,xn.height,0,yt,Vt,xn.data)}}}else{if(Re=S.mipmaps,Kt&&Se){Re.length>0&&Oe++;let Te=$t(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Wt,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(ae){Kt?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,H[Te].width,H[Te].height,yt,Vt,H[Te].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Wt,H[Te].width,H[Te].height,0,yt,Vt,H[Te].data);for(let Xe=0;Xe<Re.length;Xe++){let Zn=Re[Xe].image[Te].image;Kt?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Xe+1,0,0,Zn.width,Zn.height,yt,Vt,Zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Xe+1,Wt,Zn.width,Zn.height,0,yt,Vt,Zn.data)}}else{Kt?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,yt,Vt,H[Te]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Wt,yt,Vt,H[Te]);for(let Xe=0;Xe<Re.length;Xe++){let xn=Re[Xe];Kt?ne&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Xe+1,0,0,yt,Vt,xn.image[Te]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Xe+1,Wt,yt,Vt,xn.image[Te])}}}R(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),re.__version=Ut.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function At(P,S,W,wt,Ut,re){let ie=r.convert(W.format,W.colorSpace),gt=r.convert(W.type),Pt=E(W.internalFormat,ie,gt,W.normalized,W.colorSpace),te=n.get(S),ae=n.get(W);if(ae.__renderTarget=S,!te.__hasExternalTextures){let H=Math.max(1,S.width>>re),Ft=Math.max(1,S.height>>re);Ut===i.TEXTURE_3D||Ut===i.TEXTURE_2D_ARRAY?e.texImage3D(Ut,re,Pt,H,Ft,S.depth,0,ie,gt,null):e.texImage2D(Ut,re,Pt,H,Ft,0,ie,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,Ut,ae.__webglTexture,0,zt(S)):(Ut===i.TEXTURE_2D||Ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,Ut,ae.__webglTexture,re),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(P,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let wt=S.depthTexture,Ut=wt&&wt.isDepthTexture?wt.type:null,re=x(S.stencilBuffer,Ut),ie=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),re,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,re,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,P)}else{let wt=S.textures;for(let Ut=0;Ut<wt.length;Ut++){let re=wt[Ut],ie=r.convert(re.format,re.colorSpace),gt=r.convert(re.type),Pt=E(re.internalFormat,ie,gt,re.normalized,re.colorSpace);pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),Pt,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),Pt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(P,S,W){let wt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ut=n.get(S.depthTexture);Ut.__renderTarget=S;let re=wt?S.depthTexture.image[0]:S.depthTexture.image;(!Ut.__webglTexture||re.width!==S.width||re.height!==S.height)&&(re.width=S.width,re.height=S.height,S.depthTexture.needsUpdate=!0),wt?N(S.depthTexture,0):T(S.depthTexture,0);let ie=Ut.__webglTexture,gt=zt(S),Pt=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,te=S.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Xi)pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Pt,ie,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,te,Pt,ie,0);else if(S.depthTexture.format===$i)pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Pt,ie,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,te,Pt,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(P){let S=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let wt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),wt){let Ut=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,wt.removeEventListener("dispose",Ut)};wt.addEventListener("dispose",Ut),S.__depthDisposeCallback=Ut}S.__boundDepthTexture=wt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let wt=0;wt<6;wt++)qt(S.__webglFramebuffer[wt],P,wt);else P.texture.mipmaps.length>0?qt(S.__webglFramebuffer[0],P,0):qt(S.__webglFramebuffer,P,0);else if(W){S.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[wt]),S.__webglDepthbuffer[wt]===void 0)S.__webglDepthbuffer[wt]=i.createRenderbuffer(),Yt(S.__webglDepthbuffer[wt],P,!1);else{let Ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,re)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Yt(S.__webglDepthbuffer,P,!1);else{let Ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,re)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,S,W){let wt=n.get(P);S!==void 0&&At(wt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&jt(P)}function ft(P){let S=P.texture,W=n.get(P),wt=n.get(S);P.addEventListener("dispose",mt),Q(P);let Ut=P.textures,re=P.isWebGLCubeRenderTarget===!0,ie=Ut.length>1;if(ie||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=S.version,o.memory.textures++),re){W.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(S.mipmaps.length>0){W.__webglFramebuffer[gt]=[];for(let Pt=0;Pt<S.mipmaps.length;Pt++)W.__webglFramebuffer[gt][Pt]=i.createFramebuffer()}else W.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let gt=0;gt<S.mipmaps.length;gt++)W.__webglFramebuffer[gt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ie)for(let gt=0,Pt=Ut.length;gt<Pt;gt++){let te=n.get(Ut[gt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&pt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let gt=0;gt<Ut.length;gt++){let Pt=Ut[gt];W.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[gt]);let te=r.convert(Pt.format,Pt.colorSpace),ae=r.convert(Pt.type),H=E(Pt.internalFormat,te,ae,Pt.normalized,Pt.colorSpace,P.isXRRenderTarget===!0),Ft=zt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,H,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,W.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),it(i.TEXTURE_CUBE_MAP,S);for(let gt=0;gt<6;gt++)if(S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)At(W.__webglFramebuffer[gt][Pt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt);else At(W.__webglFramebuffer[gt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);R(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ie){for(let gt=0,Pt=Ut.length;gt<Pt;gt++){let te=Ut[gt],ae=n.get(te),H=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,ae.__webglTexture),it(H,te),At(W.__webglFramebuffer,P,te,i.COLOR_ATTACHMENT0+gt,H,0),R(te)&&M(H)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,wt.__webglTexture),it(gt,S),S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)At(W.__webglFramebuffer[Pt],P,S,i.COLOR_ATTACHMENT0,gt,Pt);else At(W.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,gt,0);R(S)?M(gt):S.mipmaps.length>0&&i.texParameteri(gt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&jt(P)}function L(P){let S=P.textures;for(let W=0,wt=S.length;W<wt;W++){let Ut=S[W];if(R(Ut)&&Ut.mipmapsAutoUpdate===!0){let re=D(P),ie=n.get(Ut).__webglTexture;e.bindTexture(re,ie),M(re),e.unbindTexture()}}}let Ot=[];function Ct(P){if(P.samples>0){if(pt(P)===!1){let S=P.textures,W=P.width,wt=P.height,Ut=i.COLOR_BUFFER_BIT,re=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(P),gt=S.length>1;if(gt)for(let te=0;te<S.length;te++)e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let te=0;te<S.length;te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Ut|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Ut|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[te]);let ae=n.get(S[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,W,wt,0,0,W,wt,Ut,i.NEAREST),l===!0&&(Ot.length=0,Ot.push(i.COLOR_ATTACHMENT0+te),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ot.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let te=0;te<S.length;te++){e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,ie.__webglColorRenderbuffer[te]);let ae=n.get(S[te]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function zt(P){return Math.min(s.maxSamples,P.samples)}function pt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _t(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Gt(P,S){let W=P.colorSpace,wt=P.format,Ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==co&&W!==zi&&(an.getTransfer(W)===mn?(wt!==Bi||Ut!==fi)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",W)),S}function $t(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=C,this.getTextureUnits=F,this.setTextureUnits=Y,this.setTexture2D=T,this.setTexture2DArray=I,this.setTexture3D=w,this.setTextureCube=N,this.rebindTextures=st,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=pt,this.dispose=ct}function Fx(i,t){function e(n,s=zi){let r,o=an.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return i.BYTE;if(n===vh)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===Th)return i.RGB;if(n===Bi)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===Tl)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===Ps)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===Zo)if(o===mn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Cl||n===Il||n===Pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Jo||n===Ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return o===mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ul)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jo)return r.COMPRESSED_RG11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===jl||n===tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return o===mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===nc||n===$o||n===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ti({vertexShader:Ox,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,b=typeof XRWebGLBinding<"u",m=new Wh,g={},y=e.getContextAttributes(),R=null,M=null,D=[],E=[],x=new fe,A=null,Q=null,U=new ri;U.viewport=new bn;let nt=new ri;nt.viewport=new bn;let mt=[U,nt],lt=new yl,Rt=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let T=D[B];return T===void 0&&(T=new Rr,D[B]=T),T.getTargetRaySpace()},this.getControllerGrip=function(B){let T=D[B];return T===void 0&&(T=new Rr,D[B]=T),T.getGripSpace()},this.getHand=function(B){let T=D[B];return T===void 0&&(T=new Rr,D[B]=T),T.getHandSpace()};function bt(B){let T=E.indexOf(B.inputSource);if(T===-1)return;let I=D[T];I!==void 0&&(I.update(B.inputSource,B.frame,c||o),I.dispatchEvent({type:B.type,data:B.inputSource}))}function xt(){s.removeEventListener("select",bt),s.removeEventListener("selectstart",bt),s.removeEventListener("selectend",bt),s.removeEventListener("squeeze",bt),s.removeEventListener("squeezestart",bt),s.removeEventListener("squeezeend",bt),s.removeEventListener("end",xt),s.removeEventListener("inputsourceschange",Ht);for(let B=0;B<D.length;B++){let T=E[B];T!==null&&(E[B]=null,D[B].disconnect(T))}Rt=null,ct=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(R),d=null,u=null,f=null,s=null,M=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(x.width,x.height,!1),Q!==null){let B=Q.camera;B.fov=Q.fov,B.zoom=Q.zoom,B.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",bt),s.addEventListener("selectstart",bt),s.addEventListener("selectend",bt),s.addEventListener("squeeze",bt),s.addEventListener("squeezestart",bt),s.addEventListener("squeezeend",bt),s.addEventListener("end",xt),s.addEventListener("inputsourceschange",Ht),y.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let I=null,w=null,N=null;y.depth&&(N=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,I=y.stencil?$i:Xi,w=y.stencil?Js:Fi);let V={colorFormat:e.RGBA8,depthFormat:N,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(V),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new xi(u.textureWidth,u.textureHeight,{format:Bi,type:fi,depthTexture:new hs(u.textureWidth,u.textureHeight,w,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let I={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,I),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new xi(d.framebufferWidth,d.framebufferHeight,{format:Bi,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Ht(B){for(let T=0;T<B.removed.length;T++){let I=B.removed[T],w=E.indexOf(I);w>=0&&(E[w]=null,D[w].disconnect(I))}for(let T=0;T<B.added.length;T++){let I=B.added[T],w=E.indexOf(I);if(w===-1){for(let V=0;V<D.length;V++)if(V>=E.length){E.push(I),w=V;break}else if(E[V]===null){E[V]=I,w=V;break}if(w===-1)break}let N=D[w];N&&N.connect(I)}}function tt(B,T){T===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(T.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let T=B.near,I=B.far;m.texture!==null&&(m.depthNear>0&&(T=m.depthNear),m.depthFar>0&&(I=m.depthFar)),lt.near=nt.near=U.near=T,lt.far=nt.far=U.far=I,(Rt!==lt.near||ct!==lt.far)&&(s.updateRenderState({depthNear:lt.near,depthFar:lt.far}),Rt=lt.near,ct=lt.far),lt.layers.mask=B.layers.mask|6,U.layers.mask=lt.layers.mask&-5,nt.layers.mask=lt.layers.mask&-3;let w=B.parent,N=lt.cameras;tt(lt,w);for(let V=0;V<N.length;V++)tt(N[V],w);lt.projectionMatrix.copy(U.projectionMatrix),lt.projectionMatrixInverse.copy(U.projectionMatrixInverse),Q===null&&B.isPerspectiveCamera&&(Q={camera:B,fov:B.fov,zoom:B.zoom}),C(B,lt,w)};function C(B,T,I){I===null?B.matrix.copy(T.matrixWorld):(B.matrix.copy(I.matrixWorld),B.matrix.invert(),B.matrix.multiply(T.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(T.projectionMatrix),B.projectionMatrixInverse.copy(T.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ja*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(lt)},this.getCameraTexture=function(B){return g[B]};let F=null;function Y(B,T){if(h=T.getViewerPose(c||o),p=T,h!==null){let I=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let w=!1;I.length!==lt.cameras.length&&(lt.cameras.length=0,w=!0);for(let at=0;at<I.length;at++){let it=I[at],St=null;if(d!==null)St=d.getViewport(it);else{let dt=f.getViewSubImage(u,it);St=dt.viewport,at===0&&(t.setRenderTargetTextures(M,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(M))}let et=mt[at];et===void 0&&(et=new ri,et.layers.enable(at),et.viewport=new bn,mt[at]=et),et.matrix.fromArray(it.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(it.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(St.x,St.y,St.width,St.height),at===0&&(lt.matrix.copy(et.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),w===!0&&lt.cameras.push(et)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let at=f.getDepthInformation(I[0]);at&&at.isValid&&at.texture&&m.init(at,s.renderState)}if(N&&N.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let at=0;at<I.length;at++){let it=I[at].camera;if(it){let St=g[it];St||(St=new So,g[it]=St);let et=f.getCameraImage(it);St.sourceTexture=et}}}}for(let I=0;I<D.length;I++){let w=E[I],N=D[I];w!==null&&N!==void 0&&N.update(w,T,c||o)}F&&F(B,T),T.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:T}),p=null}let $=new cd;$.setAnimationLoop(Y),this.setAnimationLoop=function(B){F=B},this.dispose=function(){}}},zx=new qe,yd=new Je;yd.set(-1,0,0,0,1,0,0,0,1);function kx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ph(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,R,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,R):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),R=y.envMap,M=y.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(zx.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,R){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=R*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gx(i,t,e,n){let s={},r={};function o(y,R){let M=R.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,R){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let D=R.program;n.updateUBOMapping(y,D);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let R=i.createBuffer(),M=y.__size,D=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,M,D),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(y){let R=s[y.id],M=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,x=M.length;E<x;E++){let A=M[E];if(Array.isArray(A))for(let Q=0,U=A.length;Q<U;Q++)h(A[Q],E,Q,D);else h(A,E,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,R,M,D){if(u(y,R,M,D)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let A=0;for(let Q=0;Q<x.length;Q++){let U=x[Q],nt=b(U,!0);f(U,y.__data,A),A+=nt.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function f(y,R,M){typeof y=="number"||typeof y=="boolean"?R[M]=y:y.isMatrix3?(R[M]=y.elements[0],R[M+1]=y.elements[1],R[M+2]=y.elements[2],R[M+3]=0,R[M+4]=y.elements[3],R[M+5]=y.elements[4],R[M+6]=y.elements[5],R[M+7]=0,R[M+8]=y.elements[6],R[M+9]=y.elements[7],R[M+10]=y.elements[8],R[M+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-M),M):y.toArray(R,M)}function u(y,R,M,D){let E=y.value,x=R+"_"+M;if(Array.isArray(E)){D[x]===void 0&&(D[x]=[]);let A=D[x],Q=!1;for(let U=0;U<E.length;U++)d(E[U],A,U)===!0&&(Q=!0);return Q}return d(E,D,x)}function d(y,R,M){if(R[M]===void 0)return typeof y=="number"||typeof y=="boolean"?R[M]=y:ArrayBuffer.isView(y)?R[M]=y.slice():R[M]=y.clone(),!0;{let D=R[M];if(typeof y=="number"||typeof y=="boolean"){if(D!==y)return R[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(D.equals(y)===!1)return D.copy(y),!0}}return!1}function p(y){let R=y.uniforms,M=0,D=16;for(let x=0,A=R.length;x<A;x++){let Q=Array.isArray(R[x])?R[x]:[R[x]];for(let U=0,nt=Q.length;U<nt;U++){let mt=Q[U],lt=Array.isArray(mt.value)?mt.value:[mt.value],Rt=Array.isArray(R[x])||Array.isArray(mt.value),ct=M;for(let xt=0,Ht=lt.length;xt<Ht;xt++){let tt=lt[xt],C=b(tt,Rt),F=M%D,Y=F%C.boundary,$=F+Y;M+=Y,$!==0&&D-$<C.storage&&(M+=D-$),xt===0&&(ct=M),M+=C.storage}let bt=mt.type==="int"?Int32Array:mt.type==="uint"?Uint32Array:Float32Array;mt.__data=new bt((M-ct)/Float32Array.BYTES_PER_ELEMENT),mt.__offset=ct}}let E=M%D;return E>0&&(M+=D-E),y.__size=M,y.__cache={},this}function b(y,R){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let R=y.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var Vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function Hx(){return Ki===null&&(Ki=new yo(Vx,16,16,Ps,Oi),Ki.name="DFG_LUT",Ki.minFilter=oi,Ki.magFilter=oi,Ki.wrapS=Vi,Ki.wrapT=Vi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var fc=class{constructor(t={}){let{canvas:e=Ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let b=d,m=new Set([El,Al,wl]),g=new Set([fi,Fi,Gr,Js,Sl,bl]),y=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,E=null,x=[],A=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,nt=!1,mt=null,lt=null,Rt=null,ct=null;this._outputColorSpace=qn;let bt=0,xt=0,Ht=null,tt=-1,C=null,F=new bn,Y=new bn,$=null,B=new ze(0),T=0,I=e.width,w=e.height,N=1,V=null,ht=null,at=new bn(0,0,I,w),it=new bn(0,0,I,w),St=!1,et=new Ms,dt=new ja,Z=!1,Nt=!1,At=new qe,Yt=new rt,qt=new bn,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ft(){return Ht===null?N:1}let L=n;function Ot(_,G){return e.getContext(_,G)}let Ct,zt,pt,_t,Gt,$t,P,S,W,wt,Ut,re,ie,gt,Pt,te,ae,H,Ft,yt,Vt,Wt,Kt;try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Oe,!1),e.addEventListener("webglcontextrestored",Re,!1),e.addEventListener("webglcontextcreationerror",Te,!1),L===null){let G="webgl2";if(L=Ot(G,_),L===null)throw Ot(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(_){throw e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Re,!1),e.removeEventListener("webglcontextcreationerror",Te,!1),Ve("WebGLRenderer: "+_.message),_}function Se(){Ct=new t1(L),Ct.init(),Vt=new Fx(L,Ct),zt=new Hg(L,Ct,t,Vt),pt=new Nx(L,Ct),zt.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),lt=L.createFramebuffer(),Rt=L.createFramebuffer(),ct=L.createFramebuffer(),_t=new i1(L),Gt=new vx,$t=new Ux(L,Ct,pt,Gt,zt,Vt,_t),P=new jg(U),S=new nm(L),Wt=new Gg(L,S),W=new e1(L,S,_t,Wt),wt=new r1(L,W,S,Wt,_t),H=new s1(L,zt,$t),Pt=new Wg(Gt),Ut=new yx(U,P,Ct,zt,Wt,Pt),re=new kx(U,Gt),ie=new Sx,gt=new Rx(Ct),ae=new kg(U,P,pt,wt,p,l),te=new Dx(U,wt,zt),Kt=new Gx(L,_t,zt,pt),Ft=new Vg(L,Ct,_t),yt=new n1(L,Ct,_t),_t.programs=Ut.programs,U.capabilities=zt,U.extensions=Ct,U.properties=Gt,U.renderLists=ie,U.shadowMap=te,U.state=pt,U.info=_t}b!==fi&&(Q=new a1(b,e.width,e.height,a,s,r));let ne=new Xh(U,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let _=Ct.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ct.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(_){_===void 0||_===N||(N=_,this.setSize(I,w,!1))},this.getSize=function(_){return _.set(I,w)},this.setSize=function(_,G,It=!0){if(ne.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}I=_,w=G,e.width=Math.floor(_*N),e.height=Math.floor(G*N),It===!0&&(e.style.width=_+"px",e.style.height=G+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,_,G)},this.getDrawingBufferSize=function(_){return _.set(I*N,w*N).floor()},this.setDrawingBufferSize=function(_,G,It){I=_,w=G,N=It,e.width=Math.floor(_*It),e.height=Math.floor(G*It),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,_,G)},this.setEffects=function(_){if(b===fi){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let G=0;G<_.length;G++)if(_[G].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(F)},this.getViewport=function(_){return _.copy(at)},this.setViewport=function(_,G,It,Et){_.isVector4?at.set(_.x,_.y,_.z,_.w):at.set(_,G,It,Et),pt.viewport(F.copy(at).multiplyScalar(ft()).round())},this.getScissor=function(_){return _.copy(it)},this.setScissor=function(_,G,It,Et){_.isVector4?it.set(_.x,_.y,_.z,_.w):it.set(_,G,It,Et),pt.scissor(Y.copy(it).multiplyScalar(ft()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(_){pt.setScissorTest(St=_)},this.setOpaqueSort=function(_){V=_},this.setTransparentSort=function(_){ht=_},this.getClearColor=function(_){return _.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(_=!0,G=!0,It=!0){let Et=0;if(_){let Lt=!1;if(Ht!==null){let he=Ht.texture.format;Lt=m.has(he)}if(Lt){let he=Ht.texture.type,ye=g.has(he),ge=ae.getClearColor(),we=ae.getClearAlpha(),Ue=ge.r,Ge=ge.g,on=ge.b;ye?(y[0]=Ue,y[1]=Ge,y[2]=on,y[3]=we,L.clearBufferuiv(L.COLOR,0,y)):(R[0]=Ue,R[1]=Ge,R[2]=on,R[3]=we,L.clearBufferiv(L.COLOR,0,R))}else Et|=L.COLOR_BUFFER_BIT}G&&(Et|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),It&&(Et|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Et!==0&&L.clear(Et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),mt=_},this.dispose=function(){e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Re,!1),e.removeEventListener("webglcontextcreationerror",Te,!1),Q!==null&&Q.dispose(),ae.dispose(),ie.dispose(),gt.dispose(),$t.dispose(),Gt.dispose(),P.dispose(),wt.dispose(),W.dispose(),Wt.dispose(),Kt.dispose(),Ut.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",ot),ne.removeEventListener("sessionend",j),J.stop()};function Oe(_){_.preventDefault(),fo("WebGLRenderer: Context Lost."),nt=!0}function Re(){fo("WebGLRenderer: Context Restored."),nt=!1;let _=_t.autoReset,G=te.enabled,It=te.autoUpdate,Et=te.needsUpdate,Lt=te.type;Se(),_t.autoReset=_,te.enabled=G,te.autoUpdate=It,te.needsUpdate=Et,te.type=Lt}function Te(_){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Xe(_){let G=_.target;G.removeEventListener("dispose",Xe),xn(G)}function xn(_){Zn(_),Gt.remove(_)}function Zn(_){let G=Gt.get(_).programs;G!==void 0&&(G.forEach(function(It){Ut.releaseProgram(It)}),(_.isShaderMaterial||_.isNodeMaterial)&&Ut.releaseShaderCache(_))}this.renderBufferDirect=function(_,G,It,Et,Lt,he){G===null&&(G=jt);let ye=Lt.isMesh&&Lt.matrixWorld.determinantAffine()<0,ge=xe(_,G,It,Et,Lt);pt.setMaterial(Et,ye);let we=It.index,Ue=1;if(Et.wireframe===!0){if(we=W.getWireframeAttribute(It),we===void 0)return;Ue=2}let Ge=It.drawRange,on=It.attributes.position,De=Ge.start*Ue,Ke=(Ge.start+Ge.count)*Ue;he!==null&&(De=Math.max(De,he.start*Ue),Ke=Math.min(Ke,(he.start+he.count)*Ue)),we!==null?(De=Math.max(De,0),Ke=Math.min(Ke,we.count)):on!=null&&(De=Math.max(De,0),Ke=Math.min(Ke,on.count));let _n=Ke-De;if(_n<0||_n===1/0)return;Wt.setup(Lt,Et,ge,It,we);let yn,hn=Ft;if(we!==null&&(yn=S.get(we),hn=yt,hn.setIndex(yn)),Lt.isMesh)Et.wireframe===!0?(pt.setLineWidth(Et.wireframeLinewidth*ft()),hn.setMode(L.LINES)):hn.setMode(L.TRIANGLES);else if(Lt.isLine){let En=Et.linewidth;En===void 0&&(En=1),pt.setLineWidth(En*ft()),Lt.isLineSegments?hn.setMode(L.LINES):Lt.isLineLoop?hn.setMode(L.LINE_LOOP):hn.setMode(L.LINE_STRIP)}else Lt.isPoints?hn.setMode(L.POINTS):Lt.isSprite&&hn.setMode(L.TRIANGLES);if(Lt.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))hn.renderMultiDraw(Lt._multiDrawStarts,Lt._multiDrawCounts,Lt._multiDrawCount);else{let En=Lt._multiDrawStarts,Ie=Lt._multiDrawCounts,Xn=Lt._multiDrawCount,ln=we?S.get(we).bytesPerElement:1,di=Gt.get(Et).currentProgram.getUniforms();for(let je=0;je<Xn;je++)di.setValue(L,"_gl_DrawID",je),hn.render(En[je]/ln,Ie[je])}else if(Lt.isInstancedMesh)hn.renderInstances(De,_n,Lt.count);else if(It.isInstancedBufferGeometry){let En=It._maxInstanceCount!==void 0?It._maxInstanceCount:1/0,Ie=Math.min(It.instanceCount,En);hn.renderInstances(De,_n,Ie)}else hn.render(De,_n)};function ps(_,G,It,Et){mt!==null&&_.isNodeMaterial&&mt.setObject(Et,_),Z===!0&&Pt.setState(_,It,!1),_.transparent===!0&&_.side===Le&&_.forceSinglePass===!1?(_.side=wn,_.needsUpdate=!0,pe(_,G,Et),_.side=Rs,_.needsUpdate=!0,pe(_,G,Et),_.side=Le):pe(_,G,Et)}this.compile=function(_,G,It=null){It===null&&(It=_),mt!==null&&mt.renderStart(_,G,It),E=gt.get(It),E.init(G),A.push(E),It.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(G.layers)&&(E.pushLight(Lt),Lt.castShadow&&E.pushShadow(Lt))}),_!==It&&_.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(G.layers)&&(E.pushLight(Lt),Lt.castShadow&&E.pushShadow(Lt))}),E.setupLights(),mt!==null&&mt.updateLights(E.state.lightsArray),Nt=this.localClippingEnabled,Z=Pt.init(this.clippingPlanes,Nt),Z===!0&&Pt.setGlobalState(this.clippingPlanes,G),mt!==null&&te.render(E.state.shadowsArray,It,G);let Et=new Set;return _.traverse(function(Lt){if(!(Lt.isMesh||Lt.isPoints||Lt.isLine||Lt.isSprite))return;let he=Lt.material;if(he)if(Array.isArray(he))for(let ye=0;ye<he.length;ye++){let ge=he[ye];ps(ge,It,G,Lt),Et.add(ge)}else ps(he,It,G,Lt),Et.add(he)}),E=A.pop(),mt!==null&&mt.renderEnd(),Et},this.compileAsync=function(_,G,It=null){let Et=this.compile(_,G,It);return new Promise(Lt=>{function he(){if(Et.forEach(function(ye){let we=Gt.get(ye).currentProgram;(we===void 0||we.isReady())&&Et.delete(ye)}),Et.size===0){Lt(_);return}setTimeout(he,10)}Ct.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let k=null;function q(_){k&&k(_)}function ot(){J.stop()}function j(){J.start()}let J=new cd;J.setAnimationLoop(q),typeof self<"u"&&J.setContext(self),this.setAnimationLoop=function(_){k=_,ne.setAnimationLoop(_),_===null?J.stop():J.start()},ne.addEventListener("sessionstart",ot),ne.addEventListener("sessionend",j),this.render=function(_,G){if(G!==void 0&&G.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(nt===!0)return;mt!==null&&mt.renderStart(_,G);let It=ne.enabled===!0&&ne.isPresenting===!0,Et=Q!==null&&(Ht===null||It)&&Q.begin(U,Ht);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(G),G=ne.getCamera()),_.isScene===!0&&_.onBeforeRender(U,_,G,Ht),E=gt.get(_,A.length),E.init(G),E.state.textureUnits=$t.getTextureUnits(),A.push(E),At.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?dt.setFromArrayCamera(G):et.setFromProjectionMatrix(At,Si,G.reversedDepth),Nt=this.localClippingEnabled,Z=Pt.init(this.clippingPlanes,Nt),D=ie.get(_,x.length),D.init(),x.push(D),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let ye=U.xr.getDepthSensingMesh();ye!==null&&Bt(ye,G,-1/0,U.sortObjects)}Bt(_,G,0,U.sortObjects),D.finish(),mt!==null&&mt.updateLights(E.state.lightsArray),U.sortObjects===!0&&D.sort(V,ht),st=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,st&&ae.addToRenderList(D,_),this.info.autoReset===!0&&this.info.reset(),Z===!0&&Pt.beginShadows();let Lt=E.state.shadowsArray;if(te.render(Lt,_,G),Z===!0&&Pt.endShadows(),(Et&&Q.hasRenderPass())===!1){let ye=D.opaque,ge=D.transmissive;if(E.setupLights(),G.isArrayCamera){let we=G.cameras;if(ge.length>0)for(let Ue=0,Ge=we.length;Ue<Ge;Ue++){let on=we[Ue];Mt(ye,ge,_,on)}st&&ae.render(_);for(let Ue=0,Ge=we.length;Ue<Ge;Ue++){let on=we[Ue];ee(D,_,on,on.viewport)}}else ge.length>0&&Mt(ye,ge,_,G),st&&ae.render(_),ee(D,_,G)}Ht!==null&&xt===0&&($t.updateMultisampleRenderTarget(Ht),$t.updateRenderTargetMipmap(Ht)),Et&&Q.end(U),_.isScene===!0&&_.onAfterRender(U,_,G),Wt.resetDefaultState(),tt=-1,C=null,A.pop(),A.length>0?(E=A[A.length-1],$t.setTextureUnits(E.state.textureUnits),Z===!0&&Pt.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?D=x[x.length-1]:D=null,mt!==null&&mt.renderEnd()};function Bt(_,G,It,Et){if(_.visible===!1)return;if(_.layers.test(G.layers)){if(_.isGroup)It=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(G);else if(_.isLight)E.pushLight(_),_.castShadow&&E.pushShadow(_);else if(_.isSprite){let ye=G.isArrayCamera?dt:et;if(!_.frustumCulled||_.intersectsFrustum(ye)){Et&&qt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(At);let ge=wt.update(_),we=_.material;we.visible&&D.push(_,ge,we,It,qt.z,null,G)}}else if(_.isMesh||_.isLine||_.isPoints){let ye=G.isArrayCamera?dt:et;if(!_.frustumCulled||_.intersectsFrustum(ye)){let ge=wt.update(_),we=_.material;if(Et&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),qt.copy(_.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),qt.copy(ge.boundingSphere.center)),qt.applyMatrix4(_.matrixWorld).applyMatrix4(At)),Array.isArray(we)){let Ue=ge.groups;for(let Ge=0,on=Ue.length;Ge<on;Ge++){let De=Ue[Ge],Ke=we[De.materialIndex];Ke&&Ke.visible&&D.push(_,ge,Ke,It,qt.z,De,G)}}else we.visible&&D.push(_,ge,we,It,qt.z,null,G)}}}let he=_.children;for(let ye=0,ge=he.length;ye<ge;ye++)Bt(he[ye],G,It,Et)}function ee(_,G,It,Et){let{opaque:Lt,transmissive:he,transparent:ye}=_;E.setupLightsView(It),Z===!0&&Pt.setGlobalState(U.clippingPlanes,It),Et&&pt.viewport(F.copy(Et)),Lt.length>0&&de(Lt,G,It),he.length>0&&de(he,G,It),ye.length>0&&de(ye,G,It),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Mt(_,G,It,Et){if((It.isScene===!0?It.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Et.id]===void 0){let De=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Et.id]=new xi(1,1,{generateMipmaps:!0,type:De?Oi:fi,minFilter:Zs,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:an.workingColorSpace})}let he=E.state.transmissionRenderTarget[Et.id],ye=Et.viewport||F;he.setSize(ye.z*U.transmissionResolutionScale,ye.w*U.transmissionResolutionScale);let ge=U.getRenderTarget(),we=U.getActiveCubeFace(),Ue=U.getActiveMipmapLevel();U.setRenderTarget(he),U.getClearColor(B),T=U.getClearAlpha(),T<1&&U.setClearColor(16777215,.5),U.clear(),st&&ae.render(It);let Ge=U.toneMapping;U.toneMapping=Ji;let on=Et.viewport;if(Et.viewport!==void 0&&(Et.viewport=void 0),E.setupLightsView(Et),Z===!0&&Pt.setGlobalState(U.clippingPlanes,Et),de(_,It,Et),$t.updateMultisampleRenderTarget(he),$t.updateRenderTargetMipmap(he),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Ke=0,_n=G.length;Ke<_n;Ke++){let yn=G[Ke],{object:hn,geometry:En,material:Ie,group:Xn}=yn;if(Ie.side===Le&&hn.layers.test(Et.layers)){let ln=Ie.side;Ie.side=wn,Ie.needsUpdate=!0,Qt(hn,It,Et,En,Ie,Xn),Ie.side=ln,Ie.needsUpdate=!0,De=!0}}De===!0&&($t.updateMultisampleRenderTarget(he),$t.updateRenderTargetMipmap(he))}U.setRenderTarget(ge,we,Ue),U.setClearColor(B,T),on!==void 0&&(Et.viewport=on),U.toneMapping=Ge}function de(_,G,It){let Et=G.isScene===!0?G.overrideMaterial:null;for(let Lt=0,he=_.length;Lt<he;Lt++){let ye=_[Lt],{object:ge,geometry:we,group:Ue}=ye,Ge=ye.material;Ge.allowOverride===!0&&Et!==null&&(Ge=Et),ge.layers.test(It.layers)&&Qt(ge,G,It,we,Ge,Ue)}}function Qt(_,G,It,Et,Lt,he){mt!==null&&Lt.isNodeMaterial&&mt.setObject(_,Lt),_.onBeforeRender(U,G,It,Et,Lt,he),_.modelViewMatrix.multiplyMatrices(It.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),Lt.onBeforeRender(U,G,It,Et,_,he),Lt.transparent===!0&&Lt.side===Le&&Lt.forceSinglePass===!1?(Lt.side=wn,Lt.needsUpdate=!0,U.renderBufferDirect(It,G,Et,Lt,_,he),Lt.side=Rs,Lt.needsUpdate=!0,U.renderBufferDirect(It,G,Et,Lt,_,he),Lt.side=Le):U.renderBufferDirect(It,G,Et,Lt,_,he),_.onAfterRender(U,G,It,Et,Lt,he)}function Dt(_){let G=0;for(let It of _)It.texture!==null&&G++;return G}function pe(_,G,It){G.isScene!==!0&&(G=jt);let Et=Gt.get(_),Lt=E.state.lights,he=E.state.shadowsArray,ye=Lt.state.version,ge=Ut.getParameters(_,Lt.state,he,G,It,E.state.lightProbeGridArray),we=Ut.getProgramCacheKey(ge),Ue=Et.programs;Et.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?G.environment:null,Et.fog=G.fog;let Ge=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;Et.envMap=P.get(_.envMap||Et.environment,Ge),Et.envMapRotation=Et.environment!==null&&_.envMap===null?G.environmentRotation:_.envMapRotation,Ue===void 0&&(_.addEventListener("dispose",Xe),Ue=new Map,Et.programs=Ue,Et.programVariants=new Map);let on=Ue.get(we);if(on!==void 0){if(Et.currentProgram===on&&Et.lightsStateVersion===ye)return se(_,ge),on}else ge.uniforms=Ut.getUniforms(_),mt!==null&&_.isNodeMaterial&&mt.build(_,It,ge),_.onBeforeCompile(ge,U),on=Ut.acquireProgram(ge,we),Ue.set(we,on),Et.uniforms=ge.uniforms;let De=Et.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(De.clippingPlanes=Pt.uniform),se(_,ge),Et.needsLights=Ae(_),Et.lightsStateVersion=ye,Et.needsLights&&(De.ambientLightColor.value=Lt.state.ambient,De.sunLights.value=Lt.state.sun,De.sunLightShadows.value=Lt.state.sunShadow,De.directionalLights.value=Lt.state.directional,De.directionalLightShadows.value=Lt.state.directionalShadow,De.spotLights.value=Lt.state.spot,De.spotLightShadows.value=Lt.state.spotShadow,De.rectAreaLights.value=Lt.state.rectArea,De.ltc_1.value=Lt.state.rectAreaLTC1,De.ltc_2.value=Lt.state.rectAreaLTC2,De.pointLights.value=Lt.state.point,De.pointLightShadows.value=Lt.state.pointShadow,De.hemisphereLights.value=Lt.state.hemi,De.sunShadowMatrix.value=Lt.state.sunShadowMatrix,De.sunShadowCascade.value=Lt.state.sunShadowCascade,De.directionalShadowMatrix.value=Lt.state.directionalShadowMatrix,De.spotLightMatrix.value=Lt.state.spotLightMatrix,De.spotLightMap.value=Lt.state.spotLightMap,De.pointShadowMatrix.value=Lt.state.pointShadowMatrix),Et.numLightProbeGrids=Dt(E.state.lightProbeGridArray),Et.currentProgram=on,Et.uniformsList=null,on}function me(_,G,It,Et,Lt){let he=Gt.get(_),ye=he.currentProgram.id+","+Et+","+Lt,ge=he.programVariants.get(ye);return ge===void 0?(ge=pe(_,G,It),he.programVariants.set(ye,ge)):(he.currentProgram=ge,he.uniformsList=null,he.outputColorSpace=Et,he.toneMapping=Lt),ge}function le(_){if(_.uniformsList===null){let G=_.currentProgram.getUniforms();_.uniformsList=Vr.seqWithValue(G.seq,_.uniforms)}return _.uniformsList}function se(_,G){let It=Gt.get(_);It.outputColorSpace=G.outputColorSpace,It.batching=G.batching,It.batchingColor=G.batchingColor,It.instancing=G.instancing,It.instancingColor=G.instancingColor,It.instancingMorph=G.instancingMorph,It.skinning=G.skinning,It.morphTargets=G.morphTargets,It.morphNormals=G.morphNormals,It.morphColors=G.morphColors,It.morphTargetsCount=G.morphTargetsCount,It.numClippingPlanes=G.numClippingPlanes,It.numIntersection=G.numClipIntersection,It.vertexAlphas=G.vertexAlphas,It.vertexTangents=G.vertexTangents,It.toneMapping=G.toneMapping}function xe(_,G,It,Et,Lt){G.isScene!==!0&&(G=jt),$t.resetTextureUnits();let he=G.fog,ye=Et.isMeshStandardMaterial||Et.isMeshLambertMaterial||Et.isMeshPhongMaterial?G.environment:null,ge=Ht===null?U.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:an.workingColorSpace,we=Et.isMeshStandardMaterial||Et.isMeshLambertMaterial&&!Et.envMap||Et.isMeshPhongMaterial&&!Et.envMap,Ue=P.get(Et.envMap||ye,we),Ge=Et.vertexColors===!0&&!!It.attributes.color&&It.attributes.color.itemSize===4,on=!!It.attributes.tangent&&(!!Et.normalMap||Et.anisotropy>0),De=!!It.morphAttributes.position,Ke=!!It.morphAttributes.normal,_n=!!It.morphAttributes.color,yn=Ji;Et.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(yn=U.toneMapping);let hn=It.morphAttributes.position||It.morphAttributes.normal||It.morphAttributes.color,En=hn!==void 0?hn.length:0,Ie=Gt.get(Et),Xn=E.state.lights;if(Z===!0&&(Nt===!0||_!==C)){let pn=_===C&&Et.id===tt;Pt.setState(Et,_,pn)}let ln=!1,di=!1;Et.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Xn.state.version||Lt.isBatchedMesh&&Ie.batching===!1||!Lt.isBatchedMesh&&Ie.batching===!0||Lt.isBatchedMesh&&Ie.batchingColor===!0&&Lt._colorsTexture===null||Lt.isBatchedMesh&&Ie.batchingColor===!1&&Lt._colorsTexture!==null||Lt.isInstancedMesh&&Ie.instancing===!1||!Lt.isInstancedMesh&&Ie.instancing===!0||Lt.isSkinnedMesh&&Ie.skinning===!1||!Lt.isSkinnedMesh&&Ie.skinning===!0||Lt.isInstancedMesh&&Ie.instancingColor===!0&&Lt.instanceColor===null||Lt.isInstancedMesh&&Ie.instancingColor===!1&&Lt.instanceColor!==null||Lt.isInstancedMesh&&Ie.instancingMorph===!0&&Lt.morphTexture===null||Lt.isInstancedMesh&&Ie.instancingMorph===!1&&Lt.morphTexture!==null||Ie.envMap!==Ue||Et.fog===!0&&Ie.fog!==he||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Pt.numPlanes||Ie.numIntersection!==Pt.numIntersection)||Ie.vertexAlphas!==Ge||Ie.vertexTangents!==on||Ie.morphTargets!==De||Ie.morphNormals!==Ke||Ie.morphColors!==_n||Ie.morphTargetsCount!==En||Ie.numLightProbeGrids!==Dt(E.state.lightProbeGridArray)?ln=!0:(Ie.outputColorSpace!==ge||Ie.toneMapping!==yn)&&(di=!0):(ln=!0,Ie.__version=Et.version);let je=Ie.currentProgram;(ln===!0||di===!0)&&(je=di===!0?me(Et,G,Lt,ge,yn):pe(Et,G,Lt),mt&&Et.isNodeMaterial&&mt.onUpdateProgram(Et,je,Ie));let Bn=!1,Jn=!1,ii=!1,tn=je.getUniforms(),Tn=Ie.uniforms;if(pt.useProgram(je.program)&&(Bn=!0,Jn=!0,ii=!0),Et.id!==tt&&(tt=Et.id,Jn=!0),Bn||C!==_){pt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),tn.setValue(L,"projectionMatrix",_.projectionMatrix),tn.setValue(L,"viewMatrix",_.matrixWorldInverse);let Rn=tn.map.cameraPosition;Rn!==void 0&&Rn.setValue(L,Yt.setFromMatrixPosition(_.matrixWorld)),zt.logarithmicDepthBuffer&&tn.setValue(L,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(Et.isMeshPhongMaterial||Et.isMeshToonMaterial||Et.isMeshLambertMaterial||Et.isMeshBasicMaterial||Et.isMeshStandardMaterial||Et.isShaderMaterial)&&tn.setValue(L,"isOrthographic",_.isOrthographicCamera===!0),C!==_&&(C=_,Jn=!0,ii=!0)}if(Ie.needsLights&&(Xn.state.sunShadowMap.length>0&&tn.setValue(L,"sunShadowMap",Xn.state.sunShadowMap,$t),Xn.state.directionalShadowMap.length>0&&tn.setValue(L,"directionalShadowMap",Xn.state.directionalShadowMap,$t),Xn.state.spotShadowMap.length>0&&tn.setValue(L,"spotShadowMap",Xn.state.spotShadowMap,$t),Xn.state.pointShadowMap.length>0&&tn.setValue(L,"pointShadowMap",Xn.state.pointShadowMap,$t)),Lt.isSkinnedMesh){tn.setOptional(L,Lt,"bindMatrix"),tn.setOptional(L,Lt,"bindMatrixInverse");let pn=Lt.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),tn.setValue(L,"boneTexture",pn.boneTexture,$t))}Lt.isBatchedMesh&&(tn.setOptional(L,Lt,"batchingTexture"),tn.setValue(L,"batchingTexture",Lt._matricesTexture,$t),tn.setOptional(L,Lt,"batchingIdTexture"),tn.setValue(L,"batchingIdTexture",Lt._indirectTexture,$t),tn.setOptional(L,Lt,"batchingColorTexture"),Lt._colorsTexture!==null&&tn.setValue(L,"batchingColorTexture",Lt._colorsTexture,$t));let ui=It.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&H.update(Lt,It,je),(Jn||Ie.receiveShadow!==Lt.receiveShadow)&&(Ie.receiveShadow=Lt.receiveShadow,tn.setValue(L,"receiveShadow",Lt.receiveShadow)),(Et.isMeshStandardMaterial||Et.isMeshLambertMaterial||Et.isMeshPhongMaterial)&&Et.envMap===null&&G.environment!==null&&(Tn.envMapIntensity.value=G.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=Hx()),Jn){if(tn.setValue(L,"toneMappingExposure",U.toneMappingExposure),Ie.needsLights&&ue(Tn,ii),he&&Et.fog===!0&&re.refreshFogUniforms(Tn,he),re.refreshMaterialUniforms(Tn,Et,N,w,E.state.transmissionRenderTarget[_.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let pn=M,Rn=0;for(let $n of E.state.lightProbeGridArray)$n.texture!==null&&(pn.textures[Rn]=$n.texture,pn.min[Rn]=$n.boundingBox.min,pn.max[Rn]=$n.boundingBox.max,pn.resolution[Rn]=$n.resolution,pn.intensity[Rn]=$n.intensity,Rn++);for(let $n in pn)pn[$n].length=Rn;Tn.probesSH.value=pn.textures,Tn.probesMin.value=pn.min,Tn.probesMax.value=pn.max,Tn.probesResolution.value=pn.resolution,Tn.probesIntensity.value=pn.intensity}Vr.upload(L,le(Ie),Tn,$t)}if(Et.isShaderMaterial&&Et.uniformsNeedUpdate===!0&&(Vr.upload(L,le(Ie),Tn,$t),Et.uniformsNeedUpdate=!1),Et.isSpriteMaterial&&tn.setValue(L,"center",Lt.center),tn.setValue(L,"modelViewMatrix",Lt.modelViewMatrix),tn.setValue(L,"normalMatrix",Lt.normalMatrix),tn.setValue(L,"modelMatrix",Lt.matrixWorld),Et.uniformsGroups!==void 0){let pn=Et.uniformsGroups;for(let Rn=0,$n=pn.length;Rn<$n;Rn++){let tr=pn[Rn];Kt.update(tr,je),Kt.bind(tr,je)}}return je}function ue(_,G){_.ambientLightColor.needsUpdate=G,_.sunLights.needsUpdate=G,_.sunLightShadows.needsUpdate=G,_.directionalLights.needsUpdate=G,_.directionalLightShadows.needsUpdate=G,_.pointLights.needsUpdate=G,_.pointLightShadows.needsUpdate=G,_.spotLights.needsUpdate=G,_.spotLightShadows.needsUpdate=G,_.rectAreaLights.needsUpdate=G,_.hemisphereLights.needsUpdate=G}function Ae(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return bt},this.getActiveMipmapLevel=function(){return xt},this.getRenderTarget=function(){return Ht},this.setRenderTargetTextures=function(_,G,It){let Et=Gt.get(_);Et.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,Et.__autoAllocateDepthBuffer===!1&&(Et.__useRenderToTexture=!1),Gt.get(_.texture).__webglTexture=G,Gt.get(_.depthTexture).__webglTexture=Et.__autoAllocateDepthBuffer?void 0:It,Et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,G){let It=Gt.get(_);It.__webglFramebuffer=G,It.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(_,G=0,It=0){Ht=_,bt=G,xt=It;let Et=null,Lt=!1,he=!1;if(_){let ge=Gt.get(_);if(ge.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(L.FRAMEBUFFER,ge.__webglFramebuffer),F.copy(_.viewport),Y.copy(_.scissor),$=_.scissorTest,pt.viewport(F),pt.scissor(Y),pt.setScissorTest($),tt=-1;return}else if(ge.__webglFramebuffer===void 0)$t.setupRenderTarget(_);else if(ge.__hasExternalTextures)$t.rebindTextures(_,Gt.get(_.texture).__webglTexture,Gt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ge=_.depthTexture;if(ge.__boundDepthTexture!==Ge){if(Ge!==null&&Gt.has(Ge)&&(_.width!==Ge.image.width||_.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(_)}}let we=_.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(he=!0);let Ue=Gt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ue[G])?Et=Ue[G][It]:Et=Ue[G],Lt=!0):_.samples>0&&$t.useMultisampledRTT(_)===!1?Et=Gt.get(_).__webglMultisampledFramebuffer:Array.isArray(Ue)?Et=Ue[It]:Et=Ue,F.copy(_.viewport),Y.copy(_.scissor),$=_.scissorTest}else F.copy(at).multiplyScalar(N).round(),Y.copy(it).multiplyScalar(N).round(),$=St;if(It!==0&&(Et=lt),pt.bindFramebuffer(L.FRAMEBUFFER,Et)&&pt.drawBuffers(_,Et),pt.viewport(F),pt.scissor(Y),pt.setScissorTest($),Lt){let ge=Gt.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+G,ge.__webglTexture,It)}else if(he){let ge=G;for(let we=0;we<_.textures.length;we++){let Ue=Gt.get(_.textures[we]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+we,Ue.__webglTexture,It,ge)}}else if(_!==null&&It!==0){let ge=Gt.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ge.__webglTexture,It)}tt=-1};function Ze(_){let G=Gt.get(_);return(G.__readFormat!==_.format||G.__readType!==_.type)&&(G.__readFormat=_.format,G.__readType=_.type,G.__formatReadable=zt.textureFormatReadable(_.format),G.__typeReadable=zt.textureTypeReadable(_.type)),G}this.readRenderTargetPixels=function(_,G,It,Et,Lt,he,ye,ge=0){if(!(_&&_.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Gt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),Array.isArray(we)&&(we=we[0]),we){let Ue=pt.getBoundFramebuffer(L.READ_FRAMEBUFFER);pt.bindFramebuffer(L.READ_FRAMEBUFFER,we);try{let Ge=_.textures[ge],on=Ge.format,De=Ge.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ge);let Ke=Ze(Ge);if(Ke.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=_.width-Et&&It>=0&&It<=_.height-Lt&&L.readPixels(G,It,Et,Lt,Vt.convert(on),Vt.convert(De),he)}finally{pt.bindFramebuffer(L.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(_,G,It,Et,Lt,he,ye,ge=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Gt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),Array.isArray(we)&&(we=we[0]),we)if(G>=0&&G<=_.width-Et&&It>=0&&It<=_.height-Lt){let Ue=pt.getBoundFramebuffer(L.READ_FRAMEBUFFER);pt.bindFramebuffer(L.READ_FRAMEBUFFER,we);let Ge=_.textures[ge],on=Ge.format,De=Ge.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ge);let Ke=Ze(Ge);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _n=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,_n),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),L.readPixels(G,It,Et,Lt,Vt.convert(on),Vt.convert(De),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(L.READ_FRAMEBUFFER,Ue);let yn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Cf(L,yn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,_n),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(_n),L.deleteSync(yn),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,G=null,It=0){let Et=Math.pow(2,-It),Lt=Math.floor(_.image.width*Et),he=Math.floor(_.image.height*Et),ye=G!==null?G.x:0,ge=G!==null?G.y:0;$t.setTexture2D(_,0),pt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,It,0,0,ye,ge,Lt,he),pt.unbindTexture()},this.copyTextureToTexture=function(_,G,It=null,Et=null,Lt=0,he=0){let ye,ge,we,Ue,Ge,on,De,Ke,_n,yn=_.isCompressedTexture?_.mipmaps[he]:_.image;if(It!==null)ye=It.max.x-It.min.x,ge=It.max.y-It.min.y,we=It.isBox3?It.max.z-It.min.z:1,Ue=It.min.x,Ge=It.min.y,on=It.isBox3?It.min.z:0;else{let tn=Math.pow(2,-Lt);ye=Math.floor(_.width*tn),ge=Math.floor(_.height*tn),_.isDataArrayTexture?we=yn.depth:_.isData3DTexture?we=Math.floor(yn.depth*tn):we=1,Ue=0,Ge=0,on=0}Et!==null?(De=Et.x,Ke=Et.y,_n=Et.z):(De=0,Ke=0,_n=0);let hn=Vt.convert(G.format),En=Vt.convert(G.type),Ie;G.isData3DTexture?($t.setTexture3D(G,0),Ie=L.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?($t.setTexture2DArray(G,0),Ie=L.TEXTURE_2D_ARRAY):($t.setTexture2D(G,0),Ie=L.TEXTURE_2D),pt.activeTexture(L.TEXTURE0),pt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),pt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),pt.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment);let Xn=pt.getParameter(L.UNPACK_ROW_LENGTH),ln=pt.getParameter(L.UNPACK_IMAGE_HEIGHT),di=pt.getParameter(L.UNPACK_SKIP_PIXELS),je=pt.getParameter(L.UNPACK_SKIP_ROWS),Bn=pt.getParameter(L.UNPACK_SKIP_IMAGES);pt.pixelStorei(L.UNPACK_ROW_LENGTH,yn.width),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yn.height),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,Ue),pt.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,on);let Jn=_.isDataArrayTexture||_.isData3DTexture,ii=G.isDataArrayTexture||G.isData3DTexture;if(_.isDepthTexture){let tn=Gt.get(_),Tn=Gt.get(G),ui=Gt.get(tn.__renderTarget),pn=Gt.get(Tn.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,ui.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let Rn=0;Rn<we;Rn++)Jn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gt.get(_).__webglTexture,Lt,on+Rn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gt.get(G).__webglTexture,he,_n+Rn)),L.blitFramebuffer(Ue,Ge,Ue+ye,Ge+ge,De,Ke,De+ye,Ke+ge,L.DEPTH_BUFFER_BIT,L.NEAREST);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Lt!==0||_.isRenderTargetTexture||Gt.has(_)){let tn=Gt.get(_),Tn=Gt.get(G);pt.bindFramebuffer(L.READ_FRAMEBUFFER,Rt),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ct);for(let ui=0;ui<we;ui++)Jn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tn.__webglTexture,Lt,on+ui):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,tn.__webglTexture,Lt),ii?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tn.__webglTexture,he,_n+ui):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Tn.__webglTexture,he),Lt!==0?L.blitFramebuffer(Ue,Ge,Ue+ye,Ge+ge,De,Ke,De+ye,Ke+ge,L.COLOR_BUFFER_BIT,L.NEAREST):ii?L.copyTexSubImage3D(Ie,he,De,Ke,_n+ui,Ue,Ge,ye,ge):L.copyTexSubImage2D(Ie,he,De,Ke,Ue,Ge,ye,ge);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ii?_.isDataTexture||_.isData3DTexture?L.texSubImage3D(Ie,he,De,Ke,_n,ye,ge,we,hn,En,yn.data):G.isCompressedArrayTexture?L.compressedTexSubImage3D(Ie,he,De,Ke,_n,yn.width,yn.height,we,hn,yn.data):L.texSubImage3D(Ie,he,De,Ke,_n,ye,ge,we,hn,En,yn):_.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,he,De,Ke,ye,ge,hn,En,yn.data):_.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,he,De,Ke,yn.width,yn.height,hn,yn.data):L.texSubImage2D(L.TEXTURE_2D,he,De,Ke,ye,ge,hn,En,yn);pt.pixelStorei(L.UNPACK_ROW_LENGTH,Xn),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ln),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,di),pt.pixelStorei(L.UNPACK_SKIP_ROWS,je),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,Bn),he===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&L.generateMipmap(Ie),pt.unbindTexture()},this.initRenderTarget=function(_){Gt.get(_).__webglFramebuffer===void 0&&$t.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?$t.setTextureCube(_,0):_.isData3DTexture?$t.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?$t.setTexture2DArray(_,0):$t.setTexture2D(_,0),pt.unbindTexture()},this.resetState=function(){bt=0,xt=0,Ht=null,pt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=an._getDrawingBufferColorSpace(t),e.unpackColorSpace=an._getUnpackColorSpace()}};function gc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new un;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=vd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let b=0;b<o[h].length;++b)d.push(o[h][b][u]);let p=vd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function vd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?ci:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Sn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let b=h.getComponent(u,p);a.setComponent(u+f,p,b)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Wx=new Float64Array(1),tM=new Int32Array(Wx.buffer);var Ai=Math.PI/180,ti=Math.SQRT1_2,ei=200,Pn=(i,t,e=0)=>new rt(i,e,-t),Un=(i,t,e)=>i+(t-i)*e,Ds=(i,t,e)=>Math.max(t,Math.min(e,i)),qh=(i,t,e)=>{let n=Ds((i-t)/(e-t),0,1);return n*n*(3-2*n)},ea=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n};function Xr(i,t,e=0){let n=[["#121d10","#1f3119","#2f4724","#42602f","#587a3d"],["#111c12","#1c2f1c","#2a4327","#3b5a32","#4f713e"],["#161f10","#27381a","#3a5025","#516a31","#6a823f"]][e%3];return i(448,576,(s,r,o)=>{s.clearRect(0,0,r,o);let a=r/2,l=o*.03,c=o*(.62+t()*.1);s.lineCap="round";let h=(u,d,p,b,m)=>{s.strokeStyle="#4c463e",s.lineWidth=m,s.beginPath(),s.moveTo(u,d),s.quadraticCurveTo(Un(u,p,.25),Un(d,b,.6),p,b),s.stroke()};h(a,o,a+(t()-.5)*14,o*.4,15);for(let u=0;u<7;u++)h(a,o*(.72-u*.04),a+(u%2?1:-1)*r*(.14+t()*.22),o*(.5-t()*.22),6);let f=[];for(let u=0;u<34;u++){let d=t(),p=Un(l+34,c,d),b=r*.5*Math.sin(Math.PI*Ds(.24+d*.66,0,1))**.7-34,m=a+(t()*2-1)*Math.max(8,b),g=26+t()*28;f.push([m,p,g])}f.sort((u,d)=>d[1]-u[1]);for(let[u,d,p]of f)for(let b=0;b<230;b++){let m=t()*6.283,g=Math.sqrt(t())*p,y=Math.cos(m)*g,R=Math.sin(m)*g*.8,M=(-y*.5-R)/p*.5+.4+(1-d/o)*.2+(t()-.5)*.34;s.fillStyle=n[Ds(Math.floor(M*5),0,4)],s.fillRect(u+y,d+R,1.6+t()*3,1.4+t()*2.6)}s.globalCompositeOperation="destination-out";for(let u=0;u<40;u++)s.beginPath(),s.ellipse(t()*r,Un(l,c,t()),1.5+t()*4,1.5+t()*3,0,0,7),s.fill();s.globalCompositeOperation="source-over"})}function Ks(i,t,e=1){return i(384,768,(n,s,r)=>{n.clearRect(0,0,s,r);let o=s/2,a=r*(e?.74:.56);n.lineCap="round";let l=n.createLinearGradient(o-8,0,o+8,0);l.addColorStop(0,"#6b6054"),l.addColorStop(1,"#38302a"),n.fillStyle=l,n.beginPath(),n.moveTo(o-9,r),n.lineTo(o-1.5,r*.03),n.lineTo(o+1.5,r*.03),n.lineTo(o+9,r),n.fill(),n.strokeStyle="#55493f";for(let h=0;h<9;h++){let f=Un(a,r*.93,t()),u=t()<.5?-1:1;n.lineWidth=2,n.beginPath(),n.moveTo(o,f),n.lineTo(o+u*(10+t()*34),f-3+t()*10),n.stroke()}let c=[];for(let h=a;h>r*.035;h-=r*(.017+t()*.03)){let f=1-h/a,u=s*.47*Math.min(1,.26+1.25*(1-f))*(f<.16?.72:1);for(let d of[-1,1]){if(t()<.17)continue;let p=u*(.32+t()**.8*.68),b=p*(.04+t()*.34),m=t()*16-8,g=y=>[o+d*y*p,h+m*y+y*8-y*y*b];n.strokeStyle="#40372f",n.lineWidth=3.4*(1-f*.6),n.beginPath(),n.moveTo(o,h);for(let y=.25;y<=1;y+=.25)n.lineTo(...g(y));n.stroke();for(let y=.16;y<=1;y+=6.5/p){let[R,M]=g(y);c.push([R,M,6+7*Math.sin(Math.PI*Math.min(1,y*.9+.08))])}}c.push([o,h-3,8])}for(let[h,f,u]of c)for(let d=0;d<30;d++){let p=(t()*2-1)*u*1.35,b=(t()*1.1-.8)*u*.8,m=.42-b/u*.5+(t()-.5)*.4-p/u*.08,g=-Math.PI/2+(t()-.5)*1.9;n.strokeStyle=["#13211a","#1e3323","#2b472d","#3b5c39","#527650"][Ds(Math.floor(m*5),0,4)],n.lineWidth=1.5,n.beginPath(),n.moveTo(h+p,f+b),n.lineTo(h+p+Math.cos(g)*6.5,f+b+Math.sin(g)*6.5),n.stroke()}})}function Qs(i,t,e,n=.2){return i(192,192,(s,r)=>{s.clearRect(0,0,r,r);let o=Array.from({length:13},()=>1-t()*n),a=l=>{let c=(l/6.2832%1+1)%1*13,h=Math.floor(c);return Un(o[h],o[(h+1)%13],c-h)};for(let l=0;l<5200;l++){let c=t()*6.2832,h=Math.sqrt(t()),f=h*r*.48*a(c),u=Math.sin(c*5+h*7)*.16+Math.cos(c*3-h*11)*.13,d=.56-h*.28+u+Math.cos(c+2.3)*h*.16+(t()-.5)*.3;s.fillStyle=e[Ds(Math.floor(d*5),0,4)],s.fillRect(r/2+Math.cos(c)*f,r/2+Math.sin(c)*f,2+t()*3,2+t()*3)}})}function Yh(i,t,e=62){let n=[[0,0]],s=(o,a)=>[Math.sin(a*Ai)*o,Math.cos(a*Ai)*o];for(let o of[t*.35,t*.65,t*.98])for(let a=-45;a<=45;a+=7.5)n.push(s(o,a));for(let o of[-1,1])n.push([o*e,26],[o*40,6]);let r=(o,a,l)=>{let c=o.x,h=-o.z,f=Math.atan2(a.x-c,-a.z-h),u=n.map(([p,b])=>[Math.atan2(p-c,b-h),Math.hypot(p-c,b-h)]),d=(p,b)=>Math.abs(((p-b)/Ai+540)%360-180);return l.map(([p,b,m])=>{let g=p.x-c,y=-p.z-h,R=Math.hypot(g,y),M=Math.atan2(g,y);if(R<120&&d(M,f)<85||R<b*.9)return!0;let D=Math.atan(b*.5/R)/Ai+1.5;return u.some(([E,x])=>R<x&&d(M,E)<D&&o.y*(1-R/x)<p.y+m*.97)})};return o=>{let a=null;return l=>l?r(l.E,l.A,o):a??=i.map(([c,h])=>r(c,h,o)).reduce((c,h)=>c.map((f,u)=>f||h[u]))}}function Md({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,people:a,by:l,many:c,put:h,run:f,link:u,pipe:d,box:p,offOf:b,alongOf:m,later:g,woods:y,cross:R,flagpole:M}){let D=(st,ft={})=>n(st,{side:Le,...ft}),E=(st,ft)=>[(st-ft)*ti,(st+ft)*ti],x=(st,ft)=>E((945-ft)*.2404,(1012-st)*.2404),A=(st,ft)=>E((1166-ft)*.961,(572-st)*.961),Q=(st,ft)=>-10.5*qh(b(-1,st,ft),41,70)*(1-qh(m(-1,st,ft),215,290))*(1-qh(-m(-1,st,ft),16,54)),U=(st,ft,L=0)=>Pn(st,ft,L+Q(st,ft)),nt=(st,ft)=>[(-112-ft-st)*ti,(-88-ft+st)*ti],mt=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]].map(st=>nt(...st)),lt=[[400,-306],[450,-309],[510,-319],[580,-338]].map(st=>nt(...st)),Rt=[[130,690],[195,705],[172,800],[160,900],[160,1045],[135,1045],[95,960],[75,850],[105,760]].map(st=>x(...st)),ct=[[1075,235],[1105,235],[1130,420],[1150,520],[1140,620],[1118,560],[1092,400]].map(st=>x(...st)),bt=(st,ft,L,Ot,Ct)=>{let zt=[];for(let[pt,_t,Gt]of[[L-Ct,ft+Ct,-90],[L-Ct,Ot-Ct,0],[st+Ct,Ot-Ct,90],[st+Ct,ft+Ct,180]])for(let $t=0;$t<=8;$t++){let P=(Gt+$t*11.25)*Ai;zt.push(A(pt+Math.cos(P)*Ct,_t+Math.sin(P)*Ct))}return zt},xt=bt(630,852,1030,1256,74),Ht=bt(648,874,1012,1238,58),tt=[[1058,770],[1070,860],[1088,960],[1112,1040],[1160,1120]].map(st=>A(...st)),C=(st,ft)=>A(992-ft/.961,1039-st/.961),F=[A(772,1259.5),...bt(626.5,848.5,1033.5,1259.5,77).slice(18),A(802,848.5)],Y=[18.2,-56.8],$=(()=>{let st=(ft,L)=>{let Ot=[];for(let Ct=1;Ct<ft.length;Ct++){let[zt,pt]=[ft[Ct-1],ft[Ct]],_t=Math.ceil(Math.hypot(pt[0]-zt[0],pt[1]-zt[1])*4);Ot.push(zt);for(let Gt=0;Gt<=_t;Gt++){let $t=[Un(zt[0],pt[0],Gt/_t),Un(zt[1],pt[1],Gt/_t)];if(Math.hypot($t[0]-Y[0],$t[1]-Y[1])<L)return Ot.push($t),Ot}}return Ot};return[st(F,5),st([...F].reverse(),5)]})(),B=[[70,112,21,10,.3],[118,128,25,10,-.2],[16,138,18,9,.5],[172,108,15,7,.1],[92,164,22,10,-.4],[140,176,16,8,.2]].map(([st,ft,L,Ot,Ct])=>{let[zt,pt]=[-(st+ft)*ti,(st-ft)*ti];return{x:zt,y:pt,r:L,q:Ot,t:Ct}}),T=(st,ft=-45,L=45,Ot=30)=>Array.from({length:Ot+1},(Ct,zt)=>t(st,Un(ft,L,zt/Ot)));{let Ot=r(2048,2048,(_t,Gt)=>{let $t=Gt/1100,P=(gt,Pt)=>[(gt- -550)*$t,Gt-(Pt- -430)*$t],S=gt=>{_t.beginPath(),gt.forEach((Pt,te)=>_t[te?"lineTo":"moveTo"](...P(...Pt))),_t.closePath()},W=(gt,Pt,te=0)=>{if(S(gt),_t.fillStyle=Pt,_t.fill(),te){_t.strokeStyle=Pt,_t.lineJoin="round";for(let[ae,H]of[[1,.5],[2,.25]])_t.globalAlpha=H,_t.lineWidth=te*ae*$t,_t.stroke();_t.globalAlpha=1}},wt=(gt,Pt,te,ae,H,Ft,yt,Vt,Wt)=>{for(let Kt=0;Kt<gt;Kt++){let Se=Un(ae,Ft,o()),ne=Un(H,yt,o());if(Wt&&!Wt(Se,ne))continue;let[Oe,Re]=P(Se,ne);_t.globalAlpha=te*(.4+o()*.6),_t.fillStyle=Pt[Math.floor(o()*Pt.length)],_t.fillRect(Oe,Re,(.5+o()*Vt)*$t,(.5+o()*Vt*.7)*$t)}_t.globalAlpha=1},Ut=(gt,Pt,te)=>{_t.strokeStyle=Pt,_t.lineWidth=te*$t,_t.lineCap=_t.lineJoin="round",_t.beginPath(),gt.forEach((ae,H)=>_t[H?"lineTo":"moveTo"](...P(...ae))),_t.stroke()};_t.fillStyle="#465026",_t.fillRect(0,0,Gt,Gt),wt(42e3,["#5c6c30","#39441f","#665b38","#4f6330","#75654180"],.6,-550,-430,550,670,3);for(let gt of B){let[Pt,te]=P(gt.x,gt.y);_t.save(),_t.translate(Pt,te),_t.rotate(gt.t);for(let[ae,H]of[[1.5,"rgba(58,48,28,.7)"],[1.22,"rgba(40,40,24,.9)"],[1,"#39453f"],[.8,"#4c5d5c"]])_t.beginPath(),_t.ellipse(0,0,gt.r*ae*$t,gt.q*ae*$t,0,0,7),_t.fillStyle=H,_t.fill();_t.restore()}let re=(gt,Pt)=>Pt.map(([te,ae])=>[gt*(te+gt*gt*ae)*ti,(te-ae)*ti]);W([...re(-1,[[24,40],[70,40],[ei,26]]),...T(ei+13),...re(1,[[ei,52],[100,42],[24,38]]),[0,0]],"#566d2e",3),wt(5e3,["#6d8038","#475c26","#7b7a45"],.4,-190,-20,210,230,2,(gt,Pt)=>Math.hypot(gt,Pt)<230&&Pt>8),W([...re(-1,[[52,21],[52,37],[20,41],[-14,38]]),[-24,-55],[22,-55],...re(1,[[-14,38],[20,42],[50,38],[50,27]]),[0,-10]],"#8b8272",6),wt(3600,["#a69c8a","#6f6757","#7c7a5a","#978b76"],.5,-80,-60,80,20,1.6,(gt,Pt)=>b(1,gt,Pt)>24&&b(1,gt,Pt)<44&&gt>0||b(-1,gt,Pt)>21&&b(-1,gt,Pt)<42&&gt<0||Pt<-20&&Math.abs(gt)<26),Ut([[6,-50],Y,[23,-61]],"#8b8272",11),Ut([[8,-51],Y,[23,-61]],"#968c7a",6),W(xt,"#4d4a48"),W(Ht,"#587530"),wt(5e3,["#6f8a40","#4d6a2c","#7d8748"],.35,40,-300,420,330,4,(gt,Pt)=>ea(Ht,gt,Pt));for(let gt of[[-207,207],[181,181]])Ut([C(Math.sign(gt[0])*60,60),C(...gt)],"#f1eee2",.9);Ut(tt,"#b3a78f",25),Ut(tt,"#77756f",15),Ut([[430,268],[560,150],[650,98],[760,62],[900,46],[1120,66]].map(gt=>x(...gt)),"#8f8a5c",11);let ie="#a89b82";Ut(lt,"#8f8571",33),Ut(lt,"#a0978a",25),W(mt,"#978d7b",4);{let gt=mt.map(H=>H[0]),Pt=mt.map(H=>H[1]),te=[Math.min(...gt),Math.min(...Pt),Math.max(...gt),Math.max(...Pt)],ae=(H,Ft)=>ea(mt,H,Ft);_t.save(),S(mt),_t.clip();for(let H=0;H<90;H++){let[Ft,yt]=P(Un(te[0],te[2],o()),Un(te[1],te[3],o())),Vt=(7+o()*20)*$t,Wt=_t.createRadialGradient(Ft,yt,0,Ft,yt,Vt),Kt=H%3?"124,108,84":"186,177,162";Wt.addColorStop(0,`rgba(${Kt},.34)`),Wt.addColorStop(1,`rgba(${Kt},0)`),_t.fillStyle=Wt,_t.fillRect(Ft-Vt,yt-Vt,Vt*2,Vt*2)}for(let H of[-9,-3.6,2.2,7.6])Ut([[430,-304+H*.6],[300,-300+H],[215,-292+H],[212+H,-262],[208+H,-220],[214+H,-186]].map(Ft=>nt(...Ft)),"rgba(196,188,174,.17)",3.4);_t.restore(),wt(15e3,["#c9c1b2","#6c6354","#857a68","#b3a998","#554e42"],.5,...te,1.3,ae),wt(700,["#5f6b34","#77803f"],.5,...te,3,(H,Ft)=>ae(H,Ft)&&!ae(H+7,Ft)|!ae(H-7,Ft)|!ae(H,Ft+7)|!ae(H,Ft-7))}W(Rt,ie,3),W(ct,"#b09f7f",2.5);for(let gt of[Rt,ct]){let Pt=gt.map(ae=>ae[0]),te=gt.map(ae=>ae[1]);wt(2600,["#d9cdb3","#8d8068","#a5977b","#75705f"],.5,Math.min(...Pt),Math.min(...te),Math.max(...Pt),Math.max(...te),1.6,(ae,H)=>ea(gt,ae,H))}});Ot.anisotropy=8;let Ct=150,zt=new In(1100,1100,Ct,Ct);zt.rotateX(-Math.PI/2);let pt=zt.attributes.position;for(let _t=0;_t<pt.count;_t++){let Gt=pt.getX(_t)+-550+550,$t=-pt.getZ(_t)+-430+1100/2,P=U(Gt,$t,-.25);pt.setXYZ(_t,P.x,P.y,P.z)}zt.computeVertexNormals(),e(zt,new $e({map:Ot,roughness:1}),!1)}{let st=B.map(L=>[U(L.x,L.y,.02),L.r*.97,1,L.q*.97,L.t]),ft=new us(1,28);ft.rotateX(-Math.PI/2),c(ft,n("#56696b",{roughness:.12,metalness:.55}),st)}{let ft=4.452173913043478,L=r(1024,1024,(W,wt)=>{let Ut=(Ft,yt)=>[(Ft+115)*ft,wt-(yt+34)*ft],re=(Ft,yt,Vt,Wt)=>{W.beginPath(),W.arc(...Ut(Ft,yt),Vt*ft,0,7),W.fillStyle=Wt,W.fill()},ie=(Ft,yt,Vt)=>{W.strokeStyle=yt,W.lineWidth=Vt*ft,W.lineCap=W.lineJoin="round",W.beginPath(),Ft.forEach((Wt,Kt)=>W[Kt?"lineTo":"moveTo"](...Ut(...Wt))),W.stroke()},gt="#a08c6e",Pt="#5b7932",ae=11,H=()=>(ae=ae*16807%2147483647)/2147483647;W.clearRect(0,0,wt,wt),W.save(),W.beginPath();for(let[Ft,yt]of[[0,-6],[104,98],[104,180],[-104,180],[-104,98]].entries())W[Ft?"lineTo":"moveTo"](...Ut(...yt));W.closePath(),W.clip(),re(0,60.5,91,gt),W.restore(),re(0,0,13,gt),W.save(),W.beginPath();for(let[Ft,yt]of[[0,5],[63.6-5,63.6],[0,2*63.6-5],[5-63.6,63.6]].entries())W[Ft?"lineTo":"moveTo"](...Ut(...yt));W.closePath(),W.fillStyle=Pt,W.fill(),W.clip();for(let Ft of[[0,0],[63.6,63.6],[0,2*63.6],[-63.6,63.6]])re(...Ft,13,gt);W.restore(),re(0,60.5,9,gt),W.globalCompositeOperation="source-atop";for(let Ft=0;Ft<15e3;Ft++)W.fillStyle=["#c0ad8c","#7f6d52","#6f8a40","#4d6a2c"][Ft%4],W.globalAlpha=.1+H()*.16,W.fillRect(H()*wt,H()*wt,1+H()*4,1+H()*3);W.globalAlpha=1,W.globalCompositeOperation="source-over";for(let Ft of[-1,1])ie([[Ft*4.5,4.5],[Ft*90,90]],"#f4f1e6",.6),W.strokeStyle="#f4f1e6",W.lineWidth=.4*ft,W.strokeRect(...Ut(Ft>0?1.4:-5.4,3),4*ft,6*ft)});L.anisotropy=8;let Ot=(W,wt,Ut)=>Pn(...C(W,wt),Ut),Ct=e(s([[Ot(-115,-34,-.12),Ot(115,-34,-.12),Ot(115,196,-.12),Ot(-115,196,-.12)]],()=>[0,0,1,1]),new $e({map:L,roughness:1,transparent:!0,side:Le,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),!1);Ct.renderOrder=-1;let zt=n("#f6f4ee"),pt=(W,wt)=>-Math.atan2(wt.z-W.z,wt.x-W.x),_t=pt(Ot(0,0,0),Ot(9,9,0));for(let W of[[63.6,63.6],[0,127.3],[-63.6,63.6]])h(Ot(...W,.1),1.4,.3,1.4,_t,zt);h(Ot(0,.7,-.02),1.4,.1,1.4,_t-Math.PI/4,zt),h(Ot(0,60.5,.35),2,.12,.5,_t-Math.PI/4,zt);let Gt=n("#c9c6bd"),$t=n("#8f7a5c"),P=[],S=(W,wt,Ut,re)=>Ot(W*(wt+Ut)*ti,(wt-Ut)*ti,re);for(let W of[-1,1]){let wt=pt(S(W,0,0,0),S(W,9,0,0));h(S(W,54,29,0),33,.5,8,wt,Gt),h(S(W,54,31,1.75),27,.2,1.3,wt,$t),h(S(W,54,31.8,2.75),27,.8,.16,wt,$t);for(let Ut of[-12,-4,4,12])P.push([S(W,54+Ut,31.2,1.1),.2,1.6,1,wt])}c(p,d,P),f([[-19,3],[-9,-14],[9,-14],[19,3]].map(W=>Ot(...W,0)),14,d,.2);for(let W of $)f(W.map(wt=>Pn(...wt)),6,d,.32)}f(T(ei+.3).map(st=>Pn(...st)),4,d,.17);let I=(st,ft)=>st>0?28-(ft-1)*.015:25.4-(ft-1)*.1;for(let[st,ft,L]of[[1,21,45],[-1,24,48]]){let Ot=Ct=>l(st,Ct,I(st,Ct));f([Pn(...t(ei+.3,45*st)),Ot(ei),Ot(L)],4,d,.17),f([Ot(ft),Ot(6)],5,d,.17)}c(new ke(1,1,1,8),n("#f0eee4",{emissive:"#55534c",emissiveIntensity:.4}),[-1,1].map(st=>[Pn(...t(ei+.6,45*st),9),.2,18,.2]));{let st=["#f1efe6","#d79a2b","#f1efe6","#2f55a5","#b33a30","#e9e2c8","#2c6a45","#f1efe6","#d9b23c"],ft=st.map(()=>[]),L=96;st.forEach((Ot,Ct)=>{L+=9.6;let zt=I(-1,L)-.35,pt=l(-1,L,zt,2.1);h(pt,8,3.1,.18,Math.PI*.75,n(Ot,{roughness:.6}),!1);for(let _t=0;_t<2;_t++)ft[Ct].push([l(-1,L,zt-.13,2.6-_t*.95),_t?4.2:6,.34,.06,Math.PI*.75])}),c(p,n("#39424d"),ft.filter((Ot,Ct)=>["#f1efe6","#e9e2c8","#d9b23c","#d79a2b"].includes(st[Ct])).flat()),c(p,n("#efece0"),ft.filter((Ot,Ct)=>["#2f55a5","#b33a30","#2c6a45"].includes(st[Ct])).flat())}{let ft=[[-26.4*ti,-24.4*ti],[-10.5,-22.8],[.5,-25.2],[11.5,-24],[29*ti,-27*ti]],L=14,Ot=(zt,pt,_t,Gt=0)=>Pn(Un(ft[zt][0],ft[zt+1][0],pt),Un(ft[zt][1],ft[zt+1][1],pt)+Gt,_t),Ct=[];f(ft.map(zt=>Pn(...zt)),L,d,.2),f(ft.map(zt=>Pn(zt[0],zt[1])),7,d,.14);for(let zt=0;zt<4;zt++){Ct.push([Ot(zt,0,L),Ot(zt,1,L),Ot(zt,1,L+3.2,3.6),Ot(zt,0,L+3.2,3.6)]);let pt=Ot(zt,0,.75,.15),_t=Ot(zt,1,.75,.15),Gt=pt.clone().lerp(_t,.5);h(Gt,pt.distanceTo(_t),1.5,.2,-Math.atan2(_t.z-pt.z,_t.x-pt.x),n("#7d8a78"))}e(s(Ct,()=>[0,0,4,1.6]),u,!1,!1)}let w=(()=>{let st=r(256,64,(ft,L,Ot)=>{ft.fillStyle="#c3c7c4",ft.fillRect(0,0,L,Ot);for(let Ct=0;Ct<L;Ct+=8)ft.fillStyle="rgba(255,255,255,.35)",ft.fillRect(Ct,0,2,Ot),ft.fillStyle="rgba(40,48,50,.28)",ft.fillRect(Ct+4,0,2,Ot);for(let Ct=0;Ct<26;Ct++)ft.fillStyle=`rgba(120,84,52,${o()*.16})`,ft.fillRect(o()*L,o()*Ot,6+o()*22,2+o()*5)});return st.wrapS=Cn,new $e({map:st,side:Le,roughness:.55,metalness:.35})})();for(let[st,ft,L,Ot]of[[1,21,45,27.4],[-1,24,48,21.6]]){let Ct=Ot+8.6,zt=Math.PI/2-st*Math.PI/4,pt=(wt,Ut,re)=>l(st,wt,Ut,re),_t=(wt,Ut,re,ie,gt,Pt)=>[pt(wt,re,gt),pt(Ut,ie,gt),pt(Ut,ie,Pt),pt(wt,re,Pt)],Gt=L-ft,$t=(ft+L)/2;e(s([_t(ft,L,Ct,Ct,0,6.9)],()=>[0,0,Gt/3,2.3]),u,!1,!1),e(s([_t(ft,ft,Ot,Ct,0,7.4),_t(L,L,Ot,Ct,0,7.4)],()=>[0,0,2.9,2.4]),u,!1,!1),e(s([_t(ft,L-5,Ot,Ot,0,6),_t(ft,L,Ot,Ot,6,7.7)],wt=>wt?[0,0,Gt/3,.55]:[0,0,Gt/3-1.2,2]),u,!1,!1);let P=[],S=4;for(let wt=0;wt<=S;wt++)for(let[Ut,re]of[[Ot,7.8],[Ct,7]])P.push([pt(wt===3&&Ut===Ot?L-5:Un(ft,L,wt/S),Ut,re/2),.16,re,.16]);c(new ke(1,1,1,7),d,P),c(p,d,[[pt($t,Ot,6),Gt,.16,.16,zt],[pt($t,Ot,7.7),Gt,.18,.18,zt],[pt($t,Ct,6.95),Gt,.18,.18,zt],[pt($t,Ct,3.4),Gt,.13,.13,zt],[pt(ft,(Ot+Ct)/2,3.4),.13,.13,8.6,zt],[pt(L,(Ot+Ct)/2,3.4),.13,.13,8.6,zt]]),e(s([[pt(ft-.9,Ot-1.4,8.15),pt(L+.9,Ot-1.4,8.15),pt(L+.9,Ct+.9,6.95),pt(ft-.9,Ct+.9,6.95)]],()=>[0,0,3,1]),w,!0),c(p,n("#9aa09e"),[[pt($t,Ot-1.4,8.05),Gt+1.8,.3,.12,zt]]),h(pt($t,Ct-1.5,1.65),Gt-2,.22,1.15,zt,n("#8c7458")),c(p,d,[-.4,-.13,.13,.4].map(wt=>[pt($t+wt*(Gt-2),Ct-1.5,.8),.2,1.6,.9,zt])),h(pt($t,(Ot+Ct)/2,.06),Gt,.12,8.6,zt,n("#aaa79d"),!1);let W=e(new ke(.75,.75,1.7,14),n("#e4631f",{roughness:.45}),!0);W.position.copy(pt(ft+2,Ct-1.4,2.65)),e(new ke(.8,.8,.25,14),n("#f2f2ee"),!1).position.copy(W.position).setY(3.6);for(let wt=0;wt<6;wt++){let Ut=e(new ke(.09,.12,2.6,6),n(["#b9bec2","#2c3f86","#8f2a2a"][wt%3],{metalness:.5,roughness:.35}),!1);Ut.position.copy(pt(ft+1+wt*.5,Ot+.35,1.3)),Ut.rotation.z=.12*st}}{let Ct=yt=>(yt&&g.push(yt),yt),zt=(yt,Vt,Wt,Kt,Se,ne,Oe)=>Ct(h(Pn(yt,Vt,Wt),Kt,Se,ne,0,Oe)),pt=(yt,Vt,Wt)=>Pn(-1+yt,-36+Vt,Wt),_t=D("#f1f1ec",{roughness:.6}),Gt=n("#4f6fae",{roughness:.8}),$t=n("#8a7660"),P=(()=>{let yt=r(256,256,(Vt,Wt,Kt)=>{Vt.fillStyle="#2c3a72",Vt.fillRect(0,0,Wt,Kt);for(let Se=0;Se<Kt;Se+=16)Vt.fillStyle="rgba(0,0,12,.4)",Vt.fillRect(0,Se,Wt,2.6),Vt.fillStyle="rgba(255,255,255,.06)",Vt.fillRect(0,Se+3,Wt,3)});return new $e({map:yt,roughness:.75,side:Le})})();zt(-1,-36,.5,20,1,11,n("#8b8a86")),zt(-1,-36,4.4,19,7.4,6.4,Gt),zt(-1,-36,8.2,19.5,.4,10.7,n("#1c2446"));let S=(yt,Vt,Wt,Kt,Se,ne)=>{let Oe=(Re,Te,Xe)=>{let xn=e(Re,n(Te),!0);xn.position.copy(pt(yt,Vt,Xe)),Ct(xn)};Oe(new ke(.62,.78,1.9,12),Kt,Wt),Oe(new vn(.52,14,10),Se,Wt+1.45),Oe(new vn(.56,14,8,0,6.3,0,1.45),ne,Wt+1.55)};for(let yt of[1,-1]){let Vt=(Wt,Kt,Se)=>pt(yt*Wt,yt*Kt,Se);for(let Wt of[-1,1])zt(-1+Wt*7.2,-36+yt*5.2-yt*1,4.4,4.6,7.4,2,Gt);zt(-1,-36+yt*5.2-yt*1,1.95,10,2.5,2,Gt),zt(-1,-36+yt*5.2-yt*1,7.5,10,1.2,2,Gt),zt(-1,-36+yt*5.2-yt*1.85,5,9.8,3.8,.1,new Qe({color:"#c99a5a"}));{let Wt=["#d8412f","#f0c43a","#3a6fc0","#e8e4d6","#4d9a4f","#e07b2c"],Kt=Wt.map(()=>[]);for(let Se of[4.4,5.9]){zt(-1,-36+yt*5.2-yt*1.6,Se-.1,9.6,.12,.5,n("#7a5a38"));for(let ne=-4.5;ne<=4.5;ne+=.62)Kt[Math.floor(o()*6)].push([Vt(ne,5.2-1.55,Se+.42),.46,.7+o()*.25,.3])}Kt.forEach((Se,ne)=>Ct(c(p,new Qe({color:new ze(Wt[ne]).multiplyScalar(.75)}),Se)))}zt(-1,-36+yt*5.2+yt*.5,3.25,11,.25,2,n("#d9d4c4")),Ct(e(s([[Vt(-5,5.2+.1,6.95),Vt(5,5.2+.1,6.95),Vt(5,5.2+3.6,7.7),Vt(-5,5.2+3.6,7.7)]]),D("#5b7cbc"),!0)),zt(-1,-36+yt*5.2+yt*.15,5,.001,.001,.001,_t);for(let Wt of[-1,1])zt(-1+Wt*5.1,-36+yt*5.2+yt*.05,5,.3,4,.2,_t);zt(-1,-36+yt*5.2+yt*.05,7,10.4,.3,.2,_t),S(yt*2.2,yt*(5.2-.9),4.2,yt>0?"#3c6e47":"#e9e6dc","#c08a66",yt>0?"#3c6e47":"#b3262c")}{let yt=(Wt,Kt,Se)=>pt(-Wt,-Kt,Se),Vt=r(256,256,(Wt,Kt,Se)=>{Wt.fillStyle="#f3f0e4",Wt.fillRect(0,0,Kt,Se),Wt.fillStyle="#2c3a72",Wt.fillRect(20,16,Kt-40,30),Wt.fillStyle="#55585c";for(let ne=0;ne<7;ne++)Wt.fillRect(24,66+ne*26,90+o()*46,9),Wt.fillRect(200,66+ne*26,34,9)});Ct(e(s([[yt(-8.9,5.2+.1,2.8),yt(-5.9,5.2+.1,2.8),yt(-5.9,5.2+.1,6.4),yt(-8.9,5.2+.1,6.4)]]),new $e({map:Vt}),!1))}let W=8.3,wt=19,Ut=17.4,re=[[pt(-9.6,5.2,W),pt(9.6,5.2,W),pt(9.6,5.2,wt),pt(-9.6,5.2,wt)],[pt(9.6,-5.2,W),pt(-9.6,-5.2,W),pt(-9.6,-5.2,Ut),pt(9.6,-5.2,Ut)],...[-1,1].map(yt=>[pt(yt*9.6,-5.2,W),pt(yt*9.6,5.2,W),pt(yt*9.6,5.2,wt),pt(yt*9.6,-5.2,Ut)])];Ct(e(s(re,yt=>yt<2?[0,0,1.4,1]:[0,0,.8,1]),P,!0));let ie=(yt,Vt,Wt)=>pt(yt,Vt,Wt+(Vt+5.2)/(2*5.2)*(wt-Ut)+Ut),gt=9.6+.9,Pt=5.2+1.4,te=-5.2-3.4;Ct(e(s([[ie(-gt,Pt,.95),ie(gt,Pt,.95),ie(gt,te,.95),ie(-gt,te,.95)]]),D("#4a4d50"),!0)),Ct(e(s([[ie(-gt,Pt,-.35),ie(gt,Pt,-.35),ie(gt,Pt,.95),ie(-gt,Pt,.95)],[ie(-gt,te,-.1),ie(gt,te,-.1),ie(gt,te,.95),ie(-gt,te,.95)],...[-1,1].map(yt=>[ie(yt*gt,te,-.1),ie(yt*gt,Pt,-.35),ie(yt*gt,Pt,.95),ie(yt*gt,te,.95)]),[ie(-gt,Pt,-.1),ie(gt,Pt,-.1),ie(gt,te,-.1),ie(-gt,te,-.1)]]),_t,!0));{let yt=r(1024,200,(Vt,Wt,Kt)=>{Vt.fillStyle="#f6f4ec",Vt.fillRect(0,0,Wt,Kt),Vt.strokeStyle="#b3262c",Vt.lineWidth=10,Vt.strokeRect(14,14,Wt-28,Kt-28),Vt.textAlign="center",Vt.textBaseline="middle",Vt.fillStyle="#1f2f78",Vt.font="bold 104px Arial,sans-serif",Vt.fillText("1995 DISTRICT 3 CHAMPS",Wt/2,Kt/2+5,Wt-92)});yt.anisotropy=16,zt(-1,-36+5.2+.3,10.75,14.6,2.95,.2,_t),Ct(e(s([[pt(-7.2,5.2+.42,9.35),pt(7.2,5.2+.42,9.35),pt(7.2,5.2+.42,12.15),pt(-7.2,5.2+.42,12.15)]],()=>[1,0,0,1]),new Qe({map:yt,side:Le,color:"#e4e4e0"}),!1))}for(let yt of[-1,1])zt(-1+yt*3.75,-36+5.2+.1,15.4,6.6,4.2,.2,n("#141a26")),Ct(e(s([[pt(yt*3.75-3.3,5.2+.2,17.5),pt(yt*3.75+3.3,5.2+.2,17.5),pt(yt*3.75+3.3,5.2+3,18.3),pt(yt*3.75-3.3,5.2+3,18.3)]]),D("#24305f"),!0)),zt(-1+yt*7.15,-36+5.2+.2,15.4,.25,4.5,.3,_t),zt(-1+yt*9.45,-36+5.2+.1,13.6,.3,10.4,.3,_t),zt(-1+yt*3.75,-36+5.2+.22,13.2,6.8,.25,.5,_t);zt(-1,-36+5.2+.22,15.4,.55,4.8,.35,_t);for(let[yt,Vt,Wt]of[[-4.9,"#d9d3c2","#c98f6b"],[2.7,"#a83232","#8d5a3c"]])S(yt,5.2+.3,14.3,Vt,Wt,"#24335f"),zt(-1+yt+.95,-36+5.2+.55,13.9,.1,1.1,.1,n("#1c1f24")),zt(-1+yt+.95,-36+5.2+.55,14.5,.3,.34,.3,n("#1c1f24"));let ae=-9.6-2.7,H=[],Ft=(yt,Vt,Wt,Kt,Se,ne)=>H.push([pt(yt,Vt,Wt),Kt,Se,ne,0]);Ft(ae,2.2,8.4,5.2,.35,6.2);for(let yt of[ae-2.4,ae+2.4])for(let Vt of[5,-.7])Ft(yt,Vt,4.2,.4,8.4,.4);for(let[yt,Vt,Wt,Kt]of[[ae,5.1,5.2,.25],[ae-2.5,2.2,.25,6]]){Ft(yt,Vt,11.7,Wt,.3,Kt),Ft(yt,Vt,9.2,Wt,.2,Kt);for(let Se=0;Se<=8;Se++)Ft(yt+(Wt>1?(Se/8-.5)*Wt:0),Vt+(Kt>1?(Se/8-.5)*Kt:0),10.2,.16,3,.16)}for(let yt=0;yt<11;yt++){let Vt=-1-yt*.98,Wt=8.4-(yt+1)*.7636;Ft(ae,Vt,Wt+.1,4.2,.2,1.1),Ft(ae-2.2,Vt,Wt+1.75,.16,3.4,.16),Ft(ae+2.2,Vt,Wt+1.75,.16,3.4,.16)}Ct(c(p,$t,H))}let N=(st,ft,L,Ot,Ct="#a08c70")=>{let zt=[],pt=[];for(let _t=0;_t<6;_t++){zt.push([st(0,_t*2.3,1.2+_t*1.2),L,.25,1.3,ft],[st(0,_t*2.3-1.15,.55+_t*1.2),L,.2,.9,ft]);for(let Gt of[-L/2+.4,0,L/2-.4]){let $t=1.2+_t*1.2;pt.push([st(Gt,_t*2.3,$t/2),.22,$t,.22,ft])}for(let Gt=1.2-L/2;Gt<L/2;Gt+=2.1)o()<Ot&&a.push(st(Gt,_t*2.3,1.3+_t*1.2))}c(p,n(Ct,Ct[1]==="b"?{metalness:.4,roughness:.4}:{}),zt),c(p,n("#6f7678",{metalness:.3}),pt)};for(let[st,ft,L]of[[-19,26,.62]])N((Ot,Ct,zt)=>{let[pt,_t]=t(ei+9+Ct,st);return Pn(pt+Ot*Math.cos(st*Ai),_t-Ot*Math.sin(st*Ai),zt)},-st*Ai,ft,L,"#b9bec2");for(let st=84;st<150;st+=6+o()*9)a.push(l(1,st,I(1,st)+3+o()*3));for(let st=80;st<175;st+=7+o()*10)a.push(l(-1,st,I(-1,st)+3+o()*2));for(let st of[-9,-7.6,-3,1.2,2.4,-31,-32.5])a.push(Pn(...t(ei+4+o()*3,st)));for(let[st,ft]of[[-4.2,-45.2],[.6,-44.8],[2.4,-48.6],[6.5,-50.4],[-1.5,-49.5]])a.push(Pn(st,ft));{let[st,ft]=t(ei+15,4),L=[];for(let Ot=0;Ot<16;Ot++){let Ct=Ot/16*6.283;L.push([Pn(st+Math.cos(Ct)*9,ft+Math.sin(Ct)*7,.5),2.6,1.8,2,o()*3])}c(new Ui(.6,0),n("#8b8984",{flatShading:!0}),L),c(new Ts(1,1),n("#3c5a2e",{flatShading:!0}),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([Ot,Ct,zt])=>[Pn(st+Ot,ft+Ct,zt*.6),zt,zt,zt]))}M(...t(ei+7,1),32);{let st=n("#20272e",{roughness:.25,metalness:.4}),ft=n("#17181a"),L=[],Ot=[],Ct=(pt,_t,Gt,$t,P)=>[...nt(pt,_t),Gt,$t,P],zt=(pt,_t,Gt,$t)=>[...t(ei+20,pt),_t,Gt,Math.PI-pt*Ai+$t];for(let[pt,_t,Gt,$t,P]of[zt(-4.4,"#8f2f2c",0,.06),zt(-7.3,"#d9dad6",1,-.05),zt(-11.4,"#2f4f7d",0,.1),zt(-27.2,"#9aa3a3",1,-.08),zt(-30.2,"#5f4a34",2,.07),Ct(243,-196,"#7c2430",0,.86),Ct(243,-208,"#c8bfa6",1,.74),Ct(242,-232,"#2d5a47",2,.8),Ct(243,-243,"#3b4a66",0,.7),Ct(243,-268,"#b8bcc0",0,.83),Ct(118,-310,"#6d2f3a",1,-.7),Ct(131,-309,"#41618c",0,-.86),Ct(168,-310,"#d6d2c4",2,-.76),Ct(204,-311,"#7a6a50",0,-.82),Ct(216,-310,"#2c2f35",1,-.72)]){let S=(Pt,te,ae,H,Ft,yt,Vt)=>h(Pn(pt+Pt*Math.cos(P)-te*Math.sin(-P)*-1,_t+Pt*Math.sin(-P)*-1*-1+te*Math.cos(P),ae),H,Ft,yt,P,Vt),W=n(Gt,{roughness:.35,metalness:.25}),[wt,Ut,re,ie,gt]=[[15.4,1.7,7.4,-.7,1.9],[15.8,1.9,10.4,-2.4,1.9],[15.6,2.9,12.4,-1.2,2.3]][$t];S(0,0,1+gt/2,5.6,gt,wt,W),S(0,ie,1+gt+Ut/2,5,Ut,re,st),S(0,ie,1+gt+Ut,4.9,.22,re-($t?.7:2.2),W);for(let Pt of[-1,1])for(let te of[-wt*.31,wt*.31]){let ae=Pn(pt+Pt*2.6*Math.cos(P)+te*Math.sin(-P),_t+Pt*2.6*Math.sin(P)+te*Math.cos(P),1.05);L.push([ae,.5,2.1,2.1,P])}}c(p,ft,L)}let V=r(256,512,(st,ft,L)=>{st.clearRect(0,0,ft,L);let Ot=(Ct,zt,pt,_t,Gt,$t)=>{let P=Ct+Math.sin(pt)*_t,S=zt-Math.cos(pt)*_t;st.strokeStyle=$t>2?"#a7a096":"#8d867c",st.lineWidth=Math.max(1.6,Gt),st.lineCap="round",st.beginPath(),st.moveTo(Ct,zt),st.lineTo(P,S),st.stroke(),$t&&(Ot(P,S,pt*.5+(o()-.5)*.4,_t*.74,Gt*.66,$t-1),o()<.85&&Ot(Un(Ct,P,.7),Un(zt,S,.7),pt+(o()<.5?-1:1)*(.8+o()*.5),_t*.42,Gt*.4,$t>2?1:0))};Ot(ft/2,L,0,L*.3,13,4)}),ht=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],at=["#12221a","#1a3023","#24402c","#315538","#42684a"],it=new In(1,1).rotateX(-Math.PI/2),St=(st,ft)=>new Qe({map:st,alphaTest:.4,side:Le,color:ft}),et=[Qs(r,o,ht),Qs(r,o,at,.5)],dt=[Xr(r,o,0),Xr(r,o,1),Xr(r,o,2),Ks(r,o,1),Ks(r,o,0),V,Ks(r,o,1)].map((st,ft)=>({l:[],up:ft<3?.6:.5,top:ft===5?null:St(et[ft<3?0:1],"#d6dccd"),m:St(st,ft===5?"#cfccc4":ft>2?"#d3dcd2":"#dadfcf")})),Z=(st,ft,L,Ot)=>[[0,0],[Ot,0],[-Ot,0],[0,Ot],[0,-Ot]].some(([Ct,zt])=>ea(st,ft+Ct,L+zt)),Nt=(st,ft,L=1)=>B.some(Ot=>Math.hypot(st-Ot.x,ft-Ot.y)<Ot.r*L),At=(st,ft,L)=>tt.slice(0,-1).some((Ot,Ct)=>{let zt=tt[Ct+1],pt=Ds(((st-Ot[0])*(zt[0]-Ot[0])+(ft-Ot[1])*(zt[1]-Ot[1]))/((zt[0]-Ot[0])**2+(zt[1]-Ot[1])**2),0,1);return Math.hypot(st-Un(Ot[0],zt[0],pt),ft-Un(Ot[1],zt[1],pt))<L}),Yt=(st,ft)=>{let L=Math.hypot(st,ft),Ot=Math.atan2(st,ft)/Ai,Ct=m(1,st,ft),zt=b(1,st,ft),pt=m(-1,st,ft),_t=b(-1,st,ft);return L<47||Math.abs(Ot)<=45&&L<ei+(Ot>6?27:Ot<-30?13:15)||zt>-3&&Ct>-40&&Ct<ei+12&&zt<(Ct<60?35:Ct<84?46:58)||_t>-3&&pt>-34&&pt<ei+8&&_t<(pt>40&&pt<86?40:27)||Z(mt,st,ft,8)||lt.some((Gt,$t)=>$t&&Math.hypot(st-Un(Gt[0],lt[$t-1][0],.5),ft-Un(Gt[1],lt[$t-1][1],.5))<36)||Z(Rt,st,ft,4)||Z(xt,st,ft,3)||At(st,ft,17)?!0:Math.abs(st)<22&&ft<-26&&ft>-52},qt=(st,ft,L,Ot)=>{let Ct=L*[.76,.72,.7,.48,.45,.5,.54][Ot];dt[Ot].l.push([U(st,ft,-.6),Ct,L,Ct,o()*6])};for(let st=-480;st<470;st+=12)for(let ft=-400;ft<500;ft+=12){let L=st+o()*10,Ot=ft+o()*10;if(Math.hypot(L,Ot-60)>440||Yt(L,Ot))continue;let Ct=b(-1,L,Ot),zt=m(-1,L,Ot),pt=Ct>86&&Ct<235&&zt>-40&&zt<215,_t=[[26,0],[-26,0],[0,26],[0,-26]].some(([P,S])=>Yt(L+P,Ot+S));if(Nt(L,Ot,1.12)||o()>(_t?.98:pt?.5:.6))continue;if(pt&&o()<.3){qt(L,Ot,26+o()*22,5);continue}let Gt=Math.sin(L*.021+1.3)+Math.cos(Ot*.026-.4),$t=o()<Ds(.58+Gt*.24,.22,.9);qt(L,Ot,($t?84:58)*(.76+o()*.42)*(pt?.74:1),$t?[3,4,6][Math.floor(o()*3)]:Math.floor(o()*3))}{let st=77,ft=()=>(st=st*16807%2147483647)/2147483647;for(let L=-8;L>-190;L-=13)for(let Ot=-14;Ot<175;Ot+=13){let Ct=L-ft()*9,zt=Ot+ft()*9,pt=(-Ct-zt)*ti,_t=(zt-Ct)*ti,[Gt,$t]=C(Ct,zt);if(pt<(_t<92?46:24)||[[6,0],[-6,0],[0,6],[0,-6]].some(([Ut,re])=>!ea(Ht,Gt+Ut,$t+re))||ft()>.8)continue;let P=ft()<.7,S=(P?66:50)*(.74+ft()*.44),W=P?[3,4,6][Math.floor(ft()*3)]:Math.floor(ft()*3),wt=S*[.76,.72,.7,.48,.45,.5,.54][W];dt[W].l.push([Pn(Gt,$t,-.6),wt,S,wt,ft()*6])}}let jt=Yh([[Pn(0,-106,47),Pn(0,66)],[Pn(0,-62,31),Pn(0,105)]],ei);for(let st of dt){st.l.sort((L,Ot)=>L[0].lengthSq()-Ot[0].lengthSq());let ft=jt(st.l);for(let[L,Ot,Ct]of[[R,st.m,st.l],...st.top?[[it,st.top,st.l.map(([zt,pt,_t,Gt,$t])=>[zt.clone().setY(zt.y+_t*st.up),pt*.96,1,Gt*.96,$t])]]:[]]){let zt=c(L,Ot,Ct);zt&&(zt.renderOrder=1,zt.frustumCulled=!1,y.push({m:zt,hide:L===it?pt=>pt&&pt.E.y>95?ft(pt):Ct.map(()=>!0):ft,at:Ct.map(pt=>pt[0]),was:Ct.map((pt,_t)=>{let Gt=new qe;return zt.getMatrixAt(_t,Gt),Gt})}))}}{let st=r(4096,256,(L,Ot,Ct)=>{L.clearRect(0,0,Ot,Ct);for(let[zt,pt,_t]of[[120,.94,.42],[190,.74,.16]]){for(let Gt=0;Gt<zt;Gt++){let $t=o()<.55?o()<.5?3:6:Math.floor(o()*3),P=$t>2?.23:.37,S=Ct*pt*($t>2?.82:.62)*(.82+o()*.38),W=o()*Ot;L.drawImage(dt[$t].m.map.image,W-S*P,Ct-S,S*P*2,S)}L.globalCompositeOperation="source-atop",L.fillStyle=`rgba(150,164,160,${_t})`,L.fillRect(0,0,Ot,Ct),L.globalCompositeOperation="source-over"}});st.wrapS=Cn,st.repeat.x=2;let ft=new Fe(new ke(470,470,82,72,1,!0),new Qe({map:st,side:wn,transparent:!0,alphaTest:.3}));ft.position.copy(Pn(0,60,36)),i.add(ft)}{let st=["#22331b","#314624","#425b2f","#55703b","#6a8649"],ft=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],L=(_t,Gt,$t)=>r(256,128,(P,S,W)=>{P.clearRect(0,0,S,W);for(let wt=0;wt<Gt;wt++){let Ut=o()*2-1,re=S/2+Ut*S*.48,ie=W*(.06+.8*Math.abs(Ut)**2.6+.1*Math.sin(Ut*9+1)*(1-Ut*Ut)+o()*$t),gt=Un(ie,W,o()),Pt=.86-(gt-ie)/(W-ie)*.8+(o()-.5)*.45;P.fillStyle=_t[Ds(Math.floor(Pt*5),0,4)],P.fillRect(re,gt,1.6+o()*3.4,1.4+o()*2.6)}}),Ot=r(256,256,(_t,Gt,$t)=>{_t.clearRect(0,0,Gt,$t);for(let P=0;P<90;P++){let S=Gt*(.12+o()*.76),W=$t*(.55+o()*.4),wt=(o()-.5)*26;_t.strokeStyle=["#5f7440","#76834a","#4c6032","#8a875a"][Math.floor(o()*4)],_t.lineWidth=1.4+o()*1.6,_t.beginPath(),_t.moveTo(S,$t),_t.quadraticCurveTo(S+wt*.2,$t-W*.6,S+wt,$t-W),_t.stroke(),P%9===0&&(_t.strokeStyle="#5d4029",_t.lineWidth=6,_t.lineCap="round",_t.beginPath(),_t.moveTo(S+wt,$t-W+4),_t.lineTo(S+wt*.94,$t-W+28),_t.stroke())}}),Ct=[],zt=[],pt=[];for(let _t=-330;_t<330;_t+=6)for(let Gt=-230;Gt<330;Gt+=6){let $t=_t+o()*6,P=Gt+o()*6;if(Yt($t,P)||Nt($t,P,.95)||Math.hypot($t,P)<58)continue;let S=[[13,0],[-13,0],[0,13],[0,-13]].some(([wt,Ut])=>Yt($t+wt,P+Ut)),W=o();if(!(W>(S?.62:.3)))if(W>(S?.4:.1)){let wt=1.5+o()*1.1,Ut=5+o()*5;zt.push([U($t,P,-.15),Ut,wt,Ut,o()*6])}else{let wt=2.6+o()*2.8,Ut=wt*(1.7+o()*.8);Ct.push([U($t,P,-.2),Ut,wt,Ut,o()*6])}}for(let _t of B)for(let Gt=0;Gt<13;Gt++){let $t=o()*6.283,P=.9+o()*.3,S=Math.cos($t)*_t.r*P,W=Math.sin($t)*_t.q*P*1.15,wt=3.4+o()*2;pt.push([U(_t.x+S*Math.cos(-_t.t)-W*Math.sin(-_t.t),_t.y+S*Math.sin(-_t.t)+W*Math.cos(-_t.t),-.2),wt,wt,wt,o()*6])}for(let _t of[Ct,zt])for(let Gt=_t.length;Gt--;)Math.hypot(_t[Gt][0].x-Y[0],-_t[Gt][0].z-Y[1])<7+_t[Gt][1]/2&&_t.splice(Gt,1);for(let[_t,Gt,$t,P]of[[Ct,st,2600,.1],[zt,ft,1900,.3]]){c(R,St(L(Gt,$t,P),"#d2d6c6"),_t);let S=St(Qs(r,o,Gt,.34),"#d2d6c6");c(it,S,_t.flatMap(([W,wt,Ut,re,ie])=>[[W.clone().setY(W.y+Ut*.34),wt*1.04,1,re*1.04,ie],[W.clone().setY(W.y+Ut*.84),wt*.66,1,re*.66,ie+1]]))}c(R,St(Ot,"#cfccba"),pt)}}function Sd({poly:i,disc:t,F3:e,arcAt:n,g:s,P:r,k:o,pol:a,dirt:l}){let c="#4c6c2a",h=(u,d)=>{s.save(),i(u),s.clip(),d(),s.restore()},f=[[11.5,-23.7],[.5,-24.9],[-10.5,-22.5]];i([...n(-1),e(1,200,25),e(1,1,28),...f,e(-1,1,25.4),e(-1,200,5.5)],c),t(0,46,50,l);for(let u of[-1,1]){let d=u>0?27.6:21,p=u>0?47:50;i([e(u,0,-1),e(u,60,-1),e(u,68.5,2.2),e(u,66.6,4.2),e(u,p,d),e(u,0,u>0?28:25.2)],l)}h([e(1,40,0),e(1,40,28),e(1,1,28),...f,e(-1,1,25.4),e(-1,40,25),e(-1,40,0),[0,40]],()=>{t(0,0,13,l),t(0,-13,19.5,l)}),h([[0,0],a(60,45),[0,84.85],a(60,-45)],()=>{i([[0,3.1*Math.SQRT2],[(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2],[0,84.85-3.1*Math.SQRT2],[-(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2]],"#4f702c")});for(let u of[-1,1])i([e(u,17,6.2),e(u,17,12.2),e(u,50,12.2),e(u,50,6.2)],"#4d6e2b");for(let u of[a(60,45),[0,84.85],a(60,-45)])h(Array.from({length:72},(d,p)=>[Math.cos(p*5*Ai)*50,46+Math.sin(p*5*Ai)*50]),()=>h([e(1,-4,3.3),e(1,130,3.3),[0,180],e(-1,130,3.3),e(-1,-4,3.3)],()=>t(...u,11,l)));t(0,0,13,l),t(0,46,6.2,l)}var sM=Math.PI/180,bd=Math.SQRT1_2,be=2,gn=(i,t,e=0)=>new rt(i,e,-t),Xx=(i,t,e)=>Math.max(t,Math.min(e,i)),Zh=(i,t,e)=>i+(t-i)*e,Jh=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n},xc=.168*be,ji=(i,t)=>{let e=(i-820)*xc,n=(t-500)*xc;return[e*-.2119+n*-.9773,e*-.9773+n*.2119]},Td=(i,t)=>[820+(i*-.2119+t*-.9773)/xc,500+(i*-.9773+t*.2119)/xc],ni=(i,t,e)=>[i*(t+e)*bd,(t-e)*bd],Hn={[-1]:22,1:20},Kh=[[17,-29],[-17,-30]],$h=[[620,40],[1320,350],[1300,655],[1140,655],[1120,965],[1240,975],[1400,1400],[1265,1490],[580,1025],[935,570],[910,440],[500,225]].map(i=>ji(...i));function wd({poly:i,arcAt:t,disc:e,g:n,P:s,k:r,fence:o,pol:a}){let l=[ni(1,o(45),Hn[1]),ni(1,4,Hn[1]),...Kh,ni(-1,4,Hn[-1]),ni(-1,o(-45),Hn[-1])];i([...t(-1.5),...l],"#a19c90"),n.save(),i([...t(-1.5),...l]),n.clip();let c=7,h=()=>(c=c*16807%2147483647)/2147483647;for(let f=0;f<60;f++){let[u,d]=a(h()*200,h()*100-50),p=(12+h()*34)*r,[b,m]=s(u,d),g=n.createRadialGradient(b,m,0,b,m,p),y=f%2?"120,112,98":"190,186,176";g.addColorStop(0,`rgba(${y},.2)`),g.addColorStop(1,`rgba(${y},0)`),n.fillStyle=g,n.fillRect(b-p,m-p,p*2,p*2)}e(0,0,13,"#aaa396"),e(0,62,6,"#aca598");for(let f of[a(100,45),[0,141.4],a(100,-45)])e(...f,7,"#aaa396");n.restore(),n.strokeStyle="#f4f1e8",n.lineWidth=Math.max(2.8,.5*r);for(let f of[-1,1])n.beginPath(),n.moveTo(...s(f*7.4,7.4)),n.lineTo(...s(...a(o(45*f),45*f))),n.stroke(),n.strokeRect(...s(f>0?2.1:-7.1,7),5*r,10.4*r)}function Ad({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,fence:a,people:l,by:c,many:h,put:f,run:u,link:d,pipe:p,yellow:b,box:m,later:g,woods:y,cross:R}){let M=(tt,C={})=>n(tt,{side:Le,...C}),D=Array.from({length:31},(tt,C)=>{let F=C*3-45;return t(a(F)+.4,F)}),E=[...D,ni(1,a(45),Hn[1]),ni(1,4,Hn[1]),...Kh,ni(-1,4,Hn[-1]),ni(-1,a(-45),Hn[-1])];{let Y=r(2048,2048,(T,I)=>{let w=I/1100,N=(dt,Z)=>[(dt- -550)*w,I-(Z- -560)*w],V=(dt,Z,Nt=0)=>{if(T.beginPath(),dt.forEach((At,Yt)=>T[Yt?"lineTo":"moveTo"](...N(...At))),T.closePath(),T.fillStyle=Z,T.fill(),Nt){T.strokeStyle=Z,T.lineJoin="round";for(let[At,Yt]of[[1,.5],[2,.25]])T.globalAlpha=Yt,T.lineWidth=Nt*At*w,T.stroke();T.globalAlpha=1}},ht=(dt,Z,Nt,At,Yt)=>{let qt=At.map(Ct=>Ct[0]),jt=At.map(Ct=>Ct[1]),st=Math.min(...qt),ft=Math.max(...qt),L=Math.min(...jt),Ot=Math.max(...jt);for(let Ct=0;Ct<dt;Ct++){let zt=Zh(st,ft,o()),pt=Zh(L,Ot,o());if(!Jh(At,zt,pt))continue;let[_t,Gt]=N(zt,pt);T.globalAlpha=Nt*(.4+o()*.6),T.fillStyle=Z[Math.floor(o()*Z.length)],T.fillRect(_t,Gt,(.6+o()*Yt)*w,(.6+o()*Yt*.7)*w)}T.globalAlpha=1},at=[[-550,-560],[550,-560],[550,540],[-550,540]],it=[[700,-900],[2600,-900],[2600,640],[1330,640],[1330,340],[640,20]].map(dt=>ji(...dt)),St=[[1322,600],[2700,560],[2700,2600],[1700,1750],[1480,1500],[1340,1e3]].map(dt=>ji(...dt)),et=[[355,-10],[560,-10],[640,70],[500,225],[395,120],[200,-420],[360,-470]].map(dt=>ji(...dt));V(at,"#544a30"),ht(46e3,["#6a5a38","#3f3a22","#4d5a2c","#7a6540","#5d6a34"],.6,at,4),V(it,"#56692f",6),ht(9e3,["#6b7c3a","#475a27","#7d7a48"],.4,it,3),V(St,"#527030",5),ht(8e3,["#648540","#456127"],.35,St,3),V([[430,960],[600,1010],[640,1180],[560,1340],[480,1250],[440,1080]].map(dt=>ji(...dt)),"#b0a384",6),V([...E.map(([dt,Z])=>[dt*1.07,Z*1.07+3])],"#9a906f",5),V(et,"#7d7a72",4),V($h,"#958d7e",4),ht(12e3,["#bdb6a8","#6d6557","#847b6b","#a8a091"],.5,$h,1.8)});Y.anisotropy=8;let $=new In(1100,1100);$.rotateX(-Math.PI/2),e($,new $e({map:Y,roughness:1}),!1).position.copy(gn(-550+1100/2,-560+1100/2,-.25))}u(D.map(tt=>gn(...tt)),4*be,p,.3),u([gn(...D.at(-1)),gn(...ni(1,a(45),Hn[1])),gn(...ni(1,34,Hn[1]))],4*be,b,.6),u([gn(...D[0]),gn(...ni(-1,a(-45),Hn[-1])),gn(...ni(-1,34,Hn[-1]))],4*be,b,.6),u([ni(1,34,Hn[1]),ni(1,4,Hn[1]),...Kh,ni(-1,4,Hn[-1]),ni(-1,34,Hn[-1])].map(tt=>gn(...tt)),8*be,p,.3);let x=n("#8f7a5c");for(let tt of[-1,1]){let C=Math.PI/2-tt*Math.PI/4,F=Hn[tt]-4;f(c(tt,58,F,1.5*be),14*be,.16*be,1.1*be,C,x),f(c(tt,58,F+1.6,2.5*be),14*be,.9*be,.14*be,C,x),h(m,p,[-.42,0,.42].map(Y=>[c(tt,58+Y*14*be,F,.75*be),.16*be,1.5*be,.9*be,C]))}{let F=(Y,$,B)=>{e(Y,n($),!0).position.copy(gn(11,-10,B))};F(new ke(1.5,1.7,.4,5),"#1b1d21",.2),F(new ke(.22,.3,3.8,10),"#2b2e34",2.2),F(new vn(.32,12,10),"#fbfbf6",4.4)}{let tt=[],C=-Math.PI*.75,F=(Y,$,B)=>c(-1,Y,Hn[-1]+10+$,B);for(let Y=0;Y<3;Y++){tt.push([F(88,Y*4.6,(1.2+Y)*be),14*be,.16*be,1*be,C]);for(let $=-12;$<13;$+=5)o()<.7&&l.push(F(88+$,Y*4.6,(1.3+Y)*be))}h(m,n("#b9bec2",{metalness:.4,roughness:.4}),tt);for(let[Y,$,B]of[[828,716,"#2f62a8"],[800,742,"#2f62a8"],[625,925,"#dfe3e2"]]){let[T,I]=ji(Y,$);f(gn(T,I,3.7*be),3.8*be,7.4*be,3.8*be,.7,n(B)),f(gn(T,I,7.7*be),4*be,.7*be,4*be,.7,n("#e9ecea"))}}{let[tt,C]=ji(1238,800),F=.21,Y=22*be,$=19*be,B=n("#1f5a3a",{roughness:.8}),T=n("#eef0ea",{roughness:.6}),I=V=>(g.push(V),V);I(f(gn(tt,C,.15),34*be,.3,44*be,F,n("#a9a49a"),!1)),I(f(gn(tt,C,4.5*be),Y,9*be,$,F,B)),I(f(gn(tt,C,9*be),Y*1.1,.7*be,$*1.14,F,T));{let V=(it,St,et)=>gn(tt+it*Math.cos(F)+St*Math.sin(F),C-it*Math.sin(F)*-1+St*Math.cos(F),et),ht=Y*.56,at=$*.58;I(e(s([[V(-ht,at,9.3*be),V(ht,at,9.3*be),V(ht,0,13*be),V(-ht,0,13*be)],[V(-ht,0,13*be),V(ht,0,13*be),V(ht,-at,9.3*be),V(-ht,-at,9.3*be)]]),M("#6f7376"),!0))}let[w,N]=ji(1178,800);I(f(gn(w,N,5.4*be),10.4*be,4.4*be,.4,F,T)),I(f(gn(w,N,5.4*be),9.4*be,3.6*be,.8,F,n("#e8c47a",{emissive:"#7a5a20",emissiveIntensity:.4})));for(let[V,ht]of[[1182,706],[1230,706],[1160,770],[1156,866],[1156,912],[1190,938],[1246,938]]){let[at,it]=ji(V,ht);I(f(gn(at,it,2.4*be),6*be,.2*be,2.6*be,o()*3,n("#2f5fb8"))),I(f(gn(at,it,1.2*be),5.4*be,.2*be,5*be,o()*3,n("#2a55a6")))}}{let tt=n("#20272e",{roughness:.25,metalness:.4}),C=[];for(let[F,Y,$,B,T]of[[1e3,590,.5,"#c9ccd0",0],[960,650,.5,"#7c2430",1],[905,720,.6,"#2b2e33",1],[720,985,.7,"#e9e9e4",0],[780,1070,2.3,"#36506e",1],[880,1140,2.3,"#a3a7aa",1],[1e3,1220,2.3,"#23262b",0],[860,250,2.6,"#5c6b52",1],[980,300,2.6,"#dfe0dc",1],[1110,380,2.6,"#8f2f2c",0]]){let[I,w]=ji(F,Y),N=n(B,{roughness:.35,metalness:.25}),V=(ht,at)=>gn(I-ht*Math.sin($),w+ht*Math.cos($),at);f(V(0,1.9*be),6*be,1.8*be,15*be,$,N),f(V(-.8*be,(T?3.9:3.5)*be),5.3*be,(T?2.2:1.5)*be,(T?10:7.5)*be,$,tt),f(V(-.8*be,(T?5.05:4.3)*be),5.2*be,.2*be,(T?9.4:5.8)*be,$,N);for(let ht of[-1,1])for(let at of[-4.7,4.7]){let it=V(at*be,1.1*be);it.x+=ht*2.8*be*Math.cos($),it.z-=ht*2.8*be*Math.sin($),C.push([it,.5*be,2.2*be,2.2*be,$])}}h(m,n("#17181a"),C)}for(let tt=40;tt<170;tt+=14+o()*18)l.push(c(1,tt,Hn[1]+6+o()*6));for(let[tt,C]of[[-24,-44],[-9,-42],[8,-43],[30,-40]])l.push(gn(tt,C));let A=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],Q=["#12221a","#1a3023","#24402c","#315538","#42684a"],U=new In(1,1).rotateX(-Math.PI/2),nt=(tt,C)=>new Qe({map:tt,alphaTest:.4,side:Le,color:C}),mt=[Qs(r,o,A),Qs(r,o,Q,.5)],lt=[.76,.72,.48,.45,.54],Rt=[Xr(r,o,0),Xr(r,o,2),Ks(r,o,1),Ks(r,o,0),Ks(r,o,1)].map((tt,C)=>({l:[],up:C<2?.6:.5,top:nt(mt[C<2?0:1],"#d6dccd"),m:nt(tt,C>1?"#d3dcd2":"#dadfcf")})),ct=E.map(([tt,C])=>{let F=Math.hypot(tt,C)||1;return[tt+tt/F*9,C+C/F*9]}),bt=(tt,C,F,Y)=>[[0,0],[Y,0],[-Y,0],[0,Y],[0,-Y]].some(([$,B])=>Jh(tt,C+$,F+B)),xt=(tt,C)=>{if(Jh(ct,tt,C)||bt($h,tt,C,10))return!0;let[F,Y]=Td(tt,C);return F>1130&&Y>330&&Y<1500||F>1300&&Y>-200||F>560&&F<1e3&&Y>420&&Y<1010&&tt<0||Y<240&&F>180+(Y+470)*.3&&F<420+(Y+470)*.42?!0:F>420&&F<660&&Y>940&&Y<1300};for(let tt=-520;tt<520;tt+=17)for(let C=-540;C<520;C+=17){let F=tt+o()*14,Y=C+o()*14;if(Math.hypot(F,Y-30)>500||xt(F,Y))continue;let[$,B]=Td(F,Y),T=[[24,0],[-24,0],[0,24],[0,-24]].some(([at,it])=>xt(F+at,Y+it)),I=B<260&&$>640;if(o()>(I?.28:T?.85:.6))continue;let w=o()<.6,N=(w?128:94)*(.76+o()*.46),V=w?2+Math.floor(o()*3):Math.floor(o()*2),ht=N*lt[V];Rt[V].l.push([gn(F,Y,-1),ht,N,ht,o()*6])}let Ht=Yh([[gn(0,-106,47),gn(0,66)],[gn(0,-62,31),gn(0,105)]],200);for(let tt of Rt){tt.l.sort((F,Y)=>F[0].lengthSq()-Y[0].lengthSq());let C=Ht(tt.l);for(let[F,Y,$]of[[R,tt.m,tt.l],[U,tt.top,tt.l.map(([B,T,I,w,N])=>[B.clone().setY(B.y+I*tt.up),T*.96,1,w*.96,N])]]){let B=h(F,Y,$);B&&(B.renderOrder=1,B.frustumCulled=!1,y.push({m:B,hide:F===U?T=>T&&T.E.y>95?C(T):$.map(()=>!0):C,at:$.map(T=>T[0]),was:$.map((T,I)=>{let w=new qe;return B.getMatrixAt(I,w),w})}))}}{let tt=r(4096,256,(F,Y,$)=>{F.clearRect(0,0,Y,$);for(let[B,T,I]of[[110,.96,.4],[170,.78,.14]]){for(let w=0;w<B;w++){let N=o()<.6?2+Math.floor(o()*3):Math.floor(o()*2),V=N>1?.24:.37,ht=$*T*(N>1?.82:.64)*(.82+o()*.38),at=o()*Y;F.drawImage(Rt[N].m.map.image,at-ht*V,$-ht,ht*V*2,ht)}F.globalCompositeOperation="source-atop",F.fillStyle=`rgba(150,164,160,${I})`,F.fillRect(0,0,Y,$),F.globalCompositeOperation="source-over"}});tt.wrapS=Cn,tt.repeat.x=1;let C=new Fe(new ke(530,530,150,72,1,!0),new Qe({map:tt,side:wn,transparent:!0,alphaTest:.3}));C.position.copy(gn(0,0,70)),i.add(C)}{let tt=["#22331b","#314624","#425b2f","#55703b","#6a8649"],C=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],F=(B,T,I)=>r(256,128,(w,N,V)=>{w.clearRect(0,0,N,V);for(let ht=0;ht<T;ht++){let at=o()*2-1,it=N/2+at*N*.48,St=V*(.06+.8*Math.abs(at)**2.6+.1*Math.sin(at*9+1)*(1-at*at)+o()*I),et=Zh(St,V,o()),dt=.86-(et-St)/(V-St)*.8+(o()-.5)*.45;w.fillStyle=B[Xx(Math.floor(dt*5),0,4)],w.fillRect(it,et,1.6+o()*3.4,1.4+o()*2.6)}}),Y=[],$=[];for(let B=-340;B<340;B+=9)for(let T=-340;T<340;T+=9){let I=B+o()*9,w=T+o()*9;if(xt(I,w))continue;let N=[[16,0],[-16,0],[0,16],[0,-16]].some(([ht,at])=>xt(I+ht,w+at)),V=o();if(!(V>(N?.6:.26)))if(V>(N?.4:.1)){let ht=(1.5+o())*be,at=(4+o()*4)*be;$.push([gn(I,w,-.3),at,ht,at,o()*6])}else{let ht=(2.4+o()*2.4)*be,at=ht*(1.6+o()*.8);Y.push([gn(I,w,-.4),at,ht,at,o()*6])}}for(let[B,T,I,w]of[[Y,tt,2600,.1],[$,C,1900,.3]]){h(R,nt(F(T,I,w),"#d2d6c6"),B);let N=nt(Qs(r,o,T,.34),"#d2d6c6");h(U,N,B.flatMap(([V,ht,at,it,St])=>[[V.clone().setY(V.y+at*.34),ht*1.04,1,it*1.04,St],[V.clone().setY(V.y+at*.84),ht*.66,1,it*.66,St+1]]))}}}var Ei=20,Ri=11,js=Ei+1,Ns=js*(Ri+1),vi=1/90,qx=i=>{let t=19+5.5*Math.sin(i*.37+1)+3.5*Math.sin(i*.83+2.4)+2*Math.sin(i*1.9),e=.16+.2*Math.sin(i*.29)+.1*Math.sin(i*.71+1);return[t*Math.cos(e),t*Math.sin(e)]};function Yx(i,t,e=1){let n=new Float32Array(Ns*3),s=new Float32Array(Ns*3),r=new Float32Array(Ns*3),o=new Float32Array(Ns*3).fill(1),a=[],l=[],c=[],h=[],f=i/Ei,u=t/Ri,d=(ct,bt)=>bt*js+ct,p=(ct,bt,xt,Ht)=>{a.push(ct),l.push(bt),c.push(xt),h.push(Ht)};for(let ct=0;ct<=Ri;ct++)for(let bt=0;bt<=Ei;bt++){let xt=d(bt,ct);if(n.set([bt*f*.96,-ct*u,Math.sin(bt*.5+ct*.15)*.12*t*bt/Ei],xt*3),bt<Ei&&p(xt,xt+1,f,1),ct<Ri&&p(xt,xt+js,u,1),bt<Ei&&ct<Ri){let Ht=Math.hypot(f,u);p(xt,xt+js+1,Ht,.35),p(xt+1,xt+js,Ht,.35)}bt<Ei-1&&p(xt,xt+2,f*2,.06),ct<Ri-1&&p(xt,xt+2*js,u*2,bt?.06:.3)}s.set(n);let b=a.length,m=[d(0,0),d(0,Ri)],g=m.map(ct=>[n[ct*3],n[ct*3+1],n[ct*3+2]]),y=t/10,R=ct=>ct===m[0]||ct===m[1],M=a.map((ct,bt)=>R(ct)?0:R(l[bt])?1:.5),D=l.map((ct,bt)=>R(ct)?0:R(a[bt])?1:.5),E=e*7.3,x=0,A=0;function Q(){for(let ct=0;ct<=Ri;ct++)for(let bt=0;bt<=Ei;bt++){let xt=d(Math.max(0,bt-1),ct)*3,Ht=d(Math.min(Ei,bt+1),ct)*3,tt=d(bt,Math.min(Ri,ct+1))*3,C=d(bt,Math.max(0,ct-1))*3,F=n[Ht]-n[xt],Y=n[Ht+1]-n[xt+1],$=n[Ht+2]-n[xt+2],B=n[C]-n[tt],T=n[C+1]-n[tt+1],I=n[C+2]-n[tt+2],w=Y*I-$*T,N=$*B-F*I,V=F*T-Y*B,ht=Math.hypot(w,N,V)||1,at=d(bt,ct)*3;r[at]=w/ht,r[at+1]=N/ht,r[at+2]=V/ht}}let U=()=>{for(let ct=0;ct<Ns*3;ct+=3)o[ct]=o[ct+1]=o[ct+2]=Math.max(.42,Math.min(1.12,.42+.78*(-.62*r[ct]+.3*r[ct+1]+.74*r[ct+2])))};function nt(){E+=vi;let[ct,bt]=qx(E),xt=-bt,Ht=Math.hypot(ct,xt),tt=(x+=Ht*vi)*.2/y;Q();for(let C=0;C<Ns;C++){let F=C*3,Y=n[F],$=n[F+1],B=n[F+2],T=Y/y,I=Ht*(.34+.5*Math.min(1,T/11)),w=I*(Math.sin(T*.72-tt+$/y*.22)+.55*Math.sin(T*1.2-tt*1.63+$/y*.5+e)),N=Ht*.16*Math.sin(T*.4-tt*.8+2+e),V=ct-(Y-s[F])/vi,ht=N-($-s[F+1])/vi,at=xt+w-(B-s[F+2])/vi,it=Math.min(60,Math.hypot(V,ht,at)),St=V*r[F]+ht*r[F+1]+at*r[F+2],et=.62*it*St,dt=.05*it,Z=et*r[F]+dt*V,Nt=et*r[F+1]+dt*ht-13,At=et*r[F+2]+dt*at,Yt=Y+(Y-s[F])*.996+Z*vi*vi,qt=$+($-s[F+1])*.996+Nt*vi*vi,jt=B+(B-s[F+2])*.996+At*vi*vi;s[F]=Y,s[F+1]=$,s[F+2]=B,n[F]=Yt,n[F+1]=qt,n[F+2]=jt}m.forEach((C,F)=>{n.set(g[F],C*3),s.set(g[F],C*3)});for(let C=0;C<5;C++)for(let F=0;F<b;F++){let Y=a[F]*3,$=l[F]*3,B=n[$]-n[Y],T=n[$+1]-n[Y+1],I=n[$+2]-n[Y+2],w=Math.sqrt(B*B+T*T+I*I)||1e-6,N=(w-c[F])/w*h[F],V=N*M[F],ht=N*D[F];n[Y]+=B*V,n[Y+1]+=T*V,n[Y+2]+=I*V,n[$]-=B*ht,n[$+1]-=T*ht,n[$+2]-=I*ht}for(let C=0;C<Ns;C++)n[C*3]<-.02&&(n[C*3]=-.02)}let mt=ct=>{for(A=Math.min(.12,A+(ct>0?ct:0));A>=vi;)nt(),A-=vi;Q(),U()};for(let ct=0;ct<160;ct++)nt();Q(),U();let lt=new Float32Array(Ns*2),Rt=[];for(let ct=0;ct<=Ri;ct++)for(let bt=0;bt<=Ei;bt++)if(lt.set([bt/Ei,1-ct/Ri],d(bt,ct)*2),bt<Ei&&ct<Ri){let xt=d(bt,ct),Ht=xt+js;Rt.push(xt,Ht,xt+1,xt+1,Ht,Ht+1)}return{p:n,nm:r,lit:o,uv:lt,ix:Rt,run:mt,held:m,threads:()=>{let ct=0;for(let bt=0;bt<b;bt++)if(h[bt]===1){let xt=a[bt]*3,Ht=l[bt]*3;ct=Math.max(ct,Math.abs(Math.hypot(n[Ht]-n[xt],n[Ht+1]-n[xt+1],n[Ht+2]-n[xt+2])/c[bt]-1))}return ct}}}var Zx=(i,t,e)=>{let s=t-7,r=e/13;for(let l=0;l<13;l++)i.fillStyle=l%2?"#f4f3ef":"#b3202f",i.fillRect(7,Math.floor(l*r),s,Math.ceil(r)+1);i.fillStyle="#1d2b5c";let o=s*.4,a=r*7;i.fillRect(7,0,o,a),i.fillStyle="#fff";for(let l=0;l<9;l++)for(let c=l%2;c<11;c+=2){let h=7+(c+1)*o/12,f=(l+1)*a/10,u=e*.031;i.beginPath();for(let d=0;d<10;d++){let p=-Math.PI/2+d*Math.PI/5,b=d%2?u*.4:u;i[d?"lineTo":"moveTo"](h+Math.cos(p)*b,f+Math.sin(p)*b)}i.fill()}i.fillStyle="#e9e6dc",i.fillRect(0,0,7,e)};function Qh({V:i,add:t,paper:e},n,s,r,o,a,l,c=.16){let h=Yx(o,a,1+Math.abs(n+s)%5),f=new un,u=e(512,270,Zx),d=new Sn(h.p,3),p=new Sn(h.nm,3),b=new Sn(h.lit,3),m=l+a*.035;f.setAttribute("position",d.setUsage(Ko)),f.setAttribute("normal",p.setUsage(Ko)),f.setAttribute("color",b.setUsage(Ko)),f.setAttribute("uv",new Sn(h.uv,2)),f.setIndex(h.ix);let g=t(f,new $e({map:u,vertexColors:!0,side:Le,roughness:.8,emissive:"#fff",emissiveMap:u,emissiveIntensity:c}),!1,!1);g.position.copy(i(n+m,s,r)),g.frustumCulled=!1,g.name="flag";let y=new $e({color:"#c9ced6",metalness:.5,roughness:.4});for(let R of[0,a])t(new ke(a*.012,a*.012,m,6).rotateZ(Math.PI/2),y,!1,!1).position.copy(i(n+m/2,s,r-R));return R=>{h.run(R),d.needsUpdate=p.needsUpdate=b.needsUpdate=!0}}var Ye=Math.PI/180,Pe=(i,t,e=0)=>new rt(i,e,-t),rn=(i,t)=>[Math.sin(t*Ye)*i,Math.cos(t*Ye)*i],Ed=i=>()=>(i=i*16807%2147483647)/2147483647,Mn=(i,t,e)=>i+(t-i)*e,Ci=i=>i*i*(3-2*i),fn=(i,t,e)=>Math.max(t,Math.min(e,i));function hi(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ur(n);return s.colorSpace=qn,s.anisotropy=8,s}function Jx({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:f,bricks:u,steel:d,glow:p,clock:b,mix:m,blown:g}){let y=C=>{let F=0;for(;F<l.length-2&&C>l[F+1].d;)F++;return F},R=C=>!c.seats[y(C)],M=C=>h(C)+(R(C)?12:f(C,c.berm)?50:56),D=new qe,E=new Yn,x=new rt(0,1,0),A=(C,F,Y)=>{let $=new li(C,F,Y.length);return Y.forEach(([B,T,I,w,N=0],V)=>$.setMatrixAt(V,D.compose(B,E.setFromAxisAngle(x,N),new rt(T,I,w)))),$.castShadow=!1,i.add($),$},Q=(C,F,Y,$)=>{let B=Math.max(1,Math.round((F-C)*Ye*240/Y));for(let T=0;T<=B;T++)$(m(C,F,T/B),T)},U=(C,F,Y)=>n(new Ws(new fs(C),Math.max(12,C.length*3),F,6),Y,!1,!1),nt=(C,F=.22)=>s(C,{emissive:C,emissiveIntensity:F}),mt=(C,F,Y,$,B,T=30)=>{let I=Math.max(3,Math.round(Y/9)),w=Math.max(2,Math.round($/11)),N=(Z,Nt,At,Yt)=>{for(let qt=0;qt<I;qt++)for(let jt=0;jt<w;jt++){let st=(qt+.3)*Nt/I,ft=(jt+.28)*At/w,L=Nt/I*.4,Ot=At/w*.5;Yt(st,ft,L,Ot,(qt*7+jt*13+Math.round(Y))%5<3)}},V=o(512,256,(Z,Nt,At)=>{u(Z,Nt,At,B,7),N(Z,Nt,At,(Yt,qt,jt,st,ft)=>{Z.fillStyle="#d8cdb8",Z.fillRect(Yt-3,qt-3,jt+6,st+6),Z.fillStyle=ft?"#ffd99a":"#1c2430",Z.fillRect(Yt,qt,jt,st)}),Z.fillStyle="rgba(0,0,0,.35)",Z.fillRect(0,0,Nt,6)}),ht=o(512,256,(Z,Nt,At)=>{Z.fillStyle="#150c08",Z.fillRect(0,0,Nt,At),N(Z,Nt,At,(Yt,qt,jt,st,ft)=>{ft&&(Z.fillStyle="#ffcf86",Z.fillRect(Yt,qt,jt,st))})}),at=new $e({map:V,roughness:.9,emissive:"#fff",emissiveMap:ht,emissiveIntensity:.75}),it=s("#2b2320"),St=new Fe(new cn(Y,$,T),[at,at,it,it,at,at]),[et,dt]=e(F+T/2,C);return St.position.copy(t(et,dt,$/2-.5)),St.rotation.y=-C*Ye,i.add(St),St},lt=(C,F,Y,$,B=-.2)=>{let T=[];for(let w=C;w<F;w+=3){let N=Math.min(F,w+3),V=(ht,at)=>t(...e(ht===null?h(Math.max(-45,Math.min(45,at)))+12:ht,at),B);T.push([V(Y,w),V(Y,N),V($,N),V($,w)])}let I=o(256,256,(w,N)=>{w.fillStyle="#16344f",w.fillRect(0,0,N,N);for(let V=0;V<420;V++)w.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][V%3],w.fillRect(a()*N,a()*N,8+a()*34,1.5)});I.wrapS=I.wrapT=Cn,n(r(T,w=>[w,0,w+1,6]),new $e({map:I,emissive:"#fff",emissiveMap:I,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Le}),!1,!1)},Rt=(C,F,Y,$,B,T,I)=>{let w=new un,N=[],V=[],ht=360,at=new ze(Y),it=new ze("#c9d3ea"),St=null;for(let dt=0;dt<=ht;dt++){let Z=m($,B,dt/ht),Nt=dt/ht*15,At=F*(.45+.3*Math.sin(Nt*1.7+1)*Math.sin(Nt*.9)+T*(.24*Math.abs(Math.sin(Nt*4.3))+.13*Math.abs(Math.sin(Nt*9.1+2))+.1*a())),Yt=[Z,Math.max(4,At)];if(St){let qt=t(...e(C,St[0]),-5),jt=t(...e(C,Z),-5),st=t(...e(C,St[0]),St[1]),ft=t(...e(C,Z),Yt[1]),L=F*.52,Ot=I?[Math.max(-4,Math.min(St[1],L+a()*F*.1)),Math.max(-4,Math.min(Yt[1],L+a()*F*.1))]:[St[1],Yt[1]],Ct=t(...e(C,St[0]),Ot[0]),zt=t(...e(C,Z),Ot[1]);for(let[pt,_t]of[[[qt,jt,zt,qt,zt,Ct],at],[[Ct,zt,ft,Ct,ft,st],it]])for(let Gt of pt)N.push(Gt.x,Gt.y,Gt.z),V.push(_t.r,_t.g,_t.b)}St=Yt}w.setAttribute("position",new He(N,3)),w.setAttribute("color",new He(V,3));let et=new Fe(w,new Qe({vertexColors:!0,side:Le,fog:!1}));et.renderOrder=-1,i.add(et)},ct=(C,F,Y)=>{let $=[],B=[];if(Q(C,F,Y==="palm"?11:Y==="pine"?7:11,(I,w)=>{let N=M(I)+3+a()*9,V=I+(a()-.5)*1.2,[ht,at]=e(N,V),it=(R(I),0),St=!R(I),et=Y==="palm"?(St?52:30)+a()*9:Y==="pine"?(St?46:26)+a()*10:(St?42:20)+a()*5;if(Y==="pine"){$.push([t(ht,at,et*.1),.8,et*.2,.8]);for(let[dt,Z,Nt]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])B.push([t(ht,at,et*dt),et*Z,et*Nt,et*Z,a()*6])}else if(Y==="palm"){$.push([t(ht,at,et/2),.7,et,.7]);for(let dt=0;dt<9;dt++)B.push([t(ht,at,et),1,1,1,dt*.7+a()*.3])}else{$.push([t(ht,at,et*.3),.9,et*.6,.9]);for(let dt=0;dt<9;dt++)B.push([t(ht+(a()-.5)*13,at+(a()-.5)*9,et*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),A(new ke(.8,1,1,6),s(Y==="palm"?"#7a6248":"#4b3626"),$),Y==="pine")A(new Vs(1,1,8),nt("#1f4a2a",.28),B);else if(Y==="palm"){let I=[];for(let w=0;w<5;w++){let N=w/5,V=(w+1)/5,ht=(at,it)=>new rt(at*9.5,1.6*Math.sin(at*2.6)-at*at*5,it*1.25*Math.sin(Math.PI*Math.min(.97,at+.08)));I.push([ht(N,-1),ht(V,-1),ht(V,1),ht(N,1)])}A(r(I),s("#3d7a35",{side:Le,emissive:"#3d7a35",emissiveIntensity:.3}),B)}else A(new Ts(1,1),nt("#e9a3bd",.3),B)},bt=(C,F)=>{let Y=nt(F,.35),$=420,B=(at,it)=>{let[St,et]=e($,C),dt=C*Ye;return t(St+at*Math.cos(dt),et-at*Math.sin(dt),it)},T=150;for(let at of[-60,60])n(new cn(7,92,7),Y,!1,!1).position.copy(B(at,46));let I=at=>{let it=Math.abs(at);return it<=60?30+60*(it/60)**2:90-62*((it-60)/90)},w=[];for(let at=-T;at<=T;at+=10)w.push(B(at,I(at)));U(w,1.5,Y);let N=n(new cn(T*2,4,9),Y,!1,!1);N.position.copy(B(0,26)),N.rotation.y=-C*Ye;let V=[],ht=[];for(let at=-T+8;at<T;at+=8){let it=I(at)-26;it>2&&V.push([B(at,26+it/2),.5,it,.5]),ht.push([B(at,I(at)+1),1,1,1])}A(new cn(1,1,1),Y,V),A(new vn(1,6,5),new Qe({color:"#ffe2a8",fog:!1}),ht)},xt=[],Ht={hills:C=>Rt(1250,C*1.5,"#33304a",-178,178,.25),mountains:(C,F="#3a3f63",Y=1)=>{Rt(1500,C*1.7,F,-178,178,1,Y),Rt(1300,C*.62,"#2b2d49",-178,178,.5)},brick:(C,F,Y,$,B)=>mt(C,Math.max(F,h(Math.max(-45,Math.min(45,C)))+(R(C)?14:58)),Y,$,B),flats:(C,F)=>{let Y=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],$=0;Q(C,F,40,B=>{let T=48+a()*10,I=h(B)+62;mt(B,I,36,T,Y[$++%5],26);let w=[];for(let N=0;N<4;N++){let V=(ht,at,it)=>{let[St,et]=e(I+6+at*4,B),dt=B*Ye;return t(St+ht*Math.cos(dt),et-ht*Math.sin(dt),T-.5+it)};w.push([V(-14,N,N*2.2),V(14,N,N*2.2),V(14,N+1,N*2.2),V(-14,N+1,N*2.2)],[V(-14,N+1,N*2.2),V(14,N+1,N*2.2),V(14,N+1,N*2.2+2.2),V(-14,N+1,N*2.2+2.2)])}n(r(w),s(c.colors.seat,{side:Le}),!1,!1)})},palms:(C,F)=>ct(C,F,"palm"),pines:(C,F)=>ct(C,F,"pine"),blossoms:(C,F)=>ct(C,F,"blossom"),rocks:C=>{let F=[];for(let $=0;$<46;$++){let B=a(),T=C+(a()-.5)*13,I=M(T)-(R(T)?6:0)+a()*16,w=(R(T)?3:34)+(1-Math.abs(T-C)/6.5)*17*B,N=4+a()*5;F.push([t(...e(I,T),w),N,N*.8,N,a()*6])}A(new Ui(1,0),s("#7d6a58",{flatShading:!0}),F),n(new Vs(23,R(C)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(t(...e(M(C)+15,C),R(C)?9:24)),Ht.jet(C,3,R(C)?24:58,0,M(C)-(R(C)?4:2))},jet:(C,F,Y,$,B)=>{for(let T=0;T<F;T++){let I=C+(F>1?(T/(F-1)-.5)*($||3.4):0);xt.push([t(...e(B??M(I)+4,I),0),Y])}},fountain:(C,F)=>{let Y=[];for(let T=C;T<F;T+=2){let I=Math.min(F,T+2),w=3;Y.push([t(...e(h(T)+3,T),w),t(...e(h(I)+3,I),w),t(...e(h(I)+34,I),w+2),t(...e(h(T)+34,T),w+2)])}n(r(Y),new $e({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Le,roughness:.2}),!1,!1);let $=(F-C)*Ye*200,B=Math.max(3,Math.round($/9));for(let T=0;T<B;T++){let I=m(C+1,F-1,T/(B-1));xt.push([t(...e(h(I)+14,I),3),17+9*Math.sin(T*1.4)**2])}},water:(C,F)=>lt(C,F,null,900),pool:C=>{let F=h(C),Y=tt(C)+.3,$=(I,w,N=Y)=>t(...e(F+w,C+I),N),B=[[$(-4.4,1.5),$(4.4,1.5),$(4.4,30),$(-4.4,30)]];n(r(B),s("#c9b79a",{side:Le}),!1),n(r([[$(-3,5,Y+.3),$(3,5,Y+.3),$(3,17,Y+.3),$(-3,17,Y+.3)]]),new Qe({color:"#39c3ee",side:Le}),!1,!1),n(r([[$(-4.4,30,0),$(4.4,30,0),$(4.4,30,16),$(-4.4,30,16)]]),s("#8d6a4c",{side:Le}),!1);let T=[];for(let I=0;I<7;I++)T.push([$(-4+I*1.3,22,Y+4),2.6,1.3,2.6]);A(new Vs(1,1,10),nt("#e8ddc4",.3),T)},stacks:C=>{for(let B of[-3,3]){let T=M(C)+16,[I,w]=e(T,C+B);n(new ke(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(t(I,w,31));for(let V of[50,62])n(new ke(4,3.1,4,16),nt("#c8423a",.3),!1).position.copy(t(I,w,V))}let[F,Y]=e(M(C)+16,C),$=n(new cn(44,13,12),nt("#d9d3c4",.25),!0);$.position.copy(t(F,Y,7.5)),$.rotation.y=-C*Ye},truss:()=>{let C=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),F=(T,I,w)=>{let N=[];for(let V=0;V<=24;V++){let ht=V/24*2-1;N.push(t(ht*250,T-60*ht*ht,46+I*(1-ht*ht)))}return U(N,w,C),N},Y=[];for(let T=0;T<4;T++)Y.push([F(272+T*22,34+T*9,1.3),F(272+T*22,26+T*9,.8)]);let $=[];for(let[T,I]of Y)for(let w=1;w<24;w++){let N=T[w],V=I[w+(w%2?0:-1)],ht=N.distanceTo(V),at=new Fe(new ke(.5,.5,ht,5),C);at.position.copy(N).add(V).multiplyScalar(.5),at.quaternion.setFromUnitVectors(x,N.clone().sub(V).normalize()),i.add(at)}let B=[];for(let T=0;T<3;T++)for(let I=0;I<24;I++)B.push([Y[T][0][I],Y[T][0][I+1],Y[T+1][0][I+1],Y[T+1][0][I]]);n(r(B),s("#3a4658",{side:Le,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let T of[-1,1])n(new cn(16,58,60),s("#4b5566"),!1,!1).position.copy(t(T*252,240,28))},fan:()=>{let C=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),F=330,Y=170,$=[];for(let T=0;T<=30;T++){let I=Math.PI*T/30;$.push(t(Math.cos(I)*Y*1.25,F,34+Math.sin(I)*Y*.72))}U($,3,C);let B=[];for(let T=0;T<30;T++)B.push([t(0,F+1,34),$[T],$[T+1],t(0,F+1,34)]);n(r(B),new Qe({color:"#2b3f5c",side:Le,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let T=0;T<=30;T+=2.5){let I=$[Math.round(T)];U([t(0,F-1,34),t(0,F-1,34).lerp(I,.5),I],1.1,C)}for(let T of[.4,.7])U($.map(I=>t(0,F-1,34).lerp(I,T)),.8,C)},dome:()=>{let C=new Fe(new vn(330,36,14,0,6.284,0,1.5),new Qe({color:"#8e97a6",side:wn,fog:!1}));C.scale.y=.58,C.position.copy(t(0,100,0)),i.add(C);let F=new Fe(new vn(327,36,14,0,6.284,0,1.5),new Qe({color:"#5c6675",wireframe:!0,fog:!1}));F.scale.y=.58,F.position.copy(C.position),i.add(F);let Y=new Fe(new ke(322,322,72,48,1,!0),new Qe({color:"#39424f",side:wn,fog:!1}));Y.position.copy(t(0,100,20)),i.add(Y);for(let[$,B]of[[205,118],[150,138]]){let T=[];for(let I=0;I<=48;I++)T.push(t(Math.cos(I/24*Math.PI)*$,100+Math.sin(I/24*Math.PI)*$,B));U(T,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let C=o(256,128,($,B,T)=>{$.clearRect(0,0,B,T),$.fillStyle="#f4f6fa",$.fillRect(0,0,B,26),$.beginPath(),$.moveTo(0,26),$.lineTo(0,120),$.quadraticCurveTo(B*.06,60,B*.25,52),$.quadraticCurveTo(B*.45,46,B*.5,70),$.quadraticCurveTo(B*.55,46,B*.75,52),$.quadraticCurveTo(B*.94,60,B,120),$.lineTo(B,26),$.fill(),$.globalCompositeOperation="destination-out";for(let I=0;I<8;I++)$.fillRect(10+I*31,31,17,13);$.globalCompositeOperation="source-over"});C.wrapS=Cn;let F=[],Y=[];for(let $=-45;$<45;$+=3){let B=(I,w)=>t(...e(h(I)+49,I),w),T=(c.hiTop||34)+21;F.push([B($,T-12),B($+3,T-12),B($+3,T),B($,T)]),Y.push([B($,T/2),.6,T,.6])}n(r(F,$=>[$*.5,0,$*.5+.5,1]),new $e({map:C,transparent:!0,alphaTest:.4,side:Le,emissive:"#fff",emissiveMap:C,emissiveIntensity:.38}),!1,!1),A(new cn(1,1,1),s("#d9dfe8"),Y)},zigzag:(C,F)=>{let Y=[],$=Math.round((F-C)/2.6),B=[];for(let T=0;T<$;T++){let I=m(C,F,T/$),w=m(C,F,(T+1)/$),N=ht=>40+(ht%2?6:0),V=(ht,at,it)=>t(...e(h(ht)+at,ht),N(it)+(at-22)*.1);Y.push([V(I,22,T),V(w,22,T+1),V(w,52,T+1),V(I,52,T)]),T%2===0&&B.push([t(...e(h(I)+47,I),21),.7,42,.7])}n(r(Y),s("#e6e9ee",{side:Le,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),A(new ke(1,1,1,6),s("#c9d0da"),B)},span:bt,arch:C=>{let[F,Y]=e(640,C),$=[];for(let B=0;B<=40;B++){let T=B/40*2-1,I=150*(1-(Math.cosh(T*2.1)-1)/(Math.cosh(2.1)-1));$.push(t(F+T*78,Y,I))}n(new Ws(new fs($),90,4.2,3),new $e({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:C=>{let[F,Y]=e(620,C),$=nt("#b9c0ca",.35),B=(T,I,w,N,V=$)=>{n(new ke(T,I,w,18),V,!1,!1).position.copy(t(F,Y,N))};B(2.6,7,116,58),B(11,7,7,117),B(11,11,4,122,new Qe({color:"#ff6a5a",fog:!1})),B(6,10,5,127),B(1.8,2.6,24,141),B(.4,1.2,28,166)},pins:C=>{let F=c.board[1],Y=(c.board[2]||47)+12,$=C*Ye,B=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let T=0;T<7;T++){let I=(T-3)*8.4,[w,N]=e(F,C),V=t(w+I*Math.cos($),N-I*Math.sin($),Y+8);n(new ke(.3,.3,8,6),d,!1,!1).position.copy(V).setY(Y+4);let at=new bs;for(let St=0;St<16;St++){let et=St/16*6.283,dt=St%2?1.5:3.7;at[St?"lineTo":"moveTo"](Math.cos(et)*dt,Math.sin(et)*dt)}let it=n(new Fo(at),new Qe({color:B[T],side:Le,fog:!1}),!1,!1);it.position.copy(V),it.rotation.y=-$}}};Object.assign(Ht,{flag:C=>{let[F,Y]=e(h(C)+74,C);n(new ke(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(t(F,Y,34)),g.push(Qh({V:t,add:n,paper:o},F,Y,67,19,10,.4))},pens:(C,F)=>{let Y=(c.seats[y((C+F)/2)]?.[0]||11)-.6,$=(V,ht,at)=>t(...e(h(V)+1.2+(Y-1.2)*ht,V),at),B=(V,ht,at)=>{let it=[];for(let St=C;St<F-.01;St+=1.5){let et=Math.min(F,St+1.5);it.push([$(St,V,at),$(et,V,at),$(et,ht,at),$(St,ht,at)])}return it};n(r(B(0,1,.1)),s("#7d5236",{side:Le}),!1),n(r(B(.3,.72,.18)),s("#356b26",{side:Le}),!1);let T=(C+F)/2,I=n(r([[$(T,0,0),$(T,1,0),$(T,1,5),$(T,0,2.6)]]),s("#1f5a40",{side:Le}),!1),w=[];for(let V of[-1,1])for(let ht=0;ht<6;ht++)w.push([$(T+V*(3+ht*.8),.86,.9),1.1,1.8,1]);A(new ke(.42,.5,1,8),s("#e4e8ee"),w);let N=w.map(([V])=>[V.clone().setY(2.1),1,1,1]);A(new vn(.36,8,6),s("#c98f68"),N);for(let V of[-1,1]){let ht=n(new vn(3,16,6,0,7,0,1.2),s("#96633f"),!1);ht.scale.set(1,.12,.8),ht.position.copy($(T+V*5.4,.5,0))}},ladder:()=>{let C=l[0],F=l[1],Y=.085,[$,B]=e(C.r,C.d),[T,I]=e(F.r,F.d),w=Math.hypot(T-$,I-B),N=(T-$)/w,V=(I-B)/w,ht=V,at=-N,it=ht*-$+at*-B>0?1:-1,St=(At,Yt)=>t($+N*(w*Y+At)+ht*it*.35,B+V*(w*Y+At)+at*it*.35,Yt),et=C.h1,dt=[];for(let At of[-.7,.7])dt.push([St(At,et*.66),.16,et*.68,.16]);A(new cn(1,1,1),s("#dfe8e2"),dt);let Z=Math.atan2(V,N),Nt=[];for(let At=et*.34;At<et;At+=.95)Nt.push([St(0,At),1.4,.11,.11,Z]);A(new cn(1,1,1),s("#dfe8e2"),Nt)},backwall:(C,F)=>{let Y=[],$=[],B=[],T=w=>{let N=c.seats[y(w)];return[h(w)+N[1]+.4,N[3]]};for(let w=C;w<F-.01;w+=1.5){let N=Math.min(F,w+1.5),[V,ht]=T(w),[at,it]=T(N-.01),St=(et,dt,Z)=>t(...e(dt,et),Z);Y.push([St(w,V,0),St(N,at,0),St(N,at,it+6),St(w,V,ht+6)]),$.push([St(w,V-.5,ht+6.05),St(N,at-.5,it+6.05),St(N,at+.7,it+6.05),St(w,V+.7,ht+6.05)]),B.push([St(w,V-.15,ht+3),.35,6,.35,w*Ye])}n(r(Y),s("#35705a",{side:Le,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r($),s("#5d9a80",{side:Le}),!1),A(new cn(1,1,1),s("#2b5a48"),B);let I=(w,N,V,ht,at,it=512)=>{let[St,et]=T(w),dt=o(it,Math.round(it*V/N),at),Z=new On,Nt=new Fe(new cn(N+.8,V+.8,1),s("#1b3a2e")),At=new Fe(new In(N,V),new Qe({map:dt,fog:!1}));At.position.z=.56,Z.add(Nt,At),Z.position.copy(t(...e(St+3,w),et+6+ht+V/2)),Z.lookAt(t(0,0,30)),i.add(Z);for(let Yt of[-N*.36,N*.36]){let[qt,jt]=e(St+3.6,w),st=w*Ye;n(new ke(.4,.5,et+6+ht,8),d,!1,!1).position.copy(t(qt+Yt*Math.cos(st),jt-Yt*Math.sin(st),(et+6+ht)/2))}};I(-4.6,22,11,3.5,(w,N,V)=>{w.fillStyle="#071224",w.fillRect(0,0,N,V),w.textBaseline="middle",w.fillStyle="#f5a623",w.font=`400 ${V*.2}px 'Bebas Neue',Impact,sans-serif`,w.textAlign="center",w.fillText("LINE SCORE",N/2,V*.15),w.fillStyle="#fff",["GUEST","HOME"].forEach((ht,at)=>{let it=V*(.46+at*.3);w.font=`400 ${V*.22}px 'Bebas Neue',Impact,sans-serif`,w.textAlign="left",w.fillText(ht,N*.06,it),w.textAlign="center",["3 7 0","4 8 1"][at].split(" ").forEach((St,et)=>{w.fillStyle=et?"#fff":"#f5a623",w.fillText(St,N*(.62+et*.14),it),w.fillStyle="#fff"})})}),I(20.5,17,7,1.2,(w,N,V)=>{w.fillStyle="#0d1f3c",w.fillRect(0,0,N,V),w.strokeStyle="#f5a623",w.lineWidth=9,w.strokeRect(9,9,N-18,V-18),w.textAlign="center",w.textBaseline="middle",w.font=`400 ${V*.58}px 'Bebas Neue',Impact,sans-serif`,w.fillStyle="#fff",w.fillText("CAGE NIGHT",N/2,V*.54)}),I(29.5,17,7,1.2,(w,N,V)=>{w.fillStyle="#f2efe2",w.fillRect(0,0,N,V),w.fillStyle="#b0273a",w.textAlign="center",w.textBaseline="middle",w.font=`400 ${V*.58}px 'Bebas Neue',Impact,sans-serif`,w.fillText("HIT IT HERE",N/2,V*.54)})},redseat:C=>{let F=c.seats[y(C)];if(!F)return;let Y=.62,$=n(new cn(1.7,1.9,1.5),new Qe({color:"#e0202c"}),!1,!1);$.position.copy(t(...e(h(C)+m(F[0],F[1],Y),C),m(F[2],F[3],Y)+1.1)),$.rotation.y=-C*Ye}});let tt=C=>{let F=y(C);return Math.max(l[F].h1,l[F+1].h0)};for(let[C,...F]of c.props)Ht[C]?.(...F);if(xt.length){let C=new Qe({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:wi});C.onBeforeCompile=$=>{$.uniforms.clock=b,$.vertexShader=`uniform float clock;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let F=new ke(.35,1,1,8,6,!0);F.translate(0,.5,0),A(F,C,xt.map(([$,B])=>[$,1.1,B,1.1]));let Y=xt.map(([$,B])=>{let T=new Gs(new vs({map:p,color:"#9fd4ff",transparent:!0,opacity:.32,blending:wi,depthWrite:!1}));return T.scale.set(11,B*.9,1),T.position.copy($),T.position.y+=B*.55,T});i.add(...Y)}}function $x({S:i,V:t,pol:e,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(it=>it[0]==="dome"))return h;let f=Ed((a.seed||11)+77),u=a.city??.7,d=(a.props||[]).filter(it=>it[0]==="water"),p=(a.props||[]).filter(it=>it[0]==="brick"||it[0]==="flats"),b=(a.props||[]).filter(it=>it[0]==="span"),m=(a.props||[]).filter(it=>it[0]==="arch"||it[0]==="needle"),g=.32,y=Math.cos(g),R=Math.sin(g),M=132,D=88,E=24,x={clippingPlanes:[c]},A=[[o[0],-45],[o.at(-1),45]].map(([it,St])=>e(it.r*1.12,St)),Q=(it,St,[et,dt])=>{let Z=fn((it*et+St*dt)/(et*et+dt*dt),0,1);return Math.hypot(it-et*Z,St-dt*Z)},U=(it,St,et=0)=>{let dt=Math.hypot(it,St),Z=Math.atan2(it,St)/Ye,Nt=Math.abs(Z),At=a.boston&&Z>-37&&Z<-9;return dt>1130||!At&&A.some(Yt=>Q(it,St,Yt)<150+et)||Nt<=50&&dt<l(fn(Z,-45,45))+(At?34:80)+et||At&&[[-128,158],[-62,232]].some(([Yt,qt])=>Math.hypot(it-Yt,St-qt)<19)||d.some(([,Yt,qt])=>Z>Yt-1&&Z<qt+1&&dt<915)||p.some(([Yt,qt,jt])=>Yt==="flats"?Z>qt-4&&Z<jt+4&&dt<l(fn(Z,-45,45))+116:Nt<=60&&Math.abs(Z-qt)<22&&dt<370)||m.some(Yt=>{let[qt,jt]=e(Yt[0]==="arch"?640:620,Yt[1]);return Math.hypot(it-qt,St-jt)<(Yt[0]==="arch"?96:34)})?!1:!b.some(Yt=>Math.abs(Z-Yt[1])<24&&Math.abs(dt-420)<34)},nt=new qe,mt=new Yn,lt=new rt(0,1,0),Rt=new ze,ct=(it,St)=>[it*y-St*R,it*R+St*y],bt=(it,St,et,dt)=>{if(!et.length)return;let Z=new li(it,St,et.length);et.forEach(([Nt,At,Yt,qt,jt,st,ft,L],Ot)=>{Z.setMatrixAt(Ot,nt.compose(t(Nt,At,Yt),mt.setFromAxisAngle(lt,ft),new rt(qt,jt,st))),dt&&Z.setColorAt(Ot,Rt.set(L))}),i.add(Z),et.close&&h.push(Z)},xt=[],Ht=[],tt=[],C=[],F=[],Y=9,$=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],B=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let it=-Y;it<=Y;it++)for(let St=-13;St<=13;St++){let et=f()<.05+.1*(1-u),dt=4,Z=2,Nt=(M-E)/dt,At=(D-E)/Z;for(let Yt=0;Yt<dt;Yt++)for(let qt=0;qt<Z;qt++){let[jt,st]=ct(it*M+(Yt+.5)*Nt-(M-E)/2,St*D+(qt+.5)*At-(D-E)/2),ft=Math.hypot(jt,st);if(!U(jt,st)){f();continue}if(et||f()<.1*(1.4-u)){for(let _t=0;_t<3;_t++){let Gt=5+f()*4;C.push([jt+(f()-.5)*Nt,st+(f()-.5)*At,Gt*.95+2,Gt,Gt*1.05,Gt,f()*6,["#24482b","#2c5530","#1d3d28"][_t]])}continue}let L=fn((ft-420)/560,0,1),Ot=f()<.1+L*(.25+.6*u),Ct=Ot?30+f()**1.8*(26+74*L*(.35+u)):15+f()*13,zt=Nt-1.5-f()*3,pt=At-3-f()*5;(Ot?Ht:xt).push([jt,st,Ct/2-.5,zt,Ct,pt,g,(Ot?B:$)[Math.floor(f()*(Ot?5:7))]]),!Ot&&f()<.62&&tt.push([jt,st,Ct-.5,zt+1.4,5+f()*4,pt+1.4,g,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(f()*4)]])}for(let[Yt,qt]of[[-M/2,-D/2],[0,-D/2],[-M/2,0],[M/4,-D/2],[-M/4,-D/2]]){let[jt,st]=ct(it*M+Yt,St*D+qt);if(U(jt,st,6)&&(F.push(t(jt,st,11)),f()<.75)){let ft=4.2+f()*3,[L,Ot]=ct(it*M+Yt+9,St*D+qt+9);C.push([L,Ot,ft+2.5,ft,ft*1.1,ft,0,"#28502e"])}}}let T=(it,St,et)=>r(256,256,(dt,Z)=>{dt.fillStyle="#000",dt.fillRect(0,0,Z,Z);for(let Nt=0;Nt<St;Nt++)for(let At=0;At<it;At++)f()<et&&(dt.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(f()**1.5*4)],dt.globalAlpha=.35+f()*.65,dt.fillRect((At+.28)*Z/it,(Nt+.26)*Z/St,Z/it*.44,Z/St*.5));dt.globalAlpha=1}),I=(it,St,et,dt)=>new $e({roughness:.9,emissive:"#fff",emissiveMap:T(it,St,et),emissiveIntensity:dt,...x}),w=new $e({color:"#8b8794",roughness:1,...x}),N=new cn(1,1,1),V=it=>[it,it,w,w,it,it],ht=([it,St])=>{let et=Math.atan2(it,St)/Ye;return!!a.boston&&et>-40&&et<-6&&Math.hypot(it,St)<l(et)+96},at=(it,St,et)=>{bt(it,St,et.filter(Z=>!ht(Z)),!0);let dt=et.filter(ht);dt.close=!0,bt(it,St,dt,!0)};at(N,V(I(4,3,.5,.8)),xt),at(N,V(I(7,11,.34,.6)),Ht);{let it=new un,St=[-.5,0,.5],et=[.5,0,.5],dt=[.5,0,-.5],Z=[-.5,0,-.5],Nt=[-.5,1,0],At=[.5,1,0];it.setAttribute("position",new He([St,et,At,St,At,Nt,dt,Z,Nt,dt,Nt,At,et,dt,At,Z,St,Nt].flat(),3)),it.computeVertexNormals(),at(it,new $e({roughness:.95,...x}),tt)}at(new Ts(1,1),new $e({roughness:1,emissive:"#16301c",emissiveIntensity:.5,...x}),C),F.length&&i.add(new cs(new un().setFromPoints(F),new Zi({color:"#ffc67a",size:7,map:Kx(r),transparent:!0,depthWrite:!1,blending:wi,...x})));{let it=r(528,352,(Z,Nt,At)=>{let Yt=Nt/M;Z.fillStyle="#262a36",Z.fillRect(0,0,Nt,At),Z.fillStyle="#39403c",Z.fillRect(E/2*Yt,E/2*Yt,Nt-E*Yt,At-E*Yt),Z.strokeStyle="#5a5d68",Z.lineWidth=6,Z.strokeRect(E/2*Yt,E/2*Yt,Nt-E*Yt,At-E*Yt),Z.fillStyle="rgba(240,205,130,.5)";for(let qt=0;qt<12;qt++)Z.fillRect(qt*Nt/12,-1,Nt/26,3),Z.fillRect(-1,qt*At/12,3,At/26);for(let[qt,jt]of[[0,0],[Nt/2,0],[Nt/4,0],[Nt*.75,0],[0,At/2]])for(let[st,ft]of[[0,0],[Nt,0],[0,At],[Nt,At]]){let L=Z.createRadialGradient(qt+st,jt+ft,0,qt+st,jt+ft,70);L.addColorStop(0,"rgba(255,196,120,.55)"),L.addColorStop(1,"rgba(255,196,120,0)"),Z.fillStyle=L,Z.fillRect(0,0,Nt,At)}});it.wrapS=it.wrapT=Cn;let St=new In(2640,2640),et=St.attributes.uv;for(let Z=0;Z<et.count;Z++)et.setXY(Z,et.getX(Z)*2640/M+.5,et.getY(Z)*2640/D+.5);St.rotateX(-Math.PI/2);let dt=n(St,new $e({map:it,emissive:"#fff",emissiveMap:it,emissiveIntensity:.35,roughness:1}),!1,!1);dt.rotation.y=g,dt.position.y=-.4}{let it=r(4096,256,(et,dt,Z)=>{et.clearRect(0,0,dt,Z);for(let[Nt,At,Yt]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let qt=0;qt<dt;){let jt=Yt*(.4+f()),st=Z*At*(.22+f()**2.2*.7*(.35+.65*u)+.08);et.fillStyle=Nt,et.fillRect(qt,Z-st,jt+1,st),et.fillStyle="#ffd9a0";for(let ft=0;ft<jt*st/260;ft++)et.globalAlpha=.25+f()*.6,et.fillRect(qt+2+f()*(jt-4),Z-st+4+f()*(st-6),2,2);et.globalAlpha=1,qt+=jt}}),St=new Fe(new ke(1190,1190,150,96,1,!0),new Qe({map:it,side:wn,transparent:!0,alphaTest:.5,fog:!1}));it.wrapS=Cn,it.repeat.x=2,St.position.y=70,i.add(St)}return h}var Kx=i=>i(64,64,(t,e)=>{let n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)});function Qx({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h,blown:f}){let u=new qe,d=new Yn,p=new rt(0,1,0),b=[],m=[],g=200,y=new cn(1,1,1),R=(k,q,ot,j=0)=>{let[J,Bt]=e(q,45*k);return t(J+k*ot*Math.SQRT1_2,Bt-ot*Math.SQRT1_2,j)},M=(k,q,ot)=>{if(!ot.length)return;let j=new li(k,q,ot.length);return ot.forEach(([J,Bt,ee,Mt,de=0],Qt)=>j.setMatrixAt(Qt,u.compose(J,d.setFromAxisAngle(p,de),new rt(Bt,ee,Mt)))),i.add(j),j},D=(k,q,ot,j,J,Bt,ee=!0)=>{let Mt=n(y,Bt,ee);return Mt.scale.set(q,ot,j),Mt.position.copy(k),Mt.rotation.y=J,Mt},E=(k,q,ot)=>Ci(fn((k-q)/(ot-q),0,1)),x=(k,q,ot)=>(k*q-ot)*Math.SQRT1_2,A=(k,q,ot)=>(k*q+ot)*Math.SQRT1_2,Q=o(256,256,(k,q)=>{k.clearRect(0,0,q,q),k.strokeStyle="rgba(196,203,206,.85)",k.lineWidth=5;for(let ot=-8;ot<=8;ot++)k.beginPath(),k.moveTo(ot*32,0),k.lineTo(ot*32+q,q),k.stroke(),k.beginPath(),k.moveTo(ot*32+q,0),k.lineTo(ot*32,q),k.stroke()});Q.wrapS=Q.wrapT=Cn;let U=new $e({map:Q,transparent:!0,side:Le,depthWrite:!1,roughness:.6,metalness:.2}),nt=s("#aeb6ba",{metalness:.5,roughness:.45}),mt=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),lt=(k,q,ot,j=.3)=>{let J=[],Bt=[],ee=[],Mt=[];k.slice(0,-1).forEach((Qt,Dt)=>{let pe=k[Dt+1],me=Qt.distanceTo(pe),le=Math.max(1,Math.round(me/9)),se=-Math.atan2(pe.z-Qt.z,pe.x-Qt.x);J.push([Qt,pe,pe.clone().setY(pe.y+q),Qt.clone().setY(Qt.y+q)]),Bt.push(me);for(let ue=0;ue<=le;ue++)ee.push([Qt.clone().lerp(pe,ue/le).add(new rt(0,q/2,0)),.17,q,.17]);let xe=Qt.clone().lerp(pe,.5);xe.y+=q,Mt.push(new qe().compose(xe,new Yn().setFromEuler(new Ni(0,se,Math.atan2(pe.y-Qt.y,Math.hypot(pe.x-Qt.x,pe.z-Qt.z)),"YXZ")),new rt(me+.1,j,j)))});let de=new li(y,ot,Mt.length);Mt.forEach((Qt,Dt)=>de.setMatrixAt(Dt,Qt)),i.add(de),n(r(J,Qt=>[0,0,Bt[Qt]/3,q/3]),U,!1,!1),M(new ke(1,1,1,6),nt,ee)},Rt=new qe().makeScale(0,0,0),ct=k=>{b.forEach(ot=>{ot.visible=!!k});let q=k&&k.A.clone().sub(k.E).setY(0).normalize();for(let ot of m){let j=ot.hide?.(k);ot.at.forEach((J,Bt)=>ot.m.setMatrixAt(Bt,(j?j[Bt]:q&&J.clone().sub(k.E).dot(q)<215)?Rt:ot.was[Bt])),ot.m.instanceMatrix.needsUpdate=!0}};ct.all=k=>{b.forEach(ot=>{ot.visible=!0});let q=k.map(ot=>ot.A.clone().sub(ot.E).setY(0).normalize());for(let ot of m){let j=k.map(J=>ot.hide?.(J));ot.at.forEach((J,Bt)=>ot.m.setMatrixAt(Bt,k.some((ee,Mt)=>j[Mt]?j[Mt][Bt]:J.clone().sub(ee.E).dot(q[Mt])<150)?Rt:ot.was[Bt])),ot.m.instanceMatrix.needsUpdate=!0}};let bt=k=>o(256,512,(q,ot,j)=>{if(q.clearRect(0,0,ot,j),k==="pine"){q.fillStyle="#4b3a2c",q.fillRect(ot/2-4,j*.1,8,j*.9);for(let Mt=j*.04,de=0;Mt<j*.86;Mt+=j*.033,de++){let Qt=(8+Mt/j*118)*(.72+a()*.42);for(let Dt of[-1,1])for(let pe=0;pe<26;pe++){let me=a(),le=ot/2+Dt*me*Qt,se=Mt+me*12+(a()-.5)*17;q.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],q.globalAlpha=.9,q.beginPath(),q.ellipse(le,se,5+a()*9,2+a()*3,Dt*.35,0,7),q.fill()}}q.globalAlpha=1;return}let J=k==="birch",Bt=J?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],ee=(Mt,de,Qt,Dt,pe,me)=>{let le=Mt+Math.sin(Qt)*Dt,se=de-Math.cos(Qt)*Dt;if(q.strokeStyle=Bt[me>3?0:1],q.lineWidth=Math.max(1.1,pe),q.lineCap="round",q.beginPath(),q.moveTo(Mt,de),q.quadraticCurveTo((Mt+le)/2+(a()-.5)*Dt*.16,(de+se)/2,le,se),q.stroke(),!me){if(k==="oak")for(let ue=0;ue<2;ue++)a()<.5&&(q.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],q.fillRect(le+a()*6-3,se+a()*6-3,4,3));return}let xe=me>4?2:2+(a()<.55?1:0);for(let ue=0;ue<xe;ue++)ee(le,se,Qt*.82+(ue-(xe-1)/2)*(.52+a()*.28)+(a()-.5)*.16,Dt*(.68+a()*.16),pe*.64,me-1);me>2&&ee(Mn(Mt,le,.6),Mn(de,se,.6),Qt+(a()<.5?-1:1)*(.6+a()*.35),Dt*.6,pe*.45,me-2)};ee(ot/2,j,(a()-.5)*.1,j*(J?.3:.27),J?9:15,6)}),xt=(()=>{let k=new In(1,1),q=k.clone().rotateY(Math.PI/2),ot=gc([k,q]);return ot.translate(0,.5,0),ot})(),Ht=(k,q,ot,j=0)=>{n(new ke(.16,.3,ot,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(t(k,q,j+ot/2)),n(new vn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(t(k,q,j+ot+.2)),f.push(Qh({V:t,add:n,paper:o},k,q,j+ot-.7,9.5,5.2,.18))};if(l.own===2)return jx({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:M,put:D,run:lt,link:U,pipe:nt,yellow:mt,box:y,offOf:x,alongOf:A,later:b,woods:m,paintTree:bt,cross:xt,flagpole:Ht}),ct;if(l.own===4)return Md({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,people:h,by:R,many:M,put:D,run:lt,link:U,pipe:nt,box:y,offOf:x,alongOf:A,later:b,woods:m,cross:xt,flagpole:Ht}),ct;if(l.own===5)return Ad({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:M,put:D,run:lt,link:U,pipe:nt,yellow:mt,box:y,later:b,woods:m,cross:xt}),ct;let tt=l.own===3,C=Math.SQRT1_2,F=(k,q={})=>s(k,{side:Le,...q}),Y=11,$=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],B=k=>{let q=0;for(;q<$.length-2&&k>$[q+1][0];)q++;let[ot,j,J]=$[q],[Bt,ee,Mt]=$[q+1],de=E(k,ot,Bt);return[Mn(j,ee,de),Mn(J,Mt,de)]},T=(k,q)=>Math.max(Y*E(-q,...B(k)),8*E(-(k+q)*C,31,58)*(1-E((q-k)*C,45,120)))*(1-.72*E(-k,74,126)*E(-q,-40,20)),I=(k,q)=>11*E(Math.max(-k-17,Math.hypot(k,q)-g-7),0,50)*E(q,118,165)*(1-E(k,50,130)),w=(k,q,ot=0)=>{let j=T(k,q)-I(k,q)+ot-(tt?Y:0),J=-100-q,Bt=k+12;return tt?t((J-Bt)*C,(J+Bt)*C,j):t((k-q)*C,(k+q)*C,j)},N=(k,q)=>tt?[(q-k)*C-12,-100-(k+q)*C]:[(k+q)*C,(q-k)*C],V=(k,q)=>({P:k,turn:q,by:(ot,j,J,Bt=0)=>{let[ee,Mt]=e(j,45*ot);return k(ee+ot*J*C,Mt-J*C,Bt)}}),ht=V((k,q,ot=0)=>w((k+q)*C,(q-k)*C,ot),tt?Math.PI/2:0),at=V((k,q,ot=0)=>w((q-k)*C-12,-100-(k+q)*C,ot),tt?0:-Math.PI/2),it=tt?Math.PI*.75:Math.PI/4,St=(k,q,ot)=>{let j=!1;for(let J=0,Bt=k.length-1;J<k.length;Bt=J++){let[ee,Mt]=k[J],[de,Qt]=k[Bt];Mt>ot!=Qt>ot&&q<(de-ee)*(ot-Mt)/(Qt-Mt)+ee&&(j=!j)}return j},et=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],dt=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],Z=(k,q)=>{let ot=new fs(k.map(([Bt,ee])=>new rt(Bt,0,ee))).getPoints(28),j=[],J=[];return ot.forEach((Bt,ee)=>{let Mt=ot[Math.max(0,ee-1)],de=ot[Math.min(ot.length-1,ee+1)],Qt=Math.hypot(de.x-Mt.x,de.z-Mt.z),Dt=-(de.z-Mt.z)/Qt*q/2,pe=(de.x-Mt.x)/Qt*q/2;j.push([Bt.x+Dt,Bt.z+pe]),J.unshift([Bt.x-Dt,Bt.z-pe])}),[...j,...J]},Nt=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],At=Nt.map((k,q)=>Z(k,q>1?26:21)),Yt=Nt.map((k,q)=>Z(k,q>1?33:28)),qt=[271,-36],jt=(k,q)=>[qt[0]+k*Math.cos(q*Ye),qt[1]+k*Math.sin(q*Ye)],st=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(k,q)=>jt(86,48-q*8))],ft=[[196,-27],[230,-27],[230,28],[196,28]],L=[[256,-174],[256,-136],[314,-146],[316,-180]],Ot=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],Ct=(k,q)=>{let[ot,j]=e(k,q);return[(ot+j)*C,(j-ot)*C]},zt=(k,q)=>{let[ot,j]=e(k,q);return[(j-ot)*C-12,-100-(ot+j)*C]},pt=(k,q,ot=-45,j=45)=>Array.from({length:31},(J,Bt)=>k(q,Mn(ot,j,Bt/30))),_t=(k,q,ot)=>k>0?[q,-ot]:[-ot,q],Gt=(k,q,ot)=>k>0?[ot-12,-100-q].map((j,J)=>J?j:-ot-12):[q-12,-100+ot];{let q=o(2048,2048,(Mt,de)=>{let Qt=de/1040,Dt=(ue,Ae)=>{Mt.beginPath(),ue.forEach((Ze,_)=>Mt[_?"lineTo":"moveTo"](...Ze)),Mt.closePath(),Mt.fillStyle=Ae,Mt.fill()},pe=(ue,Ae,Ze,_,G,It,Et,Lt=1.6,he)=>{for(let ye=0;ye<ue;ye++){let ge=Mn(_,It,a()),we=Mn(G,Et,a());he&&!he(ge,we)||(Mt.globalAlpha=Ze*(.4+a()*.6),Mt.fillStyle=Ae[Math.floor(a()*Ae.length)],Mt.fillRect(ge,we,.5+a()*Lt,.5+a()*Lt*.7))}Mt.globalAlpha=1};Mt.setTransform(Qt,0,0,Qt,460*Qt,520*Qt),Mt.fillStyle="#6a5037",Mt.fillRect(-460,-520,1040,1040),pe(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),Dt(Ot,"#526f30"),pe(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(ue,Ae)=>St(Ot,ue,Ae));{let[ue,Ae]=[-398,-161],Ze="#97846f",_=(It,Et)=>[ue+(It+Et)*C,Ae+(It-Et)*C],G=(It,Et,Lt,he)=>{Mt.beginPath(),Mt.arc(It,Et,Lt,0,6.2832),Mt.fillStyle=he,Mt.fill()};Mt.save(),Dt([_(-6,-6),_(240,-6),_(240,240),_(-6,240)],"rgba(0,0,0,0)"),Mt.clip(),G(ue+60,Ae,95,Ze),Mt.restore(),Dt([_(7,7),_(84,7),_(84,84),_(7,84)],"#526f30"),G(ue,Ae,14,Ze),G(ue+60,Ae,9,Ze),Mt.strokeStyle="#efece2",Mt.lineWidth=.6;for(let It of[_(300,0),_(0,300)])Mt.beginPath(),Mt.moveTo(ue,Ae),Mt.lineTo(...It),Mt.stroke()}Dt([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),Dt([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let ue of[-16,-21.5])Dt([[92,ue],[92,ue-1.6],[199,ue-5.6],[199,ue-3.6]],"rgba(118,104,76,.55)");Dt([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[ue,Ae]of[[118,6.5],[165,6]])Mt.beginPath(),Mt.arc(ue,-36,Ae,0,6.2832),Mt.fillStyle="#96765f",Mt.fill();pe(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),pe(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),Dt([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),pe(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),Dt([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let ue of Yt)Dt(ue,"#857d6c");for(let[ue,Ae]of[...At.map(Ze=>[Ze,"#737477"]),[et,"#978d7b"],[dt,"#7e7d7b"],[ft,"#85837e"],[st,"#8f8e8a"],[L,"#a08a68"]]){Dt(ue,Ae);let Ze=ue.map(G=>G[0]),_=ue.map(G=>G[1]);pe(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...Ze),Math.min(..._),Math.max(...Ze),Math.max(..._),1,(G,It)=>St(ue,G,It))}{let ue=(Ae,Ze,_)=>{Mt.beginPath(),Mt.arc(...Ae,Ze,0,6.2832),Mt.fillStyle=_,Mt.fill()};Mt.save(),Dt([jt(-4,0),jt(86,-45),jt(110,0),jt(86,45)],"rgba(0,0,0,0)"),Mt.clip(),ue(jt(30,0),40,"#9b8f7d"),Mt.restore(),ue(jt(0,0),7,"#9b8f7d"),ue(jt(32,0),3,"#b3a893"),Mt.strokeStyle="#f2efe6",Mt.lineWidth=.7;for(let Ae of[-45,45])Mt.beginPath(),Mt.moveTo(...jt(1,Ae)),Mt.lineTo(...jt(85,Ae)),Mt.stroke()}{let ue=5,Ae=()=>(ue=ue*16807%2147483647)/2147483647;for(let Ze=0;Ze<14e3;Ze++){let _=69+Ae()*351,G=-325+Ae()*164;St(et,_,G)&&(Mt.globalAlpha=.2+Ae()*.3,Mt.fillStyle=["#c9c1b2","#6c6354","#857a68","#b3a998"][Ze%4],Mt.fillRect(_,G,.5+Ae()*1.2,.5+Ae()*.9))}Mt.globalAlpha=1}{let ue=Mt.createLinearGradient(-97,0,-46,0);ue.addColorStop(0,"rgba(106,80,55,1)"),ue.addColorStop(.25,"rgba(106,80,55,1)"),ue.addColorStop(1,"rgba(106,80,55,0)"),Mt.fillStyle=ue,Mt.fillRect(-97,-81,52,56),pe(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let me=ue=>{Mt.save(),Mt.beginPath(),[ue(0,0),...pt(ue,200)].forEach((Ae,Ze)=>Mt[Ze?"lineTo":"moveTo"](...Ae)),Mt.clip();for(let Ae=-45;Ae<60;Ae++)Mt.fillStyle=Ae&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",Mt.fillRect(-440,Ae*9.5,880,9.5),Mt.fillRect(Ae*9.5,-440,9.5,880);Mt.restore()},le="#4b6b2c",se="#96765f",xe="#6d6e69";Dt([...pt(Ct,201),_t(1,200,7),_t(1,80,14),_t(1,40,24),_t(1,0,24),[-24,-14],[-24,0],_t(-1,40,24),_t(-1,80,14),_t(-1,200,7)],le),me(Ct),Dt([[-20,-20],[58,-19],...pt((ue,Ae)=>{let[Ze,_]=e(ue,Ae);return[(Ze+_+50)*C,(_+50-Ze)*C]},59,-78,78).reverse(),[-19,58]],se),Dt([[6,6],[64,4],[66,66],[4,64]],le);{let[ue,Ae]=Ct(50,0);Mt.beginPath(),Mt.arc(ue,Ae,5.6,0,6.2832),Mt.fillStyle=se,Mt.fill()}Dt([...pt(zt,201),Gt(1,200,25),Gt(1,0,28),Gt(-1,0,25),Gt(-1,200,5.5)],le),me(zt);{let[ue,Ae]=zt(43,0);Mt.beginPath(),Mt.arc(ue,Ae,58,0,6.2832),Mt.fillStyle=xe,Mt.fill(),Dt([Gt(1,48,27.4),Gt(1,-3,28.4),Gt(-1,-3,25.8),Gt(-1,51,20.4),[ue,Ae]],xe)}Mt.strokeStyle="#efece2",Mt.lineWidth=.5;for(let[ue,Ae]of[[Ct,45],[Ct,-45],[zt,45],[zt,-45]])Mt.beginPath(),Mt.moveTo(...ue(2,Ae)),Mt.lineTo(...ue(200,Ae)),Mt.stroke()});q.anisotropy=8;let ot=188,j=1130,J=new In(j,j,ot,ot);J.rotateX(-Math.PI/2);let Bt=J.attributes.position,ee=J.attributes.uv;for(let Mt=0;Mt<Bt.count;Mt++){let de=Bt.getX(Mt)+45,Qt=-Bt.getZ(Mt)-12,Dt=w(de,Qt,-.25);Bt.setXYZ(Mt,Dt.x,Dt.y,Dt.z),ee.setXY(Mt,fn((de+460)/1040,.004,.996),fn(1-(Qt+520)/1040,.004,.996))}J.computeVertexNormals(),n(J,new $e({map:q,roughness:1}),!1)}let $t=F("#1b5a3f",{roughness:.85}),P=F("#17181b",{roughness:1}),S=k=>{let q=[];for(let ot=-45;ot<=45;ot+=3)q.push(k.P(...e(g+.3,ot)));return q},W=(k,q,ot)=>{let j=[],J=(Bt,ee)=>k.P(...e(g-.1,Bt),ee);for(let Bt=0;Bt<6;Bt++){let ee=Mn(q,ot,Bt/6),Mt=Mn(q,ot,(Bt+1)/6);j.push([J(ee,.15),J(Mt,.15),J(Mt,3.7),J(ee,3.7)])}n(r(j),$t,!0)};lt(S(ht),4,mt,.4),lt(S(at),4,mt,.4),W(ht,-9,4),W(at,-10,-.8),W(at,.4,9),lt([ht.by(1,68,19),ht.by(1,130,12),ht.by(1,g,7),ht.P(...e(g+.3,45))],4,mt,.3),lt([ht.by(-1,75,19),ht.by(-1,140,12),ht.by(-1,g,7),ht.P(...e(g+.3,-45))],4,nt,.22);for(let k of[-1,1])lt([ht.by(k,6,25),ht.by(k,42,20)],5,nt,.2);let wt=(k,q)=>k>0?28-(q-1)*.015:25.4-(q-1)*.1;for(let[k,q,ot,j]of[[1,21,45,60],[-1,24,48,76]]){let J=Bt=>at.by(k,Bt,wt(k,Bt));lt([at.P(...e(g+.3,45*k)),J(g),J(j)],4,mt,.3),lt([J(j),J(ot)],5,nt,.2),lt([J(q),J(6)],5,nt,.2)}for(let k of[ht,at])M(new ke(1,1,1,8),s("#f2c81e"),[-1,1].map(q=>[k.P(...e(g+.6,45*q),6),.3,12,.3]));let Ut=()=>{let k=at,q=14,ot=(Mt,de,Qt)=>[(Mt*de+Mt*Qt)*C,(de-Qt)*C],j=[ot(-1,1,wt(-1,1)),[-10.5,-22.8],[.5,-25.2],[11.5,-24],ot(1,1,wt(1,1))],J=(Mt,de,Qt,Dt=0)=>{let[pe,me]=j[Mt],[le,se]=j[Mt+1];return k.P(Mn(pe,le,de),Mn(me,se,de)+Dt,Qt)},Bt=[],ee=[];lt(j.map(Mt=>k.P(...Mt)),q,nt,.2);for(let Mt=0;Mt<4;Mt++){Bt.push([J(Mt,0,q),J(Mt,1,q),J(Mt,1,q+3.2,3.6),J(Mt,0,q+3.2,3.6)]);let de=Mt?0:.3,Qt=Mt<3?1:.97;ee.push([J(Mt,de,.1,.3),J(Mt,Qt,.1,.3),J(Mt,Qt,4.7,.3),J(Mt,de,4.7,.3)])}n(r(Bt,()=>[0,0,4,1.6]),U,!1,!1),n(r(ee),P,!0)};((k,q,ot,j,J)=>{lt([k.by(-1,4,26),k.P(-q,ot),k.P(q,ot),k.by(1,4,26)],j,nt,.2),n(r([[k.P(-q,ot,j),k.P(q,ot,j),k.P(q,ot+4,j+3.5),k.P(-q,ot+4,j+3.5)]],()=>[0,0,9,2]),U,!1,!1),n(r([[k.P(-J,ot+.3,.1),k.P(J,ot+.3,.1),k.P(J,ot+.3,4.6),k.P(-J,ot+.3,4.6)]]),P,!0)})(ht,14,-25,13,11),Ut();{let k=ht,q=(J,Bt,ee,Mt,de,Qt,Dt)=>{let pe=k.P(J,Bt,0);return pe.y=k.P(J,-45,0).y+ee,D(pe,Mt,de,Qt,k.turn,Dt)};q(2,-45,4.6,10,9.6,8,s("#23914c")),q(2,-45,9.7,11.4,.6,9.6,s("#17633a")),q(2,-40.9,6.4,5,3,.25,s("#1a743c")),q(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let ot=[],j=[k.by(-1,46,28),k.by(-1,8,32),k.P(-15,-30),k.P(15,-30),k.by(1,8,32),k.by(1,40,28)];j.slice(0,-1).forEach((J,Bt)=>{let ee=j[Bt+1],Mt=J.distanceTo(ee),de=Math.atan2(-(ee.z-J.z),ee.x-J.x);for(let Qt=0;Qt<Mt;Qt+=1.75)for(let Dt=0;Dt<3;Dt++)ot.push([J.clone().lerp(ee,(Qt+Dt%2*.8)/Mt).setY(tt?-Y+.5+Dt*.95:.5+Dt*.95),1.9+a()*.8,1.1,1.5,de+a()*.25])}),M(new Ui(.62,0),s("#74757a",{flatShading:!0}),ot)}let ie=(()=>{let k=o(256,256,(q,ot,j)=>{q.fillStyle="#27315c",q.fillRect(0,0,ot,j);for(let J=0;J<j;J+=16)q.fillStyle="rgba(0,0,12,.4)",q.fillRect(0,J,ot,2.6),q.fillStyle="rgba(255,255,255,.05)",q.fillRect(0,J+3,ot,3)});return new $e({map:k,roughness:.75,side:Le})})(),gt=F("#f1f1ec",{roughness:.6}),Pt=s("#8b8a86");{let k=at,q=-2,ot=-36,j=9.6,J=5.2,Bt=Dt=>(Dt&&b.push(Dt),Dt),ee=(Dt,pe,me,le,se,xe,ue)=>Bt(D(k.P(Dt,pe,me),le,se,xe,k.turn,ue)),Mt=s("#4f6fae",{roughness:.8}),de=s("#8a7660"),Qt=(Dt,pe,me)=>k.P(q+Dt,ot+pe,me);ee(q,ot,.5,20,1,11,Pt),ee(q,ot,4.4,19,7.4,10.2,Mt);for(let Dt of[-1,1])ee(q+Dt*6.4,ot+J+.1,4.6,5.4,6.4,.3,s("#456099"));ee(q,ot+J+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),ee(q,ot,8.2,19.5,.4,10.7,s("#1c2446"));{let le=[[Qt(-j,J,8.3),Qt(j,J,8.3),Qt(j,J,19),Qt(-j,J,19)],[Qt(j,-J,8.3),Qt(-j,-J,8.3),Qt(-j,-J,17.4),Qt(j,-J,17.4)],...[-1,1].map(xe=>[Qt(xe*j,-J,8.3),Qt(xe*j,J,8.3),Qt(xe*j,J,19),Qt(xe*j,-J,17.4)])];Bt(n(r(le,xe=>xe<2?[0,0,1.4,1]:[0,0,.8,1]),ie,!0));let se=(xe,ue,Ae)=>Qt(xe,ue,Ae+(ue+J)/(2*J)*(19-17.4)+17.4);Bt(n(r([[se(-j-.9,J+1.4,.95),se(j+.9,J+1.4,.95),se(j+.9,-J-3.4,.95),se(-j-.9,-J-3.4,.95)]]),F("#4a4d50"),!0)),Bt(n(r([[se(-j-.9,J+1.4,-.35),se(j+.9,J+1.4,-.35),se(j+.9,J+1.4,.95),se(-j-.9,J+1.4,.95)],[se(-j-.9,-J-3.4,-.1),se(j+.9,-J-3.4,-.1),se(j+.9,-J-3.4,.95),se(-j-.9,-J-3.4,.95)],...[-1,1].map(xe=>[se(xe*(j+.9),-J-3.4,-.1),se(xe*(j+.9),J+1.4,-.35),se(xe*(j+.9),J+1.4,.95),se(xe*(j+.9),-J-3.4,.95)]),[se(-j-.9,J+1.4,-.1),se(j+.9,J+1.4,-.1),se(j+.9,-J-3.4,-.1),se(-j-.9,-J-3.4,-.1)]]),gt,!0))}for(let Dt of[-1,1])ee(q+Dt*3.75,ot+J+.15,15.6,6.6,4.4,.25,s("#1f2850")),ee(q+Dt*7.15,ot+J+.2,15.6,.25,4.5,.3,gt),ee(q+Dt*9.45,ot+J+.1,13.6,.3,10.4,.3,gt),ee(q+Dt*3.75,ot+J+.22,13.3,6.8,.2,.3,gt);ee(q,ot+J+.22,15.6,.55,4.8,.35,s("#e9e4c9")),ee(q,ot+J+.2,11.2,9.4,2.4,.25,gt);{let Ze=function(_){Bt(M(y,de,_))},Dt=-j-2.7,pe=[],me=(_,G,It,Et,Lt,he)=>pe.push([Qt(_,G,It),Et,Lt,he,k.turn]);me(Dt,2.2,8.4,5.2,.35,6.2);for(let _ of[Dt-2.4,Dt+2.4])for(let G of[5,-.7])me(_,G,4.2,.4,8.4,.4);for(let[_,G,It,Et]of[[Dt,5.1,5.2,.25],[Dt-2.5,2.2,.25,6]]){me(_,G,11.7,It,.3,Et),me(_,G,9.2,It,.2,Et);let Lt=8;for(let he=0;he<=Lt;he++)me(_+(It>1?(he/Lt-.5)*It:0),G+(Et>1?(he/Lt-.5)*Et:0),10.2,.16,3,.16)}let le=11,se=-1,xe=.98,ue=8.4/le;for(let _=0;_<le;_++){let G=se-_*xe,It=8.4-(_+1)*ue;me(Dt,G,It+.1,4.2,.2,1.1),me(Dt-2.2,G,It+1.75,.16,3.4,.16),me(Dt+2.2,G,It+1.75,.16,3.4,.16)}Ze(pe);let Ae=[];for(let _ of[Dt-2.2,Dt+2.2])for(let[G,It]of[[3.45,.3],[.1,.7]])Ae.push([Qt(_,se+.5,8.4+G-.4),Qt(_,se-le*xe+.4,G),Qt(_,se-le*xe+.4,G+It),Qt(_,se+.5,8.4+G+It-.4)]);Bt(n(r(Ae),F("#8a7660"),!0)),ee(q-j-.1,ot+1.6,11.9,.25,6.6,3,gt)}}let te=o(512,128,(k,q,ot)=>{k.fillStyle="#d3ad77",k.fillRect(0,0,q,ot);for(let j=0;j<170;j++){k.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,k.lineWidth=1+a()*2;let J=a()*ot;k.beginPath(),k.moveTo(0,J),k.bezierCurveTo(q*.3,J+a()*14-7,q*.6,J+a()*14-7,q,J),k.stroke()}k.fillStyle="rgba(70,40,15,.45)";for(let j=0;j<8;j++)k.fillRect(j*64,0,1.8,ot)}),ae=new $e({map:te,roughness:.85,side:Le}),H=F("#4b372b"),Ft=F("#4a4d50"),yt=s("#c59d64"),Vt=(k,q,ot,j,J,Bt,ee,Mt,de)=>{let Qt=J+Bt,Dt=Math.PI/2-q*Math.PI/4+k.turn,pe=(_,G,It)=>k.by(q,_,G,It),me=(_,G,It,Et,Lt,he,ye=he)=>[pe(_,It,Lt),pe(G,Et,Lt),pe(G,Et,ye),pe(_,It,he)],le=ie,se=ee?1:0,xe=(ot+j)/2,ue=j-ot;n(r([me(ot,j,Qt,Qt,se,7.9),me(ot,ot,J,Qt,se,9,7.9),me(j,j,J,Qt,se,9,7.9)],_=>_?[0,0,.5,1]:[0,0,3,1]),le,!0),n(r([me(ot+.2,j-.2,Qt-.15,Qt-.15,se,7.8),me(ot+.15,ot+.15,J+.5,Qt,se,8.8,7.8),me(j-.15,j-.15,J+.5,Qt,se,8.8,7.8)],_=>_?[0,0,.5,1]:[0,0,1,1]),ee?H:ae,!1),ee&&D(pe(xe,(J+Qt)/2,.5),ue,1,Bt,Dt,Pt),n(r([[pe(ot-1,J-1.8,9.9),pe(j+1,J-1.8,9.9),pe(j+1,Qt+1,8.1),pe(ot-1,Qt+1,8.1)]]),Ft,!0),n(r([me(ot-1,j+1,J-1.85,J-1.85,8.8,9.95),me(ot-1.05,ot-1.05,J-1.8,Qt+1,9.1,9.95,8.15).map((_,G)=>G===1?pe(ot-1.05,Qt+1,7.3):_),me(j+1.05,j+1.05,J-1.8,Qt+1,9.1,9.95,8.15).map((_,G)=>G===1?pe(j+1.05,Qt+1,7.3):_),me(ot-1,j+1,Qt+1.05,Qt+1.05,7.4,8.15)]),gt,!1);let Ae=[],Ze=s("#24272b");for(let _=0;_<5;_++)Ae.push([pe(Mn(ot+.3,j-.3,_/4),J,4.5),_%4?.35:.8,9,_%4?.35:.8,Dt]);if(M(y,gt,Ae.filter((_,G)=>!(G%4)||!ee)),ee&&M(y,Ze,Ae.filter((_,G)=>G%4)),ee||M(y,gt,[ot,j].map(_=>[pe(_,Qt,4),.8,8,.8,Dt])),D(pe(xe,Qt-1.6,se+1.6),ue-2,.3,1.5,Dt,ee?s("#4a608c"):yt),D(pe(xe,Qt-.5,se+2.9),ue-2,1.2,.3,Dt,ee?s("#4a608c"):yt),de&&(n(r([me(j-5,j,J-.1,J-.1,0,9)],()=>[0,0,.5,1]),ie,!0),n(r([me(j-4.9,j-.1,J+.1,J+.1,0,8.9)],()=>[0,0,.3,1]),ae,!1),M(y,gt,[[pe(j-5,J-.1,4.5),.5,9,.5,Dt]])),n(r([me(ot,j-(de?9:5),J,J,0,ee?6:de?8.6:3.8)],()=>[0,0,ue/3,1.6]),U,!1,!1),ee){let _=[],G=[];for(let ye of[-.3,0,.3])for(let ge of[Qt+.1,Qt-.3])_.push([pe(xe+ye*ue,ge,6.2),2.9,1.7,.25,Dt]),G.push([pe(xe+ye*ue,ge+(ge>Qt?.1:-.1),6.2),2.3,1.1,.3,Dt]);M(y,gt,_),M(y,s("#2b3440"),G),n(new ke(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(pe(q<0?j-2.4:ot+2.4,J+3,2.5));let Et=o(512,64,(ye,ge,we)=>{ye.fillStyle="#f4f5f2",ye.fillRect(0,0,ge,we),ye.fillStyle="#27407c",ye.font="bold 50px Arial",ye.textAlign="center",ye.textBaseline="middle",[...Mt].forEach((Ue,Ge)=>ye.fillText(Ue,ge/2+(Ge-(Mt.length-1)/2)*50,we/2+3))}),Lt=J-2,he=(ye,ge)=>pe(xe-q*ye,Lt,ge);n(r([[he(-4.4,8.75),he(4.4,8.75),he(4.4,9.95),he(-4.4,9.95)]],()=>[0,0,1,1]),new $e({map:Et,side:Le}),!1,!1)}};Vt(ht,1,42,68,18,10,!1,"",!0),Vt(ht,-1,46,74,18,10,!1),Vt(at,1,21,45,27.4,10,!0,"VISITORS"),Vt(at,-1,24,48,21.6,10,!0,"HOME");let Wt=(k,q)=>M(y,q,k.flatMap(([ot,j])=>{let J=(Bt,ee,Mt)=>ot.clone().add(new rt(Bt*Math.cos(j)+Mt*Math.sin(j),ee,-Bt*Math.sin(j)+Mt*Math.cos(j)));return[[J(0,2.5,0),6.4,.25,2.6,j],[J(0,1.5,2.4),6.4,.2,.9,j],[J(0,1.5,-2.4),6.4,.2,.9,j],[J(-2,1.2,0),.3,2.4,3.6,j],[J(2,1.2,0),.3,2.4,3.6,j]]}));Wt([[at.by(-1,15,29.5),it],[at.by(1,12,34),it+Math.PI/2],[w(133,-25.5),it],[w(144,-26),it]],s("#2b56a8")),Wt([[at.by(-1,58,25),it],[w(155,-26.5),it],[w(214,-20),it],[w(214,23),it]],s("#6b5a49"));{let ot=Math.cos(it+Math.PI/2),j=Math.sin(it+Math.PI/2),J=w(140,-76),Bt=(_,G,It)=>new rt(J.x+_*ot+It*j,J.y+G,J.z-_*j+It*ot),ee=[],Mt=["#77736c","#8a857b","#625f5a","#7f7566"].map(_=>s(_,{flatShading:!0})),de=[[],[],[],[]],Qt=it+Math.PI/2;D(Bt(0,1.35,0),6,2.9,3.5,Qt,s("#4a4742"));for(let _=0;_<5;_++){let G=.28+_*.6,It=_%2*.55;for(let Et of[-1,1]){for(let Lt=-3.2+It;Lt<3.3;Lt+=1.08)de[Math.floor(a()*4)].push([Bt(Lt+a()*.2,G,Et*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,Qt+a()*.2-.1]);for(let Lt=-1.5+It;Lt<1.6;Lt+=1.05)de[Math.floor(a()*4)].push([Bt(Et*(3.12+a()*.22),G,Lt),.7,.56+a()*.1,.95+a()*.25,Qt+a()*.2-.1])}}de.forEach((_,G)=>M(new Ui(.62,0),Mt[G],_.map(([It,Et,Lt,he,ye])=>[It,Et,Lt,he,ye])));let Dt=13,pe=Array.from({length:Dt},(_,G)=>{let It=G/Dt*6.2832,Et=.9+a()*.2;return[Math.cos(It)*5.3*Et,Math.sin(It)*3.2*Et]}),me=[],le=(_,G,It)=>pe.map(([Et,Lt],he)=>Bt(Et*_,G+Math.sin(he*2.3+It)*.08,Lt*_)),se=le(.9,2.85,0),xe=le(1,3.3,1),ue=le(.97,3.85,2),Ae=le(.6,4.02,3),Ze=Bt(0,4.05,0);for(let _=0;_<Dt;_++){let G=(_+1)%Dt;me.push([se[G],se[_],xe[_],xe[G]],[xe[G],xe[_],ue[_],ue[G]],[ue[G],ue[_],Ae[_],Ae[G]],[Ae[G],Ae[_],Ze,Ze],[se[_],se[G],Bt(0,2.85,0),Bt(0,2.85,0)])}n(r(me),F("#8b8a84",{flatShading:!0}),!0)}D(w(272,58,2.8),9,4.6,6,it-.3,s("#b3282a")),D(w(272,58,5.3),9.4,.4,6.4,it-.3,s("#2a2c30"));{let k=[];for(let J=-48;J<106;J+=6)k.push([w(J,-60.5,.3),5.8,1.5,1.6,it]);M(y,s("#86857f"),k);let[q,ot]=[177,-51];D(w(q,ot,4),20,8.4,8,it,s("#d9d8cd"));let j=[];for(let J=-9;J<=9;J++)for(let Bt of[-4.05,4.05])j.push([w(q+J,ot+Bt,4),.25,7.8,.2,it]);M(y,s("#bfbeb2"),j)}lt([[198,-44],[150,-44],[104,-43],[103,-25]].map(([k,q])=>w(k,q)),8,nt,.2);{let k=n(new vn(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);k.scale.set(1,.13,1),k.position.copy(w(118,-36,-.15)),M(y,s("#f2efe6"),[[w(118,-36,.5),.45,.16,1.9,it],[w(165,-36,.06),1.4,.2,1.4,it+Math.PI/4]])}{let k=new On,q=s("#1f5a3a",{roughness:.8}),ot=s("#eef0ea",{roughness:.6}),j=o(256,128,(Dt,pe,me)=>{Dt.fillStyle="#6f7376",Dt.fillRect(0,0,pe,me);for(let le=0;le<12;le++)for(let se=-1;se<18;se++)Dt.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,Dt.fillRect(se*16+le%2*8,le*me/12,15,me/12-1)}),J=new $e({map:j,roughness:.95,side:Le});k.position.copy(w(213,4)),k.rotation.y=(tt?Math.PI/2:0)-Math.PI/4,i.add(k);let Bt=(Dt,pe,me,le,se,xe,ue)=>{let Ae=new Fe(y,ue);return Ae.scale.set(Dt,pe,me),Ae.position.set(le,se,xe),Ae.castShadow=Ae.receiveShadow=!0,k.add(Ae),Ae};Bt(22,9,11,0,4.5,-1,q);for(let Dt of[-10.8,10.8])Bt(.9,9,.9,Dt,4.5,7.2,ot),Bt(.7,9,.7,Dt,4.5,4.5,ot);Bt(10.5,4.6,.3,.6,5.6,4.6,ot),Bt(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let Dt=1;Dt<6;Dt++)Bt(9.7,.08,.35,.6,3.7+Dt*.63,4.75,s("#b9bab3"));Bt(11.4,.35,1.6,.6,3.3,5.2,ot),Bt(2.2,2.6,.3,-7.8,5.6,4.6,ot),Bt(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let Dt=0;Dt<4;Dt++)Bt(2.2,.6,.2,8.6,7.2-Dt*.85,4.6,ot);let ee=(Dt,pe,me)=>new rt(Dt,pe,me),Mt=new Fe(r([[ee(-12.2,9.1,8.6),ee(12.2,9.1,8.6),ee(12.2,13,-1),ee(-12.2,13,-1)],[ee(-12.2,13,-1),ee(12.2,13,-1),ee(12.2,9.1,-8),ee(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),J);Mt.castShadow=!0,k.add(Mt),Bt(24.6,.8,.4,0,8.9,8.6,ot);for(let Dt of[-11.05,11.05]){let pe=new Fe(r([[ee(Dt,9,7.6),ee(Dt,9,-7),ee(Dt,12.8,-1),ee(Dt,12.8,-.9)]]),F("#1f5a3a"));k.add(pe)}for(let Dt of[13,21.4]){let pe=new Fe(new ke(1,1,3,10),s("#191b1e"));pe.position.set(Dt,1.5,2.6),k.add(pe)}let de=[],Qt=(Dt,pe,me,le,se)=>{for(let xe=0;xe<se;xe++)de.push([w(Mn(Dt,me,xe/(se-1)),Mn(pe,le,xe/(se-1)),.7),3.4,1.7,1.8,it+a()*.3])};Qt(203,-28,228,-28,5),Qt(230,-22,230,24,7),Qt(203,29,228,29,5),M(y,s("#5d5e60"),de)}Ht(...(k=>[k.x,-k.z])(ht.P(...e(g+4,-3.7))),34,ht.P(...e(g+4,-3.7)).y),n(new ke(.14,.22,30,7),nt,!1).position.copy(at.P(...e(g+7,1),15));{let k=[],q=[];for(let[le,se]of[[-17,24],[-26,14]]){let xe=ue=>-ue*Ye+at.turn;for(let ue=0;ue<5;ue++){let Ae=Ze=>{let[_,G]=e(g+9+ue*2.3,le);return at.P(_+Ze*Math.cos(le*Ye),G-Ze*Math.sin(le*Ye),1.2+ue*1.2)};k.push([Ae(0),se,.28,1.4,xe(le)]);for(let Ze of[-se/2+.2,0,se/2-.2]){let _=Ae(Ze),G=1.2+ue*1.2;_.y-=G/2,q.push([_,.2,G,.2,xe(le)])}}}M(y,s("#b9bec2",{metalness:.4,roughness:.4}),k),M(y,s("#6f767b"),q);let[ot,j]=e(g+15,4),J=[];for(let le=0;le<16;le++){let se=le/16*6.283;J.push([at.P(ot+Math.cos(se)*9,j+Math.sin(se)*7,.5),2.6,1.8,2,a()*3])}M(new Ui(.6,0),s("#8b8984",{flatShading:!0}),J),M(new vn(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([le,se,xe])=>[at.P(ot+le,j+se,xe*.6),xe,xe,xe]));let Bt=(le,se,xe)=>at.by(1,le,se,xe),ee=[],Mt=[],de=Math.PI/4+at.turn;for(let[le,se,xe,ue]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])ee.push([Bt(le,xe,0),Bt(se,ue,0),Bt(se,ue,11),Bt(le,xe,11)]);ee.push([Bt(100,45,11),Bt(168,45,11),Bt(168,59,11),Bt(100,59,11)]),n(r(ee,le=>le===2||le===3?[0,0,5,4]:[0,0,22,le===4?5:4]),U,!1,!1);for(let le of[100,117,134,151,168]){for(let se of[45,59])Mt.push([Bt(le,se,5.5),.3,11,.3,de]);Mt.push([Bt(le,52,11),.3,.3,14,de])}for(let le of[45,59])Mt.push([Bt(134,le,11),68,.3,.3,de]);M(y,nt,Mt);let Qt=s("#e0a92a"),Dt=s("#2f62b5"),pe=s("#b8402f"),me=(le,se,xe,ue,Ae,Ze,_,G=0)=>D(w(le,se,xe),ue,Ae,Ze,it+G,_);for(let le of[268,288]){me(le,-154,5,.6,10,.6,Dt);for(let se of[-1,1]){let xe=me(le,-154+se*2,5,.45,10.6,.45,Dt);xe.rotation.order="YXZ",xe.rotation.x=se*.38}}me(278,-154,10,21,.5,.5,Dt);for(let le of[274,282])me(le,-154,2,2,.3,1,s("#22252a")),me(le,-154,6,.1,8,.1,nt);me(302,-157,5,8,.5,8,Qt);for(let[le,se]of[[298,-161],[306,-161],[298,-153],[306,-153]])me(le,se,5.5,.6,11,.6,Dt);me(302,-157,11.2,9.4,.6,9.4,pe);{let le=me(293,-157,2.7,12,.3,3,Qt);le.rotation.order="YXZ",le.rotation.z=.46;for(let se of[-1.5,1.5]){let xe=me(293,-157+se,3,12,.9,.2,pe);xe.rotation.order="YXZ",xe.rotation.z=.46}me(308,-157,2.8,.3,5.6,2.6,Dt)}for(let[le,se]of[[259,-214],[259,-206],[279,-6]])D(w(le,se,4),4,8,4,it,s("#2f7a4b")),D(w(le,se,8.2),4.4,.5,4.4,it,s("#e9ecea"));lt([jt(26,72),...Array.from({length:13},(le,se)=>jt(85,48-se*8)),jt(26,-72)].map(([le,se])=>w(le,se)),3.4,mt,.35),lt([jt(18,84),jt(-9,40),jt(-9,-40),jt(18,-84)].map(([le,se])=>w(le,se)),8,nt,.2),M(y,s("#fff"),[jt(50,-45),jt(70.7,0),jt(50,45)].map(([le,se])=>[w(le,se,.15),1.3,.25,1.3,it]))}{let[k,q]=[-398,-161],ot=s("#3d4348"),j=s("#b9ad97"),J=tt?0:-Math.PI/2;for(let Bt of[-1,1])D(w(k+14,q+Bt*62,3.6),30,7.2,9,J+Bt*Math.PI/4*-1+Math.PI/4*1,j),D(w(k+14,q+Bt*62,7.6),33,.8,12,J+Bt*Math.PI/4*-1+Math.PI/4,ot);lt([w(k+6,q-40),w(k-22,q-14),w(k-22,q+14),w(k+6,q+40)],16,nt,.3),M(y,s("#fff"),[[k+127,q],[k+64,q-64],[k+64,q+64]].map(([Bt,ee])=>[w(Bt,ee,.2),1.4,.3,1.4,it]))}{let k=tt?ht:at,q=o(512,tt?300:256,(me,le,se)=>{me.fillStyle="#f4f5f2",me.fillRect(0,0,le,se);let xe=tt?74:8;me.fillStyle="#2446a4",me.fillRect(8,xe,le-16,se-xe-8),me.textAlign="center",me.font="bold 40px Arial",me.fillStyle="#f4f5f2",me.fillText("HOME",92,xe+46),me.fillText("GUEST",le-96,xe+46),me.font="bold 30px Arial",me.fillText("INN",256,xe+140);for(let[ue,Ae]of[["BALL",96],["STRIKE",256],["OUT",le-96]])me.fillText(ue,Ae,se-44);me.fillStyle="#15181c",me.fillRect(48,xe+58,88,66),me.fillRect(le-140,xe+58,88,66),me.fillRect(232,xe+24,48,78)}),[ot,j,J,Bt,ee]=tt?[123,20,15,8.8,12]:[168,22,14,7,17],Mt=k.by(-1,ot,j,ee),de=new On,Qt=s(tt?"#6a5a48":"#3b3a3c");de.position.copy(Mt),de.lookAt(k.P(0,30,ee-3));let Dt=new Fe(y,s("#83898d")),pe=new Fe(new In(J,Bt),new Qe({map:q,color:"#c9c9c9"}));Dt.scale.set(J+.4,Bt+.4,.8),Dt.castShadow=!0,pe.position.z=.45,de.add(Dt,pe);for(let me of[-J*.25,J*.25]){let le=new Fe(y,Qt);le.scale.set(1.1,ee,.9),le.position.set(me,-ee/2-1,-.7),de.add(le)}i.add(de)}let Kt=["oak","oak","bare","bare","bare","birch","pine","pine"].map(k=>({k,l:[],m:new Qe({map:bt(k),alphaTest:.32,side:Le,color:k==="pine"?"#b9c5b2":"#cfcdca"})})),Se=(k,q,ot,j)=>[[0,0],[j,0],[-j,0],[0,j],[0,-j]].some(([J,Bt])=>St(k,q+J,ot+Bt)),ne=(k,q,ot,j)=>{let J=Math.hypot(k,q),Bt=Math.atan2(k,q)/Ye,ee=x(1,k,q),Mt=x(-1,k,q),de=A(1,k,q),Qt=A(-1,k,q);return Math.abs(Bt)<=47&&J<g+9||de>-34&&de<g+12&&ee>-2&&ee<ot(de)||Qt>-34&&Qt<g+12&&Mt>-2&&Mt<j(Qt)||J<52},Oe=(k,q)=>{if([et,ft].some(J=>Se(J,k,q,5))||Se(dt,k,q,12)||Yt.some(J=>Se(J,k,q,6))||[st,L,Ot].some(J=>Se(J,k,q,4))||k>150&&k<200&&q<-24&&q>-96||k>-64&&k<200&&q<-20&&q>-104||ne((k-q)*C,(k+q)*C,()=>30,J=>J<78?36:J<130?27:12))return!0;let ot=-100-q,j=k+12;return!!ne((ot-j)*C,(ot+j)*C,J=>J>88&&J<176?66:40,()=>30)},Re=w(45,-12),Te=(k,q,ot,j,J)=>{let Bt=J??(j?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),ee=Bt>5?.48:.7;Kt[Bt].l.push([w(k,q,-.5),ot*ee,ot,ot*ee,a()*6])};for(let k=-500;k<560;k+=10)for(let q=-520;q<460;q+=10){let ot=k+a()*9,j=q+a()*9,J=w(ot,j),Bt=I(ot,j);if(Bt>.1&&Bt<7.5||Math.hypot(J.x-Re.x,J.z-Re.z)>432||Oe(ot,j))continue;let ee=[[34,0],[-34,0],[0,34],[0,-34]].some(([de,Qt])=>Oe(ot+de,j+Qt));if(a()>(ee?.97:.46))continue;let Mt=a()<(j<-230&&ot<40&&ot>-110?.75:j<-100?.3:.24);Te(ot,j,(Mt?50:43)*(.72+a()*.5),Mt)}for(let[k,q,ot,j]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])Te(k,q,ot,j>5,j);let Xe=[[0,0]];for(let k of[70,130,196])for(let q=-45;q<=45;q+=7.5)Xe.push(e(k,q));for(let k of[-1,1])Xe.push([k*62,26],[k*40,6]);let xn=(k,q,ot)=>{let j=k.x,J=-k.z,Bt=Math.atan2(q.x-j,-q.z-J),ee=Xe.map(([de,Qt])=>[Math.atan2(de-j,Qt-J),Math.hypot(de-j,Qt-J)]),Mt=(de,Qt)=>Math.abs(((de-Qt)/Ye+540)%360-180);return ot.map(([de,Qt,Dt])=>{let pe=de.x-j,me=-de.z-J,le=Math.hypot(pe,me),se=Math.atan2(pe,me);if(le<120&&Mt(se,Bt)<85||le<Qt*.9)return!0;let xe=Math.atan(Qt*.5/le)/Ye+1.5;return ee.some(([ue,Ae])=>le<Ae&&Mt(se,ue)<xe&&k.y*(1-le/Ae)<de.y+Dt*.97)})},Zn=[[t(0,tt?-106:-124,tt?47:54),t(0,66)],[t(0,-62,31),t(0,105)]];for(let k of Kt)k.l.sort((q,ot)=>q[0].lengthSq()-ot[0].lengthSq());for(let k of Kt){let q=M(xt,k.m,k.l);q&&(q.renderOrder=1,q.frustumCulled=!1,m.push({m:q,hide:(ot=>j=>j?xn(j.E,j.A,k.l):ot??=Zn.map(([J,Bt])=>xn(J,Bt,k.l)).reduce((J,Bt)=>J.map((ee,Mt)=>ee||Bt[Mt])))(null),at:k.l.map(ot=>ot[0]),was:k.l.map((ot,j)=>{let J=new qe;return q.getMatrixAt(j,J),J})}))}{let k=o(4096,256,(ot,j,J)=>{ot.clearRect(0,0,j,J);for(let[Bt,ee,Mt]of[[100,.92,.5],[160,.74,.22]]){for(let de=0;de<Bt;de++){let Qt=J*ee*(.72+a()*.28),Dt=a()*j;ot.drawImage(Kt[a()<.3?6:Math.floor(a()*5)].m.map.image,Dt-Qt*.36,J-Qt,Qt*.72,Qt)}ot.globalCompositeOperation="source-atop",ot.fillStyle=`rgba(170,162,158,${Mt})`,ot.fillRect(0,0,j,J),ot.globalCompositeOperation="source-over"}});k.wrapS=Cn;let q=new Fe(new ke(465,465,86,72,1,!0),new Qe({map:k,side:wn,transparent:!0,alphaTest:.3}));k.repeat.x=2,q.position.set(Re.x,tt?31:40,Re.z),i.add(q)}{let k=o(256,128,(ot,j,J)=>{ot.clearRect(0,0,j,J);for(let Bt=0;Bt<230;Bt++){let ee=j*(.5+(a()-.5)*.5),Mt=(ee-j/2)/j*2.4+(a()-.5)*.8,de=J*(.35+a()*.6);ot.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],ot.lineWidth=1+a()*1.8,ot.beginPath(),ot.moveTo(ee,J),ot.quadraticCurveTo(ee+Mt*de*.3,J-de*.6,ee+Mt*de*.8,J-de),ot.stroke(),a()<.5&&(ot.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],ot.fillRect(ee+Mt*de*.7,J-de*.9,5,4))}}),q=[];for(let ot=-330;ot<420;ot+=8)for(let j=-400;j<340;j+=8){let J=ot+a()*7,Bt=j+a()*7,ee=Math.hypot(J-(tt?0:60),Bt-(tt?-190:60));if(ee>330||Oe(J,Bt)||a()>(ee<210?.85:.3))continue;let Mt=4+a()*5;q.push([w(J,Bt,-.3),Mt*1.9,Mt,Mt*1.9,a()*6])}M(xt,new Qe({map:k,alphaTest:.4,side:Le,color:"#c9bda9"}),q)}{let k=o(512,128,(j,J,Bt)=>{j.clearRect(0,0,J,Bt);for(let ee=0;ee<900;ee++){let Mt=a()*J,de=Bt*(.25+a()*.6);j.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],j.lineWidth=1+a()*1.6,j.beginPath(),j.moveTo(Mt,Bt),j.quadraticCurveTo(Mt+a()*14-7,Bt-de*.6,Mt+a()*34-17,Bt-de),j.stroke()}}),q=[],ot=(j,J)=>j.slice(0,-1).forEach((Bt,ee)=>{let Mt=j[ee+1];q.push([Bt,Mt,Mt.clone().setY(Mt.y+J),Bt.clone().setY(Bt.y+J)])});k.wrapS=Cn;for(let j of[5,12,20]){let J=[];for(let Bt=-45;Bt<=9;Bt+=3)J.push(ht.P(...e(g+j+a()*2,Bt)));ot(J,5+j*.2)}for(let j of[13,21,30]){let J=[];for(let Bt=80;Bt<=206;Bt+=9)J.push(ht.by(-1,Bt,(Bt<130?8:0)+j+a()*3));ot(J,5+j*.14)}for(let j of[5,12]){let J=[];for(let Bt=26;Bt<=45;Bt+=3)J.push(at.P(...e(g+j,Bt)));ot(J,5+j*.2)}n(r(q,j=>[j*.31,0,j*.31+.31,1]),new Qe({map:k,alphaTest:.35,side:Le,color:"#ded3c0"}),!1,!1)}let ps=tt?at:ht;for(let k of tt?[-1,1]:[1])for(let q=78;q<(tt?170:104);q+=7+a()*12)h.push(ps.by(k,q,(tt&&k>0?34:24)+a()*4));for(let k=0;k<7;k++)h.push(w(201-a()*1.5,-12+k*4+a()*2));for(let k=0;k<9;k++)h.push(w(66+k*4.4+a()*3,tt?-66-a()*6:-46-a()*10));return ct.thin=k=>{for(let q of m)q.m.count=Math.ceil(q.at.length*(.25+.75*k))},ct}function jx({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:f,put:u,run:d,link:p,pipe:b,yellow:m,box:g,offOf:y,alongOf:R,later:M,woods:D,paintTree:E,cross:x,flagpole:A}){let Q=[21.8,230.5],U=74/99.6,nt=-66.6/99.6,mt=(T,I,w=0)=>t(Q[0]+U*T-nt*I,Q[1]+nt*T+U*I,w),lt=(T,I)=>(T-Q[0])*-nt+(I-Q[1])*U,Rt=Math.atan2(-nt,U)*-1,ct=(T,I)=>{let w=Math.atan2(T,I)/Ye,N=Math.hypot(T,I);return w>-46&&w<-9&&N>207+Math.max(0,w+20)*1.6&&N<330&&lt(T,I)<-13},bt=(T,I={})=>s(T,{side:Le,...I});{let w=new In(1300,1300,170,170);w.rotateX(-Math.PI/2),w.translate(0,0,-60);let N=w.attributes.position,V=[],ht=new ze,at=new ze("#5f7236"),it=new ze("#7d7a45"),St=new ze("#97928b"),et=new ze("#6b5239");for(let Z=0;Z<N.count;Z++){let Nt=N.getX(Z),At=-N.getZ(Z),Yt=Math.hypot(Nt,At),qt=Math.atan2(Nt,At)/Ye,jt=Yt<212&&Math.abs(qt)<70||Math.max(Math.abs(Nt),Math.abs(At))<60;N.setY(Z,jt?-.8:-.25),ht.copy(at).lerp(it,a()*.9),(y(1,Nt,At)>38&&R(1,Nt,At)<175&&(At>-60||Nt>40)||Yt>345&&qt<0&&qt>-75)&&ht.lerp(et,.55+a()*.4),ct(Nt,At)&&ht.copy(St).multiplyScalar(.9+a()*.16),V.push(ht.r,ht.g,ht.b)}w.setAttribute("color",new He(V,3)),w.computeVertexNormals();let dt=o(512,512,(Z,Nt)=>{Z.fillStyle="#fff",Z.fillRect(0,0,Nt,Nt);for(let At=0;At<9e3;At++)Z.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],Z.globalAlpha=.2+a()*.4,Z.fillRect(a()*Nt,a()*Nt,1+a()*3,1+a()*3)});dt.wrapS=dt.wrapT=Cn,dt.repeat.set(30,30),n(w,new $e({vertexColors:!0,map:dt,roughness:1}),!1).receiveShadow=!1}n(r([[mt(-420,-11,.06),mt(520,-11,.06),mt(520,11,.06),mt(-420,11,.06)]]),bt("#6e6e73"),!1);{let T=[];for(let I=-300;I<420;I+=26)T.push([mt(I,-.25,.12),mt(I+12,-.25,.12),mt(I+12,.25,.12),mt(I,.25,.12)]);n(r(T),bt("#cfc27a"),!1)}{let T=[],I=[];for(let w of[-250,-150,-58,34,200])T.push([mt(w,14,16),.9,32,.9,0]),I.push([mt(w,14,29),7,.5,.5,Rt+Math.PI/2]);f(new ke(.42,.55,1,7),s("#6d5a48"),T),f(g,s("#5d4c3d"),I)}{let T=[];for(let N=-45;N<=45;N+=3)T.push(t(...e(l(N)+.3,N)));d(T,4,m,.34);let I=[],w=(N,V)=>t(...e(l(N)-.1,N),V);for(let[N,V]of[[-12,-4],[-2.4,14.6]])for(let ht=0,at=6;ht<at;ht++){let it=Mn(N,V,ht/at),St=Mn(N,V,(ht+1)/at);I.push([w(it,.25),w(St,.25),w(St,3.75),w(it,3.75)])}n(r(I),bt("#1d5f45",{roughness:.85}),!0),f(new ke(1,1,1,7),b,[-4,-3.2,-2.4].map(N=>[w(N,2.3),.24,4.6,.24]))}d([t(...e(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,b,.22),d([t(...e(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,b,.22);{let T=[h(-1,14,27),t(-15,-20),t(12,-20),h(1,14,24)],I=s("#8a7862");d(T,14,b,.22),d(T,7,b,.16),M.push(n(r([[t(-15,-20,14),t(12,-20,14),t(12,-15.5,18),t(-15,-15.5,18)]],()=>[0,0,9,2]),p,!1,!1));for(let w=0;w<3;w++){let N=T[w].clone().lerp(T[w+1],.5),V=T[w+1].clone().sub(T[w]);N.y=.5,u(N,V.length(),1,.5,-Math.atan2(V.z,V.x),I)}n(r([[t(-13,-20.3,1.4),t(9.5,-20.3,1.4),t(9.5,-20.3,6.2),t(-13,-20.3,6.2)]]),bt("#174f3a",{roughness:1}),!0)}M.push(u(t(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[T,I,w,N]of[[-1,17,39,24],[1,14,34,20]]){let V=(Z,Nt,At)=>h(T,Z,Nt,At),ht=N+9,at=s("#1f3a2c"),it=(Z,Nt,At,Yt,qt,jt)=>[V(Z,At,qt),V(Nt,Yt,qt),V(Nt,Yt,jt),V(Z,At,jt)],St=Math.PI/2-T*Math.PI/4;T<0?n(r([it(I,w,ht,ht,.6,6.6),it(I,I,N,ht,.6,6.8),it(w,w,N+3,ht,.6,6.8)]),bt("#1f7152",{roughness:.9}),!0):n(r([it(I,I,N,ht,0,7),it(w,w,N,ht,0,7)],()=>[0,0,3,2.3]),p,!1,!1),n(r([[V(I-1.4,N-2,8.8),V(w+1.4,N-2,8.8),V(w+1.4,ht+1,7.3),V(I-1.4,ht+1,7.3)]]),bt("#33423b"),!0),n(r([it(I-1.4,w+1.4,N-2,N-2,7.7,8.7),it(I-1.4,w+1.4,ht+1,ht+1,6.4,7.25)]),bt("#1a2f24"),!1),n(r([it(I-1.4,w+1.4,N-2.05,N-2.05,8.68,8.92)]),bt("#c9d2cf"),!1),u(V((I+w)/2,ht-1.6,1.7),w-I-2,.25,1.4,St,s("#b9bdb8")),u(V((I+w)/2,ht-.3,3),w-I,.5,.3,St,at),u(V((I+w)/2,N,.5),w-I,1,.4,St,at);let et=[],dt=4;for(let Z=0;Z<=dt;Z++)for(let Nt of[N,ht])et.push([V(Mn(I+.3,w-.3,Z/dt),Nt,Nt===N?3.8:3.4),.5,Nt===N?7.6:6.8,.5,St]);f(g,at,et);for(let Z=0;Z<=dt;Z++)for(let Nt of[-1,1]){let At=Mn(I+.3,w-.3,Z/dt),Yt=V(At,N,5.6),qt=V(fn(At+Nt*2.3,I,w),N,7.7),jt=Yt.distanceTo(qt);if(jt<2.4)continue;let st=n(new ke(.2,.2,jt,5),at,!1);st.position.copy(Yt).lerp(qt,.5),st.quaternion.setFromUnitVectors(new rt(0,1,0),qt.clone().sub(Yt).normalize())}if(n(r([it(I,w-3.5,N,N,1,6.6)],()=>[0,0,6,1.9]),p,!1,!1),n(new ke(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(V(w-2,N+3,1.5)),T<0){let Z=o(256,64,(Yt,qt,jt)=>{Yt.fillStyle="#e9ebe6",Yt.fillRect(0,0,qt,jt),Yt.fillStyle="#2a62b8",Yt.font="bold 50px Arial",Yt.textAlign="center",Yt.textBaseline="middle",[..."HOME"].forEach((st,ft)=>Yt.fillText(st,qt*(.16+ft*.227),jt/2+3))}),Nt=N-2.15,At=(I+w)/2;n(r([[V(At+3,Nt,7.5),V(At-3,Nt,7.5),V(At-3,Nt,8.65),V(At+3,Nt,8.65)]],()=>[1,0,0,1]),new Qe({map:Z,side:Le}),!1,!1)}}let xt=(T,I,w,N,V)=>{let ht=[],at=[];for(let it=0;it<5;it++)ht.push([T(0,it*2.3,1.2+it*1.25-(N==="#f0f2f0"?.3:0)),w,N==="#f0f2f0"?.9:.28,1.5,I]),at.push([T(0,it*2.3-1.1,.5+it*1.2),w,.2,.9,I]);f(g,s(N,{roughness:.5}),ht);for(let it of[-w/2+.2,w/2-.2])for(let St=0;St<5;St++)at.push([T(it,St*2.3,(4+St*1.25)/2),.18,4+St*1.25,.18,I]);at.push([T(0,10.4,9.2),w,.2,.2,I],[T(0,10.4,7.6),w,.2,.2,I]),f(g,s(N==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),at);for(let it=0;it<5;it++)for(let St=1.5-w/2;St<w/2;St+=2.4)a()<V&&c.push(T(St,it*2.3,1.2+it*1.25))};for(let[T,I,w]of[[-1,66,33],[1,52,30]])xt((N,V,ht)=>h(T,I+N,w+V,ht),Math.PI/2-T*Math.PI/4,17,"#2b63c9",.45);{let T=16.3*Ye;xt((I,w,N)=>{let[V,ht]=e(l(-16.3)+5+w,-16.3);return t(V+I*Math.cos(T),ht+I*Math.sin(T),N)},T,22,"#f0f2f0",.3)}A(...e(214,-8.3),27);{let[T,I]=e(200,-2.2),w=2.2*Ye,N=s("#e6e9e4");u(t(T,I,4.4),17,8.8,11,w,s("#23402f")),u(t(T,I,9),19,.5,13,w,N),u(t(T+4,I-5.6,5.4),4.6,3,.3,w,s("#141a17")),u(t(T-4.6,I-5.6,3.6),3,6.8,.3,w,N)}{let T=[];for(let w=-40;w<-20;w+=1.9+a()*2.4){let N=1.5+a()*1.7;T.push([t(...e(l(w)+11+a()*5,w),N*.35),N*1.3,N*.85,N,a()*3])}f(new Ui(1,0),s("#96938c",{flatShading:!0}),T);let I=s("#6b5a49");for(let w of[-35.5,-27]){let N=t(...e(l(w)+23,w)),V=-w*Ye,ht=Math.cos(V),at=Math.sin(V),it=(St,et)=>N.clone().add(new rt(St*at,et,St*ht));u(it(0,2.5),6,.25,2.5,V,I),u(it(2.3,1.5),6,.2,.9,V,I),u(it(-2.3,1.5),6,.2,.9,V,I),u(it(0,1.2),4.4,2.3,.3,V,I)}}{let[T,I]=e(187,-48.5);u(t(T,I,4),4.2,8,4.2,.6,s("#e9ecea")),u(t(T,I,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let Ht=(T,I,w,N,V,ht,at,it=.32)=>{let St=new On;St.position.copy(T),St.rotation.y=V;let et=new Fe(g,ht);et.scale.set(I,N,w),et.position.y=N/2,et.castShadow=!0,St.add(et);let dt=(jt,st,ft)=>new rt(jt,st,ft),Z=I/2+1,Nt=w/2+1,At=N+I*it,Yt=new Fe(r([[dt(-Z,N,Nt),dt(-Z,N,-Nt),dt(0,At,-Nt),dt(0,At,Nt)],[dt(Z,N,-Nt),dt(Z,N,Nt),dt(0,At,Nt),dt(0,At,-Nt)]]),at);Yt.castShadow=!0;let qt=new Fe(r([[dt(-I/2,N,w/2),dt(I/2,N,w/2),dt(0,At-.4,w/2),dt(0,At-.4,w/2)],[dt(-I/2,N,-w/2),dt(I/2,N,-w/2),dt(0,At-.4,-w/2),dt(0,At-.4,-w/2)]]),ht);return St.add(Yt,qt),i.add(St),St},tt=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],C=new Qe({color:"#39434d"}),F=s("#f7f7f3"),Y=[[],[]];tt.forEach(([T,I,w,N,V,ht,at],it)=>{let St=Ht(mt(T,I),V,ht,at,Rt+(it%2?0:Math.PI/2),bt(w),bt(N),.3);for(let et of[-1,1])for(let dt of[-1,0,1])for(let Z of["z","x"]){let Nt=dt*(Z==="z"?V:ht)*.31;for(let[At,Yt,qt]of[[Y[0],1,.16],[Y[1],.74,.26]]){let jt=new kn;jt.scale.set(Z==="z"?3.4*Yt:qt,4.6*(Yt+.06),Z==="z"?qt:3.4*Yt),jt.position.set(Z==="z"?Nt:et*(V/2+.05),at*.55,Z==="z"?et*(ht/2+.05):Nt),St.add(jt),At.push(jt)}}}),[F,C].forEach((T,I)=>{i.updateMatrixWorld(!0);let w=Y[I],N=new li(g,T,w.length);w.forEach((V,ht)=>N.setMatrixAt(ht,V.matrixWorld)),i.add(N)});{let T=Ht(mt(122,32),22,44,9,Rt+Math.PI/2,bt("#d9d8cf"),bt("#8a938f"),.2),I=(w,N,V,ht,at,it,St)=>{let et=new Fe(g,St);et.scale.set(w,N,V),et.position.set(ht,at,it),T.add(et)};for(let w of[-1,1])I(.3,7,11,w*11.1,3.6,-14,F),I(.3,7.4,24,w*11.1,3.8,7,s("#2a2d30"))}{let T=(I,w,N,V,ht)=>{let at=new On;at.position.copy(t(I,w)),at.rotation.y=ht;let it=o(1024,256,(qt,jt,st)=>{qt.fillStyle="#cbbd9f",qt.fillRect(0,0,jt,st),qt.fillStyle="rgba(90,75,50,.12)";for(let ft=0;ft<st;ft+=7)qt.fillRect(0,ft,jt,1.5);for(let ft=0;ft<14;ft++)for(let L=0;L<3;L++){let Ot=(ft+.32)*jt/14,Ct=(L+.24)*st/3;qt.fillStyle="#f3f0e6",qt.fillRect(Ot-3,Ct-3,32,46),qt.fillStyle=(ft*5+L*3)%7<2?"#ffdf9e":"#3a4650",qt.fillRect(Ot,Ct,26,40)}}),St=new $e({map:it,roughness:.9}),et=bt("#3f444c"),dt=new Fe(g,St);dt.scale.set(N,30,V),dt.position.y=15,at.add(dt);let Z=(qt,jt,st)=>new rt(qt,jt,st),Nt=N/2+2,At=V/2+2,Yt=N/2-V*.42;at.add(new Fe(r([[Z(-Nt,30,At),Z(Nt,30,At),Z(Yt,46,0),Z(-Yt,46,0)],[Z(Nt,30,-At),Z(-Nt,30,-At),Z(-Yt,46,0),Z(Yt,46,0)],[Z(Nt,30,At),Z(Nt,30,-At),Z(Yt,46,0),Z(Yt,46,0)],[Z(-Nt,30,-At),Z(-Nt,30,At),Z(-Yt,46,0),Z(-Yt,46,0)]]),et)),i.add(at)};T(-12,-185,118,56,.16),T(-205,-330,118,56,-.3)}let $=["oak","bare","bare","bare","pine","pine"].map(T=>({k:T,l:[],m:new Qe({map:E(T),alphaTest:.32,side:Le,color:T==="pine"?"#aebba9":"#c4c2c0"})})),B=(T,I,w,N,V)=>{let ht=Math.atan2(T,I)/Ye,at=Math.hypot(T,I);if(!V){if(ct(T,I)||Math.abs(lt(T,I))<20||Math.abs(ht)<=46&&at<l(fn(ht,-45,45))+34||I>-150&&at<190&&Math.abs(T)<(I+126)*.6+26||T<0&&y(-1,T,I)<90&&R(-1,T,I)>-20&&R(-1,T,I)<235)return;for(let[Z,Nt]of[...tt,[122,32]]){let At=mt(Z,Nt);if(Math.hypot(At.x-T,-At.z-I)<34)return}if(at<62||Math.abs(T+12)<92&&I<-128&&I>-260||Math.hypot(T+205,I+330)<90||T<-40&&I<-20&&I>-300&&a()<.85)return;let et=y(1,T,I),dt=R(1,T,I);if(dt>10&&dt<160&&et>-5&&et<45)return}let it=N?4+(a()<.5?0:1):Math.floor(a()*4),St=N?.5:.72;$[it].l.push([t(T,I,-.5),w*St,w,w*St,a()*6])};for(let[T,I,w,N]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])B(...e(T,I),w,N,!0);for(let T=140;T>-60;T-=13)for(let I of[47,66,90,118]){let w=h(1,T+a()*9,I+a()*9);B(w.x,-w.z,46+a()*24,a()<.55)}for(let T=-62;T<-13;T+=1.5)for(let I of[348,372,398])B(...e(I+a()*14,T+a()),44+a()*18,a()<.55);for(let T=0;T<480;T++){let I=a()*360-180,w=80+a()**.7*330;I<-52&&I>-118&&w<300||I>-52&&I<3&&w<335||I>=3&&I<62&&a()<.35||B(...e(w,I),36+a()*20,a()<(I>60?.4:.12))}for(let T of $){let I=f(x,T.m,T.l);I&&(I.renderOrder=1,I.frustumCulled=!1,D.push({m:I,at:T.l.map(w=>w[0]),was:T.l.map((w,N)=>{let V=new qe;return I.getMatrixAt(N,V),V})}))}{let T=o(4096,256,(w,N,V)=>{w.clearRect(0,0,N,V);for(let[ht,at,it]of[[110,.9,.5],[170,.72,.22]]){for(let St=0;St<ht;St++){let et=V*at*(.72+a()*.28),dt=a()*N;w.drawImage($[a()<.28?4:Math.floor(a()*4)].m.map.image,dt-et*.36,V-et,et*.72,et)}w.globalCompositeOperation="source-atop",w.fillStyle=`rgba(166,162,164,${it})`,w.fillRect(0,0,N,V),w.globalCompositeOperation="source-over"}});T.wrapS=Cn;let I=new Fe(new ke(455,455,72,72,1,!0),new Qe({map:T,side:wn,transparent:!0,alphaTest:.3}));T.repeat.x=2,I.position.y=33,i.add(I)}for(let T=84;T<170;T+=6+a()*11)c.push(h(-1,T,(T>98?38:31)+a()*4));for(let T=66;T<108;T+=7+a()*9)c.push(h(1,T,28+a()*4));for(let[T,I]of[[-25,197],[-31,195],[-5.5,193]])c.push(t(...e(I,T)))}function t_(i,t){let e=new fc({canvas:i,antialias:!0,powerPreference:"high-performance"});e.outputColorSpace=qn,e.toneMapping=Vo,e.toneMappingExposure=1.12,e.shadowMap.enabled=!0,e.shadowMap.autoUpdate=!1;let n=new go,s=new ri(40,1.78,.5,2600),r=Ed(t.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:t.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},t.colors),a=[],l=!!t.own,c=t.own===2,h=t.own===3,f=t.own===4,u=t.own===5,d=u?62:c||f?46:h?40:l?50:t.base*.67;n.fog=l?new Cr("#c9b9a8",260,1300):new Cr("#6a5577",300,1500);let p=t.wall,b=v=>{let z=fn(v,-45,45),O=0;for(;O<p.length-2&&z>p[O+1].d;)O++;let K=p[O],X=p[O+1],[ut,Tt]=rn(K.r,K.d),[vt,Zt]=rn(X.r,X.d),[ce,Be]=rn(1,z);return(ut*(Zt-Tt)-Tt*(vt-ut))/(ce*(Zt-Tt)-Be*(vt-ut))},m=(v,z,O,K=!0)=>{let X=new Fe(v,z);return X.castShadow=!!O,X.receiveShadow=K,n.add(X),X},g=(v,z={})=>new $e({color:v,roughness:.85,...z}),y=(v,z)=>{let O=[],K=[];v.forEach((ut,Tt)=>{let vt=z?z(Tt):[0,0,1,1],Zt=[[vt[0],vt[1]],[vt[2],vt[1]],[vt[2],vt[3]],[vt[0],vt[3]]];for(let ce of[0,1,2,0,2,3])O.push(ut[ce].x,ut[ce].y,ut[ce].z),K.push(...Zt[ce])});let X=new un;return X.setAttribute("position",new He(O,3)),X.setAttribute("uv",new He(K,2)),X.computeVertexNormals(),X},R={value:1};if(n.add(new Fe(new vn(1900,32,20),new Ti({uniforms:{dusk:R},side:wn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(l?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}))),!l){let v=[];for(let O=0;O<420;O++){let K=r()*6.283,X=.32+r()*1.1;v.push(Math.cos(K)*Math.cos(X)*1700,Math.sin(X)*1700,Math.sin(K)*Math.cos(X)*1700)}let z=new un;z.setAttribute("position",new He(v,3)),n.add(new cs(z,new Zi({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}if(!l){let v=Math.round(130*(t.city??1)),z=Math.round(v*1.6),O=hi(256,512,(ut,Tt,vt)=>{ut.fillStyle="#000",ut.fillRect(0,0,Tt,vt);for(let Zt=6;Zt<vt;Zt+=9)for(let ce=4;ce<Tt;ce+=11)r()<.27&&(ut.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],ut.globalAlpha=.15+r()**2*.85,ut.fillRect(ce,Zt,5,4))}),K=new li(new cn(1,1,1),new $e({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:O,emissiveIntensity:.7}),Math.max(1,z)),X=new qe;for(let ut=0;ut<z;ut++){let Tt=ut<v?-85+r()*170:95+r()*170,vt=620+r()*420,Zt=22+r()**2.4*(t.city==null?105:40+100*t.city),[ce,Be]=rn(vt,Tt);X.compose(Pe(ce,Be,Zt/2-4),new Yn().setFromAxisAngle(new rt(0,1,0),r()*.5),new rt(28+r()*42,Zt,28+r()*42)),K.setMatrixAt(ut,X)}z&&n.add(K)}n.add(l?new Br("#bcd2ff","#6b5a3c",1.05):new Br("#8fa8ee","#2b3a22",.62));let M=new Xs(l?"#ffe2b4":"#fff4dc",l?3:2.7);M.position.copy(l?Pe(-190,-40,190):Pe(70,-70,260)),M.target.position.copy(Pe(0,105)),M.castShadow=!0,M.shadow.mapSize.set(2048,2048),M.shadow.bias=-4e-4,M.shadow.normalBias=.35,Object.assign(M.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(M,M.target);let D=new Xs("#dfeaff",.9);D.position.copy(Pe(-150,40,120)),n.add(D);let E=new Xs("#cfe0ff",.8);E.position.copy(Pe(30,330,120)),n.add(E);let x=(v,z)=>{let[O,K]=rn((v<0?p[0]:p.at(-1)).r*z,45*v),X=1-Math.min(1,z*z);return{x:O,y:K,nx:v*Math.SQRT1_2,ny:-Math.SQRT1_2,u:X,o:9+17*X,b:v>0?135:225}},A=[];{let v=(z,O)=>({...x(z,1.02),nx:Math.sin(O*Ye),ny:Math.cos(O*Ye),b:O,corner:!0});for(let z of[54,70,86,102,118])A.push(v(1,z));for(let z=1.02;z>.03;z-=.11)A.push(x(1,z));for(let z=135;z<=225;z+=7.5)A.push({x:0,y:0,nx:Math.sin(z*Ye),ny:Math.cos(z*Ye),u:1,o:26,b:z});for(let z=.03;z<1.03;z+=.11)A.push(x(-1,z));for(let z of[242,258,274,290,306])A.push(v(-1,z))}let Q=-150,U=-50,nt=300,mt=t.base,lt=hi(2048,2048,(v,z)=>{let O=z/nt,K=(Jt,_e)=>[(Jt-Q)*O,z-(_e-U)*O],X=(Jt,_e)=>{v.beginPath(),Jt.forEach((Xt,oe)=>v[oe?"lineTo":"moveTo"](...K(...Xt))),v.closePath(),_e&&(v.fillStyle=_e,v.fill())},ut=(Jt,_e,Xt,oe)=>{v.beginPath(),v.arc(...K(Jt,_e),Xt*O,0,6.2832),v.fillStyle=oe,v.fill()},Tt=u?"#a19c90":f?"#a3988a":c?"#77777b":h?"#6d6e69":l?"#96765f":"#8f5d3a",vt=Jt=>{let _e=[];for(let Xt=-45;Xt<=45;Xt+=.5)_e.push(rn(b(Xt)-Jt,Xt));return _e};v.fillStyle=c?"#62743a":l?"#6f573b":"#23401f",v.fillRect(0,0,z,z),l&&!c&&v.clearRect(0,0,z,z);let Zt=Jt=>A.filter(_e=>!_e.corner).map(_e=>{let Xt=Math.max(0,_e.o-Jt);return[_e.x+_e.nx*Xt,_e.y+_e.ny*Xt]});if(!(f||u))if(c){X([...Array.from({length:23},(_e,Xt)=>rn(212+Math.max(0,Xt*2-34)*1.2,Xt*1.6-46)),rn(330,-10),rn(360,-46)],"#97928b");let Jt=(_e,Xt,oe)=>[(_e*Xt+_e*oe)*Math.SQRT1_2,(Xt-oe)*Math.SQRT1_2];X([[0,0],...vt(0)],"#5d7a33"),X([[0,0],Jt(-1,0,4),Jt(-1,42,17),Jt(-1,44,24),[-22,-16],[-14,-19],[12,-19],Jt(1,16,20),Jt(1,36,20),Jt(1,32,14),Jt(1,8,9)],Tt),v.strokeStyle=Tt,v.lineJoin="round",v.lineWidth=4*O,v.stroke()}else if(l){let Jt=(kt,Me,Ne)=>[(kt*Me+kt*Ne)*Math.SQRT1_2,(Me-Ne)*Math.SQRT1_2],_e=h?{[-1]:[[200,5.5],[1,25.4]],1:[[200,25],[1,28]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},Xt=h?11:14,oe=-25;X([...vt(-1),..._e[1].map(kt=>Jt(1,...kt)),[Xt,oe],[-Xt,oe],..._e[-1].reverse().map(kt=>Jt(-1,...kt))],"#4b6b2c"),X(h?[Jt(1,48,27.2),Jt(1,1,27.9),[Xt,oe],[-Xt,oe],Jt(-1,1,25.2),Jt(-1,51,20.2),[0,60]]:[Jt(1,68,17.8),Jt(1,4,25.8),[Xt,oe],[-Xt,oe],Jt(-1,4,25.8),Jt(-1,75,17.8),[0,60]],Tt),h&&ut(0,43,58,Tt)}else X([...vt(-1),...Zt(-3)],Tt),X([[0,0],...Zt(7).filter((Jt,_e,Xt)=>_e&&_e<Xt.length-1)],"#356b26"),X([[0,0],...vt(8)],"#356b26");if(f&&Sd({poly:X,disc:ut,F3:(Jt,_e,Xt)=>[(Jt*_e+Jt*Xt)*Math.SQRT1_2,(_e-Xt)*Math.SQRT1_2],arcAt:vt,g:v,pol:rn,dirt:Tt}),u)wd({poly:X,disc:ut,arcAt:vt,g:v,P:K,k:O,fence:b,pol:rn});else{v.save(),X([[0,0],...vt(l?0:8)]),v.clip(),l&&(v.globalAlpha=.28),v.translate(...K(0,0)),v.rotate(-Math.PI/4);for(let Jt=-40;Jt<40;Jt++)for(let _e of[0,1]){v.fillStyle=Jt&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let Xt=9.5*O;_e?v.fillRect(Jt*Xt,-400*O,Xt,800*O):v.fillRect(-400*O,Jt*Xt,800*O,Xt)}v.restore()}v.save();{let Jt=1.7*Math.SQRT1_2,[_e,Xt]=rn(mt*2.4,45);X([[0,-1.7/Math.SQRT1_2],[-_e-Jt,Xt-Jt],[0,mt*3.6],[_e+Jt,Xt-Jt]])}v.clip(),f||u||(c?ut(0,46,50,Tt):h?ut(0,43,58,Tt):l?ut(0,50,59,Tt):ut(0,mt*.67,mt*1.055,Tt)),v.restore();let ce=4.4;if(!(f||u)){h||X([[0,ce*1.5],rn(mt-ce*.6,41.6),[0,mt*1.414-ce*1.1],rn(mt-ce*.6,-41.6)],c?"#4f7d2e":l?"#4f702f":"#3a7229"),ut(0,0,c||h?12:l?10:8.2,Tt),v.strokeStyle=Tt,v.lineWidth=3.4*O;for(let Jt of[-1,1])v.beginPath(),v.moveTo(...K(0,0)),v.lineTo(...K(...rn(mt,45*Jt))),v.stroke(),ut(Jt*14,-10,1.8,Tt);c&&X([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),h?(v.strokeStyle="rgba(240,238,230,.55)",v.lineWidth=.3*O,v.beginPath(),v.arc(...K(0,d),8*O,0,6.2832),v.stroke()):ut(0,d,l?5.6:4.4,c?"#8e8e93":l?"#9d7d66":"#96633f")}if(!u)if(t.own){let Jt=[4.3,.33,3.3,6.4,.71],_e=Math.max(2.6,.34*O);v.strokeStyle="#f4f1e8",v.lineWidth=_e;for(let Xt of[-1,1])v.beginPath(),v.moveTo(...K(Xt*Jt[0],Jt[0])),v.lineTo(...K(...rn(b(45*Xt),45*Xt))),v.stroke(),v.strokeRect(...K(Xt>0?.71+Jt[1]:-.71-Jt[1]-Jt[2],Jt[4]+Jt[3]/2),Jt[2]*O,Jt[3]*O)}else{v.lineWidth=Math.max(2.4,.28*O),v.strokeStyle="#f4f1e8";for(let Jt of[-1,1])v.beginPath(),v.moveTo(...K(Jt*1.6,1.6)),v.lineTo(...K(...rn(b(45*Jt),45*Jt))),v.stroke(),v.lineWidth=1.7,v.strokeRect(...K(Jt>0?.7:-2.7,1.6),2*O,3.1*O),v.lineWidth=Math.max(2.4,.28*O)}let Be=v.getImageData(0,0,z,z),Ce=Be.data,ve=5;for(let Jt=0;Jt<Ce.length;Jt+=4){ve=ve*16807%2147483647;let _e=ve%100/100-.5,Xt=Ce[Jt]>Ce[Jt+1]?17:26;Ce[Jt]+=_e*Xt,Ce[Jt+1]+=_e*Xt,Ce[Jt+2]+=_e*Xt*.7}v.putImageData(Be,0,0);for(let Jt=0;Jt<260;Jt++){let[_e,Xt]=[Q+r()*nt,U+r()*nt],oe=(4+r()*16)*O,[kt,Me]=K(_e,Xt),Ne=v.createRadialGradient(kt,Me,0,kt,Me,oe);Ne.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Ne.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=Ne,v.fillRect(kt-oe,Me-oe,2*oe,2*oe)}}),Rt=hi(256,256,(v,z)=>{let O=v.createImageData(z,z);for(let K=0;K<O.data.length;K+=4){let X=90+r()*165;O.data[K]=O.data[K+1]=O.data[K+2]=X,O.data[K+3]=255}v.putImageData(O,0,0)});Rt.wrapS=Rt.wrapT=Cn,Rt.repeat.set(70,70),Rt.colorSpace=zi;{let v=new In(nt,nt,24,24);v.rotateX(-Math.PI/2);let z=m(v,new $e({map:lt,bumpMap:Rt,bumpScale:1.1,roughness:.96}));z.position.copy(Pe(Q+nt/2,U+nt/2)),l&&(z.material.transparent=!0,z.material.alphaTest=.5);let O=new us(1500,40);O.rotateX(-Math.PI/2),m(O,g(c?"#4b6a2c":l?"#6d5238":"#161d29",{roughness:1})).position.y=h?-23:c?-1.4:l?-12:-.6}{let v=m(new vn(4.4,28,10,0,7,0,1.2),g(f?"#b0a596":c?"#8e8e93":l?"#9d7d66":"#96633f",{bumpMap:Rt,bumpScale:1}),!1);v.scale.set(1,.09,1),v.position.copy(Pe(0,d,h||u?-1:-.1)),m(new cn(1,.12,.3),g("#fff"),!1).position.copy(Pe(0,d,h||u?.07:.42));for(let[O,K]of[rn(mt,45),[0,mt*1.414],rn(mt,-45)]){let X=m(new cn(.9,.22,.9),g("#fff",{roughness:.5}),!0);X.position.copy(Pe(O,K,.12)),X.rotation.y=Math.PI/4,a.push(X)}m(new ke(.62,.62,.06,5),g("#fff"),!1).position.copy(Pe(0,.2,.06))}let ct=hi(2048,512,(v,z,O)=>{v.fillStyle=o.wall,v.fillRect(0,0,z,O);for(let vt=0;vt<26;vt++)for(let Zt=0;Zt<4;Zt++)v.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,v.fillRect(vt*z/26,Zt*O/4,z/26,O/4),v.strokeStyle="rgba(0,0,0,.35)",v.lineWidth=2,v.strokeRect(vt*z/26,Zt*O/4,z/26,O/4);for(let vt=0;vt<500;vt++){let Zt=r()*z,ce=O*.35+r()*O*.6;v.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,v.beginPath(),v.arc(Zt,ce,1.5+r()*3,0,6.2832),v.fill()}let K=z*.26,X=z*.48,ut=O*.56,Tt=O*.38;v.fillStyle="#123524",v.fillRect(K,ut,X,Tt),v.strokeStyle="#d9e3da",v.lineWidth=3,v.strokeRect(K,ut,X,Tt),v.font="bold 40px Arial",v.textAlign="center",v.textBaseline="middle";for(let vt=0;vt<3;vt++){v.fillStyle="#e8eee6",v.textAlign="left",v.fillText(["INNING","GUEST","HOME"][vt],K+24,ut+Tt*(vt+.5)/3+2),v.textAlign="center";for(let Zt=0;Zt<12;Zt++){let ce=K+254+Zt*58+(Zt>8?22:0),Be=ut+Tt*(vt+.5)/3;v.fillStyle="#0b2417",v.fillRect(ce-25,Be-25,50,50),v.fillStyle=vt?"#f4f6f0":"#f7c948",v.fillText(vt?Zt<6?String([0,1,0,2,0,0,0,3,0,0,1,0][Zt+vt*6-6]):Zt>8?String([[3,7,0],[4,8,1]][vt-1][Zt-9]):"":Zt<9?String(Zt+1):"RHE"[Zt-9],ce,Be+2)}}v.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([vt,Zt,ce,Be],Ce)=>{let ve=ut+Tt*(Ce+.5)/3;v.fillStyle="#e8eee6",v.textAlign="right",v.fillText(vt,K-122,ve+2);for(let Jt=0;Jt<Zt;Jt++)v.fillStyle=Jt<Be?ce:"#0b2417",v.beginPath(),v.arc(K-98+Jt*32,ve,11,0,6.2832),v.fill()})}),bt=hi(512,128,(v,z,O)=>{v.fillStyle=o.wall,v.fillRect(0,0,z,O);for(let K=0;K<8;K++){let X=v.createLinearGradient(K*64,0,K*64+64,0);X.addColorStop(0,"rgba(0,0,0,.4)"),X.addColorStop(.12,"rgba(255,255,255,.09)"),X.addColorStop(.88,"rgba(0,0,0,.02)"),X.addColorStop(1,"rgba(0,0,0,.4)"),v.fillStyle=X,v.fillRect(K*64,0,64,O)}v.fillStyle=o.line,v.fillRect(0,0,z,9)});bt.wrapS=Cn;let xt=t.boston?hi(2048,256,(v,z,O)=>{v.fillStyle=o.wall,v.fillRect(0,0,z,O);for(let X=0;X<9;X++)v.fillStyle=`rgba(${X&1?"0,0,0":"255,255,255"},.03)`,v.fillRect(X*z/9,0,z/9,O),v.fillStyle="rgba(0,0,0,.28)",v.fillRect(X*z/9,0,2,O);v.fillStyle="rgba(255,255,255,.10)",v.fillRect(0,0,z,10),v.fillStyle="rgba(0,0,0,.18)",v.fillRect(0,10,z,4),v.fillRect(0,O-14,z,14);let K=(X,ut,Tt,vt,Zt)=>{v.fillStyle="#16382b",v.fillRect(X-6,ut-6,Tt+12,vt+12),v.fillStyle=Zt,v.fillRect(X,ut,Tt,vt)};K(z*.47,O*.3,190,O*.7,"#24483a"),v.strokeStyle="rgba(0,0,0,.35)",v.lineWidth=3;for(let X=1;X<6;X++)v.beginPath(),v.moveTo(z*.47,O*(.3+X*.7/6)),v.lineTo(z*.47+190,O*(.3+X*.7/6)),v.stroke();K(z*.78,O*.24,150,O*.76,"#2b5a48"),v.fillStyle="rgba(0,0,0,.4)",v.fillRect(z*.78+74,O*.24,3,O*.76),v.fillStyle="#f2efe2",v.font="bold 74px Arial",v.textAlign="center",v.textBaseline="middle",v.fillText(String(Math.round(p[1].r*(t.size||1))),z*.045,O*.62),v.fillText(String(Math.round(p[2].r*(t.size||1))),z*.945,O*.62);for(let X=0;X<260;X++)v.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,v.beginPath(),v.arc(r()*z,O*(.35+r()*.6),1.5+r()*2.5,0,6.2832),v.fill()}):null,Ht=(v,z,O,K,X=8)=>{v.fillStyle=K,v.fillRect(0,0,z,O);for(let ut=0,Tt=0;ut<O;ut+=X,Tt++)for(let vt=Tt%2?-X*1.3:0;vt<z;vt+=X*2.6)v.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,v.fillRect(vt+1,ut+1,X*2.6-2,X-2),v.fillStyle="rgba(30,20,15,.35)",v.fillRect(vt,ut,X*2.6,1),v.fillRect(vt,ut,1,X)},tt=t.tex?hi(512,256,(v,z,O)=>{if(Ht(v,z,O,"#8a4b38",14),t.tex==="ivy")for(let K=0;K<5200;K++){let X=r()*z,ut=r()**1.25*O;v.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],v.globalAlpha=.85,v.beginPath(),v.ellipse(X,ut,3+r()*6,2+r()*4,r()*3,0,7),v.fill()}v.globalAlpha=1}):null;tt&&(tt.wrapS=Cn);let C=v=>tt&&(t.tex==="ivy"||p[v].d>=17);if(l||p.slice(0,-1).forEach((v,z)=>{let O=p[z+1],[K,X]=rn(v.r,v.d),[ut,Tt]=rn(O.r,O.d),[vt,Zt]=rn(v.r+1.1,v.d),[ce,Be]=rn(O.r+1.1,O.d),Ce=Math.hypot(ut-K,Tt-X),ve=z===t.tall,Jt=t.boston&&(z===1||z===2)?z:0;if(m(y([[Pe(K,X,0),Pe(ut,Tt,0),Pe(ut,Tt,O.h0),Pe(K,X,v.h1)]],()=>Jt===2?[.12,0,.42,1]:[0,0,ve||Jt?1:Ce/24,1]),new $e({map:ve?ct:Jt?xt:C(z)?tt:bt,roughness:C(z)?.95:.72}),!0),m(y([[Pe(K,X,v.h1),Pe(ut,Tt,O.h0),Pe(ce,Be,O.h0),Pe(vt,Zt,v.h1)]]),g(ve?"#a33428":Jt?"#5d9a80":o.line,{roughness:.6}),!1),Jt){let _e=(Xt,oe)=>{let[kt,Me]=rn(Xt.r+1.1,Xt.d);return Pe(kt,Me,oe)};m(y([[_e(v,v.h1),_e(O,O.h0),_e(O,O.h0+1),_e(v,v.h1+1)]]),g("#3f8067",{side:Le}),!1)}}),!f&&!u)for(let[v,z]of[[p[0],-1],[p.at(-1),1]]){let[O,K]=rn(v.r,v.d),X=l?16:Math.max(24,v.h1+12);m(new ke(.28,.28,X,10),g("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(Pe(O,K,X/2)),m(new In(1.4,X-9),new $e({color:"#ffcf33",transparent:!0,opacity:.45,side:Le}),!1).position.copy(Pe(O-z*.9,K,X/2+4))}let F=[],Y=[],$=[],B=F,T=[],I=[],w=0;function N(v,z,O=.86,K=B){for(let X=0;X<v.length-1;X++){let ut=v[X],Tt=v[X+1],vt=(Ce,ve,Jt)=>Pe(Mn(Ce[0],Ce[2],ve),Mn(Ce[1],Ce[3],ve),Jt),Zt=(Ce,ve)=>Mn(Ce[4],Ce[5],ve/z);$.push([vt(ut,0,ut[6]||0),vt(Tt,0,Tt[6]||0),vt(Tt,0,Tt[4]),vt(ut,0,ut[4])]);for(let Ce=0;Ce<z;Ce++){let ve=Ce/z,Jt=(Ce+1)/z,_e=Zt(ut,Ce),Xt=Zt(Tt,Ce),oe=Zt(ut,Ce+1),kt=Zt(Tt,Ce+1);K.push([vt(ut,ve,_e),vt(Tt,ve,Xt),vt(Tt,Jt,Xt),vt(ut,Jt,_e)],[vt(ut,Jt,_e),vt(Tt,Jt,Xt),vt(Tt,Jt,kt+w),vt(ut,Jt,oe+w)]);let Me=vt(ut,ve+.45/z,_e),Ne=vt(Tt,ve+.45/z,Xt),dn=Math.floor(Me.distanceTo(Ne)/.98);for(let Wn=0;Wn<dn;Wn++){let Ln=(Wn+.5)/dn;r()<O&&(Wn+X*7)%21>1&&Y.push(Me.clone().lerp(Ne,Ln))}}for(let[Ce,ve]of[[ut,!X],[Tt,X===v.length-2]])if(ve){let Jt=Ce[4]>25?Ce[4]-3:0;$.push([vt(Ce,0,Jt),vt(Ce,1,Jt),vt(Ce,1,Ce[5]+1.5),vt(Ce,0,Ce[4]+1.5)])}let ce=Pe(Tt[2],Tt[3],Tt[5]),Be=Pe(ut[2],ut[3],ut[5]);ut[7]!==0&&$.push([Pe(ut[2],ut[3],0),Be,ce,Pe(Tt[2],Tt[3],0)])}}let V=[],ht=(v,z)=>(z||[]).some(([O,K])=>v>O&&v<K);if(p.slice(0,-1).forEach((v,z)=>{let O=p[z+1],K=t.seats[z];if(!K)return;if(ht((v.d+O.d)/2,t.berm)){let Tt=Math.max(v.h1,O.h0)-.6,vt=(ce,Be,Ce)=>{let[ve,Jt]=rn(ce.r+Be,ce.d);return Pe(ve,Jt,Ce)};V.push([vt(v,1,Tt),vt(O,1,Tt),vt(O,42,Tt+13),vt(v,42,Tt+13)],[vt(v,42,Tt+13),vt(O,42,Tt+13),vt(O,70,-1),vt(v,70,-1)]);let Zt=Math.round(vt(v,20,0).distanceTo(vt(O,20,0))*1.1);for(let ce=0;ce<Zt;ce++){let Be=r(),Ce=4+r()*34,ve=vt(v,Ce,0).lerp(vt(O,Ce,0),Be);ve.y=Tt-.5+Ce/42*13,Y.push(ve)}return}let X=Math.max(1,Math.round((O.d-v.d)/9)),ut=[];for(let Tt=0;Tt<=X;Tt++){let vt=Tt/X,[Zt,ce]=rn(v.r,v.d),[Be,Ce]=rn(O.r,O.d),ve=Mn(Zt,Be,vt),Jt=Mn(ce,Ce,vt),_e=Math.hypot(ve,Jt);ut.push([ve*(1+K[0]/_e),Jt*(1+K[0]/_e),ve*(1+K[1]/_e),Jt*(1+K[1]/_e),K[2],K[3]])}N(ut,Math.max(3,Math.round((K[1]-K[0])/3)))}),w=.65,!l){let v=!!t.boston,z=(kt,Me)=>A.map(Ne=>[Ne.x+Ne.nx*kt(Ne),Ne.y+Ne.ny*kt(Ne),Ne.x+Ne.nx*(kt(Ne)+Me),Ne.y+Ne.ny*(kt(Ne)+Me)]),O=A.filter(kt=>!kt.corner),K=(kt,Me,Ne)=>Pe(kt.x+kt.nx*Me,kt.y+kt.ny*Me,Ne),X=(kt,Me,Ne,dn,Wn)=>kt.slice(0,-1).map((Ln,sr)=>{let es=kt[sr+1];return[K(Ln,Ln.o+Me(Ln),Ne),K(es,es.o+Me(es),Ne),K(es,es.o+dn(es),Wn),K(Ln,Ln.o+dn(Ln),Wn)]}),ut=kt=>36+10*kt.u,Tt=kt=>()=>kt,vt=(kt,Me)=>z(Ne=>Ne.o+44*kt,44*(Me-kt)).map(Ne=>[...Ne,Mn(2.4,23,kt),Mn(2.4,23,Me),kt?Mn(2.4,23,kt)-.4:0]);v?(N(vt(0,11/15),11,.88,T),N(vt(11/15,1),4,.86,I)):N(vt(0,1),15,.86),N(O.map(kt=>{let Me=kt.o+ut(kt);return[kt.x+kt.nx*Me,kt.y+kt.ny*Me,kt.x+kt.nx*(Me+30),kt.y+kt.ny*(Me+30),31,48,26]}),9,.74,v?T:B);let Zt=g(v?"#1c4a36":o.roof,{side:Le,roughness:.7}),ce=hi(1024,64,(kt,Me,Ne)=>{kt.fillStyle=v?"#16392b":"#1b2636",kt.fillRect(0,0,Me,Ne);for(let dn=0;dn<16;dn++){let Wn=kt.createLinearGradient(0,0,0,Ne),Ln=r()<.8;if(Wn.addColorStop(0,Ln?"#e9b566":"#33475a"),Wn.addColorStop(1,Ln?"#6d4a26":"#1b2836"),kt.fillStyle=Wn,kt.globalAlpha=.6+r()*.4,kt.fillRect(dn*64+4,8,56,Ne-16),Ln){kt.fillStyle="#1a1410",kt.globalAlpha=.7;for(let sr=0;sr<3;sr++)if(r()<.6){let es=dn*64+12+r()*40;kt.beginPath(),kt.arc(es,34,4,0,6.2832),kt.fill(),kt.fillRect(es-6,38,12,22)}}}kt.globalAlpha=1});ce.wrapS=Cn;let Be=new $e({map:ce,side:Le,roughness:.3,emissive:"#fff",emissiveMap:ce,emissiveIntensity:.45}),Ce=kt=>ut(kt)-.25;m(y(X(O,Ce,25.6,Ce,32.4)),Zt,!1),m(y(X(O,kt=>ut(kt)-.4,26.7,kt=>ut(kt)-.4,30),kt=>[kt/4,0,(kt+1)/4,1]),Be,!1),m(y(X(A,Tt(44.1),22,Tt(44.1),26)),Zt,!1);let ve=kt=>ut(kt)+9,Jt=kt=>ut(kt)+33;m(y(X(O,ve,62,Jt,59)),Zt,!1),m(y(X(O,ve,62,ve,64.4)),Zt,!1),m(y(X(O,ve,64.4,Jt,60.5)),Zt,!1),m(y(X(O,kt=>ut(kt)+30.4,47,kt=>ut(kt)+30.4,54)),Zt,!1);let _e=[];O.forEach((kt,Me)=>{if(!(Me%2))for(let[Ne,dn,Wn]of[[ut(kt)+24,44,60.4],[40,0,27]])_e.push([K(kt,kt.o+Ne,(dn+Wn)/2),.9,Wn-dn,.9])});{let kt=new li(new cn(1,1,1),Zt,_e.length),Me=new qe;_e.forEach(([Ne,dn,Wn,Ln],sr)=>kt.setMatrixAt(sr,Me.compose(Ne,new Yn,new rt(dn,Wn,Ln)))),n.add(kt)}let Xt=O.filter(kt=>kt.b>146&&kt.b<214),oe=kt=>ut(kt)+13;m(y(X(Xt,oe,41.5,oe,45)),Zt,!1),m(y(X(Xt,oe,45,kt=>oe(kt)-1.6,54),kt=>[kt/8,0,(kt+1)/8,1]),Be,!1),m(y(X(Xt,kt=>oe(kt)-1.7,54,kt=>oe(kt)-1.7,62.2)),Zt,!1);for(let kt of[Xt[0],Xt.at(-1)])m(y([[K(kt,kt.o+oe(kt),41),K(kt,kt.o+oe(kt)+18,41),K(kt,kt.o+oe(kt)+18,62),K(kt,kt.o+oe(kt)-1.6,62)]]),Zt,!1);for(let kt of[-1,1]){let Me=(kt<0?p[0]:p.at(-1)).r,Ne=[.2,.27,.34,.41].map(dn=>x(kt,dn));m(y(X(Ne,Tt(-3),0,Tt(-3),3.1)),g("#0a0f14",{side:Le}),!1),m(y([...X(Ne,Tt(-3.4),3.1,Tt(2),3.9),...X(Ne,Tt(-3.4),2.5,Tt(-3.4),3.15)]),g(v?"#1f5a40":o.wall,{side:Le,roughness:.6}),!0);for(let dn of[Ne[0],Ne[3]])m(y([[K(dn,dn.o-3.2,0),K(dn,dn.o+1,0),K(dn,dn.o+1,3.6),K(dn,dn.o-3.2,3.1)]]),Zt,!1)}}V.length&&m(y(V),g("#33601f",{side:Le,bumpMap:Rt,bumpScale:.6}),!1);for(let[v,z]of[[T,"#8e2430"],[I,"#23406b"]])v.length&&m(y(v),g(z,{side:Le,roughness:.8}),!0);F.length&&m(y(F),g(o.seat,{side:Le,roughness:.8}),!0),$.length&&m(y($),g(t.boston?"#1f5a42":"#2b3a47",{side:Le}),!0);let at=[],it=new gi(new rt(0,1,0),1e5),St=l?Qx({S:n,V:Pe,pol:rn,add:m,std:g,sheet:y,paper:hi,rnd:r,spec:t,fence:b,people:Y,blown:at}):null,et={value:0},dt={value:0},Z=v=>(v.onBeforeCompile=z=>{z.uniforms.hype=et,z.uniforms.clock=dt,z.vertexShader=`uniform float hype;uniform float clock;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},v);for(let v=Y.length-1;v>0;v--){let z=Math.floor(r()*(v+1));[Y[v],Y[z]]=[Y[z],Y[v]]}let Nt=Y.length,At=new No([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(v=>new fe(...v)),7),Yt=new vn(.24,7,5),qt=new qe,jt=new ze,st=t.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],ft=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],L=Z(g("#fff")),Ot=Z(g("#fff",{roughness:.7})),Ct=v=>{let z=new li(At,L,v.length),O=new li(Yt,Ot,v.length);return v.forEach((K,X)=>{let ut=.88+r()*.26,Tt=(l?1.5:1)*(t.grow||1),vt=(l?2.5:1)*(t.grow||1),Zt=K.x+(r()-.5)*.3;qt.makeScale(ut*Tt,ut*vt,ut*Tt).setPosition(Zt,K.y+(l?1.5:.85)*ut,K.z),z.setMatrixAt(X,qt),z.setColorAt(X,jt.set(st[Math.floor(r()*st.length)]).multiplyScalar(.75+r()*.4)),qt.makeScale(ut*Tt,ut*Tt,ut*Tt).setPosition(Zt,K.y+(l?3.15:1.62)*ut,K.z),O.setMatrixAt(X,qt),O.setColorAt(X,jt.set(ft[Math.floor(r()*5)]))}),z.receiveShadow=O.receiveShadow=!0,z.frustumCulled=O.frustumCulled=!1,n.add(z,O),{n:v.length,m:[z,O]}},zt=[Ct(Y.filter(v=>v.z<=60)),Ct(Y.filter(v=>v.z>60))],pt=hi(128,128,(v,z)=>{let O=v.createRadialGradient(64,64,0,64,64,64);O.addColorStop(0,"rgba(255,250,230,1)"),O.addColorStop(.18,"rgba(255,244,214,.5)"),O.addColorStop(.5,"rgba(255,236,200,.12)"),O.addColorStop(1,"rgba(255,230,190,0)"),v.fillStyle=O,v.fillRect(0,0,z,z)}),_t=[],Gt=[],$t=g("#3b4756",{metalness:.5,roughness:.5});for(let[v,z,O]of l?[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!t.boston){let Tt=Math.atan2(v,z)/Ye;Math.abs(Tt)<45&&([v,z]=rn(b(Tt)+56,Tt))}for(let Tt of[-2.4,2.4]){let vt=m(new ke(.6,1,O,8),$t,!1);vt.position.copy(Pe(v+Tt,z,O/2)),_t.push([vt,v,z])}let K=new On;_t.push([K,v,z]),K.position.copy(Pe(v,z,O)),K.lookAt(Pe(0,70,0));let X=new Fe(new cn(17,9.6,1),$t);K.add(X);for(let Tt=0;Tt<4;Tt++)for(let vt=0;vt<7;vt++){let Zt=new kn;Zt.position.set(-7.2+vt*2.4,-3.4+Tt*2.27,.7),K.add(Zt),Gt.push(Zt)}n.add(K),K.updateMatrixWorld(!0);let ut=new Gs(new vs({map:pt,blending:wi,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));ut.scale.set(64,50,1),ut.position.copy(Pe(v*.985,z*.985,O)),n.add(ut),_t.push([ut,v,z])}{let v=new li(new vn(.82,10,8),new Qe({color:new ze(6,5.6,4.8),fog:!1}),Math.max(1,Gt.length));v.visible=Gt.length>0,Gt.forEach((z,O)=>v.setMatrixAt(O,z.matrixWorld)),n.add(v),_t.bulbs=v}let P=n.children.length;t.props&&Jx({S:n,V:Pe,pol:rn,add:m,std:g,sheet:y,paper:hi,rnd:r,W:p,spec:t,fence:b,within:ht,bricks:Ht,steel:$t,glow:pt,clock:dt,mix:Mn,blown:at}),n.children.slice(P).forEach(v=>v.traverse(z=>{if(!z.material||z===M)return;let O=z.isInstancedMesh?(z.computeBoundingBox(),z.boundingBox):z.geometry?.boundingBox||(z.geometry?.computeBoundingBox?.(),z.geometry?.boundingBox);O&&O.max.y+z.position.y>24&&[].concat(z.material).forEach(K=>{K.clippingPlanes=[it]})})),e.localClippingEnabled=!0;let S=l?[]:$x({S:n,V:Pe,pol:rn,add:m,std:g,paper:hi,W:p,spec:t,fence:b,veil:it}),W=document.createElement("canvas");W.width=768,W.height=c?548:320;let wt=new Ur(W);wt.colorSpace=qn;function Ut(v,z){let O=W.getContext("2d");if(c)return gt(O);if(h||f)return ie(O);if(l)return re(O,z);O.fillStyle="#050b18",O.fillRect(0,0,768,320),O.textAlign="center",O.fillStyle="#f5a623",O.font="400 92px 'Bebas Neue',Impact,sans-serif",O.fillText(v,384,112,700),O.fillStyle="#fff",O.font="400 170px 'Bebas Neue',Impact,sans-serif",O.fillText(z,384,280,700),O.fillStyle="rgba(0,0,0,.28)";for(let K=0;K<320;K+=4)O.fillRect(0,K,768,1.4);wt.needsUpdate=!0}function re(v,z){v.fillStyle="#f4f5f2",v.fillRect(0,0,768,320),v.fillStyle="#1c3fa0",v.fillRect(12,84,744,224),v.textAlign="center",v.fillStyle="#1c3fa0",v.font="400 78px 'Bebas Neue',Impact,sans-serif",v.fillText(t.name||"HOME FIELD",384,70,720),v.fillStyle="#0a1330",v.fillRect(150,100,468,130),v.fillStyle="#ffb52e",v.font="400 132px 'Bebas Neue',Impact,sans-serif",v.fillText(z,384,214,440),v.fillStyle="#fff",v.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[O,K,X]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])v.fillText(O,K,X);v.fillStyle="#0a1330",v.fillRect(48,142,68,84),v.fillRect(652,142,68,84),v.fillStyle="#ff5a3a",v.font="400 78px 'Bebas Neue',Impact,sans-serif",v.fillText("0",82,212),v.fillText("0",686,212),wt.needsUpdate=!0}function ie(v){let K=(ut,Tt,vt,Zt)=>{v.fillStyle="#12151a",v.fillRect(ut,Tt,vt,Zt)},X=(ut,Tt,vt,Zt)=>{v.fillStyle="#f4f6f8",v.font=`bold ${Zt}px Arial,sans-serif`,v.fillText(ut,Tt,vt)};v.fillStyle="#e9ecef",v.fillRect(0,0,768,320),v.fillStyle="#2446a4",v.fillRect(8,8,752,304),v.textAlign="center",v.textBaseline="alphabetic",X("HOME",150,66,58),X("GUEST",618,66,58),K(92,82,116,100),K(560,82,116,100),K(352,26,64,104),X("INN",384,178,46),X("BALL",150,244,40),X("STRIKE",384,244,40),X("OUT",618,244,40),K(96,260,108,32),K(346,260,76,32),K(580,260,76,32),wt.needsUpdate=!0}function gt(v){let O=(X,ut,Tt,vt)=>{v.fillStyle="#23282c",v.fillRect(X,ut,Tt,vt),v.fillStyle="#1a0d10",v.fillRect(X+6,ut+6,Tt-12,vt-12)},K=(X,ut,Tt,vt)=>{v.fillStyle="#f3f5f6",v.font=`bold ${vt}px Georgia,'Times New Roman',serif`,v.fillText(X,ut,Tt)};v.fillStyle="#f3f5f6",v.fillRect(0,0,768,548),v.fillStyle="#2c5bb0",v.fillRect(9,9,750,530),v.fillStyle="#f3f5f6",v.fillRect(9,262,750,9),v.fillRect(9,376,750,9),v.fillRect(272,270,7,108),v.fillRect(508,270,7,108),v.textAlign="center",v.textBaseline="alphabetic",K("HOME",134,62,58),K("INN",384,62,58),K("GUEST",634,62,58),O(24,74,220,168),O(328,74,112,168),O(524,74,220,168),K("BALL",141,318,46),K("STRIKE",393,318,46),K("OUT",634,318,46),O(42,326,198,44),O(326,326,134,44),O(566,326,136,44),O(26,428,66,60),K("HIT",154,476,46),K("ERROR",582,476,46),O(676,428,66,60),wt.needsUpdate=!0}let Pt,te=[0,1];if(c){let v=new On,z=(vt,Zt)=>[(vt+Zt)*Math.SQRT1_2,(vt-Zt)*Math.SQRT1_2],[O,K]=z(128,25),X=-133*Ye,ut=Pt=new Fe(new In(12.4,8.85),new Qe({map:wt,fog:!1})),Tt=new Fe(new cn(12.7,9.1,.7),g("#26479a"));v.position.copy(Pe(O,K,11.4)),v.rotation.y=X,ut.position.z=.4,Tt.castShadow=!0,v.add(Tt,ut);for(let vt of[-3.4,3.4]){let Zt=new Fe(new cn(1.1,11.4,.8),g("#b9ab93"));Zt.position.set(vt,-5.7,-.5),Zt.castShadow=!0,v.add(Zt)}n.add(v),v.updateMatrixWorld(!0)}else if(l){let v=h||f,z=new On,[O,K]=v?[-134.4,103.2]:[-101,73],X=v?.28:.3,ut=v?17:12;z.position.copy(Pe(O,K,ut)),z.lookAt(v?Pe(0,30,13):Pe(8,6,9));let Tt=new Fe(new cn(52*X,22.3*X,.8),g("#83898d")),vt=Pt=new Fe(new In(51,21.3),new Qe({map:wt,fog:!1}));vt.scale.setScalar(X),vt.position.z=.45,Tt.castShadow=!0,z.add(Tt,vt),n.add(z),z.updateMatrixWorld(!0),u&&n.remove(z);for(let Zt of[-3.8,3.8]){let ce=new Fe(new cn(1.1,ut+1,.9),g(v?"#3b3a3c":"#6a5a48"));ce.position.set(Zt,-ut/2-(v?4:1),-.8),ce.castShadow=!0,z.add(ce)}}else{let[v,z]=rn(t.board?.[1]||262,t.board?.[0]??4),O=new On,K=t.board?.[2]||47;O.position.copy(Pe(v,z,K)),O.lookAt(Pe(0,0,32));let X=new Fe(new cn(54,24,2),g("#1a2433",{metalness:.3})),ut=Pt=new Fe(new In(51,21.3),new Qe({map:wt,toneMapped:!1,fog:!1}));ut.position.z=1.1,O.add(X,ut),n.add(O),O.updateMatrixWorld(!0);for(let Tt of[-18,18])m(new ke(.8,.8,K-11,8),$t,!1).position.copy(Pe(v+Tt,z+1,(K-11)/2-.5))}Ut("CAGE NIGHT","PLAY BALL");let ae=[];function H(v){let z=JSON.stringify(v)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(z!==ae.key){ae.forEach(O=>{n.remove(O.g),O.g.traverse(K=>{K.geometry?.dispose();for(let X of[].concat(K.material||[]))X.map?.dispose(),X.dispose()})}),ae=[],ae.key=z;for(let O of v){let K=O.id==="ramp",X=256,ut=Math.round(X*O.w/(K?16:O.tall)),Tt=hi(Math.min(1024,ut),X,(ve,Jt,_e)=>{ve.fillStyle=K?"#b45309":"#1740a8",ve.fillRect(0,0,Jt,_e);let Xt=ve.createLinearGradient(0,0,0,_e);if(Xt.addColorStop(0,"rgba(255,255,255,.16)"),Xt.addColorStop(1,"rgba(0,0,0,.25)"),ve.fillStyle=Xt,ve.fillRect(0,0,Jt,_e),ve.strokeStyle="#fff",ve.lineWidth=14,ve.strokeRect(7,7,Jt-14,_e-14),K){ve.fillStyle="rgba(255,255,255,.9)";for(let kt of[.62,.74,.86])ve.beginPath(),ve.moveTo(Jt*.3,_e*(kt+.06)),ve.lineTo(Jt*.5,_e*(kt-.03)),ve.lineTo(Jt*.7,_e*(kt+.06)),ve.lineTo(Jt*.7,_e*(kt+.02)),ve.lineTo(Jt*.5,_e*(kt-.07)),ve.lineTo(Jt*.3,_e*(kt+.02)),ve.fill()}let oe=Math.min(_e*(K?.5:.84),Jt*.52);ve.fillStyle="#fff",ve.font=`400 ${oe}px 'Bebas Neue',Impact,sans-serif`,ve.textAlign="center",ve.textBaseline="middle",ve.fillText(O.pts,Jt/2,_e*(K?.3:.5)+oe*.06,Jt-40)}),vt=new On;vt.position.copy(Pe(O.x,O.y,0)),vt.rotation.y=-O.deg*Ye;let Zt=new $e({map:Tt,roughness:.6,emissive:"#fff",emissiveMap:Tt,emissiveIntensity:.32}),ce=g("#1a2433"),Be=new On;vt.add(Be);let Ce=(ve,Jt,_e,Xt,oe,kt=Be)=>{let Me=new Fe(ve,Jt);return Me.position.set(_e,Xt,oe),Me.castShadow=Me.receiveShadow=!0,kt.add(Me),Me};if(K){let ve=Math.atan2(O.tall,16),Jt=Ce(new cn(O.w,.4,16/Math.cos(ve)),[ce,ce,Zt,ce,ce,ce],0,O.tall/2,0);Jt.rotation.x=ve;let _e=new bs([new fe(-8,0),new fe(8,0),new fe(8,O.tall)]),Xt=new Fe(new Do(_e,{depth:O.w-.4,bevelEnabled:!1}),ce);Xt.rotation.y=Math.PI/2,Xt.position.set(-O.w/2+.2,-.15,0),Xt.castShadow=!0,Be.add(Xt)}else{Be.position.y=O.up,Ce(new cn(O.w,O.tall,.5),[ce,ce,ce,ce,Zt,ce],0,O.tall/2,0);for(let ve of[-.36,.36])O.up&&Ce(new ke(.28,.28,O.up,8),$t,ve*O.w,O.up/2,-.1,vt)}n.add(vt),ae.push({id:O.id,g:vt,tip:Be,lit:Zt,ramp:K,at:-1})}e.shadowMap.needsUpdate=!0}}let Ft=null,yt="";function Vt(v,z){let O=[v,z,!!document.fonts?.check?.("20px 'Bebas Neue'")].join();if(O===yt||(yt=O,Ft&&(n.remove(Ft),Ft.traverse(Xt=>{Xt.geometry?.dispose();for(let oe of[].concat(Xt.material||[]))oe.map?.dispose(),oe.dispose()}),Ft=null),e.shadowMap.needsUpdate=!0,!v))return;let K=Ft=new On,X=4,ut=[],Tt=[],vt=[],Zt=Xt=>v<b(Xt)-2,ce=(Xt,oe,kt=0)=>Pe(...rn(v+kt,Xt),oe),Be=1.5;for(let Xt=-45;Xt<45-.01;Xt+=Be)!Zt(Xt)||!Zt(Xt+Be)||(ut.push([ce(Xt,.1),ce(Xt+Be,.1),ce(Xt+Be,X),ce(Xt,X)]),Tt.push([ce(Xt,X-.1,-.3),ce(Xt+Be,X-.1,-.3),ce(Xt+Be,X+.32,0),ce(Xt,X+.32,0)]));for(let Xt=-45;Xt<=45;Xt+=10/v/Ye)Zt(Xt)&&vt.push(ce(Xt,X/2,.12));let Ce=hi(256,128,(Xt,oe,kt)=>{Xt.clearRect(0,0,oe,kt),Xt.fillStyle="rgba(255,106,19,.45)",Xt.fillRect(0,0,oe,kt),Xt.strokeStyle="rgba(255,122,40,.95)",Xt.lineWidth=5;for(let Me=0;Me<=oe;Me+=32)Xt.beginPath(),Xt.moveTo(Me,0),Xt.lineTo(Me,kt),Xt.stroke();for(let Me=0;Me<=kt;Me+=32)Xt.beginPath(),Xt.moveTo(0,Me),Xt.lineTo(oe,Me),Xt.stroke()});Ce.wrapS=Cn;let ve=(Xt,oe,kt)=>{let Me=new Fe(Xt,oe);return Me.castShadow=!!kt,K.add(Me),Me};if(!ut.length){n.add(K);return}ve(y(ut,Xt=>[Xt*.33,0,Xt*.33+.33,1]),new $e({map:Ce,transparent:!0,depthWrite:!1,side:Le,roughness:.9,emissive:"#ff6a13",emissiveIntensity:.3}),!0).renderOrder=1,ve(y(Tt),new $e({color:"#ffd21f",side:Le,roughness:.6,emissive:"#ffd21f",emissiveIntensity:.25}));let Jt=new li(new ke(.11,.11,X+.5,6),g("#f4f4f4"),vt.length),_e=new qe;vt.forEach((Xt,oe)=>Jt.setMatrixAt(oe,_e.makeTranslation(Xt.x,Xt.y,Xt.z))),K.add(Jt);for(let Xt of[-27,0,27])if(Zt(Xt-3)&&Zt(Xt+3)){let oe=hi(256,96,(Me,Ne,dn)=>{Me.fillStyle="#12306f",Me.fillRect(0,0,Ne,dn),Me.strokeStyle="#ffd21f",Me.lineWidth=8,Me.strokeRect(4,4,Ne-8,dn-8),Me.fillStyle="#fff",Me.font="400 88px 'Bebas Neue',Impact,sans-serif",Me.textAlign="center",Me.textBaseline="middle",Me.fillText(z,Ne/2,dn/2+6)}),kt=ve(new In(9.6,3.6),new $e({map:oe,side:Le,roughness:.7,emissive:"#fff",emissiveMap:oe,emissiveIntensity:.35}));kt.position.copy(ce(Xt,2.1,-.35)),kt.rotation.y=-Xt*Ye}n.add(K)}let Wt=[],Kt=(v,z,O,K,X)=>{let ut=v.index?v.toNonIndexed():v;ut.translate(O,K,X),ut.deleteAttribute("uv");let Tt=new ze(z),vt=ut.attributes.position.count,Zt=new Float32Array(vt*3);for(let ce=0;ce<vt;ce++)Zt.set([Tt.r,Tt.g,Tt.b],ce*3);return ut.setAttribute("color",new Sn(Zt,3)),ut},Se=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],ne=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],Oe={},Re=()=>Oe.m||=new $e({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),Te=()=>Oe.d||=new Qe({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),Xe=new us(1,16).rotateX(-Math.PI/2);function xn({shirt:v,hat:z,skin:O,hair:K,long:X,glove:ut,helmet:Tt,pants:vt="#dfe4ec"}){let Zt=(kt,Me)=>Kt(new Ss(.17,1.3,3,6).rotateZ(kt>0?.55:-.55).rotateX(-.5),Me?O:v,kt,3.35,.3),ce=[Kt(new ke(.62,.52,1.9,10),v,0,3.35,0),Kt(new vn(.42,10,8),O,0,4.72,0),Kt(new ke(.54,.54,.16,10),z,0,2.42,0),Zt(.82),Zt(-.82),Kt(new vn(.2,7,5),O,1.2,2.72,.66)];Tt?ce.push(Kt(new vn(.52,12,8,0,7,0,1.75),z,0,4.78,0),Kt(new ke(.44,.44,.08,10),z,0,4.86,.34)):ce.push(Kt(new vn(.45,10,6,0,7,0,1.5),z,0,4.8,0),Kt(new ke(.42,.42,.07,10),z,0,4.86,.3)),K&&ce.push(Kt(new vn(.4,8,6),K,0,4.6,-.12)),X&&ce.push(Kt(new Ss(.17,.7,3,6),K,0,4.05,-.45)),ut?ce.push(Kt(new vn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):ce.push(Kt(new vn(.2,7,5),O,-1.2,2.72,.66));let Be=gc([Kt(new Ss(.24,1.6,3,7),vt,0,-1.05,0),Kt(new Ss(.2,.5,3,6),z,0,-1.6,.02),Kt(new cn(.4,.26,.8),"#14181f",0,-2.2,.14)]),Ce=gc(ce),ve=new On,Jt=new On,_e=new Fe(Ce,Re()),Xt=[-.3,.3].map(kt=>{let Me=new Fe(Be,Re());return Me.position.set(kt,2.35,0),Me}),oe=new Fe(Xe,Te());return oe.position.y=.1,oe.scale.setScalar(1.1),Jt.add(_e,...Xt),ve.add(Jt,oe),n.add(ve),{g:ve,up:Jt,l:Xt,own:[Ce,Be]}}let Zn=v=>{n.remove(v.g),v.own.forEach(z=>z.dispose())},ps=1.45*(t.grow||1);function k(v,z){let O=v.map(ut=>[ut.tall,ut.look].join()).join("/")+z;if(Wt.key===O&&Wt.length===v.length){Wt.forEach((ut,Tt)=>{ut.home=v[Tt]});return}Wt.forEach(Zn),Wt=[],Wt.key=O;let[K,X]=z||["#e9edf4","#17305e"];for(let ut of v){let Tt=ut.look>=0,vt=xn({shirt:K,hat:X,skin:Tt?Se[ut.look%9]:"#c98f68",hair:Tt?ne[ut.look%9]:null,long:Tt&&[3,6,8].includes(ut.look),glove:!0,pants:z?"#eceff4":"#dfe4ec"}),Zt=ps*(ut.tall||58)/58,ce=ut.wide||1;vt.g.scale.set(Zt*ce,Zt,Zt*ce),ut.name==="the catcher"&&vt.g.scale.set(1.2*ce,.8*Zt/ps,1.2*ce),vt.home=ut,Wt.push(vt)}}let q=(v,z,O,K,X,ut,Tt,vt)=>{v.g.position.copy(Pe(z,O,0));let Zt=Math.atan2(Math.sin(X-v.g.rotation.y),Math.cos(X-v.g.rotation.y));v.g.rotation.y+=Zt*.25;let ce=Math.sin(ut*15+Tt);v.l[0].rotation.x=K?ce*.85:-.22,v.l[1].rotation.x=K?-ce*.85:.1,v.up.position.y=K?Math.abs(ce)*.16:0,v.up.rotation.x=K?vt:.1};function ot(v,z){Wt.forEach((O,K)=>{let X=Dt?.men?.[K];X?.b&&v>X.b.t0&&(X={x0:X.x1,y0:X.y1,...X.b});let ut=X?fn((v-X.t0)/Math.max(.01,X.t1-X.t0),0,1):0,Tt=X?Mn(X.x0,X.x1,ut):O.home.x,vt=X?Mn(X.y0,X.y1,ut):O.home.y,Zt=!!X&&ut>0&&ut<1&&Math.hypot(X.x1-X.x0,X.y1-X.y0)>2,ce=Bt.visible?Bt.position:null;q(O,Tt,vt,Zt,Zt?Math.atan2(X.x1-X.x0,-(X.y1-X.y0)):ce?Math.atan2(ce.x-Tt,ce.z+vt):Math.atan2(-Tt,vt),z,K,.2)})}let j=[];function J(v,z=Ue){v.forEach((O,K)=>{let X=O.kit.join();if(j[K]?.kit!==X){j[K]&&Zn(j[K]);let ut=xn({shirt:O.kit[0],hat:O.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});ut.kit=X,ut.g.scale.setScalar(ps),ut.g.position.copy(Pe(O.x,O.y)),ut.g.rotation.y=Math.atan2(O.dx||0,-(O.dy||1)),j[K]=ut}j[K].g.visible=!0,q(j[K],O.x,O.y,O.go,O.go?Math.atan2(O.dx,-O.dy):Math.atan2(-O.x,O.y),z,K*2,.28)});for(let O=v.length;O<j.length;O++)j[O]&&(j[O].g.visible=!1)}let Bt=new Fe(new vn(1,20,14),new $e({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),ee=new Gs(new vs({map:pt,blending:wi,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),Mt=new Fe(new us(1,20).rotateX(-Math.PI/2),new Qe({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),de=new Fe(new Uo(1.6,2.2,36).rotateX(-Math.PI/2),new Qe({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Le}));n.add(Bt,ee,Mt,de),Bt.visible=ee.visible=Mt.visible=de.visible=!1;let Qt=!1,Dt=null,pe=[],me=null,le=null,se=null,xe=!1,ue=!1,Ae=0,Ze=0,_=3200,G=new Float32Array(_*3),It=new Float32Array(_*3),Et=new Float32Array(_*3),Lt=new Float32Array(_).fill(-9),he=new un;he.setAttribute("position",new Sn(G,3)),he.setAttribute("color",new Sn(It,3));let ye=new cs(he,new Zi({size:9.5,map:pt,vertexColors:!0,transparent:!0,blending:wi,depthWrite:!1,toneMapped:!1,fog:!1}));ye.frustumCulled=!1,ye.visible=!1,n.add(ye);let ge=0,we=0,Ue=0,Ge=0;function on(v){let O=Math.atan2(Bn.x,-Bn.z)/Ye,[K,X]=rn(250+Math.random()*40,O+(Math.random()-.5)*30),ut=62+Math.random()*44,Tt=jt.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),vt=Pe(K,X,ut);for(let Zt=0;Zt<190;Zt++){let ce=Ge++%_,Be=Math.random()*6.283,Ce=Math.random()*2-1,ve=(26+(Zt%3===0?9:0))*(.8+Math.random()*.3),Jt=Math.sqrt(1-Ce*Ce);G.set([vt.x,vt.y,vt.z],ce*3),Et.set([Math.cos(Be)*Jt*ve,Ce*ve,Math.sin(Be)*Jt*ve],ce*3),It.set([Tt.r*1.5+.08,Tt.g*1.5+.08,Tt.b*1.5+.08],ce*3),Lt[ce]=v}}let De=90,Ke=new Float32Array(De*3).fill(-999),_n=new Float32Array(De*3),yn=new Float32Array(De*3),hn=new un;hn.setAttribute("position",new Sn(Ke,3)),hn.setAttribute("color",new Sn(yn,3));let En=new cs(hn,new Zi({size:3.4,vertexColors:!0,fog:!1}));En.frustumCulled=!1,En.visible=!1,n.add(En);let Ie=!1;function Xn(v){Ie=En.visible=!0;for(let z=0;z<De;z++){Ke.set([v.x+(Math.random()-.5)*16,v.y+(Math.random()-.5)*14,v.z+(Math.random()-.5)*16],z*3),_n.set([(Math.random()-.5)*26,Math.random()*16-3,(Math.random()-.5)*26],z*3);let O=jt.set(["#6f8f45","#4d6e33","#8fa85a","#7a5a38"][z%4]);yn.set([O.r,O.g,O.b],z*3)}hn.attributes.color.needsUpdate=!0}let ln=Pe(0,-62,31),di=Pe(0,105,15),je=ln.clone(),Bn=di.clone(),Jn=new rt,ii=new rt,tn=0,Tn=0,ui=0,pn=40,Rn=1,$n=null,tr=0,_c=1,ms=0,er=0,jh=new rt;function tu(v){let z=1-Math.exp(-v*2.6);Rn+=((Dt&&qr?xe?1.04:nn?1.2:1.24:!Dt&&l&&!xe?Wt.length?1.2:1.3:!Dt&&Wt.length&&!xe?1.16:1)-Rn)*z,$n+=(tr-$n)*z,s.fov=Math.min(104,pn*Rn),s.setViewOffset(tn,Tn,0,$n*Tn,tn,Tn),s.updateProjectionMatrix(),ye.material.size=3.9/Math.tan(s.fov*Ye/2)}let qr=!1,nn=null,nr=420,Us=new Float32Array(nr*3).fill(-999),na=new Float32Array(nr*3),Yr=new Float32Array(nr*3),ia=new Float32Array(nr).fill(-9),Zr=new un;Zr.setAttribute("position",new Sn(Us,3)),Zr.setAttribute("color",new Sn(Yr,3));let ts=new cs(Zr,new Zi({size:4,map:pt,vertexColors:!0,transparent:!0,blending:wi,depthWrite:!1,toneMapped:!1,fog:!1}));ts.frustumCulled=!1,ts.renderOrder=9,ts.visible=!1,n.add(ts);let Rd=0,sa=0;function Cd(v,z,O,K){if(z<1&&z*Dt.pts.length<(Dt.at||1e9)){sa+=K*230;let X=new rt;for(;sa>=1;){sa--;let ut=Rd++%nr,Tt=Math.min(z,Math.random()*(ut%2?.7:.14)/Dt.secs),vt=.8+Tt*6;me.getPoint(Math.max(0,z-Tt),X),!(Fn.low&&!nn&&X.distanceTo(je)<26)&&(Us.set([X.x+(Math.random()-.5)*vt,X.y+(Math.random()-.5)*vt,X.z+(Math.random()-.5)*vt],ut*3),na.set([(Math.random()-.5)*5,4+Math.random()*9,(Math.random()-.5)*5],ut*3),Yr.set([1,.42+Math.random()*.3,.06],ut*3),ia[ut]=O)}}for(let X=0;X<nr;X++){let ut=O-ia[X],Tt=X*3;if(ut>.85||ut<-.05){Us[Tt+1]=-999;continue}Us[Tt]+=na[Tt]*K,Us[Tt+1]+=na[Tt+1]*K,Us[Tt+2]+=na[Tt+2]*K,Yr[Tt]*=Math.exp(-K*2.2),Yr[Tt+1]*=Math.exp(-K*4.6),Yr[Tt+2]*=Math.exp(-K*7)}ts.material.size=fn(v.distanceTo(s.position)*.055,3.5,14),Zr.attributes.position.needsUpdate=Zr.attributes.color.needsUpdate=!0}let eu=[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]],nu=[[.3,1,"#ffc22e"],[.7,.8,"#ff2a08",1],[1.5,.32,"#ff2200",1]];function iu(v){pe.forEach(z=>{n.remove(z),z.geometry.dispose()}),pe=[];for(let[z,O,K,X]of Dt.hot?[...nu,...Dt.at?eu:[]]:eu){let ut=z*v,Tt=new Fe(new Ws(le,160,ut,7),new Qe({color:K,transparent:O<1,opacity:O,depthWrite:O===1,blending:O<1&&!X?wi:Cs,toneMapped:!1,fog:!1}));X?Tt.renderOrder=z>1?6:7:Dt.hot&&(Tt.renderOrder=8),Tt.geometry.setDrawRange(0,0),Tt.userData.after=Dt.hot&&!nu.some(vt=>vt[2]===K),z>1&&(Tt.userData.wide=O),pe.push(Tt),n.add(Tt)}}let su=4.4,Id=2.6,ru=v=>!!v&&v.call==="over"&&v.pts.length>20,ou=Math.max(0,...t.seats.map(v=>v?(v[3]-29.6)*1.9:0));function Pd(){let v=Dt.pts.filter((ve,Jt)=>Jt%8===0||Jt===Dt.pts.length-1).map(ve=>Pe(...ve)),z=v.at(-1),O=z.x<=0?1:-1,[K,X]=rn((O<0?p[0]:p.at(-1)).r,45*O),ut=Pe(K,X),Tt=Pe(z.x/2,-z.z/2),vt=ut.clone().sub(Tt).setY(0).normalize().multiplyScalar(.45).addScaledVector(ut.clone().normalize(),.55).normalize(),Zt=new rt,ce=pn*(xe?1.04:1.2)*Ye/2,Be=Math.atan(Math.tan(ce)*tn/Tn),Ce=null;for(let ve=26;ve<=170;ve+=8){Zt.copy(ut).addScaledVector(vt,ve),Zt.y=33+ve*.235+ou;let Jt=[...v,...xe?[]:[Pe(0,-40)]].map(Ln=>Math.atan2((Ln.x-Zt.x)*vt.z-(Ln.z-Zt.z)*vt.x,-(Ln.x-Zt.x)*vt.x-(Ln.z-Zt.z)*vt.z)),_e=v.map(Ln=>Math.atan2(Ln.y-Zt.y,Math.hypot(Ln.x-Zt.x,Ln.z-Zt.z))),Xt=Math.min(...Jt),oe=Math.max(...Jt),kt=Math.min(..._e),Me=Math.max(..._e),Ne=(Xt+oe)/2,dn=(kt+Me)/2,Wn=new rt(-vt.x*Math.cos(Ne)+vt.z*Math.sin(Ne),0,-vt.z*Math.cos(Ne)-vt.x*Math.sin(Ne));if(Ce={E:Zt.clone(),A:Zt.clone().addScaledVector(Wn,150).setY(Zt.y+Math.tan(dn)*150),mid:Tt},(oe-Xt)/2<Be*.88&&(Me-kt)/2<ce*.74)break}return Ce}let Jr=l?0:null;function Ld(){if(Jr===nn)return;if(Jr==="all")for(let O of au.splice(0))O.visible=!0;Jr=nn,St&&St(nn);for(let O of S)O.visible=!(nn&&nn.E.x<0);if(nn){let O=nn.A.clone().sub(nn.E).setY(0).normalize();it.setFromNormalAndCoplanarPoint(O,nn.E.clone().addScaledVector(O,125))}else it.set(new rt(0,1,0),1e5);let v=_t.map(([O,K,X])=>{let ut=!!nn&&Math.hypot(K-nn.E.x,-X-nn.E.z)<105;return O.visible=!ut,ut}),z=new qe().makeScale(0,0,0);Gt.forEach((O,K)=>_t.bulbs.setMatrixAt(K,v[_t.findIndex(X=>X[0]===O.parent)]?z:O.matrixWorld)),_t.bulbs.instanceMatrix.needsUpdate=!0}let ir={from:-19,to:-66,r:232,h:l?74:66},au=[],lu=v=>{let z=(ir.from+(ir.to-ir.from)*v)*Ye;return{E:Pe(Math.cos(z)*ir.r,80-Math.sin(z)*ir.r,ir.h+ou*.7+v*6),A:Pe(0,88-v*14,10)}};function Dd(){if(Jr==="all")return;Jr="all";let v=[0,.2,.4,.6,.8,1].map(lu);St?.all(v);for(let K of S)K.visible=!1;if(!l){let K=new bi,X=new rt,ut=new rt;for(let Tt of n.children){if(!Tt.visible||Tt.isInstancedMesh||Tt.isLight||Tt.isSprite||(K.setFromObject(Tt),K.isEmpty()))continue;K.getCenter(X),K.getSize(ut);let vt=Math.atan2(X.x,-X.z)/Ye;Math.max(ut.x,ut.z)<80&&K.max.y>24&&Math.hypot(X.x,X.z)>165&&Math.hypot(X.x,X.z)<330&&vt>-32&&vt<75&&(Tt.visible=!1,au.push(Tt))}}let z=_t.map(([K,X,ut])=>{let Tt=v.some(vt=>Math.hypot(X-vt.E.x,-ut-vt.E.z)<125);return K.visible=!Tt,Tt}),O=new qe().makeScale(0,0,0);Gt.forEach((K,X)=>_t.bulbs.setMatrixAt(X,z[_t.findIndex(ut=>ut[0]===K.parent)]?O:K.matrixWorld)),_t.bulbs.instanceMatrix.needsUpdate=!0}let Fn={bags(v){[rn(v,45),[0,v*1.414],rn(v,-45)].forEach(([z,O],K)=>a[K]?.position.copy(Pe(z,O,.12)))},targets:H,fence:Vt,men:k,runners:J,crowd(v){for(let z of zt)for(let O of z.m)O.count=Math.round(z.n*v);St?.thin?.(v)},renderer:e,scene:n,camera:s,count:()=>({people:Nt,tris:e.info.render.triangles,calls:e.info.render.calls}),ballAt(){let v=Bt.position.clone().project(s);return[(v.x+1)/2,(1-v.y)/2]},size(v,z,O=1,K){(v!==tn||z!==Tn||O!==ui)&&(e.setPixelRatio(O),e.setSize(v,z,!1),e.shadowMap.needsUpdate=!0),tn=v,Tn=z,ui=O,s.aspect=v/z;let X=K||{y:0,h:z};te=[X.left??0,X.right??1],s.fov=pn=fn(2*Math.atan(Math.tan(23.5*Ye)*(z/v)*(v/z<1?1.35:1.16))/Ye,24,100),xe=v/z<1,_c=X.h/z,tr=(z/2-(X.y+X.h/2))*.92/z,$n===null&&($n=tr),tu(0)},play(v,z){if(Dt=v,pe.forEach(vt=>{n.remove(vt),vt.geometry.dispose()}),pe=[],et.value=0,ge=0,we=0,ms=er=0,nn=null,R.value=1,de.visible=!1,ye.visible=ts.visible=!1,ia.fill(-9),Us.fill(-999),sa=0,Lt.fill(-9),G.fill(-999),je.copy(ln),Bn.copy(di),Bt.visible=ee.visible=Mt.visible=!!v,Qt=!1,Ie=En.visible=!1,ae.forEach(vt=>{vt.at=-1,vt.tip.rotation.x=0,vt.lit.emissiveIntensity=.32,vt.lit.emissive.set("#fff")}),Ut("CAGE NIGHT",z||"PLAY BALL"),!v||v.pts.length<3){Dt=null;return}let O=Math.max(1,Math.floor(v.pts.length/220)),K=v.pts.filter((vt,Zt)=>Zt%O===0||Zt===v.pts.length-1).map(vt=>Pe(vt[0],vt[1],Math.max(.35,vt[2]))),X=vt=>{let Zt=new fs(vt);return Zt.getPointAt=(ce,Be)=>Zt.getPoint(ce,Be),Zt.getTangentAt=(ce,Be)=>Zt.getTangent(ce,Be),Zt};me=X(K);let ut=[K[0]];se=[0];for(let vt=1;vt<K.length;vt++)K[vt].distanceTo(ut.at(-1))>.02&&ut.push(K[vt]),se.push(ut.length-1);ue=!0;{let vt=Math.min(8,K.length-1),Zt=K[vt],ce=Math.hypot(Zt.x-K[0].x,Zt.z-K[0].z)||.01;Ze=fn((Math.atan2(Zt.y-K[0].y,ce)/Ye-34)/16,0,1)}le=ut.length===K.length||ut.length<4?me:X(ut),le===me&&(se=null);let Tt=K.findIndex(vt=>Math.hypot(vt.x,vt.z)>28);Tt<0&&(Tt=K.length-1),Ae=se?se[Tt]/se.at(-1):Tt/K.length,iu(1)},again:v=>ru(v)&&!Fn.calm?v.secs+su:1/0,length:v=>v.secs+(ru(v)&&!Fn.calm?su+v.secs+Id:0),frame(v,z,O=z){let K=fn(O-Ue,0,.1);Ue=O,dt.value=O%1e3;for(let X of at)X(K);if(Dt&&z>=Fn.again(Dt)&&(z-=Fn.again(Dt),v=Math.min(1,z/Dt.secs),nn||(nn=Pd(),Ie=En.visible=!1,iu(2.6),ia.fill(-9),ye.visible=!1,Lt.fill(-9),ge=99,R.value=.8,ms=er=0,xe||(Rn=1.2))),Dt){let X=fn(v,.004,1),ut=me.getPoint(X),Tt=ut.distanceTo(s.position),vt=!Fn.low||nn||Fn.calm?0:42*Math.round(160*Ae*(1-Ci(fn((z-.55)/.8,0,1)))),Zt=oe=>Math.ceil((se?se[Math.round(oe*(se.length-1))]/se.at(-1):oe)*160)*42,ce=Zt(X),Be=Dt.hot&&Dt.at?Math.min(ce,Zt(Math.min(1,Dt.at/Dt.pts.length))):ce;pe.forEach(oe=>{oe.userData.wide&&(oe.material.opacity=oe.userData.wide*(Fn.low&&!nn&&!Fn.calm?Ci(fn((z-1.1)/1.2,0,1)):1));let kt=Math.max(vt,oe.userData.after?Be:0);oe.geometry.setDrawRange(kt,Math.max(0,(oe.userData.after?ce:Be)-kt))}),Bt.position.copy(ut),Bt.scale.setScalar(fn(Tt*(Fn.low&&!nn?.0085:.0062),Fn.low&&!nn?.3:.5,nn?2.3:1.6)),ee.position.copy(ut),ee.scale.setScalar(Fn.low&&!nn&&Tt<66?Math.max(.6,Tt*.06):fn(Tt*.06,4,15));let Ce=Dt.cut<1/0&&X*Dt.pts.length>Dt.cut;Mt.visible=!Ce&&ut.y>.5,Mt.position.set(ut.x,.12,ut.z),Mt.scale.setScalar(1+ut.y*.012),Dt.hot&&(ts.visible=z<Dt.secs+1.2,ts.visible&&Cd(ut,v,z,K));for(let oe of nn?[]:Dt.marks||[])if(X*Dt.pts.length>oe.i){let kt=ae.find(Ne=>Ne.id===oe.id);if(!kt)continue;kt.at<0&&(kt.at=z,et.value=Math.max(et.value,.7));let Me=z-kt.at;kt.lit.emissive.set("#ffc24a"),kt.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(Me*14))*Math.exp(-Me*1.2),kt.ramp||(kt.tip.rotation.x=-.85*(1-Math.exp(-Me*5)*Math.cos(Me*9)))}let ve=Ci(Math.min(1,X*1.25)),Jt=Dt.call==="over"?1:.8;if(Jn.copy(ln).lerp(Pe(ut.x*.3,-ut.z*.24-40,20+ut.y*.07),ve*Jt),ii.copy(di).lerp(ut,(xe?.3:.42)*ve),ii.x=ut.x*(xe?.28:.72)*ve,Dt.call==="over"&&v>=1){let oe=Ci(fn((z-Dt.secs)/1.6,0,1));Jn.lerp(Pe(ut.x*.16,-57,24),oe),ii.lerp(Pe(ut.x*(xe?.55:.62),130,xe?24:36),oe)}if(v>=1){let oe=Dt.call==="over"?0:Ci(fn((z-Dt.secs)/3,0,1));Jn.lerp(Pe(ut.x*.12,-52,26),oe*.7),ii.lerp(di,oe*.55),de.visible=Dt.call!=="over"||ut.y<1,de.position.set(ut.x,Math.max(.2,ut.y-.3),ut.z),de.scale.setScalar(1+.25*Math.sin(z*5))}if(Dt.ump&&!nn){let oe=Ci(fn((z-Dt.ump.at+1.5)/1.1,0,1))*(1-Ci(fn((z-Dt.ump.at-1.9)/1.2,0,1))),[kt,Me]=rn(mt,45);Jn.lerp(l?Pe(kt*.2,Me*.2-15,14):Pe(kt*(xe?.7:.52),Me*.2-26,15),oe),ii.lerp(Pe(kt,Me,4),oe)}if(Fn.low&&!nn&&!Fn.calm){let oe=Ci(fn((z-.35+.15*Ze)/(1.5-.7*Ze),0,1)),kt=Pe(-.6+ut.x*.1*oe,2.6-(18+5*Ze)*oe,5.1+(15+15*Ze)*oe),Me=Pe(ut.x*(.5+.1*oe),70+30*oe,6+Math.min(14,ut.y*.35)),Ne=Dt.ump?1-Ci(fn((z-Dt.ump.at+1.5)/1.1,0,1)):Dt.call==="over"?1-Ci(fn((z-Dt.secs+.8)/1.4,0,1)):1;ue&&(ue=!1,je.copy(kt),Bn.copy(Me),ms=er=0),Jn.lerp(kt,Ne),ii.lerp(Me,Ne)}if(nn?(je.copy(nn.E).lerp(nn.mid,.05*Ci(fn(z/(Dt.secs+2),0,1))),je.y=nn.E.y,Bn.copy(nn.A)):(je.lerp(Jn,1-Math.exp(-K*3.2)),Bn.lerp(ii,1-Math.exp(-K*4))),Fn.low&&!nn&&!Fn.calm)for(let oe of j)oe&&Math.hypot(oe.g.position.x-je.x,oe.g.position.z-je.z)<11&&je.y<13&&(oe.g.visible=!1);let _e=Dt.call==="over",Xt=v>=1;if(qr=!!nn||!Xt&&!Fn.calm&&z>0,_e&&Xt&&!Fn.calm&&!nn&&(R.value=Math.max(.28,R.value-K*.9)),et.value=_e&&Ce&&!Fn.calm?Math.min(1,et.value+K*1.6):Math.max(0,et.value-K*.2),Dt.leaf>=0&&!Ie&&X*Dt.pts.length>Dt.leaf&&Xn(ut),En.visible){for(let oe=0;oe<De;oe++){for(let kt of[0,2])_n[oe*3+kt]*=Math.exp(-K*1.8),Ke[oe*3+kt]+=(_n[oe*3+kt]+Math.sin(O*5+oe)*3)*K;_n[oe*3+1]=Math.max(-13,_n[oe*3+1]-30*K),Ke[oe*3+1]=Math.max(.2,Ke[oe*3+1]+_n[oe*3+1]*K)}hn.attributes.position.needsUpdate=!0}_e&&Ce&&!Qt&&(Qt=!0,Ut("WAY BACK","GONE!")),_e&&Xt&&!Fn.calm&&!nn&&(ye.visible=!0,(z>we||!ge)&&(ge<18&&on(z),ge++,we=z+(ge<5?.1:.22)+Math.random()*.18))}else Wt.length?(qr=!1,je.set(Math.sin(O*.12)*7,(c||h||f||u?47:l?54:37)+Math.sin(O*.09)*2,c||h||f||u?106:l?124:76),Bn.copy(Pe(0,l?66:70,5))):(qr=!1,je.set(Math.sin(O*.12)*16,31+Math.sin(O*.09)*3,62),Bn.copy(di));if(ye.visible){for(let X=0;X<_;X++){let ut=z-Lt[X];if(ut>2.2||ut<-.05){G[X*3+1]=-999;continue}let Tt=Math.exp(-K*1.5);for(let Zt=0;Zt<3;Zt++)Et[X*3+Zt]*=Tt,G[X*3+Zt]+=Et[X*3+Zt]*K;Et[X*3+1]-=9*K;let vt=Math.exp(-K*(ut>1.2?2.6:.35));It[X*3]*=vt,It[X*3+1]*=vt,It[X*3+2]*=vt}he.attributes.position.needsUpdate=he.attributes.color.needsUpdate=!0}Wt.length&&ot(Dt?Math.min(z,Dt.secs):0,O),tu(K);for(let X of zt[1].m)X.visible=!!nn;Ld();{let X=Xt=>Math.hypot(Xt.x-je.x,Xt.z-je.z),ut=Xt=>Math.atan2(Xt.y-je.y,X(Xt)),Tt=Xt=>Math.atan2(Xt.x-je.x,je.z-Xt.z),vt=s.fov*Ye/2,Zt=Math.atan(Math.tan(vt)*tn/Tn),ce=0,Be=0,Ce=Fn.low&&!nn&&Dt&&Bt.position.distanceTo(je)<34;if(Dt&&!Ce){let Xt=Bt.position,oe=ut(Xt)-ut(Bn),kt=Tt(Xt)-Tt(Bn),Me=vt*_c*(nn?.86:.7),Ne=Zt*(nn?.9:xe?.6:.72);ce=fn(0,oe-Me,oe+Me),Be=kt>Ne?kt-Ne:kt<-Ne?kt+Ne:0}let ve=(Xt,oe)=>Xt+(oe-Xt)*(1-Math.exp(-K*(Math.abs(oe)>Math.abs(Xt)?14:qr?.5:2)));if(ms=ve(ms,ce),Dt&&!Ce){let Xt=ut(Bt.position)-ut(Bn),oe=vt*_c*.74;ms=fn(ms,Xt-oe,Xt+oe)}er=ve(er,Be);let Jt=ut(Bn)+ms,_e=Tt(Bn)+er;jh.set(je.x+Math.sin(_e)*Math.cos(Jt)*100,je.y+Math.sin(Jt)*100,je.z-Math.cos(_e)*Math.cos(Jt)*100)}s.position.copy(je),s.lookAt(jh),s.updateMatrixWorld();{let X=vt=>(Jn.set(vt,0,0).applyMatrix4(Pt.matrixWorld).project(s).x+1)/2,ut=X(-26)>te[0]&&X(26)<te[1]||l,Tt=Pt.material.color;Tt.setScalar(fn(Tt.r+(ut?1:-1)*Math.max(K,.016)*5,0,1))}e.render(n,s)},tour(v,z=0){let O=fn(z-Ue,0,.1);Ue=z,dt.value=z%1e3;for(let Tt of at)Tt(O);Bt.visible=ee.visible=Mt.visible=de.visible=ye.visible=ts.visible=!1,R.value=1,Dd();for(let Tt of zt[1].m)Tt.visible=!0;let K=fn(v,0,1),X=lu(K*K*(3-2*K)*.5+K*.5);xe&&X.E.sub(X.A).multiplyScalar(1.08).add(X.A);let ut=X.A.clone().sub(X.E).setY(0).normalize();je.copy(X.E),Bn.copy(X.A),it.setFromNormalAndCoplanarPoint(ut,je.clone().addScaledVector(ut,l?60:110)),s.fov=Math.min(84,pn*(xe?1.05:1.12)),s.clearViewOffset(),s.updateProjectionMatrix(),s.position.copy(je),s.lookAt(Bn),s.updateMatrixWorld(),Pt.material.color.setScalar(1),e.render(n,s)},stop(){pe.forEach(v=>v.geometry.dispose()),n.traverse(v=>{v.geometry?.dispose();for(let z of[].concat(v.material||[])){for(let O in z)z[O]?.isTexture&&z[O].dispose();z.dispose()}}),e.dispose()}};return Fn}return zd(e_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
